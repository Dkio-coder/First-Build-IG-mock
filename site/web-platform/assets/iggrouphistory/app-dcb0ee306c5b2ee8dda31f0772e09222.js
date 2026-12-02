(this["webpackJsonp@iggroup/history"]=this["webpackJsonp@iggroup/history"]||[]).push([[24],{31:function(e,t,r){var n

;/*!
  Copyright (c) 2017 Jed Watson.
  Licensed under the MIT License (MIT), see
  http://jedwatson.github.io/classnames
*/(function(){"use strict"
var r={}.hasOwnProperty
function i(){for(var e=[],t=0;t<arguments.length;t++){var n=arguments[t]
if(n){var o=typeof n
if("string"===o||"number"===o)e.push(n)
else if(Array.isArray(n)&&n.length){var a=i.apply(null,n)
a&&e.push(a)}else if("object"===o)for(var s in n)r.call(n,s)&&n[s]&&e.push(s)}}return e.join(" ")}e.exports?(i.default=i,e.exports=i):void 0===(n=function(){return i}.apply(t,[]))||(e.exports=n)})()},32:function(e,t,r){(function(t){var r="__lodash_hash_undefined__",n=1/0,i="[object Function]",o="[object GeneratorFunction]",a="[object Symbol]",s=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,c=/^\w*$/,l=/^\./,d=/[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,u=/\\(\\)?/g,h=/^\[object .+?Constructor\]$/,y="object"==typeof t&&t&&t.Object===Object&&t,p="object"==typeof self&&self&&self.Object===Object&&self,f=y||p||Function("return this")()
var m,g=Array.prototype,v=Function.prototype,b=Object.prototype,_=f["__core-js_shared__"],w=(m=/[^.]+$/.exec(_&&_.keys&&_.keys.IE_PROTO||""))?"Symbol(src)_1."+m:"",x=v.toString,E=b.hasOwnProperty,A=b.toString,O=RegExp("^"+x.call(E).replace(/[\\^$.*+?()[\]{}|]/g,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$"),L=f.Symbol,N=g.splice,T=B(f,"Map"),D=B(Object,"create"),C=L?L.prototype:void 0,I=C?C.toString:void 0
function S(e){var t=-1,r=e?e.length:0
for(this.clear();++t<r;){var n=e[t]
this.set(n[0],n[1])}}function j(e){var t=-1,r=e?e.length:0
for(this.clear();++t<r;){var n=e[t]
this.set(n[0],n[1])}}function R(e){var t=-1,r=e?e.length:0
for(this.clear();++t<r;){var n=e[t]
this.set(n[0],n[1])}}function F(e,t){for(var r,n,i=e.length;i--;)if((r=e[i][0])===(n=t)||r!=r&&n!=n)return i
return-1}function P(e,t){var r
t=function(e,t){if(Y(e))return!1
var r=typeof e
if("number"==r||"symbol"==r||"boolean"==r||null==e||G(e))return!0
return c.test(e)||!s.test(e)||null!=t&&e in Object(t)}(t,e)?[t]:Y(r=t)?r:M(r)
for(var n=0,i=t.length;null!=e&&n<i;)e=e[k(t[n++])]
return n&&n==i?e:void 0}function U(e){if(!H(e)||(t=e,w&&w in t))return!1
var t,r=function(e){var t=H(e)?A.call(e):""
return t==i||t==o}(e)||function(e){var t=!1
if(null!=e&&"function"!=typeof e.toString)try{t=!!(e+"")}catch(r){}return t}(e)?O:h
return r.test(function(e){if(null!=e){try{return x.call(e)}catch(t){}try{return e+""}catch(t){}}return""}(e))}function $(e,t){var r,n,i=e.__data__
return("string"==(n=typeof(r=t))||"number"==n||"symbol"==n||"boolean"==n?"__proto__"!==r:null===r)?i["string"==typeof t?"string":"hash"]:i.map}function B(e,t){var r=function(e,t){return null==e?void 0:e[t]}(e,t)
return U(r)?r:void 0}S.prototype.clear=function(){this.__data__=D?D(null):{}},S.prototype.delete=function(e){return this.has(e)&&delete this.__data__[e]},S.prototype.get=function(e){var t=this.__data__
if(D){var n=t[e]
return n===r?void 0:n}return E.call(t,e)?t[e]:void 0},S.prototype.has=function(e){var t=this.__data__
return D?void 0!==t[e]:E.call(t,e)},S.prototype.set=function(e,t){return this.__data__[e]=D&&void 0===t?r:t,this},j.prototype.clear=function(){this.__data__=[]},j.prototype.delete=function(e){var t=this.__data__,r=F(t,e)
return!(r<0)&&(r==t.length-1?t.pop():N.call(t,r,1),!0)},j.prototype.get=function(e){var t=this.__data__,r=F(t,e)
return r<0?void 0:t[r][1]},j.prototype.has=function(e){return F(this.__data__,e)>-1},j.prototype.set=function(e,t){var r=this.__data__,n=F(r,e)
return n<0?r.push([e,t]):r[n][1]=t,this},R.prototype.clear=function(){this.__data__={hash:new S,map:new(T||j),string:new S}},R.prototype.delete=function(e){return $(this,e).delete(e)},R.prototype.get=function(e){return $(this,e).get(e)},R.prototype.has=function(e){return $(this,e).has(e)},R.prototype.set=function(e,t){return $(this,e).set(e,t),this}
var M=z((function(e){var t
e=null==(t=e)?"":function(e){if("string"==typeof e)return e
if(G(e))return I?I.call(e):""
var t=e+""
return"0"==t&&1/e==-n?"-0":t}(t)
var r=[]
return l.test(e)&&r.push(""),e.replace(d,(function(e,t,n,i){r.push(n?i.replace(u,"$1"):t||e)})),r}))
function k(e){if("string"==typeof e||G(e))return e
var t=e+""
return"0"==t&&1/e==-n?"-0":t}function z(e,t){if("function"!=typeof e||t&&"function"!=typeof t)throw new TypeError("Expected a function")
var r=function(){var n=arguments,i=t?t.apply(this,n):n[0],o=r.cache
if(o.has(i))return o.get(i)
var a=e.apply(this,n)
return r.cache=o.set(i,a),a}
return r.cache=new(z.Cache||R),r}z.Cache=R
var Y=Array.isArray
function H(e){var t=typeof e
return!!e&&("object"==t||"function"==t)}function G(e){return"symbol"==typeof e||function(e){return!!e&&"object"==typeof e}(e)&&A.call(e)==a}e.exports=function(e,t,r){var n=null==e?void 0:P(e,t)
return void 0===n?r:n}}).call(this,r(33))},33:function(e,t){var r
r=function(){return this}()
try{r=r||new Function("return this")()}catch(n){"object"==typeof window&&(r=window)}e.exports=r},34:function(e,t,r){var n=r(35),i=r(36)
"string"==typeof(i=i.__esModule?i.default:i)&&(i=[[e.i,i,""]])
var o,a=0,s={injectType:"lazyStyleTag",insert:"head",singleton:!1},c={}
i.locals&&(c.locals=i.locals),c.use=function(){return a++||(o=n(i,s)),c},c.unuse=function(){a>0&&! --a&&(o(),o=null)},e.exports=c},35:function(e,t,r){"use strict"
var n,i=function(){return void 0===n&&(n=Boolean(window&&document&&document.all&&!window.atob)),n},o=function(){var e={}
return function(t){if(void 0===e[t]){var r=document.querySelector(t)
if(window.HTMLIFrameElement&&r instanceof window.HTMLIFrameElement)try{r=r.contentDocument.head}catch(n){r=null}e[t]=r}return e[t]}}(),a=[]
function s(e){for(var t=-1,r=0;r<a.length;r++)if(a[r].identifier===e){t=r
break}return t}function c(e,t){for(var r={},n=[],i=0;i<e.length;i++){var o=e[i],c=t.base?o[0]+t.base:o[0],l=r[c]||0,d="".concat(c," ").concat(l)
r[c]=l+1
var u=s(d),h={css:o[1],media:o[2],sourceMap:o[3]};-1!==u?(a[u].references++,a[u].updater(h)):a.push({identifier:d,updater:m(h,t),references:1}),n.push(d)}return n}function l(e){var t=document.createElement("style"),n=e.attributes||{}
if(void 0===n.nonce){var i=r.nc
i&&(n.nonce=i)}if(Object.keys(n).forEach((function(e){t.setAttribute(e,n[e])})),"function"==typeof e.insert)e.insert(t)
else{var a=o(e.insert||"head")
if(!a)throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.")
a.appendChild(t)}return t}var d,u=(d=[],function(e,t){return d[e]=t,d.filter(Boolean).join("\n")})
function h(e,t,r,n){var i=r?"":n.media?"@media ".concat(n.media," {").concat(n.css,"}"):n.css
if(e.styleSheet)e.styleSheet.cssText=u(t,i)
else{var o=document.createTextNode(i),a=e.childNodes
a[t]&&e.removeChild(a[t]),a.length?e.insertBefore(o,a[t]):e.appendChild(o)}}function y(e,t,r){var n=r.css,i=r.media,o=r.sourceMap
if(i?e.setAttribute("media",i):e.removeAttribute("media"),o&&btoa&&(n+="\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(o))))," */")),e.styleSheet)e.styleSheet.cssText=n
else{for(;e.firstChild;)e.removeChild(e.firstChild)
e.appendChild(document.createTextNode(n))}}var p=null,f=0
function m(e,t){var r,n,i
if(t.singleton){var o=f++
r=p||(p=l(t)),n=h.bind(null,r,o,!1),i=h.bind(null,r,o,!0)}else r=l(t),n=y.bind(null,r,t),i=function(){(function(e){if(null===e.parentNode)return!1
e.parentNode.removeChild(e)})(r)}
return n(e),function(t){if(t){if(t.css===e.css&&t.media===e.media&&t.sourceMap===e.sourceMap)return
n(e=t)}else i()}}e.exports=function(e,t){(t=t||{}).singleton||"boolean"==typeof t.singleton||(t.singleton=i())
var r=c(e=e||[],t)
return function(e){if(e=e||[],"[object Array]"===Object.prototype.toString.call(e)){for(var n=0;n<r.length;n++){var i=s(r[n])
a[i].references--}for(var o=c(e,t),l=0;l<r.length;l++){var d=s(r[l])
0===a[d].references&&(a[d].updater(),a.splice(d,1))}r=o}}}},36:function(e,t,r){(t=r(37)(!1)).push([e.i,".history {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n}\n.history .ig-grid_body {\n  flex: 1 1;\n}\n.history .ig-grid_body .infinite-list-content {\n  max-height: 650px;\n}\n.history .ig-grid_header {\n  line-height: 1.2;\n  margin-bottom: 5px;\n}\n.history .ig-grid_body .ig-grid_header-item,\n.history .ig-grid_header .ig-grid_header-item {\n  white-space: normal;\n  justify-content: flex-end;\n  align-items: flex-end;\n  text-align: right;\n  font-weight: inherit;\n}\n.history .ig-grid_body .ig-grid_cell,\n.history .ig-grid_header .ig-grid_cell {\n  justify-content: flex-end;\n  text-align: right;\n}\n.history .ig-grid_body .cell-date,\n.history .ig-grid_header .cell-date {\n  justify-content: flex-start;\n  text-align: left;\n  max-width: 125px;\n  min-width: 125px;\n}\n.history .ig-grid_body .cell-date--long,\n.history .ig-grid_header .cell-date--long {\n  max-width: 140px;\n  min-width: 140px;\n}\n.history .ig-grid_body .cell-market-name,\n.history .ig-grid_header .cell-market-name {\n  justify-content: flex-start;\n  text-align: left;\n  width: 100%;\n  padding: 0;\n}\n.history .ig-grid_body .cell-size,\n.history .ig-grid_header .cell-size,\n.history .ig-grid_body .opening-level,\n.history .ig-grid_header .opening-level,\n.history .ig-grid_body .cell-charges,\n.history .ig-grid_header .cell-charges,\n.history .ig-grid_body .cell-commission,\n.history .ig-grid_header .cell-commission {\n  width: 95px;\n  min-width: 95px;\n  max-width: 95px;\n  padding-right: 5px;\n}\n.history .ig-grid_body .cell-size--shareDealing,\n.history .ig-grid_header .cell-size--shareDealing,\n.history .ig-grid_body .opening-level--shareDealing,\n.history .ig-grid_header .opening-level--shareDealing,\n.history .ig-grid_body .cell-charges--shareDealing,\n.history .ig-grid_header .cell-charges--shareDealing,\n.history .ig-grid_body .cell-commission--shareDealing,\n.history .ig-grid_header .cell-commission--shareDealing {\n  width: 75px;\n  min-width: 75px;\n  max-width: 75px;\n}\n.history .ig-grid_body .cell-consideration,\n.history .ig-grid_header .cell-consideration,\n.history .ig-grid_body .closing-level,\n.history .ig-grid_header .closing-level {\n  width: 95px;\n  min-width: 95px;\n  max-width: 95px;\n}\n.history .ig-grid_body .text-profitloss,\n.history .ig-grid_header .text-profitloss {\n  width: 110px;\n  max-width: 110px;\n  min-width: 110px;\n}\n.history .ig-grid_body .cell-from,\n.history .ig-grid_header .cell-from,\n.history .ig-grid_body .cell-to,\n.history .ig-grid_header .cell-to,\n.history .ig-grid_body .cell-reference,\n.history .ig-grid_header .cell-reference {\n  justify-content: flex-start;\n  text-align: left;\n}\n.history .ig-grid_body .cell-from,\n.history .ig-grid_header .cell-from,\n.history .ig-grid_body .cell-to,\n.history .ig-grid_header .cell-to {\n  width: 270px;\n  max-width: 270px;\n  min-width: 270px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.history .ig-grid_body .cell-reference,\n.history .ig-grid_header .cell-reference {\n  width: 300px;\n  max-width: 300px;\n  min-width: 300px;\n}\n.history .ig-grid_body .cell-reference:not(.ig-grid_header-item),\n.history .ig-grid_header .cell-reference:not(.ig-grid_header-item) {\n  font-family: monospace;\n}\n.history .ig-grid_body .total-row_label,\n.history .ig-grid_header .total-row_label {\n  flex: 1 1;\n  margin-right: 8px;\n}\n.history .history-crypto .cell-date,\n.history .history-licensed-crypto .cell-date {\n  width: 100px;\n  max-width: 100px;\n  min-width: 100px;\n}\n.tether-element {\n  z-index: 5;\n}\n",""]),e.exports=t},37:function(e,t,r){"use strict"
e.exports=function(e){var t=[]
return t.toString=function(){return this.map((function(t){var r=function(e,t){var r=e[1]||"",n=e[3]
if(!n)return r
if(t&&"function"==typeof btoa){var i=(a=n,s=btoa(unescape(encodeURIComponent(JSON.stringify(a)))),c="sourceMappingURL=data:application/json;charset=utf-8;base64,".concat(s),"/*# ".concat(c," */")),o=n.sources.map((function(e){return"/*# sourceURL=".concat(n.sourceRoot||"").concat(e," */")}))
return[r].concat(o).concat([i]).join("\n")}var a,s,c
return[r].join("\n")}(t,e)
return t[2]?"@media ".concat(t[2]," {").concat(r,"}"):r})).join("")},t.i=function(e,r,n){"string"==typeof e&&(e=[[null,e,""]])
var i={}
if(n)for(var o=0;o<this.length;o++){var a=this[o][0]
null!=a&&(i[a]=!0)}for(var s=0;s<e.length;s++){var c=[].concat(e[s])
n&&i[c[0]]||(r&&(c[2]?c[2]="".concat(r," and ").concat(c[2]):c[2]=r),t.push(c))}},t}},38:function(e,t,r){"use strict"
r.r(t)
var n=r(0),i=r.n(n),o=r(30),a=r.n(o),s=r(32),c=r.n(s)
const l=e=>{const{value:t,isoCode:r,clientLocale:n,removeTrailingZeros:i,omitSymbol:o}=e,a="JPY"===r?0:2,s={style:o?"decimal":"currency",currency:r,minimumFractionDigits:a,maximumFractionDigits:a},c=new Intl.NumberFormat(n.replace("_","-"),s).format(t)
return i?c.replace(/\.0*$/,""):c},d=Object(n.createContext)({t:()=>{throw new Error("You forgot to wrap your component in <L10nContext>.")},formatDate:()=>"",formatDateTime:()=>"",formatFullDate:()=>"",formatCurrency:()=>""}),u=({children:e,clientLocale:t,translations:r,heartbeat:o,timezoneOffset:s})=>{const u=a.a.tz("Europe/London").utcOffset()+60*s,h=t.replace("_","-"),y=Object(n.useMemo)((()=>(e,t={})=>Object.keys(t).reduce(((e,r)=>e.replace(`{${r}}`,`${t[r]}`)),c()(r,e,`[[${e}]]`))),[r])
return i.a.createElement(d.Provider,{value:{t:y,formatDate:(e,t="L")=>{const r=a()(e),n=a()(o?+o:void 0).isSame(e,"day")
return r.locale(h).utcOffset(u).format(n?"LT":t)},formatFullDate:(e,t="LLL",r="x")=>a.a.parseZone(e,r).utcOffset(u).locale(h).format(t),formatDateTime:e=>a()(e).locale(h).utcOffset(u).format("DD/MM/YY HH:mm"),formatCurrency:l}},e)},h=()=>Object(n.useContext)(d)
var y="URLSearchParams"in self,p="Symbol"in self&&"iterator"in Symbol,f="FileReader"in self&&"Blob"in self&&function(){try{return new Blob,!0}catch(e){return!1}}(),m="FormData"in self,g="ArrayBuffer"in self
if(g)var v=["[object Int8Array]","[object Uint8Array]","[object Uint8ClampedArray]","[object Int16Array]","[object Uint16Array]","[object Int32Array]","[object Uint32Array]","[object Float32Array]","[object Float64Array]"],b=ArrayBuffer.isView||function(e){return e&&v.indexOf(Object.prototype.toString.call(e))>-1}
function _(e){if("string"!=typeof e&&(e=String(e)),/[^a-z0-9\-#$%&'*+.^_`|~]/i.test(e))throw new TypeError("Invalid character in header field name")
return e.toLowerCase()}function w(e){return"string"!=typeof e&&(e=String(e)),e}function x(e){var t={next:function(){var t=e.shift()
return{done:void 0===t,value:t}}}
return p&&(t[Symbol.iterator]=function(){return t}),t}function E(e){this.map={},e instanceof E?e.forEach((function(e,t){this.append(t,e)}),this):Array.isArray(e)?e.forEach((function(e){this.append(e[0],e[1])}),this):e&&Object.getOwnPropertyNames(e).forEach((function(t){this.append(t,e[t])}),this)}function A(e){if(e.bodyUsed)return Promise.reject(new TypeError("Already read"))
e.bodyUsed=!0}function O(e){return new Promise((function(t,r){e.onload=function(){t(e.result)},e.onerror=function(){r(e.error)}}))}function L(e){var t=new FileReader,r=O(t)
return t.readAsArrayBuffer(e),r}function N(e){if(e.slice)return e.slice(0)
var t=new Uint8Array(e.byteLength)
return t.set(new Uint8Array(e)),t.buffer}function T(){return this.bodyUsed=!1,this._initBody=function(e){var t
this._bodyInit=e,e?"string"==typeof e?this._bodyText=e:f&&Blob.prototype.isPrototypeOf(e)?this._bodyBlob=e:m&&FormData.prototype.isPrototypeOf(e)?this._bodyFormData=e:y&&URLSearchParams.prototype.isPrototypeOf(e)?this._bodyText=e.toString():g&&f&&((t=e)&&DataView.prototype.isPrototypeOf(t))?(this._bodyArrayBuffer=N(e.buffer),this._bodyInit=new Blob([this._bodyArrayBuffer])):g&&(ArrayBuffer.prototype.isPrototypeOf(e)||b(e))?this._bodyArrayBuffer=N(e):this._bodyText=e=Object.prototype.toString.call(e):this._bodyText="",this.headers.get("content-type")||("string"==typeof e?this.headers.set("content-type","text/plain;charset=UTF-8"):this._bodyBlob&&this._bodyBlob.type?this.headers.set("content-type",this._bodyBlob.type):y&&URLSearchParams.prototype.isPrototypeOf(e)&&this.headers.set("content-type","application/x-www-form-urlencoded;charset=UTF-8"))},f&&(this.blob=function(){var e=A(this)
if(e)return e
if(this._bodyBlob)return Promise.resolve(this._bodyBlob)
if(this._bodyArrayBuffer)return Promise.resolve(new Blob([this._bodyArrayBuffer]))
if(this._bodyFormData)throw new Error("could not read FormData body as blob")
return Promise.resolve(new Blob([this._bodyText]))},this.arrayBuffer=function(){return this._bodyArrayBuffer?A(this)||Promise.resolve(this._bodyArrayBuffer):this.blob().then(L)}),this.text=function(){var e,t,r,n=A(this)
if(n)return n
if(this._bodyBlob)return e=this._bodyBlob,t=new FileReader,r=O(t),t.readAsText(e),r
if(this._bodyArrayBuffer)return Promise.resolve(function(e){for(var t=new Uint8Array(e),r=new Array(t.length),n=0;n<t.length;n++)r[n]=String.fromCharCode(t[n])
return r.join("")}(this._bodyArrayBuffer))
if(this._bodyFormData)throw new Error("could not read FormData body as text")
return Promise.resolve(this._bodyText)},m&&(this.formData=function(){return this.text().then(I)}),this.json=function(){return this.text().then(JSON.parse)},this}E.prototype.append=function(e,t){e=_(e),t=w(t)
var r=this.map[e]
this.map[e]=r?r+", "+t:t},E.prototype.delete=function(e){delete this.map[_(e)]},E.prototype.get=function(e){return e=_(e),this.has(e)?this.map[e]:null},E.prototype.has=function(e){return this.map.hasOwnProperty(_(e))},E.prototype.set=function(e,t){this.map[_(e)]=w(t)},E.prototype.forEach=function(e,t){for(var r in this.map)this.map.hasOwnProperty(r)&&e.call(t,this.map[r],r,this)},E.prototype.keys=function(){var e=[]
return this.forEach((function(t,r){e.push(r)})),x(e)},E.prototype.values=function(){var e=[]
return this.forEach((function(t){e.push(t)})),x(e)},E.prototype.entries=function(){var e=[]
return this.forEach((function(t,r){e.push([r,t])})),x(e)},p&&(E.prototype[Symbol.iterator]=E.prototype.entries)
var D=["DELETE","GET","HEAD","OPTIONS","POST","PUT"]
function C(e,t){var r,n,i=(t=t||{}).body
if(e instanceof C){if(e.bodyUsed)throw new TypeError("Already read")
this.url=e.url,this.credentials=e.credentials,t.headers||(this.headers=new E(e.headers)),this.method=e.method,this.mode=e.mode,this.signal=e.signal,i||null==e._bodyInit||(i=e._bodyInit,e.bodyUsed=!0)}else this.url=String(e)
if(this.credentials=t.credentials||this.credentials||"same-origin",!t.headers&&this.headers||(this.headers=new E(t.headers)),this.method=(r=t.method||this.method||"GET",n=r.toUpperCase(),D.indexOf(n)>-1?n:r),this.mode=t.mode||this.mode||null,this.signal=t.signal||this.signal,this.referrer=null,("GET"===this.method||"HEAD"===this.method)&&i)throw new TypeError("Body not allowed for GET or HEAD requests")
this._initBody(i)}function I(e){var t=new FormData
return e.trim().split("&").forEach((function(e){if(e){var r=e.split("="),n=r.shift().replace(/\+/g," "),i=r.join("=").replace(/\+/g," ")
t.append(decodeURIComponent(n),decodeURIComponent(i))}})),t}function S(e,t){t||(t={}),this.type="default",this.status=void 0===t.status?200:t.status,this.ok=this.status>=200&&this.status<300,this.statusText="statusText"in t?t.statusText:"OK",this.headers=new E(t.headers),this.url=t.url||"",this._initBody(e)}C.prototype.clone=function(){return new C(this,{body:this._bodyInit})},T.call(C.prototype),T.call(S.prototype),S.prototype.clone=function(){return new S(this._bodyInit,{status:this.status,statusText:this.statusText,headers:new E(this.headers),url:this.url})},S.error=function(){var e=new S(null,{status:0,statusText:""})
return e.type="error",e}
var j=[301,302,303,307,308]
S.redirect=function(e,t){if(-1===j.indexOf(t))throw new RangeError("Invalid status code")
return new S(null,{status:t,headers:{location:e}})}
var R=self.DOMException
try{new R}catch(le){(R=function(e,t){this.message=e,this.name=t
var r=Error(e)
this.stack=r.stack}).prototype=Object.create(Error.prototype),R.prototype.constructor=R}function F(e,t){return new Promise((function(r,n){var i=new C(e,t)
if(i.signal&&i.signal.aborted)return n(new R("Aborted","AbortError"))
var o=new XMLHttpRequest
function a(){o.abort()}o.onload=function(){var e,t,n={status:o.status,statusText:o.statusText,headers:(e=o.getAllResponseHeaders()||"",t=new E,e.replace(/\r?\n[\t ]+/g," ").split(/\r?\n/).forEach((function(e){var r=e.split(":"),n=r.shift().trim()
if(n){var i=r.join(":").trim()
t.append(n,i)}})),t)}
n.url="responseURL"in o?o.responseURL:n.headers.get("X-Request-URL")
var i="response"in o?o.response:o.responseText
r(new S(i,n))},o.onerror=function(){n(new TypeError("Network request failed"))},o.ontimeout=function(){n(new TypeError("Network request failed"))},o.onabort=function(){n(new R("Aborted","AbortError"))},o.open(i.method,i.url,!0),"include"===i.credentials?o.withCredentials=!0:"omit"===i.credentials&&(o.withCredentials=!1),"responseType"in o&&f&&(o.responseType="blob"),i.headers.forEach((function(e,t){o.setRequestHeader(t,e)})),i.signal&&(i.signal.addEventListener("abort",a),o.onreadystatechange=function(){4===o.readyState&&i.signal.removeEventListener("abort",a)}),o.send(void 0===i._bodyInit?null:i._bodyInit)}))}F.polyfill=!0,self.fetch||(self.fetch=F,self.Headers=E,self.Request=C,self.Response=S)
var P=window.fetch
const U=(e,t)=>`${e}=${t}`
var $=(e,t,r)=>{let n=null,i=null
return window.AbortController&&(i=new AbortController,n=i.signal),[(i,o={})=>{let a={signal:n,headers:{"content-type":"application/json; charset=UTF-8"},...o}
return t&&(a.headers.cst=t),e&&(a.headers["x-security-token"]=e),r&&(a.headers["ig-account-id"]=r),P(i,a)},()=>{i&&i.abort()}]}
const B=Object(n.createContext)(void 0),M=({children:e,cst:t,xst:r,apiHost:n,sessionData:o,proxyAccounts:a=[],isWhiteLabel:s=!1,version:c})=>{const l=!!o.accounts&&o.accounts.some((e=>"IGCRY"===e.productCode)),d=o.hasActiveLiveAccounts,u=o.swapBand
return i.a.createElement(B.Provider,{value:{cst:t,xst:r,apiHost:n,currentAccount:o.accounts?o.accounts.find((({accountId:e})=>e===o.currentAccountId)):{},version:c,...o,proxyAccounts:a,isWhiteLabel:s,hasLicensedCryptoAccount:l,hasActiveLiveAccounts:d,swapBand:u}},e)},k=()=>Object(n.useContext)(B)
let z;(function(e){e.CONSIDERATION="CONSIDERATION",e.COMMISSION="COMMISSION",e.TOTAL_CHARGE="TOTAL_CHARGE",e.TOTAL_AMOUNT="TOTAL_AMOUNT"})(z||(z={}))
var Y={LicensedCrypto:{type:"licensed-crypto",url:e=>`/platform-reporting-gateway/crypto/transaction/history/${e}`,params:{pageSize:100,pageNumber:1}},ShareDealing:{type:"shareDealing",url:()=>"/nwtpdeal/ledgerhistory/list",params:{recordsPerPage:0,pageNumber:1}},Options:{type:"options",url:()=>"/pnl-enrichment-service/pnl-legacy/dealType/CLOSED/detailed/positions",params:{}},Leverage:{type:"leverage",url:(e,t,r)=>r?`/platform-reporting-gateway/transaction-history/broker/${t}/account/${e}/proxyAccount/${r}`:`/platform-reporting-gateway/transaction-history/${e}`,params:{pageSize:0,type:"ALL_DEAL"}}}
class H{constructor(e,t,r,n,i,o,a,s,c,l,d){this.id=null,this.size="",this.marketName="",this.dateUtc="",this.period="",this.openLevel="",this.closeLevel="",this.plAmount="",this.plAmountInt=0,this.direction="",this.transactionType="",this.id=e,this.size=t,this.marketName=r,this.dateUtc=n,this.period=i,this.openLevel=o,this.closeLevel=a,this.plAmount=s,this.plAmountInt=c,this.direction=l,this.transactionType=d}}class G extends H{constructor(e,t,r,n,i,o,a,s,c,l){super(e,t,r,n,i,o,a,s,c,"",Y.Leverage.type),this.currencyIsoCode="",this.dateInputFormat=void 0,this.currencyIsoCode=l,this.dateInputFormat="YYYY-MM-DDTHH:mm:ss"}}class q extends H{constructor(e,t,r,n,i,o,a,s,c,l,d,u){super(e,t,r,n,i,o,a,s,c,l,d),this.currencyIsoCode="",this.currencyIsoCode=u}}class J extends H{constructor(e,t,r,n,i,o,a,s,c,l){super(e,t,r,n,"",i,"","",0,o,Y.ShareDealing.type),this.consideration={value:0,currency:"GBP"},this.commission={value:0,currency:"EUR"},this.charges={value:0,currency:"EUR"},this.amount={value:0,currency:"EUR"},this.dateInputFormat=void 0,this.consideration=a,this.commission=s,this.charges=c,this.amount=l,this.dateInputFormat="X"}}class W extends H{constructor(e,t,r,n,i){super(e,"","","","","","","",0,"",Y.LicensedCrypto.type),this.date="",this.from="",this.to="",this.reference="",this.date=t,this.from=r,this.to=n,this.reference=i}}const X=(e,t)=>{var r
return new G(t,e.size,e.marketName,e.dateUtc,"-"!==e.period?e.period:"",e.openLevel,e.closeLevel,e.plAmount,parseFloat(null===(r=e.plAmount)||void 0===r?void 0:r.replace(/,/g,"")),e.currencyIsoCode)},V=(e,t)=>{var r
return new q(t,e.direction&&e.size?("BUY"===e.direction?"+ ":"- ")+e.size:"0",e.presentationMarketName,e.closedDate,"-"!==e.presentationPrompt?e.presentationPrompt:"",e.openingLevel,e.closingLevel,e.realisedProfitAndLoss,parseFloat(null===(r=e.realisedProfitAndLoss)||void 0===r?void 0:r.replace(/,/g,"")),"BUY"===e.direction?"+":"-",Y.Options.type,e.realisedProfitAndLossCurrencySymbol)},Z=(e,t)=>{const r=e.amounts||[],n=r.find((e=>e.amountType===z.CONSIDERATION))||{value:null,currency:""},i=r.find((e=>e.amountType===z.COMMISSION))||{value:null,currency:""},o=r.find((e=>e.amountType===z.TOTAL_CHARGE))||{value:null,currency:""},a=r.find((e=>e.amountType===z.TOTAL_AMOUNT))||{value:null,currency:""}
return new J(t,e.direction&&e.scaledSize?("+"===e.direction?"+ ":"- ")+Math.abs(e.scaledSize):"0",e.formalInstrumentName,e.tradeTimestampUtc,e.price,e.direction,{value:Math.abs(n.value),currency:n.currency},{value:Math.abs(i.value),currency:i.currency},{value:Math.abs(o.value),currency:o.currency},{value:a.value,currency:a.currency})},K=(e,t)=>new W(t,e.date,e.from,e.to,e.ref)
var Q=(e,t)=>{switch(t){case Y.Leverage.type:return e.map(X)
case Y.Options.type:return e.map(V)
case Y.ShareDealing.type:return e.map(Z)
case Y.LicensedCrypto.type:return e.map(K)}}
var ee=(e,t)=>{switch(t.type){case"LOADING_STARTED":return{...e,isLoading:!0}
case"LOADING_COMPLETE":return{...e,isLoading:!1,data:Q(t.data,e.historyType.type)}
case"ERROR":return{...e,isLoading:!1,error:t.error}
default:return e}}
const te=(e,t,r)=>{switch(!0){case r:return{...Y.LicensedCrypto,params:{...Y.LicensedCrypto.params,fromDate:a()().subtract(30,"days").toISOString(),toDate:a()().toISOString()}}
case e:return{...Y.ShareDealing,params:{...Y.ShareDealing.params,startDate:a()().subtract(1,"months").format("DD-MM-YYYY"),endDate:a()().format("DD-MM-YYYY")}}
case t:return{...Y.Options,params:{...Y.Options.params,fromDate:a()().subtract(1,"day").format("DD-MM-YYYY"),toDate:a()().format("DD-MM-YYYY")}}
default:return{...Y.Leverage,params:{...Y.Leverage.params,from:a()().subtract(1,"day").toISOString(),to:a()().toISOString()}}}}
var re=(e,t,r,i,o,s)=>{const{apiHost:c,cst:l,xst:d,clientId:u,currentAccountId:h,igCompany:y}=k(),[p,f]=Object(n.useReducer)(ee,{isLoading:!1,isAmerican:"igus"===y,hasLongDate:"en"===a.a.locale(),data:null,error:!1,historyType:te(e,t,r)})
return Object(n.useEffect)((()=>{const e=p.historyType.url(h,u,o),t=((e,t,r)=>`${e}${t}${r?"?"+Object.keys(r).reduce(((e,t)=>{const n=r[t]
return Array.isArray(n)?[...n.map((e=>U(t,e))),...e]:void 0===n?e:[U(t,n),...e]}),[]).join("&"):""}`)(c,e,p.historyType.params),[r,n]=$(d,l,o||h)
return(async()=>{try{f({type:"LOADING_STARTED"})
const e=await r(t)
if(s&&s(),!e.ok)return void f({type:"ERROR",error:!0})
const n=await e.json()
f({type:"LOADING_COMPLETE",data:n.cryptoActivities||n["crypto-activity"]||n.transactions||n.txnHistory||n.trades||n.payload.txnHistory})}catch(e){f({type:"ERROR",error:!0}),n()}})(),()=>n()}),[c,l,h,s,t,e,d,p.historyType,u,o]),{...p}},ne=r(31),ie=r.n(ne)
var oe=({amount:e,charges:t,closeLevel:r,commission:n,consideration:o,currencyIsoCode:a,dateInputFormat:s,dateUtc:c,marketName:l,openLevel:d,period:u,plAmountInt:y,size:p,transactionType:f,hasLongDate:m,date:g,from:v,to:b,reference:_})=>{const{formatCurrency:w,formatFullDate:x}=h(),E=k(),A=(e,t=E.currencyIsoCode)=>w({value:e,isoCode:t,clientLocale:E.clientLocale}),O=!g||c||s?x(c,"L LT",s):g,L="string"==typeof p?Number(p.replace(/\s/g,"")):p
return i.a.createElement("li",{className:"ig-grid_row","data-testid":"history-row"},i.a.createElement("div",{"data-testid":"history-date-col",className:ie()("ig-grid_cell","cell-date",{"cell-date--long":m})},O),f!==Y.LicensedCrypto.type&&i.a.createElement("div",{className:ie()("ig-grid_cell","cell-market-name",{[`cell-market-name--${f}`]:!0})},i.a.createElement("strong",{className:"cell-market-name_name",title:l},l),i.a.createElement("span",{className:"cell-market-name_period text-muted"},"DFB"===u||"-"===u?"":u)),f!==Y.LicensedCrypto.type&&i.a.createElement(i.a.Fragment,null,i.a.createElement("div",{className:ie()("ig-grid_cell","cell-size",{[`cell-size--${f}`]:!0,"text-price-up":L>0,"text-price-down":L<0})},p||"-"),i.a.createElement("div",{className:ie()("ig-grid_cell","opening-level",{[`opening-level--${f}`]:!0})},d&&"0"!==d?d:"-")),(f===Y.Leverage.type||f===Y.Options.type)&&i.a.createElement("div",{className:"ig-grid_cell closing-level"},r||"-"),(f===Y.Leverage.type||f===Y.Options.type)&&i.a.createElement("div",{className:ie()("ig-grid_cell","text-profitloss",{[`text-profitloss--${f}`]:!0,"text-price-up":y>0,"text-price-down":y<0})},Number.isNaN(y)?"-":A(y,a)),o&&i.a.createElement("div",{className:ie()("ig-grid_cell","cell-consideration",{[`cell-consideration--${f}`]:!0})},o.value?A(o.value,o.currency):"-"),n&&i.a.createElement("div",{className:ie()("ig-grid_cell","cell-commission",{[`cell-commission--${f}`]:!0})},n.value?A(n.value,n.currency):"-"),t&&i.a.createElement("div",{className:ie()("ig-grid_cell","cell-charges",{[`cell-charges--${f}`]:!0})},t.value?A(t.value,t.currency):"-"),e&&i.a.createElement("div",{className:ie()("ig-grid_cell","text-profitloss",{[`text-profitloss--${f}`]:!0,"text-price-up":e.value>0,"text-price-down":e.value<0})},e.value?A(e.value):A(0)),f===Y.LicensedCrypto.type&&i.a.createElement(i.a.Fragment,null,i.a.createElement("div",{className:ie()("ig-grid_cell","cell-from")},v),i.a.createElement("div",{className:ie()("ig-grid_cell","cell-to")},b),i.a.createElement("div",{className:ie()("ig-grid_cell","cell-reference")},_)))}
var ae=({data:e,historyType:t,hasLongDate:r})=>{const{formatCurrency:o,t:a}=h(),{clientLocale:s,currencyIsoCode:c}=k(),[l,d]=Object(n.useState)(null),[u,y]=Object(n.useState)(null),p=t.type
Object(n.useEffect)((()=>{const t=p===Y.Leverage.type
if(t){const t=null==e?void 0:e.reduce(((e,t)=>e+(Number.isNaN(t.plAmountInt)?0:t.plAmountInt)),0).toFixed(2)
y(t)}e&&d(e.length>1&&t&&(null==e?void 0:e.every((e=>e.currencyIsoCode===c))))}),[e,p,u,c])
const f=p===Y.LicensedCrypto.type?"ig-history.date":"ig-history.date-time"
return i.a.createElement(i.a.Fragment,null,e&&e.length?i.a.createElement("div",{className:ie()("ig-transaction-history","ig-grid",{[`history-${p}`]:!0})},i.a.createElement("div",{className:"ig-grid_header"},i.a.createElement("div",{className:ie()("ig-grid_header-item","cell-date",{"cell-date--long":r})},a(f)),p!==Y.LicensedCrypto.type&&i.a.createElement("div",{className:ie()("ig-grid_header-item","cell-market-name",{[`cell-market-name--${p}`]:!0})},a("ig-history.market")),(p===Y.Leverage.type||p===Y.Options.type)&&i.a.createElement(i.a.Fragment,null,i.a.createElement("div",{className:ie()("ig-grid_header-item","cell-size",{[`cell-size--${p}`]:!0})},a("ig-history.position")),i.a.createElement("div",{className:ie()("ig-grid_header-item","opening-level",{[`opening-level--${p}`]:!0})},a("ig-history.opening")),i.a.createElement("div",{className:"ig-grid_header-item closing-level"},a("ig-history.closing")),i.a.createElement("div",{className:ie()("ig-grid_header-item","text-profitloss",{[`text-profitloss--${p}`]:!0})},a("ig-history.profit-loss"))),p===Y.ShareDealing.type&&i.a.createElement(i.a.Fragment,null,i.a.createElement("div",{className:ie()("ig-grid_header-item","cell-size",{[`cell-size--${p}`]:!0})},a("ig-history.quantity")),i.a.createElement("div",{className:ie()("ig-grid_header-item","opening-level",{[`opening-level--${p}`]:!0})},a("ig-history.price")),i.a.createElement("div",{className:ie()("ig-grid_header-item","cell-consideration",{[`cell-consideration--${p}`]:!0})},a("ig-history.consideration")),i.a.createElement("div",{className:ie()("ig-grid_header-item","cell-commission",{[`cell-commission--${p}`]:!0})},a("ig-history.commission")),i.a.createElement("div",{className:ie()("ig-grid_header-item","cell-charges",{[`cell-charges--${p}`]:!0})},a("ig-history.charges")),i.a.createElement("div",{className:ie()("ig-grid_header-item","text-profitloss",{[`text-profitloss--${p}`]:!0})},a("ig-history.value"))),p===Y.LicensedCrypto.type&&i.a.createElement(i.a.Fragment,null,i.a.createElement("div",{className:ie()("ig-grid_header-item","cell-from")},a("ig-history.from")),i.a.createElement("div",{className:ie()("ig-grid_header-item","cell-to")},a("ig-history.to")),i.a.createElement("div",{className:ie()("ig-grid_header-item","cell-reference")},a("ig-history.reference")))),i.a.createElement("div",{className:"ig-grid_body"},i.a.createElement("ul",{className:"infinite-list-content"},e.map((e=>i.a.createElement(oe,Object.assign({key:e.id,hasLongDate:r},e)))),l&&i.a.createElement("div",{className:ie()("ig-grid_row")},i.a.createElement("strong",{className:"total-row_label"},a("ig-history.total")),i.a.createElement("div",{"data-testid":"history-total-row",className:ie()("ig-grid_cell","text-profitloss",{"text-price-up":u>0,"text-price-down":u<0})},o({value:u,isoCode:c,clientLocale:s})))))):i.a.createElement("div",{className:"ig-transaction-history ig-grid no-history"},i.a.createElement("p",{className:"ig-grid_empty"},a("ig-history.no-closed-positions"))))}
var se=({isPhysicalAccount:e,myIGHistoryLink:t,isShareDealing:r,isOptions:n,isCrypto:o,isWhiteLabel:a,onContentDidRender:s,proxyAccountId:c})=>{const l=re(r,n,o,a,c,s),{t:d}=h()
let u,y,p,f
return o&&e?(u="ig-history.history-header-crypto",y="ig-history.history-body-crypto",f="ig-history.error-fetching-crypto",p="ig-history.recently-traded-header-licensed-crypto"):e?(u="ig-history.history-header",y="ig-history.history-body",p="ig-history.recently-traded-header",f="ig-history.error-fetching"):(u="ig-history.history-header",y="ig-history.history-body-p-l",p="ig-history.recently-closed-header",f="ig-history.error-fetching"),i.a.createElement("div",{className:"history"},i.a.createElement("h2",{className:"history-flyout_header-text"},d(u)),!a&&i.a.createElement(i.a.Fragment,null,i.a.createElement("p",{className:"history-flyout_body-text"},d(y)),i.a.createElement("a",{href:t,className:"history-flyout_my-ig-link"},d("ig-history.detailed-link"))),i.a.createElement("h2",{className:"ig-transaction-history_header"},d(p)),l.error?i.a.createElement("div",{className:"ig-transaction-history ig-grid no-history"},i.a.createElement("p",{className:"ig-grid_empty"},d(f))):l.isLoading?i.a.createElement("div",{className:"ig-transaction-history ig-grid no-history"},i.a.createElement("span",{"data-testid":"loading-span",className:"data-loader_spinner"})):i.a.createElement(ae,l),l.isAmerican&&i.a.createElement("p",{className:"history-flyout-statement"},d("ig-history.transaction-history-request-statement"),i.a.createElement("strong",null,d("ig-history.further-details-statement-start"),i.a.createElement("a",{className:"history-flyout-statement-link",href:d("ig-history.transaction-history-request-url")},d("ig-history.further-details-statement-end")))))},ce=r(34)
r.n(ce).a.use()
t.default=e=>i.a.createElement(M,e,i.a.createElement(u,{translations:e.translations,clientLocale:e.sessionData.clientLocale,timezoneOffset:e.sessionData.timezoneOffset},i.a.createElement(se,{isPhysicalAccount:e.isPhysicalAccount,myIGHistoryLink:e.myIGHistoryLink,isShareDealing:e.isShareDealing,isOptions:e.isOptions,isCrypto:e.isCrypto,isWhiteLabel:e.isWhiteLabel,proxyAccountId:e.proxyAccountId})))}}])
