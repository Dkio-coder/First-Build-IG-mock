define("@notabene/javascript-sdk",["exports"],(function(e){"use strict"
var t=Object.defineProperty,n=(e,n,r)=>((e,n,r)=>n in e?t(e,n,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[n]=r)(e,"symbol"!=typeof n?n+"":n,r),r=(e=>(e.PRIVATE="WALLET",e.VASP="VASP",e))(r||{}),i=(e=>(e.NATURAL="natural",e.LEGAL="legal",e.SELF="self",e))(i||{}),o=(e=>(e.EMPTY="empty",e.VERIFY="verify",e.PENDING="pending",e.VERIFIED="verified",e.BANNED="banned",e))(o||{}),a=(e=>(e.ALLOWED="allowed",e.PENDING="pending",e))(a||{}),u=(e=>(e.SMS="sms",e))(u||{}),s=(e=>(e.PENDING="pending",e.APPROVED="approved",e.FAILED="failed",e.EXPIRED="expired",e.MAX_ATTEMPTS_REACHED="max_attempts_reached",e.UNREACHABLE="unreachable",e))(s||{}),c=(e=>(e.ASSET="asset",e.DESTINATION="destination",e.COUNTERPARTY="counterparty",e.AGENT="agent",e))(c||{}),l=(e=>(e.COMPLETE="complete",e.RESIZE="resize",e.RESULT="result",e.READY="ready",e.INVALID="invalid",e.ERROR="error",e.CANCEL="cancel",e.WARNING="warning",e.INFO="info",e))(l||{}),d=(e=>(e.SERVICE_UNAVAILABLE="SERVICE_UNAVAILABLE",e.WALLET_CONNECTION_FAILED="WALLET_CONNECTION_FAILED",e.WALLET_NOT_SUPPORTED="WALLET_NOT_SUPPORTED",e.TOKEN_INVALID="TOKEN_INVALID",e))(d||{}),m=(e=>(e.WALLET_ADDRESS_NOT_CONNECTED="WALLET_ADDRESS_NOT_CONNECTED",e.WALLET_LOCKED="WALLET_LOCKED",e.WALLET_UNREACHABLE="WALLET_UNREACHABLE",e.JURISDICTIONAL_REQUIREMENTS_UNAVAILABLE="JURISDICTIONAL_REQUIREMENTS_UNAVAILABLE",e.IDV_UNAVAILABLE="IDV_UNAVAILABLE",e))(m||{}),f=(e=>(e.UPDATE="update",e.REQUEST_RESPONSE="requestResponse",e))(f||{}),p=(e=>(e.PENDING="pending",e.FAILED="rejected",e.FLAGGED="flagged",e.VERIFIED="verified",e))(p||{}),v=(e=>(e.SelfDeclaration="self-declaration",e.SIWE="siwe",e.SIWX="siwx",e.SOL_SIWX="sol-siwx",e.EIP191="eip-191",e.EIP712="eip-712",e.EIP1271="eip-1271",e.BIP137="bip-137",e.BIP322="bip-322",e.TIP191="tip-191",e.ED25519="ed25519",e.XRP_ED25519="xrp-ed25519",e.XLM_ED25519="xlm-ed25519",e.CIP8="cip-8",e.COSMOS="cosmos-ecdsa",e.MicroTransfer="microtransfer",e.Screenshot="screenshot",e.Connect="connect",e.CONCORDIUM="concordium",e))(v||{})
class g{constructor(){n(this,"listeners",new Map),n(this,"port"),this.handleMessage=this.handleMessage.bind(this)}setPort(e){this.port=e,this.port.onmessage=this.handleMessage,this.port.start()}on(e,t){return this.listeners.has(e)||this.listeners.set(e,new Set),this.listeners.get(e).add(t),()=>this.off(e,t)}off(e,t){const n=this.listeners.get(e)
n&&(n.delete(t),0===n.size&&this.listeners.delete(e))}handleMessage(e){const t=e.data
if("object"==typeof t&&null!==t&&"type"in t){const e=t.type,n=this.listeners.get(e)
n&&n.forEach((e=>e(t)))}}send(e){this.port&&this.port.postMessage(e)}}class y{constructor(e,t,r){n(this,"_url"),n(this,"_value"),n(this,"_options"),n(this,"_errors",[]),n(this,"iframe"),n(this,"eventManager"),n(this,"modal"),this._url=e,this._value=t,this._options=r,this.eventManager=new g,this.on(l.INVALID,(e=>{e.type===l.INVALID&&(this._errors=e.errors,this._value=e.value)})),this.on(l.RESIZE,(e=>{e.type===l.RESIZE&&this.iframe&&(this.iframe.style.height=`${e.height}px`)}))}get url(){return this._url}get value(){return this._value}get options(){return this._options}get errors(){return this._errors}open(){document.location.href=this.url}mount(e){const t=document.querySelector(e)
if(!t)throw new Error(`parentID ${e} not found`)
this.embed(t)}embed(e,t=!1){var n,r
this.removeEmbed(),this.iframe=document.createElement("iframe"),this.iframe.src=this.url+(t?"":"&embedded=true"),this.iframe.allow="web-share; clipboard-write; hid; bluetooth;",this.iframe.style.width="100%",this.iframe.style.height="0px",this.iframe.style.border="none",this.iframe.style.overflow="hidden",this.iframe.scrolling="no",e.appendChild(this.iframe),window.addEventListener("message",(e=>{var t,n
e.source===(null==(t=this.iframe)?void 0:t.contentWindow)&&(null==(n=this.eventManager)||n.setPort(e.ports[0]))})),null==(r=null==(n=this.iframe)?void 0:n.contentWindow)||r.focus()}removeEmbed(){this.iframe&&this.iframe.remove()}send(e){this.eventManager.send(e)}on(e,t){return this.eventManager.on(e,t)}off(e,t){this.eventManager.off(e,t)}update(e,t){this._value=e,t&&(this._options=t),this.send({type:f.UPDATE,value:e,options:this._options})}completion(){return new Promise(((e,t)=>{let n,r,i
function o(){n&&n(),r&&r(),i&&i()}n=this.on(l.COMPLETE,(t=>{e(t.response),o()})),r=this.on(l.CANCEL,(()=>{t(new Error("User cancelled")),o()})),i=this.on("error",(e=>{t(new Error(e.message)),o()}))}))}async openModal(){this.modal&&this.closeModal(),this.modal=document.createElement("dialog"),this.modal.style.border="none",this.modal.style.backgroundColor="white",this.modal.style.maxWidth="100vw",this.modal.style.maxHeight="100vh",this.modal.style.width="600px",this.modal.style.height="600px",document.body.appendChild(this.modal),this.embed(this.modal,!0)
const e=this.on(l.CANCEL,(()=>{this.closeModal()})),t=this.on(l.COMPLETE,(()=>{this.closeModal()}))
return this.modal.showModal(),this.modal.addEventListener("click",(()=>{this.closeModal()})),this.completion().finally((()=>{e(),t()}))}closeModal(){var e
this.modal&&(null==(e=this.modal)||e.close(),this.modal.remove(),this.modal=void 0)}async popup(){const e=window.open(this.url,"_blank","popup=true,width=600,height=600")
window.addEventListener("message",(t=>{var n
t.source===e&&(console.log("received message from popup",t.data),null==(n=this.eventManager)||n.setPort(t.ports[0]))}))
const t=this.on(l.CANCEL,(()=>{null==e||e.close()})),n=this.on(l.COMPLETE,(()=>{null==e||e.close()}))
return this.completion().finally((()=>{t(),n()}))}}new TextEncoder
const b=new TextDecoder
function h(e){if(Uint8Array.fromBase64)return Uint8Array.fromBase64("string"==typeof e?e:b.decode(e),{alphabet:"base64url"})
let t=e
t instanceof Uint8Array&&(t=b.decode(t)),t=t.replace(/-/g,"+").replace(/_/g,"/").replace(/\s/g,"")
try{return function(e){if(Uint8Array.fromBase64)return Uint8Array.fromBase64(e)
const t=atob(e),n=new Uint8Array(t.length)
for(let r=0;r<t.length;r++)n[r]=t.charCodeAt(r)
return n}(t)}catch{throw new TypeError("The input to be decoded is not correctly encoded.")}}class _ extends Error{constructor(e,t){var r
super(e,t),n(this,"code","ERR_JOSE_GENERIC"),this.name=this.constructor.name,null==(r=Error.captureStackTrace)||r.call(Error,this,this.constructor)}}n(_,"code","ERR_JOSE_GENERIC")
class $ extends _{constructor(){super(...arguments),n(this,"code","ERR_JWT_INVALID")}}n($,"code","ERR_JWT_INVALID")
const O=e=>{if(!function(e){return"object"==typeof e&&null!==e}(e)||"[object Object]"!==Object.prototype.toString.call(e))return!1
if(null===Object.getPrototypeOf(e))return!0
let t=e
for(;null!==Object.getPrototypeOf(t);)t=Object.getPrototypeOf(t)
return Object.getPrototypeOf(e)===t}
var S=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},P={},I={}
Object.defineProperty(I,"__esModule",{value:!0})
var j,w,k,z,Z,x={}
Object.defineProperty(x,"__esModule",{value:!0}),x.DocumentTypeCode=x.TaxSchemeCode=x.TaxCategoryCode=x.UnitCode=void 0,(w=j||(x.UnitCode=j={})).Kilogram="KGM",w.Gram="GRM",w.Milligram="MGM",w.Tonne="TNE",w.Liter="LTR",w.Milliliter="MLT",w.CubicMillimeter="MMQ",w.CubicCentimeter="CMQ",w.CubicDecimeter="DMQ",w.CubicMeter="MTQ",w.Millimeter="MMT",w.Centimeter="CMT",w.Decimeter="DMT",w.Meter="MTR",w.Kilometer="KMT",w.SquareMeter="MTK",w.Each="EA",w.Piece="PCE",w.NumberOfPairs="NPR",w.Second="SEC",w.Minute="MIN",w.Hour="HUR",w.Day="DAY",w.Week="WEE",w.Month="MON",w.Year="ANN",w.KilowattHour="KWH",w.NumberOfArticles="NAR";(function(e){e.StandardRate="S",e.ZeroRated="Z",e.ExemptFromTax="E",e.VATReverseCharge="AE",e.FreeExportItem="G",e.OutsideScopeOfTax="O",e.VATExemptIntraCommunity="K",e.CanaryIslandsIndirectTax="L",e.CeutaMelillaTax="M",e.HigherRate="H",e.LowerRate="AA",e.TransferredVAT="B",e.MixedTaxRate="A",e.ExemptForResale="AB",e.VATReverseChargeAlt="AC",e.VATExemptIntraCommunityAlt="AD",e.ExemptFromTaxDeprecated="C",e.ExemptArticle309="D"})(k||(x.TaxCategoryCode=k={})),function(e){e.ProfitTax="AAA",e.CorporateIncomeTax="AAB",e.PersonalIncomeTax="AAC",e.SocialSecurityTax="AAD",e.PropertyTax="AAE",e.InheritanceTax="AAF",e.GiftTax="AAG",e.CapitalGainsTax="AAH",e.WealthTax="AAI",e.StampDuty="AAJ",e.ConsumptionTax="CST",e.CustomsDuty="CUS",e.EnvironmentalTax="ENV",e.ExciseTax="EXC",e.ExportTax="EXP",e.FreightTax="FRT",e.GoodsAndServicesTax="GST",e.ImportTax="IMP",e.OtherTax="OTH",e.SalesTax="SAL",e.TurnoverTax="TOT",e.ValueAddedTax="VAT"}(z||(x.TaxSchemeCode=z={})),function(e){e.Order="Order",e.OrderResponse="OrderResponse",e.OrderChange="OrderChange",e.OrderCancellation="OrderCancellation",e.Quotation="Quotation",e.DespatchAdvice="DespatchAdvice",e.ReceiptAdvice="ReceiptAdvice",e.Invoice="Invoice",e.CreditNote="CreditNote",e.DebitNote="DebitNote",e.SelfBilledInvoice="SelfBilledInvoice",e.RemittanceAdvice="RemittanceAdvice",e.Statement="Statement",e.CertificateOfOrigin="CertificateOfOrigin",e.Contract="Contract",e.Timesheet="Timesheet",e.Waybill="Waybill",e.Manifest="Manifest"}(Z||(x.DocumentTypeCode=Z={}))
var D={}
Object.defineProperty(D,"__esModule",{value:!0})
var T={}
Object.defineProperty(T,"__esModule",{value:!0})
var E={}
function U(e){return e.replace(/\s+/g,"").toUpperCase()}function N(e){var t
if(null==(t=e.name)||!t.nameIdentifier||0===e.name.nameIdentifier.length)return""
const n=e.name.nameIdentifier.find((e=>"LEGL"===e.naturalPersonNameIdentifierType))||e.name.nameIdentifier[0],r=[]
return n.secondaryIdentifier&&r.push(n.secondaryIdentifier),r.push(n.primaryIdentifier),r.join(" ")}function A(e){var t
return null!=(t=e.name)&&t.nameIdentifier&&0!==e.name.nameIdentifier.length?(e.name.nameIdentifier.find((e=>"LEGL"===e.legalPersonNameIdentifierType))||e.name.nameIdentifier[0]).legalPersonName:""}Object.defineProperty(E,"__esModule",{value:!0}),E.normalizeForHashing=U,E.generateNameHash=async function(e){let t
if("string"==typeof e)t=e
else if("originatorPerson"in e)t=function(e){return e.originatorPerson.map((e=>e.naturalPerson?N(e.naturalPerson):e.legalPerson?A(e.legalPerson):"")).filter((e=>e.length>0))}(e).join(" ")
else{if(!("beneficiaryPerson"in e))throw new Error("Invalid input type. Expected string, IVMS101 Originator, or IVMS101 Beneficiary")
t=function(e){return e.beneficiaryPerson.map((e=>e.naturalPerson?N(e.naturalPerson):e.legalPerson?A(e.legalPerson):"")).filter((e=>e.length>0))}(e).join(" ")}const n=U(t),r=(new TextEncoder).encode(n)
let i
if(typeof globalThis<"u"&&"crypto"in globalThis&&globalThis.crypto&&"subtle"in globalThis.crypto)i=await globalThis.crypto.subtle.digest("SHA-256",r)
else try{const e=(await new Function("specifier","return import(specifier)")("crypto")).createHash("sha256").update(r).digest()
i=e.buffer.slice(e.byteOffset,e.byteOffset+e.byteLength)}catch{throw new Error("No crypto implementation available. This environment does not support Web Crypto API or Node.js crypto module.")}return Array.from(new Uint8Array(i)).map((e=>e.toString(16).padStart(2,"0"))).join("")}
var C={},M={},R={},L={},F={};(function(e){Object.defineProperty(e,"__esModule",{value:!0}),e.globalConfig=e.$ZodEncodeError=e.$ZodAsyncError=e.$brand=e.NEVER=void 0,e.$constructor=function(e,t,n){function r(n,r){var i
Object.defineProperty(n,"_zod",{value:n._zod??{},enumerable:!1}),(i=n._zod).traits??(i.traits=new Set),n._zod.traits.add(e),t(n,r)
for(const e in a.prototype)e in n||Object.defineProperty(n,e,{value:a.prototype[e].bind(n)})
n._zod.constr=a,n._zod.def=r}const i=(null==n?void 0:n.Parent)??Object
class o extends i{}function a(e){var t
const i=null!=n&&n.Parent?new o:this
r(i,e),(t=i._zod).deferred??(t.deferred=[])
for(const n of i._zod.deferred)n()
return i}return Object.defineProperty(o,"name",{value:e}),Object.defineProperty(a,"init",{value:r}),Object.defineProperty(a,Symbol.hasInstance,{value:t=>{var r,i
return!!(null!=n&&n.Parent&&t instanceof n.Parent)||(null==(i=null==(r=null==t?void 0:t._zod)?void 0:r.traits)?void 0:i.has(e))}}),Object.defineProperty(a,"name",{value:e}),a},e.config=function(t){return t&&Object.assign(e.globalConfig,t),e.globalConfig},e.NEVER=Object.freeze({status:"aborted"}),e.$brand=Symbol("zod_brand")
class t extends Error{constructor(){super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")}}e.$ZodAsyncError=t
class n extends Error{constructor(e){super(`Encountered unidirectional transform during encode: ${e}`),this.name="ZodEncodeError"}}e.$ZodEncodeError=n,e.globalConfig={}})(F)
var B={},V={},G={}
function J(e){return{get value(){{const t=e()
return Object.defineProperty(this,"value",{value:t}),t}}}}Object.defineProperty(G,"__esModule",{value:!0}),G.Class=G.BIGINT_FORMAT_RANGES=G.NUMBER_FORMAT_RANGES=G.primitiveTypes=G.propertyKeyTypes=G.getParsedType=G.allowsEval=G.captureStackTrace=void 0,G.assertEqual=function(e){return e},G.assertNotEqual=function(e){return e},G.assertIs=function(e){},G.assertNever=function(e){throw new Error},G.assert=function(e){},G.getEnumValues=function(e){const t=Object.values(e).filter((e=>"number"==typeof e))
return Object.entries(e).filter((([e,n])=>-1===t.indexOf(+e))).map((([e,t])=>t))},G.joinValues=function(e,t="|"){return e.map((e=>Q(e))).join(t)},G.jsonStringifyReplacer=function(e,t){return"bigint"==typeof t?t.toString():t},G.cached=J,G.nullish=function(e){return null==e},G.cleanRegex=function(e){const t=e.startsWith("^")?1:0,n=e.endsWith("$")?e.length-1:e.length
return e.slice(t,n)},G.floatSafeRemainder=function(e,t){const n=(e.toString().split(".")[1]||"").length,r=t.toString()
let i=(r.split(".")[1]||"").length
if(0===i&&/\d?e-\d?/.test(r)){const e=r.match(/\d?e-(\d?)/)
null!=e&&e[1]&&(i=Number.parseInt(e[1]))}const o=n>i?n:i,a=Number.parseInt(e.toFixed(o).replace(".","")),u=Number.parseInt(t.toFixed(o).replace(".",""))
return a%u/10**o},G.defineLazy=function(e,t,n){let r
Object.defineProperty(e,t,{get(){if(r!==W)return void 0===r&&(r=W,r=n()),r},set(n){Object.defineProperty(e,t,{value:n})},configurable:!0})},G.objectClone=function(e){return Object.create(Object.getPrototypeOf(e),Object.getOwnPropertyDescriptors(e))},G.assignProp=K,G.mergeDefs=X,G.cloneDef=function(e){return X(e._zod.def)},G.getElementAtPath=function(e,t){return t?t.reduce(((e,t)=>null==e?void 0:e[t]),e):e},G.promiseAllObject=function(e){const t=Object.keys(e),n=t.map((t=>e[t]))
return Promise.all(n).then((e=>{const n={}
for(let r=0;r<t.length;r++)n[t[r]]=e[r]
return n}))},G.randomString=function(e=10){const t="abcdefghijklmnopqrstuvwxyz"
let n=""
for(let r=0;r<e;r++)n+=t[Math.floor(26*Math.random())]
return n},G.esc=function(e){return JSON.stringify(e)},G.isObject=H,G.isPlainObject=q,G.shallowClone=function(e){return q(e)?{...e}:Array.isArray(e)?[...e]:e},G.numKeys=function(e){let t=0
for(const n in e)Object.prototype.hasOwnProperty.call(e,n)&&t++
return t},G.escapeRegex=function(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")},G.clone=Y,G.normalizeParams=function(e){const t=e
if(!t)return{}
if("string"==typeof t)return{error:()=>t}
if(void 0!==(null==t?void 0:t.message)){if(void 0!==(null==t?void 0:t.error))throw new Error("Cannot specify both `message` and `error` params")
t.error=t.message}return delete t.message,"string"==typeof t.error?{...t,error:()=>t.error}:t}
G.createTransparentProxy=function(e){let t
return new Proxy({},{get:(n,r,i)=>(t??(t=e()),Reflect.get(t,r,i)),set:(n,r,i,o)=>(t??(t=e()),Reflect.set(t,r,i,o)),has:(n,r)=>(t??(t=e()),Reflect.has(t,r)),deleteProperty:(n,r)=>(t??(t=e()),Reflect.deleteProperty(t,r)),ownKeys:n=>(t??(t=e()),Reflect.ownKeys(t)),getOwnPropertyDescriptor:(n,r)=>(t??(t=e()),Reflect.getOwnPropertyDescriptor(t,r)),defineProperty:(n,r,i)=>(t??(t=e()),Reflect.defineProperty(t,r,i))})},G.stringifyPrimitive=Q,G.optionalKeys=function(e){return Object.keys(e).filter((t=>"optional"===e[t]._zod.optin&&"optional"===e[t]._zod.optout))},G.pick=function(e,t){const n=e._zod.def,r=X(e._zod.def,{get shape(){const e={}
for(const r in t){if(!(r in n.shape))throw new Error(`Unrecognized key: "${r}"`)
t[r]&&(e[r]=n.shape[r])}return K(this,"shape",e),e},checks:[]})
return Y(e,r)},G.omit=function(e,t){const n=e._zod.def,r=X(e._zod.def,{get shape(){const r={...e._zod.def.shape}
for(const e in t){if(!(e in n.shape))throw new Error(`Unrecognized key: "${e}"`)
t[e]&&delete r[e]}return K(this,"shape",r),r},checks:[]})
return Y(e,r)},G.extend=function(e,t){if(!q(t))throw new Error("Invalid input to extend: expected a plain object")
const n=e._zod.def.checks
if(n&&n.length>0)throw new Error("Object schemas containing refinements cannot be extended. Use `.safeExtend()` instead.")
const r=X(e._zod.def,{get shape(){const n={...e._zod.def.shape,...t}
return K(this,"shape",n),n},checks:[]})
return Y(e,r)},G.safeExtend=function(e,t){if(!q(t))throw new Error("Invalid input to safeExtend: expected a plain object")
const n={...e._zod.def,get shape(){const n={...e._zod.def.shape,...t}
return K(this,"shape",n),n},checks:e._zod.def.checks}
return Y(e,n)},G.merge=function(e,t){const n=X(e._zod.def,{get shape(){const n={...e._zod.def.shape,...t._zod.def.shape}
return K(this,"shape",n),n},get catchall(){return t._zod.def.catchall},checks:[]})
return Y(e,n)},G.partial=function(e,t,n){const r=X(t._zod.def,{get shape(){const r=t._zod.def.shape,i={...r}
if(n)for(const t in n){if(!(t in r))throw new Error(`Unrecognized key: "${t}"`)
n[t]&&(i[t]=e?new e({type:"optional",innerType:r[t]}):r[t])}else for(const t in r)i[t]=e?new e({type:"optional",innerType:r[t]}):r[t]
return K(this,"shape",i),i},checks:[]})
return Y(t,r)},G.required=function(e,t,n){const r=X(t._zod.def,{get shape(){const r=t._zod.def.shape,i={...r}
if(n)for(const t in n){if(!(t in i))throw new Error(`Unrecognized key: "${t}"`)
n[t]&&(i[t]=new e({type:"nonoptional",innerType:r[t]}))}else for(const t in r)i[t]=new e({type:"nonoptional",innerType:r[t]})
return K(this,"shape",i),i},checks:[]})
return Y(t,r)},G.aborted=function(e,t=0){var n
if(!0===e.aborted)return!0
for(let r=t;r<e.issues.length;r++)if(!0!==(null==(n=e.issues[r])?void 0:n.continue))return!0
return!1},G.prefixIssues=function(e,t){return t.map((t=>{var n
return(n=t).path??(n.path=[]),t.path.unshift(e),t}))},G.unwrapMessage=ee,G.finalizeIssue=function(e,t,n){var r,i,o,a,u,s
const c={...e,path:e.path??[]}
if(!e.message){const l=ee(null==(o=null==(i=null==(r=e.inst)?void 0:r._zod.def)?void 0:i.error)?void 0:o.call(i,e))??ee(null==(a=null==t?void 0:t.error)?void 0:a.call(t,e))??ee(null==(u=n.customError)?void 0:u.call(n,e))??ee(null==(s=n.localeError)?void 0:s.call(n,e))??"Invalid input"
c.message=l}return delete c.inst,delete c.continue,null!=t&&t.reportInput||delete c.input,c},G.getSizableOrigin=function(e){return e instanceof Set?"set":e instanceof Map?"map":e instanceof File?"file":"unknown"},G.getLengthableOrigin=function(e){return Array.isArray(e)?"array":"string"==typeof e?"string":"unknown"},G.issue=function(...e){const[t,n,r]=e
return"string"==typeof t?{message:t,code:"custom",input:n,inst:r}:{...t}},G.cleanEnum=function(e){return Object.entries(e).filter((([e,t])=>Number.isNaN(Number.parseInt(e,10)))).map((e=>e[1]))},G.base64ToUint8Array=te,G.uint8ArrayToBase64=ne,G.base64urlToUint8Array=function(e){const t=e.replace(/-/g,"+").replace(/_/g,"/"),n="=".repeat((4-t.length%4)%4)
return te(t+n)},G.uint8ArrayToBase64url=function(e){return ne(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=/g,"")},G.hexToUint8Array=function(e){const t=e.replace(/^0x/,"")
if(t.length%2!=0)throw new Error("Invalid hex string length")
const n=new Uint8Array(t.length/2)
for(let r=0;r<t.length;r+=2)n[r/2]=Number.parseInt(t.slice(r,r+2),16)
return n},G.uint8ArrayToHex=function(e){return Array.from(e).map((e=>e.toString(16).padStart(2,"0"))).join("")}
const W=Symbol("evaluating")
function K(e,t,n){Object.defineProperty(e,t,{value:n,writable:!0,enumerable:!0,configurable:!0})}function X(...e){const t={}
for(const n of e){const e=Object.getOwnPropertyDescriptors(n)
Object.assign(t,e)}return Object.defineProperties({},t)}function H(e){return"object"==typeof e&&null!==e&&!Array.isArray(e)}function q(e){if(!1===H(e))return!1
const t=e.constructor
if(void 0===t)return!0
const n=t.prototype
return!(!1===H(n)||!1===Object.prototype.hasOwnProperty.call(n,"isPrototypeOf"))}G.captureStackTrace="captureStackTrace"in Error?Error.captureStackTrace:(...e)=>{},G.allowsEval=J((()=>{var e
if(typeof navigator<"u"&&null!=(e=null==navigator?void 0:navigator.userAgent)&&e.includes("Cloudflare"))return!1
try{return new Function(""),!0}catch{return!1}}))
function Y(e,t,n){const r=new e._zod.constr(t??e._zod.def)
return(!t||null!=n&&n.parent)&&(r._zod.parent=e),r}function Q(e){return"bigint"==typeof e?e.toString()+"n":"string"==typeof e?`"${e}"`:`${e}`}function ee(e){return"string"==typeof e?e:null==e?void 0:e.message}function te(e){const t=atob(e),n=new Uint8Array(t.length)
for(let r=0;r<t.length;r++)n[r]=t.charCodeAt(r)
return n}function ne(e){let t=""
for(let n=0;n<e.length;n++)t+=String.fromCharCode(e[n])
return btoa(t)}G.getParsedType=e=>{const t=typeof e
switch(t){case"undefined":return"undefined"
case"string":return"string"
case"number":return Number.isNaN(e)?"nan":"number"
case"boolean":return"boolean"
case"function":return"function"
case"bigint":return"bigint"
case"symbol":return"symbol"
case"object":return Array.isArray(e)?"array":null===e?"null":e.then&&"function"==typeof e.then&&e.catch&&"function"==typeof e.catch?"promise":typeof Map<"u"&&e instanceof Map?"map":typeof Set<"u"&&e instanceof Set?"set":typeof Date<"u"&&e instanceof Date?"date":typeof File<"u"&&e instanceof File?"file":"object"
default:throw new Error(`Unknown data type: ${t}`)}},G.propertyKeyTypes=new Set(["string","number","symbol"]),G.primitiveTypes=new Set(["string","number","bigint","boolean","symbol","undefined"]),G.NUMBER_FORMAT_RANGES={safeint:[Number.MIN_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],int32:[-2147483648,2147483647],uint32:[0,4294967295],float32:[-34028234663852886e22,34028234663852886e22],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]},G.BIGINT_FORMAT_RANGES={int64:[BigInt("-9223372036854775808"),BigInt("9223372036854775807")],uint64:[BigInt(0),BigInt("18446744073709551615")]}
G.Class=class{constructor(...e){}}
var re=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),ie=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),oe=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var n in e)"default"!==n&&Object.prototype.hasOwnProperty.call(e,n)&&re(t,e,n)
return ie(t,e),t}
Object.defineProperty(V,"__esModule",{value:!0}),V.$ZodRealError=V.$ZodError=void 0,V.flattenError=function(e,t=(e=>e.message)){const n={},r=[]
for(const i of e.issues)i.path.length>0?(n[i.path[0]]=n[i.path[0]]||[],n[i.path[0]].push(t(i))):r.push(t(i))
return{formErrors:r,fieldErrors:n}},V.formatError=function(e,t=(e=>e.message)){const n={_errors:[]},r=e=>{for(const i of e.issues)if("invalid_union"===i.code&&i.errors.length)i.errors.map((e=>r({issues:e})))
else if("invalid_key"===i.code)r({issues:i.issues})
else if("invalid_element"===i.code)r({issues:i.issues})
else if(0===i.path.length)n._errors.push(t(i))
else{let e=n,r=0
for(;r<i.path.length;){const n=i.path[r]
r===i.path.length-1?(e[n]=e[n]||{_errors:[]},e[n]._errors.push(t(i))):e[n]=e[n]||{_errors:[]},e=e[n],r++}}}
return r(e),n},V.treeifyError=function(e,t=(e=>e.message)){const n={errors:[]},r=(e,i=[])=>{var o,a
for(const u of e.issues)if("invalid_union"===u.code&&u.errors.length)u.errors.map((e=>r({issues:e},u.path)))
else if("invalid_key"===u.code)r({issues:u.issues},u.path)
else if("invalid_element"===u.code)r({issues:u.issues},u.path)
else{const e=[...i,...u.path]
if(0===e.length){n.errors.push(t(u))
continue}let r=n,s=0
for(;s<e.length;){const n=e[s],i=s===e.length-1
"string"==typeof n?(r.properties??(r.properties={}),(o=r.properties)[n]??(o[n]={errors:[]}),r=r.properties[n]):(r.items??(r.items=[]),(a=r.items)[n]??(a[n]={errors:[]}),r=r.items[n]),i&&r.errors.push(t(u)),s++}}}
return r(e),n},V.toDotPath=ce,V.prettifyError=function(e){var t
const n=[],r=[...e.issues].sort(((e,t)=>(e.path??[]).length-(t.path??[]).length))
for(const i of r)n.push(`✖ ${i.message}`),null!=(t=i.path)&&t.length&&n.push(`  → at ${ce(i.path)}`)
return n.join("\n")}
const ae=F,ue=oe(G),se=(e,t)=>{e.name="$ZodError",Object.defineProperty(e,"_zod",{value:e._zod,enumerable:!1}),Object.defineProperty(e,"issues",{value:t,enumerable:!1}),e.message=JSON.stringify(t,ue.jsonStringifyReplacer,2),Object.defineProperty(e,"toString",{value:()=>e.message,enumerable:!1})}
function ce(e){const t=[],n=e.map((e=>"object"==typeof e?e.key:e))
for(const r of n)"number"==typeof r?t.push(`[${r}]`):"symbol"==typeof r?t.push(`[${JSON.stringify(String(r))}]`):/[^\w$]/.test(r)?t.push(`[${JSON.stringify(r)}]`):(t.length&&t.push("."),t.push(r))
return t.join("")}V.$ZodError=(0,ae.$constructor)("$ZodError",se),V.$ZodRealError=(0,ae.$constructor)("$ZodError",se,{Parent:Error}),function(e){var t=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),n=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var r={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&t(r,e,i)
return n(r,e),r}
Object.defineProperty(e,"__esModule",{value:!0}),e.safeDecodeAsync=e._safeDecodeAsync=e.safeEncodeAsync=e._safeEncodeAsync=e.safeDecode=e._safeDecode=e.safeEncode=e._safeEncode=e.decodeAsync=e._decodeAsync=e.encodeAsync=e._encodeAsync=e.decode=e._decode=e.encode=e._encode=e.safeParseAsync=e._safeParseAsync=e.safeParse=e._safeParse=e.parseAsync=e._parseAsync=e.parse=e._parse=void 0
const i=r(F),o=r(V),a=r(G)
e._parse=e=>(t,n,r,o)=>{const u=r?Object.assign(r,{async:!1}):{async:!1},s=t._zod.run({value:n,issues:[]},u)
if(s instanceof Promise)throw new i.$ZodAsyncError
if(s.issues.length){const t=new((null==o?void 0:o.Err)??e)(s.issues.map((e=>a.finalizeIssue(e,u,i.config()))))
throw a.captureStackTrace(t,null==o?void 0:o.callee),t}return s.value},e.parse=(0,e._parse)(o.$ZodRealError)
e._parseAsync=e=>async(t,n,r,o)=>{const u=r?Object.assign(r,{async:!0}):{async:!0}
let s=t._zod.run({value:n,issues:[]},u)
if(s instanceof Promise&&(s=await s),s.issues.length){const t=new((null==o?void 0:o.Err)??e)(s.issues.map((e=>a.finalizeIssue(e,u,i.config()))))
throw a.captureStackTrace(t,null==o?void 0:o.callee),t}return s.value},e.parseAsync=(0,e._parseAsync)(o.$ZodRealError)
e._safeParse=e=>(t,n,r)=>{const u=r?{...r,async:!1}:{async:!1},s=t._zod.run({value:n,issues:[]},u)
if(s instanceof Promise)throw new i.$ZodAsyncError
return s.issues.length?{success:!1,error:new(e??o.$ZodError)(s.issues.map((e=>a.finalizeIssue(e,u,i.config()))))}:{success:!0,data:s.value}},e.safeParse=(0,e._safeParse)(o.$ZodRealError)
e._safeParseAsync=e=>async(t,n,r)=>{const o=r?Object.assign(r,{async:!0}):{async:!0}
let u=t._zod.run({value:n,issues:[]},o)
return u instanceof Promise&&(u=await u),u.issues.length?{success:!1,error:new e(u.issues.map((e=>a.finalizeIssue(e,o,i.config()))))}:{success:!0,data:u.value}},e.safeParseAsync=(0,e._safeParseAsync)(o.$ZodRealError)
e._encode=t=>(n,r,i)=>{const o=i?Object.assign(i,{direction:"backward"}):{direction:"backward"}
return(0,e._parse)(t)(n,r,o)},e.encode=(0,e._encode)(o.$ZodRealError)
e._decode=t=>(n,r,i)=>(0,e._parse)(t)(n,r,i),e.decode=(0,e._decode)(o.$ZodRealError)
e._encodeAsync=t=>async(n,r,i)=>{const o=i?Object.assign(i,{direction:"backward"}):{direction:"backward"}
return(0,e._parseAsync)(t)(n,r,o)},e.encodeAsync=(0,e._encodeAsync)(o.$ZodRealError)
e._decodeAsync=t=>async(n,r,i)=>(0,e._parseAsync)(t)(n,r,i),e.decodeAsync=(0,e._decodeAsync)(o.$ZodRealError)
e._safeEncode=t=>(n,r,i)=>{const o=i?Object.assign(i,{direction:"backward"}):{direction:"backward"}
return(0,e._safeParse)(t)(n,r,o)},e.safeEncode=(0,e._safeEncode)(o.$ZodRealError)
e._safeDecode=t=>(n,r,i)=>(0,e._safeParse)(t)(n,r,i),e.safeDecode=(0,e._safeDecode)(o.$ZodRealError)
e._safeEncodeAsync=t=>async(n,r,i)=>{const o=i?Object.assign(i,{direction:"backward"}):{direction:"backward"}
return(0,e._safeParseAsync)(t)(n,r,o)},e.safeEncodeAsync=(0,e._safeEncodeAsync)(o.$ZodRealError)
e._safeDecodeAsync=t=>async(n,r,i)=>(0,e._safeParseAsync)(t)(n,r,i),e.safeDecodeAsync=(0,e._safeDecodeAsync)(o.$ZodRealError)}(B)
var le={},de={},me={};(function(e){Object.defineProperty(e,"__esModule",{value:!0}),e.sha384_base64=e.sha384_hex=e.sha256_base64url=e.sha256_base64=e.sha256_hex=e.sha1_base64url=e.sha1_base64=e.sha1_hex=e.md5_base64url=e.md5_base64=e.md5_hex=e.hex=e.uppercase=e.lowercase=e.undefined=e.null=e.boolean=e.number=e.integer=e.bigint=e.string=e.date=e.e164=e.domain=e.hostname=e.base64url=e.base64=e.cidrv6=e.cidrv4=e.ipv6=e.ipv4=e.browserEmail=e.idnEmail=e.unicodeEmail=e.rfc5322Email=e.html5Email=e.email=e.uuid7=e.uuid6=e.uuid4=e.uuid=e.guid=e.extendedDuration=e.duration=e.nanoid=e.ksuid=e.xid=e.ulid=e.cuid2=e.cuid=void 0,e.sha512_base64url=e.sha512_base64=e.sha512_hex=e.sha384_base64url=void 0,e.emoji=function(){return new RegExp(t,"u")},e.time=function(e){return new RegExp(`^${r(e)}$`)},e.datetime=function(e){const t=r({precision:e.precision}),i=["Z"]
e.local&&i.push(""),e.offset&&i.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)")
const o=`${t}(?:${i.join("|")})`
return new RegExp(`^${n}T(?:${o})$`)},e.cuid=/^[cC][^\s-]{8,}$/,e.cuid2=/^[0-9a-z]+$/,e.ulid=/^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/,e.xid=/^[0-9a-vA-V]{20}$/,e.ksuid=/^[A-Za-z0-9]{27}$/,e.nanoid=/^[a-zA-Z0-9_-]{21}$/,e.duration=/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,e.extendedDuration=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,e.guid=/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/
e.uuid=e=>e?new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`):/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,e.uuid4=(0,e.uuid)(4),e.uuid6=(0,e.uuid)(6),e.uuid7=(0,e.uuid)(7),e.email=/^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,e.html5Email=/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,e.rfc5322Email=/^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,e.unicodeEmail=/^[^\s@"]{1,64}@[^\s@]{1,255}$/u,e.idnEmail=e.unicodeEmail,e.browserEmail=/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/
const t="^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$"
e.ipv4=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,e.ipv6=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,e.cidrv4=/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,e.cidrv6=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,e.base64=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,e.base64url=/^[A-Za-z0-9_-]*$/,e.hostname=/^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,e.domain=/^([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/,e.e164=/^\+(?:[0-9]){6,14}[0-9]$/
const n="(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))"
function r(e){const t="(?:[01]\\d|2[0-3]):[0-5]\\d"
return"number"==typeof e.precision?-1===e.precision?`${t}`:0===e.precision?`${t}:[0-5]\\d`:`${t}:[0-5]\\d\\.\\d{${e.precision}}`:`${t}(?::[0-5]\\d(?:\\.\\d+)?)?`}e.date=new RegExp(`^${n}$`)
e.string=e=>{const t=e?`[\\s\\S]{${(null==e?void 0:e.minimum)??0},${(null==e?void 0:e.maximum)??""}}`:"[\\s\\S]*"
return new RegExp(`^${t}$`)},e.bigint=/^-?\d+n?$/,e.integer=/^-?\d+$/,e.number=/^-?\d+(?:\.\d+)?/,e.boolean=/^(?:true|false)$/i
e.null=/^null$/i
function i(e,t){return new RegExp(`^[A-Za-z0-9+/]{${e}}${t}$`)}function o(e){return new RegExp(`^[A-Za-z0-9_-]{${e}}$`)}e.undefined=/^undefined$/i,e.lowercase=/^[^A-Z]*$/,e.uppercase=/^[^a-z]*$/,e.hex=/^[0-9a-fA-F]*$/,e.md5_hex=/^[0-9a-fA-F]{32}$/,e.md5_base64=i(22,"=="),e.md5_base64url=o(22),e.sha1_hex=/^[0-9a-fA-F]{40}$/,e.sha1_base64=i(27,"="),e.sha1_base64url=o(27),e.sha256_hex=/^[0-9a-fA-F]{64}$/,e.sha256_base64=i(43,"="),e.sha256_base64url=o(43),e.sha384_hex=/^[0-9a-fA-F]{96}$/,e.sha384_base64=i(64,""),e.sha384_base64url=o(64),e.sha512_hex=/^[0-9a-fA-F]{128}$/,e.sha512_base64=i(86,"=="),e.sha512_base64url=o(86)})(me),function(e){var t=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),n=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var r={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&t(r,e,i)
return n(r,e),r}
Object.defineProperty(e,"__esModule",{value:!0}),e.$ZodCheckOverwrite=e.$ZodCheckMimeType=e.$ZodCheckProperty=e.$ZodCheckEndsWith=e.$ZodCheckStartsWith=e.$ZodCheckIncludes=e.$ZodCheckUpperCase=e.$ZodCheckLowerCase=e.$ZodCheckRegex=e.$ZodCheckStringFormat=e.$ZodCheckLengthEquals=e.$ZodCheckMinLength=e.$ZodCheckMaxLength=e.$ZodCheckSizeEquals=e.$ZodCheckMinSize=e.$ZodCheckMaxSize=e.$ZodCheckBigIntFormat=e.$ZodCheckNumberFormat=e.$ZodCheckMultipleOf=e.$ZodCheckGreaterThan=e.$ZodCheckLessThan=e.$ZodCheck=void 0
const i=r(F),o=r(me),a=r(G)
e.$ZodCheck=i.$constructor("$ZodCheck",((e,t)=>{var n
e._zod??(e._zod={}),e._zod.def=t,(n=e._zod).onattach??(n.onattach=[])}))
const u={number:"number",bigint:"bigint",object:"date"}
function s(e,t,n){e.issues.length&&t.issues.push(...a.prefixIssues(n,e.issues))}e.$ZodCheckLessThan=i.$constructor("$ZodCheckLessThan",((t,n)=>{e.$ZodCheck.init(t,n)
const r=u[typeof n.value]
t._zod.onattach.push((e=>{const t=e._zod.bag,r=(n.inclusive?t.maximum:t.exclusiveMaximum)??Number.POSITIVE_INFINITY
n.value<r&&(n.inclusive?t.maximum=n.value:t.exclusiveMaximum=n.value)})),t._zod.check=e=>{(n.inclusive?e.value<=n.value:e.value<n.value)||e.issues.push({origin:r,code:"too_big",maximum:n.value,input:e.value,inclusive:n.inclusive,inst:t,continue:!n.abort})}})),e.$ZodCheckGreaterThan=i.$constructor("$ZodCheckGreaterThan",((t,n)=>{e.$ZodCheck.init(t,n)
const r=u[typeof n.value]
t._zod.onattach.push((e=>{const t=e._zod.bag,r=(n.inclusive?t.minimum:t.exclusiveMinimum)??Number.NEGATIVE_INFINITY
n.value>r&&(n.inclusive?t.minimum=n.value:t.exclusiveMinimum=n.value)})),t._zod.check=e=>{(n.inclusive?e.value>=n.value:e.value>n.value)||e.issues.push({origin:r,code:"too_small",minimum:n.value,input:e.value,inclusive:n.inclusive,inst:t,continue:!n.abort})}})),e.$ZodCheckMultipleOf=i.$constructor("$ZodCheckMultipleOf",((t,n)=>{e.$ZodCheck.init(t,n),t._zod.onattach.push((e=>{var t;(t=e._zod.bag).multipleOf??(t.multipleOf=n.value)})),t._zod.check=e=>{if(typeof e.value!=typeof n.value)throw new Error("Cannot mix number and bigint in multiple_of check.");("bigint"==typeof e.value?e.value%n.value===BigInt(0):0===a.floatSafeRemainder(e.value,n.value))||e.issues.push({origin:typeof e.value,code:"not_multiple_of",divisor:n.value,input:e.value,inst:t,continue:!n.abort})}})),e.$ZodCheckNumberFormat=i.$constructor("$ZodCheckNumberFormat",((t,n)=>{var r
e.$ZodCheck.init(t,n),n.format=n.format||"float64"
const i=null==(r=n.format)?void 0:r.includes("int"),u=i?"int":"number",[s,c]=a.NUMBER_FORMAT_RANGES[n.format]
t._zod.onattach.push((e=>{const t=e._zod.bag
t.format=n.format,t.minimum=s,t.maximum=c,i&&(t.pattern=o.integer)})),t._zod.check=e=>{const r=e.value
if(i){if(!Number.isInteger(r))return void e.issues.push({expected:u,format:n.format,code:"invalid_type",continue:!1,input:r,inst:t})
if(!Number.isSafeInteger(r))return void(r>0?e.issues.push({input:r,code:"too_big",maximum:Number.MAX_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:t,origin:u,continue:!n.abort}):e.issues.push({input:r,code:"too_small",minimum:Number.MIN_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:t,origin:u,continue:!n.abort}))}r<s&&e.issues.push({origin:"number",input:r,code:"too_small",minimum:s,inclusive:!0,inst:t,continue:!n.abort}),r>c&&e.issues.push({origin:"number",input:r,code:"too_big",maximum:c,inst:t})}})),e.$ZodCheckBigIntFormat=i.$constructor("$ZodCheckBigIntFormat",((t,n)=>{e.$ZodCheck.init(t,n)
const[r,i]=a.BIGINT_FORMAT_RANGES[n.format]
t._zod.onattach.push((e=>{const t=e._zod.bag
t.format=n.format,t.minimum=r,t.maximum=i})),t._zod.check=e=>{const o=e.value
o<r&&e.issues.push({origin:"bigint",input:o,code:"too_small",minimum:r,inclusive:!0,inst:t,continue:!n.abort}),o>i&&e.issues.push({origin:"bigint",input:o,code:"too_big",maximum:i,inst:t})}})),e.$ZodCheckMaxSize=i.$constructor("$ZodCheckMaxSize",((t,n)=>{var r
e.$ZodCheck.init(t,n),(r=t._zod.def).when??(r.when=e=>{const t=e.value
return!a.nullish(t)&&void 0!==t.size}),t._zod.onattach.push((e=>{const t=e._zod.bag.maximum??Number.POSITIVE_INFINITY
n.maximum<t&&(e._zod.bag.maximum=n.maximum)})),t._zod.check=e=>{const r=e.value
r.size<=n.maximum||e.issues.push({origin:a.getSizableOrigin(r),code:"too_big",maximum:n.maximum,inclusive:!0,input:r,inst:t,continue:!n.abort})}})),e.$ZodCheckMinSize=i.$constructor("$ZodCheckMinSize",((t,n)=>{var r
e.$ZodCheck.init(t,n),(r=t._zod.def).when??(r.when=e=>{const t=e.value
return!a.nullish(t)&&void 0!==t.size}),t._zod.onattach.push((e=>{const t=e._zod.bag.minimum??Number.NEGATIVE_INFINITY
n.minimum>t&&(e._zod.bag.minimum=n.minimum)})),t._zod.check=e=>{const r=e.value
r.size>=n.minimum||e.issues.push({origin:a.getSizableOrigin(r),code:"too_small",minimum:n.minimum,inclusive:!0,input:r,inst:t,continue:!n.abort})}})),e.$ZodCheckSizeEquals=i.$constructor("$ZodCheckSizeEquals",((t,n)=>{var r
e.$ZodCheck.init(t,n),(r=t._zod.def).when??(r.when=e=>{const t=e.value
return!a.nullish(t)&&void 0!==t.size}),t._zod.onattach.push((e=>{const t=e._zod.bag
t.minimum=n.size,t.maximum=n.size,t.size=n.size})),t._zod.check=e=>{const r=e.value,i=r.size
if(i===n.size)return
const o=i>n.size
e.issues.push({origin:a.getSizableOrigin(r),...o?{code:"too_big",maximum:n.size}:{code:"too_small",minimum:n.size},inclusive:!0,exact:!0,input:e.value,inst:t,continue:!n.abort})}})),e.$ZodCheckMaxLength=i.$constructor("$ZodCheckMaxLength",((t,n)=>{var r
e.$ZodCheck.init(t,n),(r=t._zod.def).when??(r.when=e=>{const t=e.value
return!a.nullish(t)&&void 0!==t.length}),t._zod.onattach.push((e=>{const t=e._zod.bag.maximum??Number.POSITIVE_INFINITY
n.maximum<t&&(e._zod.bag.maximum=n.maximum)})),t._zod.check=e=>{const r=e.value
if(r.length<=n.maximum)return
const i=a.getLengthableOrigin(r)
e.issues.push({origin:i,code:"too_big",maximum:n.maximum,inclusive:!0,input:r,inst:t,continue:!n.abort})}})),e.$ZodCheckMinLength=i.$constructor("$ZodCheckMinLength",((t,n)=>{var r
e.$ZodCheck.init(t,n),(r=t._zod.def).when??(r.when=e=>{const t=e.value
return!a.nullish(t)&&void 0!==t.length}),t._zod.onattach.push((e=>{const t=e._zod.bag.minimum??Number.NEGATIVE_INFINITY
n.minimum>t&&(e._zod.bag.minimum=n.minimum)})),t._zod.check=e=>{const r=e.value
if(r.length>=n.minimum)return
const i=a.getLengthableOrigin(r)
e.issues.push({origin:i,code:"too_small",minimum:n.minimum,inclusive:!0,input:r,inst:t,continue:!n.abort})}})),e.$ZodCheckLengthEquals=i.$constructor("$ZodCheckLengthEquals",((t,n)=>{var r
e.$ZodCheck.init(t,n),(r=t._zod.def).when??(r.when=e=>{const t=e.value
return!a.nullish(t)&&void 0!==t.length}),t._zod.onattach.push((e=>{const t=e._zod.bag
t.minimum=n.length,t.maximum=n.length,t.length=n.length})),t._zod.check=e=>{const r=e.value,i=r.length
if(i===n.length)return
const o=a.getLengthableOrigin(r),u=i>n.length
e.issues.push({origin:o,...u?{code:"too_big",maximum:n.length}:{code:"too_small",minimum:n.length},inclusive:!0,exact:!0,input:e.value,inst:t,continue:!n.abort})}})),e.$ZodCheckStringFormat=i.$constructor("$ZodCheckStringFormat",((t,n)=>{var r,i
e.$ZodCheck.init(t,n),t._zod.onattach.push((e=>{const t=e._zod.bag
t.format=n.format,n.pattern&&(t.patterns??(t.patterns=new Set),t.patterns.add(n.pattern))})),n.pattern?(r=t._zod).check??(r.check=e=>{n.pattern.lastIndex=0,!n.pattern.test(e.value)&&e.issues.push({origin:"string",code:"invalid_format",format:n.format,input:e.value,...n.pattern?{pattern:n.pattern.toString()}:{},inst:t,continue:!n.abort})}):(i=t._zod).check??(i.check=()=>{})})),e.$ZodCheckRegex=i.$constructor("$ZodCheckRegex",((t,n)=>{e.$ZodCheckStringFormat.init(t,n),t._zod.check=e=>{n.pattern.lastIndex=0,!n.pattern.test(e.value)&&e.issues.push({origin:"string",code:"invalid_format",format:"regex",input:e.value,pattern:n.pattern.toString(),inst:t,continue:!n.abort})}})),e.$ZodCheckLowerCase=i.$constructor("$ZodCheckLowerCase",((t,n)=>{n.pattern??(n.pattern=o.lowercase),e.$ZodCheckStringFormat.init(t,n)})),e.$ZodCheckUpperCase=i.$constructor("$ZodCheckUpperCase",((t,n)=>{n.pattern??(n.pattern=o.uppercase),e.$ZodCheckStringFormat.init(t,n)})),e.$ZodCheckIncludes=i.$constructor("$ZodCheckIncludes",((t,n)=>{e.$ZodCheck.init(t,n)
const r=a.escapeRegex(n.includes),i=new RegExp("number"==typeof n.position?`^.{${n.position}}${r}`:r)
n.pattern=i,t._zod.onattach.push((e=>{const t=e._zod.bag
t.patterns??(t.patterns=new Set),t.patterns.add(i)})),t._zod.check=e=>{e.value.includes(n.includes,n.position)||e.issues.push({origin:"string",code:"invalid_format",format:"includes",includes:n.includes,input:e.value,inst:t,continue:!n.abort})}})),e.$ZodCheckStartsWith=i.$constructor("$ZodCheckStartsWith",((t,n)=>{e.$ZodCheck.init(t,n)
const r=new RegExp(`^${a.escapeRegex(n.prefix)}.*`)
n.pattern??(n.pattern=r),t._zod.onattach.push((e=>{const t=e._zod.bag
t.patterns??(t.patterns=new Set),t.patterns.add(r)})),t._zod.check=e=>{e.value.startsWith(n.prefix)||e.issues.push({origin:"string",code:"invalid_format",format:"starts_with",prefix:n.prefix,input:e.value,inst:t,continue:!n.abort})}})),e.$ZodCheckEndsWith=i.$constructor("$ZodCheckEndsWith",((t,n)=>{e.$ZodCheck.init(t,n)
const r=new RegExp(`.*${a.escapeRegex(n.suffix)}$`)
n.pattern??(n.pattern=r),t._zod.onattach.push((e=>{const t=e._zod.bag
t.patterns??(t.patterns=new Set),t.patterns.add(r)})),t._zod.check=e=>{e.value.endsWith(n.suffix)||e.issues.push({origin:"string",code:"invalid_format",format:"ends_with",suffix:n.suffix,input:e.value,inst:t,continue:!n.abort})}})),e.$ZodCheckProperty=i.$constructor("$ZodCheckProperty",((t,n)=>{e.$ZodCheck.init(t,n),t._zod.check=e=>{const t=n.schema._zod.run({value:e.value[n.property],issues:[]},{})
if(t instanceof Promise)return t.then((t=>s(t,e,n.property)))
s(t,e,n.property)}})),e.$ZodCheckMimeType=i.$constructor("$ZodCheckMimeType",((t,n)=>{e.$ZodCheck.init(t,n)
const r=new Set(n.mime)
t._zod.onattach.push((e=>{e._zod.bag.mime=n.mime})),t._zod.check=e=>{r.has(e.value.type)||e.issues.push({code:"invalid_value",values:n.mime,input:e.value.type,inst:t,continue:!n.abort})}})),e.$ZodCheckOverwrite=i.$constructor("$ZodCheckOverwrite",((t,n)=>{e.$ZodCheck.init(t,n),t._zod.check=e=>{e.value=n.tx(e.value)}}))}(de)
var fe={}
Object.defineProperty(fe,"__esModule",{value:!0}),fe.Doc=void 0
fe.Doc=class{constructor(e=[]){this.content=[],this.indent=0,this&&(this.args=e)}indented(e){this.indent+=1,e(this),this.indent-=1}write(e){if("function"==typeof e)return e(this,{execution:"sync"}),void e(this,{execution:"async"})
const t=e.split("\n").filter((e=>e)),n=Math.min(...t.map((e=>e.length-e.trimStart().length))),r=t.map((e=>e.slice(n))).map((e=>" ".repeat(2*this.indent)+e))
for(const i of r)this.content.push(i)}compile(){return new Function(...null==this?void 0:this.args,[...((null==this?void 0:this.content)??[""]).map((e=>`  ${e}`))].join("\n"))}}
var pe={}
Object.defineProperty(pe,"__esModule",{value:!0}),pe.version=void 0,pe.version={major:4,minor:1,patch:12},function(e){var t=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),n=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var r={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&t(r,e,i)
return n(r,e),r}
Object.defineProperty(e,"__esModule",{value:!0}),e.$ZodMap=e.$ZodRecord=e.$ZodTuple=e.$ZodIntersection=e.$ZodDiscriminatedUnion=e.$ZodUnion=e.$ZodObjectJIT=e.$ZodObject=e.$ZodArray=e.$ZodDate=e.$ZodVoid=e.$ZodNever=e.$ZodUnknown=e.$ZodAny=e.$ZodNull=e.$ZodUndefined=e.$ZodSymbol=e.$ZodBigIntFormat=e.$ZodBigInt=e.$ZodBoolean=e.$ZodNumberFormat=e.$ZodNumber=e.$ZodCustomStringFormat=e.$ZodJWT=e.$ZodE164=e.$ZodBase64URL=e.$ZodBase64=e.$ZodCIDRv6=e.$ZodCIDRv4=e.$ZodIPv6=e.$ZodIPv4=e.$ZodISODuration=e.$ZodISOTime=e.$ZodISODate=e.$ZodISODateTime=e.$ZodKSUID=e.$ZodXID=e.$ZodULID=e.$ZodCUID2=e.$ZodCUID=e.$ZodNanoID=e.$ZodEmoji=e.$ZodURL=e.$ZodEmail=e.$ZodUUID=e.$ZodGUID=e.$ZodStringFormat=e.$ZodString=e.clone=e.$ZodType=void 0,e.$ZodCustom=e.$ZodLazy=e.$ZodPromise=e.$ZodFunction=e.$ZodTemplateLiteral=e.$ZodReadonly=e.$ZodCodec=e.$ZodPipe=e.$ZodNaN=e.$ZodCatch=e.$ZodSuccess=e.$ZodNonOptional=e.$ZodPrefault=e.$ZodDefault=e.$ZodNullable=e.$ZodOptional=e.$ZodTransform=e.$ZodFile=e.$ZodLiteral=e.$ZodEnum=e.$ZodSet=void 0,e.isValidBase64=m,e.isValidBase64URL=f,e.isValidJWT=p
const i=r(de),o=r(F),a=fe,u=B,s=r(me),c=r(G),l=pe
e.$ZodType=o.$constructor("$ZodType",((e,t)=>{var n,r
e??(e={}),e._zod.def=t,e._zod.bag=e._zod.bag||{},e._zod.version=l.version
const i=[...e._zod.def.checks??[]]
e._zod.traits.has("$ZodCheck")&&i.unshift(e)
for(const o of i)for(const t of o._zod.onattach)t(e)
if(0===i.length)(r=e._zod).deferred??(r.deferred=[]),null==(n=e._zod.deferred)||n.push((()=>{e._zod.run=e._zod.parse}))
else{const t=(e,t,n)=>{let r,i=c.aborted(e)
for(const a of t){if(a._zod.def.when){if(!a._zod.def.when(e))continue}else if(i)continue
const t=e.issues.length,u=a._zod.check(e)
if(u instanceof Promise&&!1===(null==n?void 0:n.async))throw new o.$ZodAsyncError
if(r||u instanceof Promise)r=(r??Promise.resolve()).then((async()=>{await u,e.issues.length!==t&&(i||(i=c.aborted(e,t)))}))
else{if(e.issues.length===t)continue
i||(i=c.aborted(e,t))}}return r?r.then((()=>e)):e},n=(n,r,a)=>{if(c.aborted(n))return n.aborted=!0,n
const u=t(r,i,a)
if(u instanceof Promise){if(!1===a.async)throw new o.$ZodAsyncError
return u.then((t=>e._zod.parse(t,a)))}return e._zod.parse(u,a)}
e._zod.run=(r,a)=>{if(a.skipChecks)return e._zod.parse(r,a)
if("backward"===a.direction){const t=e._zod.parse({value:r.value,issues:[]},{...a,skipChecks:!0})
return t instanceof Promise?t.then((e=>n(e,r,a))):n(t,r,a)}const u=e._zod.parse(r,a)
if(u instanceof Promise){if(!1===a.async)throw new o.$ZodAsyncError
return u.then((e=>t(e,i,a)))}return t(u,i,a)}}e["~standard"]={validate:t=>{var n
try{const r=(0,u.safeParse)(e,t)
return r.success?{value:r.data}:{issues:null==(n=r.error)?void 0:n.issues}}catch{return(0,u.safeParseAsync)(e,t).then((e=>{var t
return e.success?{value:e.data}:{issues:null==(t=e.error)?void 0:t.issues}}))}},vendor:"zod",version:1}}))
var d=G
function m(e){if(""===e)return!0
if(e.length%4!=0)return!1
try{return atob(e),!0}catch{return!1}}function f(e){if(!s.base64url.test(e))return!1
const t=e.replace(/[-_]/g,(e=>"-"===e?"+":"/"))
return m(t.padEnd(4*Math.ceil(t.length/4),"="))}function p(e,t=null){try{const n=e.split(".")
if(3!==n.length)return!1
const[r]=n
if(!r)return!1
const i=JSON.parse(atob(r))
return!("typ"in i&&"JWT"!==(null==i?void 0:i.typ)||!i.alg||t&&(!("alg"in i)||i.alg!==t))}catch{return!1}}function v(e,t,n){e.issues.length&&t.issues.push(...c.prefixIssues(n,e.issues)),t.value[n]=e.value}function g(e,t,n,r){e.issues.length&&t.issues.push(...c.prefixIssues(n,e.issues)),void 0===e.value?n in r&&(t.value[n]=void 0):t.value[n]=e.value}function y(e){var t,n,r,i
const o=Object.keys(e.shape)
for(const u of o)if(null==(i=null==(r=null==(n=null==(t=e.shape)?void 0:t[u])?void 0:n._zod)?void 0:r.traits)||!i.has("$ZodType"))throw new Error(`Invalid element at key "${u}": expected a Zod schema`)
const a=c.optionalKeys(e.shape)
return{...e,keys:o,keySet:new Set(o),numKeys:o.length,optionalKeys:new Set(a)}}function b(e,t,n,r,i,o){const a=[],u=i.keySet,s=i.catchall._zod,c=s.def.type
for(const l of Object.keys(t)){if(u.has(l))continue
if("never"===c){a.push(l)
continue}const i=s.run({value:t[l],issues:[]},r)
i instanceof Promise?e.push(i.then((e=>g(e,n,l,t)))):g(i,n,l,t)}return a.length&&n.issues.push({code:"unrecognized_keys",keys:a,input:t,inst:o}),e.length?Promise.all(e).then((()=>n)):n}function h(e,t,n,r){for(const o of e)if(0===o.issues.length)return t.value=o.value,t
const i=e.filter((e=>!c.aborted(e)))
return 1===i.length?(t.value=i[0].value,i[0]):(t.issues.push({code:"invalid_union",input:t.value,inst:n,errors:e.map((e=>e.issues.map((e=>c.finalizeIssue(e,r,o.config())))))}),t)}function _(e,t){if(e===t)return{valid:!0,data:e}
if(e instanceof Date&&t instanceof Date&&+e==+t)return{valid:!0,data:e}
if(c.isPlainObject(e)&&c.isPlainObject(t)){const n=Object.keys(t),r=Object.keys(e).filter((e=>-1!==n.indexOf(e))),i={...e,...t}
for(const o of r){const n=_(e[o],t[o])
if(!n.valid)return{valid:!1,mergeErrorPath:[o,...n.mergeErrorPath]}
i[o]=n.data}return{valid:!0,data:i}}if(Array.isArray(e)&&Array.isArray(t)){if(e.length!==t.length)return{valid:!1,mergeErrorPath:[]}
const n=[]
for(let r=0;r<e.length;r++){const i=_(e[r],t[r])
if(!i.valid)return{valid:!1,mergeErrorPath:[r,...i.mergeErrorPath]}
n.push(i.data)}return{valid:!0,data:n}}return{valid:!1,mergeErrorPath:[]}}function $(e,t,n){if(t.issues.length&&e.issues.push(...t.issues),n.issues.length&&e.issues.push(...n.issues),c.aborted(e))return e
const r=_(t.value,n.value)
if(!r.valid)throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(r.mergeErrorPath)}`)
return e.value=r.data,e}function O(e,t,n){e.issues.length&&t.issues.push(...c.prefixIssues(n,e.issues)),t.value[n]=e.value}function P(e,t,n,r,i,a,u){e.issues.length&&(c.propertyKeyTypes.has(typeof r)?n.issues.push(...c.prefixIssues(r,e.issues)):n.issues.push({code:"invalid_key",origin:"map",input:i,inst:a,issues:e.issues.map((e=>c.finalizeIssue(e,u,o.config())))})),t.issues.length&&(c.propertyKeyTypes.has(typeof r)?n.issues.push(...c.prefixIssues(r,t.issues)):n.issues.push({origin:"map",code:"invalid_element",input:i,inst:a,key:r,issues:t.issues.map((e=>c.finalizeIssue(e,u,o.config())))})),n.value.set(e.value,t.value)}function I(e,t){e.issues.length&&t.issues.push(...e.issues),t.value.add(e.value)}function j(e,t){return e.issues.length&&void 0===t?{issues:[],value:void 0}:e}function w(e,t){return void 0===e.value&&(e.value=t.defaultValue),e}function k(e,t){return!e.issues.length&&void 0===e.value&&e.issues.push({code:"invalid_type",expected:"nonoptional",input:e.value,inst:t}),e}function z(e,t,n){return e.issues.length?(e.aborted=!0,e):t._zod.run({value:e.value,issues:e.issues},n)}function Z(e,t,n){if(e.issues.length)return e.aborted=!0,e
if("forward"===(n.direction||"forward")){const r=t.transform(e.value,e)
return r instanceof Promise?r.then((r=>x(e,r,t.out,n))):x(e,r,t.out,n)}{const r=t.reverseTransform(e.value,e)
return r instanceof Promise?r.then((r=>x(e,r,t.in,n))):x(e,r,t.in,n)}}function x(e,t,n,r){return e.issues.length?(e.aborted=!0,e):n._zod.run({value:t,issues:e.issues},r)}function D(e){return e.value=Object.freeze(e.value),e}function T(e,t,n,r){if(!e){const e={code:"custom",input:n,inst:r,path:[...r._zod.def.path??[]],continue:!r._zod.def.abort}
r._zod.def.params&&(e.params=r._zod.def.params),t.issues.push(c.issue(e))}}Object.defineProperty(e,"clone",{enumerable:!0,get:function(){return d.clone}}),e.$ZodString=o.$constructor("$ZodString",((t,n)=>{var r
e.$ZodType.init(t,n),t._zod.pattern=[...(null==(r=null==t?void 0:t._zod.bag)?void 0:r.patterns)??[]].pop()??s.string(t._zod.bag),t._zod.parse=(e,r)=>{if(n.coerce)try{e.value=String(e.value)}catch{}return"string"==typeof e.value||e.issues.push({expected:"string",code:"invalid_type",input:e.value,inst:t}),e}})),e.$ZodStringFormat=o.$constructor("$ZodStringFormat",((t,n)=>{i.$ZodCheckStringFormat.init(t,n),e.$ZodString.init(t,n)})),e.$ZodGUID=o.$constructor("$ZodGUID",((t,n)=>{n.pattern??(n.pattern=s.guid),e.$ZodStringFormat.init(t,n)})),e.$ZodUUID=o.$constructor("$ZodUUID",((t,n)=>{if(n.version){const e={v1:1,v2:2,v3:3,v4:4,v5:5,v6:6,v7:7,v8:8}[n.version]
if(void 0===e)throw new Error(`Invalid UUID version: "${n.version}"`)
n.pattern??(n.pattern=s.uuid(e))}else n.pattern??(n.pattern=s.uuid())
e.$ZodStringFormat.init(t,n)})),e.$ZodEmail=o.$constructor("$ZodEmail",((t,n)=>{n.pattern??(n.pattern=s.email),e.$ZodStringFormat.init(t,n)})),e.$ZodURL=o.$constructor("$ZodURL",((t,n)=>{e.$ZodStringFormat.init(t,n),t._zod.check=e=>{try{const r=e.value.trim(),i=new URL(r)
return n.hostname&&(n.hostname.lastIndex=0,n.hostname.test(i.hostname)||e.issues.push({code:"invalid_format",format:"url",note:"Invalid hostname",pattern:s.hostname.source,input:e.value,inst:t,continue:!n.abort})),n.protocol&&(n.protocol.lastIndex=0,n.protocol.test(i.protocol.endsWith(":")?i.protocol.slice(0,-1):i.protocol)||e.issues.push({code:"invalid_format",format:"url",note:"Invalid protocol",pattern:n.protocol.source,input:e.value,inst:t,continue:!n.abort})),void(n.normalize?e.value=i.href:e.value=r)}catch{e.issues.push({code:"invalid_format",format:"url",input:e.value,inst:t,continue:!n.abort})}}})),e.$ZodEmoji=o.$constructor("$ZodEmoji",((t,n)=>{n.pattern??(n.pattern=s.emoji()),e.$ZodStringFormat.init(t,n)})),e.$ZodNanoID=o.$constructor("$ZodNanoID",((t,n)=>{n.pattern??(n.pattern=s.nanoid),e.$ZodStringFormat.init(t,n)})),e.$ZodCUID=o.$constructor("$ZodCUID",((t,n)=>{n.pattern??(n.pattern=s.cuid),e.$ZodStringFormat.init(t,n)})),e.$ZodCUID2=o.$constructor("$ZodCUID2",((t,n)=>{n.pattern??(n.pattern=s.cuid2),e.$ZodStringFormat.init(t,n)})),e.$ZodULID=o.$constructor("$ZodULID",((t,n)=>{n.pattern??(n.pattern=s.ulid),e.$ZodStringFormat.init(t,n)})),e.$ZodXID=o.$constructor("$ZodXID",((t,n)=>{n.pattern??(n.pattern=s.xid),e.$ZodStringFormat.init(t,n)})),e.$ZodKSUID=o.$constructor("$ZodKSUID",((t,n)=>{n.pattern??(n.pattern=s.ksuid),e.$ZodStringFormat.init(t,n)})),e.$ZodISODateTime=o.$constructor("$ZodISODateTime",((t,n)=>{n.pattern??(n.pattern=s.datetime(n)),e.$ZodStringFormat.init(t,n)})),e.$ZodISODate=o.$constructor("$ZodISODate",((t,n)=>{n.pattern??(n.pattern=s.date),e.$ZodStringFormat.init(t,n)})),e.$ZodISOTime=o.$constructor("$ZodISOTime",((t,n)=>{n.pattern??(n.pattern=s.time(n)),e.$ZodStringFormat.init(t,n)})),e.$ZodISODuration=o.$constructor("$ZodISODuration",((t,n)=>{n.pattern??(n.pattern=s.duration),e.$ZodStringFormat.init(t,n)})),e.$ZodIPv4=o.$constructor("$ZodIPv4",((t,n)=>{n.pattern??(n.pattern=s.ipv4),e.$ZodStringFormat.init(t,n),t._zod.onattach.push((e=>{e._zod.bag.format="ipv4"}))})),e.$ZodIPv6=o.$constructor("$ZodIPv6",((t,n)=>{n.pattern??(n.pattern=s.ipv6),e.$ZodStringFormat.init(t,n),t._zod.onattach.push((e=>{e._zod.bag.format="ipv6"})),t._zod.check=e=>{try{new URL(`http://[${e.value}]`)}catch{e.issues.push({code:"invalid_format",format:"ipv6",input:e.value,inst:t,continue:!n.abort})}}})),e.$ZodCIDRv4=o.$constructor("$ZodCIDRv4",((t,n)=>{n.pattern??(n.pattern=s.cidrv4),e.$ZodStringFormat.init(t,n)})),e.$ZodCIDRv6=o.$constructor("$ZodCIDRv6",((t,n)=>{n.pattern??(n.pattern=s.cidrv6),e.$ZodStringFormat.init(t,n),t._zod.check=e=>{const r=e.value.split("/")
try{if(2!==r.length)throw new Error
const[e,t]=r
if(!t)throw new Error
const n=Number(t)
if(`${n}`!==t)throw new Error
if(n<0||n>128)throw new Error
new URL(`http://[${e}]`)}catch{e.issues.push({code:"invalid_format",format:"cidrv6",input:e.value,inst:t,continue:!n.abort})}}})),e.$ZodBase64=o.$constructor("$ZodBase64",((t,n)=>{n.pattern??(n.pattern=s.base64),e.$ZodStringFormat.init(t,n),t._zod.onattach.push((e=>{e._zod.bag.contentEncoding="base64"})),t._zod.check=e=>{m(e.value)||e.issues.push({code:"invalid_format",format:"base64",input:e.value,inst:t,continue:!n.abort})}})),e.$ZodBase64URL=o.$constructor("$ZodBase64URL",((t,n)=>{n.pattern??(n.pattern=s.base64url),e.$ZodStringFormat.init(t,n),t._zod.onattach.push((e=>{e._zod.bag.contentEncoding="base64url"})),t._zod.check=e=>{f(e.value)||e.issues.push({code:"invalid_format",format:"base64url",input:e.value,inst:t,continue:!n.abort})}})),e.$ZodE164=o.$constructor("$ZodE164",((t,n)=>{n.pattern??(n.pattern=s.e164),e.$ZodStringFormat.init(t,n)})),e.$ZodJWT=o.$constructor("$ZodJWT",((t,n)=>{e.$ZodStringFormat.init(t,n),t._zod.check=e=>{p(e.value,n.alg)||e.issues.push({code:"invalid_format",format:"jwt",input:e.value,inst:t,continue:!n.abort})}})),e.$ZodCustomStringFormat=o.$constructor("$ZodCustomStringFormat",((t,n)=>{e.$ZodStringFormat.init(t,n),t._zod.check=e=>{n.fn(e.value)||e.issues.push({code:"invalid_format",format:n.format,input:e.value,inst:t,continue:!n.abort})}})),e.$ZodNumber=o.$constructor("$ZodNumber",((t,n)=>{e.$ZodType.init(t,n),t._zod.pattern=t._zod.bag.pattern??s.number,t._zod.parse=(e,r)=>{if(n.coerce)try{e.value=Number(e.value)}catch{}const i=e.value
if("number"==typeof i&&!Number.isNaN(i)&&Number.isFinite(i))return e
const o="number"==typeof i?Number.isNaN(i)?"NaN":Number.isFinite(i)?void 0:"Infinity":void 0
return e.issues.push({expected:"number",code:"invalid_type",input:i,inst:t,...o?{received:o}:{}}),e}})),e.$ZodNumberFormat=o.$constructor("$ZodNumber",((t,n)=>{i.$ZodCheckNumberFormat.init(t,n),e.$ZodNumber.init(t,n)})),e.$ZodBoolean=o.$constructor("$ZodBoolean",((t,n)=>{e.$ZodType.init(t,n),t._zod.pattern=s.boolean,t._zod.parse=(e,r)=>{if(n.coerce)try{e.value=!!e.value}catch{}const i=e.value
return"boolean"==typeof i||e.issues.push({expected:"boolean",code:"invalid_type",input:i,inst:t}),e}})),e.$ZodBigInt=o.$constructor("$ZodBigInt",((t,n)=>{e.$ZodType.init(t,n),t._zod.pattern=s.bigint,t._zod.parse=(e,r)=>{if(n.coerce)try{e.value=BigInt(e.value)}catch{}return"bigint"==typeof e.value||e.issues.push({expected:"bigint",code:"invalid_type",input:e.value,inst:t}),e}})),e.$ZodBigIntFormat=o.$constructor("$ZodBigInt",((t,n)=>{i.$ZodCheckBigIntFormat.init(t,n),e.$ZodBigInt.init(t,n)})),e.$ZodSymbol=o.$constructor("$ZodSymbol",((t,n)=>{e.$ZodType.init(t,n),t._zod.parse=(e,n)=>{const r=e.value
return"symbol"==typeof r||e.issues.push({expected:"symbol",code:"invalid_type",input:r,inst:t}),e}})),e.$ZodUndefined=o.$constructor("$ZodUndefined",((t,n)=>{e.$ZodType.init(t,n),t._zod.pattern=s.undefined,t._zod.values=new Set([void 0]),t._zod.optin="optional",t._zod.optout="optional",t._zod.parse=(e,n)=>{const r=e.value
return typeof r>"u"||e.issues.push({expected:"undefined",code:"invalid_type",input:r,inst:t}),e}})),e.$ZodNull=o.$constructor("$ZodNull",((t,n)=>{e.$ZodType.init(t,n),t._zod.pattern=s.null,t._zod.values=new Set([null]),t._zod.parse=(e,n)=>{const r=e.value
return null===r||e.issues.push({expected:"null",code:"invalid_type",input:r,inst:t}),e}})),e.$ZodAny=o.$constructor("$ZodAny",((t,n)=>{e.$ZodType.init(t,n),t._zod.parse=e=>e})),e.$ZodUnknown=o.$constructor("$ZodUnknown",((t,n)=>{e.$ZodType.init(t,n),t._zod.parse=e=>e})),e.$ZodNever=o.$constructor("$ZodNever",((t,n)=>{e.$ZodType.init(t,n),t._zod.parse=(e,n)=>(e.issues.push({expected:"never",code:"invalid_type",input:e.value,inst:t}),e)})),e.$ZodVoid=o.$constructor("$ZodVoid",((t,n)=>{e.$ZodType.init(t,n),t._zod.parse=(e,n)=>{const r=e.value
return typeof r>"u"||e.issues.push({expected:"void",code:"invalid_type",input:r,inst:t}),e}})),e.$ZodDate=o.$constructor("$ZodDate",((t,n)=>{e.$ZodType.init(t,n),t._zod.parse=(e,r)=>{if(n.coerce)try{e.value=new Date(e.value)}catch{}const i=e.value,o=i instanceof Date
return o&&!Number.isNaN(i.getTime())||e.issues.push({expected:"date",code:"invalid_type",input:i,...o?{received:"Invalid Date"}:{},inst:t}),e}}))
e.$ZodArray=o.$constructor("$ZodArray",((t,n)=>{e.$ZodType.init(t,n),t._zod.parse=(e,r)=>{const i=e.value
if(!Array.isArray(i))return e.issues.push({expected:"array",code:"invalid_type",input:i,inst:t}),e
e.value=Array(i.length)
const o=[]
for(let t=0;t<i.length;t++){const a=i[t],u=n.element._zod.run({value:a,issues:[]},r)
u instanceof Promise?o.push(u.then((n=>v(n,e,t)))):v(u,e,t)}return o.length?Promise.all(o).then((()=>e)):e}})),e.$ZodObject=o.$constructor("$ZodObject",((t,n)=>{e.$ZodType.init(t,n)
const r=Object.getOwnPropertyDescriptor(n,"shape")
if(null==r||!r.get){const e=n.shape
Object.defineProperty(n,"shape",{get:()=>{const t={...e}
return Object.defineProperty(n,"shape",{value:t}),t}})}const i=c.cached((()=>y(n)))
c.defineLazy(t._zod,"propValues",(()=>{const e=n.shape,t={}
for(const n in e){const r=e[n]._zod
if(r.values){t[n]??(t[n]=new Set)
for(const e of r.values)t[n].add(e)}}return t}))
const o=c.isObject,a=n.catchall
let u
t._zod.parse=(e,n)=>{u??(u=i.value)
const r=e.value
if(!o(r))return e.issues.push({expected:"object",code:"invalid_type",input:r,inst:t}),e
e.value={}
const s=[],c=u.shape
for(const t of u.keys){const i=c[t]._zod.run({value:r[t],issues:[]},n)
i instanceof Promise?s.push(i.then((n=>g(n,e,t,r)))):g(i,e,t,r)}return a?b(s,r,e,n,i.value,t):s.length?Promise.all(s).then((()=>e)):e}})),e.$ZodObjectJIT=o.$constructor("$ZodObjectJIT",((t,n)=>{e.$ZodObject.init(t,n)
const r=t._zod.parse,i=c.cached((()=>y(n)))
let u
const s=c.isObject,l=!o.globalConfig.jitless,d=c.allowsEval,m=l&&d.value,f=n.catchall
let p
t._zod.parse=(e,o)=>{p??(p=i.value)
const d=e.value
return s(d)?l&&m&&!1===(null==o?void 0:o.async)&&!0!==o.jitless?(u||(u=(e=>{const t=new a.Doc(["shape","payload","ctx"]),n=i.value,r=e=>{const t=c.esc(e)
return`shape[${t}]._zod.run({ value: input[${t}], issues: [] }, ctx)`}
t.write("const input = payload.value;")
const o=Object.create(null)
let u=0
for(const i of n.keys)o[i]="key_"+u++
t.write("const newResult = {};")
for(const i of n.keys){const e=o[i],n=c.esc(i)
t.write(`const ${e} = ${r(i)};`),t.write(`\n        if (${e}.issues.length) {\n          payload.issues = payload.issues.concat(${e}.issues.map(iss => ({\n            ...iss,\n            path: iss.path ? [${n}, ...iss.path] : [${n}]\n          })));\n        }\n        \n        \n        if (${e}.value === undefined) {\n          if (${n} in input) {\n            newResult[${n}] = undefined;\n          }\n        } else {\n          newResult[${n}] = ${e}.value;\n        }\n        \n      `)}t.write("payload.value = newResult;"),t.write("return payload;")
const s=t.compile()
return(t,n)=>s(e,t,n)})(n.shape)),e=u(e,o),f?b([],d,e,o,p,t):e):r(e,o):(e.issues.push({expected:"object",code:"invalid_type",input:d,inst:t}),e)}})),e.$ZodUnion=o.$constructor("$ZodUnion",((t,n)=>{e.$ZodType.init(t,n),c.defineLazy(t._zod,"optin",(()=>n.options.some((e=>"optional"===e._zod.optin))?"optional":void 0)),c.defineLazy(t._zod,"optout",(()=>n.options.some((e=>"optional"===e._zod.optout))?"optional":void 0)),c.defineLazy(t._zod,"values",(()=>{if(n.options.every((e=>e._zod.values)))return new Set(n.options.flatMap((e=>Array.from(e._zod.values))))})),c.defineLazy(t._zod,"pattern",(()=>{if(n.options.every((e=>e._zod.pattern))){const e=n.options.map((e=>e._zod.pattern))
return new RegExp(`^(${e.map((e=>c.cleanRegex(e.source))).join("|")})$`)}}))
const r=1===n.options.length,i=n.options[0]._zod.run
t._zod.parse=(e,o)=>{if(r)return i(e,o)
let a=!1
const u=[]
for(const t of n.options){const n=t._zod.run({value:e.value,issues:[]},o)
if(n instanceof Promise)u.push(n),a=!0
else{if(0===n.issues.length)return n
u.push(n)}}return a?Promise.all(u).then((n=>h(n,e,t,o))):h(u,e,t,o)}})),e.$ZodDiscriminatedUnion=o.$constructor("$ZodDiscriminatedUnion",((t,n)=>{e.$ZodUnion.init(t,n)
const r=t._zod.parse
c.defineLazy(t._zod,"propValues",(()=>{const e={}
for(const t of n.options){const r=t._zod.propValues
if(!r||0===Object.keys(r).length)throw new Error(`Invalid discriminated union option at index "${n.options.indexOf(t)}"`)
for(const[t,n]of Object.entries(r)){e[t]||(e[t]=new Set)
for(const r of n)e[t].add(r)}}return e}))
const i=c.cached((()=>{var e
const t=n.options,r=new Map
for(const i of t){const t=null==(e=i._zod.propValues)?void 0:e[n.discriminator]
if(!t||0===t.size)throw new Error(`Invalid discriminated union option at index "${n.options.indexOf(i)}"`)
for(const e of t){if(r.has(e))throw new Error(`Duplicate discriminator value "${String(e)}"`)
r.set(e,i)}}return r}))
t._zod.parse=(e,o)=>{const a=e.value
if(!c.isObject(a))return e.issues.push({code:"invalid_type",expected:"object",input:a,inst:t}),e
const u=i.value.get(null==a?void 0:a[n.discriminator])
return u?u._zod.run(e,o):n.unionFallback?r(e,o):(e.issues.push({code:"invalid_union",errors:[],note:"No matching discriminator",discriminator:n.discriminator,input:a,path:[n.discriminator],inst:t}),e)}})),e.$ZodIntersection=o.$constructor("$ZodIntersection",((t,n)=>{e.$ZodType.init(t,n),t._zod.parse=(e,t)=>{const r=e.value,i=n.left._zod.run({value:r,issues:[]},t),o=n.right._zod.run({value:r,issues:[]},t)
return i instanceof Promise||o instanceof Promise?Promise.all([i,o]).then((([t,n])=>$(e,t,n))):$(e,i,o)}})),e.$ZodTuple=o.$constructor("$ZodTuple",((t,n)=>{e.$ZodType.init(t,n)
const r=n.items,i=r.length-[...r].reverse().findIndex((e=>"optional"!==e._zod.optin))
t._zod.parse=(e,o)=>{const a=e.value
if(!Array.isArray(a))return e.issues.push({input:a,inst:t,expected:"tuple",code:"invalid_type"}),e
e.value=[]
const u=[]
if(!n.rest){const n=a.length>r.length,o=a.length<i-1
if(n||o)return e.issues.push({...n?{code:"too_big",maximum:r.length}:{code:"too_small",minimum:r.length},input:a,inst:t,origin:"array"}),e}let s=-1
for(const t of r){if(s++,s>=a.length&&s>=i)continue
const n=t._zod.run({value:a[s],issues:[]},o)
n instanceof Promise?u.push(n.then((t=>O(t,e,s)))):O(n,e,s)}if(n.rest){const t=a.slice(r.length)
for(const r of t){s++
const t=n.rest._zod.run({value:r,issues:[]},o)
t instanceof Promise?u.push(t.then((t=>O(t,e,s)))):O(t,e,s)}}return u.length?Promise.all(u).then((()=>e)):e}})),e.$ZodRecord=o.$constructor("$ZodRecord",((t,n)=>{e.$ZodType.init(t,n),t._zod.parse=(e,r)=>{const i=e.value
if(!c.isPlainObject(i))return e.issues.push({expected:"record",code:"invalid_type",input:i,inst:t}),e
const a=[]
if(n.keyType._zod.values){const o=n.keyType._zod.values
e.value={}
for(const t of o)if("string"==typeof t||"number"==typeof t||"symbol"==typeof t){const o=n.valueType._zod.run({value:i[t],issues:[]},r)
o instanceof Promise?a.push(o.then((n=>{n.issues.length&&e.issues.push(...c.prefixIssues(t,n.issues)),e.value[t]=n.value}))):(o.issues.length&&e.issues.push(...c.prefixIssues(t,o.issues)),e.value[t]=o.value)}let u
for(const e in i)o.has(e)||(u=u??[],u.push(e))
u&&u.length>0&&e.issues.push({code:"unrecognized_keys",input:i,inst:t,keys:u})}else{e.value={}
for(const u of Reflect.ownKeys(i)){if("__proto__"===u)continue
const s=n.keyType._zod.run({value:u,issues:[]},r)
if(s instanceof Promise)throw new Error("Async schemas not supported in object keys currently")
if(s.issues.length){e.issues.push({code:"invalid_key",origin:"record",issues:s.issues.map((e=>c.finalizeIssue(e,r,o.config()))),input:u,path:[u],inst:t}),e.value[s.value]=s.value
continue}const l=n.valueType._zod.run({value:i[u],issues:[]},r)
l instanceof Promise?a.push(l.then((t=>{t.issues.length&&e.issues.push(...c.prefixIssues(u,t.issues)),e.value[s.value]=t.value}))):(l.issues.length&&e.issues.push(...c.prefixIssues(u,l.issues)),e.value[s.value]=l.value)}}return a.length?Promise.all(a).then((()=>e)):e}})),e.$ZodMap=o.$constructor("$ZodMap",((t,n)=>{e.$ZodType.init(t,n),t._zod.parse=(e,r)=>{const i=e.value
if(!(i instanceof Map))return e.issues.push({expected:"map",code:"invalid_type",input:i,inst:t}),e
const o=[]
e.value=new Map
for(const[a,u]of i){const s=n.keyType._zod.run({value:a,issues:[]},r),c=n.valueType._zod.run({value:u,issues:[]},r)
s instanceof Promise||c instanceof Promise?o.push(Promise.all([s,c]).then((([n,o])=>{P(n,o,e,a,i,t,r)}))):P(s,c,e,a,i,t,r)}return o.length?Promise.all(o).then((()=>e)):e}})),e.$ZodSet=o.$constructor("$ZodSet",((t,n)=>{e.$ZodType.init(t,n),t._zod.parse=(e,r)=>{const i=e.value
if(!(i instanceof Set))return e.issues.push({input:i,inst:t,expected:"set",code:"invalid_type"}),e
const o=[]
e.value=new Set
for(const t of i){const i=n.valueType._zod.run({value:t,issues:[]},r)
i instanceof Promise?o.push(i.then((t=>I(t,e)))):I(i,e)}return o.length?Promise.all(o).then((()=>e)):e}})),e.$ZodEnum=o.$constructor("$ZodEnum",((t,n)=>{e.$ZodType.init(t,n)
const r=c.getEnumValues(n.entries),i=new Set(r)
t._zod.values=i,t._zod.pattern=new RegExp(`^(${r.filter((e=>c.propertyKeyTypes.has(typeof e))).map((e=>"string"==typeof e?c.escapeRegex(e):e.toString())).join("|")})$`),t._zod.parse=(e,n)=>{const o=e.value
return i.has(o)||e.issues.push({code:"invalid_value",values:r,input:o,inst:t}),e}})),e.$ZodLiteral=o.$constructor("$ZodLiteral",((t,n)=>{if(e.$ZodType.init(t,n),0===n.values.length)throw new Error("Cannot create literal schema with no valid values")
t._zod.values=new Set(n.values),t._zod.pattern=new RegExp(`^(${n.values.map((e=>"string"==typeof e?c.escapeRegex(e):e?c.escapeRegex(e.toString()):String(e))).join("|")})$`),t._zod.parse=(e,r)=>{const i=e.value
return t._zod.values.has(i)||e.issues.push({code:"invalid_value",values:n.values,input:i,inst:t}),e}})),e.$ZodFile=o.$constructor("$ZodFile",((t,n)=>{e.$ZodType.init(t,n),t._zod.parse=(e,n)=>{const r=e.value
return r instanceof File||e.issues.push({expected:"file",code:"invalid_type",input:r,inst:t}),e}})),e.$ZodTransform=o.$constructor("$ZodTransform",((t,n)=>{e.$ZodType.init(t,n),t._zod.parse=(e,r)=>{if("backward"===r.direction)throw new o.$ZodEncodeError(t.constructor.name)
const i=n.transform(e.value,e)
if(r.async)return(i instanceof Promise?i:Promise.resolve(i)).then((t=>(e.value=t,e)))
if(i instanceof Promise)throw new o.$ZodAsyncError
return e.value=i,e}})),e.$ZodOptional=o.$constructor("$ZodOptional",((t,n)=>{e.$ZodType.init(t,n),t._zod.optin="optional",t._zod.optout="optional",c.defineLazy(t._zod,"values",(()=>n.innerType._zod.values?new Set([...n.innerType._zod.values,void 0]):void 0)),c.defineLazy(t._zod,"pattern",(()=>{const e=n.innerType._zod.pattern
return e?new RegExp(`^(${c.cleanRegex(e.source)})?$`):void 0})),t._zod.parse=(e,t)=>{if("optional"===n.innerType._zod.optin){const r=n.innerType._zod.run(e,t)
return r instanceof Promise?r.then((t=>j(t,e.value))):j(r,e.value)}return void 0===e.value?e:n.innerType._zod.run(e,t)}})),e.$ZodNullable=o.$constructor("$ZodNullable",((t,n)=>{e.$ZodType.init(t,n),c.defineLazy(t._zod,"optin",(()=>n.innerType._zod.optin)),c.defineLazy(t._zod,"optout",(()=>n.innerType._zod.optout)),c.defineLazy(t._zod,"pattern",(()=>{const e=n.innerType._zod.pattern
return e?new RegExp(`^(${c.cleanRegex(e.source)}|null)$`):void 0})),c.defineLazy(t._zod,"values",(()=>n.innerType._zod.values?new Set([...n.innerType._zod.values,null]):void 0)),t._zod.parse=(e,t)=>null===e.value?e:n.innerType._zod.run(e,t)})),e.$ZodDefault=o.$constructor("$ZodDefault",((t,n)=>{e.$ZodType.init(t,n),t._zod.optin="optional",c.defineLazy(t._zod,"values",(()=>n.innerType._zod.values)),t._zod.parse=(e,t)=>{if("backward"===t.direction)return n.innerType._zod.run(e,t)
if(void 0===e.value)return e.value=n.defaultValue,e
const r=n.innerType._zod.run(e,t)
return r instanceof Promise?r.then((e=>w(e,n))):w(r,n)}})),e.$ZodPrefault=o.$constructor("$ZodPrefault",((t,n)=>{e.$ZodType.init(t,n),t._zod.optin="optional",c.defineLazy(t._zod,"values",(()=>n.innerType._zod.values)),t._zod.parse=(e,t)=>("backward"===t.direction||void 0===e.value&&(e.value=n.defaultValue),n.innerType._zod.run(e,t))})),e.$ZodNonOptional=o.$constructor("$ZodNonOptional",((t,n)=>{e.$ZodType.init(t,n),c.defineLazy(t._zod,"values",(()=>{const e=n.innerType._zod.values
return e?new Set([...e].filter((e=>void 0!==e))):void 0})),t._zod.parse=(e,r)=>{const i=n.innerType._zod.run(e,r)
return i instanceof Promise?i.then((e=>k(e,t))):k(i,t)}})),e.$ZodSuccess=o.$constructor("$ZodSuccess",((t,n)=>{e.$ZodType.init(t,n),t._zod.parse=(e,t)=>{if("backward"===t.direction)throw new o.$ZodEncodeError("ZodSuccess")
const r=n.innerType._zod.run(e,t)
return r instanceof Promise?r.then((t=>(e.value=0===t.issues.length,e))):(e.value=0===r.issues.length,e)}})),e.$ZodCatch=o.$constructor("$ZodCatch",((t,n)=>{e.$ZodType.init(t,n),c.defineLazy(t._zod,"optin",(()=>n.innerType._zod.optin)),c.defineLazy(t._zod,"optout",(()=>n.innerType._zod.optout)),c.defineLazy(t._zod,"values",(()=>n.innerType._zod.values)),t._zod.parse=(e,t)=>{if("backward"===t.direction)return n.innerType._zod.run(e,t)
const r=n.innerType._zod.run(e,t)
return r instanceof Promise?r.then((r=>(e.value=r.value,r.issues.length&&(e.value=n.catchValue({...e,error:{issues:r.issues.map((e=>c.finalizeIssue(e,t,o.config())))},input:e.value}),e.issues=[]),e))):(e.value=r.value,r.issues.length&&(e.value=n.catchValue({...e,error:{issues:r.issues.map((e=>c.finalizeIssue(e,t,o.config())))},input:e.value}),e.issues=[]),e)}})),e.$ZodNaN=o.$constructor("$ZodNaN",((t,n)=>{e.$ZodType.init(t,n),t._zod.parse=(e,n)=>(("number"!=typeof e.value||!Number.isNaN(e.value))&&e.issues.push({input:e.value,inst:t,expected:"nan",code:"invalid_type"}),e)})),e.$ZodPipe=o.$constructor("$ZodPipe",((t,n)=>{e.$ZodType.init(t,n),c.defineLazy(t._zod,"values",(()=>n.in._zod.values)),c.defineLazy(t._zod,"optin",(()=>n.in._zod.optin)),c.defineLazy(t._zod,"optout",(()=>n.out._zod.optout)),c.defineLazy(t._zod,"propValues",(()=>n.in._zod.propValues)),t._zod.parse=(e,t)=>{if("backward"===t.direction){const r=n.out._zod.run(e,t)
return r instanceof Promise?r.then((e=>z(e,n.in,t))):z(r,n.in,t)}const r=n.in._zod.run(e,t)
return r instanceof Promise?r.then((e=>z(e,n.out,t))):z(r,n.out,t)}})),e.$ZodCodec=o.$constructor("$ZodCodec",((t,n)=>{e.$ZodType.init(t,n),c.defineLazy(t._zod,"values",(()=>n.in._zod.values)),c.defineLazy(t._zod,"optin",(()=>n.in._zod.optin)),c.defineLazy(t._zod,"optout",(()=>n.out._zod.optout)),c.defineLazy(t._zod,"propValues",(()=>n.in._zod.propValues)),t._zod.parse=(e,t)=>{if("forward"===(t.direction||"forward")){const r=n.in._zod.run(e,t)
return r instanceof Promise?r.then((e=>Z(e,n,t))):Z(r,n,t)}{const r=n.out._zod.run(e,t)
return r instanceof Promise?r.then((e=>Z(e,n,t))):Z(r,n,t)}}})),e.$ZodReadonly=o.$constructor("$ZodReadonly",((t,n)=>{e.$ZodType.init(t,n),c.defineLazy(t._zod,"propValues",(()=>n.innerType._zod.propValues)),c.defineLazy(t._zod,"values",(()=>n.innerType._zod.values)),c.defineLazy(t._zod,"optin",(()=>n.innerType._zod.optin)),c.defineLazy(t._zod,"optout",(()=>n.innerType._zod.optout)),t._zod.parse=(e,t)=>{if("backward"===t.direction)return n.innerType._zod.run(e,t)
const r=n.innerType._zod.run(e,t)
return r instanceof Promise?r.then(D):D(r)}})),e.$ZodTemplateLiteral=o.$constructor("$ZodTemplateLiteral",((t,n)=>{e.$ZodType.init(t,n)
const r=[]
for(const e of n.parts)if("object"==typeof e&&null!==e){if(!e._zod.pattern)throw new Error(`Invalid template literal part, no pattern found: ${[...e._zod.traits].shift()}`)
const t=e._zod.pattern instanceof RegExp?e._zod.pattern.source:e._zod.pattern
if(!t)throw new Error(`Invalid template literal part: ${e._zod.traits}`)
const n=t.startsWith("^")?1:0,i=t.endsWith("$")?t.length-1:t.length
r.push(t.slice(n,i))}else{if(null!==e&&!c.primitiveTypes.has(typeof e))throw new Error(`Invalid template literal part: ${e}`)
r.push(c.escapeRegex(`${e}`))}t._zod.pattern=new RegExp(`^${r.join("")}$`),t._zod.parse=(e,r)=>"string"!=typeof e.value?(e.issues.push({input:e.value,inst:t,expected:"template_literal",code:"invalid_type"}),e):(t._zod.pattern.lastIndex=0,t._zod.pattern.test(e.value)||e.issues.push({input:e.value,inst:t,code:"invalid_format",format:n.format??"template_literal",pattern:t._zod.pattern.source}),e)})),e.$ZodFunction=o.$constructor("$ZodFunction",((t,n)=>(e.$ZodType.init(t,n),t._def=n,t._zod.def=n,t.implement=e=>{if("function"!=typeof e)throw new Error("implement() must be called with a function")
return function(...n){const r=t._def.input?(0,u.parse)(t._def.input,n):n,i=Reflect.apply(e,this,r)
return t._def.output?(0,u.parse)(t._def.output,i):i}},t.implementAsync=e=>{if("function"!=typeof e)throw new Error("implementAsync() must be called with a function")
return async function(...n){const r=t._def.input?await(0,u.parseAsync)(t._def.input,n):n,i=await Reflect.apply(e,this,r)
return t._def.output?await(0,u.parseAsync)(t._def.output,i):i}},t._zod.parse=(e,n)=>"function"!=typeof e.value?(e.issues.push({code:"invalid_type",expected:"function",input:e.value,inst:t}),e):(t._def.output&&"promise"===t._def.output._zod.def.type?e.value=t.implementAsync(e.value):e.value=t.implement(e.value),e),t.input=(...n)=>{const r=t.constructor
return Array.isArray(n[0])?new r({type:"function",input:new e.$ZodTuple({type:"tuple",items:n[0],rest:n[1]}),output:t._def.output}):new r({type:"function",input:n[0],output:t._def.output})},t.output=e=>new(0,t.constructor)({type:"function",input:t._def.input,output:e}),t))),e.$ZodPromise=o.$constructor("$ZodPromise",((t,n)=>{e.$ZodType.init(t,n),t._zod.parse=(e,t)=>Promise.resolve(e.value).then((e=>n.innerType._zod.run({value:e,issues:[]},t)))})),e.$ZodLazy=o.$constructor("$ZodLazy",((t,n)=>{e.$ZodType.init(t,n),c.defineLazy(t._zod,"innerType",(()=>n.getter())),c.defineLazy(t._zod,"pattern",(()=>t._zod.innerType._zod.pattern)),c.defineLazy(t._zod,"propValues",(()=>t._zod.innerType._zod.propValues)),c.defineLazy(t._zod,"optin",(()=>t._zod.innerType._zod.optin??void 0)),c.defineLazy(t._zod,"optout",(()=>t._zod.innerType._zod.optout??void 0)),t._zod.parse=(e,n)=>t._zod.innerType._zod.run(e,n)})),e.$ZodCustom=o.$constructor("$ZodCustom",((t,n)=>{i.$ZodCheck.init(t,n),e.$ZodType.init(t,n),t._zod.parse=(e,t)=>e,t._zod.check=e=>{const r=e.value,i=n.fn(r)
if(i instanceof Promise)return i.then((n=>T(n,e,r,t)))
T(i,e,r,t)}}))}(le)
var ve={},ge={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"حرف",verb:"أن يحوي"},file:{unit:"بايت",verb:"أن يحوي"},array:{unit:"عنصر",verb:"أن يحوي"},set:{unit:"عنصر",verb:"أن يحوي"}}
function t(t){return e[t]??null}const n={regex:"مدخل",email:"بريد إلكتروني",url:"رابط",emoji:"إيموجي",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"تاريخ ووقت بمعيار ISO",date:"تاريخ بمعيار ISO",time:"وقت بمعيار ISO",duration:"مدة بمعيار ISO",ipv4:"عنوان IPv4",ipv6:"عنوان IPv6",cidrv4:"مدى عناوين بصيغة IPv4",cidrv6:"مدى عناوين بصيغة IPv6",base64:"نَص بترميز base64-encoded",base64url:"نَص بترميز base64url-encoded",json_string:"نَص على هيئة JSON",e164:"رقم هاتف بمعيار E.164",jwt:"JWT",template_literal:"مدخل"}
return e=>{switch(e.code){case"invalid_type":return`مدخلات غير مقبولة: يفترض إدخال ${e.expected}، ولكن تم إدخال ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"number"
case"object":if(Array.isArray(e))return"array"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}`
case"invalid_value":return 1===e.values.length?`مدخلات غير مقبولة: يفترض إدخال ${o.stringifyPrimitive(e.values[0])}`:`اختيار غير مقبول: يتوقع انتقاء أحد هذه الخيارات: ${o.joinValues(e.values,"|")}`
case"too_big":{const n=e.inclusive?"<=":"<",r=t(e.origin)
return r?` أكبر من اللازم: يفترض أن تكون ${e.origin??"القيمة"} ${n} ${e.maximum.toString()} ${r.unit??"عنصر"}`:`أكبر من اللازم: يفترض أن تكون ${e.origin??"القيمة"} ${n} ${e.maximum.toString()}`}case"too_small":{const n=e.inclusive?">=":">",r=t(e.origin)
return r?`أصغر من اللازم: يفترض لـ ${e.origin} أن يكون ${n} ${e.minimum.toString()} ${r.unit}`:`أصغر من اللازم: يفترض لـ ${e.origin} أن يكون ${n} ${e.minimum.toString()}`}case"invalid_format":{const t=e
return"starts_with"===t.format?`نَص غير مقبول: يجب أن يبدأ بـ "${e.prefix}"`:"ends_with"===t.format?`نَص غير مقبول: يجب أن ينتهي بـ "${t.suffix}"`:"includes"===t.format?`نَص غير مقبول: يجب أن يتضمَّن "${t.includes}"`:"regex"===t.format?`نَص غير مقبول: يجب أن يطابق النمط ${t.pattern}`:`${n[t.format]??e.format} غير مقبول`}case"not_multiple_of":return`رقم غير مقبول: يجب أن يكون من مضاعفات ${e.divisor}`
case"unrecognized_keys":return`معرف${e.keys.length>1?"ات":""} غريب${e.keys.length>1?"ة":""}: ${o.joinValues(e.keys,"، ")}`
case"invalid_key":return`معرف غير مقبول في ${e.origin}`
case"invalid_union":default:return"مدخل غير مقبول"
case"invalid_element":return`مدخل غير مقبول في ${e.origin}`}}}
e.exports=t.default})(ge,ge.exports)
var ye=ge.exports,be={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"simvol",verb:"olmalıdır"},file:{unit:"bayt",verb:"olmalıdır"},array:{unit:"element",verb:"olmalıdır"},set:{unit:"element",verb:"olmalıdır"}}
function t(t){return e[t]??null}const n={regex:"input",email:"email address",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datetime",date:"ISO date",time:"ISO time",duration:"ISO duration",ipv4:"IPv4 address",ipv6:"IPv6 address",cidrv4:"IPv4 range",cidrv6:"IPv6 range",base64:"base64-encoded string",base64url:"base64url-encoded string",json_string:"JSON string",e164:"E.164 number",jwt:"JWT",template_literal:"input"}
return e=>{switch(e.code){case"invalid_type":return`Yanlış dəyər: gözlənilən ${e.expected}, daxil olan ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"number"
case"object":if(Array.isArray(e))return"array"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}`
case"invalid_value":return 1===e.values.length?`Yanlış dəyər: gözlənilən ${o.stringifyPrimitive(e.values[0])}`:`Yanlış seçim: aşağıdakılardan biri olmalıdır: ${o.joinValues(e.values,"|")}`
case"too_big":{const n=e.inclusive?"<=":"<",r=t(e.origin)
return r?`Çox böyük: gözlənilən ${e.origin??"dəyər"} ${n}${e.maximum.toString()} ${r.unit??"element"}`:`Çox böyük: gözlənilən ${e.origin??"dəyər"} ${n}${e.maximum.toString()}`}case"too_small":{const n=e.inclusive?">=":">",r=t(e.origin)
return r?`Çox kiçik: gözlənilən ${e.origin} ${n}${e.minimum.toString()} ${r.unit}`:`Çox kiçik: gözlənilən ${e.origin} ${n}${e.minimum.toString()}`}case"invalid_format":{const t=e
return"starts_with"===t.format?`Yanlış mətn: "${t.prefix}" ilə başlamalıdır`:"ends_with"===t.format?`Yanlış mətn: "${t.suffix}" ilə bitməlidir`:"includes"===t.format?`Yanlış mətn: "${t.includes}" daxil olmalıdır`:"regex"===t.format?`Yanlış mətn: ${t.pattern} şablonuna uyğun olmalıdır`:`Yanlış ${n[t.format]??e.format}`}case"not_multiple_of":return`Yanlış ədəd: ${e.divisor} ilə bölünə bilən olmalıdır`
case"unrecognized_keys":return`Tanınmayan açar${e.keys.length>1?"lar":""}: ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`${e.origin} daxilində yanlış açar`
case"invalid_union":default:return"Yanlış dəyər"
case"invalid_element":return`${e.origin} daxilində yanlış dəyər`}}}
e.exports=t.default})(be,be.exports)
var he=be.exports,_e={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:u()}}
const o=i(G)
function a(e,t,n,r){const i=Math.abs(e),o=i%10,a=i%100
return a>=11&&a<=19?r:1===o?t:o>=2&&o<=4?n:r}const u=()=>{const e={string:{unit:{one:"сімвал",few:"сімвалы",many:"сімвалаў"},verb:"мець"},array:{unit:{one:"элемент",few:"элементы",many:"элементаў"},verb:"мець"},set:{unit:{one:"элемент",few:"элементы",many:"элементаў"},verb:"мець"},file:{unit:{one:"байт",few:"байты",many:"байтаў"},verb:"мець"}}
function t(t){return e[t]??null}const n={regex:"увод",email:"email адрас",url:"URL",emoji:"эмодзі",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO дата і час",date:"ISO дата",time:"ISO час",duration:"ISO працягласць",ipv4:"IPv4 адрас",ipv6:"IPv6 адрас",cidrv4:"IPv4 дыяпазон",cidrv6:"IPv6 дыяпазон",base64:"радок у фармаце base64",base64url:"радок у фармаце base64url",json_string:"JSON радок",e164:"нумар E.164",jwt:"JWT",template_literal:"увод"}
return e=>{switch(e.code){case"invalid_type":return`Няправільны ўвод: чакаўся ${e.expected}, атрымана ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"лік"
case"object":if(Array.isArray(e))return"масіў"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}`
case"invalid_value":return 1===e.values.length?`Няправільны ўвод: чакалася ${o.stringifyPrimitive(e.values[0])}`:`Няправільны варыянт: чакаўся адзін з ${o.joinValues(e.values,"|")}`
case"too_big":{const n=e.inclusive?"<=":"<",r=t(e.origin)
if(r){const t=a(Number(e.maximum),r.unit.one,r.unit.few,r.unit.many)
return`Занадта вялікі: чакалася, што ${e.origin??"значэнне"} павінна ${r.verb} ${n}${e.maximum.toString()} ${t}`}return`Занадта вялікі: чакалася, што ${e.origin??"значэнне"} павінна быць ${n}${e.maximum.toString()}`}case"too_small":{const n=e.inclusive?">=":">",r=t(e.origin)
if(r){const t=a(Number(e.minimum),r.unit.one,r.unit.few,r.unit.many)
return`Занадта малы: чакалася, што ${e.origin} павінна ${r.verb} ${n}${e.minimum.toString()} ${t}`}return`Занадта малы: чакалася, што ${e.origin} павінна быць ${n}${e.minimum.toString()}`}case"invalid_format":{const t=e
return"starts_with"===t.format?`Няправільны радок: павінен пачынацца з "${t.prefix}"`:"ends_with"===t.format?`Няправільны радок: павінен заканчвацца на "${t.suffix}"`:"includes"===t.format?`Няправільны радок: павінен змяшчаць "${t.includes}"`:"regex"===t.format?`Няправільны радок: павінен адпавядаць шаблону ${t.pattern}`:`Няправільны ${n[t.format]??e.format}`}case"not_multiple_of":return`Няправільны лік: павінен быць кратным ${e.divisor}`
case"unrecognized_keys":return`Нераспазнаны ${e.keys.length>1?"ключы":"ключ"}: ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`Няправільны ключ у ${e.origin}`
case"invalid_union":default:return"Няправільны ўвод"
case"invalid_element":return`Няправільнае значэнне ў ${e.origin}`}}}
e.exports=t.default})(_e,_e.exports)
var $e=_e.exports,Oe={};(function(e){var t=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),n=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var r={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&t(r,e,i)
return n(r,e),r}
Object.defineProperty(e,"__esModule",{value:!0}),e.parsedType=void 0,e.default=function(){return{localeError:o()}}
const i=r(G)
e.parsedType=e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"число"
case"object":if(Array.isArray(e))return"масив"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t}
const o=()=>{const t={string:{unit:"символа",verb:"да съдържа"},file:{unit:"байта",verb:"да съдържа"},array:{unit:"елемента",verb:"да съдържа"},set:{unit:"елемента",verb:"да съдържа"}}
function n(e){return t[e]??null}const r={regex:"вход",email:"имейл адрес",url:"URL",emoji:"емоджи",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO време",date:"ISO дата",time:"ISO време",duration:"ISO продължителност",ipv4:"IPv4 адрес",ipv6:"IPv6 адрес",cidrv4:"IPv4 диапазон",cidrv6:"IPv6 диапазон",base64:"base64-кодиран низ",base64url:"base64url-кодиран низ",json_string:"JSON низ",e164:"E.164 номер",jwt:"JWT",template_literal:"вход"}
return t=>{switch(t.code){case"invalid_type":return`Невалиден вход: очакван ${t.expected}, получен ${(0,e.parsedType)(t.input)}`
case"invalid_value":return 1===t.values.length?`Невалиден вход: очакван ${i.stringifyPrimitive(t.values[0])}`:`Невалидна опция: очаквано едно от ${i.joinValues(t.values,"|")}`
case"too_big":{const e=t.inclusive?"<=":"<",r=n(t.origin)
return r?`Твърде голямо: очаква се ${t.origin??"стойност"} да съдържа ${e}${t.maximum.toString()} ${r.unit??"елемента"}`:`Твърде голямо: очаква се ${t.origin??"стойност"} да бъде ${e}${t.maximum.toString()}`}case"too_small":{const e=t.inclusive?">=":">",r=n(t.origin)
return r?`Твърде малко: очаква се ${t.origin} да съдържа ${e}${t.minimum.toString()} ${r.unit}`:`Твърде малко: очаква се ${t.origin} да бъде ${e}${t.minimum.toString()}`}case"invalid_format":{const e=t
if("starts_with"===e.format)return`Невалиден низ: трябва да започва с "${e.prefix}"`
if("ends_with"===e.format)return`Невалиден низ: трябва да завършва с "${e.suffix}"`
if("includes"===e.format)return`Невалиден низ: трябва да включва "${e.includes}"`
if("regex"===e.format)return`Невалиден низ: трябва да съвпада с ${e.pattern}`
let n="Невалиден"
return"emoji"===e.format&&(n="Невалидно"),"datetime"===e.format&&(n="Невалидно"),"date"===e.format&&(n="Невалидна"),"time"===e.format&&(n="Невалидно"),"duration"===e.format&&(n="Невалидна"),`${n} ${r[e.format]??t.format}`}case"not_multiple_of":return`Невалидно число: трябва да бъде кратно на ${t.divisor}`
case"unrecognized_keys":return`Неразпознат${t.keys.length>1?"и":""} ключ${t.keys.length>1?"ове":""}: ${i.joinValues(t.keys,", ")}`
case"invalid_key":return`Невалиден ключ в ${t.origin}`
case"invalid_union":default:return"Невалиден вход"
case"invalid_element":return`Невалидна стойност в ${t.origin}`}}}})(Oe)
var Se={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"caràcters",verb:"contenir"},file:{unit:"bytes",verb:"contenir"},array:{unit:"elements",verb:"contenir"},set:{unit:"elements",verb:"contenir"}}
function t(t){return e[t]??null}const n={regex:"entrada",email:"adreça electrònica",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"data i hora ISO",date:"data ISO",time:"hora ISO",duration:"durada ISO",ipv4:"adreça IPv4",ipv6:"adreça IPv6",cidrv4:"rang IPv4",cidrv6:"rang IPv6",base64:"cadena codificada en base64",base64url:"cadena codificada en base64url",json_string:"cadena JSON",e164:"número E.164",jwt:"JWT",template_literal:"entrada"}
return e=>{switch(e.code){case"invalid_type":return`Tipus invàlid: s'esperava ${e.expected}, s'ha rebut ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"number"
case"object":if(Array.isArray(e))return"array"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}`
case"invalid_value":return 1===e.values.length?`Valor invàlid: s'esperava ${o.stringifyPrimitive(e.values[0])}`:`Opció invàlida: s'esperava una de ${o.joinValues(e.values," o ")}`
case"too_big":{const n=e.inclusive?"com a màxim":"menys de",r=t(e.origin)
return r?`Massa gran: s'esperava que ${e.origin??"el valor"} contingués ${n} ${e.maximum.toString()} ${r.unit??"elements"}`:`Massa gran: s'esperava que ${e.origin??"el valor"} fos ${n} ${e.maximum.toString()}`}case"too_small":{const n=e.inclusive?"com a mínim":"més de",r=t(e.origin)
return r?`Massa petit: s'esperava que ${e.origin} contingués ${n} ${e.minimum.toString()} ${r.unit}`:`Massa petit: s'esperava que ${e.origin} fos ${n} ${e.minimum.toString()}`}case"invalid_format":{const t=e
return"starts_with"===t.format?`Format invàlid: ha de començar amb "${t.prefix}"`:"ends_with"===t.format?`Format invàlid: ha d'acabar amb "${t.suffix}"`:"includes"===t.format?`Format invàlid: ha d'incloure "${t.includes}"`:"regex"===t.format?`Format invàlid: ha de coincidir amb el patró ${t.pattern}`:`Format invàlid per a ${n[t.format]??e.format}`}case"not_multiple_of":return`Número invàlid: ha de ser múltiple de ${e.divisor}`
case"unrecognized_keys":return`Clau${e.keys.length>1?"s":""} no reconeguda${e.keys.length>1?"s":""}: ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`Clau invàlida a ${e.origin}`
case"invalid_union":default:return"Entrada invàlida"
case"invalid_element":return`Element invàlid a ${e.origin}`}}}
e.exports=t.default})(Se,Se.exports)
var Pe=Se.exports,Ie={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"znaků",verb:"mít"},file:{unit:"bajtů",verb:"mít"},array:{unit:"prvků",verb:"mít"},set:{unit:"prvků",verb:"mít"}}
function t(t){return e[t]??null}const n={regex:"regulární výraz",email:"e-mailová adresa",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"datum a čas ve formátu ISO",date:"datum ve formátu ISO",time:"čas ve formátu ISO",duration:"doba trvání ISO",ipv4:"IPv4 adresa",ipv6:"IPv6 adresa",cidrv4:"rozsah IPv4",cidrv6:"rozsah IPv6",base64:"řetězec zakódovaný ve formátu base64",base64url:"řetězec zakódovaný ve formátu base64url",json_string:"řetězec ve formátu JSON",e164:"číslo E.164",jwt:"JWT",template_literal:"vstup"}
return e=>{switch(e.code){case"invalid_type":return`Neplatný vstup: očekáváno ${e.expected}, obdrženo ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"číslo"
case"string":return"řetězec"
case"boolean":return"boolean"
case"bigint":return"bigint"
case"function":return"funkce"
case"symbol":return"symbol"
case"undefined":return"undefined"
case"object":if(Array.isArray(e))return"pole"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}`
case"invalid_value":return 1===e.values.length?`Neplatný vstup: očekáváno ${o.stringifyPrimitive(e.values[0])}`:`Neplatná možnost: očekávána jedna z hodnot ${o.joinValues(e.values,"|")}`
case"too_big":{const n=e.inclusive?"<=":"<",r=t(e.origin)
return r?`Hodnota je příliš velká: ${e.origin??"hodnota"} musí mít ${n}${e.maximum.toString()} ${r.unit??"prvků"}`:`Hodnota je příliš velká: ${e.origin??"hodnota"} musí být ${n}${e.maximum.toString()}`}case"too_small":{const n=e.inclusive?">=":">",r=t(e.origin)
return r?`Hodnota je příliš malá: ${e.origin??"hodnota"} musí mít ${n}${e.minimum.toString()} ${r.unit??"prvků"}`:`Hodnota je příliš malá: ${e.origin??"hodnota"} musí být ${n}${e.minimum.toString()}`}case"invalid_format":{const t=e
return"starts_with"===t.format?`Neplatný řetězec: musí začínat na "${t.prefix}"`:"ends_with"===t.format?`Neplatný řetězec: musí končit na "${t.suffix}"`:"includes"===t.format?`Neplatný řetězec: musí obsahovat "${t.includes}"`:"regex"===t.format?`Neplatný řetězec: musí odpovídat vzoru ${t.pattern}`:`Neplatný formát ${n[t.format]??e.format}`}case"not_multiple_of":return`Neplatné číslo: musí být násobkem ${e.divisor}`
case"unrecognized_keys":return`Neznámé klíče: ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`Neplatný klíč v ${e.origin}`
case"invalid_union":default:return"Neplatný vstup"
case"invalid_element":return`Neplatná hodnota v ${e.origin}`}}}
e.exports=t.default})(Ie,Ie.exports)
var je=Ie.exports,we={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"tegn",verb:"havde"},file:{unit:"bytes",verb:"havde"},array:{unit:"elementer",verb:"indeholdt"},set:{unit:"elementer",verb:"indeholdt"}},t={string:"streng",number:"tal",boolean:"boolean",array:"liste",object:"objekt",set:"sæt",file:"fil"}
function n(t){return e[t]??null}function r(e){return t[e]??e}const i={regex:"input",email:"e-mailadresse",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO dato- og klokkeslæt",date:"ISO-dato",time:"ISO-klokkeslæt",duration:"ISO-varighed",ipv4:"IPv4-område",ipv6:"IPv6-område",cidrv4:"IPv4-spektrum",cidrv6:"IPv6-spektrum",base64:"base64-kodet streng",base64url:"base64url-kodet streng",json_string:"JSON-streng",e164:"E.164-nummer",jwt:"JWT",template_literal:"input"}
return e=>{switch(e.code){case"invalid_type":return`Ugyldigt input: forventede ${r(e.expected)}, fik ${r((e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"tal"
case"object":return Array.isArray(e)?"liste":null===e?"null":Object.getPrototypeOf(e)!==Object.prototype&&e.constructor?e.constructor.name:"objekt"}return t})(e.input))}`
case"invalid_value":return 1===e.values.length?`Ugyldig værdi: forventede ${o.stringifyPrimitive(e.values[0])}`:`Ugyldigt valg: forventede en af følgende ${o.joinValues(e.values,"|")}`
case"too_big":{const t=e.inclusive?"<=":"<",i=n(e.origin),o=r(e.origin)
return i?`For stor: forventede ${o??"value"} ${i.verb} ${t} ${e.maximum.toString()} ${i.unit??"elementer"}`:`For stor: forventede ${o??"value"} havde ${t} ${e.maximum.toString()}`}case"too_small":{const t=e.inclusive?">=":">",i=n(e.origin),o=r(e.origin)
return i?`For lille: forventede ${o} ${i.verb} ${t} ${e.minimum.toString()} ${i.unit}`:`For lille: forventede ${o} havde ${t} ${e.minimum.toString()}`}case"invalid_format":{const t=e
return"starts_with"===t.format?`Ugyldig streng: skal starte med "${t.prefix}"`:"ends_with"===t.format?`Ugyldig streng: skal ende med "${t.suffix}"`:"includes"===t.format?`Ugyldig streng: skal indeholde "${t.includes}"`:"regex"===t.format?`Ugyldig streng: skal matche mønsteret ${t.pattern}`:`Ugyldig ${i[t.format]??e.format}`}case"not_multiple_of":return`Ugyldigt tal: skal være deleligt med ${e.divisor}`
case"unrecognized_keys":return`${e.keys.length>1?"Ukendte nøgler":"Ukendt nøgle"}: ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`Ugyldig nøgle i ${e.origin}`
case"invalid_union":return"Ugyldigt input: matcher ingen af de tilladte typer"
case"invalid_element":return`Ugyldig værdi i ${e.origin}`
default:return"Ugyldigt input"}}}
e.exports=t.default})(we,we.exports)
var ke=we.exports,ze={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"Zeichen",verb:"zu haben"},file:{unit:"Bytes",verb:"zu haben"},array:{unit:"Elemente",verb:"zu haben"},set:{unit:"Elemente",verb:"zu haben"}}
function t(t){return e[t]??null}const n={regex:"Eingabe",email:"E-Mail-Adresse",url:"URL",emoji:"Emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO-Datum und -Uhrzeit",date:"ISO-Datum",time:"ISO-Uhrzeit",duration:"ISO-Dauer",ipv4:"IPv4-Adresse",ipv6:"IPv6-Adresse",cidrv4:"IPv4-Bereich",cidrv6:"IPv6-Bereich",base64:"Base64-codierter String",base64url:"Base64-URL-codierter String",json_string:"JSON-String",e164:"E.164-Nummer",jwt:"JWT",template_literal:"Eingabe"}
return e=>{switch(e.code){case"invalid_type":return`Ungültige Eingabe: erwartet ${e.expected}, erhalten ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"Zahl"
case"object":if(Array.isArray(e))return"Array"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}`
case"invalid_value":return 1===e.values.length?`Ungültige Eingabe: erwartet ${o.stringifyPrimitive(e.values[0])}`:`Ungültige Option: erwartet eine von ${o.joinValues(e.values,"|")}`
case"too_big":{const n=e.inclusive?"<=":"<",r=t(e.origin)
return r?`Zu groß: erwartet, dass ${e.origin??"Wert"} ${n}${e.maximum.toString()} ${r.unit??"Elemente"} hat`:`Zu groß: erwartet, dass ${e.origin??"Wert"} ${n}${e.maximum.toString()} ist`}case"too_small":{const n=e.inclusive?">=":">",r=t(e.origin)
return r?`Zu klein: erwartet, dass ${e.origin} ${n}${e.minimum.toString()} ${r.unit} hat`:`Zu klein: erwartet, dass ${e.origin} ${n}${e.minimum.toString()} ist`}case"invalid_format":{const t=e
return"starts_with"===t.format?`Ungültiger String: muss mit "${t.prefix}" beginnen`:"ends_with"===t.format?`Ungültiger String: muss mit "${t.suffix}" enden`:"includes"===t.format?`Ungültiger String: muss "${t.includes}" enthalten`:"regex"===t.format?`Ungültiger String: muss dem Muster ${t.pattern} entsprechen`:`Ungültig: ${n[t.format]??e.format}`}case"not_multiple_of":return`Ungültige Zahl: muss ein Vielfaches von ${e.divisor} sein`
case"unrecognized_keys":return`${e.keys.length>1?"Unbekannte Schlüssel":"Unbekannter Schlüssel"}: ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`Ungültiger Schlüssel in ${e.origin}`
case"invalid_union":default:return"Ungültige Eingabe"
case"invalid_element":return`Ungültiger Wert in ${e.origin}`}}}
e.exports=t.default})(ze,ze.exports)
var Ze=ze.exports,xe={};(function(e){var t=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),n=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var r={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&t(r,e,i)
return n(r,e),r}
Object.defineProperty(e,"__esModule",{value:!0}),e.parsedType=void 0,e.default=function(){return{localeError:o()}}
const i=r(G)
e.parsedType=e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"number"
case"object":if(Array.isArray(e))return"array"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t}
const o=()=>{const t={string:{unit:"characters",verb:"to have"},file:{unit:"bytes",verb:"to have"},array:{unit:"items",verb:"to have"},set:{unit:"items",verb:"to have"}}
function n(e){return t[e]??null}const r={regex:"input",email:"email address",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datetime",date:"ISO date",time:"ISO time",duration:"ISO duration",ipv4:"IPv4 address",ipv6:"IPv6 address",cidrv4:"IPv4 range",cidrv6:"IPv6 range",base64:"base64-encoded string",base64url:"base64url-encoded string",json_string:"JSON string",e164:"E.164 number",jwt:"JWT",template_literal:"input"}
return t=>{switch(t.code){case"invalid_type":return`Invalid input: expected ${t.expected}, received ${(0,e.parsedType)(t.input)}`
case"invalid_value":return 1===t.values.length?`Invalid input: expected ${i.stringifyPrimitive(t.values[0])}`:`Invalid option: expected one of ${i.joinValues(t.values,"|")}`
case"too_big":{const e=t.inclusive?"<=":"<",r=n(t.origin)
return r?`Too big: expected ${t.origin??"value"} to have ${e}${t.maximum.toString()} ${r.unit??"elements"}`:`Too big: expected ${t.origin??"value"} to be ${e}${t.maximum.toString()}`}case"too_small":{const e=t.inclusive?">=":">",r=n(t.origin)
return r?`Too small: expected ${t.origin} to have ${e}${t.minimum.toString()} ${r.unit}`:`Too small: expected ${t.origin} to be ${e}${t.minimum.toString()}`}case"invalid_format":{const e=t
return"starts_with"===e.format?`Invalid string: must start with "${e.prefix}"`:"ends_with"===e.format?`Invalid string: must end with "${e.suffix}"`:"includes"===e.format?`Invalid string: must include "${e.includes}"`:"regex"===e.format?`Invalid string: must match pattern ${e.pattern}`:`Invalid ${r[e.format]??t.format}`}case"not_multiple_of":return`Invalid number: must be a multiple of ${t.divisor}`
case"unrecognized_keys":return`Unrecognized key${t.keys.length>1?"s":""}: ${i.joinValues(t.keys,", ")}`
case"invalid_key":return`Invalid key in ${t.origin}`
case"invalid_union":default:return"Invalid input"
case"invalid_element":return`Invalid value in ${t.origin}`}}}})(xe)
var De={};(function(e){var t=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),n=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var r={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&t(r,e,i)
return n(r,e),r}
Object.defineProperty(e,"__esModule",{value:!0}),e.parsedType=void 0,e.default=function(){return{localeError:o()}}
const i=r(G)
e.parsedType=e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"nombro"
case"object":if(Array.isArray(e))return"tabelo"
if(null===e)return"senvalora"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t}
const o=()=>{const t={string:{unit:"karaktrojn",verb:"havi"},file:{unit:"bajtojn",verb:"havi"},array:{unit:"elementojn",verb:"havi"},set:{unit:"elementojn",verb:"havi"}}
function n(e){return t[e]??null}const r={regex:"enigo",email:"retadreso",url:"URL",emoji:"emoĝio",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO-datotempo",date:"ISO-dato",time:"ISO-tempo",duration:"ISO-daŭro",ipv4:"IPv4-adreso",ipv6:"IPv6-adreso",cidrv4:"IPv4-rango",cidrv6:"IPv6-rango",base64:"64-ume kodita karaktraro",base64url:"URL-64-ume kodita karaktraro",json_string:"JSON-karaktraro",e164:"E.164-nombro",jwt:"JWT",template_literal:"enigo"}
return t=>{switch(t.code){case"invalid_type":return`Nevalida enigo: atendiĝis ${t.expected}, riceviĝis ${(0,e.parsedType)(t.input)}`
case"invalid_value":return 1===t.values.length?`Nevalida enigo: atendiĝis ${i.stringifyPrimitive(t.values[0])}`:`Nevalida opcio: atendiĝis unu el ${i.joinValues(t.values,"|")}`
case"too_big":{const e=t.inclusive?"<=":"<",r=n(t.origin)
return r?`Tro granda: atendiĝis ke ${t.origin??"valoro"} havu ${e}${t.maximum.toString()} ${r.unit??"elementojn"}`:`Tro granda: atendiĝis ke ${t.origin??"valoro"} havu ${e}${t.maximum.toString()}`}case"too_small":{const e=t.inclusive?">=":">",r=n(t.origin)
return r?`Tro malgranda: atendiĝis ke ${t.origin} havu ${e}${t.minimum.toString()} ${r.unit}`:`Tro malgranda: atendiĝis ke ${t.origin} estu ${e}${t.minimum.toString()}`}case"invalid_format":{const e=t
return"starts_with"===e.format?`Nevalida karaktraro: devas komenciĝi per "${e.prefix}"`:"ends_with"===e.format?`Nevalida karaktraro: devas finiĝi per "${e.suffix}"`:"includes"===e.format?`Nevalida karaktraro: devas inkluzivi "${e.includes}"`:"regex"===e.format?`Nevalida karaktraro: devas kongrui kun la modelo ${e.pattern}`:`Nevalida ${r[e.format]??t.format}`}case"not_multiple_of":return`Nevalida nombro: devas esti oblo de ${t.divisor}`
case"unrecognized_keys":return`Nekonata${t.keys.length>1?"j":""} ŝlosilo${t.keys.length>1?"j":""}: ${i.joinValues(t.keys,", ")}`
case"invalid_key":return`Nevalida ŝlosilo en ${t.origin}`
case"invalid_union":default:return"Nevalida enigo"
case"invalid_element":return`Nevalida valoro en ${t.origin}`}}}})(De)
var Te={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"caracteres",verb:"tener"},file:{unit:"bytes",verb:"tener"},array:{unit:"elementos",verb:"tener"},set:{unit:"elementos",verb:"tener"}},t={string:"texto",number:"número",boolean:"booleano",array:"arreglo",object:"objeto",set:"conjunto",file:"archivo",date:"fecha",bigint:"número grande",symbol:"símbolo",undefined:"indefinido",null:"nulo",function:"función",map:"mapa",record:"registro",tuple:"tupla",enum:"enumeración",union:"unión",literal:"literal",promise:"promesa",void:"vacío",never:"nunca",unknown:"desconocido",any:"cualquiera"}
function n(t){return e[t]??null}function r(e){return t[e]??e}const i={regex:"entrada",email:"dirección de correo electrónico",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"fecha y hora ISO",date:"fecha ISO",time:"hora ISO",duration:"duración ISO",ipv4:"dirección IPv4",ipv6:"dirección IPv6",cidrv4:"rango IPv4",cidrv6:"rango IPv6",base64:"cadena codificada en base64",base64url:"URL codificada en base64",json_string:"cadena JSON",e164:"número E.164",jwt:"JWT",template_literal:"entrada"}
return e=>{switch(e.code){case"invalid_type":return`Entrada inválida: se esperaba ${r(e.expected)}, recibido ${r((e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"number"
case"object":return Array.isArray(e)?"array":null===e?"null":Object.getPrototypeOf(e)!==Object.prototype?e.constructor.name:"object"}return t})(e.input))}`
case"invalid_value":return 1===e.values.length?`Entrada inválida: se esperaba ${o.stringifyPrimitive(e.values[0])}`:`Opción inválida: se esperaba una de ${o.joinValues(e.values,"|")}`
case"too_big":{const t=e.inclusive?"<=":"<",i=n(e.origin),o=r(e.origin)
return i?`Demasiado grande: se esperaba que ${o??"valor"} tuviera ${t}${e.maximum.toString()} ${i.unit??"elementos"}`:`Demasiado grande: se esperaba que ${o??"valor"} fuera ${t}${e.maximum.toString()}`}case"too_small":{const t=e.inclusive?">=":">",i=n(e.origin),o=r(e.origin)
return i?`Demasiado pequeño: se esperaba que ${o} tuviera ${t}${e.minimum.toString()} ${i.unit}`:`Demasiado pequeño: se esperaba que ${o} fuera ${t}${e.minimum.toString()}`}case"invalid_format":{const t=e
return"starts_with"===t.format?`Cadena inválida: debe comenzar con "${t.prefix}"`:"ends_with"===t.format?`Cadena inválida: debe terminar en "${t.suffix}"`:"includes"===t.format?`Cadena inválida: debe incluir "${t.includes}"`:"regex"===t.format?`Cadena inválida: debe coincidir con el patrón ${t.pattern}`:`Inválido ${i[t.format]??e.format}`}case"not_multiple_of":return`Número inválido: debe ser múltiplo de ${e.divisor}`
case"unrecognized_keys":return`Llave${e.keys.length>1?"s":""} desconocida${e.keys.length>1?"s":""}: ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`Llave inválida en ${r(e.origin)}`
case"invalid_union":default:return"Entrada inválida"
case"invalid_element":return`Valor inválido en ${r(e.origin)}`}}}
e.exports=t.default})(Te,Te.exports)
var Ee=Te.exports,Ue={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"کاراکتر",verb:"داشته باشد"},file:{unit:"بایت",verb:"داشته باشد"},array:{unit:"آیتم",verb:"داشته باشد"},set:{unit:"آیتم",verb:"داشته باشد"}}
function t(t){return e[t]??null}const n={regex:"ورودی",email:"آدرس ایمیل",url:"URL",emoji:"ایموجی",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"تاریخ و زمان ایزو",date:"تاریخ ایزو",time:"زمان ایزو",duration:"مدت زمان ایزو",ipv4:"IPv4 آدرس",ipv6:"IPv6 آدرس",cidrv4:"IPv4 دامنه",cidrv6:"IPv6 دامنه",base64:"base64-encoded رشته",base64url:"base64url-encoded رشته",json_string:"JSON رشته",e164:"E.164 عدد",jwt:"JWT",template_literal:"ورودی"}
return e=>{switch(e.code){case"invalid_type":return`ورودی نامعتبر: می‌بایست ${e.expected} می‌بود، ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"عدد"
case"object":if(Array.isArray(e))return"آرایه"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)} دریافت شد`
case"invalid_value":return 1===e.values.length?`ورودی نامعتبر: می‌بایست ${o.stringifyPrimitive(e.values[0])} می‌بود`:`گزینه نامعتبر: می‌بایست یکی از ${o.joinValues(e.values,"|")} می‌بود`
case"too_big":{const n=e.inclusive?"<=":"<",r=t(e.origin)
return r?`خیلی بزرگ: ${e.origin??"مقدار"} باید ${n}${e.maximum.toString()} ${r.unit??"عنصر"} باشد`:`خیلی بزرگ: ${e.origin??"مقدار"} باید ${n}${e.maximum.toString()} باشد`}case"too_small":{const n=e.inclusive?">=":">",r=t(e.origin)
return r?`خیلی کوچک: ${e.origin} باید ${n}${e.minimum.toString()} ${r.unit} باشد`:`خیلی کوچک: ${e.origin} باید ${n}${e.minimum.toString()} باشد`}case"invalid_format":{const t=e
return"starts_with"===t.format?`رشته نامعتبر: باید با "${t.prefix}" شروع شود`:"ends_with"===t.format?`رشته نامعتبر: باید با "${t.suffix}" تمام شود`:"includes"===t.format?`رشته نامعتبر: باید شامل "${t.includes}" باشد`:"regex"===t.format?`رشته نامعتبر: باید با الگوی ${t.pattern} مطابقت داشته باشد`:`${n[t.format]??e.format} نامعتبر`}case"not_multiple_of":return`عدد نامعتبر: باید مضرب ${e.divisor} باشد`
case"unrecognized_keys":return`کلید${e.keys.length>1?"های":""} ناشناس: ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`کلید ناشناس در ${e.origin}`
case"invalid_union":default:return"ورودی نامعتبر"
case"invalid_element":return`مقدار نامعتبر در ${e.origin}`}}}
e.exports=t.default})(Ue,Ue.exports)
var Ne=Ue.exports,Ae={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"merkkiä",subject:"merkkijonon"},file:{unit:"tavua",subject:"tiedoston"},array:{unit:"alkiota",subject:"listan"},set:{unit:"alkiota",subject:"joukon"},number:{unit:"",subject:"luvun"},bigint:{unit:"",subject:"suuren kokonaisluvun"},int:{unit:"",subject:"kokonaisluvun"},date:{unit:"",subject:"päivämäärän"}}
function t(t){return e[t]??null}const n={regex:"säännöllinen lauseke",email:"sähköpostiosoite",url:"URL-osoite",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO-aikaleima",date:"ISO-päivämäärä",time:"ISO-aika",duration:"ISO-kesto",ipv4:"IPv4-osoite",ipv6:"IPv6-osoite",cidrv4:"IPv4-alue",cidrv6:"IPv6-alue",base64:"base64-koodattu merkkijono",base64url:"base64url-koodattu merkkijono",json_string:"JSON-merkkijono",e164:"E.164-luku",jwt:"JWT",template_literal:"templaattimerkkijono"}
return e=>{switch(e.code){case"invalid_type":return`Virheellinen tyyppi: odotettiin ${e.expected}, oli ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"number"
case"object":if(Array.isArray(e))return"array"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}`
case"invalid_value":return 1===e.values.length?`Virheellinen syöte: täytyy olla ${o.stringifyPrimitive(e.values[0])}`:`Virheellinen valinta: täytyy olla yksi seuraavista: ${o.joinValues(e.values,"|")}`
case"too_big":{const n=e.inclusive?"<=":"<",r=t(e.origin)
return r?`Liian suuri: ${r.subject} täytyy olla ${n}${e.maximum.toString()} ${r.unit}`.trim():`Liian suuri: arvon täytyy olla ${n}${e.maximum.toString()}`}case"too_small":{const n=e.inclusive?">=":">",r=t(e.origin)
return r?`Liian pieni: ${r.subject} täytyy olla ${n}${e.minimum.toString()} ${r.unit}`.trim():`Liian pieni: arvon täytyy olla ${n}${e.minimum.toString()}`}case"invalid_format":{const t=e
return"starts_with"===t.format?`Virheellinen syöte: täytyy alkaa "${t.prefix}"`:"ends_with"===t.format?`Virheellinen syöte: täytyy loppua "${t.suffix}"`:"includes"===t.format?`Virheellinen syöte: täytyy sisältää "${t.includes}"`:"regex"===t.format?`Virheellinen syöte: täytyy vastata säännöllistä lauseketta ${t.pattern}`:`Virheellinen ${n[t.format]??e.format}`}case"not_multiple_of":return`Virheellinen luku: täytyy olla luvun ${e.divisor} monikerta`
case"unrecognized_keys":return`${e.keys.length>1?"Tuntemattomat avaimet":"Tuntematon avain"}: ${o.joinValues(e.keys,", ")}`
case"invalid_key":return"Virheellinen avain tietueessa"
case"invalid_union":return"Virheellinen unioni"
case"invalid_element":return"Virheellinen arvo joukossa"
default:return"Virheellinen syöte"}}}
e.exports=t.default})(Ae,Ae.exports)
var Ce=Ae.exports,Me={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"caractères",verb:"avoir"},file:{unit:"octets",verb:"avoir"},array:{unit:"éléments",verb:"avoir"},set:{unit:"éléments",verb:"avoir"}}
function t(t){return e[t]??null}const n={regex:"entrée",email:"adresse e-mail",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"date et heure ISO",date:"date ISO",time:"heure ISO",duration:"durée ISO",ipv4:"adresse IPv4",ipv6:"adresse IPv6",cidrv4:"plage IPv4",cidrv6:"plage IPv6",base64:"chaîne encodée en base64",base64url:"chaîne encodée en base64url",json_string:"chaîne JSON",e164:"numéro E.164",jwt:"JWT",template_literal:"entrée"}
return e=>{switch(e.code){case"invalid_type":return`Entrée invalide : ${e.expected} attendu, ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"nombre"
case"object":if(Array.isArray(e))return"tableau"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)} reçu`
case"invalid_value":return 1===e.values.length?`Entrée invalide : ${o.stringifyPrimitive(e.values[0])} attendu`:`Option invalide : une valeur parmi ${o.joinValues(e.values,"|")} attendue`
case"too_big":{const n=e.inclusive?"<=":"<",r=t(e.origin)
return r?`Trop grand : ${e.origin??"valeur"} doit ${r.verb} ${n}${e.maximum.toString()} ${r.unit??"élément(s)"}`:`Trop grand : ${e.origin??"valeur"} doit être ${n}${e.maximum.toString()}`}case"too_small":{const n=e.inclusive?">=":">",r=t(e.origin)
return r?`Trop petit : ${e.origin} doit ${r.verb} ${n}${e.minimum.toString()} ${r.unit}`:`Trop petit : ${e.origin} doit être ${n}${e.minimum.toString()}`}case"invalid_format":{const t=e
return"starts_with"===t.format?`Chaîne invalide : doit commencer par "${t.prefix}"`:"ends_with"===t.format?`Chaîne invalide : doit se terminer par "${t.suffix}"`:"includes"===t.format?`Chaîne invalide : doit inclure "${t.includes}"`:"regex"===t.format?`Chaîne invalide : doit correspondre au modèle ${t.pattern}`:`${n[t.format]??e.format} invalide`}case"not_multiple_of":return`Nombre invalide : doit être un multiple de ${e.divisor}`
case"unrecognized_keys":return`Clé${e.keys.length>1?"s":""} non reconnue${e.keys.length>1?"s":""} : ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`Clé invalide dans ${e.origin}`
case"invalid_union":default:return"Entrée invalide"
case"invalid_element":return`Valeur invalide dans ${e.origin}`}}}
e.exports=t.default})(Me,Me.exports)
var Re=Me.exports,Le={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"caractères",verb:"avoir"},file:{unit:"octets",verb:"avoir"},array:{unit:"éléments",verb:"avoir"},set:{unit:"éléments",verb:"avoir"}}
function t(t){return e[t]??null}const n={regex:"entrée",email:"adresse courriel",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"date-heure ISO",date:"date ISO",time:"heure ISO",duration:"durée ISO",ipv4:"adresse IPv4",ipv6:"adresse IPv6",cidrv4:"plage IPv4",cidrv6:"plage IPv6",base64:"chaîne encodée en base64",base64url:"chaîne encodée en base64url",json_string:"chaîne JSON",e164:"numéro E.164",jwt:"JWT",template_literal:"entrée"}
return e=>{switch(e.code){case"invalid_type":return`Entrée invalide : attendu ${e.expected}, reçu ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"number"
case"object":if(Array.isArray(e))return"array"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}`
case"invalid_value":return 1===e.values.length?`Entrée invalide : attendu ${o.stringifyPrimitive(e.values[0])}`:`Option invalide : attendu l'une des valeurs suivantes ${o.joinValues(e.values,"|")}`
case"too_big":{const n=e.inclusive?"≤":"<",r=t(e.origin)
return r?`Trop grand : attendu que ${e.origin??"la valeur"} ait ${n}${e.maximum.toString()} ${r.unit}`:`Trop grand : attendu que ${e.origin??"la valeur"} soit ${n}${e.maximum.toString()}`}case"too_small":{const n=e.inclusive?"≥":">",r=t(e.origin)
return r?`Trop petit : attendu que ${e.origin} ait ${n}${e.minimum.toString()} ${r.unit}`:`Trop petit : attendu que ${e.origin} soit ${n}${e.minimum.toString()}`}case"invalid_format":{const t=e
return"starts_with"===t.format?`Chaîne invalide : doit commencer par "${t.prefix}"`:"ends_with"===t.format?`Chaîne invalide : doit se terminer par "${t.suffix}"`:"includes"===t.format?`Chaîne invalide : doit inclure "${t.includes}"`:"regex"===t.format?`Chaîne invalide : doit correspondre au motif ${t.pattern}`:`${n[t.format]??e.format} invalide`}case"not_multiple_of":return`Nombre invalide : doit être un multiple de ${e.divisor}`
case"unrecognized_keys":return`Clé${e.keys.length>1?"s":""} non reconnue${e.keys.length>1?"s":""} : ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`Clé invalide dans ${e.origin}`
case"invalid_union":default:return"Entrée invalide"
case"invalid_element":return`Valeur invalide dans ${e.origin}`}}}
e.exports=t.default})(Le,Le.exports)
var Fe=Le.exports,Be={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"אותיות",verb:"לכלול"},file:{unit:"בייטים",verb:"לכלול"},array:{unit:"פריטים",verb:"לכלול"},set:{unit:"פריטים",verb:"לכלול"}}
function t(t){return e[t]??null}const n={regex:"קלט",email:"כתובת אימייל",url:"כתובת רשת",emoji:"אימוג'י",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"תאריך וזמן ISO",date:"תאריך ISO",time:"זמן ISO",duration:"משך זמן ISO",ipv4:"כתובת IPv4",ipv6:"כתובת IPv6",cidrv4:"טווח IPv4",cidrv6:"טווח IPv6",base64:"מחרוזת בבסיס 64",base64url:"מחרוזת בבסיס 64 לכתובות רשת",json_string:"מחרוזת JSON",e164:"מספר E.164",jwt:"JWT",template_literal:"קלט"}
return e=>{switch(e.code){case"invalid_type":return`קלט לא תקין: צריך ${e.expected}, התקבל ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"number"
case"object":if(Array.isArray(e))return"array"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}`
case"invalid_value":return 1===e.values.length?`קלט לא תקין: צריך ${o.stringifyPrimitive(e.values[0])}`:`קלט לא תקין: צריך אחת מהאפשרויות  ${o.joinValues(e.values,"|")}`
case"too_big":{const n=e.inclusive?"<=":"<",r=t(e.origin)
return r?`גדול מדי: ${e.origin??"value"} צריך להיות ${n}${e.maximum.toString()} ${r.unit??"elements"}`:`גדול מדי: ${e.origin??"value"} צריך להיות ${n}${e.maximum.toString()}`}case"too_small":{const n=e.inclusive?">=":">",r=t(e.origin)
return r?`קטן מדי: ${e.origin} צריך להיות ${n}${e.minimum.toString()} ${r.unit}`:`קטן מדי: ${e.origin} צריך להיות ${n}${e.minimum.toString()}`}case"invalid_format":{const t=e
return"starts_with"===t.format?`מחרוזת לא תקינה: חייבת להתחיל ב"${t.prefix}"`:"ends_with"===t.format?`מחרוזת לא תקינה: חייבת להסתיים ב "${t.suffix}"`:"includes"===t.format?`מחרוזת לא תקינה: חייבת לכלול "${t.includes}"`:"regex"===t.format?`מחרוזת לא תקינה: חייבת להתאים לתבנית ${t.pattern}`:`${n[t.format]??e.format} לא תקין`}case"not_multiple_of":return`מספר לא תקין: חייב להיות מכפלה של ${e.divisor}`
case"unrecognized_keys":return`מפתח${e.keys.length>1?"ות":""} לא מזוה${e.keys.length>1?"ים":"ה"}: ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`מפתח לא תקין ב${e.origin}`
case"invalid_union":default:return"קלט לא תקין"
case"invalid_element":return`ערך לא תקין ב${e.origin}`}}}
e.exports=t.default})(Be,Be.exports)
var Ve=Be.exports,Ge={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"karakter",verb:"legyen"},file:{unit:"byte",verb:"legyen"},array:{unit:"elem",verb:"legyen"},set:{unit:"elem",verb:"legyen"}}
function t(t){return e[t]??null}const n={regex:"bemenet",email:"email cím",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO időbélyeg",date:"ISO dátum",time:"ISO idő",duration:"ISO időintervallum",ipv4:"IPv4 cím",ipv6:"IPv6 cím",cidrv4:"IPv4 tartomány",cidrv6:"IPv6 tartomány",base64:"base64-kódolt string",base64url:"base64url-kódolt string",json_string:"JSON string",e164:"E.164 szám",jwt:"JWT",template_literal:"bemenet"}
return e=>{switch(e.code){case"invalid_type":return`Érvénytelen bemenet: a várt érték ${e.expected}, a kapott érték ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"szám"
case"object":if(Array.isArray(e))return"tömb"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}`
case"invalid_value":return 1===e.values.length?`Érvénytelen bemenet: a várt érték ${o.stringifyPrimitive(e.values[0])}`:`Érvénytelen opció: valamelyik érték várt ${o.joinValues(e.values,"|")}`
case"too_big":{const n=e.inclusive?"<=":"<",r=t(e.origin)
return r?`Túl nagy: ${e.origin??"érték"} mérete túl nagy ${n}${e.maximum.toString()} ${r.unit??"elem"}`:`Túl nagy: a bemeneti érték ${e.origin??"érték"} túl nagy: ${n}${e.maximum.toString()}`}case"too_small":{const n=e.inclusive?">=":">",r=t(e.origin)
return r?`Túl kicsi: a bemeneti érték ${e.origin} mérete túl kicsi ${n}${e.minimum.toString()} ${r.unit}`:`Túl kicsi: a bemeneti érték ${e.origin} túl kicsi ${n}${e.minimum.toString()}`}case"invalid_format":{const t=e
return"starts_with"===t.format?`Érvénytelen string: "${t.prefix}" értékkel kell kezdődnie`:"ends_with"===t.format?`Érvénytelen string: "${t.suffix}" értékkel kell végződnie`:"includes"===t.format?`Érvénytelen string: "${t.includes}" értéket kell tartalmaznia`:"regex"===t.format?`Érvénytelen string: ${t.pattern} mintának kell megfelelnie`:`Érvénytelen ${n[t.format]??e.format}`}case"not_multiple_of":return`Érvénytelen szám: ${e.divisor} többszörösének kell lennie`
case"unrecognized_keys":return`Ismeretlen kulcs${e.keys.length>1?"s":""}: ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`Érvénytelen kulcs ${e.origin}`
case"invalid_union":default:return"Érvénytelen bemenet"
case"invalid_element":return`Érvénytelen érték: ${e.origin}`}}}
e.exports=t.default})(Ge,Ge.exports)
var Je=Ge.exports,We={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"karakter",verb:"memiliki"},file:{unit:"byte",verb:"memiliki"},array:{unit:"item",verb:"memiliki"},set:{unit:"item",verb:"memiliki"}}
function t(t){return e[t]??null}const n={regex:"input",email:"alamat email",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"tanggal dan waktu format ISO",date:"tanggal format ISO",time:"jam format ISO",duration:"durasi format ISO",ipv4:"alamat IPv4",ipv6:"alamat IPv6",cidrv4:"rentang alamat IPv4",cidrv6:"rentang alamat IPv6",base64:"string dengan enkode base64",base64url:"string dengan enkode base64url",json_string:"string JSON",e164:"angka E.164",jwt:"JWT",template_literal:"input"}
return e=>{switch(e.code){case"invalid_type":return`Input tidak valid: diharapkan ${e.expected}, diterima ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"number"
case"object":if(Array.isArray(e))return"array"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}`
case"invalid_value":return 1===e.values.length?`Input tidak valid: diharapkan ${o.stringifyPrimitive(e.values[0])}`:`Pilihan tidak valid: diharapkan salah satu dari ${o.joinValues(e.values,"|")}`
case"too_big":{const n=e.inclusive?"<=":"<",r=t(e.origin)
return r?`Terlalu besar: diharapkan ${e.origin??"value"} memiliki ${n}${e.maximum.toString()} ${r.unit??"elemen"}`:`Terlalu besar: diharapkan ${e.origin??"value"} menjadi ${n}${e.maximum.toString()}`}case"too_small":{const n=e.inclusive?">=":">",r=t(e.origin)
return r?`Terlalu kecil: diharapkan ${e.origin} memiliki ${n}${e.minimum.toString()} ${r.unit}`:`Terlalu kecil: diharapkan ${e.origin} menjadi ${n}${e.minimum.toString()}`}case"invalid_format":{const t=e
return"starts_with"===t.format?`String tidak valid: harus dimulai dengan "${t.prefix}"`:"ends_with"===t.format?`String tidak valid: harus berakhir dengan "${t.suffix}"`:"includes"===t.format?`String tidak valid: harus menyertakan "${t.includes}"`:"regex"===t.format?`String tidak valid: harus sesuai pola ${t.pattern}`:`${n[t.format]??e.format} tidak valid`}case"not_multiple_of":return`Angka tidak valid: harus kelipatan dari ${e.divisor}`
case"unrecognized_keys":return`Kunci tidak dikenali ${e.keys.length>1?"s":""}: ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`Kunci tidak valid di ${e.origin}`
case"invalid_union":default:return"Input tidak valid"
case"invalid_element":return`Nilai tidak valid di ${e.origin}`}}}
e.exports=t.default})(We,We.exports)
var Ke=We.exports,Xe={};(function(e){var t=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),n=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var r={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&t(r,e,i)
return n(r,e),r}
Object.defineProperty(e,"__esModule",{value:!0}),e.parsedType=void 0,e.default=function(){return{localeError:o()}}
const i=r(G)
e.parsedType=e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"númer"
case"object":if(Array.isArray(e))return"fylki"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t}
const o=()=>{const t={string:{unit:"stafi",verb:"að hafa"},file:{unit:"bæti",verb:"að hafa"},array:{unit:"hluti",verb:"að hafa"},set:{unit:"hluti",verb:"að hafa"}}
function n(e){return t[e]??null}const r={regex:"gildi",email:"netfang",url:"vefslóð",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO dagsetning og tími",date:"ISO dagsetning",time:"ISO tími",duration:"ISO tímalengd",ipv4:"IPv4 address",ipv6:"IPv6 address",cidrv4:"IPv4 range",cidrv6:"IPv6 range",base64:"base64-encoded strengur",base64url:"base64url-encoded strengur",json_string:"JSON strengur",e164:"E.164 tölugildi",jwt:"JWT",template_literal:"gildi"}
return t=>{switch(t.code){case"invalid_type":return`Rangt gildi: Þú slóst inn ${(0,e.parsedType)(t.input)} þar sem á að vera ${t.expected}`
case"invalid_value":return 1===t.values.length?`Rangt gildi: gert ráð fyrir ${i.stringifyPrimitive(t.values[0])}`:`Ógilt val: má vera eitt af eftirfarandi ${i.joinValues(t.values,"|")}`
case"too_big":{const e=t.inclusive?"<=":"<",r=n(t.origin)
return r?`Of stórt: gert er ráð fyrir að ${t.origin??"gildi"} hafi ${e}${t.maximum.toString()} ${r.unit??"hluti"}`:`Of stórt: gert er ráð fyrir að ${t.origin??"gildi"} sé ${e}${t.maximum.toString()}`}case"too_small":{const e=t.inclusive?">=":">",r=n(t.origin)
return r?`Of lítið: gert er ráð fyrir að ${t.origin} hafi ${e}${t.minimum.toString()} ${r.unit}`:`Of lítið: gert er ráð fyrir að ${t.origin} sé ${e}${t.minimum.toString()}`}case"invalid_format":{const e=t
return"starts_with"===e.format?`Ógildur strengur: verður að byrja á "${e.prefix}"`:"ends_with"===e.format?`Ógildur strengur: verður að enda á "${e.suffix}"`:"includes"===e.format?`Ógildur strengur: verður að innihalda "${e.includes}"`:"regex"===e.format?`Ógildur strengur: verður að fylgja mynstri ${e.pattern}`:`Rangt ${r[e.format]??t.format}`}case"not_multiple_of":return`Röng tala: verður að vera margfeldi af ${t.divisor}`
case"unrecognized_keys":return`Óþekkt ${t.keys.length>1?"ir lyklar":"ur lykill"}: ${i.joinValues(t.keys,", ")}`
case"invalid_key":return`Rangur lykill í ${t.origin}`
case"invalid_union":default:return"Rangt gildi"
case"invalid_element":return`Rangt gildi í ${t.origin}`}}}})(Xe)
var He={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"caratteri",verb:"avere"},file:{unit:"byte",verb:"avere"},array:{unit:"elementi",verb:"avere"},set:{unit:"elementi",verb:"avere"}}
function t(t){return e[t]??null}const n={regex:"input",email:"indirizzo email",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"data e ora ISO",date:"data ISO",time:"ora ISO",duration:"durata ISO",ipv4:"indirizzo IPv4",ipv6:"indirizzo IPv6",cidrv4:"intervallo IPv4",cidrv6:"intervallo IPv6",base64:"stringa codificata in base64",base64url:"URL codificata in base64",json_string:"stringa JSON",e164:"numero E.164",jwt:"JWT",template_literal:"input"}
return e=>{switch(e.code){case"invalid_type":return`Input non valido: atteso ${e.expected}, ricevuto ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"numero"
case"object":if(Array.isArray(e))return"vettore"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}`
case"invalid_value":return 1===e.values.length?`Input non valido: atteso ${o.stringifyPrimitive(e.values[0])}`:`Opzione non valida: atteso uno tra ${o.joinValues(e.values,"|")}`
case"too_big":{const n=e.inclusive?"<=":"<",r=t(e.origin)
return r?`Troppo grande: ${e.origin??"valore"} deve avere ${n}${e.maximum.toString()} ${r.unit??"elementi"}`:`Troppo grande: ${e.origin??"valore"} deve essere ${n}${e.maximum.toString()}`}case"too_small":{const n=e.inclusive?">=":">",r=t(e.origin)
return r?`Troppo piccolo: ${e.origin} deve avere ${n}${e.minimum.toString()} ${r.unit}`:`Troppo piccolo: ${e.origin} deve essere ${n}${e.minimum.toString()}`}case"invalid_format":{const t=e
return"starts_with"===t.format?`Stringa non valida: deve iniziare con "${t.prefix}"`:"ends_with"===t.format?`Stringa non valida: deve terminare con "${t.suffix}"`:"includes"===t.format?`Stringa non valida: deve includere "${t.includes}"`:"regex"===t.format?`Stringa non valida: deve corrispondere al pattern ${t.pattern}`:`Invalid ${n[t.format]??e.format}`}case"not_multiple_of":return`Numero non valido: deve essere un multiplo di ${e.divisor}`
case"unrecognized_keys":return`Chiav${e.keys.length>1?"i":"e"} non riconosciut${e.keys.length>1?"e":"a"}: ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`Chiave non valida in ${e.origin}`
case"invalid_union":default:return"Input non valido"
case"invalid_element":return`Valore non valido in ${e.origin}`}}}
e.exports=t.default})(He,He.exports)
var qe=He.exports,Ye={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"文字",verb:"である"},file:{unit:"バイト",verb:"である"},array:{unit:"要素",verb:"である"},set:{unit:"要素",verb:"である"}}
function t(t){return e[t]??null}const n={regex:"入力値",email:"メールアドレス",url:"URL",emoji:"絵文字",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO日時",date:"ISO日付",time:"ISO時刻",duration:"ISO期間",ipv4:"IPv4アドレス",ipv6:"IPv6アドレス",cidrv4:"IPv4範囲",cidrv6:"IPv6範囲",base64:"base64エンコード文字列",base64url:"base64urlエンコード文字列",json_string:"JSON文字列",e164:"E.164番号",jwt:"JWT",template_literal:"入力値"}
return e=>{switch(e.code){case"invalid_type":return`無効な入力: ${e.expected}が期待されましたが、${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"数値"
case"object":if(Array.isArray(e))return"配列"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}が入力されました`
case"invalid_value":return 1===e.values.length?`無効な入力: ${o.stringifyPrimitive(e.values[0])}が期待されました`:`無効な選択: ${o.joinValues(e.values,"、")}のいずれかである必要があります`
case"too_big":{const n=e.inclusive?"以下である":"より小さい",r=t(e.origin)
return r?`大きすぎる値: ${e.origin??"値"}は${e.maximum.toString()}${r.unit??"要素"}${n}必要があります`:`大きすぎる値: ${e.origin??"値"}は${e.maximum.toString()}${n}必要があります`}case"too_small":{const n=e.inclusive?"以上である":"より大きい",r=t(e.origin)
return r?`小さすぎる値: ${e.origin}は${e.minimum.toString()}${r.unit}${n}必要があります`:`小さすぎる値: ${e.origin}は${e.minimum.toString()}${n}必要があります`}case"invalid_format":{const t=e
return"starts_with"===t.format?`無効な文字列: "${t.prefix}"で始まる必要があります`:"ends_with"===t.format?`無効な文字列: "${t.suffix}"で終わる必要があります`:"includes"===t.format?`無効な文字列: "${t.includes}"を含む必要があります`:"regex"===t.format?`無効な文字列: パターン${t.pattern}に一致する必要があります`:`無効な${n[t.format]??e.format}`}case"not_multiple_of":return`無効な数値: ${e.divisor}の倍数である必要があります`
case"unrecognized_keys":return`認識されていないキー${e.keys.length>1?"群":""}: ${o.joinValues(e.keys,"、")}`
case"invalid_key":return`${e.origin}内の無効なキー`
case"invalid_union":default:return"無効な入力"
case"invalid_element":return`${e.origin}内の無効な値`}}}
e.exports=t.default})(Ye,Ye.exports)
var Qe=Ye.exports,et={};(function(e){var t=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),n=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var r={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&t(r,e,i)
return n(r,e),r}
Object.defineProperty(e,"__esModule",{value:!0}),e.parsedType=void 0,e.default=function(){return{localeError:o()}}
const i=r(G)
e.parsedType=e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"რიცხვი"
case"object":if(Array.isArray(e))return"მასივი"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return{string:"სტრინგი",boolean:"ბულეანი",undefined:"undefined",bigint:"bigint",symbol:"symbol",function:"ფუნქცია"}[t]??t}
const o=()=>{const t={string:{unit:"სიმბოლო",verb:"უნდა შეიცავდეს"},file:{unit:"ბაიტი",verb:"უნდა შეიცავდეს"},array:{unit:"ელემენტი",verb:"უნდა შეიცავდეს"},set:{unit:"ელემენტი",verb:"უნდა შეიცავდეს"}}
function n(e){return t[e]??null}const r={regex:"შეყვანა",email:"ელ-ფოსტის მისამართი",url:"URL",emoji:"ემოჯი",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"თარიღი-დრო",date:"თარიღი",time:"დრო",duration:"ხანგრძლივობა",ipv4:"IPv4 მისამართი",ipv6:"IPv6 მისამართი",cidrv4:"IPv4 დიაპაზონი",cidrv6:"IPv6 დიაპაზონი",base64:"base64-კოდირებული სტრინგი",base64url:"base64url-კოდირებული სტრინგი",json_string:"JSON სტრინგი",e164:"E.164 ნომერი",jwt:"JWT",template_literal:"შეყვანა"}
return t=>{switch(t.code){case"invalid_type":return`არასწორი შეყვანა: მოსალოდნელი ${t.expected}, მიღებული ${(0,e.parsedType)(t.input)}`
case"invalid_value":return 1===t.values.length?`არასწორი შეყვანა: მოსალოდნელი ${i.stringifyPrimitive(t.values[0])}`:`არასწორი ვარიანტი: მოსალოდნელია ერთ-ერთი ${i.joinValues(t.values,"|")}-დან`
case"too_big":{const e=t.inclusive?"<=":"<",r=n(t.origin)
return r?`ზედმეტად დიდი: მოსალოდნელი ${t.origin??"მნიშვნელობა"} ${r.verb} ${e}${t.maximum.toString()} ${r.unit}`:`ზედმეტად დიდი: მოსალოდნელი ${t.origin??"მნიშვნელობა"} იყოს ${e}${t.maximum.toString()}`}case"too_small":{const e=t.inclusive?">=":">",r=n(t.origin)
return r?`ზედმეტად პატარა: მოსალოდნელი ${t.origin} ${r.verb} ${e}${t.minimum.toString()} ${r.unit}`:`ზედმეტად პატარა: მოსალოდნელი ${t.origin} იყოს ${e}${t.minimum.toString()}`}case"invalid_format":{const e=t
return"starts_with"===e.format?`არასწორი სტრინგი: უნდა იწყებოდეს "${e.prefix}"-ით`:"ends_with"===e.format?`არასწორი სტრინგი: უნდა მთავრდებოდეს "${e.suffix}"-ით`:"includes"===e.format?`არასწორი სტრინგი: უნდა შეიცავდეს "${e.includes}"-ს`:"regex"===e.format?`არასწორი სტრინგი: უნდა შეესაბამებოდეს შაბლონს ${e.pattern}`:`არასწორი ${r[e.format]??t.format}`}case"not_multiple_of":return`არასწორი რიცხვი: უნდა იყოს ${t.divisor}-ის ჯერადი`
case"unrecognized_keys":return`უცნობი გასაღებ${t.keys.length>1?"ები":"ი"}: ${i.joinValues(t.keys,", ")}`
case"invalid_key":return`არასწორი გასაღები ${t.origin}-ში`
case"invalid_union":default:return"არასწორი შეყვანა"
case"invalid_element":return`არასწორი მნიშვნელობა ${t.origin}-ში`}}}})(et)
var tt={exports:{}},nt={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"តួអក្សរ",verb:"គួរមាន"},file:{unit:"បៃ",verb:"គួរមាន"},array:{unit:"ធាតុ",verb:"គួរមាន"},set:{unit:"ធាតុ",verb:"គួរមាន"}}
function t(t){return e[t]??null}const n={regex:"ទិន្នន័យបញ្ចូល",email:"អាសយដ្ឋានអ៊ីមែល",url:"URL",emoji:"សញ្ញាអារម្មណ៍",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"កាលបរិច្ឆេទ និងម៉ោង ISO",date:"កាលបរិច្ឆេទ ISO",time:"ម៉ោង ISO",duration:"រយៈពេល ISO",ipv4:"អាសយដ្ឋាន IPv4",ipv6:"អាសយដ្ឋាន IPv6",cidrv4:"ដែនអាសយដ្ឋាន IPv4",cidrv6:"ដែនអាសយដ្ឋាន IPv6",base64:"ខ្សែអក្សរអ៊ិកូដ base64",base64url:"ខ្សែអក្សរអ៊ិកូដ base64url",json_string:"ខ្សែអក្សរ JSON",e164:"លេខ E.164",jwt:"JWT",template_literal:"ទិន្នន័យបញ្ចូល"}
return e=>{switch(e.code){case"invalid_type":return`ទិន្នន័យបញ្ចូលមិនត្រឹមត្រូវ៖ ត្រូវការ ${e.expected} ប៉ុន្តែទទួលបាន ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"មិនមែនជាលេខ (NaN)":"លេខ"
case"object":if(Array.isArray(e))return"អារេ (Array)"
if(null===e)return"គ្មានតម្លៃ (null)"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}`
case"invalid_value":return 1===e.values.length?`ទិន្នន័យបញ្ចូលមិនត្រឹមត្រូវ៖ ត្រូវការ ${o.stringifyPrimitive(e.values[0])}`:`ជម្រើសមិនត្រឹមត្រូវ៖ ត្រូវជាមួយក្នុងចំណោម ${o.joinValues(e.values,"|")}`
case"too_big":{const n=e.inclusive?"<=":"<",r=t(e.origin)
return r?`ធំពេក៖ ត្រូវការ ${e.origin??"តម្លៃ"} ${n} ${e.maximum.toString()} ${r.unit??"ធាតុ"}`:`ធំពេក៖ ត្រូវការ ${e.origin??"តម្លៃ"} ${n} ${e.maximum.toString()}`}case"too_small":{const n=e.inclusive?">=":">",r=t(e.origin)
return r?`តូចពេក៖ ត្រូវការ ${e.origin} ${n} ${e.minimum.toString()} ${r.unit}`:`តូចពេក៖ ត្រូវការ ${e.origin} ${n} ${e.minimum.toString()}`}case"invalid_format":{const t=e
return"starts_with"===t.format?`ខ្សែអក្សរមិនត្រឹមត្រូវ៖ ត្រូវចាប់ផ្តើមដោយ "${t.prefix}"`:"ends_with"===t.format?`ខ្សែអក្សរមិនត្រឹមត្រូវ៖ ត្រូវបញ្ចប់ដោយ "${t.suffix}"`:"includes"===t.format?`ខ្សែអក្សរមិនត្រឹមត្រូវ៖ ត្រូវមាន "${t.includes}"`:"regex"===t.format?`ខ្សែអក្សរមិនត្រឹមត្រូវ៖ ត្រូវតែផ្គូផ្គងនឹងទម្រង់ដែលបានកំណត់ ${t.pattern}`:`មិនត្រឹមត្រូវ៖ ${n[t.format]??e.format}`}case"not_multiple_of":return`លេខមិនត្រឹមត្រូវ៖ ត្រូវតែជាពហុគុណនៃ ${e.divisor}`
case"unrecognized_keys":return`រកឃើញសោមិនស្គាល់៖ ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`សោមិនត្រឹមត្រូវនៅក្នុង ${e.origin}`
case"invalid_union":default:return"ទិន្នន័យមិនត្រឹមត្រូវ"
case"invalid_element":return`ទិន្នន័យមិនត្រឹមត្រូវនៅក្នុង ${e.origin}`}}}
e.exports=t.default})(nt,nt.exports)
var rt=nt.exports;(function(e,t){var n=S&&S.__importDefault||function(e){return e&&e.__esModule?e:{default:e}}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return(0,r.default)()}
const r=n(rt)
e.exports=t.default})(tt,tt.exports)
var it=tt.exports,ot={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"문자",verb:"to have"},file:{unit:"바이트",verb:"to have"},array:{unit:"개",verb:"to have"},set:{unit:"개",verb:"to have"}}
function t(t){return e[t]??null}const n={regex:"입력",email:"이메일 주소",url:"URL",emoji:"이모지",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO 날짜시간",date:"ISO 날짜",time:"ISO 시간",duration:"ISO 기간",ipv4:"IPv4 주소",ipv6:"IPv6 주소",cidrv4:"IPv4 범위",cidrv6:"IPv6 범위",base64:"base64 인코딩 문자열",base64url:"base64url 인코딩 문자열",json_string:"JSON 문자열",e164:"E.164 번호",jwt:"JWT",template_literal:"입력"}
return e=>{switch(e.code){case"invalid_type":return`잘못된 입력: 예상 타입은 ${e.expected}, 받은 타입은 ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"number"
case"object":if(Array.isArray(e))return"array"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}입니다`
case"invalid_value":return 1===e.values.length?`잘못된 입력: 값은 ${o.stringifyPrimitive(e.values[0])} 이어야 합니다`:`잘못된 옵션: ${o.joinValues(e.values,"또는 ")} 중 하나여야 합니다`
case"too_big":{const n=e.inclusive?"이하":"미만",r="미만"===n?"이어야 합니다":"여야 합니다",i=t(e.origin),o=(null==i?void 0:i.unit)??"요소"
return i?`${e.origin??"값"}이 너무 큽니다: ${e.maximum.toString()}${o} ${n}${r}`:`${e.origin??"값"}이 너무 큽니다: ${e.maximum.toString()} ${n}${r}`}case"too_small":{const n=e.inclusive?"이상":"초과",r="이상"===n?"이어야 합니다":"여야 합니다",i=t(e.origin),o=(null==i?void 0:i.unit)??"요소"
return i?`${e.origin??"값"}이 너무 작습니다: ${e.minimum.toString()}${o} ${n}${r}`:`${e.origin??"값"}이 너무 작습니다: ${e.minimum.toString()} ${n}${r}`}case"invalid_format":{const t=e
return"starts_with"===t.format?`잘못된 문자열: "${t.prefix}"(으)로 시작해야 합니다`:"ends_with"===t.format?`잘못된 문자열: "${t.suffix}"(으)로 끝나야 합니다`:"includes"===t.format?`잘못된 문자열: "${t.includes}"을(를) 포함해야 합니다`:"regex"===t.format?`잘못된 문자열: 정규식 ${t.pattern} 패턴과 일치해야 합니다`:`잘못된 ${n[t.format]??e.format}`}case"not_multiple_of":return`잘못된 숫자: ${e.divisor}의 배수여야 합니다`
case"unrecognized_keys":return`인식할 수 없는 키: ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`잘못된 키: ${e.origin}`
case"invalid_union":default:return"잘못된 입력"
case"invalid_element":return`잘못된 값: ${e.origin}`}}}
e.exports=t.default})(ot,ot.exports)
var at=ot.exports,ut={};(function(e){var t=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),n=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var r={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&t(r,e,i)
return n(r,e),r}
Object.defineProperty(e,"__esModule",{value:!0}),e.parsedType=void 0,e.default=function(){return{localeError:s()}}
const i=r(G)
e.parsedType=e=>o(typeof e,e)
const o=(e,t=void 0)=>{switch(e){case"number":return Number.isNaN(t)?"NaN":"skaičius"
case"bigint":return"sveikasis skaičius"
case"string":return"eilutė"
case"boolean":return"loginė reikšmė"
case"undefined":case"void":return"neapibrėžta reikšmė"
case"function":return"funkcija"
case"symbol":return"simbolis"
case"object":return void 0===t?"nežinomas objektas":null===t?"nulinė reikšmė":Array.isArray(t)?"masyvas":Object.getPrototypeOf(t)!==Object.prototype&&t.constructor?t.constructor.name:"objektas"
case"null":return"nulinė reikšmė"}return e},a=e=>e.charAt(0).toUpperCase()+e.slice(1)
function u(e){const t=Math.abs(e),n=t%10,r=t%100
return r>=11&&r<=19||0===n?"many":1===n?"one":"few"}const s=()=>{const t={string:{unit:{one:"simbolis",few:"simboliai",many:"simbolių"},verb:{smaller:{inclusive:"turi būti ne ilgesnė kaip",notInclusive:"turi būti trumpesnė kaip"},bigger:{inclusive:"turi būti ne trumpesnė kaip",notInclusive:"turi būti ilgesnė kaip"}}},file:{unit:{one:"baitas",few:"baitai",many:"baitų"},verb:{smaller:{inclusive:"turi būti ne didesnis kaip",notInclusive:"turi būti mažesnis kaip"},bigger:{inclusive:"turi būti ne mažesnis kaip",notInclusive:"turi būti didesnis kaip"}}},array:{unit:{one:"elementą",few:"elementus",many:"elementų"},verb:{smaller:{inclusive:"turi turėti ne daugiau kaip",notInclusive:"turi turėti mažiau kaip"},bigger:{inclusive:"turi turėti ne mažiau kaip",notInclusive:"turi turėti daugiau kaip"}}},set:{unit:{one:"elementą",few:"elementus",many:"elementų"},verb:{smaller:{inclusive:"turi turėti ne daugiau kaip",notInclusive:"turi turėti mažiau kaip"},bigger:{inclusive:"turi turėti ne mažiau kaip",notInclusive:"turi turėti daugiau kaip"}}}}
function n(e,n,r,i){const o=t[e]??null
return null===o?o:{unit:o.unit[n],verb:o.verb[i][r?"inclusive":"notInclusive"]}}const r={regex:"įvestis",email:"el. pašto adresas",url:"URL",emoji:"jaustukas",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO data ir laikas",date:"ISO data",time:"ISO laikas",duration:"ISO trukmė",ipv4:"IPv4 adresas",ipv6:"IPv6 adresas",cidrv4:"IPv4 tinklo prefiksas (CIDR)",cidrv6:"IPv6 tinklo prefiksas (CIDR)",base64:"base64 užkoduota eilutė",base64url:"base64url užkoduota eilutė",json_string:"JSON eilutė",e164:"E.164 numeris",jwt:"JWT",template_literal:"įvestis"}
return t=>{switch(t.code){case"invalid_type":return`Gautas tipas ${(0,e.parsedType)(t.input)}, o tikėtasi - ${o(t.expected)}`
case"invalid_value":return 1===t.values.length?`Privalo būti ${i.stringifyPrimitive(t.values[0])}`:`Privalo būti vienas iš ${i.joinValues(t.values,"|")} pasirinkimų`
case"too_big":{const e=o(t.origin),r=n(t.origin,u(Number(t.maximum)),t.inclusive??!1,"smaller")
if(null!=r&&r.verb)return`${a(e??t.origin??"reikšmė")} ${r.verb} ${t.maximum.toString()} ${r.unit??"elementų"}`
const i=t.inclusive?"ne didesnis kaip":"mažesnis kaip"
return`${a(e??t.origin??"reikšmė")} turi būti ${i} ${t.maximum.toString()} ${null==r?void 0:r.unit}`}case"too_small":{const e=o(t.origin),r=n(t.origin,u(Number(t.minimum)),t.inclusive??!1,"bigger")
if(null!=r&&r.verb)return`${a(e??t.origin??"reikšmė")} ${r.verb} ${t.minimum.toString()} ${r.unit??"elementų"}`
const i=t.inclusive?"ne mažesnis kaip":"didesnis kaip"
return`${a(e??t.origin??"reikšmė")} turi būti ${i} ${t.minimum.toString()} ${null==r?void 0:r.unit}`}case"invalid_format":{const e=t
return"starts_with"===e.format?`Eilutė privalo prasidėti "${e.prefix}"`:"ends_with"===e.format?`Eilutė privalo pasibaigti "${e.suffix}"`:"includes"===e.format?`Eilutė privalo įtraukti "${e.includes}"`:"regex"===e.format?`Eilutė privalo atitikti ${e.pattern}`:`Neteisingas ${r[e.format]??t.format}`}case"not_multiple_of":return`Skaičius privalo būti ${t.divisor} kartotinis.`
case"unrecognized_keys":return`Neatpažint${t.keys.length>1?"i":"as"} rakt${t.keys.length>1?"ai":"as"}: ${i.joinValues(t.keys,", ")}`
case"invalid_key":return"Rastas klaidingas raktas"
case"invalid_union":default:return"Klaidinga įvestis"
case"invalid_element":{const e=o(t.origin)
return`${a(e??t.origin??"reikšmė")} turi klaidingą įvestį`}}}}})(ut)
var st={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"знаци",verb:"да имаат"},file:{unit:"бајти",verb:"да имаат"},array:{unit:"ставки",verb:"да имаат"},set:{unit:"ставки",verb:"да имаат"}}
function t(t){return e[t]??null}const n={regex:"внес",email:"адреса на е-пошта",url:"URL",emoji:"емоџи",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO датум и време",date:"ISO датум",time:"ISO време",duration:"ISO времетраење",ipv4:"IPv4 адреса",ipv6:"IPv6 адреса",cidrv4:"IPv4 опсег",cidrv6:"IPv6 опсег",base64:"base64-енкодирана низа",base64url:"base64url-енкодирана низа",json_string:"JSON низа",e164:"E.164 број",jwt:"JWT",template_literal:"внес"}
return e=>{switch(e.code){case"invalid_type":return`Грешен внес: се очекува ${e.expected}, примено ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"број"
case"object":if(Array.isArray(e))return"низа"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}`
case"invalid_value":return 1===e.values.length?`Invalid input: expected ${o.stringifyPrimitive(e.values[0])}`:`Грешана опција: се очекува една ${o.joinValues(e.values,"|")}`
case"too_big":{const n=e.inclusive?"<=":"<",r=t(e.origin)
return r?`Премногу голем: се очекува ${e.origin??"вредноста"} да има ${n}${e.maximum.toString()} ${r.unit??"елементи"}`:`Премногу голем: се очекува ${e.origin??"вредноста"} да биде ${n}${e.maximum.toString()}`}case"too_small":{const n=e.inclusive?">=":">",r=t(e.origin)
return r?`Премногу мал: се очекува ${e.origin} да има ${n}${e.minimum.toString()} ${r.unit}`:`Премногу мал: се очекува ${e.origin} да биде ${n}${e.minimum.toString()}`}case"invalid_format":{const t=e
return"starts_with"===t.format?`Неважечка низа: мора да започнува со "${t.prefix}"`:"ends_with"===t.format?`Неважечка низа: мора да завршува со "${t.suffix}"`:"includes"===t.format?`Неважечка низа: мора да вклучува "${t.includes}"`:"regex"===t.format?`Неважечка низа: мора да одгоара на патернот ${t.pattern}`:`Invalid ${n[t.format]??e.format}`}case"not_multiple_of":return`Грешен број: мора да биде делив со ${e.divisor}`
case"unrecognized_keys":return`${e.keys.length>1?"Непрепознаени клучеви":"Непрепознаен клуч"}: ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`Грешен клуч во ${e.origin}`
case"invalid_union":default:return"Грешен внес"
case"invalid_element":return`Грешна вредност во ${e.origin}`}}}
e.exports=t.default})(st,st.exports)
var ct=st.exports,lt={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"aksara",verb:"mempunyai"},file:{unit:"bait",verb:"mempunyai"},array:{unit:"elemen",verb:"mempunyai"},set:{unit:"elemen",verb:"mempunyai"}}
function t(t){return e[t]??null}const n={regex:"input",email:"alamat e-mel",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"tarikh masa ISO",date:"tarikh ISO",time:"masa ISO",duration:"tempoh ISO",ipv4:"alamat IPv4",ipv6:"alamat IPv6",cidrv4:"julat IPv4",cidrv6:"julat IPv6",base64:"string dikodkan base64",base64url:"string dikodkan base64url",json_string:"string JSON",e164:"nombor E.164",jwt:"JWT",template_literal:"input"}
return e=>{switch(e.code){case"invalid_type":return`Input tidak sah: dijangka ${e.expected}, diterima ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"nombor"
case"object":if(Array.isArray(e))return"array"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}`
case"invalid_value":return 1===e.values.length?`Input tidak sah: dijangka ${o.stringifyPrimitive(e.values[0])}`:`Pilihan tidak sah: dijangka salah satu daripada ${o.joinValues(e.values,"|")}`
case"too_big":{const n=e.inclusive?"<=":"<",r=t(e.origin)
return r?`Terlalu besar: dijangka ${e.origin??"nilai"} ${r.verb} ${n}${e.maximum.toString()} ${r.unit??"elemen"}`:`Terlalu besar: dijangka ${e.origin??"nilai"} adalah ${n}${e.maximum.toString()}`}case"too_small":{const n=e.inclusive?">=":">",r=t(e.origin)
return r?`Terlalu kecil: dijangka ${e.origin} ${r.verb} ${n}${e.minimum.toString()} ${r.unit}`:`Terlalu kecil: dijangka ${e.origin} adalah ${n}${e.minimum.toString()}`}case"invalid_format":{const t=e
return"starts_with"===t.format?`String tidak sah: mesti bermula dengan "${t.prefix}"`:"ends_with"===t.format?`String tidak sah: mesti berakhir dengan "${t.suffix}"`:"includes"===t.format?`String tidak sah: mesti mengandungi "${t.includes}"`:"regex"===t.format?`String tidak sah: mesti sepadan dengan corak ${t.pattern}`:`${n[t.format]??e.format} tidak sah`}case"not_multiple_of":return`Nombor tidak sah: perlu gandaan ${e.divisor}`
case"unrecognized_keys":return`Kunci tidak dikenali: ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`Kunci tidak sah dalam ${e.origin}`
case"invalid_union":default:return"Input tidak sah"
case"invalid_element":return`Nilai tidak sah dalam ${e.origin}`}}}
e.exports=t.default})(lt,lt.exports)
var dt=lt.exports,mt={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"tekens"},file:{unit:"bytes"},array:{unit:"elementen"},set:{unit:"elementen"}}
function t(t){return e[t]??null}const n={regex:"invoer",email:"emailadres",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datum en tijd",date:"ISO datum",time:"ISO tijd",duration:"ISO duur",ipv4:"IPv4-adres",ipv6:"IPv6-adres",cidrv4:"IPv4-bereik",cidrv6:"IPv6-bereik",base64:"base64-gecodeerde tekst",base64url:"base64 URL-gecodeerde tekst",json_string:"JSON string",e164:"E.164-nummer",jwt:"JWT",template_literal:"invoer"}
return e=>{switch(e.code){case"invalid_type":return`Ongeldige invoer: verwacht ${e.expected}, ontving ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"getal"
case"object":if(Array.isArray(e))return"array"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}`
case"invalid_value":return 1===e.values.length?`Ongeldige invoer: verwacht ${o.stringifyPrimitive(e.values[0])}`:`Ongeldige optie: verwacht één van ${o.joinValues(e.values,"|")}`
case"too_big":{const n=e.inclusive?"<=":"<",r=t(e.origin)
return r?`Te lang: verwacht dat ${e.origin??"waarde"} ${n}${e.maximum.toString()} ${r.unit??"elementen"} bevat`:`Te lang: verwacht dat ${e.origin??"waarde"} ${n}${e.maximum.toString()} is`}case"too_small":{const n=e.inclusive?">=":">",r=t(e.origin)
return r?`Te kort: verwacht dat ${e.origin} ${n}${e.minimum.toString()} ${r.unit} bevat`:`Te kort: verwacht dat ${e.origin} ${n}${e.minimum.toString()} is`}case"invalid_format":{const t=e
return"starts_with"===t.format?`Ongeldige tekst: moet met "${t.prefix}" beginnen`:"ends_with"===t.format?`Ongeldige tekst: moet op "${t.suffix}" eindigen`:"includes"===t.format?`Ongeldige tekst: moet "${t.includes}" bevatten`:"regex"===t.format?`Ongeldige tekst: moet overeenkomen met patroon ${t.pattern}`:`Ongeldig: ${n[t.format]??e.format}`}case"not_multiple_of":return`Ongeldig getal: moet een veelvoud van ${e.divisor} zijn`
case"unrecognized_keys":return`Onbekende key${e.keys.length>1?"s":""}: ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`Ongeldige key in ${e.origin}`
case"invalid_union":default:return"Ongeldige invoer"
case"invalid_element":return`Ongeldige waarde in ${e.origin}`}}}
e.exports=t.default})(mt,mt.exports)
var ft=mt.exports,pt={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"tegn",verb:"å ha"},file:{unit:"bytes",verb:"å ha"},array:{unit:"elementer",verb:"å inneholde"},set:{unit:"elementer",verb:"å inneholde"}}
function t(t){return e[t]??null}const n={regex:"input",email:"e-postadresse",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO dato- og klokkeslett",date:"ISO-dato",time:"ISO-klokkeslett",duration:"ISO-varighet",ipv4:"IPv4-område",ipv6:"IPv6-område",cidrv4:"IPv4-spekter",cidrv6:"IPv6-spekter",base64:"base64-enkodet streng",base64url:"base64url-enkodet streng",json_string:"JSON-streng",e164:"E.164-nummer",jwt:"JWT",template_literal:"input"}
return e=>{switch(e.code){case"invalid_type":return`Ugyldig input: forventet ${e.expected}, fikk ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"tall"
case"object":if(Array.isArray(e))return"liste"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}`
case"invalid_value":return 1===e.values.length?`Ugyldig verdi: forventet ${o.stringifyPrimitive(e.values[0])}`:`Ugyldig valg: forventet en av ${o.joinValues(e.values,"|")}`
case"too_big":{const n=e.inclusive?"<=":"<",r=t(e.origin)
return r?`For stor(t): forventet ${e.origin??"value"} til å ha ${n}${e.maximum.toString()} ${r.unit??"elementer"}`:`For stor(t): forventet ${e.origin??"value"} til å ha ${n}${e.maximum.toString()}`}case"too_small":{const n=e.inclusive?">=":">",r=t(e.origin)
return r?`For lite(n): forventet ${e.origin} til å ha ${n}${e.minimum.toString()} ${r.unit}`:`For lite(n): forventet ${e.origin} til å ha ${n}${e.minimum.toString()}`}case"invalid_format":{const t=e
return"starts_with"===t.format?`Ugyldig streng: må starte med "${t.prefix}"`:"ends_with"===t.format?`Ugyldig streng: må ende med "${t.suffix}"`:"includes"===t.format?`Ugyldig streng: må inneholde "${t.includes}"`:"regex"===t.format?`Ugyldig streng: må matche mønsteret ${t.pattern}`:`Ugyldig ${n[t.format]??e.format}`}case"not_multiple_of":return`Ugyldig tall: må være et multiplum av ${e.divisor}`
case"unrecognized_keys":return`${e.keys.length>1?"Ukjente nøkler":"Ukjent nøkkel"}: ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`Ugyldig nøkkel i ${e.origin}`
case"invalid_union":default:return"Ugyldig input"
case"invalid_element":return`Ugyldig verdi i ${e.origin}`}}}
e.exports=t.default})(pt,pt.exports)
var vt=pt.exports,gt={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"harf",verb:"olmalıdır"},file:{unit:"bayt",verb:"olmalıdır"},array:{unit:"unsur",verb:"olmalıdır"},set:{unit:"unsur",verb:"olmalıdır"}}
function t(t){return e[t]??null}const n={regex:"giren",email:"epostagâh",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO hengâmı",date:"ISO tarihi",time:"ISO zamanı",duration:"ISO müddeti",ipv4:"IPv4 nişânı",ipv6:"IPv6 nişânı",cidrv4:"IPv4 menzili",cidrv6:"IPv6 menzili",base64:"base64-şifreli metin",base64url:"base64url-şifreli metin",json_string:"JSON metin",e164:"E.164 sayısı",jwt:"JWT",template_literal:"giren"}
return e=>{switch(e.code){case"invalid_type":return`Fâsit giren: umulan ${e.expected}, alınan ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"numara"
case"object":if(Array.isArray(e))return"saf"
if(null===e)return"gayb"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}`
case"invalid_value":return 1===e.values.length?`Fâsit giren: umulan ${o.stringifyPrimitive(e.values[0])}`:`Fâsit tercih: mûteberler ${o.joinValues(e.values,"|")}`
case"too_big":{const n=e.inclusive?"<=":"<",r=t(e.origin)
return r?`Fazla büyük: ${e.origin??"value"}, ${n}${e.maximum.toString()} ${r.unit??"elements"} sahip olmalıydı.`:`Fazla büyük: ${e.origin??"value"}, ${n}${e.maximum.toString()} olmalıydı.`}case"too_small":{const n=e.inclusive?">=":">",r=t(e.origin)
return r?`Fazla küçük: ${e.origin}, ${n}${e.minimum.toString()} ${r.unit} sahip olmalıydı.`:`Fazla küçük: ${e.origin}, ${n}${e.minimum.toString()} olmalıydı.`}case"invalid_format":{const t=e
return"starts_with"===t.format?`Fâsit metin: "${t.prefix}" ile başlamalı.`:"ends_with"===t.format?`Fâsit metin: "${t.suffix}" ile bitmeli.`:"includes"===t.format?`Fâsit metin: "${t.includes}" ihtivâ etmeli.`:"regex"===t.format?`Fâsit metin: ${t.pattern} nakşına uymalı.`:`Fâsit ${n[t.format]??e.format}`}case"not_multiple_of":return`Fâsit sayı: ${e.divisor} katı olmalıydı.`
case"unrecognized_keys":return`Tanınmayan anahtar ${e.keys.length>1?"s":""}: ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`${e.origin} için tanınmayan anahtar var.`
case"invalid_union":return"Giren tanınamadı."
case"invalid_element":return`${e.origin} için tanınmayan kıymet var.`
default:return"Kıymet tanınamadı."}}}
e.exports=t.default})(gt,gt.exports)
var yt=gt.exports,bt={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"توکي",verb:"ولري"},file:{unit:"بایټس",verb:"ولري"},array:{unit:"توکي",verb:"ولري"},set:{unit:"توکي",verb:"ولري"}}
function t(t){return e[t]??null}const n={regex:"ورودي",email:"بریښنالیک",url:"یو آر ال",emoji:"ایموجي",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"نیټه او وخت",date:"نېټه",time:"وخت",duration:"موده",ipv4:"د IPv4 پته",ipv6:"د IPv6 پته",cidrv4:"د IPv4 ساحه",cidrv6:"د IPv6 ساحه",base64:"base64-encoded متن",base64url:"base64url-encoded متن",json_string:"JSON متن",e164:"د E.164 شمېره",jwt:"JWT",template_literal:"ورودي"}
return e=>{switch(e.code){case"invalid_type":return`ناسم ورودي: باید ${e.expected} وای, مګر ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"عدد"
case"object":if(Array.isArray(e))return"ارې"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)} ترلاسه شو`
case"invalid_value":return 1===e.values.length?`ناسم ورودي: باید ${o.stringifyPrimitive(e.values[0])} وای`:`ناسم انتخاب: باید یو له ${o.joinValues(e.values,"|")} څخه وای`
case"too_big":{const n=e.inclusive?"<=":"<",r=t(e.origin)
return r?`ډیر لوی: ${e.origin??"ارزښت"} باید ${n}${e.maximum.toString()} ${r.unit??"عنصرونه"} ولري`:`ډیر لوی: ${e.origin??"ارزښت"} باید ${n}${e.maximum.toString()} وي`}case"too_small":{const n=e.inclusive?">=":">",r=t(e.origin)
return r?`ډیر کوچنی: ${e.origin} باید ${n}${e.minimum.toString()} ${r.unit} ولري`:`ډیر کوچنی: ${e.origin} باید ${n}${e.minimum.toString()} وي`}case"invalid_format":{const t=e
return"starts_with"===t.format?`ناسم متن: باید د "${t.prefix}" سره پیل شي`:"ends_with"===t.format?`ناسم متن: باید د "${t.suffix}" سره پای ته ورسيږي`:"includes"===t.format?`ناسم متن: باید "${t.includes}" ولري`:"regex"===t.format?`ناسم متن: باید د ${t.pattern} سره مطابقت ولري`:`${n[t.format]??e.format} ناسم دی`}case"not_multiple_of":return`ناسم عدد: باید د ${e.divisor} مضرب وي`
case"unrecognized_keys":return`ناسم ${e.keys.length>1?"کلیډونه":"کلیډ"}: ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`ناسم کلیډ په ${e.origin} کې`
case"invalid_union":default:return"ناسمه ورودي"
case"invalid_element":return`ناسم عنصر په ${e.origin} کې`}}}
e.exports=t.default})(bt,bt.exports)
var ht=bt.exports,_t={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"znaków",verb:"mieć"},file:{unit:"bajtów",verb:"mieć"},array:{unit:"elementów",verb:"mieć"},set:{unit:"elementów",verb:"mieć"}}
function t(t){return e[t]??null}const n={regex:"wyrażenie",email:"adres email",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"data i godzina w formacie ISO",date:"data w formacie ISO",time:"godzina w formacie ISO",duration:"czas trwania ISO",ipv4:"adres IPv4",ipv6:"adres IPv6",cidrv4:"zakres IPv4",cidrv6:"zakres IPv6",base64:"ciąg znaków zakodowany w formacie base64",base64url:"ciąg znaków zakodowany w formacie base64url",json_string:"ciąg znaków w formacie JSON",e164:"liczba E.164",jwt:"JWT",template_literal:"wejście"}
return e=>{switch(e.code){case"invalid_type":return`Nieprawidłowe dane wejściowe: oczekiwano ${e.expected}, otrzymano ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"liczba"
case"object":if(Array.isArray(e))return"tablica"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}`
case"invalid_value":return 1===e.values.length?`Nieprawidłowe dane wejściowe: oczekiwano ${o.stringifyPrimitive(e.values[0])}`:`Nieprawidłowa opcja: oczekiwano jednej z wartości ${o.joinValues(e.values,"|")}`
case"too_big":{const n=e.inclusive?"<=":"<",r=t(e.origin)
return r?`Za duża wartość: oczekiwano, że ${e.origin??"wartość"} będzie mieć ${n}${e.maximum.toString()} ${r.unit??"elementów"}`:`Zbyt duż(y/a/e): oczekiwano, że ${e.origin??"wartość"} będzie wynosić ${n}${e.maximum.toString()}`}case"too_small":{const n=e.inclusive?">=":">",r=t(e.origin)
return r?`Za mała wartość: oczekiwano, że ${e.origin??"wartość"} będzie mieć ${n}${e.minimum.toString()} ${r.unit??"elementów"}`:`Zbyt mał(y/a/e): oczekiwano, że ${e.origin??"wartość"} będzie wynosić ${n}${e.minimum.toString()}`}case"invalid_format":{const t=e
return"starts_with"===t.format?`Nieprawidłowy ciąg znaków: musi zaczynać się od "${t.prefix}"`:"ends_with"===t.format?`Nieprawidłowy ciąg znaków: musi kończyć się na "${t.suffix}"`:"includes"===t.format?`Nieprawidłowy ciąg znaków: musi zawierać "${t.includes}"`:"regex"===t.format?`Nieprawidłowy ciąg znaków: musi odpowiadać wzorcowi ${t.pattern}`:`Nieprawidłow(y/a/e) ${n[t.format]??e.format}`}case"not_multiple_of":return`Nieprawidłowa liczba: musi być wielokrotnością ${e.divisor}`
case"unrecognized_keys":return`Nierozpoznane klucze${e.keys.length>1?"s":""}: ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`Nieprawidłowy klucz w ${e.origin}`
case"invalid_union":default:return"Nieprawidłowe dane wejściowe"
case"invalid_element":return`Nieprawidłowa wartość w ${e.origin}`}}}
e.exports=t.default})(_t,_t.exports)
var $t=_t.exports,Ot={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"caracteres",verb:"ter"},file:{unit:"bytes",verb:"ter"},array:{unit:"itens",verb:"ter"},set:{unit:"itens",verb:"ter"}}
function t(t){return e[t]??null}const n={regex:"padrão",email:"endereço de e-mail",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"data e hora ISO",date:"data ISO",time:"hora ISO",duration:"duração ISO",ipv4:"endereço IPv4",ipv6:"endereço IPv6",cidrv4:"faixa de IPv4",cidrv6:"faixa de IPv6",base64:"texto codificado em base64",base64url:"URL codificada em base64",json_string:"texto JSON",e164:"número E.164",jwt:"JWT",template_literal:"entrada"}
return e=>{switch(e.code){case"invalid_type":return`Tipo inválido: esperado ${e.expected}, recebido ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"número"
case"object":if(Array.isArray(e))return"array"
if(null===e)return"nulo"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}`
case"invalid_value":return 1===e.values.length?`Entrada inválida: esperado ${o.stringifyPrimitive(e.values[0])}`:`Opção inválida: esperada uma das ${o.joinValues(e.values,"|")}`
case"too_big":{const n=e.inclusive?"<=":"<",r=t(e.origin)
return r?`Muito grande: esperado que ${e.origin??"valor"} tivesse ${n}${e.maximum.toString()} ${r.unit??"elementos"}`:`Muito grande: esperado que ${e.origin??"valor"} fosse ${n}${e.maximum.toString()}`}case"too_small":{const n=e.inclusive?">=":">",r=t(e.origin)
return r?`Muito pequeno: esperado que ${e.origin} tivesse ${n}${e.minimum.toString()} ${r.unit}`:`Muito pequeno: esperado que ${e.origin} fosse ${n}${e.minimum.toString()}`}case"invalid_format":{const t=e
return"starts_with"===t.format?`Texto inválido: deve começar com "${t.prefix}"`:"ends_with"===t.format?`Texto inválido: deve terminar com "${t.suffix}"`:"includes"===t.format?`Texto inválido: deve incluir "${t.includes}"`:"regex"===t.format?`Texto inválido: deve corresponder ao padrão ${t.pattern}`:`${n[t.format]??e.format} inválido`}case"not_multiple_of":return`Número inválido: deve ser múltiplo de ${e.divisor}`
case"unrecognized_keys":return`Chave${e.keys.length>1?"s":""} desconhecida${e.keys.length>1?"s":""}: ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`Chave inválida em ${e.origin}`
case"invalid_union":return"Entrada inválida"
case"invalid_element":return`Valor inválido em ${e.origin}`
default:return"Campo inválido"}}}
e.exports=t.default})(Ot,Ot.exports)
var St=Ot.exports,Pt={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:u()}}
const o=i(G)
function a(e,t,n,r){const i=Math.abs(e),o=i%10,a=i%100
return a>=11&&a<=19?r:1===o?t:o>=2&&o<=4?n:r}const u=()=>{const e={string:{unit:{one:"символ",few:"символа",many:"символов"},verb:"иметь"},file:{unit:{one:"байт",few:"байта",many:"байт"},verb:"иметь"},array:{unit:{one:"элемент",few:"элемента",many:"элементов"},verb:"иметь"},set:{unit:{one:"элемент",few:"элемента",many:"элементов"},verb:"иметь"}}
function t(t){return e[t]??null}const n={regex:"ввод",email:"email адрес",url:"URL",emoji:"эмодзи",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO дата и время",date:"ISO дата",time:"ISO время",duration:"ISO длительность",ipv4:"IPv4 адрес",ipv6:"IPv6 адрес",cidrv4:"IPv4 диапазон",cidrv6:"IPv6 диапазон",base64:"строка в формате base64",base64url:"строка в формате base64url",json_string:"JSON строка",e164:"номер E.164",jwt:"JWT",template_literal:"ввод"}
return e=>{switch(e.code){case"invalid_type":return`Неверный ввод: ожидалось ${e.expected}, получено ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"число"
case"object":if(Array.isArray(e))return"массив"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}`
case"invalid_value":return 1===e.values.length?`Неверный ввод: ожидалось ${o.stringifyPrimitive(e.values[0])}`:`Неверный вариант: ожидалось одно из ${o.joinValues(e.values,"|")}`
case"too_big":{const n=e.inclusive?"<=":"<",r=t(e.origin)
if(r){const t=a(Number(e.maximum),r.unit.one,r.unit.few,r.unit.many)
return`Слишком большое значение: ожидалось, что ${e.origin??"значение"} будет иметь ${n}${e.maximum.toString()} ${t}`}return`Слишком большое значение: ожидалось, что ${e.origin??"значение"} будет ${n}${e.maximum.toString()}`}case"too_small":{const n=e.inclusive?">=":">",r=t(e.origin)
if(r){const t=a(Number(e.minimum),r.unit.one,r.unit.few,r.unit.many)
return`Слишком маленькое значение: ожидалось, что ${e.origin} будет иметь ${n}${e.minimum.toString()} ${t}`}return`Слишком маленькое значение: ожидалось, что ${e.origin} будет ${n}${e.minimum.toString()}`}case"invalid_format":{const t=e
return"starts_with"===t.format?`Неверная строка: должна начинаться с "${t.prefix}"`:"ends_with"===t.format?`Неверная строка: должна заканчиваться на "${t.suffix}"`:"includes"===t.format?`Неверная строка: должна содержать "${t.includes}"`:"regex"===t.format?`Неверная строка: должна соответствовать шаблону ${t.pattern}`:`Неверный ${n[t.format]??e.format}`}case"not_multiple_of":return`Неверное число: должно быть кратным ${e.divisor}`
case"unrecognized_keys":return`Нераспознанн${e.keys.length>1?"ые":"ый"} ключ${e.keys.length>1?"и":""}: ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`Неверный ключ в ${e.origin}`
case"invalid_union":default:return"Неверные входные данные"
case"invalid_element":return`Неверное значение в ${e.origin}`}}}
e.exports=t.default})(Pt,Pt.exports)
var It=Pt.exports,jt={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"znakov",verb:"imeti"},file:{unit:"bajtov",verb:"imeti"},array:{unit:"elementov",verb:"imeti"},set:{unit:"elementov",verb:"imeti"}}
function t(t){return e[t]??null}const n={regex:"vnos",email:"e-poštni naslov",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datum in čas",date:"ISO datum",time:"ISO čas",duration:"ISO trajanje",ipv4:"IPv4 naslov",ipv6:"IPv6 naslov",cidrv4:"obseg IPv4",cidrv6:"obseg IPv6",base64:"base64 kodiran niz",base64url:"base64url kodiran niz",json_string:"JSON niz",e164:"E.164 številka",jwt:"JWT",template_literal:"vnos"}
return e=>{switch(e.code){case"invalid_type":return`Neveljaven vnos: pričakovano ${e.expected}, prejeto ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"število"
case"object":if(Array.isArray(e))return"tabela"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}`
case"invalid_value":return 1===e.values.length?`Neveljaven vnos: pričakovano ${o.stringifyPrimitive(e.values[0])}`:`Neveljavna možnost: pričakovano eno izmed ${o.joinValues(e.values,"|")}`
case"too_big":{const n=e.inclusive?"<=":"<",r=t(e.origin)
return r?`Preveliko: pričakovano, da bo ${e.origin??"vrednost"} imelo ${n}${e.maximum.toString()} ${r.unit??"elementov"}`:`Preveliko: pričakovano, da bo ${e.origin??"vrednost"} ${n}${e.maximum.toString()}`}case"too_small":{const n=e.inclusive?">=":">",r=t(e.origin)
return r?`Premajhno: pričakovano, da bo ${e.origin} imelo ${n}${e.minimum.toString()} ${r.unit}`:`Premajhno: pričakovano, da bo ${e.origin} ${n}${e.minimum.toString()}`}case"invalid_format":{const t=e
return"starts_with"===t.format?`Neveljaven niz: mora se začeti z "${t.prefix}"`:"ends_with"===t.format?`Neveljaven niz: mora se končati z "${t.suffix}"`:"includes"===t.format?`Neveljaven niz: mora vsebovati "${t.includes}"`:"regex"===t.format?`Neveljaven niz: mora ustrezati vzorcu ${t.pattern}`:`Neveljaven ${n[t.format]??e.format}`}case"not_multiple_of":return`Neveljavno število: mora biti večkratnik ${e.divisor}`
case"unrecognized_keys":return`Neprepoznan${e.keys.length>1?"i ključi":" ključ"}: ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`Neveljaven ključ v ${e.origin}`
case"invalid_union":default:return"Neveljaven vnos"
case"invalid_element":return`Neveljavna vrednost v ${e.origin}`}}}
e.exports=t.default})(jt,jt.exports)
var wt=jt.exports,kt={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"tecken",verb:"att ha"},file:{unit:"bytes",verb:"att ha"},array:{unit:"objekt",verb:"att innehålla"},set:{unit:"objekt",verb:"att innehålla"}}
function t(t){return e[t]??null}const n={regex:"reguljärt uttryck",email:"e-postadress",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO-datum och tid",date:"ISO-datum",time:"ISO-tid",duration:"ISO-varaktighet",ipv4:"IPv4-intervall",ipv6:"IPv6-intervall",cidrv4:"IPv4-spektrum",cidrv6:"IPv6-spektrum",base64:"base64-kodad sträng",base64url:"base64url-kodad sträng",json_string:"JSON-sträng",e164:"E.164-nummer",jwt:"JWT",template_literal:"mall-literal"}
return e=>{switch(e.code){case"invalid_type":return`Ogiltig inmatning: förväntat ${e.expected}, fick ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"antal"
case"object":if(Array.isArray(e))return"lista"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}`
case"invalid_value":return 1===e.values.length?`Ogiltig inmatning: förväntat ${o.stringifyPrimitive(e.values[0])}`:`Ogiltigt val: förväntade en av ${o.joinValues(e.values,"|")}`
case"too_big":{const n=e.inclusive?"<=":"<",r=t(e.origin)
return r?`För stor(t): förväntade ${e.origin??"värdet"} att ha ${n}${e.maximum.toString()} ${r.unit??"element"}`:`För stor(t): förväntat ${e.origin??"värdet"} att ha ${n}${e.maximum.toString()}`}case"too_small":{const n=e.inclusive?">=":">",r=t(e.origin)
return r?`För lite(t): förväntade ${e.origin??"värdet"} att ha ${n}${e.minimum.toString()} ${r.unit}`:`För lite(t): förväntade ${e.origin??"värdet"} att ha ${n}${e.minimum.toString()}`}case"invalid_format":{const t=e
return"starts_with"===t.format?`Ogiltig sträng: måste börja med "${t.prefix}"`:"ends_with"===t.format?`Ogiltig sträng: måste sluta med "${t.suffix}"`:"includes"===t.format?`Ogiltig sträng: måste innehålla "${t.includes}"`:"regex"===t.format?`Ogiltig sträng: måste matcha mönstret "${t.pattern}"`:`Ogiltig(t) ${n[t.format]??e.format}`}case"not_multiple_of":return`Ogiltigt tal: måste vara en multipel av ${e.divisor}`
case"unrecognized_keys":return`${e.keys.length>1?"Okända nycklar":"Okänd nyckel"}: ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`Ogiltig nyckel i ${e.origin??"värdet"}`
case"invalid_union":default:return"Ogiltig input"
case"invalid_element":return`Ogiltigt värde i ${e.origin??"värdet"}`}}}
e.exports=t.default})(kt,kt.exports)
var zt=kt.exports,Zt={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"எழுத்துக்கள்",verb:"கொண்டிருக்க வேண்டும்"},file:{unit:"பைட்டுகள்",verb:"கொண்டிருக்க வேண்டும்"},array:{unit:"உறுப்புகள்",verb:"கொண்டிருக்க வேண்டும்"},set:{unit:"உறுப்புகள்",verb:"கொண்டிருக்க வேண்டும்"}}
function t(t){return e[t]??null}const n={regex:"உள்ளீடு",email:"மின்னஞ்சல் முகவரி",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO தேதி நேரம்",date:"ISO தேதி",time:"ISO நேரம்",duration:"ISO கால அளவு",ipv4:"IPv4 முகவரி",ipv6:"IPv6 முகவரி",cidrv4:"IPv4 வரம்பு",cidrv6:"IPv6 வரம்பு",base64:"base64-encoded சரம்",base64url:"base64url-encoded சரம்",json_string:"JSON சரம்",e164:"E.164 எண்",jwt:"JWT",template_literal:"input"}
return e=>{switch(e.code){case"invalid_type":return`தவறான உள்ளீடு: எதிர்பார்க்கப்பட்டது ${e.expected}, பெறப்பட்டது ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"எண் அல்லாதது":"எண்"
case"object":if(Array.isArray(e))return"அணி"
if(null===e)return"வெறுமை"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}`
case"invalid_value":return 1===e.values.length?`தவறான உள்ளீடு: எதிர்பார்க்கப்பட்டது ${o.stringifyPrimitive(e.values[0])}`:`தவறான விருப்பம்: எதிர்பார்க்கப்பட்டது ${o.joinValues(e.values,"|")} இல் ஒன்று`
case"too_big":{const n=e.inclusive?"<=":"<",r=t(e.origin)
return r?`மிக பெரியது: எதிர்பார்க்கப்பட்டது ${e.origin??"மதிப்பு"} ${n}${e.maximum.toString()} ${r.unit??"உறுப்புகள்"} ஆக இருக்க வேண்டும்`:`மிக பெரியது: எதிர்பார்க்கப்பட்டது ${e.origin??"மதிப்பு"} ${n}${e.maximum.toString()} ஆக இருக்க வேண்டும்`}case"too_small":{const n=e.inclusive?">=":">",r=t(e.origin)
return r?`மிகச் சிறியது: எதிர்பார்க்கப்பட்டது ${e.origin} ${n}${e.minimum.toString()} ${r.unit} ஆக இருக்க வேண்டும்`:`மிகச் சிறியது: எதிர்பார்க்கப்பட்டது ${e.origin} ${n}${e.minimum.toString()} ஆக இருக்க வேண்டும்`}case"invalid_format":{const t=e
return"starts_with"===t.format?`தவறான சரம்: "${t.prefix}" இல் தொடங்க வேண்டும்`:"ends_with"===t.format?`தவறான சரம்: "${t.suffix}" இல் முடிவடைய வேண்டும்`:"includes"===t.format?`தவறான சரம்: "${t.includes}" ஐ உள்ளடக்க வேண்டும்`:"regex"===t.format?`தவறான சரம்: ${t.pattern} முறைபாட்டுடன் பொருந்த வேண்டும்`:`தவறான ${n[t.format]??e.format}`}case"not_multiple_of":return`தவறான எண்: ${e.divisor} இன் பலமாக இருக்க வேண்டும்`
case"unrecognized_keys":return`அடையாளம் தெரியாத விசை${e.keys.length>1?"கள்":""}: ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`${e.origin} இல் தவறான விசை`
case"invalid_union":default:return"தவறான உள்ளீடு"
case"invalid_element":return`${e.origin} இல் தவறான மதிப்பு`}}}
e.exports=t.default})(Zt,Zt.exports)
var xt=Zt.exports,Dt={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"ตัวอักษร",verb:"ควรมี"},file:{unit:"ไบต์",verb:"ควรมี"},array:{unit:"รายการ",verb:"ควรมี"},set:{unit:"รายการ",verb:"ควรมี"}}
function t(t){return e[t]??null}const n={regex:"ข้อมูลที่ป้อน",email:"ที่อยู่อีเมล",url:"URL",emoji:"อิโมจิ",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"วันที่เวลาแบบ ISO",date:"วันที่แบบ ISO",time:"เวลาแบบ ISO",duration:"ช่วงเวลาแบบ ISO",ipv4:"ที่อยู่ IPv4",ipv6:"ที่อยู่ IPv6",cidrv4:"ช่วง IP แบบ IPv4",cidrv6:"ช่วง IP แบบ IPv6",base64:"ข้อความแบบ Base64",base64url:"ข้อความแบบ Base64 สำหรับ URL",json_string:"ข้อความแบบ JSON",e164:"เบอร์โทรศัพท์ระหว่างประเทศ (E.164)",jwt:"โทเคน JWT",template_literal:"ข้อมูลที่ป้อน"}
return e=>{switch(e.code){case"invalid_type":return`ประเภทข้อมูลไม่ถูกต้อง: ควรเป็น ${e.expected} แต่ได้รับ ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"ไม่ใช่ตัวเลข (NaN)":"ตัวเลข"
case"object":if(Array.isArray(e))return"อาร์เรย์ (Array)"
if(null===e)return"ไม่มีค่า (null)"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}`
case"invalid_value":return 1===e.values.length?`ค่าไม่ถูกต้อง: ควรเป็น ${o.stringifyPrimitive(e.values[0])}`:`ตัวเลือกไม่ถูกต้อง: ควรเป็นหนึ่งใน ${o.joinValues(e.values,"|")}`
case"too_big":{const n=e.inclusive?"ไม่เกิน":"น้อยกว่า",r=t(e.origin)
return r?`เกินกำหนด: ${e.origin??"ค่า"} ควรมี${n} ${e.maximum.toString()} ${r.unit??"รายการ"}`:`เกินกำหนด: ${e.origin??"ค่า"} ควรมี${n} ${e.maximum.toString()}`}case"too_small":{const n=e.inclusive?"อย่างน้อย":"มากกว่า",r=t(e.origin)
return r?`น้อยกว่ากำหนด: ${e.origin} ควรมี${n} ${e.minimum.toString()} ${r.unit}`:`น้อยกว่ากำหนด: ${e.origin} ควรมี${n} ${e.minimum.toString()}`}case"invalid_format":{const t=e
return"starts_with"===t.format?`รูปแบบไม่ถูกต้อง: ข้อความต้องขึ้นต้นด้วย "${t.prefix}"`:"ends_with"===t.format?`รูปแบบไม่ถูกต้อง: ข้อความต้องลงท้ายด้วย "${t.suffix}"`:"includes"===t.format?`รูปแบบไม่ถูกต้อง: ข้อความต้องมี "${t.includes}" อยู่ในข้อความ`:"regex"===t.format?`รูปแบบไม่ถูกต้อง: ต้องตรงกับรูปแบบที่กำหนด ${t.pattern}`:`รูปแบบไม่ถูกต้อง: ${n[t.format]??e.format}`}case"not_multiple_of":return`ตัวเลขไม่ถูกต้อง: ต้องเป็นจำนวนที่หารด้วย ${e.divisor} ได้ลงตัว`
case"unrecognized_keys":return`พบคีย์ที่ไม่รู้จัก: ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`คีย์ไม่ถูกต้องใน ${e.origin}`
case"invalid_union":return"ข้อมูลไม่ถูกต้อง: ไม่ตรงกับรูปแบบยูเนียนที่กำหนดไว้"
case"invalid_element":return`ข้อมูลไม่ถูกต้องใน ${e.origin}`
default:return"ข้อมูลไม่ถูกต้อง"}}}
e.exports=t.default})(Dt,Dt.exports)
var Tt=Dt.exports,Et={};(function(e){var t=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),n=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var r={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&t(r,e,i)
return n(r,e),r}
Object.defineProperty(e,"__esModule",{value:!0}),e.parsedType=void 0,e.default=function(){return{localeError:o()}}
const i=r(G)
e.parsedType=e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"number"
case"object":if(Array.isArray(e))return"array"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t}
const o=()=>{const t={string:{unit:"karakter",verb:"olmalı"},file:{unit:"bayt",verb:"olmalı"},array:{unit:"öğe",verb:"olmalı"},set:{unit:"öğe",verb:"olmalı"}}
function n(e){return t[e]??null}const r={regex:"girdi",email:"e-posta adresi",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO tarih ve saat",date:"ISO tarih",time:"ISO saat",duration:"ISO süre",ipv4:"IPv4 adresi",ipv6:"IPv6 adresi",cidrv4:"IPv4 aralığı",cidrv6:"IPv6 aralığı",base64:"base64 ile şifrelenmiş metin",base64url:"base64url ile şifrelenmiş metin",json_string:"JSON dizesi",e164:"E.164 sayısı",jwt:"JWT",template_literal:"Şablon dizesi"}
return t=>{switch(t.code){case"invalid_type":return`Geçersiz değer: beklenen ${t.expected}, alınan ${(0,e.parsedType)(t.input)}`
case"invalid_value":return 1===t.values.length?`Geçersiz değer: beklenen ${i.stringifyPrimitive(t.values[0])}`:`Geçersiz seçenek: aşağıdakilerden biri olmalı: ${i.joinValues(t.values,"|")}`
case"too_big":{const e=t.inclusive?"<=":"<",r=n(t.origin)
return r?`Çok büyük: beklenen ${t.origin??"değer"} ${e}${t.maximum.toString()} ${r.unit??"öğe"}`:`Çok büyük: beklenen ${t.origin??"değer"} ${e}${t.maximum.toString()}`}case"too_small":{const e=t.inclusive?">=":">",r=n(t.origin)
return r?`Çok küçük: beklenen ${t.origin} ${e}${t.minimum.toString()} ${r.unit}`:`Çok küçük: beklenen ${t.origin} ${e}${t.minimum.toString()}`}case"invalid_format":{const e=t
return"starts_with"===e.format?`Geçersiz metin: "${e.prefix}" ile başlamalı`:"ends_with"===e.format?`Geçersiz metin: "${e.suffix}" ile bitmeli`:"includes"===e.format?`Geçersiz metin: "${e.includes}" içermeli`:"regex"===e.format?`Geçersiz metin: ${e.pattern} desenine uymalı`:`Geçersiz ${r[e.format]??t.format}`}case"not_multiple_of":return`Geçersiz sayı: ${t.divisor} ile tam bölünebilmeli`
case"unrecognized_keys":return`Tanınmayan anahtar${t.keys.length>1?"lar":""}: ${i.joinValues(t.keys,", ")}`
case"invalid_key":return`${t.origin} içinde geçersiz anahtar`
case"invalid_union":default:return"Geçersiz değer"
case"invalid_element":return`${t.origin} içinde geçersiz değer`}}}})(Et)
var Ut={exports:{}},Nt={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"символів",verb:"матиме"},file:{unit:"байтів",verb:"матиме"},array:{unit:"елементів",verb:"матиме"},set:{unit:"елементів",verb:"матиме"}}
function t(t){return e[t]??null}const n={regex:"вхідні дані",email:"адреса електронної пошти",url:"URL",emoji:"емодзі",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"дата та час ISO",date:"дата ISO",time:"час ISO",duration:"тривалість ISO",ipv4:"адреса IPv4",ipv6:"адреса IPv6",cidrv4:"діапазон IPv4",cidrv6:"діапазон IPv6",base64:"рядок у кодуванні base64",base64url:"рядок у кодуванні base64url",json_string:"рядок JSON",e164:"номер E.164",jwt:"JWT",template_literal:"вхідні дані"}
return e=>{switch(e.code){case"invalid_type":return`Неправильні вхідні дані: очікується ${e.expected}, отримано ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"число"
case"object":if(Array.isArray(e))return"масив"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}`
case"invalid_value":return 1===e.values.length?`Неправильні вхідні дані: очікується ${o.stringifyPrimitive(e.values[0])}`:`Неправильна опція: очікується одне з ${o.joinValues(e.values,"|")}`
case"too_big":{const n=e.inclusive?"<=":"<",r=t(e.origin)
return r?`Занадто велике: очікується, що ${e.origin??"значення"} ${r.verb} ${n}${e.maximum.toString()} ${r.unit??"елементів"}`:`Занадто велике: очікується, що ${e.origin??"значення"} буде ${n}${e.maximum.toString()}`}case"too_small":{const n=e.inclusive?">=":">",r=t(e.origin)
return r?`Занадто мале: очікується, що ${e.origin} ${r.verb} ${n}${e.minimum.toString()} ${r.unit}`:`Занадто мале: очікується, що ${e.origin} буде ${n}${e.minimum.toString()}`}case"invalid_format":{const t=e
return"starts_with"===t.format?`Неправильний рядок: повинен починатися з "${t.prefix}"`:"ends_with"===t.format?`Неправильний рядок: повинен закінчуватися на "${t.suffix}"`:"includes"===t.format?`Неправильний рядок: повинен містити "${t.includes}"`:"regex"===t.format?`Неправильний рядок: повинен відповідати шаблону ${t.pattern}`:`Неправильний ${n[t.format]??e.format}`}case"not_multiple_of":return`Неправильне число: повинно бути кратним ${e.divisor}`
case"unrecognized_keys":return`Нерозпізнаний ключ${e.keys.length>1?"і":""}: ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`Неправильний ключ у ${e.origin}`
case"invalid_union":default:return"Неправильні вхідні дані"
case"invalid_element":return`Неправильне значення у ${e.origin}`}}}
e.exports=t.default})(Nt,Nt.exports)
var At=Nt.exports;(function(e,t){var n=S&&S.__importDefault||function(e){return e&&e.__esModule?e:{default:e}}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return(0,r.default)()}
const r=n(At)
e.exports=t.default})(Ut,Ut.exports)
var Ct=Ut.exports,Mt={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"حروف",verb:"ہونا"},file:{unit:"بائٹس",verb:"ہونا"},array:{unit:"آئٹمز",verb:"ہونا"},set:{unit:"آئٹمز",verb:"ہونا"}}
function t(t){return e[t]??null}const n={regex:"ان پٹ",email:"ای میل ایڈریس",url:"یو آر ایل",emoji:"ایموجی",uuid:"یو یو آئی ڈی",uuidv4:"یو یو آئی ڈی وی 4",uuidv6:"یو یو آئی ڈی وی 6",nanoid:"نینو آئی ڈی",guid:"جی یو آئی ڈی",cuid:"سی یو آئی ڈی",cuid2:"سی یو آئی ڈی 2",ulid:"یو ایل آئی ڈی",xid:"ایکس آئی ڈی",ksuid:"کے ایس یو آئی ڈی",datetime:"آئی ایس او ڈیٹ ٹائم",date:"آئی ایس او تاریخ",time:"آئی ایس او وقت",duration:"آئی ایس او مدت",ipv4:"آئی پی وی 4 ایڈریس",ipv6:"آئی پی وی 6 ایڈریس",cidrv4:"آئی پی وی 4 رینج",cidrv6:"آئی پی وی 6 رینج",base64:"بیس 64 ان کوڈڈ سٹرنگ",base64url:"بیس 64 یو آر ایل ان کوڈڈ سٹرنگ",json_string:"جے ایس او این سٹرنگ",e164:"ای 164 نمبر",jwt:"جے ڈبلیو ٹی",template_literal:"ان پٹ"}
return e=>{switch(e.code){case"invalid_type":return`غلط ان پٹ: ${e.expected} متوقع تھا، ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"نمبر"
case"object":if(Array.isArray(e))return"آرے"
if(null===e)return"نل"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)} موصول ہوا`
case"invalid_value":return 1===e.values.length?`غلط ان پٹ: ${o.stringifyPrimitive(e.values[0])} متوقع تھا`:`غلط آپشن: ${o.joinValues(e.values,"|")} میں سے ایک متوقع تھا`
case"too_big":{const n=e.inclusive?"<=":"<",r=t(e.origin)
return r?`بہت بڑا: ${e.origin??"ویلیو"} کے ${n}${e.maximum.toString()} ${r.unit??"عناصر"} ہونے متوقع تھے`:`بہت بڑا: ${e.origin??"ویلیو"} کا ${n}${e.maximum.toString()} ہونا متوقع تھا`}case"too_small":{const n=e.inclusive?">=":">",r=t(e.origin)
return r?`بہت چھوٹا: ${e.origin} کے ${n}${e.minimum.toString()} ${r.unit} ہونے متوقع تھے`:`بہت چھوٹا: ${e.origin} کا ${n}${e.minimum.toString()} ہونا متوقع تھا`}case"invalid_format":{const t=e
return"starts_with"===t.format?`غلط سٹرنگ: "${t.prefix}" سے شروع ہونا چاہیے`:"ends_with"===t.format?`غلط سٹرنگ: "${t.suffix}" پر ختم ہونا چاہیے`:"includes"===t.format?`غلط سٹرنگ: "${t.includes}" شامل ہونا چاہیے`:"regex"===t.format?`غلط سٹرنگ: پیٹرن ${t.pattern} سے میچ ہونا چاہیے`:`غلط ${n[t.format]??e.format}`}case"not_multiple_of":return`غلط نمبر: ${e.divisor} کا مضاعف ہونا چاہیے`
case"unrecognized_keys":return`غیر تسلیم شدہ کی${e.keys.length>1?"ز":""}: ${o.joinValues(e.keys,"، ")}`
case"invalid_key":return`${e.origin} میں غلط کی`
case"invalid_union":default:return"غلط ان پٹ"
case"invalid_element":return`${e.origin} میں غلط ویلیو`}}}
e.exports=t.default})(Mt,Mt.exports)
var Rt=Mt.exports,Lt={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"ký tự",verb:"có"},file:{unit:"byte",verb:"có"},array:{unit:"phần tử",verb:"có"},set:{unit:"phần tử",verb:"có"}}
function t(t){return e[t]??null}const n={regex:"đầu vào",email:"địa chỉ email",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ngày giờ ISO",date:"ngày ISO",time:"giờ ISO",duration:"khoảng thời gian ISO",ipv4:"địa chỉ IPv4",ipv6:"địa chỉ IPv6",cidrv4:"dải IPv4",cidrv6:"dải IPv6",base64:"chuỗi mã hóa base64",base64url:"chuỗi mã hóa base64url",json_string:"chuỗi JSON",e164:"số E.164",jwt:"JWT",template_literal:"đầu vào"}
return e=>{switch(e.code){case"invalid_type":return`Đầu vào không hợp lệ: mong đợi ${e.expected}, nhận được ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"số"
case"object":if(Array.isArray(e))return"mảng"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}`
case"invalid_value":return 1===e.values.length?`Đầu vào không hợp lệ: mong đợi ${o.stringifyPrimitive(e.values[0])}`:`Tùy chọn không hợp lệ: mong đợi một trong các giá trị ${o.joinValues(e.values,"|")}`
case"too_big":{const n=e.inclusive?"<=":"<",r=t(e.origin)
return r?`Quá lớn: mong đợi ${e.origin??"giá trị"} ${r.verb} ${n}${e.maximum.toString()} ${r.unit??"phần tử"}`:`Quá lớn: mong đợi ${e.origin??"giá trị"} ${n}${e.maximum.toString()}`}case"too_small":{const n=e.inclusive?">=":">",r=t(e.origin)
return r?`Quá nhỏ: mong đợi ${e.origin} ${r.verb} ${n}${e.minimum.toString()} ${r.unit}`:`Quá nhỏ: mong đợi ${e.origin} ${n}${e.minimum.toString()}`}case"invalid_format":{const t=e
return"starts_with"===t.format?`Chuỗi không hợp lệ: phải bắt đầu bằng "${t.prefix}"`:"ends_with"===t.format?`Chuỗi không hợp lệ: phải kết thúc bằng "${t.suffix}"`:"includes"===t.format?`Chuỗi không hợp lệ: phải bao gồm "${t.includes}"`:"regex"===t.format?`Chuỗi không hợp lệ: phải khớp với mẫu ${t.pattern}`:`${n[t.format]??e.format} không hợp lệ`}case"not_multiple_of":return`Số không hợp lệ: phải là bội số của ${e.divisor}`
case"unrecognized_keys":return`Khóa không được nhận dạng: ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`Khóa không hợp lệ trong ${e.origin}`
case"invalid_union":default:return"Đầu vào không hợp lệ"
case"invalid_element":return`Giá trị không hợp lệ trong ${e.origin}`}}}
e.exports=t.default})(Lt,Lt.exports)
var Ft=Lt.exports,Bt={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"字符",verb:"包含"},file:{unit:"字节",verb:"包含"},array:{unit:"项",verb:"包含"},set:{unit:"项",verb:"包含"}}
function t(t){return e[t]??null}const n={regex:"输入",email:"电子邮件",url:"URL",emoji:"表情符号",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO日期时间",date:"ISO日期",time:"ISO时间",duration:"ISO时长",ipv4:"IPv4地址",ipv6:"IPv6地址",cidrv4:"IPv4网段",cidrv6:"IPv6网段",base64:"base64编码字符串",base64url:"base64url编码字符串",json_string:"JSON字符串",e164:"E.164号码",jwt:"JWT",template_literal:"输入"}
return e=>{switch(e.code){case"invalid_type":return`无效输入：期望 ${e.expected}，实际接收 ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"非数字(NaN)":"数字"
case"object":if(Array.isArray(e))return"数组"
if(null===e)return"空值(null)"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}`
case"invalid_value":return 1===e.values.length?`无效输入：期望 ${o.stringifyPrimitive(e.values[0])}`:`无效选项：期望以下之一 ${o.joinValues(e.values,"|")}`
case"too_big":{const n=e.inclusive?"<=":"<",r=t(e.origin)
return r?`数值过大：期望 ${e.origin??"值"} ${n}${e.maximum.toString()} ${r.unit??"个元素"}`:`数值过大：期望 ${e.origin??"值"} ${n}${e.maximum.toString()}`}case"too_small":{const n=e.inclusive?">=":">",r=t(e.origin)
return r?`数值过小：期望 ${e.origin} ${n}${e.minimum.toString()} ${r.unit}`:`数值过小：期望 ${e.origin} ${n}${e.minimum.toString()}`}case"invalid_format":{const t=e
return"starts_with"===t.format?`无效字符串：必须以 "${t.prefix}" 开头`:"ends_with"===t.format?`无效字符串：必须以 "${t.suffix}" 结尾`:"includes"===t.format?`无效字符串：必须包含 "${t.includes}"`:"regex"===t.format?`无效字符串：必须满足正则表达式 ${t.pattern}`:`无效${n[t.format]??e.format}`}case"not_multiple_of":return`无效数字：必须是 ${e.divisor} 的倍数`
case"unrecognized_keys":return`出现未知的键(key): ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`${e.origin} 中的键(key)无效`
case"invalid_union":default:return"无效输入"
case"invalid_element":return`${e.origin} 中包含无效值(value)`}}}
e.exports=t.default})(Bt,Bt.exports)
var Vt=Bt.exports,Gt={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"字元",verb:"擁有"},file:{unit:"位元組",verb:"擁有"},array:{unit:"項目",verb:"擁有"},set:{unit:"項目",verb:"擁有"}}
function t(t){return e[t]??null}const n={regex:"輸入",email:"郵件地址",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO 日期時間",date:"ISO 日期",time:"ISO 時間",duration:"ISO 期間",ipv4:"IPv4 位址",ipv6:"IPv6 位址",cidrv4:"IPv4 範圍",cidrv6:"IPv6 範圍",base64:"base64 編碼字串",base64url:"base64url 編碼字串",json_string:"JSON 字串",e164:"E.164 數值",jwt:"JWT",template_literal:"輸入"}
return e=>{switch(e.code){case"invalid_type":return`無效的輸入值：預期為 ${e.expected}，但收到 ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"number"
case"object":if(Array.isArray(e))return"array"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}`
case"invalid_value":return 1===e.values.length?`無效的輸入值：預期為 ${o.stringifyPrimitive(e.values[0])}`:`無效的選項：預期為以下其中之一 ${o.joinValues(e.values,"|")}`
case"too_big":{const n=e.inclusive?"<=":"<",r=t(e.origin)
return r?`數值過大：預期 ${e.origin??"值"} 應為 ${n}${e.maximum.toString()} ${r.unit??"個元素"}`:`數值過大：預期 ${e.origin??"值"} 應為 ${n}${e.maximum.toString()}`}case"too_small":{const n=e.inclusive?">=":">",r=t(e.origin)
return r?`數值過小：預期 ${e.origin} 應為 ${n}${e.minimum.toString()} ${r.unit}`:`數值過小：預期 ${e.origin} 應為 ${n}${e.minimum.toString()}`}case"invalid_format":{const t=e
return"starts_with"===t.format?`無效的字串：必須以 "${t.prefix}" 開頭`:"ends_with"===t.format?`無效的字串：必須以 "${t.suffix}" 結尾`:"includes"===t.format?`無效的字串：必須包含 "${t.includes}"`:"regex"===t.format?`無效的字串：必須符合格式 ${t.pattern}`:`無效的 ${n[t.format]??e.format}`}case"not_multiple_of":return`無效的數字：必須為 ${e.divisor} 的倍數`
case"unrecognized_keys":return`無法識別的鍵值${e.keys.length>1?"們":""}：${o.joinValues(e.keys,"、")}`
case"invalid_key":return`${e.origin} 中有無效的鍵值`
case"invalid_union":default:return"無效的輸入值"
case"invalid_element":return`${e.origin} 中有無效的值`}}}
e.exports=t.default})(Gt,Gt.exports)
var Jt=Gt.exports,Wt={exports:{}};(function(e,t){var n=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),r=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&n(t,e,i)
return r(t,e),t}
Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return{localeError:a()}}
const o=i(G),a=()=>{const e={string:{unit:"àmi",verb:"ní"},file:{unit:"bytes",verb:"ní"},array:{unit:"nkan",verb:"ní"},set:{unit:"nkan",verb:"ní"}}
function t(t){return e[t]??null}const n={regex:"ẹ̀rọ ìbáwọlé",email:"àdírẹ́sì ìmẹ́lì",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"àkókò ISO",date:"ọjọ́ ISO",time:"àkókò ISO",duration:"àkókò tó pé ISO",ipv4:"àdírẹ́sì IPv4",ipv6:"àdírẹ́sì IPv6",cidrv4:"àgbègbè IPv4",cidrv6:"àgbègbè IPv6",base64:"ọ̀rọ̀ tí a kọ́ ní base64",base64url:"ọ̀rọ̀ base64url",json_string:"ọ̀rọ̀ JSON",e164:"nọ́mbà E.164",jwt:"JWT",template_literal:"ẹ̀rọ ìbáwọlé"}
return e=>{switch(e.code){case"invalid_type":return`Ìbáwọlé aṣìṣe: a ní láti fi ${e.expected}, àmọ̀ a rí ${(e=>{const t=typeof e
switch(t){case"number":return Number.isNaN(e)?"NaN":"nọ́mbà"
case"object":if(Array.isArray(e))return"akopọ"
if(null===e)return"null"
if(Object.getPrototypeOf(e)!==Object.prototype&&e.constructor)return e.constructor.name}return t})(e.input)}`
case"invalid_value":return 1===e.values.length?`Ìbáwọlé aṣìṣe: a ní láti fi ${o.stringifyPrimitive(e.values[0])}`:`Àṣàyàn aṣìṣe: yan ọ̀kan lára ${o.joinValues(e.values,"|")}`
case"too_big":{const n=e.inclusive?"<=":"<",r=t(e.origin)
return r?`Tó pọ̀ jù: a ní láti jẹ́ pé ${e.origin??"iye"} ${r.verb} ${n}${e.maximum} ${r.unit}`:`Tó pọ̀ jù: a ní láti jẹ́ ${n}${e.maximum}`}case"too_small":{const n=e.inclusive?">=":">",r=t(e.origin)
return r?`Kéré ju: a ní láti jẹ́ pé ${e.origin} ${r.verb} ${n}${e.minimum} ${r.unit}`:`Kéré ju: a ní láti jẹ́ ${n}${e.minimum}`}case"invalid_format":{const t=e
return"starts_with"===t.format?`Ọ̀rọ̀ aṣìṣe: gbọ́dọ̀ bẹ̀rẹ̀ pẹ̀lú "${t.prefix}"`:"ends_with"===t.format?`Ọ̀rọ̀ aṣìṣe: gbọ́dọ̀ parí pẹ̀lú "${t.suffix}"`:"includes"===t.format?`Ọ̀rọ̀ aṣìṣe: gbọ́dọ̀ ní "${t.includes}"`:"regex"===t.format?`Ọ̀rọ̀ aṣìṣe: gbọ́dọ̀ bá àpẹẹrẹ mu ${t.pattern}`:`Aṣìṣe: ${n[t.format]??e.format}`}case"not_multiple_of":return`Nọ́mbà aṣìṣe: gbọ́dọ̀ jẹ́ èyà pípín ti ${e.divisor}`
case"unrecognized_keys":return`Bọtìnì àìmọ̀: ${o.joinValues(e.keys,", ")}`
case"invalid_key":return`Bọtìnì aṣìṣe nínú ${e.origin}`
case"invalid_union":default:return"Ìbáwọlé aṣìṣe"
case"invalid_element":return`Iye aṣìṣe nínú ${e.origin}`}}}
e.exports=t.default})(Wt,Wt.exports)
var Kt=Wt.exports;(function(e){var t=S&&S.__importDefault||function(e){return e&&e.__esModule?e:{default:e}}
Object.defineProperty(e,"__esModule",{value:!0}),e.yo=e.zhTW=e.zhCN=e.vi=e.ur=e.uk=e.ua=e.tr=e.th=e.ta=e.sv=e.sl=e.ru=e.pt=e.pl=e.ps=e.ota=e.no=e.nl=e.ms=e.mk=e.lt=e.ko=e.km=e.kh=e.ka=e.ja=e.it=e.is=e.id=e.hu=e.he=e.frCA=e.fr=e.fi=e.fa=e.es=e.eo=e.en=e.de=e.da=e.cs=e.ca=e.bg=e.be=e.az=e.ar=void 0
var n=ye
Object.defineProperty(e,"ar",{enumerable:!0,get:function(){return t(n).default}})
var r=he
Object.defineProperty(e,"az",{enumerable:!0,get:function(){return t(r).default}})
var i=$e
Object.defineProperty(e,"be",{enumerable:!0,get:function(){return t(i).default}})
var o=Oe
Object.defineProperty(e,"bg",{enumerable:!0,get:function(){return t(o).default}})
var a=Pe
Object.defineProperty(e,"ca",{enumerable:!0,get:function(){return t(a).default}})
var u=je
Object.defineProperty(e,"cs",{enumerable:!0,get:function(){return t(u).default}})
var s=ke
Object.defineProperty(e,"da",{enumerable:!0,get:function(){return t(s).default}})
var c=Ze
Object.defineProperty(e,"de",{enumerable:!0,get:function(){return t(c).default}})
var l=xe
Object.defineProperty(e,"en",{enumerable:!0,get:function(){return t(l).default}})
var d=De
Object.defineProperty(e,"eo",{enumerable:!0,get:function(){return t(d).default}})
var m=Ee
Object.defineProperty(e,"es",{enumerable:!0,get:function(){return t(m).default}})
var f=Ne
Object.defineProperty(e,"fa",{enumerable:!0,get:function(){return t(f).default}})
var p=Ce
Object.defineProperty(e,"fi",{enumerable:!0,get:function(){return t(p).default}})
var v=Re
Object.defineProperty(e,"fr",{enumerable:!0,get:function(){return t(v).default}})
var g=Fe
Object.defineProperty(e,"frCA",{enumerable:!0,get:function(){return t(g).default}})
var y=Ve
Object.defineProperty(e,"he",{enumerable:!0,get:function(){return t(y).default}})
var b=Je
Object.defineProperty(e,"hu",{enumerable:!0,get:function(){return t(b).default}})
var h=Ke
Object.defineProperty(e,"id",{enumerable:!0,get:function(){return t(h).default}})
var _=Xe
Object.defineProperty(e,"is",{enumerable:!0,get:function(){return t(_).default}})
var $=qe
Object.defineProperty(e,"it",{enumerable:!0,get:function(){return t($).default}})
var O=Qe
Object.defineProperty(e,"ja",{enumerable:!0,get:function(){return t(O).default}})
var P=et
Object.defineProperty(e,"ka",{enumerable:!0,get:function(){return t(P).default}})
var I=it
Object.defineProperty(e,"kh",{enumerable:!0,get:function(){return t(I).default}})
var j=rt
Object.defineProperty(e,"km",{enumerable:!0,get:function(){return t(j).default}})
var w=at
Object.defineProperty(e,"ko",{enumerable:!0,get:function(){return t(w).default}})
var k=ut
Object.defineProperty(e,"lt",{enumerable:!0,get:function(){return t(k).default}})
var z=ct
Object.defineProperty(e,"mk",{enumerable:!0,get:function(){return t(z).default}})
var Z=dt
Object.defineProperty(e,"ms",{enumerable:!0,get:function(){return t(Z).default}})
var x=ft
Object.defineProperty(e,"nl",{enumerable:!0,get:function(){return t(x).default}})
var D=vt
Object.defineProperty(e,"no",{enumerable:!0,get:function(){return t(D).default}})
var T=yt
Object.defineProperty(e,"ota",{enumerable:!0,get:function(){return t(T).default}})
var E=ht
Object.defineProperty(e,"ps",{enumerable:!0,get:function(){return t(E).default}})
var U=$t
Object.defineProperty(e,"pl",{enumerable:!0,get:function(){return t(U).default}})
var N=St
Object.defineProperty(e,"pt",{enumerable:!0,get:function(){return t(N).default}})
var A=It
Object.defineProperty(e,"ru",{enumerable:!0,get:function(){return t(A).default}})
var C=wt
Object.defineProperty(e,"sl",{enumerable:!0,get:function(){return t(C).default}})
var M=zt
Object.defineProperty(e,"sv",{enumerable:!0,get:function(){return t(M).default}})
var R=xt
Object.defineProperty(e,"ta",{enumerable:!0,get:function(){return t(R).default}})
var L=Tt
Object.defineProperty(e,"th",{enumerable:!0,get:function(){return t(L).default}})
var F=Et
Object.defineProperty(e,"tr",{enumerable:!0,get:function(){return t(F).default}})
var B=Ct
Object.defineProperty(e,"ua",{enumerable:!0,get:function(){return t(B).default}})
var V=At
Object.defineProperty(e,"uk",{enumerable:!0,get:function(){return t(V).default}})
var G=Rt
Object.defineProperty(e,"ur",{enumerable:!0,get:function(){return t(G).default}})
var J=Ft
Object.defineProperty(e,"vi",{enumerable:!0,get:function(){return t(J).default}})
var W=Vt
Object.defineProperty(e,"zhCN",{enumerable:!0,get:function(){return t(W).default}})
var K=Jt
Object.defineProperty(e,"zhTW",{enumerable:!0,get:function(){return t(K).default}})
var X=Kt
Object.defineProperty(e,"yo",{enumerable:!0,get:function(){return t(X).default}})})(ve)
var Xt={}
Object.defineProperty(Xt,"__esModule",{value:!0}),Xt.globalRegistry=Xt.$ZodRegistry=Xt.$input=Xt.$output=void 0,Xt.registry=qt,Xt.$output=Symbol("ZodOutput"),Xt.$input=Symbol("ZodInput")
class Ht{constructor(){this._map=new WeakMap,this._idmap=new Map}add(e,...t){const n=t[0]
if(this._map.set(e,n),n&&"object"==typeof n&&"id"in n){if(this._idmap.has(n.id))throw new Error(`ID ${n.id} already exists in the registry`)
this._idmap.set(n.id,e)}return this}clear(){return this._map=new WeakMap,this._idmap=new Map,this}remove(e){const t=this._map.get(e)
return t&&"object"==typeof t&&"id"in t&&this._idmap.delete(t.id),this._map.delete(e),this}get(e){const t=e._zod.parent
if(t){const n={...this.get(t)??{}}
delete n.id
const r={...n,...this._map.get(e)}
return Object.keys(r).length?r:void 0}return this._map.get(e)}has(e){return this._map.has(e)}}function qt(){return new Ht}Xt.$ZodRegistry=Ht,Xt.globalRegistry=qt()
var Yt={},Qt=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),en=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),tn=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var n in e)"default"!==n&&Object.prototype.hasOwnProperty.call(e,n)&&Qt(t,e,n)
return en(t,e),t}
Object.defineProperty(Yt,"__esModule",{value:!0}),Yt.TimePrecision=void 0,Yt._string=function(e,t){return new e({type:"string",...on.normalizeParams(t)})},Yt._coercedString=function(e,t){return new e({type:"string",coerce:!0,...on.normalizeParams(t)})},Yt._email=function(e,t){return new e({type:"string",format:"email",check:"string_format",abort:!1,...on.normalizeParams(t)})},Yt._guid=function(e,t){return new e({type:"string",format:"guid",check:"string_format",abort:!1,...on.normalizeParams(t)})},Yt._uuid=function(e,t){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,...on.normalizeParams(t)})},Yt._uuidv4=function(e,t){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v4",...on.normalizeParams(t)})},Yt._uuidv6=function(e,t){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v6",...on.normalizeParams(t)})},Yt._uuidv7=function(e,t){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v7",...on.normalizeParams(t)})},Yt._url=function(e,t){return new e({type:"string",format:"url",check:"string_format",abort:!1,...on.normalizeParams(t)})},Yt._emoji=function(e,t){return new e({type:"string",format:"emoji",check:"string_format",abort:!1,...on.normalizeParams(t)})},Yt._nanoid=function(e,t){return new e({type:"string",format:"nanoid",check:"string_format",abort:!1,...on.normalizeParams(t)})},Yt._cuid=function(e,t){return new e({type:"string",format:"cuid",check:"string_format",abort:!1,...on.normalizeParams(t)})},Yt._cuid2=function(e,t){return new e({type:"string",format:"cuid2",check:"string_format",abort:!1,...on.normalizeParams(t)})},Yt._ulid=function(e,t){return new e({type:"string",format:"ulid",check:"string_format",abort:!1,...on.normalizeParams(t)})},Yt._xid=function(e,t){return new e({type:"string",format:"xid",check:"string_format",abort:!1,...on.normalizeParams(t)})},Yt._ksuid=function(e,t){return new e({type:"string",format:"ksuid",check:"string_format",abort:!1,...on.normalizeParams(t)})},Yt._ipv4=function(e,t){return new e({type:"string",format:"ipv4",check:"string_format",abort:!1,...on.normalizeParams(t)})},Yt._ipv6=function(e,t){return new e({type:"string",format:"ipv6",check:"string_format",abort:!1,...on.normalizeParams(t)})},Yt._cidrv4=function(e,t){return new e({type:"string",format:"cidrv4",check:"string_format",abort:!1,...on.normalizeParams(t)})},Yt._cidrv6=function(e,t){return new e({type:"string",format:"cidrv6",check:"string_format",abort:!1,...on.normalizeParams(t)})},Yt._base64=function(e,t){return new e({type:"string",format:"base64",check:"string_format",abort:!1,...on.normalizeParams(t)})},Yt._base64url=function(e,t){return new e({type:"string",format:"base64url",check:"string_format",abort:!1,...on.normalizeParams(t)})},Yt._e164=function(e,t){return new e({type:"string",format:"e164",check:"string_format",abort:!1,...on.normalizeParams(t)})},Yt._jwt=function(e,t){return new e({type:"string",format:"jwt",check:"string_format",abort:!1,...on.normalizeParams(t)})},Yt._isoDateTime=function(e,t){return new e({type:"string",format:"datetime",check:"string_format",offset:!1,local:!1,precision:null,...on.normalizeParams(t)})},Yt._isoDate=function(e,t){return new e({type:"string",format:"date",check:"string_format",...on.normalizeParams(t)})},Yt._isoTime=function(e,t){return new e({type:"string",format:"time",check:"string_format",precision:null,...on.normalizeParams(t)})},Yt._isoDuration=function(e,t){return new e({type:"string",format:"duration",check:"string_format",...on.normalizeParams(t)})}
Yt._number=function(e,t){return new e({type:"number",checks:[],...on.normalizeParams(t)})},Yt._coercedNumber=function(e,t){return new e({type:"number",coerce:!0,checks:[],...on.normalizeParams(t)})},Yt._int=function(e,t){return new e({type:"number",check:"number_format",abort:!1,format:"safeint",...on.normalizeParams(t)})},Yt._float32=function(e,t){return new e({type:"number",check:"number_format",abort:!1,format:"float32",...on.normalizeParams(t)})},Yt._float64=function(e,t){return new e({type:"number",check:"number_format",abort:!1,format:"float64",...on.normalizeParams(t)})},Yt._int32=function(e,t){return new e({type:"number",check:"number_format",abort:!1,format:"int32",...on.normalizeParams(t)})},Yt._uint32=function(e,t){return new e({type:"number",check:"number_format",abort:!1,format:"uint32",...on.normalizeParams(t)})},Yt._boolean=function(e,t){return new e({type:"boolean",...on.normalizeParams(t)})},Yt._coercedBoolean=function(e,t){return new e({type:"boolean",coerce:!0,...on.normalizeParams(t)})},Yt._bigint=function(e,t){return new e({type:"bigint",...on.normalizeParams(t)})},Yt._coercedBigint=function(e,t){return new e({type:"bigint",coerce:!0,...on.normalizeParams(t)})},Yt._int64=function(e,t){return new e({type:"bigint",check:"bigint_format",abort:!1,format:"int64",...on.normalizeParams(t)})},Yt._uint64=function(e,t){return new e({type:"bigint",check:"bigint_format",abort:!1,format:"uint64",...on.normalizeParams(t)})},Yt._symbol=function(e,t){return new e({type:"symbol",...on.normalizeParams(t)})},Yt._undefined=function(e,t){return new e({type:"undefined",...on.normalizeParams(t)})},Yt._null=function(e,t){return new e({type:"null",...on.normalizeParams(t)})},Yt._any=function(e){return new e({type:"any"})},Yt._unknown=function(e){return new e({type:"unknown"})},Yt._never=function(e,t){return new e({type:"never",...on.normalizeParams(t)})},Yt._void=function(e,t){return new e({type:"void",...on.normalizeParams(t)})},Yt._date=function(e,t){return new e({type:"date",...on.normalizeParams(t)})},Yt._coercedDate=function(e,t){return new e({type:"date",coerce:!0,...on.normalizeParams(t)})},Yt._nan=function(e,t){return new e({type:"nan",...on.normalizeParams(t)})},Yt._lt=an,Yt._lte=un,Yt._max=un,Yt._lte=un,Yt._max=un,Yt._gt=sn,Yt._gte=cn
Yt._min=cn,Yt._gte=cn,Yt._min=cn,Yt._positive=function(e){return sn(0,e)},Yt._negative=function(e){return an(0,e)},Yt._nonpositive=function(e){return un(0,e)},Yt._nonnegative=function(e){return cn(0,e)},Yt._multipleOf=function(e,t){return new nn.$ZodCheckMultipleOf({check:"multiple_of",...on.normalizeParams(t),value:e})},Yt._maxSize=function(e,t){return new nn.$ZodCheckMaxSize({check:"max_size",...on.normalizeParams(t),maximum:e})},Yt._minSize=function(e,t){return new nn.$ZodCheckMinSize({check:"min_size",...on.normalizeParams(t),minimum:e})},Yt._size=function(e,t){return new nn.$ZodCheckSizeEquals({check:"size_equals",...on.normalizeParams(t),size:e})},Yt._maxLength=function(e,t){return new nn.$ZodCheckMaxLength({check:"max_length",...on.normalizeParams(t),maximum:e})},Yt._minLength=function(e,t){return new nn.$ZodCheckMinLength({check:"min_length",...on.normalizeParams(t),minimum:e})},Yt._length=function(e,t){return new nn.$ZodCheckLengthEquals({check:"length_equals",...on.normalizeParams(t),length:e})},Yt._regex=function(e,t){return new nn.$ZodCheckRegex({check:"string_format",format:"regex",...on.normalizeParams(t),pattern:e})},Yt._lowercase=function(e){return new nn.$ZodCheckLowerCase({check:"string_format",format:"lowercase",...on.normalizeParams(e)})},Yt._uppercase=function(e){return new nn.$ZodCheckUpperCase({check:"string_format",format:"uppercase",...on.normalizeParams(e)})},Yt._includes=function(e,t){return new nn.$ZodCheckIncludes({check:"string_format",format:"includes",...on.normalizeParams(t),includes:e})},Yt._startsWith=function(e,t){return new nn.$ZodCheckStartsWith({check:"string_format",format:"starts_with",...on.normalizeParams(t),prefix:e})},Yt._endsWith=function(e,t){return new nn.$ZodCheckEndsWith({check:"string_format",format:"ends_with",...on.normalizeParams(t),suffix:e})},Yt._property=function(e,t,n){return new nn.$ZodCheckProperty({check:"property",property:e,schema:t,...on.normalizeParams(n)})},Yt._mime=function(e,t){return new nn.$ZodCheckMimeType({check:"mime_type",mime:e,...on.normalizeParams(t)})},Yt._overwrite=ln,Yt._normalize=function(e){return ln((t=>t.normalize(e)))},Yt._trim=function(){return ln((e=>e.trim()))},Yt._toLowerCase=function(){return ln((e=>e.toLowerCase()))},Yt._toUpperCase=function(){return ln((e=>e.toUpperCase()))},Yt._array=function(e,t,n){return new e({type:"array",element:t,...on.normalizeParams(n)})},Yt._union=function(e,t,n){return new e({type:"union",options:t,...on.normalizeParams(n)})},Yt._discriminatedUnion=function(e,t,n,r){return new e({type:"union",options:n,discriminator:t,...on.normalizeParams(r)})}
Yt._intersection=function(e,t,n){return new e({type:"intersection",left:t,right:n})},Yt._tuple=function(e,t,n,r){const i=n instanceof rn.$ZodType,o=i?r:n
return new e({type:"tuple",items:t,rest:i?n:null,...on.normalizeParams(o)})},Yt._record=function(e,t,n,r){return new e({type:"record",keyType:t,valueType:n,...on.normalizeParams(r)})},Yt._map=function(e,t,n,r){return new e({type:"map",keyType:t,valueType:n,...on.normalizeParams(r)})},Yt._set=function(e,t,n){return new e({type:"set",valueType:t,...on.normalizeParams(n)})},Yt._enum=function(e,t,n){const r=Array.isArray(t)?Object.fromEntries(t.map((e=>[e,e]))):t
return new e({type:"enum",entries:r,...on.normalizeParams(n)})},Yt._nativeEnum=function(e,t,n){return new e({type:"enum",entries:t,...on.normalizeParams(n)})},Yt._literal=function(e,t,n){return new e({type:"literal",values:Array.isArray(t)?t:[t],...on.normalizeParams(n)})},Yt._file=function(e,t){return new e({type:"file",...on.normalizeParams(t)})},Yt._transform=function(e,t){return new e({type:"transform",transform:t})},Yt._optional=function(e,t){return new e({type:"optional",innerType:t})},Yt._nullable=function(e,t){return new e({type:"nullable",innerType:t})},Yt._default=function(e,t,n){return new e({type:"default",innerType:t,get defaultValue(){return"function"==typeof n?n():on.shallowClone(n)}})},Yt._nonoptional=function(e,t,n){return new e({type:"nonoptional",innerType:t,...on.normalizeParams(n)})},Yt._success=function(e,t){return new e({type:"success",innerType:t})},Yt._catch=function(e,t,n){return new e({type:"catch",innerType:t,catchValue:"function"==typeof n?n:()=>n})},Yt._pipe=function(e,t,n){return new e({type:"pipe",in:t,out:n})},Yt._readonly=function(e,t){return new e({type:"readonly",innerType:t})},Yt._templateLiteral=function(e,t,n){return new e({type:"template_literal",parts:t,...on.normalizeParams(n)})},Yt._lazy=function(e,t){return new e({type:"lazy",getter:t})},Yt._promise=function(e,t){return new e({type:"promise",innerType:t})},Yt._custom=function(e,t,n){const r=on.normalizeParams(n)
return r.abort??(r.abort=!0),new e({type:"custom",check:"custom",fn:t,...r})},Yt._refine=function(e,t,n){return new e({type:"custom",check:"custom",fn:t,...on.normalizeParams(n)})},Yt._superRefine=function(e){const t=dn((n=>(n.addIssue=e=>{if("string"==typeof e)n.issues.push(on.issue(e,n.value,t._zod.def))
else{const r=e
r.fatal&&(r.continue=!1),r.code??(r.code="custom"),r.input??(r.input=n.value),r.inst??(r.inst=t),r.continue??(r.continue=!t._zod.def.abort),n.issues.push(on.issue(r))}},e(n.value,n))))
return t},Yt._check=dn,Yt._stringbool=function(e,t){const n=on.normalizeParams(t)
let r=n.truthy??["true","1","yes","on","y","enabled"],i=n.falsy??["false","0","no","off","n","disabled"]
"sensitive"!==n.case&&(r=r.map((e=>"string"==typeof e?e.toLowerCase():e)),i=i.map((e=>"string"==typeof e?e.toLowerCase():e)))
const o=new Set(r),a=new Set(i),u=e.Codec??rn.$ZodCodec,s=e.Boolean??rn.$ZodBoolean,c=e.String??rn.$ZodString,l=new c({type:"string",error:n.error}),d=new s({type:"boolean",error:n.error}),m=new u({type:"pipe",in:l,out:d,transform:(e,t)=>{let r=e
return"sensitive"!==n.case&&(r=r.toLowerCase()),!!o.has(r)||!a.has(r)&&(t.issues.push({code:"invalid_value",expected:"stringbool",values:[...o,...a],input:t.value,inst:m,continue:!1}),{})},reverseTransform:(e,t)=>!0===e?r[0]||"true":i[0]||"false",error:n.error})
return m},Yt._stringFormat=function(e,t,n,r={}){const i=on.normalizeParams(r),o={...on.normalizeParams(r),check:"string_format",type:"string",format:t,fn:"function"==typeof n?n:e=>n.test(e),...i}
return n instanceof RegExp&&(o.pattern=n),new e(o)}
const nn=tn(de),rn=tn(le),on=tn(G)
function an(e,t){return new nn.$ZodCheckLessThan({check:"less_than",...on.normalizeParams(t),value:e,inclusive:!1})}function un(e,t){return new nn.$ZodCheckLessThan({check:"less_than",...on.normalizeParams(t),value:e,inclusive:!0})}function sn(e,t){return new nn.$ZodCheckGreaterThan({check:"greater_than",...on.normalizeParams(t),value:e,inclusive:!1})}function cn(e,t){return new nn.$ZodCheckGreaterThan({check:"greater_than",...on.normalizeParams(t),value:e,inclusive:!0})}function ln(e){return new nn.$ZodCheckOverwrite({check:"overwrite",tx:e})}function dn(e,t){const n=new nn.$ZodCheck({check:"custom",...on.normalizeParams(t)})
return n._zod.check=e,n}Yt.TimePrecision={Any:null,Minute:-1,Second:0,Millisecond:3,Microsecond:6}
var mn={}
Object.defineProperty(mn,"__esModule",{value:!0}),mn.JSONSchemaGenerator=void 0,mn.toJSONSchema=function(e,t){if(e instanceof fn.$ZodRegistry){const n=new vn(t),r={}
for(const t of e._idmap.entries()){const[e,r]=t
n.process(r)}const i={},o={registry:e,uri:null==t?void 0:t.uri,defs:r}
for(const a of e._idmap.entries()){const[e,r]=a
i[e]=n.emit(r,{...t,external:o})}if(Object.keys(r).length>0){const e="draft-2020-12"===n.target?"$defs":"definitions"
i.__shared={[e]:r}}return{schemas:i}}const n=new vn(t)
return n.process(e),n.emit(e,t)}
const fn=Xt,pn=G
class vn{constructor(e){this.counter=0,this.metadataRegistry=(null==e?void 0:e.metadata)??fn.globalRegistry,this.target=(null==e?void 0:e.target)??"draft-2020-12",this.unrepresentable=(null==e?void 0:e.unrepresentable)??"throw",this.override=(null==e?void 0:e.override)??(()=>{}),this.io=(null==e?void 0:e.io)??"output",this.seen=new Map}process(e,t={path:[],schemaPath:[]}){var n,r,i,o
const a=e._zod.def,u={guid:"uuid",url:"uri",datetime:"date-time",json_string:"json-string",regex:""},s=this.seen.get(e)
if(s)return s.count++,t.schemaPath.includes(e)&&(s.cycle=t.path),s.schema
const c={schema:{},count:1,cycle:void 0,path:t.path}
this.seen.set(e,c)
const l=null==(r=(n=e._zod).toJSONSchema)?void 0:r.call(n)
if(l)c.schema=l
else{const n={...t,schemaPath:[...t.schemaPath,e],path:t.path},r=e._zod.parent
if(r)c.ref=r,this.process(r,n),this.seen.get(r).isParent=!0
else{const t=c.schema
switch(a.type){case"string":{const n=t
n.type="string"
const{minimum:r,maximum:i,format:o,patterns:a,contentEncoding:s}=e._zod.bag
if("number"==typeof r&&(n.minLength=r),"number"==typeof i&&(n.maxLength=i),o&&(n.format=u[o]??o,""===n.format&&delete n.format),s&&(n.contentEncoding=s),a&&a.size>0){const e=[...a]
1===e.length?n.pattern=e[0].source:e.length>1&&(c.schema.allOf=[...e.map((e=>({..."draft-7"===this.target||"draft-4"===this.target||"openapi-3.0"===this.target?{type:"string"}:{},pattern:e.source})))])}break}case"number":{const n=t,{minimum:r,maximum:i,format:o,multipleOf:a,exclusiveMaximum:u,exclusiveMinimum:s}=e._zod.bag
"string"==typeof o&&o.includes("int")?n.type="integer":n.type="number","number"==typeof s&&("draft-4"===this.target||"openapi-3.0"===this.target?(n.minimum=s,n.exclusiveMinimum=!0):n.exclusiveMinimum=s),"number"==typeof r&&(n.minimum=r,"number"==typeof s&&"draft-4"!==this.target&&(s>=r?delete n.minimum:delete n.exclusiveMinimum)),"number"==typeof u&&("draft-4"===this.target||"openapi-3.0"===this.target?(n.maximum=u,n.exclusiveMaximum=!0):n.exclusiveMaximum=u),"number"==typeof i&&(n.maximum=i,"number"==typeof u&&"draft-4"!==this.target&&(u<=i?delete n.maximum:delete n.exclusiveMaximum)),"number"==typeof a&&(n.multipleOf=a)
break}case"boolean":t.type="boolean"
break
case"bigint":if("throw"===this.unrepresentable)throw new Error("BigInt cannot be represented in JSON Schema")
break
case"symbol":if("throw"===this.unrepresentable)throw new Error("Symbols cannot be represented in JSON Schema")
break
case"null":"openapi-3.0"===this.target?(t.type="string",t.nullable=!0,t.enum=[null]):t.type="null"
break
case"any":case"unknown":break
case"undefined":if("throw"===this.unrepresentable)throw new Error("Undefined cannot be represented in JSON Schema")
break
case"void":if("throw"===this.unrepresentable)throw new Error("Void cannot be represented in JSON Schema")
break
case"never":t.not={}
break
case"date":if("throw"===this.unrepresentable)throw new Error("Date cannot be represented in JSON Schema")
break
case"array":{const r=t,{minimum:i,maximum:o}=e._zod.bag
"number"==typeof i&&(r.minItems=i),"number"==typeof o&&(r.maxItems=o),r.type="array",r.items=this.process(a.element,{...n,path:[...n.path,"items"]})
break}case"object":{const e=t
e.type="object",e.properties={}
const r=a.shape
for(const t in r)e.properties[t]=this.process(r[t],{...n,path:[...n.path,"properties",t]})
const o=new Set(Object.keys(r)),u=new Set([...o].filter((e=>{const t=a.shape[e]._zod
return"input"===this.io?void 0===t.optin:void 0===t.optout})))
u.size>0&&(e.required=Array.from(u)),"never"===(null==(i=a.catchall)?void 0:i._zod.def.type)?e.additionalProperties=!1:a.catchall?a.catchall&&(e.additionalProperties=this.process(a.catchall,{...n,path:[...n.path,"additionalProperties"]})):"output"===this.io&&(e.additionalProperties=!1)
break}case"union":{const e=t,r=a.options.map(((e,t)=>this.process(e,{...n,path:[...n.path,"anyOf",t]})))
e.anyOf=r
break}case"intersection":{const e=t,r=this.process(a.left,{...n,path:[...n.path,"allOf",0]}),i=this.process(a.right,{...n,path:[...n.path,"allOf",1]}),o=e=>"allOf"in e&&1===Object.keys(e).length,u=[...o(r)?r.allOf:[r],...o(i)?i.allOf:[i]]
e.allOf=u
break}case"tuple":{const r=t
r.type="array"
const i="draft-2020-12"===this.target?"prefixItems":"items",o="draft-2020-12"===this.target||"openapi-3.0"===this.target?"items":"additionalItems",u=a.items.map(((e,t)=>this.process(e,{...n,path:[...n.path,i,t]}))),s=a.rest?this.process(a.rest,{...n,path:[...n.path,o,..."openapi-3.0"===this.target?[a.items.length]:[]]}):null
"draft-2020-12"===this.target?(r.prefixItems=u,s&&(r.items=s)):"openapi-3.0"===this.target?(r.items={anyOf:u},s&&r.items.anyOf.push(s),r.minItems=u.length,s||(r.maxItems=u.length)):(r.items=u,s&&(r.additionalItems=s))
const{minimum:c,maximum:l}=e._zod.bag
"number"==typeof c&&(r.minItems=c),"number"==typeof l&&(r.maxItems=l)
break}case"record":{const e=t
e.type="object",("draft-7"===this.target||"draft-2020-12"===this.target)&&(e.propertyNames=this.process(a.keyType,{...n,path:[...n.path,"propertyNames"]})),e.additionalProperties=this.process(a.valueType,{...n,path:[...n.path,"additionalProperties"]})
break}case"map":if("throw"===this.unrepresentable)throw new Error("Map cannot be represented in JSON Schema")
break
case"set":if("throw"===this.unrepresentable)throw new Error("Set cannot be represented in JSON Schema")
break
case"enum":{const e=t,n=(0,pn.getEnumValues)(a.entries)
n.every((e=>"number"==typeof e))&&(e.type="number"),n.every((e=>"string"==typeof e))&&(e.type="string"),e.enum=n
break}case"literal":{const e=t,n=[]
for(const t of a.values)if(void 0===t){if("throw"===this.unrepresentable)throw new Error("Literal `undefined` cannot be represented in JSON Schema")}else if("bigint"==typeof t){if("throw"===this.unrepresentable)throw new Error("BigInt literals cannot be represented in JSON Schema")
n.push(Number(t))}else n.push(t)
if(0!==n.length)if(1===n.length){const t=n[0]
e.type=null===t?"null":typeof t,"draft-4"===this.target||"openapi-3.0"===this.target?e.enum=[t]:e.const=t}else n.every((e=>"number"==typeof e))&&(e.type="number"),n.every((e=>"string"==typeof e))&&(e.type="string"),n.every((e=>"boolean"==typeof e))&&(e.type="string"),n.every((e=>null===e))&&(e.type="null"),e.enum=n
break}case"file":{const n=t,r={type:"string",format:"binary",contentEncoding:"binary"},{minimum:i,maximum:o,mime:a}=e._zod.bag
void 0!==i&&(r.minLength=i),void 0!==o&&(r.maxLength=o),a?1===a.length?(r.contentMediaType=a[0],Object.assign(n,r)):n.anyOf=a.map((e=>({...r,contentMediaType:e}))):Object.assign(n,r)
break}case"transform":if("throw"===this.unrepresentable)throw new Error("Transforms cannot be represented in JSON Schema")
break
case"nullable":{const e=this.process(a.innerType,n)
"openapi-3.0"===this.target?(c.ref=a.innerType,t.nullable=!0):t.anyOf=[e,{type:"null"}]
break}case"nonoptional":case"promise":case"optional":this.process(a.innerType,n),c.ref=a.innerType
break
case"success":t.type="boolean"
break
case"default":this.process(a.innerType,n),c.ref=a.innerType,t.default=JSON.parse(JSON.stringify(a.defaultValue))
break
case"prefault":this.process(a.innerType,n),c.ref=a.innerType,"input"===this.io&&(t._prefault=JSON.parse(JSON.stringify(a.defaultValue)))
break
case"catch":{let e
this.process(a.innerType,n),c.ref=a.innerType
try{e=a.catchValue(void 0)}catch{throw new Error("Dynamic catch values are not supported in JSON Schema")}t.default=e
break}case"nan":if("throw"===this.unrepresentable)throw new Error("NaN cannot be represented in JSON Schema")
break
case"template_literal":{const n=t,r=e._zod.pattern
if(!r)throw new Error("Pattern not found in template literal")
n.type="string",n.pattern=r.source
break}case"pipe":{const e="input"===this.io?"transform"===a.in._zod.def.type?a.out:a.in:a.out
this.process(e,n),c.ref=e
break}case"readonly":this.process(a.innerType,n),c.ref=a.innerType,t.readOnly=!0
break
case"lazy":{const t=e._zod.innerType
this.process(t,n),c.ref=t
break}case"custom":if("throw"===this.unrepresentable)throw new Error("Custom types cannot be represented in JSON Schema")
break
case"function":if("throw"===this.unrepresentable)throw new Error("Function types cannot be represented in JSON Schema")}}}const d=this.metadataRegistry.get(e)
return d&&Object.assign(c.schema,d),"input"===this.io&&gn(e)&&(delete c.schema.examples,delete c.schema.default),"input"===this.io&&c.schema._prefault&&((o=c.schema).default??(o.default=c.schema._prefault)),delete c.schema._prefault,this.seen.get(e).schema}emit(e,t){var n,r,i,o,a,u
const s={cycles:(null==t?void 0:t.cycles)??"ref",reused:(null==t?void 0:t.reused)??"inline",external:(null==t?void 0:t.external)??void 0},c=this.seen.get(e)
if(!c)throw new Error("Unprocessed schema. This is a bug in Zod.")
const l=e=>{var t
const n="draft-2020-12"===this.target?"$defs":"definitions"
if(s.external){const r=null==(t=s.external.registry.get(e[0]))?void 0:t.id,i=s.external.uri??(e=>e)
if(r)return{ref:i(r)}
const o=e[1].defId??e[1].schema.id??"schema"+this.counter++
return e[1].defId=o,{defId:o,ref:`${i("__shared")}#/${n}/${o}`}}if(e[1]===c)return{ref:"#"}
const r=`#/${n}/`,i=e[1].schema.id??"__schema"+this.counter++
return{defId:i,ref:r+i}},d=e=>{if(e[1].schema.$ref)return
const t=e[1],{ref:n,defId:r}=l(e)
t.def={...t.schema},r&&(t.defId=r)
const i=t.schema
for(const o in i)delete i[o]
i.$ref=n}
if("throw"===s.cycles)for(const v of this.seen.entries()){const e=v[1]
if(e.cycle)throw new Error(`Cycle detected: #/${null==(n=e.cycle)?void 0:n.join("/")}/<root>\n\nSet the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)}for(const v of this.seen.entries()){const t=v[1]
if(e!==v[0]){if(s.external){const t=null==(r=s.external.registry.get(v[0]))?void 0:r.id
if(e!==v[0]&&t){d(v)
continue}}((null==(i=this.metadataRegistry.get(v[0]))?void 0:i.id)||t.cycle||t.count>1&&"ref"===s.reused)&&d(v)}else d(v)}const m=(e,t)=>{const n=this.seen.get(e),r=n.def??n.schema,i={...r}
if(null===n.ref)return
const o=n.ref
if(n.ref=null,o){m(o,t)
const e=this.seen.get(o).schema
!e.$ref||"draft-7"!==t.target&&"draft-4"!==t.target&&"openapi-3.0"!==t.target?(Object.assign(r,e),Object.assign(r,i)):(r.allOf=r.allOf??[],r.allOf.push(e))}n.isParent||this.override({zodSchema:e,jsonSchema:r,path:n.path??[]})}
for(const v of[...this.seen.entries()].reverse())m(v[0],{target:this.target})
const f={}
if("draft-2020-12"===this.target?f.$schema="https://json-schema.org/draft/2020-12/schema":"draft-7"===this.target?f.$schema="http://json-schema.org/draft-07/schema#":"draft-4"===this.target?f.$schema="http://json-schema.org/draft-04/schema#":"openapi-3.0"===this.target||console.warn(`Invalid target: ${this.target}`),null!=(o=s.external)&&o.uri){const t=null==(a=s.external.registry.get(e))?void 0:a.id
if(!t)throw new Error("Schema is missing an `id` property")
f.$id=s.external.uri(t)}Object.assign(f,c.def)
const p=(null==(u=s.external)?void 0:u.defs)??{}
for(const v of this.seen.entries()){const e=v[1]
e.def&&e.defId&&(p[e.defId]=e.def)}s.external||Object.keys(p).length>0&&("draft-2020-12"===this.target?f.$defs=p:f.definitions=p)
try{return JSON.parse(JSON.stringify(f))}catch{throw new Error("Error converting schema to JSON.")}}}function gn(e,t){const n=t??{seen:new Set}
if(n.seen.has(e))return!1
n.seen.add(e)
const r=e._zod.def
switch(r.type){case"string":case"number":case"bigint":case"boolean":case"date":case"symbol":case"undefined":case"null":case"any":case"unknown":case"never":case"void":case"literal":case"enum":case"nan":case"file":case"template_literal":case"custom":case"success":case"catch":case"function":return!1
case"array":return gn(r.element,n)
case"object":for(const e in r.shape)if(gn(r.shape[e],n))return!0
return!1
case"union":for(const e of r.options)if(gn(e,n))return!0
return!1
case"intersection":return gn(r.left,n)||gn(r.right,n)
case"tuple":for(const e of r.items)if(gn(e,n))return!0
return!(!r.rest||!gn(r.rest,n))
case"record":case"map":return gn(r.keyType,n)||gn(r.valueType,n)
case"set":return gn(r.valueType,n)
case"promise":case"optional":case"nonoptional":case"nullable":case"readonly":case"default":case"prefault":return gn(r.innerType,n)
case"lazy":return gn(r.getter(),n)
case"transform":return!0
case"pipe":return gn(r.in,n)||gn(r.out,n)}throw new Error(`Unknown schema type: ${r.type}`)}mn.JSONSchemaGenerator=vn
var yn={}
Object.defineProperty(yn,"__esModule",{value:!0}),function(e){var t=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),n=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=S&&S.__exportStar||function(e,n){for(var r in e)"default"!==r&&!Object.prototype.hasOwnProperty.call(n,r)&&t(n,e,r)},i=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var r={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&t(r,e,i)
return n(r,e),r}
Object.defineProperty(e,"__esModule",{value:!0}),e.JSONSchema=e.locales=e.regexes=e.util=void 0,r(F,e),r(B,e),r(V,e),r(le,e),r(de,e),r(pe,e),e.util=i(G),e.regexes=i(me),e.locales=i(ve),r(Xt,e),r(fe,e),r(Yt,e),r(mn,e),e.JSONSchema=i(yn)}(L)
var bn={},hn={};(function(e){Object.defineProperty(e,"__esModule",{value:!0}),e.toUpperCase=e.toLowerCase=e.trim=e.normalize=e.overwrite=e.mime=e.property=e.endsWith=e.startsWith=e.includes=e.uppercase=e.lowercase=e.regex=e.length=e.minLength=e.maxLength=e.size=e.minSize=e.maxSize=e.multipleOf=e.nonnegative=e.nonpositive=e.negative=e.positive=e.gte=e.gt=e.lte=e.lt=void 0
var t=L
Object.defineProperty(e,"lt",{enumerable:!0,get:function(){return t._lt}}),Object.defineProperty(e,"lte",{enumerable:!0,get:function(){return t._lte}}),Object.defineProperty(e,"gt",{enumerable:!0,get:function(){return t._gt}}),Object.defineProperty(e,"gte",{enumerable:!0,get:function(){return t._gte}}),Object.defineProperty(e,"positive",{enumerable:!0,get:function(){return t._positive}}),Object.defineProperty(e,"negative",{enumerable:!0,get:function(){return t._negative}}),Object.defineProperty(e,"nonpositive",{enumerable:!0,get:function(){return t._nonpositive}}),Object.defineProperty(e,"nonnegative",{enumerable:!0,get:function(){return t._nonnegative}}),Object.defineProperty(e,"multipleOf",{enumerable:!0,get:function(){return t._multipleOf}}),Object.defineProperty(e,"maxSize",{enumerable:!0,get:function(){return t._maxSize}}),Object.defineProperty(e,"minSize",{enumerable:!0,get:function(){return t._minSize}}),Object.defineProperty(e,"size",{enumerable:!0,get:function(){return t._size}}),Object.defineProperty(e,"maxLength",{enumerable:!0,get:function(){return t._maxLength}}),Object.defineProperty(e,"minLength",{enumerable:!0,get:function(){return t._minLength}}),Object.defineProperty(e,"length",{enumerable:!0,get:function(){return t._length}}),Object.defineProperty(e,"regex",{enumerable:!0,get:function(){return t._regex}}),Object.defineProperty(e,"lowercase",{enumerable:!0,get:function(){return t._lowercase}}),Object.defineProperty(e,"uppercase",{enumerable:!0,get:function(){return t._uppercase}}),Object.defineProperty(e,"includes",{enumerable:!0,get:function(){return t._includes}}),Object.defineProperty(e,"startsWith",{enumerable:!0,get:function(){return t._startsWith}}),Object.defineProperty(e,"endsWith",{enumerable:!0,get:function(){return t._endsWith}}),Object.defineProperty(e,"property",{enumerable:!0,get:function(){return t._property}}),Object.defineProperty(e,"mime",{enumerable:!0,get:function(){return t._mime}}),Object.defineProperty(e,"overwrite",{enumerable:!0,get:function(){return t._overwrite}}),Object.defineProperty(e,"normalize",{enumerable:!0,get:function(){return t._normalize}}),Object.defineProperty(e,"trim",{enumerable:!0,get:function(){return t._trim}}),Object.defineProperty(e,"toLowerCase",{enumerable:!0,get:function(){return t._toLowerCase}}),Object.defineProperty(e,"toUpperCase",{enumerable:!0,get:function(){return t._toUpperCase}})})(hn)
var _n,$n={}
function On(){return _n||(_n=1,function(e){var t=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),n=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var r={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&t(r,e,i)
return n(r,e),r}
Object.defineProperty(e,"__esModule",{value:!0}),e.ZodISODuration=e.ZodISOTime=e.ZodISODate=e.ZodISODateTime=void 0,e.datetime=function(t){return i._isoDateTime(e.ZodISODateTime,t)},e.date=function(t){return i._isoDate(e.ZodISODate,t)},e.time=function(t){return i._isoTime(e.ZodISOTime,t)},e.duration=function(t){return i._isoDuration(e.ZodISODuration,t)}
const i=r(L),o=r(Cn())
e.ZodISODateTime=i.$constructor("ZodISODateTime",((e,t)=>{i.$ZodISODateTime.init(e,t),o.ZodStringFormat.init(e,t)})),e.ZodISODate=i.$constructor("ZodISODate",((e,t)=>{i.$ZodISODate.init(e,t),o.ZodStringFormat.init(e,t)})),e.ZodISOTime=i.$constructor("ZodISOTime",((e,t)=>{i.$ZodISOTime.init(e,t),o.ZodStringFormat.init(e,t)})),e.ZodISODuration=i.$constructor("ZodISODuration",((e,t)=>{i.$ZodISODuration.init(e,t),o.ZodStringFormat.init(e,t)}))}($n)),$n}var Sn={},Pn={},In=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),jn=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),wn=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var n in e)"default"!==n&&Object.prototype.hasOwnProperty.call(e,n)&&In(t,e,n)
return jn(t,e),t}
Object.defineProperty(Pn,"__esModule",{value:!0}),Pn.ZodRealError=Pn.ZodError=void 0
const kn=wn(L),zn=L,Zn=wn(G),xn=(e,t)=>{zn.$ZodError.init(e,t),e.name="ZodError",Object.defineProperties(e,{format:{value:t=>kn.formatError(e,t)},flatten:{value:t=>kn.flattenError(e,t)},addIssue:{value:t=>{e.issues.push(t),e.message=JSON.stringify(e.issues,Zn.jsonStringifyReplacer,2)}},addIssues:{value:t=>{e.issues.push(...t),e.message=JSON.stringify(e.issues,Zn.jsonStringifyReplacer,2)}},isEmpty:{get:()=>0===e.issues.length}})}
Pn.ZodError=kn.$constructor("ZodError",xn),Pn.ZodRealError=kn.$constructor("ZodError",xn,{Parent:Error})
var Dn=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),Tn=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),En=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var n in e)"default"!==n&&Object.prototype.hasOwnProperty.call(e,n)&&Dn(t,e,n)
return Tn(t,e),t}
Object.defineProperty(Sn,"__esModule",{value:!0}),Sn.safeDecodeAsync=Sn.safeEncodeAsync=Sn.safeDecode=Sn.safeEncode=Sn.decodeAsync=Sn.encodeAsync=Sn.decode=Sn.encode=Sn.safeParseAsync=Sn.safeParse=Sn.parseAsync=Sn.parse=void 0
const Un=En(L),Nn=Pn
var An
function Cn(){return An||(An=1,function(e){var t=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),n=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var r={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&t(r,e,i)
return n(r,e),r}
Object.defineProperty(e,"__esModule",{value:!0}),e.ZodTransform=e.ZodFile=e.ZodLiteral=e.ZodEnum=e.ZodSet=e.ZodMap=e.ZodRecord=e.ZodTuple=e.ZodIntersection=e.ZodDiscriminatedUnion=e.ZodUnion=e.ZodObject=e.ZodArray=e.ZodDate=e.ZodVoid=e.ZodNever=e.ZodUnknown=e.ZodAny=e.ZodNull=e.ZodUndefined=e.ZodSymbol=e.ZodBigIntFormat=e.ZodBigInt=e.ZodBoolean=e.ZodNumberFormat=e.ZodNumber=e.ZodCustomStringFormat=e.ZodJWT=e.ZodE164=e.ZodBase64URL=e.ZodBase64=e.ZodCIDRv6=e.ZodCIDRv4=e.ZodIPv6=e.ZodIPv4=e.ZodKSUID=e.ZodXID=e.ZodULID=e.ZodCUID2=e.ZodCUID=e.ZodNanoID=e.ZodEmoji=e.ZodURL=e.ZodUUID=e.ZodGUID=e.ZodEmail=e.ZodStringFormat=e.ZodString=e._ZodString=e.ZodType=void 0,e.stringbool=e.ZodCustom=e.ZodFunction=e.ZodPromise=e.ZodLazy=e.ZodTemplateLiteral=e.ZodReadonly=e.ZodCodec=e.ZodPipe=e.ZodNaN=e.ZodCatch=e.ZodSuccess=e.ZodNonOptional=e.ZodPrefault=e.ZodDefault=e.ZodNullable=e.ZodOptional=void 0,e.string=c,e.email=function(t){return i._email(e.ZodEmail,t)},e.guid=function(t){return i._guid(e.ZodGUID,t)},e.uuid=function(t){return i._uuid(e.ZodUUID,t)},e.uuidv4=function(t){return i._uuidv4(e.ZodUUID,t)},e.uuidv6=function(t){return i._uuidv6(e.ZodUUID,t)},e.uuidv7=function(t){return i._uuidv7(e.ZodUUID,t)},e.url=function(t){return i._url(e.ZodURL,t)},e.httpUrl=function(t){return i._url(e.ZodURL,{protocol:/^https?$/,hostname:i.regexes.domain,...o.util.normalizeParams(t)})},e.emoji=function(t){return i._emoji(e.ZodEmoji,t)},e.nanoid=function(t){return i._nanoid(e.ZodNanoID,t)},e.cuid=function(t){return i._cuid(e.ZodCUID,t)},e.cuid2=function(t){return i._cuid2(e.ZodCUID2,t)},e.ulid=function(t){return i._ulid(e.ZodULID,t)},e.xid=function(t){return i._xid(e.ZodXID,t)},e.ksuid=function(t){return i._ksuid(e.ZodKSUID,t)},e.ipv4=function(t){return i._ipv4(e.ZodIPv4,t)},e.ipv6=function(t){return i._ipv6(e.ZodIPv6,t)},e.cidrv4=function(t){return i._cidrv4(e.ZodCIDRv4,t)},e.cidrv6=function(t){return i._cidrv6(e.ZodCIDRv6,t)},e.base64=function(t){return i._base64(e.ZodBase64,t)},e.base64url=function(t){return i._base64url(e.ZodBase64URL,t)},e.e164=function(t){return i._e164(e.ZodE164,t)},e.jwt=function(t){return i._jwt(e.ZodJWT,t)},e.stringFormat=function(t,n,r={}){return i._stringFormat(e.ZodCustomStringFormat,t,n,r)},e.hostname=function(t){return i._stringFormat(e.ZodCustomStringFormat,"hostname",i.regexes.hostname,t)},e.hex=function(t){return i._stringFormat(e.ZodCustomStringFormat,"hex",i.regexes.hex,t)},e.hash=function(t,n){const r=(null==n?void 0:n.enc)??"hex",o=`${t}_${r}`,a=i.regexes[o]
if(!a)throw new Error(`Unrecognized hash format: ${o}`)
return i._stringFormat(e.ZodCustomStringFormat,o,a,n)},e.number=l,e.int=d,e.float32=function(t){return i._float32(e.ZodNumberFormat,t)},e.float64=function(t){return i._float64(e.ZodNumberFormat,t)},e.int32=function(t){return i._int32(e.ZodNumberFormat,t)},e.uint32=function(t){return i._uint32(e.ZodNumberFormat,t)},e.boolean=m,e.bigint=function(t){return i._bigint(e.ZodBigInt,t)},e.int64=function(t){return i._int64(e.ZodBigIntFormat,t)},e.uint64=function(t){return i._uint64(e.ZodBigIntFormat,t)},e.symbol=function(t){return i._symbol(e.ZodSymbol,t)},e.undefined=function(t){return i._undefined(e.ZodUndefined,t)},e.null=f,e.any=function(){return i._any(e.ZodAny)},e.unknown=p,e.never=v,e.void=function(t){return i._void(e.ZodVoid,t)},e.date=function(t){return i._date(e.ZodDate,t)},e.array=g,e.keyof=function(e){const t=e._zod.def.shape
return $(Object.keys(t))},e.object=function(t,n){const r={type:"object",shape:t??{},...o.util.normalizeParams(n)}
return new e.ZodObject(r)},e.strictObject=function(t,n){return new e.ZodObject({type:"object",shape:t,catchall:v(),...o.util.normalizeParams(n)})},e.looseObject=function(t,n){return new e.ZodObject({type:"object",shape:t,catchall:p(),...o.util.normalizeParams(n)})},e.union=y,e.discriminatedUnion=function(t,n,r){return new e.ZodDiscriminatedUnion({type:"union",options:n,discriminator:t,...o.util.normalizeParams(r)})},e.intersection=b,e.tuple=h,e.record=_,e.partialRecord=function(t,n,r){const a=i.clone(t)
return a._zod.values=void 0,new e.ZodRecord({type:"record",keyType:a,valueType:n,...o.util.normalizeParams(r)})},e.map=function(t,n,r){return new e.ZodMap({type:"map",keyType:t,valueType:n,...o.util.normalizeParams(r)})},e.set=function(t,n){return new e.ZodSet({type:"set",valueType:t,...o.util.normalizeParams(n)})},e.enum=$,e.nativeEnum=function(t,n){return new e.ZodEnum({type:"enum",entries:t,...o.util.normalizeParams(n)})},e.literal=function(t,n){return new e.ZodLiteral({type:"literal",values:Array.isArray(t)?t:[t],...o.util.normalizeParams(n)})},e.file=function(t){return i._file(e.ZodFile,t)},e.transform=O,e.optional=P,e.nullable=I,e.nullish=function(e){return P(I(e))},e._default=j,e.prefault=w,e.nonoptional=k,e.success=function(t){return new e.ZodSuccess({type:"success",innerType:t})},e.catch=z,e.nan=function(t){return i._nan(e.ZodNaN,t)},e.pipe=Z,e.codec=function(t,n,r){return new e.ZodCodec({type:"pipe",in:t,out:n,transform:r.decode,reverseTransform:r.encode})},e.readonly=x,e.templateLiteral=function(t,n){return new e.ZodTemplateLiteral({type:"template_literal",parts:t,...o.util.normalizeParams(n)})},e.lazy=D,e.promise=function(t){return new e.ZodPromise({type:"promise",innerType:t})},e._function=T,e.function=T,e._function=T,e.function=T,e.check=function(e){const t=new i.$ZodCheck({check:"custom"})
return t._zod.check=e,t},e.custom=function(t,n){return i._custom(e.ZodCustom,t??(()=>!0),n)},e.refine=E,e.superRefine=U,e.instanceof=function(t,n={error:`Input not instance of ${t.name}`}){const r=new e.ZodCustom({type:"custom",check:"custom",fn:e=>e instanceof t,abort:!0,...o.util.normalizeParams(n)})
return r._zod.bag.Class=t,r},e.json=function(e){const t=D((()=>y([c(e),l(),m(),f(),g(t),_(c(),t)])))
return t},e.preprocess=function(e,t){return Z(O(e),t)}
const i=r(L),o=L,a=r(hn),u=r(On()),s=r(Sn)
function c(t){return i._string(e.ZodString,t)}function l(t){return i._number(e.ZodNumber,t)}function d(t){return i._int(e.ZodNumberFormat,t)}function m(t){return i._boolean(e.ZodBoolean,t)}function f(t){return i._null(e.ZodNull,t)}function p(){return i._unknown(e.ZodUnknown)}function v(t){return i._never(e.ZodNever,t)}function g(t,n){return i._array(e.ZodArray,t,n)}function y(t,n){return new e.ZodUnion({type:"union",options:t,...o.util.normalizeParams(n)})}function b(t,n){return new e.ZodIntersection({type:"intersection",left:t,right:n})}function h(t,n,r){const a=n instanceof i.$ZodType,u=a?r:n,s=a?n:null
return new e.ZodTuple({type:"tuple",items:t,rest:s,...o.util.normalizeParams(u)})}function _(t,n,r){return new e.ZodRecord({type:"record",keyType:t,valueType:n,...o.util.normalizeParams(r)})}function $(t,n){const r=Array.isArray(t)?Object.fromEntries(t.map((e=>[e,e]))):t
return new e.ZodEnum({type:"enum",entries:r,...o.util.normalizeParams(n)})}function O(t){return new e.ZodTransform({type:"transform",transform:t})}function P(t){return new e.ZodOptional({type:"optional",innerType:t})}function I(t){return new e.ZodNullable({type:"nullable",innerType:t})}function j(t,n){return new e.ZodDefault({type:"default",innerType:t,get defaultValue(){return"function"==typeof n?n():o.util.shallowClone(n)}})}function w(t,n){return new e.ZodPrefault({type:"prefault",innerType:t,get defaultValue(){return"function"==typeof n?n():o.util.shallowClone(n)}})}function k(t,n){return new e.ZodNonOptional({type:"nonoptional",innerType:t,...o.util.normalizeParams(n)})}function z(t,n){return new e.ZodCatch({type:"catch",innerType:t,catchValue:"function"==typeof n?n:()=>n})}function Z(t,n){return new e.ZodPipe({type:"pipe",in:t,out:n})}e.ZodType=i.$constructor("ZodType",((e,t)=>(i.$ZodType.init(e,t),e.def=t,e.type=t.type,Object.defineProperty(e,"_def",{value:t}),e.check=(...n)=>e.clone(o.util.mergeDefs(t,{checks:[...t.checks??[],...n.map((e=>"function"==typeof e?{_zod:{check:e,def:{check:"custom"},onattach:[]}}:e))]})),e.clone=(t,n)=>i.clone(e,t,n),e.brand=()=>e,e.register=(t,n)=>(t.add(e,n),e),e.parse=(t,n)=>s.parse(e,t,n,{callee:e.parse}),e.safeParse=(t,n)=>s.safeParse(e,t,n),e.parseAsync=async(t,n)=>s.parseAsync(e,t,n,{callee:e.parseAsync}),e.safeParseAsync=async(t,n)=>s.safeParseAsync(e,t,n),e.spa=e.safeParseAsync,e.encode=(t,n)=>s.encode(e,t,n),e.decode=(t,n)=>s.decode(e,t,n),e.encodeAsync=async(t,n)=>s.encodeAsync(e,t,n),e.decodeAsync=async(t,n)=>s.decodeAsync(e,t,n),e.safeEncode=(t,n)=>s.safeEncode(e,t,n),e.safeDecode=(t,n)=>s.safeDecode(e,t,n),e.safeEncodeAsync=async(t,n)=>s.safeEncodeAsync(e,t,n),e.safeDecodeAsync=async(t,n)=>s.safeDecodeAsync(e,t,n),e.refine=(t,n)=>e.check(E(t,n)),e.superRefine=t=>e.check(U(t)),e.overwrite=t=>e.check(a.overwrite(t)),e.optional=()=>P(e),e.nullable=()=>I(e),e.nullish=()=>P(I(e)),e.nonoptional=t=>k(e,t),e.array=()=>g(e),e.or=t=>y([e,t]),e.and=t=>b(e,t),e.transform=t=>Z(e,O(t)),e.default=t=>j(e,t),e.prefault=t=>w(e,t),e.catch=t=>z(e,t),e.pipe=t=>Z(e,t),e.readonly=()=>x(e),e.describe=t=>{const n=e.clone()
return i.globalRegistry.add(n,{description:t}),n},Object.defineProperty(e,"description",{get(){var t
return null==(t=i.globalRegistry.get(e))?void 0:t.description},configurable:!0}),e.meta=(...t)=>{if(0===t.length)return i.globalRegistry.get(e)
const n=e.clone()
return i.globalRegistry.add(n,t[0]),n},e.isOptional=()=>e.safeParse(void 0).success,e.isNullable=()=>e.safeParse(null).success,e))),e._ZodString=i.$constructor("_ZodString",((t,n)=>{i.$ZodString.init(t,n),e.ZodType.init(t,n)
const r=t._zod.bag
t.format=r.format??null,t.minLength=r.minimum??null,t.maxLength=r.maximum??null,t.regex=(...e)=>t.check(a.regex(...e)),t.includes=(...e)=>t.check(a.includes(...e)),t.startsWith=(...e)=>t.check(a.startsWith(...e)),t.endsWith=(...e)=>t.check(a.endsWith(...e)),t.min=(...e)=>t.check(a.minLength(...e)),t.max=(...e)=>t.check(a.maxLength(...e)),t.length=(...e)=>t.check(a.length(...e)),t.nonempty=(...e)=>t.check(a.minLength(1,...e)),t.lowercase=e=>t.check(a.lowercase(e)),t.uppercase=e=>t.check(a.uppercase(e)),t.trim=()=>t.check(a.trim()),t.normalize=(...e)=>t.check(a.normalize(...e)),t.toLowerCase=()=>t.check(a.toLowerCase()),t.toUpperCase=()=>t.check(a.toUpperCase())})),e.ZodString=i.$constructor("ZodString",((t,n)=>{i.$ZodString.init(t,n),e._ZodString.init(t,n),t.email=n=>t.check(i._email(e.ZodEmail,n)),t.url=n=>t.check(i._url(e.ZodURL,n)),t.jwt=n=>t.check(i._jwt(e.ZodJWT,n)),t.emoji=n=>t.check(i._emoji(e.ZodEmoji,n)),t.guid=n=>t.check(i._guid(e.ZodGUID,n)),t.uuid=n=>t.check(i._uuid(e.ZodUUID,n)),t.uuidv4=n=>t.check(i._uuidv4(e.ZodUUID,n)),t.uuidv6=n=>t.check(i._uuidv6(e.ZodUUID,n)),t.uuidv7=n=>t.check(i._uuidv7(e.ZodUUID,n)),t.nanoid=n=>t.check(i._nanoid(e.ZodNanoID,n)),t.guid=n=>t.check(i._guid(e.ZodGUID,n)),t.cuid=n=>t.check(i._cuid(e.ZodCUID,n)),t.cuid2=n=>t.check(i._cuid2(e.ZodCUID2,n)),t.ulid=n=>t.check(i._ulid(e.ZodULID,n)),t.base64=n=>t.check(i._base64(e.ZodBase64,n)),t.base64url=n=>t.check(i._base64url(e.ZodBase64URL,n)),t.xid=n=>t.check(i._xid(e.ZodXID,n)),t.ksuid=n=>t.check(i._ksuid(e.ZodKSUID,n)),t.ipv4=n=>t.check(i._ipv4(e.ZodIPv4,n)),t.ipv6=n=>t.check(i._ipv6(e.ZodIPv6,n)),t.cidrv4=n=>t.check(i._cidrv4(e.ZodCIDRv4,n)),t.cidrv6=n=>t.check(i._cidrv6(e.ZodCIDRv6,n)),t.e164=n=>t.check(i._e164(e.ZodE164,n)),t.datetime=e=>t.check(u.datetime(e)),t.date=e=>t.check(u.date(e)),t.time=e=>t.check(u.time(e)),t.duration=e=>t.check(u.duration(e))})),e.ZodStringFormat=i.$constructor("ZodStringFormat",((t,n)=>{i.$ZodStringFormat.init(t,n),e._ZodString.init(t,n)})),e.ZodEmail=i.$constructor("ZodEmail",((t,n)=>{i.$ZodEmail.init(t,n),e.ZodStringFormat.init(t,n)})),e.ZodGUID=i.$constructor("ZodGUID",((t,n)=>{i.$ZodGUID.init(t,n),e.ZodStringFormat.init(t,n)})),e.ZodUUID=i.$constructor("ZodUUID",((t,n)=>{i.$ZodUUID.init(t,n),e.ZodStringFormat.init(t,n)})),e.ZodURL=i.$constructor("ZodURL",((t,n)=>{i.$ZodURL.init(t,n),e.ZodStringFormat.init(t,n)})),e.ZodEmoji=i.$constructor("ZodEmoji",((t,n)=>{i.$ZodEmoji.init(t,n),e.ZodStringFormat.init(t,n)})),e.ZodNanoID=i.$constructor("ZodNanoID",((t,n)=>{i.$ZodNanoID.init(t,n),e.ZodStringFormat.init(t,n)})),e.ZodCUID=i.$constructor("ZodCUID",((t,n)=>{i.$ZodCUID.init(t,n),e.ZodStringFormat.init(t,n)})),e.ZodCUID2=i.$constructor("ZodCUID2",((t,n)=>{i.$ZodCUID2.init(t,n),e.ZodStringFormat.init(t,n)})),e.ZodULID=i.$constructor("ZodULID",((t,n)=>{i.$ZodULID.init(t,n),e.ZodStringFormat.init(t,n)})),e.ZodXID=i.$constructor("ZodXID",((t,n)=>{i.$ZodXID.init(t,n),e.ZodStringFormat.init(t,n)})),e.ZodKSUID=i.$constructor("ZodKSUID",((t,n)=>{i.$ZodKSUID.init(t,n),e.ZodStringFormat.init(t,n)})),e.ZodIPv4=i.$constructor("ZodIPv4",((t,n)=>{i.$ZodIPv4.init(t,n),e.ZodStringFormat.init(t,n)})),e.ZodIPv6=i.$constructor("ZodIPv6",((t,n)=>{i.$ZodIPv6.init(t,n),e.ZodStringFormat.init(t,n)})),e.ZodCIDRv4=i.$constructor("ZodCIDRv4",((t,n)=>{i.$ZodCIDRv4.init(t,n),e.ZodStringFormat.init(t,n)})),e.ZodCIDRv6=i.$constructor("ZodCIDRv6",((t,n)=>{i.$ZodCIDRv6.init(t,n),e.ZodStringFormat.init(t,n)})),e.ZodBase64=i.$constructor("ZodBase64",((t,n)=>{i.$ZodBase64.init(t,n),e.ZodStringFormat.init(t,n)})),e.ZodBase64URL=i.$constructor("ZodBase64URL",((t,n)=>{i.$ZodBase64URL.init(t,n),e.ZodStringFormat.init(t,n)})),e.ZodE164=i.$constructor("ZodE164",((t,n)=>{i.$ZodE164.init(t,n),e.ZodStringFormat.init(t,n)})),e.ZodJWT=i.$constructor("ZodJWT",((t,n)=>{i.$ZodJWT.init(t,n),e.ZodStringFormat.init(t,n)})),e.ZodCustomStringFormat=i.$constructor("ZodCustomStringFormat",((t,n)=>{i.$ZodCustomStringFormat.init(t,n),e.ZodStringFormat.init(t,n)})),e.ZodNumber=i.$constructor("ZodNumber",((t,n)=>{i.$ZodNumber.init(t,n),e.ZodType.init(t,n),t.gt=(e,n)=>t.check(a.gt(e,n)),t.gte=(e,n)=>t.check(a.gte(e,n)),t.min=(e,n)=>t.check(a.gte(e,n)),t.lt=(e,n)=>t.check(a.lt(e,n)),t.lte=(e,n)=>t.check(a.lte(e,n)),t.max=(e,n)=>t.check(a.lte(e,n)),t.int=e=>t.check(d(e)),t.safe=e=>t.check(d(e)),t.positive=e=>t.check(a.gt(0,e)),t.nonnegative=e=>t.check(a.gte(0,e)),t.negative=e=>t.check(a.lt(0,e)),t.nonpositive=e=>t.check(a.lte(0,e)),t.multipleOf=(e,n)=>t.check(a.multipleOf(e,n)),t.step=(e,n)=>t.check(a.multipleOf(e,n)),t.finite=()=>t
const r=t._zod.bag
t.minValue=Math.max(r.minimum??Number.NEGATIVE_INFINITY,r.exclusiveMinimum??Number.NEGATIVE_INFINITY)??null,t.maxValue=Math.min(r.maximum??Number.POSITIVE_INFINITY,r.exclusiveMaximum??Number.POSITIVE_INFINITY)??null,t.isInt=(r.format??"").includes("int")||Number.isSafeInteger(r.multipleOf??.5),t.isFinite=!0,t.format=r.format??null})),e.ZodNumberFormat=i.$constructor("ZodNumberFormat",((t,n)=>{i.$ZodNumberFormat.init(t,n),e.ZodNumber.init(t,n)})),e.ZodBoolean=i.$constructor("ZodBoolean",((t,n)=>{i.$ZodBoolean.init(t,n),e.ZodType.init(t,n)})),e.ZodBigInt=i.$constructor("ZodBigInt",((t,n)=>{i.$ZodBigInt.init(t,n),e.ZodType.init(t,n),t.gte=(e,n)=>t.check(a.gte(e,n)),t.min=(e,n)=>t.check(a.gte(e,n)),t.gt=(e,n)=>t.check(a.gt(e,n)),t.gte=(e,n)=>t.check(a.gte(e,n)),t.min=(e,n)=>t.check(a.gte(e,n)),t.lt=(e,n)=>t.check(a.lt(e,n)),t.lte=(e,n)=>t.check(a.lte(e,n)),t.max=(e,n)=>t.check(a.lte(e,n)),t.positive=e=>t.check(a.gt(BigInt(0),e)),t.negative=e=>t.check(a.lt(BigInt(0),e)),t.nonpositive=e=>t.check(a.lte(BigInt(0),e)),t.nonnegative=e=>t.check(a.gte(BigInt(0),e)),t.multipleOf=(e,n)=>t.check(a.multipleOf(e,n))
const r=t._zod.bag
t.minValue=r.minimum??null,t.maxValue=r.maximum??null,t.format=r.format??null})),e.ZodBigIntFormat=i.$constructor("ZodBigIntFormat",((t,n)=>{i.$ZodBigIntFormat.init(t,n),e.ZodBigInt.init(t,n)})),e.ZodSymbol=i.$constructor("ZodSymbol",((t,n)=>{i.$ZodSymbol.init(t,n),e.ZodType.init(t,n)}))
function x(t){return new e.ZodReadonly({type:"readonly",innerType:t})}function D(t){return new e.ZodLazy({type:"lazy",getter:t})}function T(t){return new e.ZodFunction({type:"function",input:Array.isArray(null==t?void 0:t.input)?h(null==t?void 0:t.input):(null==t?void 0:t.input)??g(p()),output:(null==t?void 0:t.output)??p()})}function E(t,n={}){return i._refine(e.ZodCustom,t,n)}function U(e){return i._superRefine(e)}e.ZodUndefined=i.$constructor("ZodUndefined",((t,n)=>{i.$ZodUndefined.init(t,n),e.ZodType.init(t,n)})),e.ZodNull=i.$constructor("ZodNull",((t,n)=>{i.$ZodNull.init(t,n),e.ZodType.init(t,n)})),e.ZodAny=i.$constructor("ZodAny",((t,n)=>{i.$ZodAny.init(t,n),e.ZodType.init(t,n)})),e.ZodUnknown=i.$constructor("ZodUnknown",((t,n)=>{i.$ZodUnknown.init(t,n),e.ZodType.init(t,n)})),e.ZodNever=i.$constructor("ZodNever",((t,n)=>{i.$ZodNever.init(t,n),e.ZodType.init(t,n)})),e.ZodVoid=i.$constructor("ZodVoid",((t,n)=>{i.$ZodVoid.init(t,n),e.ZodType.init(t,n)})),e.ZodDate=i.$constructor("ZodDate",((t,n)=>{i.$ZodDate.init(t,n),e.ZodType.init(t,n),t.min=(e,n)=>t.check(a.gte(e,n)),t.max=(e,n)=>t.check(a.lte(e,n))
const r=t._zod.bag
t.minDate=r.minimum?new Date(r.minimum):null,t.maxDate=r.maximum?new Date(r.maximum):null})),e.ZodArray=i.$constructor("ZodArray",((t,n)=>{i.$ZodArray.init(t,n),e.ZodType.init(t,n),t.element=n.element,t.min=(e,n)=>t.check(a.minLength(e,n)),t.nonempty=e=>t.check(a.minLength(1,e)),t.max=(e,n)=>t.check(a.maxLength(e,n)),t.length=(e,n)=>t.check(a.length(e,n)),t.unwrap=()=>t.element})),e.ZodObject=i.$constructor("ZodObject",((t,n)=>{i.$ZodObjectJIT.init(t,n),e.ZodType.init(t,n),o.util.defineLazy(t,"shape",(()=>n.shape)),t.keyof=()=>$(Object.keys(t._zod.def.shape)),t.catchall=e=>t.clone({...t._zod.def,catchall:e}),t.passthrough=()=>t.clone({...t._zod.def,catchall:p()}),t.loose=()=>t.clone({...t._zod.def,catchall:p()}),t.strict=()=>t.clone({...t._zod.def,catchall:v()}),t.strip=()=>t.clone({...t._zod.def,catchall:void 0}),t.extend=e=>o.util.extend(t,e),t.safeExtend=e=>o.util.safeExtend(t,e),t.merge=e=>o.util.merge(t,e),t.pick=e=>o.util.pick(t,e),t.omit=e=>o.util.omit(t,e),t.partial=(...n)=>o.util.partial(e.ZodOptional,t,n[0]),t.required=(...n)=>o.util.required(e.ZodNonOptional,t,n[0])})),e.ZodUnion=i.$constructor("ZodUnion",((t,n)=>{i.$ZodUnion.init(t,n),e.ZodType.init(t,n),t.options=n.options})),e.ZodDiscriminatedUnion=i.$constructor("ZodDiscriminatedUnion",((t,n)=>{e.ZodUnion.init(t,n),i.$ZodDiscriminatedUnion.init(t,n)})),e.ZodIntersection=i.$constructor("ZodIntersection",((t,n)=>{i.$ZodIntersection.init(t,n),e.ZodType.init(t,n)})),e.ZodTuple=i.$constructor("ZodTuple",((t,n)=>{i.$ZodTuple.init(t,n),e.ZodType.init(t,n),t.rest=e=>t.clone({...t._zod.def,rest:e})})),e.ZodRecord=i.$constructor("ZodRecord",((t,n)=>{i.$ZodRecord.init(t,n),e.ZodType.init(t,n),t.keyType=n.keyType,t.valueType=n.valueType})),e.ZodMap=i.$constructor("ZodMap",((t,n)=>{i.$ZodMap.init(t,n),e.ZodType.init(t,n),t.keyType=n.keyType,t.valueType=n.valueType})),e.ZodSet=i.$constructor("ZodSet",((t,n)=>{i.$ZodSet.init(t,n),e.ZodType.init(t,n),t.min=(...e)=>t.check(i._minSize(...e)),t.nonempty=e=>t.check(i._minSize(1,e)),t.max=(...e)=>t.check(i._maxSize(...e)),t.size=(...e)=>t.check(i._size(...e))})),e.ZodEnum=i.$constructor("ZodEnum",((t,n)=>{i.$ZodEnum.init(t,n),e.ZodType.init(t,n),t.enum=n.entries,t.options=Object.values(n.entries)
const r=new Set(Object.keys(n.entries))
t.extract=(t,i)=>{const a={}
for(const e of t){if(!r.has(e))throw new Error(`Key ${e} not found in enum`)
a[e]=n.entries[e]}return new e.ZodEnum({...n,checks:[],...o.util.normalizeParams(i),entries:a})},t.exclude=(t,i)=>{const a={...n.entries}
for(const e of t){if(!r.has(e))throw new Error(`Key ${e} not found in enum`)
delete a[e]}return new e.ZodEnum({...n,checks:[],...o.util.normalizeParams(i),entries:a})}})),e.ZodLiteral=i.$constructor("ZodLiteral",((t,n)=>{i.$ZodLiteral.init(t,n),e.ZodType.init(t,n),t.values=new Set(n.values),Object.defineProperty(t,"value",{get(){if(n.values.length>1)throw new Error("This schema contains multiple valid literal values. Use `.values` instead.")
return n.values[0]}})})),e.ZodFile=i.$constructor("ZodFile",((t,n)=>{i.$ZodFile.init(t,n),e.ZodType.init(t,n),t.min=(e,n)=>t.check(i._minSize(e,n)),t.max=(e,n)=>t.check(i._maxSize(e,n)),t.mime=(e,n)=>t.check(i._mime(Array.isArray(e)?e:[e],n))})),e.ZodTransform=i.$constructor("ZodTransform",((t,n)=>{i.$ZodTransform.init(t,n),e.ZodType.init(t,n),t._zod.parse=(e,r)=>{if("backward"===r.direction)throw new i.$ZodEncodeError(t.constructor.name)
e.addIssue=r=>{if("string"==typeof r)e.issues.push(o.util.issue(r,e.value,n))
else{const n=r
n.fatal&&(n.continue=!1),n.code??(n.code="custom"),n.input??(n.input=e.value),n.inst??(n.inst=t),e.issues.push(o.util.issue(n))}}
const a=n.transform(e.value,e)
return a instanceof Promise?a.then((t=>(e.value=t,e))):(e.value=a,e)}})),e.ZodOptional=i.$constructor("ZodOptional",((t,n)=>{i.$ZodOptional.init(t,n),e.ZodType.init(t,n),t.unwrap=()=>t._zod.def.innerType})),e.ZodNullable=i.$constructor("ZodNullable",((t,n)=>{i.$ZodNullable.init(t,n),e.ZodType.init(t,n),t.unwrap=()=>t._zod.def.innerType})),e.ZodDefault=i.$constructor("ZodDefault",((t,n)=>{i.$ZodDefault.init(t,n),e.ZodType.init(t,n),t.unwrap=()=>t._zod.def.innerType,t.removeDefault=t.unwrap})),e.ZodPrefault=i.$constructor("ZodPrefault",((t,n)=>{i.$ZodPrefault.init(t,n),e.ZodType.init(t,n),t.unwrap=()=>t._zod.def.innerType})),e.ZodNonOptional=i.$constructor("ZodNonOptional",((t,n)=>{i.$ZodNonOptional.init(t,n),e.ZodType.init(t,n),t.unwrap=()=>t._zod.def.innerType})),e.ZodSuccess=i.$constructor("ZodSuccess",((t,n)=>{i.$ZodSuccess.init(t,n),e.ZodType.init(t,n),t.unwrap=()=>t._zod.def.innerType})),e.ZodCatch=i.$constructor("ZodCatch",((t,n)=>{i.$ZodCatch.init(t,n),e.ZodType.init(t,n),t.unwrap=()=>t._zod.def.innerType,t.removeCatch=t.unwrap})),e.ZodNaN=i.$constructor("ZodNaN",((t,n)=>{i.$ZodNaN.init(t,n),e.ZodType.init(t,n)})),e.ZodPipe=i.$constructor("ZodPipe",((t,n)=>{i.$ZodPipe.init(t,n),e.ZodType.init(t,n),t.in=n.in,t.out=n.out})),e.ZodCodec=i.$constructor("ZodCodec",((t,n)=>{e.ZodPipe.init(t,n),i.$ZodCodec.init(t,n)}))
e.ZodReadonly=i.$constructor("ZodReadonly",((t,n)=>{i.$ZodReadonly.init(t,n),e.ZodType.init(t,n),t.unwrap=()=>t._zod.def.innerType})),e.ZodTemplateLiteral=i.$constructor("ZodTemplateLiteral",((t,n)=>{i.$ZodTemplateLiteral.init(t,n),e.ZodType.init(t,n)})),e.ZodLazy=i.$constructor("ZodLazy",((t,n)=>{i.$ZodLazy.init(t,n),e.ZodType.init(t,n),t.unwrap=()=>t._zod.def.getter()})),e.ZodPromise=i.$constructor("ZodPromise",((t,n)=>{i.$ZodPromise.init(t,n),e.ZodType.init(t,n),t.unwrap=()=>t._zod.def.innerType})),e.ZodFunction=i.$constructor("ZodFunction",((t,n)=>{i.$ZodFunction.init(t,n),e.ZodType.init(t,n)})),e.ZodCustom=i.$constructor("ZodCustom",((t,n)=>{i.$ZodCustom.init(t,n),e.ZodType.init(t,n)}))
e.stringbool=(...t)=>i._stringbool({Codec:e.ZodCodec,Boolean:e.ZodBoolean,String:e.ZodString},...t)}(bn)),bn}Sn.parse=Un._parse(Nn.ZodRealError),Sn.parseAsync=Un._parseAsync(Nn.ZodRealError),Sn.safeParse=Un._safeParse(Nn.ZodRealError),Sn.safeParseAsync=Un._safeParseAsync(Nn.ZodRealError),Sn.encode=Un._encode(Nn.ZodRealError),Sn.decode=Un._decode(Nn.ZodRealError),Sn.encodeAsync=Un._encodeAsync(Nn.ZodRealError),Sn.decodeAsync=Un._decodeAsync(Nn.ZodRealError),Sn.safeEncode=Un._safeEncode(Nn.ZodRealError),Sn.safeDecode=Un._safeDecode(Nn.ZodRealError),Sn.safeEncodeAsync=Un._safeEncodeAsync(Nn.ZodRealError),Sn.safeDecodeAsync=Un._safeDecodeAsync(Nn.ZodRealError)
var Mn={};(function(e){var t=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),n=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var r={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&t(r,e,i)
return n(r,e),r}
Object.defineProperty(e,"__esModule",{value:!0}),e.ZodFirstPartyTypeKind=e.config=e.$brand=e.ZodIssueCode=void 0,e.setErrorMap=function(e){i.config({customError:e})},e.getErrorMap=function(){return i.config().customError}
const i=r(L)
e.ZodIssueCode={invalid_type:"invalid_type",too_big:"too_big",too_small:"too_small",invalid_format:"invalid_format",not_multiple_of:"not_multiple_of",unrecognized_keys:"unrecognized_keys",invalid_union:"invalid_union",invalid_key:"invalid_key",invalid_element:"invalid_element",invalid_value:"invalid_value",custom:"custom"}
var o,a=L
Object.defineProperty(e,"$brand",{enumerable:!0,get:function(){return a.$brand}}),Object.defineProperty(e,"config",{enumerable:!0,get:function(){return a.config}}),o||(e.ZodFirstPartyTypeKind=o={})})(Mn)
var Rn={},Ln=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),Fn=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),Bn=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var n in e)"default"!==n&&Object.prototype.hasOwnProperty.call(e,n)&&Ln(t,e,n)
return Fn(t,e),t}
Object.defineProperty(Rn,"__esModule",{value:!0}),Rn.string=function(e){return Vn._coercedString(Gn.ZodString,e)},Rn.number=function(e){return Vn._coercedNumber(Gn.ZodNumber,e)},Rn.boolean=function(e){return Vn._coercedBoolean(Gn.ZodBoolean,e)},Rn.bigint=function(e){return Vn._coercedBigint(Gn.ZodBigInt,e)},Rn.date=function(e){return Vn._coercedDate(Gn.ZodDate,e)}
const Vn=Bn(L),Gn=Bn(Cn())
function Jn(e){return void 0!==e.source}function Wn(e){return!Jn(e)}function Kn(e){if(null!=e&&e.email)return`mailto:${e.email}`}function Xn(e){const{nameIdentifier:t,...n}=e
return{...n,nameIdentifier:null==t?void 0:t.map((({nameIdentifierType:e,...t})=>({...t,naturalPersonNameIdentifierType:e})))}}function Hn(e,t){return{naturalPerson:e.naturalPerson?{...e.naturalPerson,name:Xn(e.naturalPerson.name)}:void 0,legalPerson:e.legalPerson,accountNumber:[t]}}(function(e){var t=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),n=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var r={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&t(r,e,i)
return n(r,e),r},i=S&&S.__exportStar||function(e,n){for(var r in e)"default"!==r&&!Object.prototype.hasOwnProperty.call(n,r)&&t(n,e,r)},o=S&&S.__importDefault||function(e){return e&&e.__esModule?e:{default:e}}
Object.defineProperty(e,"__esModule",{value:!0}),e.coerce=e.iso=e.ZodISODuration=e.ZodISOTime=e.ZodISODate=e.ZodISODateTime=e.locales=e.NEVER=e.util=e.TimePrecision=e.toJSONSchema=e.flattenError=e.formatError=e.prettifyError=e.treeifyError=e.regexes=e.clone=e.$brand=e.$input=e.$output=e.config=e.registry=e.globalRegistry=e.core=void 0,e.core=r(L),i(Cn(),e),i(hn,e),i(Pn,e),i(Sn,e),i(Mn,e)
const a=L,u=o(xe);(0,a.config)((0,u.default)())
var s=L
Object.defineProperty(e,"globalRegistry",{enumerable:!0,get:function(){return s.globalRegistry}}),Object.defineProperty(e,"registry",{enumerable:!0,get:function(){return s.registry}}),Object.defineProperty(e,"config",{enumerable:!0,get:function(){return s.config}}),Object.defineProperty(e,"$output",{enumerable:!0,get:function(){return s.$output}}),Object.defineProperty(e,"$input",{enumerable:!0,get:function(){return s.$input}}),Object.defineProperty(e,"$brand",{enumerable:!0,get:function(){return s.$brand}}),Object.defineProperty(e,"clone",{enumerable:!0,get:function(){return s.clone}}),Object.defineProperty(e,"regexes",{enumerable:!0,get:function(){return s.regexes}}),Object.defineProperty(e,"treeifyError",{enumerable:!0,get:function(){return s.treeifyError}}),Object.defineProperty(e,"prettifyError",{enumerable:!0,get:function(){return s.prettifyError}}),Object.defineProperty(e,"formatError",{enumerable:!0,get:function(){return s.formatError}}),Object.defineProperty(e,"flattenError",{enumerable:!0,get:function(){return s.flattenError}}),Object.defineProperty(e,"toJSONSchema",{enumerable:!0,get:function(){return s.toJSONSchema}}),Object.defineProperty(e,"TimePrecision",{enumerable:!0,get:function(){return s.TimePrecision}}),Object.defineProperty(e,"util",{enumerable:!0,get:function(){return s.util}}),Object.defineProperty(e,"NEVER",{enumerable:!0,get:function(){return s.NEVER}}),e.locales=r(ve)
var c=On()
Object.defineProperty(e,"ZodISODateTime",{enumerable:!0,get:function(){return c.ZodISODateTime}}),Object.defineProperty(e,"ZodISODate",{enumerable:!0,get:function(){return c.ZodISODate}}),Object.defineProperty(e,"ZodISOTime",{enumerable:!0,get:function(){return c.ZodISOTime}}),Object.defineProperty(e,"ZodISODuration",{enumerable:!0,get:function(){return c.ZodISODuration}}),e.iso=r(On()),e.coerce=r(Rn)})(R),function(e){var t=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),n=S&&S.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),r=S&&S.__importStar||function(e){if(e&&e.__esModule)return e
var r={}
if(null!=e)for(var i in e)"default"!==i&&Object.prototype.hasOwnProperty.call(e,i)&&t(r,e,i)
return n(r,e),r},i=S&&S.__exportStar||function(e,n){for(var r in e)"default"!==r&&!Object.prototype.hasOwnProperty.call(n,r)&&t(n,e,r)}
Object.defineProperty(e,"__esModule",{value:!0}),e.z=void 0
const o=r(R)
e.z=o,i(R,e),e.default=o}(M),function(e){Object.defineProperty(e,"__esModule",{value:!0}),e.QuoteMessageSchema=e.ExchangeMessageSchema=e.RevertMessageSchema=e.CancelMessageSchema=e.RejectMessageSchema=e.SettleMessageSchema=e.ConnectMessageSchema=e.AuthorizeMessageSchema=e.PaymentMessageSchema=e.TransferMessageSchema=e.CaptureSchema=e.EscrowSchema=e.QuoteSchema=e.ExchangeSchema=e.RevertSchema=e.CancelSchema=e.RejectSchema=e.SettleSchema=e.ConnectSchema=e.TransactionConstraintsSchema=e.AuthorizeSchema=e.PaymentSchema=e.TransferSchema=e.DIDCommReplySchema=e.DIDCommMessageSchema=e.AgentSchema=e.PartySchema=e.OrganizationSchema=e.PersonSchema=e.ParticipantSchema=e.TapMessageObjectSchema=e.JsonLdObjectSchema=e.SupportedAssetPricingSchema=e.AssetSchema=e.DTISchema=e.CategoryPurposeCodeSchema=e.PurposeCodeSchema=e.CurrencyCodeSchema=e.AmountSchema=e.SettlementAddressSchema=e.PayToURISchema=e.CAIP19Schema=e.CAIP10Schema=e.CAIP2Schema=e.UUIDSchema=e.ISO8601DateTimeSchema=e.TAPTypeSchema=e.TAPContextSchema=e.IRISchema=e.DIDSchema=void 0,e.validateTransactionConstraints=e.validateCaptureMessage=e.validateEscrowMessage=e.validateQuoteMessage=e.validateExchangeMessage=e.validateRevertMessage=e.validateCancelMessage=e.validateRejectMessage=e.validateSettleMessage=e.validateConnectMessage=e.validateAuthorizeMessage=e.validatePaymentMessage=e.validateTransferMessage=e.TAPMessageSchema=e.CaptureMessageSchema=e.EscrowMessageSchema=void 0,e.validateTAPMessage=function(t){return e.TAPMessageSchema.safeParse(t)},e.parseTAPMessage=function(t){return e.TAPMessageSchema.parse(t)},e.isTAPMessage=function(t){return e.TAPMessageSchema.safeParse(t).success}
const t=M
e.DIDSchema=t.z.string().regex(/^did:[a-z0-9]+:[a-zA-Z0-9._%-]+$/),e.IRISchema=t.z.string().regex(/^[a-zA-Z][a-zA-Z0-9+.-]*:.+$/),e.TAPContextSchema=t.z.literal("https://tap.rsvp/schema/1.0"),e.TAPTypeSchema=t.z.string().regex(/^https:\/\/tap\.rsvp\/schema\/1\.0#[A-Za-z]+$/),e.ISO8601DateTimeSchema=t.z.string().datetime(),e.UUIDSchema=t.z.string().uuid(),e.CAIP2Schema=t.z.string().regex(/^[a-z0-9]+:[a-zA-Z0-9._%-]+$/),e.CAIP10Schema=t.z.string().regex(/^[a-z0-9]+:[a-zA-Z0-9._%-]+:[a-zA-Z0-9._%-]+$/),e.CAIP19Schema=t.z.string().regex(/^[a-z0-9]+:[a-zA-Z0-9._%-]+\/[a-z0-9]+:[a-zA-Z0-9._%-]+$/),e.PayToURISchema=t.z.string().regex(/^payto:\/\/[a-zA-Z0-9._%-]+\/[a-zA-Z0-9._%-]+/),e.SettlementAddressSchema=t.z.union([e.CAIP10Schema,e.PayToURISchema]),e.AmountSchema=t.z.string().regex(/^\d+(\.\d+)?$/)
e.CurrencyCodeSchema=t.z.enum(["AED","AFN","ALL","AMD","ANG","AOA","ARS","AUD","AWG","AZN","BAM","BBD","BDT","BGN","BHD","BIF","BMD","BND","BOB","BRL","BSD","BTN","BWP","BYN","BZD","CAD","CDF","CHF","CLP","CNY","COP","CRC","CUP","CVE","CZK","DJF","DKK","DOP","DZD","EGP","ERN","ETB","EUR","FJD","FKP","GBP","GEL","GHS","GIP","GMD","GNF","GTQ","GYD","HKD","HNL","HRK","HTG","HUF","IDR","ILS","INR","IQD","IRR","ISK","JMD","JOD","JPY","KES","KGS","KHR","KMF","KPW","KRW","KWD","KYD","KZT","LAK","LBP","LKR","LRD","LSL","LYD","MAD","MDL","MGA","MKD","MMK","MNT","MOP","MRU","MUR","MVR","MWK","MXN","MYR","MZN","NAD","NGN","NIO","NOK","NPR","NZD","OMR","PAB","PEN","PGK","PHP","PKR","PLN","PYG","QAR","RON","RSD","RUB","RWF","SAR","SBD","SCR","SDG","SEK","SGD","SHP","SLL","SOS","SRD","SSP","STN","SVC","SYP","SZL","THB","TJS","TMT","TND","TOP","TRY","TTD","TWD","TZS","UAH","UGX","USD","UYU","UZS","VES","VND","VUV","WST","XAF","XCD","XOF","XPF","YER","ZAR","ZMW","ZWL"]),e.PurposeCodeSchema=t.z.enum(["ACCT","ADCS","ADMG","ADVA","AEMP","AGRT","AIRB","ALLW","ALMY","AMEX","ANNI","ANTS","AREN","AUCO","BBSC","BCDM","BCFG","BECH","BENE","BEXP","BFWD","BKDF","BKFE","BKFM","BKIP","BKPP","BLDM","BNET","BOCE","BOND","BONU","BUSB","CABD","CAEQ","CAFI","CASH","CBCR","CBFF","CBFR","CBLK","CBTV","CCHD","CCIR","CCPC","CCPM","CCRD","CCSM","CDBL","CDCB","CDCD","CDCS","CDDP","CDEP","CDOC","CDQC","CFDI","CFEE","CGDD","CHAR","CLPR","CMDT","COLL","COMC","COMM","COMP","COMT","CORT","COST","CPEN","CPKC","CPYR","CRDS","CRPR","CRSP","CRTL","CSDB","CSLP","CVCF","DBCR","DBTC","DCRD","DEBT","DEPD","DEPT","DERI","DICL","DIVD","DMEQ","DNTS","DSMT","DVPM","ECPG","ECPR","ECPU","EDUC","EFTC","EFTD","ELEC","ENRG","EPAY","EQPT","EQTS","EQUS","ESTX","ETUP","EXPT","EXTD","FACT","FAND","FCOL","FCPM","FEES","FERB","FIXI","FLCR","FNET","FORW","FREX","FUTR","FWBC","FWCC","FWLV","FWSB","FWSC","FXNT","GAFA","GAHO","GAMB","GASB","GDDS","GDSV","GFRP","GIFT","GOVI","GOVT","GSCB","GSTX","GVEA","GVEB","GVEC","GVED","GWLT","HEDG","HLRP","HLST","HLTC","HLTI","HREC","HSPC","HSTX","ICCP","ICRF","IDCP","IHRP","INPC","INPR","INSC","INSM","INSU","INTC","INTE","INTP","INTX","INVS","IPAY","IPCA","IPDO","IPEA","IPEC","IPEW","IPPS","IPRT","IPUW","IVPT","LBIN","LBRI","LCOL","LFEE","LICF","LIFI","LIMA","LMEQ","LMFI","LMRK","LOAN","LOAR","LOTT","LREB","LREV","LSFL","LTCF","MAFC","MARF","MARG","MBSB","MBSC","MCDM","MCFG","MDCS","MGCC","MGSC","MOMA","MSVC","MTUP","NETT","NITX","NOWS","NWCH","NWCM","OCCC","OCDM","OCFG","OFEE","OPBC","OPCC","OPSB","OPSC","OPTN","OTCD","OTHR","OTLC","PADD","PAYR","PCOM","PDEP","PEFC","PENO","PENS","PHON","PLDS","PLRF","POPE","PPTI","PRCP","PRME","PTSP","PTXP","RAPI","RCKE","RCPT","RDTX","REBT","REFU","RELG","RENT","REOD","REPO","RETL","RHBS","RIMB","RINP","RLWY","RMCO","ROYA","RPBC","RPCC","RPNT","RPSB","RPSC","RRBN","RRCT","RRTP","RVPM","RVPO","SALA","SASW","SAVG","SBSC","SCIE","SCIR","SCRP","SCVE","SECU","SEPI","SERV","SHBC","SHCC","SHSL","SLEB","SLOA","SLPI","SPLT","SPSP","SSBE","STDY","SUBS","SUPP","SWBC","SWCC","SWFP","SWPP","SWPT","SWRS","SWSB","SWSC","SWUF","TAXR","TAXS","TBAN","TBAS","TBBC","TBCC","TBIL","TCSC","TELI","TLRF","TLRR","TMPG","TPRI","TPRP","TRAD","TRCP","TREA","TRFD","TRNC","TRPT","TRVC","UBIL","UNIT","VATX","VIEW","VOST","WEBI","WHLD","WTER","ZABA"]),e.CategoryPurposeCodeSchema=t.z.enum(["BONU","CASH","CGWV","CIPC","CONC","CORT","CTDF","DCRD","DIVI","DVPM","EPAY","FCDT","FCIN","FCOL","GOVT","HEDG","ICCP","IDCP","INTC","INTE","LBOX","LOAN","OTHR","PENS","RPRE","RRCT","RVPM","SALA","SAVG","SECU","SSBE","SUPP","SWEP","TAXS","TOPG","TRAD","TREA","VATX"]),e.DTISchema=t.z.string().min(1),e.AssetSchema=t.z.union([e.CAIP19Schema,e.DTISchema,e.CurrencyCodeSchema]),e.SupportedAssetPricingSchema=t.z.object({asset:e.AssetSchema,amount:e.AmountSchema,expires:e.ISO8601DateTimeSchema.optional()}),e.JsonLdObjectSchema=t.z.object({"@context":t.z.union([e.IRISchema,t.z.record(t.z.string(),t.z.string())]).optional(),"@type":t.z.string()}),e.TapMessageObjectSchema=e.JsonLdObjectSchema.merge(t.z.object({"@context":t.z.union([e.TAPContextSchema,t.z.record(t.z.string(),e.IRISchema)]),"@type":t.z.string()})),e.ParticipantSchema=t.z.object({"@id":e.DIDSchema,"@type":t.z.string().optional(),name:t.z.string(),email:t.z.string().email().optional(),phone:t.z.string().optional(),url:t.z.string().url().optional()}),e.PersonSchema=e.ParticipantSchema.merge(t.z.object({"@type":t.z.literal("https://schema.org/Person").optional(),givenName:t.z.string().optional(),familyName:t.z.string().optional(),additionalName:t.z.string().optional(),birthDate:t.z.string().optional(),nationality:t.z.string().optional()})),e.OrganizationSchema=e.ParticipantSchema.merge(t.z.object({"@type":t.z.literal("https://schema.org/Organization").optional(),legalName:t.z.string().optional(),taxID:t.z.string().optional(),leiCode:t.z.string().optional(),address:t.z.object({streetAddress:t.z.string().optional(),addressLocality:t.z.string().optional(),addressRegion:t.z.string().optional(),postalCode:t.z.string().optional(),addressCountry:t.z.string().optional()}).optional()})),e.PartySchema=t.z.union([e.PersonSchema,e.OrganizationSchema]),e.AgentSchema=e.OrganizationSchema.partial().merge(t.z.object({"@id":e.DIDSchema,for:e.DIDSchema,role:t.z.string().optional(),policies:t.z.array(t.z.record(t.z.string(),t.z.unknown())).optional()})),e.DIDCommMessageSchema=t.z.object({id:e.UUIDSchema,type:e.TAPTypeSchema,from:e.DIDSchema,to:t.z.array(e.DIDSchema),created_time:t.z.number(),expires_time:t.z.number().optional(),body:t.z.record(t.z.string(),t.z.unknown())}),e.DIDCommReplySchema=e.DIDCommMessageSchema.merge(t.z.object({thid:e.UUIDSchema})),e.TransferSchema=e.TapMessageObjectSchema.merge(t.z.object({"@type":t.z.literal("Transfer"),asset:e.CAIP19Schema,amount:e.AmountSchema,originator:e.PartySchema,beneficiary:e.PartySchema,agents:t.z.array(e.AgentSchema),settlementAddress:e.SettlementAddressSchema.optional(),purposeCode:e.PurposeCodeSchema.optional(),reference:t.z.string().optional()})),e.PaymentSchema=e.TapMessageObjectSchema.merge(t.z.object({"@type":t.z.literal("Payment"),amount:e.AmountSchema,asset:e.AssetSchema.optional(),currency:e.CurrencyCodeSchema.optional(),supportedAssets:t.z.array(t.z.union([e.AssetSchema,e.SupportedAssetPricingSchema])).optional(),fallbackSettlementAddresses:t.z.array(e.SettlementAddressSchema).optional(),merchant:e.PartySchema,customer:e.PartySchema.optional(),agents:t.z.array(e.AgentSchema),expiry:e.ISO8601DateTimeSchema.optional(),purposeCode:e.PurposeCodeSchema.optional(),reference:t.z.string().optional(),invoiceId:t.z.string().optional()})).refine((e=>e.asset||e.currency),{message:"Either asset or currency must be provided"}),e.AuthorizeSchema=e.TapMessageObjectSchema.merge(t.z.object({"@type":t.z.literal("Authorize"),decision:t.z.enum(["approve","deny"]),reason:t.z.string().optional(),conditions:t.z.array(t.z.record(t.z.string(),t.z.unknown())).optional()})),e.TransactionConstraintsSchema=t.z.object({purposes:t.z.array(e.PurposeCodeSchema).optional(),categoryPurposes:t.z.array(e.CategoryPurposeCodeSchema).optional(),limits:t.z.object({per_transaction:e.AmountSchema.optional(),per_day:e.AmountSchema.optional(),per_week:e.AmountSchema.optional(),per_month:e.AmountSchema.optional(),per_year:e.AmountSchema.optional(),currency:e.CurrencyCodeSchema}).optional(),allowedBeneficiaries:t.z.array(e.PartySchema).optional(),allowedSettlementAddresses:t.z.array(e.CAIP10Schema).optional(),allowedAssets:t.z.array(e.CAIP19Schema).optional()}),e.ConnectSchema=e.TapMessageObjectSchema.merge(t.z.object({"@type":t.z.literal("Connect"),requester:e.PartySchema,principal:e.PartySchema,agents:t.z.array(e.AgentSchema),constraints:e.TransactionConstraintsSchema,expiry:e.ISO8601DateTimeSchema.optional(),agreement:t.z.string().url().optional()})),e.SettleSchema=e.TapMessageObjectSchema.merge(t.z.object({"@type":t.z.literal("Settle"),txHash:t.z.string(),blockHash:t.z.string().optional(),blockNumber:t.z.number().optional(),transactionIndex:t.z.number().optional(),gasUsed:t.z.string().optional(),effectiveGasPrice:t.z.string().optional()})),e.RejectSchema=e.TapMessageObjectSchema.merge(t.z.object({"@type":t.z.literal("Reject"),reason:t.z.string(),code:t.z.string().optional()})),e.CancelSchema=e.TapMessageObjectSchema.merge(t.z.object({"@type":t.z.literal("Cancel"),reason:t.z.string().optional()})),e.RevertSchema=e.TapMessageObjectSchema.merge(t.z.object({"@type":t.z.literal("Revert"),reason:t.z.string(),txHash:t.z.string().optional()})),e.ExchangeSchema=e.TapMessageObjectSchema.merge(t.z.object({"@type":t.z.literal("Exchange"),fromAssets:t.z.array(e.AssetSchema).min(1),toAssets:t.z.array(e.AssetSchema).min(1),fromAmount:e.AmountSchema.optional(),toAmount:e.AmountSchema.optional(),requester:e.PartySchema,provider:e.PartySchema.optional(),agents:t.z.array(e.AgentSchema).min(1),policies:t.z.array(t.z.record(t.z.string(),t.z.unknown())).optional()})).refine((e=>e.fromAmount||e.toAmount),{message:"Either fromAmount or toAmount must be provided"}),e.QuoteSchema=e.TapMessageObjectSchema.merge(t.z.object({"@type":t.z.literal("Quote"),fromAsset:e.AssetSchema,toAsset:e.AssetSchema,fromAmount:e.AmountSchema,toAmount:e.AmountSchema,provider:e.PartySchema,agents:t.z.array(e.AgentSchema).min(1),expiresAt:e.ISO8601DateTimeSchema})),e.EscrowSchema=e.TapMessageObjectSchema.merge(t.z.object({"@type":t.z.literal("Escrow"),asset:e.CAIP19Schema.optional(),currency:e.CurrencyCodeSchema.optional(),amount:e.AmountSchema,originator:e.PartySchema,beneficiary:e.PartySchema,expiry:e.ISO8601DateTimeSchema,agreement:t.z.string().url().optional(),agents:t.z.array(e.AgentSchema).min(1)})).refine((e=>e.asset||e.currency),{message:"Either asset or currency must be provided"}),e.CaptureSchema=e.TapMessageObjectSchema.merge(t.z.object({"@type":t.z.literal("Capture"),amount:e.AmountSchema.optional(),settlementAddress:e.SettlementAddressSchema.optional()})),e.TransferMessageSchema=e.DIDCommMessageSchema.merge(t.z.object({type:t.z.literal("https://tap.rsvp/schema/1.0#Transfer"),body:e.TransferSchema})),e.PaymentMessageSchema=e.DIDCommMessageSchema.merge(t.z.object({type:t.z.literal("https://tap.rsvp/schema/1.0#Payment"),body:e.PaymentSchema})),e.AuthorizeMessageSchema=e.DIDCommReplySchema.merge(t.z.object({type:t.z.literal("https://tap.rsvp/schema/1.0#Authorize"),body:e.AuthorizeSchema})),e.ConnectMessageSchema=e.DIDCommMessageSchema.merge(t.z.object({type:t.z.literal("https://tap.rsvp/schema/1.0#Connect"),body:e.ConnectSchema})),e.SettleMessageSchema=e.DIDCommReplySchema.merge(t.z.object({type:t.z.literal("https://tap.rsvp/schema/1.0#Settle"),body:e.SettleSchema})),e.RejectMessageSchema=e.DIDCommReplySchema.merge(t.z.object({type:t.z.literal("https://tap.rsvp/schema/1.0#Reject"),body:e.RejectSchema})),e.CancelMessageSchema=e.DIDCommReplySchema.merge(t.z.object({type:t.z.literal("https://tap.rsvp/schema/1.0#Cancel"),body:e.CancelSchema})),e.RevertMessageSchema=e.DIDCommReplySchema.merge(t.z.object({type:t.z.literal("https://tap.rsvp/schema/1.0#Revert"),body:e.RevertSchema})),e.ExchangeMessageSchema=e.DIDCommMessageSchema.merge(t.z.object({type:t.z.literal("https://tap.rsvp/schema/1.0#Exchange"),body:e.ExchangeSchema})),e.QuoteMessageSchema=e.DIDCommReplySchema.merge(t.z.object({type:t.z.literal("https://tap.rsvp/schema/1.0#Quote"),body:e.QuoteSchema})),e.EscrowMessageSchema=e.DIDCommMessageSchema.merge(t.z.object({type:t.z.literal("https://tap.rsvp/schema/1.0#Escrow"),body:e.EscrowSchema})),e.CaptureMessageSchema=e.DIDCommReplySchema.merge(t.z.object({type:t.z.literal("https://tap.rsvp/schema/1.0#Capture"),body:e.CaptureSchema})),e.TAPMessageSchema=t.z.discriminatedUnion("type",[e.TransferMessageSchema,e.PaymentMessageSchema,e.ExchangeMessageSchema,e.QuoteMessageSchema,e.EscrowMessageSchema,e.CaptureMessageSchema,e.AuthorizeMessageSchema,e.ConnectMessageSchema,e.SettleMessageSchema,e.RejectMessageSchema,e.CancelMessageSchema,e.RevertMessageSchema])
e.validateTransferMessage=t=>e.TransferMessageSchema.safeParse(t)
e.validatePaymentMessage=t=>e.PaymentMessageSchema.safeParse(t)
e.validateAuthorizeMessage=t=>e.AuthorizeMessageSchema.safeParse(t)
e.validateConnectMessage=t=>e.ConnectMessageSchema.safeParse(t)
e.validateSettleMessage=t=>e.SettleMessageSchema.safeParse(t)
e.validateRejectMessage=t=>e.RejectMessageSchema.safeParse(t)
e.validateCancelMessage=t=>e.CancelMessageSchema.safeParse(t)
e.validateRevertMessage=t=>e.RevertMessageSchema.safeParse(t)
e.validateExchangeMessage=t=>e.ExchangeMessageSchema.safeParse(t)
e.validateQuoteMessage=t=>e.QuoteMessageSchema.safeParse(t)
e.validateEscrowMessage=t=>e.EscrowMessageSchema.safeParse(t)
e.validateCaptureMessage=t=>e.CaptureMessageSchema.safeParse(t)
e.validateTransactionConstraints=t=>e.TransactionConstraintsSchema.safeParse(t)}(C),function(e){var t=S&&S.__createBinding||(Object.create?function(e,t,n,r){void 0===r&&(r=n)
var i=Object.getOwnPropertyDescriptor(t,n);(!i||("get"in i?!t.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,r,i)}:function(e,t,n,r){void 0===r&&(r=n),e[r]=t[n]}),n=S&&S.__exportStar||function(e,n){for(var r in e)"default"!==r&&!Object.prototype.hasOwnProperty.call(n,r)&&t(n,e,r)}
Object.defineProperty(e,"__esModule",{value:!0}),n(I,e),n(x,e),n(D,e),n(T,e),n(E,e),n(C,e)}(P)
const qn=[{addressType:"GEOG",addressLine:["1234 Main Street"],townName:"Unknown",country:"US"}]
function Yn(e,t="John Doe"){const{primaryIdentifier:n,secondaryIdentifier:r}=function(e){const t=e.trim()
if(!t)return{primaryIdentifier:"",secondaryIdentifier:""}
const n=t.split(/\s+/),r=n[n.length-1],i=n.slice(0,-1)
return{primaryIdentifier:r,secondaryIdentifier:i.length>0?i.join(" "):r}}(t),i={naturalPerson:{name:[{nameIdentifier:[{primaryIdentifier:n,...r?{secondaryIdentifier:r}:{},nameIdentifierType:"LEGL"}]}],geographicAddress:qn}}
return"originator"===e?{originatorPersons:[i],accountNumber:["1234567890"]}:{beneficiaryPersons:[i],accountNumber:["1234567890"]}}const Qn=e=>({...e,name:e.name?[e.name]:void 0}),er=e=>({...e,naturalPerson:e.naturalPerson?Qn(e.naturalPerson):void 0}),tr=({beneficiary:e,originator:t},n,r,i,o)=>{var a
{const t=e&&{...e,...i&&{accountNumber:[i]},beneficiaryPersons:null==(a=e.beneficiaryPersons)?void 0:a.map(er)}
if(r&&null!=t&&t.beneficiaryPersons){const e=function(e,t,n=["1234567890"]){const r=null==t?void 0:t.map((e=>{const t={...e}
return t.naturalPerson&&(t.naturalPerson={...t.naturalPerson,geographicAddress:qn}),t.legalPerson&&(t.legalPerson={...t.legalPerson,geographicAddress:qn}),t}))
return"originator"===e?{originatorPersons:r,accountNumber:n}:{beneficiaryPersons:r,accountNumber:n}}("originator",null==t?void 0:t.beneficiaryPersons)
return{beneficiary:{accountNumber:e.accountNumber,beneficiaryPersons:e.originatorPersons},originator:e}}return{beneficiary:t,originator:Yn("originator",n)}}}
function nr(e,t,n){var r,i
const o=n.originatorId,a=n.beneficiaryId,u=(null==n?void 0:n.referenceId)||t.transactionId||Math.random().toString(36).substring(2,15),s=[]
if(t.originatorVASPdid&&s.push({"@id":t.originatorVASPdid,for:o,role:"VASP"}),t.beneficiaryVASPdid&&s.push({"@id":t.beneficiaryVASPdid,for:a,role:"VASP"}),Wn(e)&&null!=(r=null==e?void 0:e.account)&&r.did&&s.push({"@id":e.account.did,for:t.beneficiaryVASPdid||a,role:"SettlementAddress"}),Jn(e)&&null!=e&&e.account&&(e.account.did&&s.push({"@id":e.account.did,for:t.originatorVASPdid||o,role:"SourceAddress"}),n.settlementAddress&&e.account.caip10)){const r=function(e){if(!P.CAIP10Schema.safeParse(e).success)throw new Error(`Invalid CAIP-10 format: "${e}". Expected format: {namespace}:{chainId}:{address}`)
const t=e.lastIndexOf(":")
return e.slice(0,t)}(e.account.caip10)
s.push({"@id":`did:pkh:${r}:${n.settlementAddress}`,for:t.beneficiaryVASPdid||a,role:"SettlementAddress"})}return{originator:{"@id":o},beneficiary:{"@id":a},asset:e.asset,amount:(null==(i=e.amountDecimal)?void 0:i.toString())||t.transactionAmount,agents:s,ref:u}}function rr(e,t,n){var r,o,a,u,s,c
if(Wn(e)){const u=n.beneficiaryId,s=(null==(r=e.counterparty)?void 0:r.type)===i.SELF&&n.originator?n.originator.originatorPerson:(null==(a=null==(o=t.beneficiary)?void 0:o.beneficiaryPersons)?void 0:a.map((e=>Hn(e,u))))||[]
return{ivms101:{originator:n.originator,beneficiary:{beneficiaryPerson:s}}}}const l=n.originatorId
return{ivms101:{originator:{originatorPerson:(null==(u=e.counterparty)?void 0:u.type)===i.SELF&&n.beneficiary?n.beneficiary.beneficiaryPerson:(null==(c=null==(s=t.originator)?void 0:s.originatorPersons)?void 0:c.map((e=>Hn(e,l))))||[]},beneficiary:n.beneficiary}}}function ir(){if(typeof crypto>"u")throw new Error("[Notabene/SDK] Web Crypto API is not available. A secure environment with crypto support is required (Node.js 16+ or a modern browser).")
return"function"==typeof crypto.randomUUID?crypto.randomUUID():"10000000-1000-4000-8000-100000000000".replace(/[018]/g,(e=>(+e^crypto.getRandomValues(new Uint8Array(1))[0]&15>>+e/4).toString(16)))}function or(e,t,n){var r,o
const a={...e}
let u
try{const e=function(e){if("string"!=typeof e)throw new $("JWTs must use Compact JWS serialization, JWT must be a string")
const{1:t,length:n}=e.split(".")
if(5===n)throw new $("Only JWTs using Compact JWS serialization can be decoded")
if(3!==n)throw new $("Invalid JWT")
if(!t)throw new $("JWTs must contain a payload")
let r,i
try{r=h(t)}catch{throw new $("Failed to base64url decode the payload")}try{i=JSON.parse(b.decode(r))}catch{throw new $("Failed to parse the decoded payload as JSON")}if(!O(i))throw new $("Invalid JWT Claims Set")
return i}(t)
u=null==e?void 0:e.sub}catch{}if(Wn(n)?(!a.originatorId&&u&&(a.originatorId=u),a.beneficiaryId||((null==(r=n.counterparty)?void 0:r.type)===i.SELF?a.beneficiaryId=a.originatorId:n.destination)):Jn(n)&&(!a.beneficiaryId&&u&&(a.beneficiaryId=u),a.originatorId||((null==(o=n.counterparty)?void 0:o.type)===i.SELF?a.originatorId=a.beneficiaryId:n.source)),!a.originatorId){const e=Wn(n)?n.customer:n.counterparty
a.originatorId=Kn(e)}if(!a.beneficiaryId){const e=Wn(n)?n.counterparty:n.customer
a.beneficiaryId=Kn(e)}return a.beneficiaryId||(console.warn("[Notabene/SDK] beneficiaryId not provided; falling back to a generated random identifier."),a.beneficiaryId=`urn:uuid:${ir()}`),a.originatorId||(console.warn("[Notabene/SDK] originatorId not provided; falling back to a generated random identifier."),a.originatorId=`urn:uuid:${ir()}`),a}async function ar(e,t){const n=JSON.stringify(e),r=new TextEncoder,i=t?cr(t):crypto.getRandomValues(new Uint8Array(32)),o=await crypto.subtle.importKey("raw",i,{name:"AES-GCM"},!1,["encrypt"]),a=crypto.getRandomValues(new Uint8Array(12)),u=await crypto.subtle.encrypt({name:"AES-GCM",iv:a},o,r.encode(n))
return{ciphertext:`${sr(a)}-${sr(u)}`,key:sr(i)}}async function ur({ciphertext:e,key:t}){const[n,r]=e.split("-"),i=new Uint8Array(atob(t).split("").map((e=>e.charCodeAt(0)))),o=cr(n),a=cr(r),u=await crypto.subtle.importKey("raw",i,{name:"AES-GCM"},!1,["decrypt"]),s=new TextDecoder,c=await crypto.subtle.decrypt({name:"AES-GCM",iv:new Uint8Array(o)},u,a)
return JSON.parse(s.decode(c))}function sr(e){const t=new Uint8Array(e)
let n=""
for(let r=0;r<t.length;r++)n+=String.fromCharCode(t[r])
return btoa(n)}function cr(e){const t=atob(e),n=new Uint8Array(t.length)
for(let r=0;r<t.length;r++)n[r]=t.charCodeAt(r)
return n}function lr(e,t){const n=e.trim().replace(/\/+$/,"")
let r
try{r=new URL(n)}catch{throw new Error(`Invalid ${t}: "${e}" is not a valid URL`)}if(!["http:","https:"].includes(r.protocol))throw new Error(`Invalid ${t}: "${e}" (must start with http:// or https://)`)
return n}e.AgentType=r,e.CMType=l,e.CodeVerificationStatus=s,e.ConnectionManager=class{constructor(e){n(this,"endpoint"),this.endpoint=e}async create(e,t){const n=await ar(e),r={metadata:t,sealed:n.ciphertext},i=await fetch(this.endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(r)})
if(!i.ok)throw new Error(`Failed to create connection: ${await i.text()}`)
const o=await i.json()
return{id:o.id,version:o.version,status:o.status,metadata:t,data:e,key:n.key}}async update(e,t,n,r,i){const o=await ar(t,i),a={sealed:o.ciphertext,version:n,status:r},u=await fetch(`${this.endpoint}/${e}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(a)})
if(!u.ok)throw new Error(`Failed to update connection: ${await u.text()}`)
const s=await u.json()
return{id:s.id,metadata:s.metadata,version:s.version,status:s.status,data:t,key:o.key}}async get(e,t){const n=await fetch(`${this.endpoint}/${e}`,{method:"GET"})
if(!n.ok)throw new Error(`Failed to get connection: ${await n.text()}`)
const r=await n.json(),i=r.sealed[r.sealed.length-1],o=await ur({ciphertext:i,key:t})
return{id:r.id,status:r.status,version:r.version,metadata:r.metadata,data:o,key:t}}async close(e){const t=await fetch(`${this.endpoint}/${e}`,{method:"DELETE"})
if(!t.ok)throw new Error(`Failed to close connection: ${await t.text()}`)}},e.EmbeddedComponent=y,e.ErrorIdentifierCode=d,e.HMType=f,e.IdentityVerificationMethod=u,e.PersonType=i,e.ProofStatus=p,e.ProofTypes=v,e.Status=o,e.VASPSearchControl=a,e.ValidationSections=c,e.WarningIdentifierCode=m,e.componentResponseToIVMS101=function(e,t,n={}){if(!e.ivms101)throw new Error("Invalid response: missing required ivms101 data")
const{value:r,ivms101:i}=e
return rr(r,i,or(n,t,r))},e.componentResponseToTxCreateRequest=function(e,t,n={}){const{value:r,txCreate:i,txUpdate:o}=e,a=Wn(r)?i:o
if(!a||!e.ivms101)throw new Error("Invalid response: missing required txCreate/txUpdate or ivms101 data")
return nr(r,a,or(n,t,r))},e.componentResponseToTxRequests=function(e,t,n={}){const{value:r,txCreate:i,txUpdate:o,ivms101:a,proof:u}=e,s=Wn(r)?i:o
if(!s||!a)throw new Error("Invalid response: missing required txCreate/txUpdate or ivms101 data")
const c=or(n,t,r)
return{createTx:nr(r,s,c),ivms101:rr(r,a,c),...u&&{confirmRelationship:{proof:u}}}},e.componentResponseToV1TxCreateRequest=function(e){var t
if(!e.txCreate||!e.ivms101)throw new Error("Invalid response: missing required txCreate or ivms101 data")
const{value:n,ivms101:r,proof:i,txCreate:o}=e
return function(e,t,n){var r,i
const{beneficiary:o,originator:a}=tr(n,null==(r=e.customer)?void 0:r.name,t.originatorEqualsBeneficiary,e.destination)
return{transactionAsset:t.transactionAsset,transactionAmount:t.transactionAmount,beneficiaryDid:null==(i=e.counterparty)?void 0:i.did,originatorVASPdid:t.originatorVASPdid,...t.beneficiaryVASPdid&&!t.beneficiaryProof?{beneficiaryVASPdid:t.beneficiaryVASPdid}:{},transactionBlockchainInfo:{...(null==a?void 0:a.accountNumber)&&{origin:a.accountNumber[0]},...e.destination&&{destination:e.destination}},...t.beneficiaryProof&&{beneficiaryProof:t.beneficiaryProof},...o&&{beneficiary:o},...a&&{originator:a},...t.originatorEqualsBeneficiary&&{originatorEqualsBeneficiary:t.originatorEqualsBeneficiary}}}({destination:(null==n?void 0:n.destination)||"",counterparty:(null==n?void 0:n.counterparty)||{},agent:null==n?void 0:n.agent,account:null==n?void 0:n.account,proof:i,asset:(null==n?void 0:n.asset)||("string"==typeof o.transactionAsset?o.transactionAsset:null==(t=o.transactionAsset)?void 0:t.caip19)||"",amountDecimal:(null==n?void 0:n.amountDecimal)??o.transactionAmount??0,customer:null==n?void 0:n.customer},o,r)},e.decodeFragmentToObject=function(e){const t=e.slice(1)
return t?t.split("&").filter(Boolean).reduce(((e,t)=>{const[n,r]=t.split("=")
return n&&(e[decodeURIComponent(n)]=r?decodeURIComponent(r):""),e}),{}):{}},e.default=class{constructor(e){n(this,"nodeUrl"),n(this,"authToken"),n(this,"uxUrl"),n(this,"theme"),n(this,"locale"),this.uxUrl=lr(e.uxUrl||"https://connect.notabene.id","uxUrl"),this.nodeUrl=e.nodeUrl?lr(e.nodeUrl,"nodeUrl"):void 0,this.authToken=e.authToken,this.theme=e.theme,this.locale=e.locale}componentUrl(e,t,n,r){const i=new URL(this.uxUrl)
i.pathname=e
const o=function(e){return Object.entries(e).map((([e,t])=>{if(null!=t)return`${encodeURIComponent(e)}=${encodeURIComponent("object"==typeof t?JSON.stringify(t):String(t))}`})).filter((e=>void 0!==e)).join("&")}({authToken:this.authToken,value:t,configuration:n})
return i.hash=o,this.nodeUrl&&i.searchParams.set("nodeUrl",this.nodeUrl),this.theme&&i.searchParams.set("theme",JSON.stringify(this.theme)),this.locale&&i.searchParams.set("locale",this.locale),r&&(r.callback&&i.searchParams.set("callback_url",r.callback),r.redirectUri&&i.searchParams.set("redirect_uri",r.redirectUri)),i.toString()}createComponent(e,t,n,r){return new y(this.componentUrl(e,t,n,r),t,n)}createWithdrawalAssist(e,t,n){return this.createComponent("withdrawal-assist",e,t,n)}createConnectWallet(e,t,n){return this.createComponent("connect",e,t,n)}createDepositRequest(e,t,n){return this.createComponent("deposit-request",e,t,n)}createInvoiceReader(){return this.createComponent("flow-link/invoice-reader",{})}createDepositAssist(e,t,n){return this.createComponent("deposit-assist",e,t,n)}},e.getRefreshResult=async function(e){const t=await fetch(e.url,{method:"GET"})
if(!t.ok)throw new Error(`Failed to get connection: ${await t.text()}`)
const n=await t.json()
if(!(n.id&&n.metadata&&n.status&&n.sealed))throw new Error("Data missing from server response")
const r={id:n.id,metadata:n.metadata,status:n.status}
if("closed"===n.status)return r
const i=n.sealed[n.sealed.length-1],o=await ur({ciphertext:i,key:e.key})
return"completed"===n.status?{...r,result:o.result}:{...r,tx:o.tx}},Object.defineProperty(e,"__esModule",{value:!0})}))
