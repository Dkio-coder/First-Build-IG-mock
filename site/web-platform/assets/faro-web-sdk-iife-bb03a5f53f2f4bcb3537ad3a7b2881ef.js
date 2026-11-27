var GrafanaFaroWebSdk=function(e){"use strict"
function t(e,t){return typeof e===t}function n(e,t){return Object.prototype.toString.call(e)===`[object ${t}]`}function i(e,t){try{return e instanceof t}catch(e){return!1}}const r=e=>t(e,"null"),o=e=>t(e,"string"),s=e=>t(e,"number")&&!isNaN(e)||t(e,"bigint"),a=e=>!r(e)&&t(e,"object"),u=e=>t(e,"function"),l=e=>n(e,"Array"),c=e=>!a(e)&&!u(e),d="undefined"!=typeof Event,f=e=>d&&i(e,Event),p="undefined"!=typeof Error,m=e=>p&&i(e,Error),g=e=>n(e,"ErrorEvent"),v=e=>n(e,"DOMError"),h=e=>n(e,"DOMException"),b="undefined"!=typeof Element,w="undefined"!=typeof Map
function y(e){return null==e||(l(e)||o(e)?0===e.length:!!a(e)&&0===Object.keys(e).length)}function S(e,n){if(e===n)return!0
if(t(e,"number")&&isNaN(e))return t(n,"number")&&isNaN(n)
const i=l(e),r=l(n)
if(i!==r)return!1
if(i&&r){const t=e.length
if(t!==n.length)return!1
for(let i=t;0!=i--;)if(!S(e[i],n[i]))return!1
return!0}const o=a(e),s=a(n)
if(o!==s)return!1
if(e&&n&&o&&s){const t=Object.keys(e),i=Object.keys(n)
if(t.length!==i.length)return!1
for(let e of t)if(!i.includes(e))return!1
for(let r of t)if(!S(e[r],n[r]))return!1
return!0}return!1}function E(){return Date.now()}function T(){return(new Date).toISOString()}function I(e){return new Date(e).toISOString()}var k
e.LogLevel=void 0,(k=e.LogLevel||(e.LogLevel={})).TRACE="trace",k.DEBUG="debug",k.INFO="info",k.LOG="log",k.WARN="warn",k.ERROR="error"
const x=e.LogLevel.LOG,O=[e.LogLevel.TRACE,e.LogLevel.DEBUG,e.LogLevel.INFO,e.LogLevel.LOG,e.LogLevel.WARN,e.LogLevel.ERROR]
function L(){}function C(e){const{size:t,concurrency:n}=e,i=[]
let r=0
const o=()=>{if(r<n&&i.length){const{producer:e,resolve:t,reject:n}=i.shift()
r++,e().then((e=>{r--,o(),t(e)}),(e=>{r--,o(),n(e)}))}}
return{add:e=>{if(i.length+r>=t)throw new Error("Task buffer full")
return new Promise(((t,n)=>{i.push({producer:e,resolve:t,reject:n}),o()}))}}}const P="abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789"
function N(e=10){return Array.from(Array(e)).map((()=>P[Math.floor(Math.random()*P.length)])).join("")}const _="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof self?self:void 0
function M(e={}){return JSON.stringify(null!=e?e:{},function(){const e=new WeakSet
return function(t,n){if(a(n)&&null!==n){if(e.has(n))return null
e.add(n)}return n}}())}function A(e={}){const t={}
for(const[n,i]of Object.entries(e))t[n]=a(i)&&null!==i?M(i):String(i)
return t}class j{constructor(e,t){var n,i
this.signalBuffer=[],this.itemLimit=null!==(n=null==t?void 0:t.itemLimit)&&void 0!==n?n:50,this.sendTimeout=null!==(i=null==t?void 0:t.sendTimeout)&&void 0!==i?i:250,this.paused=(null==t?void 0:t.paused)||!1,this.sendFn=e,this.flushInterval=-1,this.paused||this.start(),document.addEventListener("visibilitychange",(()=>{"hidden"===document.visibilityState&&this.flush()}))}addItem(e){this.paused||(this.signalBuffer.push(e),this.signalBuffer.length>=this.itemLimit&&this.flush())}start(){this.paused=!1,this.sendTimeout>0&&(this.flushInterval=window.setInterval((()=>this.flush()),this.sendTimeout))}pause(){this.paused=!0,clearInterval(this.flushInterval)}groupItems(e){const t=new Map
return e.forEach((e=>{const n=JSON.stringify(e.meta)
let i=t.get(n)
i=void 0===i?[e]:[...i,e],t.set(n,i)})),Array.from(t.values())}flush(){this.paused||0===this.signalBuffer.length||(this.groupItems(this.signalBuffer).forEach(this.sendFn),this.signalBuffer=[])}}var D
e.TransportItemType=void 0,(D=e.TransportItemType||(e.TransportItemType={})).EXCEPTION="exception",D.LOG="log",D.MEASUREMENT="measurement",D.TRACE="trace",D.EVENT="event"
const R={[e.TransportItemType.EXCEPTION]:"exceptions",[e.TransportItemType.LOG]:"logs",[e.TransportItemType.MEASUREMENT]:"measurements",[e.TransportItemType.TRACE]:"traces",[e.TransportItemType.EVENT]:"events"}
function U(t){return n=>{if(n.type===e.TransportItemType.EXCEPTION&&n.payload){const e=n.payload,i=`${e.type}: ${e.value}`
if(function(e,t){return e.some((e=>o(e)?t.includes(e):!!t.match(e)))}(t,i))return null}return n}}var F
e.InternalLoggerLevel=void 0,(F=e.InternalLoggerLevel||(e.InternalLoggerLevel={}))[F.OFF=0]="OFF",F[F.ERROR=1]="ERROR",F[F.WARN=2]="WARN",F[F.INFO=3]="INFO",F[F.VERBOSE=4]="VERBOSE"
const B={debug:L,error:L,info:L,prefix:"Faro",warn:L},z=e.InternalLoggerLevel.ERROR,V=Object.assign({},console)
let $=V
function q(t=V,n=z){const i=B
return n>e.InternalLoggerLevel.OFF&&(i.error=n>=e.InternalLoggerLevel.ERROR?function(...e){t.error(`${i.prefix}\n`,...e)}:L,i.warn=n>=e.InternalLoggerLevel.WARN?function(...e){t.warn(`${i.prefix}\n`,...e)}:L,i.info=n>=e.InternalLoggerLevel.INFO?function(...e){t.info(`${i.prefix}\n`,...e)}:L,i.debug=n>=e.InternalLoggerLevel.VERBOSE?function(...e){t.debug(`${i.prefix}\n`,...e)}:L),i}let G=B
class H{constructor(){this.unpatchedConsole=V,this.internalLogger=B,this.config={},this.metas={}}logDebug(...e){this.internalLogger.debug(`${this.name}\n`,...e)}logInfo(...e){this.internalLogger.info(`${this.name}\n`,...e)}logWarn(...e){this.internalLogger.warn(`${this.name}\n`,...e)}logError(...e){this.internalLogger.error(`${this.name}\n`,...e)}}class W extends H{isBatched(){return!1}getIgnoreUrls(){return[]}}function K(e,t){var n,i
if(void 0===t)return e
if(void 0===e)return{resourceSpans:t}
const r=null===(n=e.resourceSpans)||void 0===n?void 0:n[0]
if(void 0===r)return e
const o=(null==r?void 0:r.scopeSpans)||[],s=(null===(i=null==t?void 0:t[0])||void 0===i?void 0:i.scopeSpans)||[]
return Object.assign(Object.assign({},e),{resourceSpans:[Object.assign(Object.assign({},r),{scopeSpans:[...o,...s]})]})}function X(t){let n={meta:{}}
return void 0!==t[0]&&(n.meta=t[0].meta),t.forEach((t=>{switch(t.type){case e.TransportItemType.LOG:case e.TransportItemType.EVENT:case e.TransportItemType.EXCEPTION:case e.TransportItemType.MEASUREMENT:const i=R[t.type],r=n[i]
n=Object.assign(Object.assign({},n),{[i]:void 0===r?[t.payload]:[...r,t.payload]})
break
case e.TransportItemType.TRACE:n=Object.assign(Object.assign({},n),{traces:K(n.traces,t.payload.resourceSpans)})}})),n}const J="Error",Z=e=>e.map((e=>a(e)?M(e):String(e))).join(" ")
let Y
function Q(e){let t=e.cause
return m(t)?t=e.cause.toString():null!==t&&(a(e.cause)||l(e.cause))?t=M(e.cause):null!=t&&(t=e.cause.toString()),null==t?{}:{cause:t}}const ee=e=>e.map((e=>{try{return String(e)}catch(e){return""}})).join(" ")
function te(t,n,i,s,a){n.debug("Initializing API")
const u=function(t,n,i,r,o){let s
return n.debug("Initializing traces API"),{getOTEL:()=>s,getTraceContext:()=>{const e=null==s?void 0:s.trace.getSpanContext(s.context.active())
return e?{trace_id:e.traceId,span_id:e.spanId}:void 0},initOTEL:(e,t)=>{n.debug("Initializing OpenTelemetry"),s={trace:e,context:t}},isOTELInitialized:()=>!!s,pushTraces:t=>{try{const i={type:e.TransportItemType.TRACE,payload:t,meta:r.value}
n.debug("Pushing trace\n",i),o.execute(i)}catch(e){n.error("Error pushing trace\n",e)}}}}(0,n,0,s,a)
return Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},u),function(t,n,i,o,s,a){var u
n.debug("Initializing exceptions API")
let l=null
Y=null!==(u=i.parseStacktrace)&&void 0!==u?u:Y
const c=e=>{n.debug("Changing stacktrace parser"),Y=null!=e?e:Y}
return c(i.parseStacktrace),{changeStacktraceParser:c,getStacktraceParser:()=>Y,pushError:(t,{skipDedupe:u,stackFrames:c,type:d,context:f,spanContext:p,timestampOverwriteMs:m}={})=>{d=d||t.name||J
const g={meta:o.value,payload:{type:d,value:t.message,timestamp:m?I(m):T(),trace:p?{trace_id:p.traceId,span_id:p.spanId}:a.getTraceContext(),context:A(Object.assign(Object.assign({},Q(t)),null!=f?f:{}))},type:e.TransportItemType.EXCEPTION};(null==(c=null!=c?c:t.stack?null==Y?void 0:Y(t).frames:void 0)?void 0:c.length)&&(g.payload.stacktrace={frames:c})
const v={type:g.payload.type,value:g.payload.value,stackTrace:g.payload.stacktrace,context:g.payload.context}
u||!i.dedupe||r(l)||!S(v,l)?(l=v,n.debug("Pushing exception\n",g),s.execute(g)):n.debug("Skipping error push because it is the same as the last one\n",g.payload)}}}(0,n,i,s,a,u)),function(e,t,n,i){let r,s,a,u
t.debug("Initializing meta API")
const l=e=>{s&&i.remove(s),s={user:e},i.add(s)},c=(e,t)=>{const n=null==t?void 0:t.overrides
r&&i.remove(r),r={session:Object.assign(Object.assign({},y(e)?void 0:e),n?{overrides:n}:{})},i.add(r)},d=()=>i.value.session,f=()=>i.value.page
return{setUser:l,resetUser:l,setSession:c,resetSession:c,getSession:d,setView:(e,t)=>{var n
if((null==t?void 0:t.overrides)&&c(d(),{overrides:t.overrides}),(null===(n=null==a?void 0:a.view)||void 0===n?void 0:n.name)===(null==e?void 0:e.name))return
const r=a
a={view:e},i.add(a),r&&i.remove(r)},getView:()=>i.value.view,setPage:e=>{var t
const n=o(e)?Object.assign(Object.assign({},null!==(t=null==u?void 0:u.page)&&void 0!==t?t:f()),{id:e}):e
u&&i.remove(u),u={page:n},i.add(u)},getPage:f}}(0,n,0,s)),function(t,n,i,o,s,a){var u
n.debug("Initializing logs API")
let l=null
const c=null!==(u=i.logArgsSerializer)&&void 0!==u?u:ee
return{pushLog:(t,{context:u,level:d,skipDedupe:f,spanContext:p,timestampOverwriteMs:m}={})=>{try{const g={type:e.TransportItemType.LOG,payload:{message:c(t),level:null!=d?d:x,context:A(u),timestamp:m?I(m):T(),trace:p?{trace_id:p.traceId,span_id:p.spanId}:a.getTraceContext()},meta:o.value},v={message:g.payload.message,level:g.payload.level,context:g.payload.context}
if(!f&&i.dedupe&&!r(l)&&S(v,l))return void n.debug("Skipping log push because it is the same as the last one\n",g.payload)
l=v,n.debug("Pushing log\n",g),s.execute(g)}catch(e){n.error("Error pushing log\n",e)}}}}(0,n,i,s,a,u)),function(t,n,i,o,s,a){n.debug("Initializing measurements API")
let u=null
return{pushMeasurement:(t,{skipDedupe:l,context:c,spanContext:d,timestampOverwriteMs:f}={})=>{try{const p={type:e.TransportItemType.MEASUREMENT,payload:Object.assign(Object.assign({},t),{trace:d?{trace_id:d.traceId,span_id:d.spanId}:a.getTraceContext(),timestamp:f?I(f):T(),context:A(c)}),meta:o.value},m={type:p.payload.type,values:p.payload.values,context:p.payload.context}
if(!l&&i.dedupe&&!r(u)&&S(m,u))return void n.debug("Skipping measurement push because it is the same as the last one\n",p.payload)
u=m,n.debug("Pushing measurement\n",p),s.execute(p)}catch(e){n.error("Error pushing measurement\n",e)}}}}(0,n,i,s,a,u)),function(t,n,i,o,s,a){let u=null
return{pushEvent:(t,l,c,{skipDedupe:d,spanContext:f,timestampOverwriteMs:p}={})=>{try{const m={meta:o.value,payload:{name:t,domain:null!=c?c:i.eventDomain,attributes:A(l),timestamp:p?I(p):T(),trace:f?{trace_id:f.traceId,span_id:f.spanId}:a.getTraceContext()},type:e.TransportItemType.EVENT},g={name:m.payload.name,attributes:m.payload.attributes,domain:m.payload.domain}
if(!d&&i.dedupe&&!r(u)&&S(g,u))return void n.debug("Skipping event push because it is the same as the last one\n",m.payload)
u=g,n.debug("Pushing event\n",m),s.execute(m)}catch(e){n.error("Error pushing event",e)}}}}(0,n,i,s,a,u))}class ne extends H{constructor(){super(...arguments),this.api={},this.transports={}}}const ie="1.13.3",re="_faroInternal"
function oe(e){e.config.isolate?e.internalLogger.debug("Skipping registering internal Faro instance on global object"):(e.internalLogger.debug("Registering internal Faro instance on global object"),Object.defineProperty(_,re,{configurable:!1,enumerable:!1,writable:!1,value:e}))}function se(){return re in _}function ae(t,n,i,r,o,s,a){return n.debug("Initializing Faro"),e.faro={api:s,config:i,instrumentations:a,internalLogger:n,metas:r,pause:o.pause,transports:o,unpatchedConsole:t,unpause:o.unpause},oe(e.faro),function(e){if(e.config.preventGlobalExposure)e.internalLogger.debug("Skipping registering public Faro instance in the global scope")
else{if(e.internalLogger.debug(`Registering public faro reference in the global scope using "${e.config.globalObjectKey}" key`),e.config.globalObjectKey in _)return void e.internalLogger.warn(`Skipping global registration due to key "${e.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`)
Object.defineProperty(_,e.config.globalObjectKey,{configurable:!1,writable:!1,value:e})}}(e.faro),e.faro}function ue(e){const t=function(e){var t
return $=null!==(t=e.unpatchedConsole)&&void 0!==t?t:$,$}(e),n=function(e,t){return G=q(e,t.internalLoggerLevel),G}(t,e)
if(se()&&!e.isolate)return void n.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property')
n.debug("Initializing")
const i=function(e,t){let n=[],i=[]
const r=()=>n.reduce(((e,t)=>Object.assign(e,u(t)?t():t)),{}),o=()=>{if(i.length){const e=r()
i.forEach((t=>t(e)))}}
return{add:(...e)=>{t.debug("Adding metas\n",e),n.push(...e),o()},remove:(...e)=>{t.debug("Removing metas\n",e),n=n.filter((t=>!e.includes(t))),o()},addListener:e=>{t.debug("Adding metas listener\n",e),i.push(e)},removeListener:e=>{t.debug("Removing metas listener\n",e),i=i.filter((t=>t!==e))},get value(){return r()}}}(0,n),r=function(e,t,n,i){var r
t.debug("Initializing transports")
const o=[]
let s=n.paused,a=[]
const u=e=>{let t=e
for(const n of a){const e=t.map(n).filter(Boolean)
if(0===e.length)return[]
t=e}return t}
let l
return(null===(r=n.batching)||void 0===r?void 0:r.enabled)&&(l=new j((e=>{const n=u(e)
if(0!==n.length)for(const i of o)t.debug(`Transporting item using ${i.name}\n`,n),i.isBatched()&&i.send(n)}),{sendTimeout:n.batching.sendTimeout,itemLimit:n.batching.itemLimit,paused:s})),{add:(...r)=>{t.debug("Adding transports"),r.forEach((r=>{t.debug(`Adding "${r.name}" transport`),o.some((e=>e===r))?t.warn(`Transport ${r.name} is already added`):(r.unpatchedConsole=e,r.internalLogger=t,r.config=n,r.metas=i,o.push(r))}))},addBeforeSendHooks:(...e)=>{t.debug("Adding beforeSendHooks\n",a),e.forEach((e=>{e&&a.push(e)}))},addIgnoreErrorsPatterns:(...e)=>{t.debug("Adding ignoreErrorsPatterns\n",e),e.forEach((e=>{e&&a.push(U(e))}))},getBeforeSendHooks:()=>[...a],execute:e=>{var i
s||((null===(i=n.batching)||void 0===i?void 0:i.enabled)&&(null==l||l.addItem(e)),(e=>{var i,r
if((null===(i=n.batching)||void 0===i?void 0:i.enabled)&&o.every((e=>e.isBatched())))return
const[s]=u([e])
if(void 0!==s)for(const a of o)t.debug(`Transporting item using ${a.name}\n`,s),a.isBatched()?(null===(r=n.batching)||void 0===r?void 0:r.enabled)||a.send([s]):a.send(s)})(e))},isPaused:()=>s,pause:()=>{t.debug("Pausing transports"),null==l||l.pause(),s=!0},remove:(...e)=>{t.debug("Removing transports"),e.forEach((e=>{t.debug(`Removing "${e.name}" transport`)
const n=o.indexOf(e);-1!==n?o.splice(n,1):t.warn(`Transport "${e.name}" is not added`)}))},removeBeforeSendHooks:(...e)=>{a.filter((t=>!e.includes(t)))},get transports(){return[...o]},unpause:()=>{t.debug("Unpausing transports"),null==l||l.start(),s=!1}}}(t,n,e,i),o=te(0,n,e,i,r),s=function(e,t,n,i,r,o){t.debug("Initializing instrumentations")
const s=[]
return{add:(...a)=>{t.debug("Adding instrumentations"),a.forEach((a=>{t.debug(`Adding "${a.name}" instrumentation`),s.some((e=>e.name===a.name))?t.warn(`Instrumentation ${a.name} is already added`):(a.unpatchedConsole=e,a.internalLogger=t,a.config=n,a.metas=i,a.transports=r,a.api=o,s.push(a),a.initialize())}))},get instrumentations(){return[...s]},remove:(...e)=>{t.debug("Removing instrumentations"),e.forEach((e=>{var n,i
t.debug(`Removing "${e.name}" instrumentation`)
const r=s.reduce(((t,n,i)=>null===t&&n.name===e.name?i:null),null)
r?(null===(i=(n=s[r]).destroy)||void 0===i||i.call(n),s.splice(r,1)):t.warn(`Instrumentation "${e.name}" is not added`)}))}}}(t,n,e,i,r,o),a=ae(t,n,e,i,r,o,s)
return function(e){var t,n
const i={sdk:{version:ie},app:{bundleId:e.config.app.name&&(r=e.config.app.name,null==_?void 0:_[`__faroBundleId_${r}`])}}
var r
const o=null===(t=e.config.sessionTracking)||void 0===t?void 0:t.session
o&&e.api.setSession(o),e.config.app&&(i.app=Object.assign(Object.assign({},e.config.app),i.app)),e.config.user&&(i.user=e.config.user),e.config.view&&(i.view=e.config.view),e.metas.add(i,...null!==(n=e.config.metas)&&void 0!==n?n:[])}(a),function(e){e.transports.add(...e.config.transports),e.transports.addBeforeSendHooks(e.config.beforeSend),e.transports.addIgnoreErrorsPatterns(e.config.ignoreErrors)}(a),function(e){e.instrumentations.add(...e.config.instrumentations)}(a),a}e.faro={}
const le="faro",ce={enabled:!0,sendTimeout:250,itemLimit:50},de="view_changed",fe="session_start",pe="session_resume",me="session_extend",ge="unknown"
var ve,he={exports:{}},be=he.exports,we=(ve||(ve=1,function(e,t){!function(n,i){var r="function",o="undefined",s="object",a="string",u="major",l="model",c="name",d="type",f="vendor",p="version",m="architecture",g="console",v="mobile",h="tablet",b="smarttv",w="wearable",y="embedded",S="Amazon",E="Apple",T="ASUS",I="BlackBerry",k="Browser",x="Chrome",O="Firefox",L="Google",C="Huawei",P="LG",N="Microsoft",_="Motorola",M="Opera",A="Samsung",j="Sharp",D="Sony",R="Xiaomi",U="Zebra",F="Facebook",B="Chromium OS",z="Mac OS",V=" Browser",$=function(e){for(var t={},n=0;n<e.length;n++)t[e[n].toUpperCase()]=e[n]
return t},q=function(e,t){return typeof e===a&&-1!==G(t).indexOf(G(e))},G=function(e){return e.toLowerCase()},H=function(e,t){if(typeof e===a)return e=e.replace(/^\s\s*/,""),typeof t===o?e:e.substring(0,500)},W=function(e,t){for(var n,o,a,u,l,c,d=0;d<t.length&&!l;){var f=t[d],p=t[d+1]
for(n=o=0;n<f.length&&!l&&f[n];)if(l=f[n++].exec(e))for(a=0;a<p.length;a++)c=l[++o],typeof(u=p[a])===s&&u.length>0?2===u.length?typeof u[1]==r?this[u[0]]=u[1].call(this,c):this[u[0]]=u[1]:3===u.length?typeof u[1]!==r||u[1].exec&&u[1].test?this[u[0]]=c?c.replace(u[1],u[2]):i:this[u[0]]=c?u[1].call(this,c,u[2]):i:4===u.length&&(this[u[0]]=c?u[3].call(this,c.replace(u[1],u[2])):i):this[u]=c||i
d+=2}},K=function(e,t){for(var n in t)if(typeof t[n]===s&&t[n].length>0){for(var r=0;r<t[n].length;r++)if(q(t[n][r],e))return"?"===n?i:n}else if(q(t[n],e))return"?"===n?i:n
return t.hasOwnProperty("*")?t["*"]:e},X={ME:"4.90","NT 3.11":"NT3.51","NT 4.0":"NT4.0",2e3:"NT 5.0",XP:["NT 5.1","NT 5.2"],Vista:"NT 6.0",7:"NT 6.1",8:"NT 6.2",8.1:"NT 6.3",10:["NT 6.4","NT 10.0"],RT:"ARM"},J={browser:[[/\b(?:crmo|crios)\/([\w\.]+)/i],[p,[c,"Chrome"]],[/edg(?:e|ios|a)?\/([\w\.]+)/i],[p,[c,"Edge"]],[/(opera mini)\/([-\w\.]+)/i,/(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i,/(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],[c,p],[/opios[\/ ]+([\w\.]+)/i],[p,[c,M+" Mini"]],[/\bop(?:rg)?x\/([\w\.]+)/i],[p,[c,M+" GX"]],[/\bopr\/([\w\.]+)/i],[p,[c,M]],[/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],[p,[c,"Baidu"]],[/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],[p,[c,"Maxthon"]],[/(kindle)\/([\w\.]+)/i,/(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i,/(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i,/(?:ms|\()(ie) ([\w\.]+)/i,/(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i,/(heytap|ovi|115)browser\/([\d\.]+)/i,/(weibo)__([\d\.]+)/i],[c,p],[/quark(?:pc)?\/([-\w\.]+)/i],[p,[c,"Quark"]],[/\bddg\/([\w\.]+)/i],[p,[c,"DuckDuckGo"]],[/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],[p,[c,"UC"+k]],[/microm.+\bqbcore\/([\w\.]+)/i,/\bqbcore\/([\w\.]+).+microm/i,/micromessenger\/([\w\.]+)/i],[p,[c,"WeChat"]],[/konqueror\/([\w\.]+)/i],[p,[c,"Konqueror"]],[/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],[p,[c,"IE"]],[/ya(?:search)?browser\/([\w\.]+)/i],[p,[c,"Yandex"]],[/slbrowser\/([\w\.]+)/i],[p,[c,"Smart Lenovo "+k]],[/(avast|avg)\/([\w\.]+)/i],[[c,/(.+)/,"$1 Secure "+k],p],[/\bfocus\/([\w\.]+)/i],[p,[c,O+" Focus"]],[/\bopt\/([\w\.]+)/i],[p,[c,M+" Touch"]],[/coc_coc\w+\/([\w\.]+)/i],[p,[c,"Coc Coc"]],[/dolfin\/([\w\.]+)/i],[p,[c,"Dolphin"]],[/coast\/([\w\.]+)/i],[p,[c,M+" Coast"]],[/miuibrowser\/([\w\.]+)/i],[p,[c,"MIUI"+V]],[/fxios\/([\w\.-]+)/i],[p,[c,O]],[/\bqihoobrowser\/?([\w\.]*)/i],[p,[c,"360"]],[/\b(qq)\/([\w\.]+)/i],[[c,/(.+)/,"$1Browser"],p],[/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],[[c,/(.+)/,"$1"+V],p],[/samsungbrowser\/([\w\.]+)/i],[p,[c,A+" Internet"]],[/metasr[\/ ]?([\d\.]+)/i],[p,[c,"Sogou Explorer"]],[/(sogou)mo\w+\/([\d\.]+)/i],[[c,"Sogou Mobile"],p],[/(electron)\/([\w\.]+) safari/i,/(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i,/m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],[c,p],[/(lbbrowser|rekonq)/i,/\[(linkedin)app\]/i],[c],[/ome\/([\w\.]+) \w* ?(iron) saf/i,/ome\/([\w\.]+).+qihu (360)[es]e/i],[p,c],[/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],[[c,F],p],[/(Klarna)\/([\w\.]+)/i,/(kakao(?:talk|story))[\/ ]([\w\.]+)/i,/(naver)\(.*?(\d+\.[\w\.]+).*\)/i,/safari (line)\/([\w\.]+)/i,/\b(line)\/([\w\.]+)\/iab/i,/(alipay)client\/([\w\.]+)/i,/(twitter)(?:and| f.+e\/([\w\.]+))/i,/(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],[c,p],[/\bgsa\/([\w\.]+) .*safari\//i],[p,[c,"GSA"]],[/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],[p,[c,"TikTok"]],[/headlesschrome(?:\/([\w\.]+)| )/i],[p,[c,x+" Headless"]],[/ wv\).+(chrome)\/([\w\.]+)/i],[[c,x+" WebView"],p],[/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],[p,[c,"Android "+k]],[/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],[c,p],[/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],[p,[c,"Mobile Safari"]],[/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],[p,c],[/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],[c,[p,K,{"1.0":"/8",1.2:"/1",1.3:"/3","2.0":"/412","2.0.2":"/416","2.0.3":"/417","2.0.4":"/419","?":"/"}]],[/(webkit|khtml)\/([\w\.]+)/i],[c,p],[/(navigator|netscape\d?)\/([-\w\.]+)/i],[[c,"Netscape"],p],[/(wolvic|librewolf)\/([\w\.]+)/i],[c,p],[/mobile vr; rv:([\w\.]+)\).+firefox/i],[p,[c,O+" Reality"]],[/ekiohf.+(flow)\/([\w\.]+)/i,/(swiftfox)/i,/(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i,/(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i,/(firefox)\/([\w\.]+)/i,/(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i,/(polaris|lynx|dillo|icab|doris|amaya|w3m|netsurf|obigo|mosaic|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i,/(links) \(([\w\.]+)/i],[c,[p,/_/g,"."]],[/(cobalt)\/([\w\.]+)/i],[c,[p,/master.|lts./,""]]],cpu:[[/(?:(amd|x(?:(?:86|64)[-_])?|wow|win)64)[;\)]/i],[[m,"amd64"]],[/(ia32(?=;))/i],[[m,G]],[/((?:i[346]|x)86)[;\)]/i],[[m,"ia32"]],[/\b(aarch64|arm(v?8e?l?|_?64))\b/i],[[m,"arm64"]],[/\b(arm(?:v[67])?ht?n?[fl]p?)\b/i],[[m,"armhf"]],[/windows (ce|mobile); ppc;/i],[[m,"arm"]],[/((?:ppc|powerpc)(?:64)?)(?: mac|;|\))/i],[[m,/ower/,"",G]],[/(sun4\w)[;\)]/i],[[m,"sparc"]],[/((?:avr32|ia64(?=;))|68k(?=\))|\barm(?=v(?:[1-7]|[5-7]1)l?|;|eabi)|(?=atmel )avr|(?:irix|mips|sparc)(?:64)?\b|pa-risc)/i],[[m,G]]],device:[[/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],[l,[f,A],[d,h]],[/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i,/samsung[- ]((?!sm-[lr])[-\w]+)/i,/sec-(sgh\w+)/i],[l,[f,A],[d,v]],[/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],[l,[f,E],[d,v]],[/\((ipad);[-\w\),; ]+apple/i,/applecoremedia\/[\w\.]+ \((ipad)/i,/\b(ipad)\d\d?,\d\d?[;\]].+ios/i],[l,[f,E],[d,h]],[/(macintosh);/i],[l,[f,E]],[/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],[l,[f,j],[d,v]],[/(?:honor)([-\w ]+)[;\)]/i],[l,[f,"Honor"],[d,v]],[/\b((?:ag[rs][23]?|bah2?|sht?|btv)-a?[lw]\d{2})\b(?!.+d\/s)/i],[l,[f,C],[d,h]],[/(?:huawei)([-\w ]+)[;\)]/i,/\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],[l,[f,C],[d,v]],[/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i,/\b; (\w+) build\/hm\1/i,/\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i,/\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i,/oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i,/\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i],[[l,/_/g," "],[f,R],[d,v]],[/oid[^\)]+; (2\d{4}(283|rpbf)[cgl])( bui|\))/i,/\b(mi[-_ ]?(?:pad)(?:[\w_ ]+))(?: bui|\))/i],[[l,/_/g," "],[f,R],[d,h]],[/; (\w+) bui.+ oppo/i,/\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],[l,[f,"OPPO"],[d,v]],[/\b(opd2\d{3}a?) bui/i],[l,[f,"OPPO"],[d,h]],[/vivo (\w+)(?: bui|\))/i,/\b(v[12]\d{3}\w?[at])(?: bui|;)/i],[l,[f,"Vivo"],[d,v]],[/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],[l,[f,"Realme"],[d,v]],[/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i,/\bmot(?:orola)?[- ](\w*)/i,/((?:moto[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],[l,[f,_],[d,v]],[/\b(mz60\d|xoom[2 ]{0,2}) build\//i],[l,[f,_],[d,h]],[/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],[l,[f,P],[d,h]],[/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i,/\blg[-e;\/ ]+((?!browser|netcast|android tv)\w+)/i,/\blg-?([\d\w]+) bui/i],[l,[f,P],[d,v]],[/(ideatab[-\w ]+)/i,/lenovo ?(s[56]000[-\w]+|tab(?:[\w ]+)|yt[-\d\w]{6}|tb[-\d\w]{6})/i],[l,[f,"Lenovo"],[d,h]],[/(?:maemo|nokia).*(n900|lumia \d+)/i,/nokia[-_ ]?([-\w\.]*)/i],[[l,/_/g," "],[f,"Nokia"],[d,v]],[/(pixel c)\b/i],[l,[f,L],[d,h]],[/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],[l,[f,L],[d,v]],[/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],[l,[f,D],[d,v]],[/sony tablet [ps]/i,/\b(?:sony)?sgp\w+(?: bui|\))/i],[[l,"Xperia Tablet"],[f,D],[d,h]],[/ (kb2005|in20[12]5|be20[12][59])\b/i,/(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],[l,[f,"OnePlus"],[d,v]],[/(alexa)webm/i,/(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i,/(kf[a-z]+)( bui|\)).+silk\//i],[l,[f,S],[d,h]],[/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],[[l,/(.+)/g,"Fire Phone $1"],[f,S],[d,v]],[/(playbook);[-\w\),; ]+(rim)/i],[l,f,[d,h]],[/\b((?:bb[a-f]|st[hv])100-\d)/i,/\(bb10; (\w+)/i],[l,[f,I],[d,v]],[/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],[l,[f,T],[d,h]],[/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],[l,[f,T],[d,v]],[/(nexus 9)/i],[l,[f,"HTC"],[d,h]],[/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i,/(zte)[- ]([\w ]+?)(?: bui|\/|\))/i,/(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],[f,[l,/_/g," "],[d,v]],[/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],[l,[f,"TCL"],[d,h]],[/(itel) ((\w+))/i],[[f,G],l,[d,K,{tablet:["p10001l","w7001"],"*":"mobile"}]],[/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],[l,[f,"Acer"],[d,h]],[/droid.+; (m[1-5] note) bui/i,/\bmz-([-\w]{2,})/i],[l,[f,"Meizu"],[d,v]],[/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],[l,[f,"Ulefone"],[d,v]],[/; (energy ?\w+)(?: bui|\))/i,/; energizer ([\w ]+)(?: bui|\))/i],[l,[f,"Energizer"],[d,v]],[/; cat (b35);/i,/; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],[l,[f,"Cat"],[d,v]],[/((?:new )?andromax[\w- ]+)(?: bui|\))/i],[l,[f,"Smartfren"],[d,v]],[/droid.+; (a(?:015|06[35]|142p?))/i],[l,[f,"Nothing"],[d,v]],[/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus|dell|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i,/; (imo) ((?!tab)[\w ]+?)(?: bui|\))/i,/(hp) ([\w ]+\w)/i,/(asus)-?(\w+)/i,/(microsoft); (lumia[\w ]+)/i,/(lenovo)[-_ ]?([-\w]+)/i,/(jolla)/i,/(oppo) ?([\w ]+) bui/i],[f,l,[d,v]],[/(imo) (tab \w+)/i,/(kobo)\s(ereader|touch)/i,/(archos) (gamepad2?)/i,/(hp).+(touchpad(?!.+tablet)|tablet)/i,/(kindle)\/([\w\.]+)/i,/(nook)[\w ]+build\/(\w+)/i,/(dell) (strea[kpr\d ]*[\dko])/i,/(le[- ]+pan)[- ]+(\w{1,9}) bui/i,/(trinity)[- ]*(t\d{3}) bui/i,/(gigaset)[- ]+(q\w{1,9}) bui/i,/(vodafone) ([\w ]+)(?:\)| bui)/i],[f,l,[d,h]],[/(surface duo)/i],[l,[f,N],[d,h]],[/droid [\d\.]+; (fp\du?)(?: b|\))/i],[l,[f,"Fairphone"],[d,v]],[/(u304aa)/i],[l,[f,"AT&T"],[d,v]],[/\bsie-(\w*)/i],[l,[f,"Siemens"],[d,v]],[/\b(rct\w+) b/i],[l,[f,"RCA"],[d,h]],[/\b(venue[\d ]{2,7}) b/i],[l,[f,"Dell"],[d,h]],[/\b(q(?:mv|ta)\w+) b/i],[l,[f,"Verizon"],[d,h]],[/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],[l,[f,"Barnes & Noble"],[d,h]],[/\b(tm\d{3}\w+) b/i],[l,[f,"NuVision"],[d,h]],[/\b(k88) b/i],[l,[f,"ZTE"],[d,h]],[/\b(nx\d{3}j) b/i],[l,[f,"ZTE"],[d,v]],[/\b(gen\d{3}) b.+49h/i],[l,[f,"Swiss"],[d,v]],[/\b(zur\d{3}) b/i],[l,[f,"Swiss"],[d,h]],[/\b((zeki)?tb.*\b) b/i],[l,[f,"Zeki"],[d,h]],[/\b([yr]\d{2}) b/i,/\b(dragon[- ]+touch |dt)(\w{5}) b/i],[[f,"Dragon Touch"],l,[d,h]],[/\b(ns-?\w{0,9}) b/i],[l,[f,"Insignia"],[d,h]],[/\b((nxa|next)-?\w{0,9}) b/i],[l,[f,"NextBook"],[d,h]],[/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],[[f,"Voice"],l,[d,v]],[/\b(lvtel\-)?(v1[12]) b/i],[[f,"LvTel"],l,[d,v]],[/\b(ph-1) /i],[l,[f,"Essential"],[d,v]],[/\b(v(100md|700na|7011|917g).*\b) b/i],[l,[f,"Envizen"],[d,h]],[/\b(trio[-\w\. ]+) b/i],[l,[f,"MachSpeed"],[d,h]],[/\btu_(1491) b/i],[l,[f,"Rotor"],[d,h]],[/(shield[\w ]+) b/i],[l,[f,"Nvidia"],[d,h]],[/(sprint) (\w+)/i],[f,l,[d,v]],[/(kin\.[onetw]{3})/i],[[l,/\./g," "],[f,N],[d,v]],[/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],[l,[f,U],[d,h]],[/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],[l,[f,U],[d,v]],[/smart-tv.+(samsung)/i],[f,[d,b]],[/hbbtv.+maple;(\d+)/i],[[l,/^/,"SmartTV"],[f,A],[d,b]],[/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],[[f,P],[d,b]],[/(apple) ?tv/i],[f,[l,E+" TV"],[d,b]],[/crkey/i],[[l,x+"cast"],[f,L],[d,b]],[/droid.+aft(\w+)( bui|\))/i],[l,[f,S],[d,b]],[/\(dtv[\);].+(aquos)/i,/(aquos-tv[\w ]+)\)/i],[l,[f,j],[d,b]],[/(bravia[\w ]+)( bui|\))/i],[l,[f,D],[d,b]],[/(mitv-\w{5}) bui/i],[l,[f,R],[d,b]],[/Hbbtv.*(technisat) (.*);/i],[f,l,[d,b]],[/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i,/hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],[[f,H],[l,H],[d,b]],[/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],[[d,b]],[/(ouya)/i,/(nintendo) ([wids3utch]+)/i],[f,l,[d,g]],[/droid.+; (shield) bui/i],[l,[f,"Nvidia"],[d,g]],[/(playstation [345portablevi]+)/i],[l,[f,D],[d,g]],[/\b(xbox(?: one)?(?!; xbox))[\); ]/i],[l,[f,N],[d,g]],[/\b(sm-[lr]\d\d[05][fnuw]?s?)\b/i],[l,[f,A],[d,w]],[/((pebble))app/i],[f,l,[d,w]],[/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],[l,[f,E],[d,w]],[/droid.+; (glass) \d/i],[l,[f,L],[d,w]],[/droid.+; (wt63?0{2,3})\)/i],[l,[f,U],[d,w]],[/droid.+; (glass) \d/i],[l,[f,L],[d,w]],[/(pico) (4|neo3(?: link|pro)?)/i],[f,l,[d,w]],[/; (quest( \d| pro)?)/i],[l,[f,F],[d,w]],[/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],[f,[d,y]],[/(aeobc)\b/i],[l,[f,S],[d,y]],[/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],[l,[d,v]],[/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],[l,[d,h]],[/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],[[d,h]],[/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],[[d,v]],[/(android[-\w\. ]{0,9});.+buil/i],[l,[f,"Generic"]]],engine:[[/windows.+ edge\/([\w\.]+)/i],[p,[c,"EdgeHTML"]],[/(arkweb)\/([\w\.]+)/i],[c,p],[/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],[p,[c,"Blink"]],[/(presto)\/([\w\.]+)/i,/(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i,/ekioh(flow)\/([\w\.]+)/i,/(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i,/(icab)[\/ ]([23]\.[\d\.]+)/i,/\b(libweb)/i],[c,p],[/rv\:([\w\.]{1,9})\b.+(gecko)/i],[p,c]],os:[[/microsoft (windows) (vista|xp)/i],[c,p],[/(windows (?:phone(?: os)?|mobile))[\/ ]?([\d\.\w ]*)/i],[c,[p,K,X]],[/windows nt 6\.2; (arm)/i,/windows[\/ ]?([ntce\d\. ]+\w)(?!.+xbox)/i,/(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],[[p,K,X],[c,"Windows"]],[/ip[honead]{2,4}\b(?:.*os ([\w]+) like mac|; opera)/i,/(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i,/cfnetwork\/.+darwin/i],[[p,/_/g,"."],[c,"iOS"]],[/(mac os x) ?([\w\. ]*)/i,/(macintosh|mac_powerpc\b)(?!.+haiku)/i],[[c,z],[p,/_/g,"."]],[/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],[p,c],[/(android|webos|qnx|bada|rim tablet os|maemo|meego|sailfish|openharmony)[-\/ ]?([\w\.]*)/i,/(blackberry)\w*\/([\w\.]*)/i,/(tizen|kaios)[\/ ]([\w\.]+)/i,/\((series40);/i],[c,p],[/\(bb(10);/i],[p,[c,I]],[/(?:symbian ?os|symbos|s60(?=;)|series60)[-\/ ]?([\w\.]*)/i],[p,[c,"Symbian"]],[/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],[p,[c,O+" OS"]],[/web0s;.+rt(tv)/i,/\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],[p,[c,"webOS"]],[/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],[p,[c,"watchOS"]],[/crkey\/([\d\.]+)/i],[p,[c,x+"cast"]],[/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],[[c,B],p],[/panasonic;(viera)/i,/(netrange)mmh/i,/(nettv)\/(\d+\.[\w\.]+)/i,/(nintendo|playstation) ([wids345portablevuch]+)/i,/(xbox); +xbox ([^\);]+)/i,/\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i,/(mint)[\/\(\) ]?(\w*)/i,/(mageia|vectorlinux)[; ]/i,/([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i,/(hurd|linux) ?([\w\.]*)/i,/(gnu) ?([\w\.]*)/i,/\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i,/(haiku) (\w+)/i],[c,p],[/(sunos) ?([\w\.\d]*)/i],[[c,"Solaris"],p],[/((?:open)?solaris)[-\/ ]?([\w\.]*)/i,/(aix) ((\d)(?=\.|\)| )[\w\.])*/i,/\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i,/(unix) ?([\w\.]*)/i],[c,p]]},Z=function(e,t){if(typeof e===s&&(t=e,e=i),!(this instanceof Z))return new Z(e,t).getResult()
var g=typeof n!==o&&n.navigator?n.navigator:i,b=e||(g&&g.userAgent?g.userAgent:""),w=g&&g.userAgentData?g.userAgentData:i,y=t?function(e,t){var n={}
for(var i in e)t[i]&&t[i].length%2==0?n[i]=t[i].concat(e[i]):n[i]=e[i]
return n}(J,t):J,S=g&&g.userAgent==b
return this.getBrowser=function(){var e,t={}
return t[c]=i,t[p]=i,W.call(t,b,y.browser),t[u]=typeof(e=t[p])===a?e.replace(/[^\d\.]/g,"").split(".")[0]:i,S&&g&&g.brave&&typeof g.brave.isBrave==r&&(t[c]="Brave"),t},this.getCPU=function(){var e={}
return e[m]=i,W.call(e,b,y.cpu),e},this.getDevice=function(){var e={}
return e[f]=i,e[l]=i,e[d]=i,W.call(e,b,y.device),S&&!e[d]&&w&&w.mobile&&(e[d]=v),S&&"Macintosh"==e[l]&&g&&typeof g.standalone!==o&&g.maxTouchPoints&&g.maxTouchPoints>2&&(e[l]="iPad",e[d]=h),e},this.getEngine=function(){var e={}
return e[c]=i,e[p]=i,W.call(e,b,y.engine),e},this.getOS=function(){var e={}
return e[c]=i,e[p]=i,W.call(e,b,y.os),S&&!e[c]&&w&&w.platform&&"Unknown"!=w.platform&&(e[c]=w.platform.replace(/chrome os/i,B).replace(/macos/i,z)),e},this.getResult=function(){return{ua:this.getUA(),browser:this.getBrowser(),engine:this.getEngine(),os:this.getOS(),device:this.getDevice(),cpu:this.getCPU()}},this.getUA=function(){return b},this.setUA=function(e){return b=typeof e===a&&e.length>500?H(e,500):e,this},this.setUA(b),this}
Z.VERSION="1.0.40",Z.BROWSER=$([c,p,u]),Z.CPU=$([m]),Z.DEVICE=$([l,f,d,g,v,b,h,w,y]),Z.ENGINE=Z.OS=$([c,p]),e.exports&&(t=e.exports=Z),t.UAParser=Z
var Y=typeof n!==o&&(n.jQuery||n.Zepto)
if(Y&&!Y.ua){var Q=new Z
Y.ua=Q.getResult(),Y.ua.get=function(){return Q.getUA()},Y.ua.set=function(e){Q.setUA(e)
var t=Q.getResult()
for(var n in t)Y.ua[n]=t[n]}}}("object"==typeof window?window:be)}(he,he.exports)),he.exports)
const ye=()=>{const e=new we.UAParser,{name:t,version:n}=e.getBrowser(),{name:i,version:r}=e.getOS(),o=e.getUA(),s=navigator.language,a=navigator.userAgent.includes("Mobi"),u=function(){if(t&&n)return"userAgentData"in navigator&&navigator.userAgentData?navigator.userAgentData.brands:void 0}()
return{browser:{name:null!=t?t:ge,version:null!=n?n:ge,os:`${null!=i?i:ge} ${null!=r?r:ge}`,userAgent:null!=o?o:ge,language:null!=s?s:ge,mobile:a,brands:null!=u?u:ge,viewportWidth:`${window.innerWidth}`,viewportHeight:`${window.innerHeight}`}}}
function Se(t){var n,i,r,o
return{id:null!==(o=null===(r=null===(i=null===(n=e.faro.config)||void 0===n?void 0:n.sessionTracking)||void 0===i?void 0:i.generateSessionId)||void 0===r?void 0:r.call(i))&&void 0!==o?o:N(),attributes:t}}const Ee={session:"sessionStorage",local:"localStorage"}
function Te(t){var n
try{let e
e=window[t]
const n="__faro_storage_test__"
return e.setItem(n,n),e.removeItem(n),!0}catch(i){return null===(n=e.faro.internalLogger)||void 0===n||n.info(`Web storage of type ${t} is not available. Reason: ${i}`),!1}}function Ie(e,t){return Ce(t)?window[t].getItem(e):null}function ke(e,t,n){if(Ce(n))try{window[n].setItem(e,t)}catch(e){}}function xe(e,t){Ce(t)&&window[t].removeItem(e)}const Oe=Te(Ee.local),Le=Te(Ee.session)
function Ce(e){return e===Ee.local?Oe:e===Ee.session&&Le}function Pe(e,t){let n,i=!1
const r=()=>{null!=n?(e(...n),n=null,setTimeout(r,t)):i=!1}
return(...o)=>{i?n=o:(e(...o),i=!0,setTimeout(r,t))}}const Ne="com.grafana.faro.session",_e=144e5,Me=9e5,Ae=Me,je={enabled:!0,persistent:!1,maxSessionPersistenceTime:Ae}
function De(){var t,n,i
const r=e.faro.config.sessionTracking
let o=null!==(i=null!==(n=null===(t=null==r?void 0:r.sampler)||void 0===t?void 0:t.call(r,{metas:e.faro.metas.value}))&&void 0!==n?n:null==r?void 0:r.samplingRate)&&void 0!==i?i:1
return"number"!=typeof o&&(o=0),Math.random()<o}function Re({sessionId:t,started:n,lastActivity:i,isSampled:r=!0}={}){var o,s
const a=E(),u=null===(s=null===(o=e.faro.config)||void 0===o?void 0:o.sessionTracking)||void 0===s?void 0:s.generateSessionId
return null==t&&(t="function"==typeof u?u():N()),{sessionId:t,lastActivity:null!=i?i:a,started:null!=n?n:a,isSampled:r}}function Ue(e){if(null==e)return!1
const t=E()
return t-e.started<_e&&t-e.lastActivity<Me}function Fe({fetchUserSession:t,storeUserSession:n}){return function({forceSessionExtend:i}={forceSessionExtend:!1}){var r,o,s
if(!t||!n)return
const a=e.faro.config.sessionTracking,u=null==a?void 0:a.persistent
if(u&&!Oe||!u&&!Le)return
const l=t()
if(!1===i&&Ue(l))n(Object.assign(Object.assign({},l),{lastActivity:E()}))
else{let t=Be(Re({isSampled:De()}),l)
n(t),null===(r=e.faro.api)||void 0===r||r.setSession(t.sessionMeta),null===(o=null==a?void 0:a.onSessionChange)||void 0===o||o.call(a,null!==(s=null==l?void 0:l.sessionMeta)&&void 0!==s?s:null,t.sessionMeta)}}}function Be(t,n){var i,r,o,s,a,u,l
const c=Object.assign(Object.assign({},t),{sessionMeta:{id:t.sessionId,attributes:Object.assign(Object.assign(Object.assign({},null===(r=null===(i=e.faro.config.sessionTracking)||void 0===i?void 0:i.session)||void 0===r?void 0:r.attributes),null!==(s=null===(o=e.faro.metas.value.session)||void 0===o?void 0:o.attributes)&&void 0!==s?s:{}),{isSampled:t.isSampled.toString()})}}),d=null!==(u=null===(a=e.faro.metas.value.session)||void 0===a?void 0:a.overrides)&&void 0!==u?u:null===(l=null==n?void 0:n.sessionMeta)||void 0===l?void 0:l.overrides
y(d)||(c.sessionMeta.overrides=d)
const f=null==n?void 0:n.sessionId
return null!=f&&(c.sessionMeta.attributes.previousSession=f),c}function ze({fetchUserSession:t,storeUserSession:n}){return function(i){const r=i.session,o=t()
let s=null==r?void 0:r.id
const a=null==r?void 0:r.attributes,u=null==r?void 0:r.overrides,l=null==o?void 0:o.sessionMeta,c=null==l?void 0:l.overrides,d=!!u&&!S(u,c),f=!!a&&!S(a,null==l?void 0:l.attributes)
if(r&&s!==(null==o?void 0:o.sessionId)||f||d){const t=Be(Re({sessionId:s,isSampled:De()}),o)
n(t),function(t,n={},i={}){var r,o,s
if(!t)return
const a=n.serviceName,u=null!==(s=null!==(r=i.serviceName)&&void 0!==r?r:null===(o=e.faro.metas.value.app)||void 0===o?void 0:o.name)&&void 0!==s?s:""
a&&a!==u&&e.faro.api.pushEvent("service_name_override",{serviceName:a,previousServiceName:u})}(d,u,c),e.faro.api.setSession(t.sessionMeta)}}}class Ve{constructor(){this.updateSession=Pe((()=>this.updateUserSession()),1e3),this.updateUserSession=Fe({fetchUserSession:Ve.fetchUserSession,storeUserSession:Ve.storeUserSession}),this.init()}static removeUserSession(){xe(Ne,Ve.storageTypeLocal)}static storeUserSession(e){ke(Ne,M(e),Ve.storageTypeLocal)}static fetchUserSession(){const e=Ie(Ne,Ve.storageTypeLocal)
return e?JSON.parse(e):null}init(){document.addEventListener("visibilitychange",(()=>{"visible"===document.visibilityState&&this.updateSession()})),e.faro.metas.addListener(ze({fetchUserSession:Ve.fetchUserSession,storeUserSession:Ve.storeUserSession}))}}Ve.storageTypeLocal=Ee.local
class $e{constructor(){this.updateSession=Pe((()=>this.updateUserSession()),1e3),this.updateUserSession=Fe({fetchUserSession:$e.fetchUserSession,storeUserSession:$e.storeUserSession}),this.init()}static removeUserSession(){xe(Ne,$e.storageTypeSession)}static storeUserSession(e){ke(Ne,M(e),$e.storageTypeSession)}static fetchUserSession(){const e=Ie(Ne,$e.storageTypeSession)
return e?JSON.parse(e):null}init(){document.addEventListener("visibilitychange",(()=>{"visible"===document.visibilityState&&this.updateSession()})),e.faro.metas.addListener(ze({fetchUserSession:$e.fetchUserSession,storeUserSession:$e.storeUserSession}))}}function qe(e){return(null==e?void 0:e.persistent)?Ve:$e}$e.storageTypeSession=Ee.session
class Ge extends ne{constructor(){super(...arguments),this.name="@grafana/faro-web-sdk:instrumentation-session",this.version=ie}sendSessionStartEvent(e){var t,n
const i=e.session
if(i&&i.id!==(null===(t=this.notifiedSession)||void 0===t?void 0:t.id)){if(this.notifiedSession&&this.notifiedSession.id===(null===(n=i.attributes)||void 0===n?void 0:n.previousSession))return this.api.pushEvent(me,{},void 0,{skipDedupe:!0}),void(this.notifiedSession=i)
this.notifiedSession=i,this.api.pushEvent(fe,{},void 0,{skipDedupe:!0})}}createInitialSession(e,t){var n,i,r,o
let s,a,u=e.fetchUserSession()
if(t.persistent&&t.maxSessionPersistenceTime&&u){const e=E()
u.lastActivity<e-t.maxSessionPersistenceTime&&(Ve.removeUserSession(),u=null)}if(Ue(u)){const e=null==u?void 0:u.sessionId
a=Re({sessionId:e,isSampled:u.isSampled||!1,started:null==u?void 0:u.started})
const i=null==u?void 0:u.sessionMeta
a.sessionMeta={id:e,attributes:Object.assign(Object.assign(Object.assign({},null===(n=t.session)||void 0===n?void 0:n.attributes),null==i?void 0:i.attributes),{isSampled:a.isSampled.toString()}),overrides:null==i?void 0:i.overrides},s=pe}else{const e=null!==(r=null===(i=t.session)||void 0===i?void 0:i.id)&&void 0!==r?r:Se().id
a=Re({sessionId:e,isSampled:De()}),a.sessionMeta={id:e,attributes:Object.assign({isSampled:a.isSampled.toString()},null===(o=t.session)||void 0===o?void 0:o.attributes)},s=fe}return{initialSession:a,lifecycleType:s}}registerBeforeSendHook(e){var t
const{updateSession:n}=new e
null===(t=this.transports)||void 0===t||t.addBeforeSendHooks((e=>{var t,i,r
n()
const o=null===(t=e.meta.session)||void 0===t?void 0:t.attributes
if(o&&"true"===(null==o?void 0:o.isSampled)){let t=JSON.parse(JSON.stringify(e))
const n=null===(i=t.meta.session)||void 0===i?void 0:i.attributes
return null==n||delete n.isSampled,0===Object.keys(null!=n?n:{}).length&&(null===(r=t.meta.session)||void 0===r||delete r.attributes),t}return null}))}initialize(){this.logDebug("init session instrumentation")
const e=this.config.sessionTracking
if(null==e?void 0:e.enabled){const t=qe(e)
this.registerBeforeSendHook(t)
const{initialSession:n,lifecycleType:i}=this.createInitialSession(t,e)
t.storeUserSession(n)
const r=n.sessionMeta
this.notifiedSession=r,this.api.setSession(r),i===fe&&this.api.pushEvent(fe,{},void 0,{skipDedupe:!0}),i===pe&&this.api.pushEvent(pe,{},void 0,{skipDedupe:!0})}this.metas.addListener(this.sendSessionStartEvent.bind(this))}}const He="DOMError",We="DOMException",Ke="Non-Error exception captured with keys:",Xe="?",Je=/^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,Ze="\n",Ye="eval",Qe="?",et="@",tt=/^\s*at (?:(.*\).*?|.*?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,nt=/\((\S*)(?::(\d+))(?::(\d+))\)/,it="eval",rt="address at ",ot=rt.length,st=/^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,at=/(\S+) line (\d+)(?: > eval line \d+)* > eval/i,ut=" > eval",lt="safari-extension",ct="safari-web-extension",dt=/Minified React error #\d+;/i
function ft(e,t,n,i){const r={filename:e||document.location.href,function:t||Qe}
return void 0!==n&&(r.lineno=n),void 0!==i&&(r.colno=i),r}function pt(e,t){const n=null==e?void 0:e.includes(lt),i=!n&&(null==e?void 0:e.includes(ct))
return n||i?[(null==e?void 0:e.includes(et))?e.split(et)[0]:e,n?`${lt}:${t}`:`${ct}:${t}`]:[e,t]}function mt(e){let t=[]
e.stacktrace?t=e.stacktrace.split(Ze).filter(((e,t)=>t%2==0)):e.stack&&(t=e.stack.split(Ze))
const n=t.reduce(((t,n,i)=>{let r,o,a,u,l
if(r=tt.exec(n)){if(o=r[1],a=r[2],u=r[3],l=r[4],null==a?void 0:a.startsWith(it)){const e=nt.exec(a)
e&&(a=e[1],u=e[2],l=e[3])}a=(null==a?void 0:a.startsWith(rt))?a.substring(ot):a,[o,a]=pt(o,a)}else if(r=st.exec(n)){if(o=r[1],a=r[3],u=r[4],l=r[5],a&&a.includes(ut)){const e=at.exec(a)
e&&(o=o||Ye,a=e[1],u=e[2])}else 0===i&&!l&&s(e.columnNumber)&&(l=String(e.columnNumber+1));[o,a]=pt(o,a)}return(a||o)&&t.push(ft(a,o,u?Number(u):void 0,l?Number(l):void 0)),t}),[])
return dt.test(e.message)?n.slice(1):n}function gt(e){return{frames:mt(e)}}function vt(e){let t,n,i,r,o=[]
if(g(e)&&e.error)t=e.error.message,n=e.error.name,o=mt(e.error)
else if((i=v(e))||h(e)){const{name:r,message:o}=e
n=null!=r?r:i?He:We,t=o?`${n}: ${o}`:n}else m(e)?(t=e.message,o=mt(e)):(a(e)||(r=f(e)))&&(n=r?e.constructor.name:void 0,t=`${Ke} ${Object.keys(e)}`)
return[t,n,o]}function ht(e){const[t,n,i,r,s]=e
let a,u,l=[]
const c=o(t),d=ft(n,Xe,i,r)
return s||!c?([a,u,l]=vt(null!=s?s:t),0===l.length&&(l=[d])):c&&([a,u]=function(e){var t,n
const i=e.match(Je),r=null!==(t=null==i?void 0:i[1])&&void 0!==t?t:J
return[null!==(n=null==i?void 0:i[2])&&void 0!==n?n:e,r]}(t),l=[d]),{value:a,type:u,stackFrames:l}}function bt(e,t){return m(e[0])?ht(e):{value:t(e)}}class wt extends ne{constructor(e={}){super(),this.options=e,this.name="@grafana/faro-web-sdk:instrumentation-console",this.version=ie,this.errorSerializer=ee}initialize(){var t,n,i,r
this.options=Object.assign(Object.assign({},this.options),this.config.consoleInstrumentation)
const o=(null===(t=this.options)||void 0===t?void 0:t.serializeErrors)||!!(null===(n=this.options)||void 0===n?void 0:n.errorSerializer)
this.errorSerializer=o?null!==(r=null===(i=this.options)||void 0===i?void 0:i.errorSerializer)&&void 0!==r?r:Z:ee,O.filter((e=>{var t,n
return!(null!==(n=null===(t=this.options)||void 0===t?void 0:t.disabledLevels)&&void 0!==n?n:wt.defaultDisabledLevels).includes(e)})).forEach((t=>{console[t]=(...n)=>{var i,r
try{if(t!==e.LogLevel.ERROR||(null===(i=this.options)||void 0===i?void 0:i.consoleErrorAsLog))if(t===e.LogLevel.ERROR&&(null===(r=this.options)||void 0===r?void 0:r.consoleErrorAsLog)){const{value:e,type:i,stackFrames:r}=bt(n,this.errorSerializer)
this.api.pushLog(e?[wt.consoleErrorPrefix+e]:n,{level:t,context:{value:null!=e?e:"",type:null!=i?i:"",stackFrames:(null==r?void 0:r.length)?Z(r):""}})}else this.api.pushLog(n,{level:t})
else{const{value:e,type:t,stackFrames:i}=bt(n,this.errorSerializer)
if(e&&!t&&!i)return void this.api.pushError(new Error(wt.consoleErrorPrefix+e))
this.api.pushError(new Error(wt.consoleErrorPrefix+e),{type:t,stackFrames:i})}}catch(e){this.logError(e)}finally{this.unpatchedConsole[t](...n)}}}))}}wt.defaultDisabledLevels=[e.LogLevel.DEBUG,e.LogLevel.TRACE,e.LogLevel.LOG],wt.consoleErrorPrefix="console.error: "
class yt extends ne{constructor(){super(...arguments),this.name="@grafana/faro-web-sdk:instrumentation-errors",this.version=ie}initialize(){var e
this.logDebug("Initializing"),function(e){const t=window.onerror
window.onerror=(...n)=>{try{const{value:t,type:i,stackFrames:r}=ht(n)
t&&e.pushError(new Error(t),{type:i,stackFrames:r})}finally{null==t||t.apply(window,n)}}}(this.api),e=this.api,window.addEventListener("unhandledrejection",(t=>{var n,i
let r,o,s=t
s.reason?s=t.reason:(null===(n=t.detail)||void 0===n?void 0:n.reason)&&(s=null===(i=t.detail)||void 0===i?void 0:i.reason)
let a=[]
c(s)?(r=`Non-Error promise rejection captured with value: ${String(s)}`,o="UnhandledRejection"):[r,o,a]=vt(s),r&&e.pushError(new Error(r),{type:o,stackFrames:a})}))}}class St extends ne{constructor(){super(...arguments),this.name="@grafana/faro-web-sdk:instrumentation-view",this.version=ie}sendViewChangedEvent(e){var t,n,i,r
const o=e.view
o&&o.name!==(null===(t=this.notifiedView)||void 0===t?void 0:t.name)&&(this.api.pushEvent(de,{fromView:null!==(i=null===(n=this.notifiedView)||void 0===n?void 0:n.name)&&void 0!==i?i:ge,toView:null!==(r=o.name)&&void 0!==r?r:ge},void 0,{skipDedupe:!0}),this.notifiedView=o)}initialize(){this.metas.addListener(this.sendViewChangedEvent.bind(this))}}var Et,Tt,It,kt,xt,Ot=-1,Lt=function(e){addEventListener("pageshow",(function(t){t.persisted&&(Ot=t.timeStamp,e(t))}),!0)},Ct=function(){var e=self.performance&&performance.getEntriesByType&&performance.getEntriesByType("navigation")[0]
if(e&&e.responseStart>0&&e.responseStart<performance.now())return e},Pt=function(){var e=Ct()
return e&&e.activationStart||0},Nt=function(e,t){var n=Ct(),i="navigate"
return Ot>=0?i="back-forward-cache":n&&(document.prerendering||Pt()>0?i="prerender":document.wasDiscarded?i="restore":n.type&&(i=n.type.replace(/_/g,"-"))),{name:e,value:void 0===t?-1:t,rating:"good",delta:0,entries:[],id:"v4-".concat(Date.now(),"-").concat(Math.floor(8999999999999*Math.random())+1e12),navigationType:i}},_t=function(e,t,n){try{if(PerformanceObserver.supportedEntryTypes.includes(e)){var i=new PerformanceObserver((function(e){Promise.resolve().then((function(){t(e.getEntries())}))}))
return i.observe(Object.assign({type:e,buffered:!0},n||{})),i}}catch(e){}},Mt=function(e,t,n,i){var r,o
return function(s){t.value>=0&&(s||i)&&((o=t.value-(r||0))||void 0===r)&&(r=t.value,t.delta=o,t.rating=function(e,t){return e>t[1]?"poor":e>t[0]?"needs-improvement":"good"}(t.value,n),e(t))}},At=function(e){requestAnimationFrame((function(){return requestAnimationFrame((function(){return e()}))}))},jt=function(e){document.addEventListener("visibilitychange",(function(){"hidden"===document.visibilityState&&e()}))},Dt=function(e){var t=!1
return function(){t||(e(),t=!0)}},Rt=-1,Ut=function(){return"hidden"!==document.visibilityState||document.prerendering?1/0:0},Ft=function(e){"hidden"===document.visibilityState&&Rt>-1&&(Rt="visibilitychange"===e.type?e.timeStamp:0,zt())},Bt=function(){addEventListener("visibilitychange",Ft,!0),addEventListener("prerenderingchange",Ft,!0)},zt=function(){removeEventListener("visibilitychange",Ft,!0),removeEventListener("prerenderingchange",Ft,!0)},Vt=function(){return Rt<0&&(Rt=Ut(),Bt(),Lt((function(){setTimeout((function(){Rt=Ut(),Bt()}),0)}))),{get firstHiddenTime(){return Rt}}},$t=function(e){document.prerendering?addEventListener("prerenderingchange",(function(){return e()}),!0):e()},qt=[1800,3e3],Gt=function(e,t){t=t||{},$t((function(){var n,i=Vt(),r=Nt("FCP"),o=_t("paint",(function(e){e.forEach((function(e){"first-contentful-paint"===e.name&&(o.disconnect(),e.startTime<i.firstHiddenTime&&(r.value=Math.max(e.startTime-Pt(),0),r.entries.push(e),n(!0)))}))}))
o&&(n=Mt(e,r,qt,t.reportAllChanges),Lt((function(i){r=Nt("FCP"),n=Mt(e,r,qt,t.reportAllChanges),At((function(){r.value=performance.now()-i.timeStamp,n(!0)}))})))}))},Ht=[.1,.25],Wt=0,Kt=1/0,Xt=0,Jt=function(e){e.forEach((function(e){e.interactionId&&(Kt=Math.min(Kt,e.interactionId),Xt=Math.max(Xt,e.interactionId),Wt=Xt?(Xt-Kt)/7+1:0)}))},Zt=function(){return Et?Wt:performance.interactionCount||0},Yt=[],Qt=new Map,en=0,tn=[],nn=function(e){if(tn.forEach((function(t){return t(e)})),e.interactionId||"first-input"===e.entryType){var t=Yt[Yt.length-1],n=Qt.get(e.interactionId)
if(n||Yt.length<10||e.duration>t.latency){if(n)e.duration>n.latency?(n.entries=[e],n.latency=e.duration):e.duration===n.latency&&e.startTime===n.entries[0].startTime&&n.entries.push(e)
else{var i={id:e.interactionId,latency:e.duration,entries:[e]}
Qt.set(i.id,i),Yt.push(i)}Yt.sort((function(e,t){return t.latency-e.latency})),Yt.length>10&&Yt.splice(10).forEach((function(e){return Qt.delete(e.id)}))}}},rn=function(e){var t=self.requestIdleCallback||self.setTimeout,n=-1
return e=Dt(e),"hidden"===document.visibilityState?e():(n=t(e),jt(e)),n},on=[200,500],sn=[2500,4e3],an={},un=[800,1800],ln=function e(t){document.prerendering?$t((function(){return e(t)})):"complete"!==document.readyState?addEventListener("load",(function(){return e(t)}),!0):setTimeout(t,0)},cn={passive:!0,capture:!0},dn=new Date,fn=function(e,t){Tt||(Tt=t,It=e,kt=new Date,gn(removeEventListener),pn())},pn=function(){if(It>=0&&It<kt-dn){var e={entryType:"first-input",name:Tt.type,target:Tt.target,cancelable:Tt.cancelable,startTime:Tt.timeStamp,processingStart:Tt.timeStamp+It}
xt.forEach((function(t){t(e)})),xt=[]}},mn=function(e){if(e.cancelable){var t=(e.timeStamp>1e12?new Date:performance.now())-e.timeStamp
"pointerdown"==e.type?function(e,t){var n=function(){fn(e,t),r()},i=function(){r()},r=function(){removeEventListener("pointerup",n,cn),removeEventListener("pointercancel",i,cn)}
addEventListener("pointerup",n,cn),addEventListener("pointercancel",i,cn)}(t,e):fn(t,e)}},gn=function(e){["mousedown","keydown","touchstart","pointerdown"].forEach((function(t){return e(t,mn,cn)}))},vn=[100,300]
class hn{constructor(e){this.pushMeasurement=e}initialize(){Object.entries(hn.mapping).forEach((([e,t])=>{t((t=>{this.pushMeasurement({type:"web-vitals",values:{[e]:t.value}})}))}))}}hn.mapping={cls:function(e,t){t=t||{},Gt(Dt((function(){var n,i=Nt("CLS",0),r=0,o=[],s=function(e){e.forEach((function(e){if(!e.hadRecentInput){var t=o[0],n=o[o.length-1]
r&&e.startTime-n.startTime<1e3&&e.startTime-t.startTime<5e3?(r+=e.value,o.push(e)):(r=e.value,o=[e])}})),r>i.value&&(i.value=r,i.entries=o,n())},a=_t("layout-shift",s)
a&&(n=Mt(e,i,Ht,t.reportAllChanges),jt((function(){s(a.takeRecords()),n(!0)})),Lt((function(){r=0,i=Nt("CLS",0),n=Mt(e,i,Ht,t.reportAllChanges),At((function(){return n()}))})),setTimeout(n,0))})))},fcp:Gt,fid:function(e,t){t=t||{},$t((function(){var n,i=Vt(),r=Nt("FID"),o=function(e){e.startTime<i.firstHiddenTime&&(r.value=e.processingStart-e.startTime,r.entries.push(e),n(!0))},s=function(e){e.forEach(o)},a=_t("first-input",s)
n=Mt(e,r,vn,t.reportAllChanges),a&&(jt(Dt((function(){s(a.takeRecords()),a.disconnect()}))),Lt((function(){var i
r=Nt("FID"),n=Mt(e,r,vn,t.reportAllChanges),xt=[],It=-1,Tt=null,gn(addEventListener),i=o,xt.push(i),pn()})))}))},inp:function(e,t){"PerformanceEventTiming"in self&&"interactionId"in PerformanceEventTiming.prototype&&(t=t||{},$t((function(){var n
"interactionCount"in performance||Et||(Et=_t("event",Jt,{type:"event",buffered:!0,durationThreshold:0}))
var i,r=Nt("INP"),o=function(e){rn((function(){e.forEach(nn)
var t=function(){var e=Math.min(Yt.length-1,Math.floor((Zt()-en)/50))
return Yt[e]}()
t&&t.latency!==r.value&&(r.value=t.latency,r.entries=t.entries,i())}))},s=_t("event",o,{durationThreshold:null!==(n=t.durationThreshold)&&void 0!==n?n:40})
i=Mt(e,r,on,t.reportAllChanges),s&&(s.observe({type:"first-input",buffered:!0}),jt((function(){o(s.takeRecords()),i(!0)})),Lt((function(){en=Zt(),Yt.length=0,Qt.clear(),r=Nt("INP"),i=Mt(e,r,on,t.reportAllChanges)})))})))},lcp:function(e,t){t=t||{},$t((function(){var n,i=Vt(),r=Nt("LCP"),o=function(e){t.reportAllChanges||(e=e.slice(-1)),e.forEach((function(e){e.startTime<i.firstHiddenTime&&(r.value=Math.max(e.startTime-Pt(),0),r.entries=[e],n())}))},s=_t("largest-contentful-paint",o)
if(s){n=Mt(e,r,sn,t.reportAllChanges)
var a=Dt((function(){an[r.id]||(o(s.takeRecords()),s.disconnect(),an[r.id]=!0,n(!0))}));["keydown","click"].forEach((function(e){addEventListener(e,(function(){return rn(a)}),{once:!0,capture:!0})})),jt(a),Lt((function(i){r=Nt("LCP"),n=Mt(e,r,sn,t.reportAllChanges),At((function(){r.value=performance.now()-i.timeStamp,an[r.id]=!0,n(!0)}))}))}}))},ttfb:function(e,t){t=t||{}
var n=Nt("TTFB"),i=Mt(e,n,un,t.reportAllChanges)
ln((function(){var r=Ct()
r&&(n.value=Math.max(r.responseStart-Pt(),0),n.entries=[r],i(!0),Lt((function(){n=Nt("TTFB",0),(i=Mt(e,n,un,t.reportAllChanges))(!0)})))}))}}
var bn,wn,yn=function(){var e=self.performance&&performance.getEntriesByType&&performance.getEntriesByType("navigation")[0]
if(e&&e.responseStart>0&&e.responseStart<performance.now())return e},Sn=function(e){if("loading"===document.readyState)return"loading"
var t=yn()
if(t){if(e<t.domInteractive)return"loading"
if(0===t.domContentLoadedEventStart||e<t.domContentLoadedEventStart)return"dom-interactive"
if(0===t.domComplete||e<t.domComplete)return"dom-content-loaded"}return"complete"},En=function(e){var t=e.nodeName
return 1===e.nodeType?t.toLowerCase():t.toUpperCase().replace(/^#/,"")},Tn=function(e,t){var n=""
try{for(;e&&9!==e.nodeType;){var i=e,r=i.id?"#"+i.id:En(i)+(i.classList&&i.classList.value&&i.classList.value.trim()&&i.classList.value.trim().length?"."+i.classList.value.trim().replace(/\s+/g,"."):"")
if(n.length+r.length>(t||100)-1)return n||r
if(n=n?r+">"+n:r,i.id)break
e=i.parentNode}}catch(e){}return n},In=-1,kn=function(){return In},xn=function(e){addEventListener("pageshow",(function(t){t.persisted&&(In=t.timeStamp,e(t))}),!0)},On=function(){var e=yn()
return e&&e.activationStart||0},Ln=function(e,t){var n=yn(),i="navigate"
return kn()>=0?i="back-forward-cache":n&&(document.prerendering||On()>0?i="prerender":document.wasDiscarded?i="restore":n.type&&(i=n.type.replace(/_/g,"-"))),{name:e,value:void 0===t?-1:t,rating:"good",delta:0,entries:[],id:"v4-".concat(Date.now(),"-").concat(Math.floor(8999999999999*Math.random())+1e12),navigationType:i}},Cn=function(e,t,n){try{if(PerformanceObserver.supportedEntryTypes.includes(e)){var i=new PerformanceObserver((function(e){Promise.resolve().then((function(){t(e.getEntries())}))}))
return i.observe(Object.assign({type:e,buffered:!0},n||{})),i}}catch(e){}},Pn=function(e,t,n,i){var r,o
return function(s){t.value>=0&&(s||i)&&((o=t.value-(r||0))||void 0===r)&&(r=t.value,t.delta=o,t.rating=function(e,t){return e>t[1]?"poor":e>t[0]?"needs-improvement":"good"}(t.value,n),e(t))}},Nn=function(e){requestAnimationFrame((function(){return requestAnimationFrame((function(){return e()}))}))},_n=function(e){document.addEventListener("visibilitychange",(function(){"hidden"===document.visibilityState&&e()}))},Mn=function(e){var t=!1
return function(){t||(e(),t=!0)}},An=-1,jn=function(){return"hidden"!==document.visibilityState||document.prerendering?1/0:0},Dn=function(e){"hidden"===document.visibilityState&&An>-1&&(An="visibilitychange"===e.type?e.timeStamp:0,Un())},Rn=function(){addEventListener("visibilitychange",Dn,!0),addEventListener("prerenderingchange",Dn,!0)},Un=function(){removeEventListener("visibilitychange",Dn,!0),removeEventListener("prerenderingchange",Dn,!0)},Fn=function(){return An<0&&(An=jn(),Rn(),xn((function(){setTimeout((function(){An=jn(),Rn()}),0)}))),{get firstHiddenTime(){return An}}},Bn=function(e){document.prerendering?addEventListener("prerenderingchange",(function(){return e()}),!0):e()},zn=[1800,3e3],Vn=function(e,t){t=t||{},Bn((function(){var n,i=Fn(),r=Ln("FCP"),o=Cn("paint",(function(e){e.forEach((function(e){"first-contentful-paint"===e.name&&(o.disconnect(),e.startTime<i.firstHiddenTime&&(r.value=Math.max(e.startTime-On(),0),r.entries.push(e),n(!0)))}))}))
o&&(n=Pn(e,r,zn,t.reportAllChanges),xn((function(i){r=Ln("FCP"),n=Pn(e,r,zn,t.reportAllChanges),Nn((function(){r.value=performance.now()-i.timeStamp,n(!0)}))})))}))},$n=[.1,.25],qn=0,Gn=1/0,Hn=0,Wn=function(e){e.forEach((function(e){e.interactionId&&(Gn=Math.min(Gn,e.interactionId),Hn=Math.max(Hn,e.interactionId),qn=Hn?(Hn-Gn)/7+1:0)}))},Kn=function(){return bn?qn:performance.interactionCount||0},Xn=[],Jn=new Map,Zn=0,Yn=[],Qn=function(e){if(Yn.forEach((function(t){return t(e)})),e.interactionId||"first-input"===e.entryType){var t=Xn[Xn.length-1],n=Jn.get(e.interactionId)
if(n||Xn.length<10||e.duration>t.latency){if(n)e.duration>n.latency?(n.entries=[e],n.latency=e.duration):e.duration===n.latency&&e.startTime===n.entries[0].startTime&&n.entries.push(e)
else{var i={id:e.interactionId,latency:e.duration,entries:[e]}
Jn.set(i.id,i),Xn.push(i)}Xn.sort((function(e,t){return t.latency-e.latency})),Xn.length>10&&Xn.splice(10).forEach((function(e){return Jn.delete(e.id)}))}}},ei=function(e){var t=self.requestIdleCallback||self.setTimeout,n=-1
return e=Mn(e),"hidden"===document.visibilityState?e():(n=t(e),_n(e)),n},ti=[200,500],ni=function(e,t){"PerformanceEventTiming"in self&&"interactionId"in PerformanceEventTiming.prototype&&(t=t||{},Bn((function(){var n
"interactionCount"in performance||bn||(bn=Cn("event",Wn,{type:"event",buffered:!0,durationThreshold:0}))
var i,r=Ln("INP"),o=function(e){ei((function(){e.forEach(Qn)
var t=function(){var e=Math.min(Xn.length-1,Math.floor((Kn()-Zn)/50))
return Xn[e]}()
t&&t.latency!==r.value&&(r.value=t.latency,r.entries=t.entries,i())}))},s=Cn("event",o,{durationThreshold:null!==(n=t.durationThreshold)&&void 0!==n?n:40})
i=Pn(e,r,ti,t.reportAllChanges),s&&(s.observe({type:"first-input",buffered:!0}),_n((function(){o(s.takeRecords()),i(!0)})),xn((function(){Zn=Kn(),Xn.length=0,Jn.clear(),r=Ln("INP"),i=Pn(e,r,ti,t.reportAllChanges)})))})))},ii=[],ri=[],oi=0,si=new WeakMap,ai=new Map,ui=-1,li=function(e){ii=ii.concat(e),ci()},ci=function(){ui<0&&(ui=ei(di))},di=function(){ai.size>10&&ai.forEach((function(e,t){Jn.has(t)||ai.delete(t)}))
var e=Xn.map((function(e){return si.get(e.entries[0])})),t=ri.length-50
ri=ri.filter((function(n,i){return i>=t||e.includes(n)}))
for(var n=new Set,i=0;i<ri.length;i++){var r=ri[i]
vi(r.startTime,r.processingEnd).forEach((function(e){n.add(e)}))}var o=ii.length-1-50
ii=ii.filter((function(e,t){return e.startTime>oi&&t>o||n.has(e)})),ui=-1}
Yn.push((function(e){e.interactionId&&e.target&&!ai.has(e.interactionId)&&ai.set(e.interactionId,e.target)}),(function(e){var t,n=e.startTime+e.duration
oi=Math.max(oi,e.processingEnd)
for(var i=ri.length-1;i>=0;i--){var r=ri[i]
if(Math.abs(n-r.renderTime)<=8){(t=r).startTime=Math.min(e.startTime,t.startTime),t.processingStart=Math.min(e.processingStart,t.processingStart),t.processingEnd=Math.max(e.processingEnd,t.processingEnd),t.entries.push(e)
break}}t||(t={startTime:e.startTime,processingStart:e.processingStart,processingEnd:e.processingEnd,renderTime:n,entries:[e]},ri.push(t)),(e.interactionId||"first-input"===e.entryType)&&si.set(e,t),ci()}))
var fi,pi,mi,gi,vi=function(e,t){for(var n,i=[],r=0;n=ii[r];r++)if(!(n.startTime+n.duration<e)){if(n.startTime>t)break
i.push(n)}return i},hi=[2500,4e3],bi={},wi=[800,1800],yi=function e(t){document.prerendering?Bn((function(){return e(t)})):"complete"!==document.readyState?addEventListener("load",(function(){return e(t)}),!0):setTimeout(t,0)},Si=function(e,t){t=t||{}
var n=Ln("TTFB"),i=Pn(e,n,wi,t.reportAllChanges)
yi((function(){var r=yn()
r&&(n.value=Math.max(r.responseStart-On(),0),n.entries=[r],i(!0),xn((function(){n=Ln("TTFB",0),(i=Pn(e,n,wi,t.reportAllChanges))(!0)})))}))},Ei={passive:!0,capture:!0},Ti=new Date,Ii=function(e,t){fi||(fi=t,pi=e,mi=new Date,Oi(removeEventListener),ki())},ki=function(){if(pi>=0&&pi<mi-Ti){var e={entryType:"first-input",name:fi.type,target:fi.target,cancelable:fi.cancelable,startTime:fi.timeStamp,processingStart:fi.timeStamp+pi}
gi.forEach((function(t){t(e)})),gi=[]}},xi=function(e){if(e.cancelable){var t=(e.timeStamp>1e12?new Date:performance.now())-e.timeStamp
"pointerdown"==e.type?function(e,t){var n=function(){Ii(e,t),r()},i=function(){r()},r=function(){removeEventListener("pointerup",n,Ei),removeEventListener("pointercancel",i,Ei)}
addEventListener("pointerup",n,Ei),addEventListener("pointercancel",i,Ei)}(t,e):Ii(t,e)}},Oi=function(e){["mousedown","keydown","touchstart","pointerdown"].forEach((function(t){return e(t,xi,Ei)}))},Li=[100,300]
const Ci="com.grafana.faro.lastNavigationId",Pi="load_state",Ni="time_to_first_byte"
class _i{constructor(e){this.corePushMeasurement=e}initialize(){this.measureCLS(),this.measureFCP(),this.measureFID(),this.measureINP(),this.measureLCP(),this.measureTTFB()}measureCLS(){!function(e,t){!function(e,t){t=t||{},Vn(Mn((function(){var n,i=Ln("CLS",0),r=0,o=[],s=function(e){e.forEach((function(e){if(!e.hadRecentInput){var t=o[0],n=o[o.length-1]
r&&e.startTime-n.startTime<1e3&&e.startTime-t.startTime<5e3?(r+=e.value,o.push(e)):(r=e.value,o=[e])}})),r>i.value&&(i.value=r,i.entries=o,n())},a=Cn("layout-shift",s)
a&&(n=Pn(e,i,$n,t.reportAllChanges),_n((function(){s(a.takeRecords()),n(!0)})),xn((function(){r=0,i=Ln("CLS",0),n=Pn(e,i,$n,t.reportAllChanges),Nn((function(){return n()}))})),setTimeout(n,0))})))}((function(t){var n=function(e){var t,n={}
if(e.entries.length){var i=e.entries.reduce((function(e,t){return e&&e.value>t.value?e:t}))
if(i&&i.sources&&i.sources.length){var r=(t=i.sources).find((function(e){return e.node&&1===e.node.nodeType}))||t[0]
r&&(n={largestShiftTarget:Tn(r.node),largestShiftTime:i.startTime,largestShiftValue:i.value,largestShiftSource:r,largestShiftEntry:i,loadState:Sn(i.startTime)})}}return Object.assign(e,{attribution:n})}(t)
e(n)}),void 0)}((e=>{const{loadState:t,largestShiftValue:n,largestShiftTime:i,largestShiftTarget:r}=e.attribution,o=this.buildInitialValues(e)
this.addIfPresent(o,"largest_shift_value",n),this.addIfPresent(o,"largest_shift_time",i)
const s=this.buildInitialContext(e)
this.addIfPresent(s,Pi,t),this.addIfPresent(s,"largest_shift_target",r),this.pushMeasurement(o,s)}))}measureFCP(){!function(e,t){Vn((function(t){var n=function(e){var t={timeToFirstByte:0,firstByteToFCP:e.value,loadState:Sn(kn())}
if(e.entries.length){var n=yn(),i=e.entries[e.entries.length-1]
if(n){var r=n.activationStart||0,o=Math.max(0,n.responseStart-r)
t={timeToFirstByte:o,firstByteToFCP:e.value-o,loadState:Sn(e.entries[0].startTime),navigationEntry:n,fcpEntry:i}}}return Object.assign(e,{attribution:t})}(t)
e(n)}),void 0)}((e=>{const{firstByteToFCP:t,timeToFirstByte:n,loadState:i}=e.attribution,r=this.buildInitialValues(e)
this.addIfPresent(r,"first_byte_to_fcp",t),this.addIfPresent(r,Ni,n)
const o=this.buildInitialContext(e)
this.addIfPresent(o,Pi,i),this.pushMeasurement(r,o)}))}measureFID(){(function(e,t){!function(e,t){t=t||{},Bn((function(){var n,i=Fn(),r=Ln("FID"),o=function(e){e.startTime<i.firstHiddenTime&&(r.value=e.processingStart-e.startTime,r.entries.push(e),n(!0))},s=function(e){e.forEach(o)},a=Cn("first-input",s)
n=Pn(e,r,Li,t.reportAllChanges),a&&(_n(Mn((function(){s(a.takeRecords()),a.disconnect()}))),xn((function(){var i
r=Ln("FID"),n=Pn(e,r,Li,t.reportAllChanges),gi=[],pi=-1,fi=null,Oi(addEventListener),i=o,gi.push(i),ki()})))}))}((function(t){var n=function(e){var t=e.entries[0],n={eventTarget:Tn(t.target),eventType:t.name,eventTime:t.startTime,eventEntry:t,loadState:Sn(t.startTime)}
return Object.assign(e,{attribution:n})}(t)
e(n)}),t)})((e=>{const{eventTime:t,eventTarget:n,eventType:i,loadState:r}=e.attribution,o=this.buildInitialValues(e)
this.addIfPresent(o,"event_time",t)
const s=this.buildInitialContext(e)
this.addIfPresent(s,"event_target",n),this.addIfPresent(s,"event_type",i),this.addIfPresent(s,Pi,r),this.pushMeasurement(o,s)}))}measureINP(){!function(e,t){wn||(wn=Cn("long-animation-frame",li)),ni((function(t){var n=function(e){var t=e.entries[0],n=si.get(t),i=t.processingStart,r=n.processingEnd,o=n.entries.sort((function(e,t){return e.processingStart-t.processingStart})),s=vi(t.startTime,r),a=e.entries.find((function(e){return e.target})),u=a&&a.target||ai.get(t.interactionId),l=[t.startTime+t.duration,r].concat(s.map((function(e){return e.startTime+e.duration}))),c=Math.max.apply(Math,l),d={interactionTarget:Tn(u),interactionTargetElement:u,interactionType:t.name.startsWith("key")?"keyboard":"pointer",interactionTime:t.startTime,nextPaintTime:c,processedEventEntries:o,longAnimationFrameEntries:s,inputDelay:i-t.startTime,processingDuration:r-i,presentationDelay:Math.max(c-r,0),loadState:Sn(t.startTime)}
return Object.assign(e,{attribution:d})}(t)
e(n)}),void 0)}((e=>{const{interactionTime:t,presentationDelay:n,inputDelay:i,processingDuration:r,nextPaintTime:o,loadState:s,interactionTarget:a,interactionType:u}=e.attribution,l=this.buildInitialValues(e)
this.addIfPresent(l,"interaction_time",t),this.addIfPresent(l,"presentation_delay",n),this.addIfPresent(l,"input_delay",i),this.addIfPresent(l,"processing_duration",r),this.addIfPresent(l,"next_paint_time",o)
const c=this.buildInitialContext(e)
this.addIfPresent(c,Pi,s),this.addIfPresent(c,"interaction_target",a),this.addIfPresent(c,"interaction_type",u),this.pushMeasurement(l,c)}))}measureLCP(){!function(e,t){!function(e,t){t=t||{},Bn((function(){var n,i=Fn(),r=Ln("LCP"),o=function(e){t.reportAllChanges||(e=e.slice(-1)),e.forEach((function(e){e.startTime<i.firstHiddenTime&&(r.value=Math.max(e.startTime-On(),0),r.entries=[e],n())}))},s=Cn("largest-contentful-paint",o)
if(s){n=Pn(e,r,hi,t.reportAllChanges)
var a=Mn((function(){bi[r.id]||(o(s.takeRecords()),s.disconnect(),bi[r.id]=!0,n(!0))}));["keydown","click"].forEach((function(e){addEventListener(e,(function(){return ei(a)}),{once:!0,capture:!0})})),_n(a),xn((function(i){r=Ln("LCP"),n=Pn(e,r,hi,t.reportAllChanges),Nn((function(){r.value=performance.now()-i.timeStamp,bi[r.id]=!0,n(!0)}))}))}}))}((function(t){var n=function(e){var t={timeToFirstByte:0,resourceLoadDelay:0,resourceLoadDuration:0,elementRenderDelay:e.value}
if(e.entries.length){var n=yn()
if(n){var i=n.activationStart||0,r=e.entries[e.entries.length-1],o=r.url&&performance.getEntriesByType("resource").filter((function(e){return e.name===r.url}))[0],s=Math.max(0,n.responseStart-i),a=Math.max(s,o?(o.requestStart||o.startTime)-i:0),u=Math.max(a,o?o.responseEnd-i:0),l=Math.max(u,r.startTime-i)
t={element:Tn(r.element),timeToFirstByte:s,resourceLoadDelay:a-s,resourceLoadDuration:u-a,elementRenderDelay:l-u,navigationEntry:n,lcpEntry:r},r.url&&(t.url=r.url),o&&(t.lcpResourceEntry=o)}}return Object.assign(e,{attribution:t})}(t)
e(n)}),void 0)}((e=>{const{elementRenderDelay:t,resourceLoadDelay:n,resourceLoadDuration:i,timeToFirstByte:r,element:o}=e.attribution,s=this.buildInitialValues(e)
this.addIfPresent(s,"element_render_delay",t),this.addIfPresent(s,"resource_load_delay",n),this.addIfPresent(s,"resource_load_duration",i),this.addIfPresent(s,Ni,r)
const a=this.buildInitialContext(e)
this.addIfPresent(a,"element",o),this.pushMeasurement(s,a)}))}measureTTFB(){!function(e,t){Si((function(t){var n=function(e){var t={waitingDuration:0,cacheDuration:0,dnsDuration:0,connectionDuration:0,requestDuration:0}
if(e.entries.length){var n=e.entries[0],i=n.activationStart||0,r=Math.max((n.workerStart||n.fetchStart)-i,0),o=Math.max(n.domainLookupStart-i,0),s=Math.max(n.connectStart-i,0),a=Math.max(n.connectEnd-i,0)
t={waitingDuration:r,cacheDuration:o-r,dnsDuration:s-o,connectionDuration:a-s,requestDuration:e.value-a,navigationEntry:n}}return Object.assign(e,{attribution:t})}(t)
e(n)}),void 0)}((e=>{const{dnsDuration:t,connectionDuration:n,requestDuration:i,waitingDuration:r,cacheDuration:o}=e.attribution,s=this.buildInitialValues(e)
this.addIfPresent(s,"dns_duration",t),this.addIfPresent(s,"connection_duration",n),this.addIfPresent(s,"request_duration",i),this.addIfPresent(s,"waiting_duration",r),this.addIfPresent(s,"cache_duration",o)
const a=this.buildInitialContext(e)
this.pushMeasurement(s,a)}))}buildInitialValues(e){return{[e.name.toLowerCase()]:e.value,delta:e.delta}}buildInitialContext(e){var t
const n=null!==(t=Ie(Ci,Ee.session))&&void 0!==t?t:ge
return{id:e.id,rating:e.rating,navigation_type:e.navigationType,navigation_entry_id:n}}pushMeasurement(e,t){this.corePushMeasurement({type:"web-vitals",values:e},{context:t})}addIfPresent(e,t,n){n&&(e[t]=n)}}class Mi extends ne{constructor(){super(...arguments),this.name="@grafana/faro-web-sdk:instrumentation-web-vitals",this.version=ie}initialize(){this.logDebug("Initializing"),this.intializeWebVitalsInstrumentation().initialize()}intializeWebVitalsInstrumentation(){return this.config.trackWebVitalsAttribution?new _i(this.api.pushMeasurement):new hn(this.api.pushMeasurement)}}function Ai(e,t,n,i){return new(n||(n=Promise))((function(r,o){function s(e){try{u(i.next(e))}catch(e){o(e)}}function a(e){try{u(i.throw(e))}catch(e){o(e)}}function u(e){var t
e.done?r(e.value):(t=e.value,t instanceof n?t:new n((function(e){e(t)}))).then(s,a)}u((i=i.apply(e,t||[])).next())}))}"function"==typeof SuppressedError&&SuppressedError
const ji=/^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/
function Di(e=[]){for(const t of e)if("traceparent"===t.name){if(!ji.test(t.description))continue
const[,e,n]=t.description.split("-")
if(null!=e&&null!=n)return{traceId:e,spanId:n}
break}}function Ri(e=[],t){return e.some((e=>e&&null!=t.match(e)))}function Ui(e,t={}){for(const[n,i]of Object.entries(t)){const t=e[n]
return null!=t&&(l(i)?i.includes(t):t===i)}return!0}function Fi(e){const{connectEnd:t,connectStart:n,decodedBodySize:i,domainLookupEnd:r,domainLookupStart:o,duration:s,encodedBodySize:a,fetchStart:u,initiatorType:l,name:c,nextHopProtocol:d,redirectEnd:f,redirectStart:p,renderBlockingStatus:m,requestStart:g,responseEnd:v,responseStart:h,responseStatus:b,secureConnectionStart:w,transferSize:y,workerStart:S}=e
return{name:c,duration:Bi(s),tcpHandshakeTime:Bi(t-n),dnsLookupTime:Bi(r-o),tlsNegotiationTime:Bi(g-w),responseStatus:Bi(b),redirectTime:Bi(f-p),requestTime:Bi(h-g),responseTime:Bi(v-h),fetchTime:Bi(v-u),serviceWorkerTime:Bi(u-S),decodedBodySize:Bi(i),encodedBodySize:Bi(a),cacheHitStatus:function(){let e="fullLoad"
return 0===y?i>0&&(e="cache"):null!=b?304===b&&(e="conditionalFetch"):a>0&&y<a&&(e="conditionalFetch"),e}(),renderBlockingStatus:Bi(m),protocol:d,initiatorType:l,visibilityState:document.visibilityState,ttfb:Bi(h-g)}}function Bi(e){return null==e?ge:"number"==typeof e?Math.round(e).toString():e.toString()}const zi={initiatorType:["xmlhttprequest","fetch"]}
class Vi extends ne{constructor(){super(...arguments),this.name="@grafana/faro-web-sdk:instrumentation-performance",this.version=ie}initialize(){"PerformanceObserver"in window?function(e){if("complete"===document.readyState)e()
else{const t=()=>{"complete"===document.readyState&&(e(),document.removeEventListener("readystatechange",t))}
document.addEventListener("readystatechange",t)}}((()=>Ai(this,void 0,void 0,(function*(){const t=this.api.pushEvent,n=this.getIgnoreUrls(),{faroNavigationId:i}=yield function(e,t){let n
const i=new Promise((e=>{n=e}))
return new PerformanceObserver((i=>{var r
const[o]=i.getEntries()
if(null==o||Ri(t,o.name))return
const s=o.toJSON()
let a=Di(null==s?void 0:s.serverTiming)
const u=null!==(r=Ie(Ci,Ee.session))&&void 0!==r?r:ge,l=Object.assign(Object.assign({},function(e){const{activationStart:t,domComplete:n,domContentLoadedEventEnd:i,domContentLoadedEventStart:r,domInteractive:o,fetchStart:s,loadEventEnd:a,loadEventStart:u,responseStart:l,type:c}=e,d=function(){var e
return null!=(null===(e=performance.timing)||void 0===e?void 0:e.domLoading)?performance.timing.domLoading-performance.timeOrigin:null}()
return Object.assign(Object.assign({},Fi(e)),{pageLoadTime:Bi(n-s),documentParsingTime:Bi(d?o-d:null),domProcessingTime:Bi(n-o),domContentLoadHandlerTime:Bi(i-r),onLoadTime:Bi(a-u),ttfb:Bi(Math.max(l-(null!=t?t:0),0)),type:c})}(s)),{faroNavigationId:N(),faroPreviousNavigationId:u})
ke(Ci,l.faroNavigationId,Ee.session),e("faro.performance.navigation",l,void 0,{spanContext:a,timestampOverwriteMs:performance.timeOrigin+s.startTime}),n(l)})).observe({type:"navigation",buffered:!0}),i}(t,n)
null!=i&&function(t,n,i){const r=e.faro.config.trackResources
new PerformanceObserver((e=>{const o=e.getEntries()
for(const s of o){if(Ri(i,s.name))return
const e=s.toJSON()
let o=Di(null==e?void 0:e.serverTiming)
if(null==r&&Ui(e,zi)||r){const i=Object.assign(Object.assign({},Fi(e)),{faroNavigationId:t,faroResourceId:N()})
n("faro.performance.resource",i,void 0,{spanContext:o,timestampOverwriteMs:performance.timeOrigin+e.startTime})}}})).observe({type:"resource",buffered:!0})}(i,t,n)})))):this.logDebug("performance observer not supported. Disable performance instrumentation.")}getIgnoreUrls(){var e
return null===(e=this.transports.transports)||void 0===e?void 0:e.flatMap((e=>e.getIgnoreUrls()))}}function $i(e={}){const t=[new yt,new Mi,new Ge,new St]
return!1!==e.enablePerformanceInstrumentation&&t.unshift(new Vi),!1!==e.captureConsole&&t.push(new wt({disabledLevels:e.captureConsoleDisabledLevels})),t}const qi="browser",Gi=()=>{const e=window.k6
return{k6:Object.assign({isK6Browser:!0},(null==e?void 0:e.testRunId)&&{testRunId:null==e?void 0:e.testRunId})}}
let Hi,Wi
function Ki({generatePageId:e,initialPageMeta:t}={}){return()=>{const n=location.href
return u(e)&&Hi!==n&&(Hi=n,Wi=e(location)),{page:Object.assign(Object.assign({url:n},Wi?{id:Wi}:{}),t)}}}class Xi extends W{constructor(e){var t,n,i,r
super(),this.options=e,this.name="@grafana/faro-web-sdk:transport-fetch",this.version=ie,this.disabledUntil=new Date,this.rateLimitBackoffMs=null!==(t=e.defaultRateLimitBackoffMs)&&void 0!==t?t:5e3,this.getNow=null!==(n=e.getNow)&&void 0!==n?n:()=>Date.now(),this.promiseBuffer=C({size:null!==(i=e.bufferSize)&&void 0!==i?i:30,concurrency:null!==(r=e.concurrency)&&void 0!==r?r:5})}send(e){return Ai(this,void 0,void 0,(function*(){try{if(this.disabledUntil>new Date(this.getNow()))return this.logWarn(`Dropping transport item due to too many requests. Backoff until ${this.disabledUntil}`),Promise.resolve()
yield this.promiseBuffer.add((()=>{const t=JSON.stringify(X(e)),{url:n,requestOptions:i,apiKey:r}=this.options,o=null!=i?i:{},{headers:s}=o,a=function(e,t){var n={}
for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&t.indexOf(i)<0&&(n[i]=e[i])
if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var r=0
for(i=Object.getOwnPropertySymbols(e);r<i.length;r++)t.indexOf(i[r])<0&&Object.prototype.propertyIsEnumerable.call(e,i[r])&&(n[i[r]]=e[i[r]])}return n}(o,["headers"])
let u
const l=this.metas.value.session
return null!=l&&(u=l.id),fetch(n,Object.assign({method:"POST",headers:Object.assign(Object.assign(Object.assign({"Content-Type":"application/json"},null!=s?s:{}),r?{"x-api-key":r}:{}),u?{"x-faro-session-id":u}:{}),body:t,keepalive:t.length<=6e4},null!=a?a:{})).then((e=>Ai(this,void 0,void 0,(function*(){return 202===e.status&&"invalid"===e.headers.get("X-Faro-Session-Status")&&this.extendFaroSession(this.config,this.logDebug),429===e.status&&(this.disabledUntil=this.getRetryAfterDate(e),this.logWarn(`Too many requests, backing off until ${this.disabledUntil}`)),e.text().catch(L),e})))).catch((e=>{this.logError("Failed sending payload to the receiver\n",JSON.parse(t),e)}))}))}catch(e){this.logError(e)}}))}getIgnoreUrls(){var e
return[this.options.url].concat(null!==(e=this.config.ignoreUrls)&&void 0!==e?e:[])}isBatched(){return!0}getRetryAfterDate(e){const t=this.getNow(),n=e.headers.get("Retry-After")
if(n){const e=Number(n)
if(!isNaN(e))return new Date(1e3*e+t)
const i=Date.parse(n)
if(!isNaN(i))return new Date(i)}return new Date(t+this.rateLimitBackoffMs)}extendFaroSession(e,t){const n="Session expired",i=e.sessionTracking
if(null==i?void 0:i.enabled){const{fetchUserSession:e,storeUserSession:r}=qe(i)
Fe({fetchUserSession:e,storeUserSession:r})({forceSessionExtend:!0}),t(`${n} created new session.`)}else t(`${n}.`)}}function Ji(e){var t
const n=[],i=q(e.unpatchedConsole,e.internalLoggerLevel)
e.transports?((e.url||e.apiKey)&&i.error('if "transports" is defined, "url" and "apiKey" should not be defined'),n.push(...e.transports)):e.url?n.push(new Xi({url:e.url,apiKey:e.apiKey})):i.error('either "url" or "transports" must be defined')
const{app:r,batching:o,beforeSend:s,consoleInstrumentation:a,ignoreErrors:u,sessionTracking:l,trackResources:c,trackWebVitalsAttribution:d,user:f,view:p,dedupe:m=!0,eventDomain:g=qi,globalObjectKey:v=le,instrumentations:h=$i(),internalLoggerLevel:b=z,isolate:w=!1,logArgsSerializer:y=ee,metas:S=Zi(e),paused:E=!1,preventGlobalExposure:T=!1,unpatchedConsole:I=V}=e
return{app:r,batching:Object.assign(Object.assign({},ce),o),dedupe:m,globalObjectKey:v,instrumentations:h,internalLoggerLevel:b,isolate:w,logArgsSerializer:y,metas:S,parseStacktrace:gt,paused:E,preventGlobalExposure:T,transports:n,unpatchedConsole:I,beforeSend:s,eventDomain:g,ignoreErrors:u,ignoreUrls:(null!==(t=e.ignoreUrls)&&void 0!==t?t:[]).concat([/\/collect(?:\/[\w]*)?$/]),sessionTracking:Object.assign(Object.assign({},je),l),user:f,view:p,trackResources:c,trackWebVitalsAttribution:d,consoleInstrumentation:a}}function Zi(e){var t,n
const{page:i,generatePageId:r}=null!==(t=null==e?void 0:e.pageTracking)&&void 0!==t?t:{},o=[ye,Ki({generatePageId:r,initialPageMeta:i}),...null!==(n=e.metas)&&void 0!==n?n:[]]
return a(window.k6)?[...o,Gi]:o}return e.BaseExtension=H,e.BaseInstrumentation=ne,e.BaseTransport=W,e.ConsoleInstrumentation=wt,e.ConsoleTransport=class extends W{constructor(e={}){super(),this.options=e,this.name="@grafana/faro-web-sdk:transport-console",this.version=ie}send(t){var n
return this.unpatchedConsole[null!==(n=this.options.level)&&void 0!==n?n:e.LogLevel.DEBUG]("New event",X([t]))}},e.Conventions={EventNames:{CLICK:"click",NAVIGATION:"navigation",SESSION_START:"session_start",VIEW_CHANGED:"view_changed"}},e.EVENT_CLICK="click",e.EVENT_NAVIGATION="navigation",e.EVENT_ROUTE_CHANGE="route_change",e.EVENT_SESSION_EXTEND=me,e.EVENT_SESSION_RESUME=pe,e.EVENT_SESSION_START=fe,e.EVENT_VIEW_CHANGED=de,e.ErrorsInstrumentation=yt,e.FetchTransport=Xi,e.MAX_SESSION_PERSISTENCE_TIME=Ae,e.MAX_SESSION_PERSISTENCE_TIME_BUFFER=6e4,e.PerformanceInstrumentation=Vi,e.PersistentSessionsManager=Ve,e.SESSION_EXPIRATION_TIME=_e,e.SESSION_INACTIVITY_TIME=Me,e.STORAGE_KEY=Ne,e.SessionInstrumentation=Ge,e.VERSION=ie,e.ViewInstrumentation=St,e.VolatileSessionsManager=$e,e.WebVitalsInstrumentation=Mi,e.allLogLevels=O,e.browserMeta=ye,e.buildStackFrame=ft,e.createInternalLogger=q,e.createPromiseBuffer=C,e.createSession=Se,e.deepEqual=S,e.defaultEventDomain=qi,e.defaultExceptionType=J,e.defaultGlobalObjectKey=le,e.defaultInternalLoggerLevel=z,e.defaultLogLevel=x,e.genShortID=N,e.getCurrentTimestamp=T,e.getDataFromSafariExtensions=pt,e.getIgnoreUrls=function(){return e.faro.transports.transports.flatMap((e=>e.getIgnoreUrls()))},e.getInternalFaroFromGlobalObject=function(){return _[re]},e.getStackFramesFromError=mt,e.getTransportBody=X,e.getWebInstrumentations=$i,e.globalObject=_,e.initializeFaro=function(e){const t=Ji(e)
if(t)return ue(t)},e.internalGlobalObjectKey=re,e.isArray=l,e.isBoolean=e=>t(e,"boolean"),e.isDomError=v,e.isDomException=h,e.isElement=e=>b&&i(e,Element),e.isElementDefined=b,e.isError=m,e.isErrorDefined=p,e.isErrorEvent=g,e.isEvent=f,e.isEventDefined=d,e.isFunction=u,e.isInstanceOf=i,e.isInt=e=>s(e)&&Number.isInteger(e),e.isInternalFaroOnGlobalObject=se,e.isMap=e=>w&&i(e,Map),e.isMapDefined=w,e.isNull=r,e.isNumber=s,e.isObject=a,e.isPrimitive=c,e.isRegExp=e=>n(e,"RegExp"),e.isString=o,e.isSymbol=e=>t(e,"symbol"),e.isSyntheticEvent=e=>a(e)&&"nativeEvent"in e&&"preventDefault"in e&&"stopPropagation"in e,e.isThenable=e=>u(null==e?void 0:e.then),e.isToString=n,e.isTypeof=t,e.isUndefined=e=>t(e,"undefined"),e.makeCoreConfig=Ji,e.noop=L,e.parseStacktrace=gt,e.sdkMeta=()=>({sdk:{name:"@grafana/faro-core",version:ie,integrations:e.faro.config.instrumentations.map((({name:e,version:t})=>({name:e,version:t})))}}),e.setInternalFaroOnGlobalObject=oe,e.transportItemTypeToBodyKey=R,e}({})
