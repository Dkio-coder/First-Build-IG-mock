(this["webpackJsonp@iggroup/alerts"]=this["webpackJsonp@iggroup/alerts"]||[]).push([[17],Array(25).concat([function(e,t,n){e.exports=n(108)()},function(e,t,n){"use strict"
t.__esModule=!0,t.default=function(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}},function(e,t,n){"use strict"
t.__esModule=!0
var r,o=n(85),i=(r=o)&&r.__esModule?r:{default:r}
t.default=function(){function e(e,t){for(var n=0;n<t.length;n++){var r=t[n]
r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),(0,i.default)(e,r.key,r)}}return function(t,n,r){return n&&e(t.prototype,n),r&&e(t,r),t}}()},function(e,t){var n=e.exports={version:"2.6.10"}
"number"==typeof __e&&(__e=n)},function(e,t,n){e.exports={default:n(110),__esModule:!0}},function(e,t,n){"use strict"
t.__esModule=!0
var r,o=n(86),i=(r=o)&&r.__esModule?r:{default:r}
t.default=function(e,t){if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called")
return!t||"object"!==(void 0===t?"undefined":(0,i.default)(t))&&"function"!=typeof t?e:t}},function(e,t,n){"use strict"
t.__esModule=!0
var r=l(n(133)),o=l(n(137)),i=l(n(86))
function l(e){return e&&e.__esModule?e:{default:e}}t.default=function(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+(void 0===t?"undefined":(0,i.default)(t)))
e.prototype=(0,o.default)(t&&t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),t&&(r.default?(0,r.default)(e,t):e.__proto__=t)}},function(e,t){var n=e.exports="undefined"!=typeof window&&window.Math==Math?window:"undefined"!=typeof self&&self.Math==Math?self:Function("return this")()
"number"==typeof __g&&(__g=n)},function(e,t,n){var r=n(61)("wks"),o=n(53),i=n(32).Symbol,l="function"==typeof i;(e.exports=function(e){return r[e]||(r[e]=l&&i[e]||(l?i:o)("Symbol."+e))}).store=r},function(e,t,n){var r

;/*!
  Copyright (c) 2017 Jed Watson.
  Licensed under the MIT License (MIT), see
  http://jedwatson.github.io/classnames
*/(function(){"use strict"
var n={}.hasOwnProperty
function o(){for(var e=[],t=0;t<arguments.length;t++){var r=arguments[t]
if(r){var i=typeof r
if("string"===i||"number"===i)e.push(r)
else if(Array.isArray(r)&&r.length){var l=o.apply(null,r)
l&&e.push(l)}else if("object"===i)for(var a in r)n.call(r,a)&&r[a]&&e.push(a)}}return e.join(" ")}e.exports?(o.default=o,e.exports=o):void 0===(r=function(){return o}.apply(t,[]))||(e.exports=r)})()},function(e,t,n){var r=n(32),o=n(28),i=n(45),l=n(42),a=n(41),s="prototype",c=function(e,t,n){var u,d,h,f=e&c.F,p=e&c.G,m=e&c.S,g=e&c.P,v=e&c.B,_=e&c.W,y=p?o:o[t]||(o[t]={}),b=y[s],S=p?r:m?r[t]:(r[t]||{})[s]
for(u in p&&(n=t),n)(d=!f&&S&&void 0!==S[u])&&a(y,u)||(h=d?S[u]:n[u],y[u]=p&&"function"!=typeof S[u]?n[u]:v&&d?i(h,r):_&&S[u]==h?function(e){var t=function(t,n,r){if(this instanceof e){switch(arguments.length){case 0:return new e
case 1:return new e(t)
case 2:return new e(t,n)}return new e(t,n,r)}return e.apply(this,arguments)}
return t[s]=e[s],t}(h):g&&"function"==typeof h?i(Function.call,h):h,g&&((y.virtual||(y.virtual={}))[u]=h,e&c.R&&b&&!b[u]&&l(b,u,h)))}
c.F=1,c.G=2,c.S=4,c.P=8,c.B=16,c.W=32,c.U=64,c.R=128,e.exports=c},function(e,t,n){var r=n(40)
e.exports=function(e){if(!r(e))throw TypeError(e+" is not an object!")
return e}},function(e,t,n){"use strict"
t.__esModule=!0
var r,o=n(94),i=(r=o)&&r.__esModule?r:{default:r}
t.default=i.default||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]
for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e}},function(e,t,n){var r=n(36),o=n(84),i=n(64),l=Object.defineProperty
t.f=n(39)?Object.defineProperty:function(e,t,n){if(r(e),t=i(t,!0),r(n),o)try{return l(e,t,n)}catch(a){}if("get"in n||"set"in n)throw TypeError("Accessors not supported!")
return"value"in n&&(e[t]=n.value),e}},function(e,t,n){e.exports=!n(46)((function(){return 7!=Object.defineProperty({},"a",{get:function(){return 7}}).a}))},function(e,t){e.exports=function(e){return"object"==typeof e?null!==e:"function"==typeof e}},function(e,t){var n={}.hasOwnProperty
e.exports=function(e,t){return n.call(e,t)}},function(e,t,n){var r=n(38),o=n(49)
e.exports=n(39)?function(e,t,n){return r.f(e,t,o(1,n))}:function(e,t,n){return e[t]=n,e}},function(e,t,n){var r=n(90),o=n(59)
e.exports=function(e){return r(o(e))}},function(e,t,n){var r=n(59)
e.exports=function(e){return Object(r(e))}},function(e,t,n){var r=n(54)
e.exports=function(e,t,n){if(r(e),void 0===t)return e
switch(n){case 1:return function(n){return e.call(t,n)}
case 2:return function(n,r){return e.call(t,n,r)}
case 3:return function(n,r,o){return e.call(t,n,r,o)}}return function(){return e.apply(t,arguments)}}},function(e,t){e.exports=function(e){try{return!!e()}catch(t){return!0}}},function(e,t){e.exports={}},function(e,t){e.exports=!0},function(e,t){e.exports=function(e,t){return{enumerable:!(1&e),configurable:!(2&e),writable:!(4&e),value:t}}},function(e,t,n){"use strict"
var r=n(116)(!0)
n(87)(String,"String",(function(e){this._t=String(e),this._i=0}),(function(){var e,t=this._t,n=this._i
return n>=t.length?{value:void 0,done:!0}:(e=r(t,n),this._i+=e.length,{value:e,done:!1})}))},function(e,t,n){var r=n(89),o=n(68)
e.exports=Object.keys||function(e){return r(e,o)}},function(e,t){var n={}.toString
e.exports=function(e){return n.call(e).slice(8,-1)}},function(e,t){var n=0,r=Math.random()
e.exports=function(e){return"Symbol(".concat(void 0===e?"":e,")_",(++n+r).toString(36))}},function(e,t){e.exports=function(e){if("function"!=typeof e)throw TypeError(e+" is not a function!")
return e}},function(e,t,n){var r=n(38).f,o=n(41),i=n(33)("toStringTag")
e.exports=function(e,t,n){e&&!o(e=n?e:e.prototype,i)&&r(e,i,{configurable:!0,value:t})}},function(e,t,n){n(121)
for(var r=n(32),o=n(42),i=n(47),l=n(33)("toStringTag"),a="CSSRuleList,CSSStyleDeclaration,CSSValueList,ClientRectList,DOMRectList,DOMStringList,DOMTokenList,DataTransferItemList,FileList,HTMLAllCollection,HTMLCollection,HTMLFormElement,HTMLSelectElement,MediaList,MimeTypeArray,NamedNodeMap,NodeList,PaintRequestList,Plugin,PluginArray,SVGLengthList,SVGNumberList,SVGPathSegList,SVGPointList,SVGStringList,SVGTransformList,SourceBufferList,StyleSheetList,TextTrackCueList,TextTrackList,TouchList".split(","),s=0;s<a.length;s++){var c=a[s],u=r[c],d=u&&u.prototype
d&&!d[l]&&o(d,l,c),i[c]=i.Array}},function(e,t){t.f={}.propertyIsEnumerable},function(e,t){var n
n=function(){return this}()
try{n=n||new Function("return this")()}catch(r){"object"==typeof window&&(n=window)}e.exports=n},function(e,t){e.exports=function(e){if(null==e)throw TypeError("Can't call method on  "+e)
return e}},function(e,t,n){var r=n(61)("keys"),o=n(53)
e.exports=function(e){return r[e]||(r[e]=o(e))}},function(e,t,n){var r=n(28),o=n(32),i="__core-js_shared__",l=o[i]||(o[i]={});(e.exports=function(e,t){return l[e]||(l[e]=void 0!==t?t:{})})("versions",[]).push({version:r.version,mode:n(48)?"pure":"global",copyright:"© 2019 Denis Pushkarev (zloirock.ru)"})},function(e,t,n){var r=n(35),o=n(28),i=n(46)
e.exports=function(e,t){var n=(o.Object||{})[e]||Object[e],l={}
l[e]=t(n),r(r.S+r.F*i((function(){n(1)})),"Object",l)}},function(e,t,n){var r=n(40),o=n(32).document,i=r(o)&&r(o.createElement)
e.exports=function(e){return i?o.createElement(e):{}}},function(e,t,n){var r=n(40)
e.exports=function(e,t){if(!r(e))return e
var n,o
if(t&&"function"==typeof(n=e.toString)&&!r(o=n.call(e)))return o
if("function"==typeof(n=e.valueOf)&&!r(o=n.call(e)))return o
if(!t&&"function"==typeof(n=e.toString)&&!r(o=n.call(e)))return o
throw TypeError("Can't convert object to primitive value")}},function(e,t){var n=Math.ceil,r=Math.floor
e.exports=function(e){return isNaN(e=+e)?0:(e>0?r:n)(e)}},function(e,t,n){var r=n(36),o=n(118),i=n(68),l=n(60)("IE_PROTO"),a=function(){},s="prototype",c=function(){var e,t=n(63)("iframe"),r=i.length
for(t.style.display="none",n(91).appendChild(t),t.src="javascript:",(e=t.contentWindow.document).open(),e.write("<script>document.F=Object<\/script>"),e.close(),c=e.F;r--;)delete c[s][i[r]]
return c()}
e.exports=Object.create||function(e,t){var n
return null!==e?(a[s]=r(e),n=new a,a[s]=null,n[l]=e):n=c(),void 0===t?n:o(n,t)}},function(e,t,n){var r=n(65),o=Math.min
e.exports=function(e){return e>0?o(r(e),9007199254740991):0}},function(e,t){e.exports="constructor,hasOwnProperty,isPrototypeOf,propertyIsEnumerable,toLocaleString,toString,valueOf".split(",")},function(e,t,n){t.f=n(33)},function(e,t,n){var r=n(32),o=n(28),i=n(48),l=n(69),a=n(38).f
e.exports=function(e){var t=o.Symbol||(o.Symbol=i?{}:r.Symbol||{})
"_"==e.charAt(0)||e in t||a(t,e,{value:l.f(e)})}},function(e,t){t.f=Object.getOwnPropertySymbols},function(e,t,n){var r=n(57),o=n(49),i=n(43),l=n(64),a=n(41),s=n(84),c=Object.getOwnPropertyDescriptor
t.f=n(39)?c:function(e,t){if(e=i(e),t=l(t,!0),s)try{return c(e,t)}catch(n){}if(a(e,t))return o(!r.f.call(e,t),e[t])}},function(e,t,n){"use strict"
t.__esModule=!0,t.default=function(e,t){var n={}
for(var r in e)t.indexOf(r)>=0||Object.prototype.hasOwnProperty.call(e,r)&&(n[r]=e[r])
return n}},function(e,t,n){e.exports={default:n(143),__esModule:!0}},function(e,t,n){var r=n(52),o=n(33)("toStringTag"),i="Arguments"==r(function(){return arguments}())
e.exports=function(e){var t,n,l
return void 0===e?"Undefined":null===e?"Null":"string"==typeof(n=function(e,t){try{return e[t]}catch(n){}}(t=Object(e),o))?n:i?r(t):"Object"==(l=r(t))&&"function"==typeof t.callee?"Arguments":l}},function(e,t,n){var r=n(75),o=n(33)("iterator"),i=n(47)
e.exports=n(28).getIteratorMethod=function(e){if(null!=e)return e[o]||e["@@iterator"]||i[r(e)]}},function(e,t,n){"use strict"
var r=n(54)
function o(e){var t,n
this.promise=new e((function(e,r){if(void 0!==t||void 0!==n)throw TypeError("Bad Promise constructor")
t=e,n=r})),this.resolve=r(t),this.reject=r(n)}e.exports.f=function(e){return new o(e)}},function(e,t,n){var r=n(179)
e.exports=function(e){return null==e?"":r(e)}},function(e,t,n){var r=n(103).Symbol
e.exports=r},function(e,t,n){"use strict"
var r=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}}
Object.defineProperty(t,"__esModule",{value:!0})
const o=r(n(191))
t.default=o.default},function(e,t,n){"use strict"
Object.defineProperty(t,"__esModule",{value:!0}),Object.defineProperty(t,"default",{enumerable:!0,get:function(){return o.default}})
var r,o=(r=n(107))&&r.__esModule?r:{default:r}},function(e,t,n){var r,o,i;/*! tether 1.4.7 */o=[],r=function(){"use strict"
var e=function(){function e(e,t){for(var n=0;n<t.length;n++){var r=t[n]
r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}return function(t,n,r){return n&&e(t.prototype,n),r&&e(t,r),t}}()
function t(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}var n=void 0
void 0===n&&(n={modules:[]})
var r=null
function o(e){var t=e.getBoundingClientRect(),n={}
for(var r in t)n[r]=t[r]
try{if(e.ownerDocument!==document){var i=e.ownerDocument.defaultView.frameElement
if(i){var l=o(i)
n.top+=l.top,n.bottom+=l.top,n.left+=l.left,n.right+=l.left}}}catch(a){}return n}function i(e){var t=(getComputedStyle(e)||{}).position,n=[]
if("fixed"===t)return[e]
for(var r=e;(r=r.parentNode)&&r&&1===r.nodeType;){var o=void 0
try{o=getComputedStyle(r)}catch(c){}if(null==o)return n.push(r),n
var i=o,l=i.overflow,a=i.overflowX,s=i.overflowY;/(auto|scroll|overlay)/.test(l+s+a)&&("absolute"!==t||["relative","absolute","fixed"].indexOf(o.position)>=0)&&n.push(r)}return n.push(e.ownerDocument.body),e.ownerDocument!==document&&n.push(e.ownerDocument.defaultView),n}var l,a=(l=0,function(){return++l}),s={},c=function(){var e=r
e&&document.body.contains(e)||((e=document.createElement("div")).setAttribute("data-tether-id",a()),m(e.style,{top:0,left:0,position:"absolute"}),document.body.appendChild(e),r=e)
var t=e.getAttribute("data-tether-id")
return void 0===s[t]&&(s[t]=o(e),x((function(){delete s[t]}))),s[t]}
function u(){r&&document.body.removeChild(r),r=null}function d(e){var t=void 0
e===document?(t=document,e=document.documentElement):t=e.ownerDocument
var n=t.documentElement,r=o(e),i=c()
return r.top-=i.top,r.left-=i.left,void 0===r.width&&(r.width=document.body.scrollWidth-r.left-r.right),void 0===r.height&&(r.height=document.body.scrollHeight-r.top-r.bottom),r.top=r.top-n.clientTop,r.left=r.left-n.clientLeft,r.right=t.body.clientWidth-r.width-r.left,r.bottom=t.body.clientHeight-r.height-r.top,r}function h(e){return e.offsetParent||document.documentElement}var f=null
function p(){if(f)return f
var e=document.createElement("div")
e.style.width="100%",e.style.height="200px"
var t=document.createElement("div")
m(t.style,{position:"absolute",top:0,left:0,pointerEvents:"none",visibility:"hidden",width:"200px",height:"150px",overflow:"hidden"}),t.appendChild(e),document.body.appendChild(t)
var n=e.offsetWidth
t.style.overflow="scroll"
var r=e.offsetWidth
n===r&&(r=t.clientWidth),document.body.removeChild(t)
var o=n-r
return f={width:o,height:o}}function m(){var e=arguments.length<=0||void 0===arguments[0]?{}:arguments[0],t=[]
return Array.prototype.push.apply(t,arguments),t.slice(1).forEach((function(t){if(t)for(var n in t)({}).hasOwnProperty.call(t,n)&&(e[n]=t[n])})),e}function g(e,t){if(void 0!==e.classList)t.split(" ").forEach((function(t){t.trim()&&e.classList.remove(t)}))
else{var n=new RegExp("(^| )"+t.split(" ").join("|")+"( |$)","gi"),r=y(e).replace(n," ")
b(e,r)}}function v(e,t){if(void 0!==e.classList)t.split(" ").forEach((function(t){t.trim()&&e.classList.add(t)}))
else{g(e,t)
var n=y(e)+" "+t
b(e,n)}}function _(e,t){if(void 0!==e.classList)return e.classList.contains(t)
var n=y(e)
return new RegExp("(^| )"+t+"( |$)","gi").test(n)}function y(e){return e.className instanceof e.ownerDocument.defaultView.SVGAnimatedString?e.className.baseVal:e.className}function b(e,t){e.setAttribute("class",t)}function S(e,t,n){n.forEach((function(n){-1===t.indexOf(n)&&_(e,n)&&g(e,n)})),t.forEach((function(t){_(e,t)||v(e,t)}))}var w=[],x=function(e){w.push(e)},C=function(){for(var e=void 0;e=w.pop();)e()},T=function(){function n(){t(this,n)}return e(n,[{key:"on",value:function(e,t,n){var r=!(arguments.length<=3||void 0===arguments[3])&&arguments[3]
void 0===this.bindings&&(this.bindings={}),void 0===this.bindings[e]&&(this.bindings[e]=[]),this.bindings[e].push({handler:t,ctx:n,once:r})}},{key:"once",value:function(e,t,n){this.on(e,t,n,!0)}},{key:"off",value:function(e,t){if(void 0!==this.bindings&&void 0!==this.bindings[e])if(void 0===t)delete this.bindings[e]
else for(var n=0;n<this.bindings[e].length;)this.bindings[e][n].handler===t?this.bindings[e].splice(n,1):++n}},{key:"trigger",value:function(e){if(void 0!==this.bindings&&this.bindings[e]){for(var t=0,n=arguments.length,r=Array(n>1?n-1:0),o=1;o<n;o++)r[o-1]=arguments[o]
for(;t<this.bindings[e].length;){var i=this.bindings[e][t],l=i.handler,a=i.ctx,s=i.once,c=a
void 0===c&&(c=this),l.apply(c,r),s?this.bindings[e].splice(t,1):++t}}}}]),n}()
n.Utils={getActualBoundingClientRect:o,getScrollParents:i,getBounds:d,getOffsetParent:h,extend:m,addClass:v,removeClass:g,hasClass:_,updateClasses:S,defer:x,flush:C,uniqueId:a,Evented:T,getScrollBarSize:p,removeUtilElements:u}
var E=function(){function e(e,t){var n=[],r=!0,o=!1,i=void 0
try{for(var l,a=e[Symbol.iterator]();!(r=(l=a.next()).done)&&(n.push(l.value),!t||n.length!==t);r=!0);}catch(s){o=!0,i=s}finally{try{!r&&a.return&&a.return()}finally{if(o)throw i}}return n}return function(t,n){if(Array.isArray(t))return t
if(Symbol.iterator in Object(t))return e(t,n)
throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),R=(e=function(){function e(e,t){for(var n=0;n<t.length;n++){var r=t[n]
r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}return function(t,n,r){return n&&e(t.prototype,n),r&&e(t,r),t}}(),function(e,t,n){for(var r=!0;r;){var o=e,i=t,l=n
r=!1,null===o&&(o=Function.prototype)
var a=Object.getOwnPropertyDescriptor(o,i)
if(void 0!==a){if("value"in a)return a.value
var s=a.get
if(void 0===s)return
return s.call(l)}var c=Object.getPrototypeOf(o)
if(null===c)return
e=c,t=i,n=l,r=!0,a=c=void 0}})
function t(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function I(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+typeof t)
e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)}if(void 0===n)throw new Error("You must include the utils.js file before tether.js")
var i=(Z=n.Utils).getScrollParents,h=(d=Z.getBounds,Z.getOffsetParent),v=(m=Z.extend,Z.addClass),g=Z.removeClass,p=(S=Z.updateClasses,x=Z.defer,C=Z.flush,Z.getScrollBarSize),u=Z.removeUtilElements
function O(e,t){var n=arguments.length<=2||void 0===arguments[2]?1:arguments[2]
return e+n>=t&&t>=e-n}var k,M,z,A,P=function(){if("undefined"==typeof document)return""
for(var e=document.createElement("div"),t=["transform","WebkitTransform","OTransform","MozTransform","msTransform"],n=0;n<t.length;++n){var r=t[n]
if(void 0!==e.style[r])return r}}(),L=[],N=function(){L.forEach((function(e){e.position(!1)})),C()}
function D(){return"object"==typeof performance&&"function"==typeof performance.now?performance.now():+new Date}k=null,M=null,z=null,A=function e(){if(void 0!==M&&M>16)return M=Math.min(M-16,250),void(z=setTimeout(e,250))
void 0!==k&&D()-k<10||(null!=z&&(clearTimeout(z),z=null),k=D(),N(),M=D()-k)},"undefined"!=typeof window&&void 0!==window.addEventListener&&["resize","scroll","touchmove"].forEach((function(e){window.addEventListener(e,A)}))
var j={center:"center",left:"right",right:"left"},G={middle:"middle",top:"bottom",bottom:"top"},F={top:0,left:0,middle:"50%",center:"50%",bottom:"100%",right:"100%"},W=function(e,t){var n=e.left,r=e.top
return"auto"===n&&(n=j[t.left]),"auto"===r&&(r=G[t.top]),{left:n,top:r}},H=function(e){var t=e.left,n=e.top
return void 0!==F[e.left]&&(t=F[e.left]),void 0!==F[e.top]&&(n=F[e.top]),{left:t,top:n}}
function U(){for(var e={top:0,left:0},t=arguments.length,n=Array(t),r=0;r<t;r++)n[r]=arguments[r]
return n.forEach((function(t){var n=t.top,r=t.left
"string"==typeof n&&(n=parseFloat(n,10)),"string"==typeof r&&(r=parseFloat(r,10)),e.top+=n,e.left+=r})),e}function B(e,t){return"string"==typeof e.left&&-1!==e.left.indexOf("%")&&(e.left=parseFloat(e.left,10)/100*t.width),"string"==typeof e.top&&-1!==e.top.indexOf("%")&&(e.top=parseFloat(e.top,10)/100*t.height),e}var V=function(e){var t=e.split(" "),n=E(t,2)
return{top:n[0],left:n[1]}},$=V,q=function(r){function o(e){var r=this
t(this,o),R(Object.getPrototypeOf(o.prototype),"constructor",this).call(this),this.position=this.position.bind(this),L.push(this),this.history=[],this.setOptions(e,!1),n.modules.forEach((function(e){void 0!==e.initialize&&e.initialize.call(r)})),this.position()}return I(o,r),e(o,[{key:"getClass",value:function(){var e=arguments.length<=0||void 0===arguments[0]?"":arguments[0],t=this.options.classes
return void 0!==t&&t[e]?this.options.classes[e]:this.options.classPrefix?this.options.classPrefix+"-"+e:e}},{key:"setOptions",value:function(e){var t=this,n=arguments.length<=1||void 0===arguments[1]||arguments[1],r={offset:"0 0",targetOffset:"0 0",targetAttachment:"auto auto",classPrefix:"tether"}
this.options=m(r,e)
var o=this.options,l=o.element,a=o.target,s=o.targetModifier
if(this.element=l,this.target=a,this.targetModifier=s,"viewport"===this.target?(this.target=document.body,this.targetModifier="visible"):"scroll-handle"===this.target&&(this.target=document.body,this.targetModifier="scroll-handle"),["element","target"].forEach((function(e){if(void 0===t[e])throw new Error("Tether Error: Both element and target must be defined")
void 0!==t[e].jquery?t[e]=t[e][0]:"string"==typeof t[e]&&(t[e]=document.querySelector(t[e]))})),v(this.element,this.getClass("element")),!1!==this.options.addTargetClasses&&v(this.target,this.getClass("target")),!this.options.attachment)throw new Error("Tether Error: You must provide an attachment")
this.targetAttachment=$(this.options.targetAttachment),this.attachment=$(this.options.attachment),this.offset=V(this.options.offset),this.targetOffset=V(this.options.targetOffset),void 0!==this.scrollParents&&this.disable(),"scroll-handle"===this.targetModifier?this.scrollParents=[this.target]:this.scrollParents=i(this.target),!1!==this.options.enabled&&this.enable(n)}},{key:"getTargetBounds",value:function(){if(void 0===this.targetModifier)return d(this.target)
if("visible"===this.targetModifier)return this.target===document.body?{top:pageYOffset,left:pageXOffset,height:innerHeight,width:innerWidth}:((i={height:(e=d(this.target)).height,width:e.width,top:e.top,left:e.left}).height=Math.min(i.height,e.height-(pageYOffset-e.top)),i.height=Math.min(i.height,e.height-(e.top+e.height-(pageYOffset+innerHeight))),i.height=Math.min(innerHeight,i.height),i.height-=2,i.width=Math.min(i.width,e.width-(pageXOffset-e.left)),i.width=Math.min(i.width,e.width-(e.left+e.width-(pageXOffset+innerWidth))),i.width=Math.min(innerWidth,i.width),i.width-=2,i.top<pageYOffset&&(i.top=pageYOffset),i.left<pageXOffset&&(i.left=pageXOffset),i)
if("scroll-handle"===this.targetModifier){var e=void 0,t=this.target
t===document.body?(t=document.documentElement,e={left:pageXOffset,top:pageYOffset,height:innerHeight,width:innerWidth}):e=d(t)
var n=getComputedStyle(t),r=0;(t.scrollWidth>t.clientWidth||[n.overflow,n.overflowX].indexOf("scroll")>=0||this.target!==document.body)&&(r=15)
var o=e.height-parseFloat(n.borderTopWidth)-parseFloat(n.borderBottomWidth)-r,i={width:15,height:.975*o*(o/t.scrollHeight),left:e.left+e.width-parseFloat(n.borderLeftWidth)-15},l=0
o<408&&this.target===document.body&&(l=-11e-5*Math.pow(o,2)-.00727*o+22.58),this.target!==document.body&&(i.height=Math.max(i.height,24))
var a=this.target.scrollTop/(t.scrollHeight-o)
return i.top=a*(o-i.height-l)+e.top+parseFloat(n.borderTopWidth),this.target===document.body&&(i.height=Math.max(i.height,24)),i}}},{key:"clearCache",value:function(){this._cache={}}},{key:"cache",value:function(e,t){return void 0===this._cache&&(this._cache={}),void 0===this._cache[e]&&(this._cache[e]=t.call(this)),this._cache[e]}},{key:"enable",value:function(){var e=this,t=arguments.length<=0||void 0===arguments[0]||arguments[0]
!1!==this.options.addTargetClasses&&v(this.target,this.getClass("enabled")),v(this.element,this.getClass("enabled")),this.enabled=!0,this.scrollParents.forEach((function(t){t!==e.target.ownerDocument&&t.addEventListener("scroll",e.position)})),t&&this.position()}},{key:"disable",value:function(){var e=this
g(this.target,this.getClass("enabled")),g(this.element,this.getClass("enabled")),this.enabled=!1,void 0!==this.scrollParents&&this.scrollParents.forEach((function(t){t.removeEventListener("scroll",e.position)}))}},{key:"destroy",value:function(){var e=this
this.disable(),L.forEach((function(t,n){t===e&&L.splice(n,1)})),0===L.length&&u()}},{key:"updateAttachClasses",value:function(e,t){var n=this
e=e||this.attachment,t=t||this.targetAttachment
var r=["left","top","bottom","right","middle","center"]
void 0!==this._addAttachClasses&&this._addAttachClasses.length&&this._addAttachClasses.splice(0,this._addAttachClasses.length),void 0===this._addAttachClasses&&(this._addAttachClasses=[])
var o=this._addAttachClasses
e.top&&o.push(this.getClass("element-attached")+"-"+e.top),e.left&&o.push(this.getClass("element-attached")+"-"+e.left),t.top&&o.push(this.getClass("target-attached")+"-"+t.top),t.left&&o.push(this.getClass("target-attached")+"-"+t.left)
var i=[]
r.forEach((function(e){i.push(n.getClass("element-attached")+"-"+e),i.push(n.getClass("target-attached")+"-"+e)})),x((function(){void 0!==n._addAttachClasses&&(S(n.element,n._addAttachClasses,i),!1!==n.options.addTargetClasses&&S(n.target,n._addAttachClasses,i),delete n._addAttachClasses)}))}},{key:"position",value:function(){var e=this,t=arguments.length<=0||void 0===arguments[0]||arguments[0]
if(this.enabled){this.clearCache()
var r=W(this.targetAttachment,this.attachment)
this.updateAttachClasses(this.attachment,r)
var o=this.cache("element-bounds",(function(){return d(e.element)})),i=o.width,l=o.height
if(0===i&&0===l&&void 0!==this.lastSize){var a=this.lastSize
i=a.width,l=a.height}else this.lastSize={width:i,height:l}
var s=this.cache("target-bounds",(function(){return e.getTargetBounds()})),c=s,u=B(H(this.attachment),{width:i,height:l}),f=B(H(r),c),m=B(this.offset,{width:i,height:l}),g=B(this.targetOffset,c)
u=U(u,m),f=U(f,g)
for(var v=s.left+f.left-u.left,_=s.top+f.top-u.top,y=0;y<n.modules.length;++y){var b=n.modules[y].position.call(this,{left:v,top:_,targetAttachment:r,targetPos:s,elementPos:o,offset:u,targetOffset:f,manualOffset:m,manualTargetOffset:g,scrollbarSize:T,attachment:this.attachment})
if(!1===b)return!1
void 0!==b&&"object"==typeof b&&(_=b.top,v=b.left)}var S={page:{top:_,left:v},viewport:{top:_-pageYOffset,bottom:pageYOffset-_-l+innerHeight,left:v-pageXOffset,right:pageXOffset-v-i+innerWidth}},w=this.target.ownerDocument,x=w.defaultView,T=void 0
return x.innerHeight>w.documentElement.clientHeight&&(T=this.cache("scrollbar-size",p),S.viewport.bottom-=T.height),x.innerWidth>w.documentElement.clientWidth&&(T=this.cache("scrollbar-size",p),S.viewport.right-=T.width),-1!==["","static"].indexOf(w.body.style.position)&&-1!==["","static"].indexOf(w.body.parentElement.style.position)||(S.page.bottom=w.body.scrollHeight-_-l,S.page.right=w.body.scrollWidth-v-i),void 0!==this.options.optimizations&&!1!==this.options.optimizations.moveElement&&void 0===this.targetModifier&&function(){var t=e.cache("target-offsetparent",(function(){return h(e.target)})),n=e.cache("target-offsetparent-bounds",(function(){return d(t)})),r=getComputedStyle(t),o=n,i={}
if(["Top","Left","Bottom","Right"].forEach((function(e){i[e.toLowerCase()]=parseFloat(r["border"+e+"Width"])})),n.right=w.body.scrollWidth-n.left-o.width+i.right,n.bottom=w.body.scrollHeight-n.top-o.height+i.bottom,S.page.top>=n.top+i.top&&S.page.bottom>=n.bottom&&S.page.left>=n.left+i.left&&S.page.right>=n.right){var l=t.scrollTop,a=t.scrollLeft
S.offset={top:S.page.top-n.top+l-i.top,left:S.page.left-n.left+a-i.left}}}(),this.move(S),this.history.unshift(S),this.history.length>3&&this.history.pop(),t&&C(),!0}}},{key:"move",value:function(e){var t=this
if(void 0!==this.element.parentNode){var n={}
for(var r in e)for(var o in n[r]={},e[r]){for(var i=!1,l=0;l<this.history.length;++l){var a=this.history[l]
if(void 0!==a[r]&&!O(a[r][o],e[r][o])){i=!0
break}}i||(n[r][o]=!0)}var s={top:"",left:"",right:"",bottom:""},c=function(e,n){if(!1!==(void 0!==t.options.optimizations?t.options.optimizations.gpu:null)){var r=void 0,o=void 0
e.top?(s.top=0,r=n.top):(s.bottom=0,r=-n.bottom),e.left?(s.left=0,o=n.left):(s.right=0,o=-n.right),"number"==typeof window.devicePixelRatio&&devicePixelRatio%1==0&&(o=Math.round(o*devicePixelRatio)/devicePixelRatio,r=Math.round(r*devicePixelRatio)/devicePixelRatio),s[P]="translateX("+o+"px) translateY("+r+"px)","msTransform"!==P&&(s[P]+=" translateZ(0)")}else e.top?s.top=n.top+"px":s.bottom=n.bottom+"px",e.left?s.left=n.left+"px":s.right=n.right+"px"},u=!1
if((n.page.top||n.page.bottom)&&(n.page.left||n.page.right)?(s.position="absolute",c(n.page,e.page)):(n.viewport.top||n.viewport.bottom)&&(n.viewport.left||n.viewport.right)?(s.position="fixed",c(n.viewport,e.viewport)):void 0!==n.offset&&n.offset.top&&n.offset.left?function(){s.position="absolute"
var r=t.cache("target-offsetparent",(function(){return h(t.target)}))
h(t.element)!==r&&x((function(){t.element.parentNode.removeChild(t.element),r.appendChild(t.element)})),c(n.offset,e.offset),u=!0}():(s.position="absolute",c({top:!0,left:!0},e.page)),!u)if(this.options.bodyElement)this.element.parentNode!==this.options.bodyElement&&this.options.bodyElement.appendChild(this.element)
else{for(var d=function(e){var t=e.ownerDocument
return(t.fullscreenElement||t.webkitFullscreenElement||t.mozFullScreenElement||t.msFullscreenElement)===e},f=!0,p=this.element.parentNode;p&&1===p.nodeType&&"BODY"!==p.tagName&&!d(p);){if("static"!==getComputedStyle(p).position){f=!1
break}p=p.parentNode}f||(this.element.parentNode.removeChild(this.element),this.element.ownerDocument.body.appendChild(this.element))}var g={},v=!1
for(var o in s){var _=s[o]
this.element.style[o]!==_&&(v=!0,g[o]=_)}v&&x((function(){m(t.element.style,g),t.trigger("repositioned")}))}}}]),o}(T)
q.modules=[],n.position=N
var Y=m(q,n)
E=function(){function e(e,t){var n=[],r=!0,o=!1,i=void 0
try{for(var l,a=e[Symbol.iterator]();!(r=(l=a.next()).done)&&(n.push(l.value),!t||n.length!==t);r=!0);}catch(s){o=!0,i=s}finally{try{!r&&a.return&&a.return()}finally{if(o)throw i}}return n}return function(t,n){if(Array.isArray(t))return t
if(Symbol.iterator in Object(t))return e(t,n)
throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),d=(Z=n.Utils).getBounds
var m=Z.extend,K=(S=Z.updateClasses,x=Z.defer,["left","top","right","bottom"])
function X(e,t){return"scrollParent"===t?t=e.scrollParents[0]:"window"===t&&(t=[pageXOffset,pageYOffset,innerWidth+pageXOffset,innerHeight+pageYOffset]),t===document&&(t=t.documentElement),void 0!==t.nodeType&&function(){var e=t,n=d(t),r=n,o=getComputedStyle(t)
if(t=[r.left,r.top,n.width+r.left,n.height+r.top],e.ownerDocument!==document){var i=e.ownerDocument.defaultView
t[0]+=i.pageXOffset,t[1]+=i.pageYOffset,t[2]+=i.pageXOffset,t[3]+=i.pageYOffset}K.forEach((function(e,n){"Top"===(e=e[0].toUpperCase()+e.substr(1))||"Left"===e?t[n]+=parseFloat(o["border"+e+"Width"]):t[n]-=parseFloat(o["border"+e+"Width"])}))}(),t}n.modules.push({position:function(e){var t=this,n=e.top,r=e.left,o=e.targetAttachment
if(!this.options.constraints)return!0
var i=this.cache("element-bounds",(function(){return d(t.element)})),l=i.height,a=i.width
if(0===a&&0===l&&void 0!==this.lastSize){var s=this.lastSize
a=s.width,l=s.height}var c=this.cache("target-bounds",(function(){return t.getTargetBounds()})),u=c.height,h=c.width,f=[this.getClass("pinned"),this.getClass("out-of-bounds")]
this.options.constraints.forEach((function(e){var t=e.outOfBoundsClass,n=e.pinnedClass
t&&f.push(t),n&&f.push(n)})),f.forEach((function(e){["left","top","right","bottom"].forEach((function(t){f.push(e+"-"+t)}))}))
var p=[],g=m({},o),v=m({},this.attachment)
return this.options.constraints.forEach((function(e){var i=e.to,s=e.attachment,c=e.pin
void 0===s&&(s="")
var d=void 0,f=void 0
if(s.indexOf(" ")>=0){var m=s.split(" "),_=E(m,2)
f=_[0],d=_[1]}else d=f=s
var y=X(t,i)
"target"!==f&&"both"!==f||(n<y[1]&&"top"===g.top&&(n+=u,g.top="bottom"),n+l>y[3]&&"bottom"===g.top&&(n-=u,g.top="top")),"together"===f&&("top"===g.top&&("bottom"===v.top&&n<y[1]?(n+=u,g.top="bottom",n+=l,v.top="top"):"top"===v.top&&n+l>y[3]&&n-(l-u)>=y[1]&&(n-=l-u,g.top="bottom",v.top="bottom")),"bottom"===g.top&&("top"===v.top&&n+l>y[3]?(n-=u,g.top="top",n-=l,v.top="bottom"):"bottom"===v.top&&n<y[1]&&n+(2*l-u)<=y[3]&&(n+=l-u,g.top="top",v.top="top")),"middle"===g.top&&(n+l>y[3]&&"top"===v.top?(n-=l,v.top="bottom"):n<y[1]&&"bottom"===v.top&&(n+=l,v.top="top"))),"target"!==d&&"both"!==d||(r<y[0]&&"left"===g.left&&(r+=h,g.left="right"),r+a>y[2]&&"right"===g.left&&(r-=h,g.left="left")),"together"===d&&(r<y[0]&&"left"===g.left?"right"===v.left?(r+=h,g.left="right",r+=a,v.left="left"):"left"===v.left&&(r+=h,g.left="right",r-=a,v.left="right"):r+a>y[2]&&"right"===g.left?"left"===v.left?(r-=h,g.left="left",r-=a,v.left="right"):"right"===v.left&&(r-=h,g.left="left",r+=a,v.left="left"):"center"===g.left&&(r+a>y[2]&&"left"===v.left?(r-=a,v.left="right"):r<y[0]&&"right"===v.left&&(r+=a,v.left="left"))),"element"!==f&&"both"!==f||(n<y[1]&&"bottom"===v.top&&(n+=l,v.top="top"),n+l>y[3]&&"top"===v.top&&(n-=l,v.top="bottom")),"element"!==d&&"both"!==d||(r<y[0]&&("right"===v.left?(r+=a,v.left="left"):"center"===v.left&&(r+=a/2,v.left="left")),r+a>y[2]&&("left"===v.left?(r-=a,v.left="right"):"center"===v.left&&(r-=a/2,v.left="right"))),"string"==typeof c?c=c.split(",").map((function(e){return e.trim()})):!0===c&&(c=["top","left","right","bottom"]),c=c||[]
var b,S,w=[],x=[]
n<y[1]&&(c.indexOf("top")>=0?(n=y[1],w.push("top")):x.push("top")),n+l>y[3]&&(c.indexOf("bottom")>=0?(n=y[3]-l,w.push("bottom")):x.push("bottom")),r<y[0]&&(c.indexOf("left")>=0?(r=y[0],w.push("left")):x.push("left")),r+a>y[2]&&(c.indexOf("right")>=0?(r=y[2]-a,w.push("right")):x.push("right")),w.length&&(b=void 0,b=void 0!==t.options.pinnedClass?t.options.pinnedClass:t.getClass("pinned"),p.push(b),w.forEach((function(e){p.push(b+"-"+e)}))),x.length&&(S=void 0,S=void 0!==t.options.outOfBoundsClass?t.options.outOfBoundsClass:t.getClass("out-of-bounds"),p.push(S),x.forEach((function(e){p.push(S+"-"+e)}))),(w.indexOf("left")>=0||w.indexOf("right")>=0)&&(v.left=g.left=!1),(w.indexOf("top")>=0||w.indexOf("bottom")>=0)&&(v.top=g.top=!1),g.top===o.top&&g.left===o.left&&v.top===t.attachment.top&&v.left===t.attachment.left||(t.updateAttachClasses(v,g),t.trigger("update",{attachment:v,targetAttachment:g}))})),x((function(){!1!==t.options.addTargetClasses&&S(t.target,p,f),S(t.element,p,f)})),{top:n,left:r}}})
var Z,d=(Z=n.Utils).getBounds,S=Z.updateClasses
return x=Z.defer,n.modules.push({position:function(e){var t=this,n=e.top,r=e.left,o=this.cache("element-bounds",(function(){return d(t.element)})),i=o.height,l=o.width,a=this.getTargetBounds(),s=n+i,c=r+l,u=[]
n<=a.bottom&&s>=a.top&&["left","right"].forEach((function(e){var t=a[e]
t!==r&&t!==c||u.push(e)})),r<=a.right&&c>=a.left&&["top","bottom"].forEach((function(e){var t=a[e]
t!==n&&t!==s||u.push(e)}))
var h=[],f=[],p=["left","top","right","bottom"]
return h.push(this.getClass("abutted")),p.forEach((function(e){h.push(t.getClass("abutted")+"-"+e)})),u.length&&f.push(this.getClass("abutted")),u.forEach((function(e){f.push(t.getClass("abutted")+"-"+e)})),x((function(){!1!==t.options.addTargetClasses&&S(t.target,f,h),S(t.element,f,h)})),!0}}),E=function(){function e(e,t){var n=[],r=!0,o=!1,i=void 0
try{for(var l,a=e[Symbol.iterator]();!(r=(l=a.next()).done)&&(n.push(l.value),!t||n.length!==t);r=!0);}catch(s){o=!0,i=s}finally{try{!r&&a.return&&a.return()}finally{if(o)throw i}}return n}return function(t,n){if(Array.isArray(t))return t
if(Symbol.iterator in Object(t))return e(t,n)
throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),n.modules.push({position:function(e){var t=e.top,n=e.left
if(this.options.shift){var r=this.options.shift
"function"==typeof this.options.shift&&(r=this.options.shift.call(this,{top:t,left:n}))
var o=void 0,i=void 0
if("string"==typeof r){(r=r.split(" "))[1]=r[1]||r[0]
var l=E(r,2)
o=l[0],i=l[1],o=parseFloat(o,10),i=parseFloat(i,10)}else o=r.top,i=r.left
return{top:t+=o,left:n+=i}}}}),Y},void 0===(i="function"==typeof r?r.apply(t,o):r)||(e.exports=i)},function(e,t,n){var r=n(41),o=n(44),i=n(60)("IE_PROTO"),l=Object.prototype
e.exports=Object.getPrototypeOf||function(e){return e=o(e),r(e,i)?e[i]:"function"==typeof e.constructor&&e instanceof e.constructor?e.constructor.prototype:e instanceof Object?l:null}},function(e,t,n){e.exports=!n(39)&&!n(46)((function(){return 7!=Object.defineProperty(n(63)("div"),"a",{get:function(){return 7}}).a}))},function(e,t,n){e.exports={default:n(112),__esModule:!0}},function(e,t,n){"use strict"
t.__esModule=!0
var r=l(n(114)),o=l(n(124)),i="function"==typeof o.default&&"symbol"==typeof r.default?function(e){return typeof e}:function(e){return e&&"function"==typeof o.default&&e.constructor===o.default&&e!==o.default.prototype?"symbol":typeof e}
function l(e){return e&&e.__esModule?e:{default:e}}t.default="function"==typeof o.default&&"symbol"===i(r.default)?function(e){return void 0===e?"undefined":i(e)}:function(e){return e&&"function"==typeof o.default&&e.constructor===o.default&&e!==o.default.prototype?"symbol":void 0===e?"undefined":i(e)}},function(e,t,n){"use strict"
var r=n(48),o=n(35),i=n(88),l=n(42),a=n(47),s=n(117),c=n(55),u=n(83),d=n(33)("iterator"),h=!([].keys&&"next"in[].keys()),f="keys",p="values",m=function(){return this}
e.exports=function(e,t,n,g,v,_,y){s(n,t,g)
var b,S,w,x=function(e){if(!h&&e in R)return R[e]
switch(e){case f:case p:return function(){return new n(this,e)}}return function(){return new n(this,e)}},C=t+" Iterator",T=v==p,E=!1,R=e.prototype,I=R[d]||R["@@iterator"]||v&&R[v],O=I||x(v),k=v?T?x("entries"):O:void 0,M="Array"==t&&R.entries||I
if(M&&(w=u(M.call(new e)))!==Object.prototype&&w.next&&(c(w,C,!0),r||"function"==typeof w[d]||l(w,d,m)),T&&I&&I.name!==p&&(E=!0,O=function(){return I.call(this)}),r&&!y||!h&&!E&&R[d]||l(R,d,O),a[t]=O,a[C]=m,v)if(b={values:T?O:x(p),keys:_?O:x(f),entries:k},y)for(S in b)S in R||i(R,S,b[S])
else o(o.P+o.F*(h||E),t,b)
return b}},function(e,t,n){e.exports=n(42)},function(e,t,n){var r=n(41),o=n(43),i=n(119)(!1),l=n(60)("IE_PROTO")
e.exports=function(e,t){var n,a=o(e),s=0,c=[]
for(n in a)n!=l&&r(a,n)&&c.push(n)
for(;t.length>s;)r(a,n=t[s++])&&(~i(c,n)||c.push(n))
return c}},function(e,t,n){var r=n(52)
e.exports=Object("z").propertyIsEnumerable(0)?Object:function(e){return"String"==r(e)?e.split(""):Object(e)}},function(e,t,n){var r=n(32).document
e.exports=r&&r.documentElement},function(e,t,n){var r=n(89),o=n(68).concat("length","prototype")
t.f=Object.getOwnPropertyNames||function(e){return r(e,o)}},function(e,t){},function(e,t,n){e.exports={default:n(140),__esModule:!0}},function(e,t,n){var r=n(36)
e.exports=function(e,t,n,o){try{return o?t(r(n)[0],n[1]):t(n)}catch(l){var i=e.return
throw void 0!==i&&r(i.call(e)),l}}},function(e,t,n){var r=n(47),o=n(33)("iterator"),i=Array.prototype
e.exports=function(e){return void 0!==e&&(r.Array===e||i[o]===e)}},function(e,t,n){var r=n(36),o=n(54),i=n(33)("species")
e.exports=function(e,t){var n,l=r(e).constructor
return void 0===l||null==(n=r(l)[i])?t:o(n)}},function(e,t,n){var r,o,i,l=n(45),a=n(150),s=n(91),c=n(63),u=n(32),d=u.process,h=u.setImmediate,f=u.clearImmediate,p=u.MessageChannel,m=u.Dispatch,g=0,v={},_="onreadystatechange",y=function(){var e=+this
if(v.hasOwnProperty(e)){var t=v[e]
delete v[e],t()}},b=function(e){y.call(e.data)}
h&&f||(h=function(e){for(var t=[],n=1;arguments.length>n;)t.push(arguments[n++])
return v[++g]=function(){a("function"==typeof e?e:Function(e),t)},r(g),g},f=function(e){delete v[e]},"process"==n(52)(d)?r=function(e){d.nextTick(l(y,e,1))}:m&&m.now?r=function(e){m.now(l(y,e,1))}:p?(i=(o=new p).port2,o.port1.onmessage=b,r=l(i.postMessage,i,1)):u.addEventListener&&"function"==typeof postMessage&&!u.importScripts?(r=function(e){u.postMessage(e+"","*")},u.addEventListener("message",b,!1)):r=_ in c("script")?function(e){s.appendChild(c("script"))[_]=function(){s.removeChild(this),y.call(e)}}:function(e){setTimeout(l(y,e,1),0)}),e.exports={set:h,clear:f}},function(e,t){e.exports=function(e){try{return{e:!1,v:e()}}catch(t){return{e:!0,v:t}}}},function(e,t,n){var r=n(36),o=n(40),i=n(77)
e.exports=function(e,t){if(r(e),o(t)&&t.constructor===e)return t
var n=i.f(e)
return(0,n.resolve)(t),n.promise}},function(e,t,n){var r=n(33)("iterator"),o=!1
try{var i=[7][r]()
i.return=function(){o=!0},Array.from(i,(function(){throw 2}))}catch(l){}e.exports=function(e,t){if(!t&&!o)return!1
var n=!1
try{var i=[7],a=i[r]()
a.next=function(){return{done:n=!0}},i[r]=function(){return a},e(i)}catch(l){}return n}},function(e,t,n){"use strict";(function(e){function r(t,n){var r,o,i,l=void 0!==(r=void 0!==n?n:"undefined"!=typeof window?window:"undefined"!=typeof self?self:e).document&&r.document.attachEvent
if(!l){var a=(i=r.requestAnimationFrame||r.mozRequestAnimationFrame||r.webkitRequestAnimationFrame||function(e){return r.setTimeout(e,20)},function(e){return i(e)}),s=(o=r.cancelAnimationFrame||r.mozCancelAnimationFrame||r.webkitCancelAnimationFrame||r.clearTimeout,function(e){return o(e)}),c=function(e){var t=e.__resizeTriggers__,n=t.firstElementChild,r=t.lastElementChild,o=n.firstElementChild
r.scrollLeft=r.scrollWidth,r.scrollTop=r.scrollHeight,o.style.width=n.offsetWidth+1+"px",o.style.height=n.offsetHeight+1+"px",n.scrollLeft=n.scrollWidth,n.scrollTop=n.scrollHeight},u=function(e){if(!(e.target.className&&"function"==typeof e.target.className.indexOf&&e.target.className.indexOf("contract-trigger")<0&&e.target.className.indexOf("expand-trigger")<0)){var t=this
c(this),this.__resizeRAF__&&s(this.__resizeRAF__),this.__resizeRAF__=a((function(){(function(e){return e.offsetWidth!=e.__resizeLast__.width||e.offsetHeight!=e.__resizeLast__.height})(t)&&(t.__resizeLast__.width=t.offsetWidth,t.__resizeLast__.height=t.offsetHeight,t.__resizeListeners__.forEach((function(n){n.call(t,e)})))}))}},d=!1,h="",f="animationstart",p="Webkit Moz O ms".split(" "),m="webkitAnimationStart animationstart oAnimationStart MSAnimationStart".split(" "),g=r.document.createElement("fakeelement")
if(void 0!==g.style.animationName&&(d=!0),!1===d)for(var v=0;v<p.length;v++)if(void 0!==g.style[p[v]+"AnimationName"]){h="-"+p[v].toLowerCase()+"-",f=m[v],d=!0
break}var _="resizeanim",y="@"+h+"keyframes "+_+" { from { opacity: 0; } to { opacity: 0; } } ",b=h+"animation: 1ms "+_+"; "}return{addResizeListener:function(e,n){if(l)e.attachEvent("onresize",n)
else{if(!e.__resizeTriggers__){var o=e.ownerDocument,i=r.getComputedStyle(e)
i&&"static"==i.position&&(e.style.position="relative"),function(e){if(!e.getElementById("detectElementResize")){var n=(y||"")+".resize-triggers { "+(b||"")+'visibility: hidden; opacity: 0; } .resize-triggers, .resize-triggers > div, .contract-trigger:before { content: " "; display: block; position: absolute; top: 0; left: 0; height: 100%; width: 100%; overflow: hidden; z-index: -1; } .resize-triggers > div { background: #eee; overflow: auto; } .contract-trigger:before { width: 200%; height: 200%; }',r=e.head||e.getElementsByTagName("head")[0],o=e.createElement("style")
o.id="detectElementResize",o.type="text/css",null!=t&&o.setAttribute("nonce",t),o.styleSheet?o.styleSheet.cssText=n:o.appendChild(e.createTextNode(n)),r.appendChild(o)}}(o),e.__resizeLast__={},e.__resizeListeners__=[],(e.__resizeTriggers__=o.createElement("div")).className="resize-triggers",e.__resizeTriggers__.innerHTML='<div class="expand-trigger"><div></div></div><div class="contract-trigger"></div>',e.appendChild(e.__resizeTriggers__),c(e),e.addEventListener("scroll",u,!0),f&&(e.__resizeTriggers__.__animationListener__=function(t){t.animationName==_&&c(e)},e.__resizeTriggers__.addEventListener(f,e.__resizeTriggers__.__animationListener__))}e.__resizeListeners__.push(n)}},removeResizeListener:function(e,t){if(l)e.detachEvent("onresize",t)
else if(e.__resizeListeners__.splice(e.__resizeListeners__.indexOf(t),1),!e.__resizeListeners__.length){e.removeEventListener("scroll",u,!0),e.__resizeTriggers__.__animationListener__&&(e.__resizeTriggers__.removeEventListener(f,e.__resizeTriggers__.__animationListener__),e.__resizeTriggers__.__animationListener__=null)
try{e.__resizeTriggers__=!e.removeChild(e.__resizeTriggers__)}catch(n){}}}}}n.d(t,"a",(function(){return r}))}).call(this,n(58))},function(e,t,n){var r=n(180),o="object"==typeof self&&self&&self.Object===Object&&self,i=r||o||Function("return this")()
e.exports=i},function(e,t,n){var r=n(183),o=n(186)
e.exports=function(e){return"symbol"==typeof e||o(e)&&"[object Symbol]"==r(e)}},function(e,t,n){var r=n(196),o=n(104),i=/^\s+|\s+$/g,l=/^[-+]0x[0-9a-f]+$/i,a=/^0b[01]+$/i,s=/^0o[0-7]+$/i,c=parseInt
e.exports=function(e){if("number"==typeof e)return e
if(o(e))return NaN
if(r(e)){var t="function"==typeof e.valueOf?e.valueOf():e
e=r(t)?t+"":t}if("string"!=typeof e)return 0===e?e:+e
e=e.replace(i,"")
var n=a.test(e)
return n||s.test(e)?c(e.slice(2),n?2:8):l.test(e)?NaN:+e}},function(e,t,n){(function(t){var n="__lodash_hash_undefined__",r=1/0,o="[object Function]",i="[object GeneratorFunction]",l="[object Symbol]",a=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,s=/^\w*$/,c=/^\./,u=/[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,d=/\\(\\)?/g,h=/^\[object .+?Constructor\]$/,f="object"==typeof t&&t&&t.Object===Object&&t,p="object"==typeof self&&self&&self.Object===Object&&self,m=f||p||Function("return this")()
var g,v=Array.prototype,_=Function.prototype,y=Object.prototype,b=m["__core-js_shared__"],S=(g=/[^.]+$/.exec(b&&b.keys&&b.keys.IE_PROTO||""))?"Symbol(src)_1."+g:"",w=_.toString,x=y.hasOwnProperty,C=y.toString,T=RegExp("^"+w.call(x).replace(/[\\^$.*+?()[\]{}|]/g,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$"),E=m.Symbol,R=v.splice,I=G(m,"Map"),O=G(Object,"create"),k=E?E.prototype:void 0,M=k?k.toString:void 0
function z(e){var t=-1,n=e?e.length:0
for(this.clear();++t<n;){var r=e[t]
this.set(r[0],r[1])}}function A(e){var t=-1,n=e?e.length:0
for(this.clear();++t<n;){var r=e[t]
this.set(r[0],r[1])}}function P(e){var t=-1,n=e?e.length:0
for(this.clear();++t<n;){var r=e[t]
this.set(r[0],r[1])}}function L(e,t){for(var n,r,o=e.length;o--;)if((n=e[o][0])===(r=t)||n!=n&&r!=r)return o
return-1}function N(e,t){var n
t=function(e,t){if(U(e))return!1
var n=typeof e
if("number"==n||"symbol"==n||"boolean"==n||null==e||V(e))return!0
return s.test(e)||!a.test(e)||null!=t&&e in Object(t)}(t,e)?[t]:U(n=t)?n:F(n)
for(var r=0,o=t.length;null!=e&&r<o;)e=e[W(t[r++])]
return r&&r==o?e:void 0}function D(e){if(!B(e)||(t=e,S&&S in t))return!1
var t,n=function(e){var t=B(e)?C.call(e):""
return t==o||t==i}(e)||function(e){var t=!1
if(null!=e&&"function"!=typeof e.toString)try{t=!!(e+"")}catch(n){}return t}(e)?T:h
return n.test(function(e){if(null!=e){try{return w.call(e)}catch(t){}try{return e+""}catch(t){}}return""}(e))}function j(e,t){var n,r,o=e.__data__
return("string"==(r=typeof(n=t))||"number"==r||"symbol"==r||"boolean"==r?"__proto__"!==n:null===n)?o["string"==typeof t?"string":"hash"]:o.map}function G(e,t){var n=function(e,t){return null==e?void 0:e[t]}(e,t)
return D(n)?n:void 0}z.prototype.clear=function(){this.__data__=O?O(null):{}},z.prototype.delete=function(e){return this.has(e)&&delete this.__data__[e]},z.prototype.get=function(e){var t=this.__data__
if(O){var r=t[e]
return r===n?void 0:r}return x.call(t,e)?t[e]:void 0},z.prototype.has=function(e){var t=this.__data__
return O?void 0!==t[e]:x.call(t,e)},z.prototype.set=function(e,t){return this.__data__[e]=O&&void 0===t?n:t,this},A.prototype.clear=function(){this.__data__=[]},A.prototype.delete=function(e){var t=this.__data__,n=L(t,e)
return!(n<0)&&(n==t.length-1?t.pop():R.call(t,n,1),!0)},A.prototype.get=function(e){var t=this.__data__,n=L(t,e)
return n<0?void 0:t[n][1]},A.prototype.has=function(e){return L(this.__data__,e)>-1},A.prototype.set=function(e,t){var n=this.__data__,r=L(n,e)
return r<0?n.push([e,t]):n[r][1]=t,this},P.prototype.clear=function(){this.__data__={hash:new z,map:new(I||A),string:new z}},P.prototype.delete=function(e){return j(this,e).delete(e)},P.prototype.get=function(e){return j(this,e).get(e)},P.prototype.has=function(e){return j(this,e).has(e)},P.prototype.set=function(e,t){return j(this,e).set(e,t),this}
var F=H((function(e){var t
e=null==(t=e)?"":function(e){if("string"==typeof e)return e
if(V(e))return M?M.call(e):""
var t=e+""
return"0"==t&&1/e==-r?"-0":t}(t)
var n=[]
return c.test(e)&&n.push(""),e.replace(u,(function(e,t,r,o){n.push(r?o.replace(d,"$1"):t||e)})),n}))
function W(e){if("string"==typeof e||V(e))return e
var t=e+""
return"0"==t&&1/e==-r?"-0":t}function H(e,t){if("function"!=typeof e||t&&"function"!=typeof t)throw new TypeError("Expected a function")
var n=function(){var r=arguments,o=t?t.apply(this,r):r[0],i=n.cache
if(i.has(o))return i.get(o)
var l=e.apply(this,r)
return n.cache=i.set(o,l),l}
return n.cache=new(H.Cache||P),n}H.Cache=P
var U=Array.isArray
function B(e){var t=typeof e
return!!e&&("object"==t||"function"==t)}function V(e){return"symbol"==typeof e||function(e){return!!e&&"object"==typeof e}(e)&&C.call(e)==l}e.exports=function(e,t,n){var r=null==e?void 0:N(e,t)
return void 0===r?n:r}}).call(this,n(58))},function(e,t,n){"use strict"
Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0
var r=function(e){if(e&&e.__esModule)return e
var t={}
if(null!=e)for(var n in e)if(Object.prototype.hasOwnProperty.call(e,n)){var r=Object.defineProperty&&Object.getOwnPropertyDescriptor?Object.getOwnPropertyDescriptor(e,n):{}
r.get||r.set?Object.defineProperty(t,n,r):t[n]=e[n]}return t.default=e,t}(n(0)),o=a(n(25)),i=a(n(1)),l=a(n(82))
function a(e){return e&&e.__esModule?e:{default:e}}function s(e){return s="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},s(e)}function c(e,t){if(null==e)return{}
var n,r,o=function(e,t){if(null==e)return{}
var n,r,o={},i=Object.keys(e)
for(r=0;r<i.length;r++)n=i[r],t.indexOf(n)>=0||(o[n]=e[n])
return o}(e,t)
if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e)
for(r=0;r<i.length;r++)n=i[r],t.indexOf(n)>=0||Object.prototype.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function u(e){return function(e){if(Array.isArray(e)){for(var t=0,n=new Array(e.length);t<e.length;t++)n[t]=e[t]
return n}}(e)||function(e){if(Symbol.iterator in Object(e)||"[object Arguments]"===Object.prototype.toString.call(e))return Array.from(e)}(e)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance")}()}function d(e,t){for(var n=0;n<t.length;n++){var r=t[n]
r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}function h(e){return h=Object.setPrototypeOf?Object.getPrototypeOf:function(e){return e.__proto__||Object.getPrototypeOf(e)},h(e)}function f(e,t){return f=Object.setPrototypeOf||function(e,t){return e.__proto__=t,e},f(e,t)}function p(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called")
return e}function m(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}l.default||console.error("It looks like Tether has not been included. Please load this dependency first https://github.com/HubSpot/tether")
var g=[o.default.string,o.default.shape({appendChild:o.default.func.isRequired})],v=["auto auto","top left","top center","top right","middle left","middle center","middle right","bottom left","bottom center","bottom right"],_=function(e){function t(){var e,n;(function(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")})(this,t)
for(var o=arguments.length,i=new Array(o),l=0;l<o;l++)i[l]=arguments[l]
return n=function(e,t){return!t||"object"!==s(t)&&"function"!=typeof t?p(e):t}(this,(e=h(t)).call.apply(e,[this].concat(i))),m(p(p(n)),"_targetNode",r.default.createRef()),m(p(p(n)),"_elementNode",r.default.createRef()),m(p(p(n)),"_elementParentNode",null),m(p(p(n)),"_tetherInstance",null),n}var n,o,a
return function(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function")
e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),t&&f(e,t)}(t,e),n=t,o=[{key:"componentDidMount",value:function(){this._createContainer(),this.forceUpdate()}},{key:"componentDidUpdate",value:function(e){if(e.renderElementTag===this.props.renderElementTag&&e.renderElementTo===this.props.renderElementTo||this._createContainer(),this._elementParentNode&&e.className!==this.props.className){var t,n,r=(e.className||"").split(" ").filter((function(e){return e.length>0})),o=(this.props.className||"").split(" ").filter((function(e){return e.length>0}));(t=this._elementParentNode.classList).remove.apply(t,u(r)),(n=this._elementParentNode.classList).add.apply(n,u(o))}this._update()}},{key:"componentWillUnmount",value:function(){this._destroy()}},{key:"getTetherInstance",value:function(){return this._tetherInstance}},{key:"disable",value:function(){this._tetherInstance.disable()}},{key:"enable",value:function(){this._tetherInstance.enable()}},{key:"on",value:function(e,t,n){this._tetherInstance.on(e,t,n)}},{key:"once",value:function(e,t,n){this._tetherInstance.once(e,t,n)}},{key:"off",value:function(e,t){this._tetherInstance.off(e,t)}},{key:"position",value:function(){this._tetherInstance.position()}},{key:"_runRenders",value:function(){var e="function"==typeof this.props.renderTarget?this.props.renderTarget(this._targetNode):null,t="function"==typeof this.props.renderElement?this.props.renderElement(this._elementNode):null
return(0,r.isValidElement)(e)||(e=null),(0,r.isValidElement)(t)||(t=null),{targetComponent:e,elementComponent:t}}},{key:"_createTetherInstance",value:function(e){this._tetherInstance&&this._destroy(),this._tetherInstance=new l.default(e),this._registerEventListeners()}},{key:"_destroyTetherInstance",value:function(){this._tetherInstance&&(this._tetherInstance.destroy(),this._tetherInstance=null)}},{key:"_registerEventListeners",value:function(){var e=this
this.on("update",(function(){for(var t=arguments.length,n=new Array(t),r=0;r<t;r++)n[r]=arguments[r]
return e.props.onUpdate&&e.props.onUpdate.apply(e,n)})),this.on("repositioned",(function(){for(var t=arguments.length,n=new Array(t),r=0;r<t;r++)n[r]=arguments[r]
return e.props.onRepositioned&&e.props.onRepositioned.apply(e,n)}))}},{key:"_destroy",value:function(){this._destroyTetherInstance(),this._removeContainer()}},{key:"_createContainer",value:function(){this._removeContainer()
var e=this.props,t=e.renderElementTag,n=e.className
this._elementParentNode=document.createElement(t),this._elementParentNode.className=n||""}},{key:"_addContainerToDOM",value:function(){this._elementParentNode.parentNode!==this._renderNode&&this._renderNode.appendChild(this._elementParentNode)}},{key:"_removeContainer",value:function(){this._elementParentNode&&this._elementParentNode.parentNode&&this._elementParentNode.parentNode.removeChild(this._elementParentNode)}},{key:"_update",value:function(){this._elementNode.current&&this._targetNode.current?this._updateTether():this._destroy()}},{key:"_updateTether",value:function(){var e=this.props,t=(e.children,e.renderElementTag,e.renderElementTo,e.id),n=(e.className,e.style),r=(e.renderTarget,e.renderElement,c(e,["children","renderElementTag","renderElementTo","id","className","style","renderTarget","renderElement"])),o=function(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{},r=Object.keys(n)
"function"==typeof Object.getOwnPropertySymbols&&(r=r.concat(Object.getOwnPropertySymbols(n).filter((function(e){return Object.getOwnPropertyDescriptor(n,e).enumerable})))),r.forEach((function(t){m(e,t,n[t])}))}return e}({target:this._targetNode.current,element:this._elementParentNode},r),i=t||""
if(this._elementParentNode.id!==i&&(this._elementParentNode.id=i),n){var l=this._elementParentNode.style
Object.keys(n).forEach((function(e){l[e]!==n[e]&&(l[e]=n[e])}))}this._addContainerToDOM(),this._tetherInstance?this._tetherInstance.setOptions(o):this._createTetherInstance(o),this._tetherInstance.position()}},{key:"render",value:function(){var e=this._runRenders(),t=e.targetComponent,n=e.elementComponent
return t?r.default.createElement(r.default.Fragment,null,t,n&&this._elementParentNode&&i.default.createPortal(n,this._elementParentNode)):null}},{key:"_renderNode",get:function(){var e=this.props.renderElementTo
return"string"==typeof e?document.querySelector(e):e||document.body}}],o&&d(n.prototype,o),a&&d(n,a),t}(r.Component)
m(_,"propTypes",{renderElementTag:o.default.string,renderElementTo:o.default.oneOfType(g),attachment:o.default.oneOf(v).isRequired,targetAttachment:o.default.oneOf(v),offset:o.default.string,targetOffset:o.default.string,targetModifier:o.default.string,enabled:o.default.bool,classes:o.default.object,classPrefix:o.default.string,optimizations:o.default.object,constraints:o.default.array,id:o.default.string,className:o.default.string,style:o.default.object,onUpdate:o.default.func,onRepositioned:o.default.func,renderTarget:o.default.func,renderElement:o.default.func,children:function(e,t,n){var o=e.children
if(r.Children.count(o)>0)return new Error("".concat(n," no longer uses children to render components. Please use renderTarget and renderElement instead."))}}),m(_,"defaultProps",{renderElementTag:"div",renderElementTo:null})
var y=_
t.default=y},function(e,t,n){"use strict"
var r=n(109)
function o(){}function i(){}i.resetWarningCache=o,e.exports=function(){function e(e,t,n,o,i,l){if(l!==r){var a=new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types")
throw a.name="Invariant Violation",a}}function t(){return e}e.isRequired=e
var n={array:e,bool:e,func:e,number:e,object:e,string:e,symbol:e,any:e,arrayOf:t,element:e,elementType:e,instanceOf:t,node:e,objectOf:t,oneOf:t,oneOfType:t,shape:t,exact:t,checkPropTypes:i,resetWarningCache:o}
return n.PropTypes=n,n}},function(e,t,n){"use strict"
e.exports="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"},function(e,t,n){n(111),e.exports=n(28).Object.getPrototypeOf},function(e,t,n){var r=n(44),o=n(83)
n(62)("getPrototypeOf",(function(){return function(e){return o(r(e))}}))},function(e,t,n){n(113)
var r=n(28).Object
e.exports=function(e,t,n){return r.defineProperty(e,t,n)}},function(e,t,n){var r=n(35)
r(r.S+r.F*!n(39),"Object",{defineProperty:n(38).f})},function(e,t,n){e.exports={default:n(115),__esModule:!0}},function(e,t,n){n(50),n(56),e.exports=n(69).f("iterator")},function(e,t,n){var r=n(65),o=n(59)
e.exports=function(e){return function(t,n){var i,l,a=String(o(t)),s=r(n),c=a.length
return s<0||s>=c?e?"":void 0:(i=a.charCodeAt(s))<55296||i>56319||s+1===c||(l=a.charCodeAt(s+1))<56320||l>57343?e?a.charAt(s):i:e?a.slice(s,s+2):l-56320+(i-55296<<10)+65536}}},function(e,t,n){"use strict"
var r=n(66),o=n(49),i=n(55),l={}
n(42)(l,n(33)("iterator"),(function(){return this})),e.exports=function(e,t,n){e.prototype=r(l,{next:o(1,n)}),i(e,t+" Iterator")}},function(e,t,n){var r=n(38),o=n(36),i=n(51)
e.exports=n(39)?Object.defineProperties:function(e,t){o(e)
for(var n,l=i(t),a=l.length,s=0;a>s;)r.f(e,n=l[s++],t[n])
return e}},function(e,t,n){var r=n(43),o=n(67),i=n(120)
e.exports=function(e){return function(t,n,l){var a,s=r(t),c=o(s.length),u=i(l,c)
if(e&&n!=n){for(;c>u;)if((a=s[u++])!=a)return!0}else for(;c>u;u++)if((e||u in s)&&s[u]===n)return e||u||0
return!e&&-1}}},function(e,t,n){var r=n(65),o=Math.max,i=Math.min
e.exports=function(e,t){return(e=r(e))<0?o(e+t,0):i(e,t)}},function(e,t,n){"use strict"
var r=n(122),o=n(123),i=n(47),l=n(43)
e.exports=n(87)(Array,"Array",(function(e,t){this._t=l(e),this._i=0,this._k=t}),(function(){var e=this._t,t=this._k,n=this._i++
return!e||n>=e.length?(this._t=void 0,o(1)):o(0,"keys"==t?n:"values"==t?e[n]:[n,e[n]])}),"values"),i.Arguments=i.Array,r("keys"),r("values"),r("entries")},function(e,t){e.exports=function(){}},function(e,t){e.exports=function(e,t){return{value:t,done:!!e}}},function(e,t,n){e.exports={default:n(125),__esModule:!0}},function(e,t,n){n(126),n(93),n(131),n(132),e.exports=n(28).Symbol},function(e,t,n){"use strict"
var r=n(32),o=n(41),i=n(39),l=n(35),a=n(88),s=n(127).KEY,c=n(46),u=n(61),d=n(55),h=n(53),f=n(33),p=n(69),m=n(70),g=n(128),v=n(129),_=n(36),y=n(40),b=n(44),S=n(43),w=n(64),x=n(49),C=n(66),T=n(130),E=n(72),R=n(71),I=n(38),O=n(51),k=E.f,M=I.f,z=T.f,A=r.Symbol,P=r.JSON,L=P&&P.stringify,N="prototype",D=f("_hidden"),j=f("toPrimitive"),G={}.propertyIsEnumerable,F=u("symbol-registry"),W=u("symbols"),H=u("op-symbols"),U=Object[N],B="function"==typeof A&&!!R.f,V=r.QObject,$=!V||!V[N]||!V[N].findChild,q=i&&c((function(){return 7!=C(M({},"a",{get:function(){return M(this,"a",{value:7}).a}})).a}))?function(e,t,n){var r=k(U,t)
r&&delete U[t],M(e,t,n),r&&e!==U&&M(U,t,r)}:M,Y=function(e){var t=W[e]=C(A[N])
return t._k=e,t},K=B&&"symbol"==typeof A.iterator?function(e){return"symbol"==typeof e}:function(e){return e instanceof A},X=function(e,t,n){return e===U&&X(H,t,n),_(e),t=w(t,!0),_(n),o(W,t)?(n.enumerable?(o(e,D)&&e[D][t]&&(e[D][t]=!1),n=C(n,{enumerable:x(0,!1)})):(o(e,D)||M(e,D,x(1,{})),e[D][t]=!0),q(e,t,n)):M(e,t,n)},Z=function(e,t){_(e)
for(var n,r=g(t=S(t)),o=0,i=r.length;i>o;)X(e,n=r[o++],t[n])
return e},J=function(e){var t=G.call(this,e=w(e,!0))
return!(this===U&&o(W,e)&&!o(H,e))&&(!(t||!o(this,e)||!o(W,e)||o(this,D)&&this[D][e])||t)},Q=function(e,t){if(e=S(e),t=w(t,!0),e!==U||!o(W,t)||o(H,t)){var n=k(e,t)
return!n||!o(W,t)||o(e,D)&&e[D][t]||(n.enumerable=!0),n}},ee=function(e){for(var t,n=z(S(e)),r=[],i=0;n.length>i;)o(W,t=n[i++])||t==D||t==s||r.push(t)
return r},te=function(e){for(var t,n=e===U,r=z(n?H:S(e)),i=[],l=0;r.length>l;)!o(W,t=r[l++])||n&&!o(U,t)||i.push(W[t])
return i}
B||(A=function(){if(this instanceof A)throw TypeError("Symbol is not a constructor!")
var e=h(arguments.length>0?arguments[0]:void 0),t=function(n){this===U&&t.call(H,n),o(this,D)&&o(this[D],e)&&(this[D][e]=!1),q(this,e,x(1,n))}
return i&&$&&q(U,e,{configurable:!0,set:t}),Y(e)},a(A[N],"toString",(function(){return this._k})),E.f=Q,I.f=X,n(92).f=T.f=ee,n(57).f=J,R.f=te,i&&!n(48)&&a(U,"propertyIsEnumerable",J,!0),p.f=function(e){return Y(f(e))}),l(l.G+l.W+l.F*!B,{Symbol:A})
for(var ne="hasInstance,isConcatSpreadable,iterator,match,replace,search,species,split,toPrimitive,toStringTag,unscopables".split(","),re=0;ne.length>re;)f(ne[re++])
for(var oe=O(f.store),ie=0;oe.length>ie;)m(oe[ie++])
l(l.S+l.F*!B,"Symbol",{for:function(e){return o(F,e+="")?F[e]:F[e]=A(e)},keyFor:function(e){if(!K(e))throw TypeError(e+" is not a symbol!")
for(var t in F)if(F[t]===e)return t},useSetter:function(){$=!0},useSimple:function(){$=!1}}),l(l.S+l.F*!B,"Object",{create:function(e,t){return void 0===t?C(e):Z(C(e),t)},defineProperty:X,defineProperties:Z,getOwnPropertyDescriptor:Q,getOwnPropertyNames:ee,getOwnPropertySymbols:te})
var le=c((function(){R.f(1)}))
l(l.S+l.F*le,"Object",{getOwnPropertySymbols:function(e){return R.f(b(e))}}),P&&l(l.S+l.F*(!B||c((function(){var e=A()
return"[null]"!=L([e])||"{}"!=L({a:e})||"{}"!=L(Object(e))}))),"JSON",{stringify:function(e){for(var t,n,r=[e],o=1;arguments.length>o;)r.push(arguments[o++])
if(n=t=r[1],(y(t)||void 0!==e)&&!K(e))return v(t)||(t=function(e,t){if("function"==typeof n&&(t=n.call(this,e,t)),!K(t))return t}),r[1]=t,L.apply(P,r)}}),A[N][j]||n(42)(A[N],j,A[N].valueOf),d(A,"Symbol"),d(Math,"Math",!0),d(r.JSON,"JSON",!0)},function(e,t,n){var r=n(53)("meta"),o=n(40),i=n(41),l=n(38).f,a=0,s=Object.isExtensible||function(){return!0},c=!n(46)((function(){return s(Object.preventExtensions({}))})),u=function(e){l(e,r,{value:{i:"O"+ ++a,w:{}}})},d=e.exports={KEY:r,NEED:!1,fastKey:function(e,t){if(!o(e))return"symbol"==typeof e?e:("string"==typeof e?"S":"P")+e
if(!i(e,r)){if(!s(e))return"F"
if(!t)return"E"
u(e)}return e[r].i},getWeak:function(e,t){if(!i(e,r)){if(!s(e))return!0
if(!t)return!1
u(e)}return e[r].w},onFreeze:function(e){return c&&d.NEED&&s(e)&&!i(e,r)&&u(e),e}}},function(e,t,n){var r=n(51),o=n(71),i=n(57)
e.exports=function(e){var t=r(e),n=o.f
if(n)for(var l,a=n(e),s=i.f,c=0;a.length>c;)s.call(e,l=a[c++])&&t.push(l)
return t}},function(e,t,n){var r=n(52)
e.exports=Array.isArray||function(e){return"Array"==r(e)}},function(e,t,n){var r=n(43),o=n(92).f,i={}.toString,l="object"==typeof window&&window&&Object.getOwnPropertyNames?Object.getOwnPropertyNames(window):[]
e.exports.f=function(e){return l&&"[object Window]"==i.call(e)?function(e){try{return o(e)}catch(t){return l.slice()}}(e):o(r(e))}},function(e,t,n){n(70)("asyncIterator")},function(e,t,n){n(70)("observable")},function(e,t,n){e.exports={default:n(134),__esModule:!0}},function(e,t,n){n(135),e.exports=n(28).Object.setPrototypeOf},function(e,t,n){var r=n(35)
r(r.S,"Object",{setPrototypeOf:n(136).set})},function(e,t,n){var r=n(40),o=n(36),i=function(e,t){if(o(e),!r(t)&&null!==t)throw TypeError(t+": can't set as prototype!")}
e.exports={set:Object.setPrototypeOf||("__proto__"in{}?function(e,t,r){try{(r=n(45)(Function.call,n(72).f(Object.prototype,"__proto__").set,2))(e,[]),t=!(e instanceof Array)}catch(o){t=!0}return function(e,n){return i(e,n),t?e.__proto__=n:r(e,n),e}}({},!1):void 0),check:i}},function(e,t,n){e.exports={default:n(138),__esModule:!0}},function(e,t,n){n(139)
var r=n(28).Object
e.exports=function(e,t){return r.create(e,t)}},function(e,t,n){var r=n(35)
r(r.S,"Object",{create:n(66)})},function(e,t,n){n(141),e.exports=n(28).Object.assign},function(e,t,n){var r=n(35)
r(r.S+r.F,"Object",{assign:n(142)})},function(e,t,n){"use strict"
var r=n(39),o=n(51),i=n(71),l=n(57),a=n(44),s=n(90),c=Object.assign
e.exports=!c||n(46)((function(){var e={},t={},n=Symbol(),r="abcdefghijklmnopqrst"
return e[n]=7,r.split("").forEach((function(e){t[e]=e})),7!=c({},e)[n]||Object.keys(c({},t)).join("")!=r}))?function(e,t){for(var n=a(e),c=arguments.length,u=1,d=i.f,h=l.f;c>u;)for(var f,p=s(arguments[u++]),m=d?o(p).concat(d(p)):o(p),g=m.length,v=0;g>v;)f=m[v++],r&&!h.call(p,f)||(n[f]=p[f])
return n}:c},function(e,t,n){n(144),e.exports=n(28).Object.keys},function(e,t,n){var r=n(44),o=n(51)
n(62)("keys",(function(){return function(e){return o(r(e))}}))},function(e,t,n){e.exports={default:n(146),__esModule:!0}},function(e,t,n){n(93),n(50),n(56),n(147),n(155),n(156),e.exports=n(28).Promise},function(e,t,n){"use strict"
var r,o,i,l,a=n(48),s=n(32),c=n(45),u=n(75),d=n(35),h=n(40),f=n(54),p=n(148),m=n(149),g=n(97),v=n(98).set,_=n(151)(),y=n(77),b=n(99),S=n(152),w=n(100),x="Promise",C=s.TypeError,T=s.process,E=T&&T.versions,R=E&&E.v8||"",I=s[x],O="process"==u(T),k=function(){},M=o=y.f,z=!!function(){try{var e=I.resolve(1),t=(e.constructor={})[n(33)("species")]=function(e){e(k,k)}
return(O||"function"==typeof PromiseRejectionEvent)&&e.then(k)instanceof t&&0!==R.indexOf("6.6")&&-1===S.indexOf("Chrome/66")}catch(r){}}(),A=function(e){var t
return!(!h(e)||"function"!=typeof(t=e.then))&&t},P=function(e,t){if(!e._n){e._n=!0
var n=e._c
_((function(){for(var r=e._v,o=1==e._s,i=0,l=function(t){var n,i,l,a=o?t.ok:t.fail,s=t.resolve,c=t.reject,u=t.domain
try{a?(o||(2==e._h&&D(e),e._h=1),!0===a?n=r:(u&&u.enter(),n=a(r),u&&(u.exit(),l=!0)),n===t.promise?c(C("Promise-chain cycle")):(i=A(n))?i.call(n,s,c):s(n)):c(r)}catch(d){u&&!l&&u.exit(),c(d)}};n.length>i;)l(n[i++])
e._c=[],e._n=!1,t&&!e._h&&L(e)}))}},L=function(e){v.call(s,(function(){var t,n,r,o=e._v,i=N(e)
if(i&&(t=b((function(){O?T.emit("unhandledRejection",o,e):(n=s.onunhandledrejection)?n({promise:e,reason:o}):(r=s.console)&&r.error&&r.error("Unhandled promise rejection",o)})),e._h=O||N(e)?2:1),e._a=void 0,i&&t.e)throw t.v}))},N=function(e){return 1!==e._h&&0===(e._a||e._c).length},D=function(e){v.call(s,(function(){var t
O?T.emit("rejectionHandled",e):(t=s.onrejectionhandled)&&t({promise:e,reason:e._v})}))},j=function(e){var t=this
t._d||(t._d=!0,(t=t._w||t)._v=e,t._s=2,t._a||(t._a=t._c.slice()),P(t,!0))},G=function(e){var t,n=this
if(!n._d){n._d=!0,n=n._w||n
try{if(n===e)throw C("Promise can't be resolved itself");(t=A(e))?_((function(){var r={_w:n,_d:!1}
try{t.call(e,c(G,r,1),c(j,r,1))}catch(o){j.call(r,o)}})):(n._v=e,n._s=1,P(n,!1))}catch(r){j.call({_w:n,_d:!1},r)}}}
z||(I=function(e){p(this,I,x,"_h"),f(e),r.call(this)
try{e(c(G,this,1),c(j,this,1))}catch(t){j.call(this,t)}},(r=function(e){this._c=[],this._a=void 0,this._s=0,this._d=!1,this._v=void 0,this._h=0,this._n=!1}).prototype=n(153)(I.prototype,{then:function(e,t){var n=M(g(this,I))
return n.ok="function"!=typeof e||e,n.fail="function"==typeof t&&t,n.domain=O?T.domain:void 0,this._c.push(n),this._a&&this._a.push(n),this._s&&P(this,!1),n.promise},catch:function(e){return this.then(void 0,e)}}),i=function(){var e=new r
this.promise=e,this.resolve=c(G,e,1),this.reject=c(j,e,1)},y.f=M=function(e){return e===I||e===l?new i(e):o(e)}),d(d.G+d.W+d.F*!z,{Promise:I}),n(55)(I,x),n(154)(x),l=n(28)[x],d(d.S+d.F*!z,x,{reject:function(e){var t=M(this)
return(0,t.reject)(e),t.promise}}),d(d.S+d.F*(a||!z),x,{resolve:function(e){return w(a&&this===l?I:this,e)}}),d(d.S+d.F*!(z&&n(101)((function(e){I.all(e).catch(k)}))),x,{all:function(e){var t=this,n=M(t),r=n.resolve,o=n.reject,i=b((function(){var n=[],i=0,l=1
m(e,!1,(function(e){var a=i++,s=!1
n.push(void 0),l++,t.resolve(e).then((function(e){s||(s=!0,n[a]=e,--l||r(n))}),o)})),--l||r(n)}))
return i.e&&o(i.v),n.promise},race:function(e){var t=this,n=M(t),r=n.reject,o=b((function(){m(e,!1,(function(e){t.resolve(e).then(n.resolve,r)}))}))
return o.e&&r(o.v),n.promise}})},function(e,t){e.exports=function(e,t,n,r){if(!(e instanceof t)||void 0!==r&&r in e)throw TypeError(n+": incorrect invocation!")
return e}},function(e,t,n){var r=n(45),o=n(95),i=n(96),l=n(36),a=n(67),s=n(76),c={},u={};(t=e.exports=function(e,t,n,d,h){var f,p,m,g,v=h?function(){return e}:s(e),_=r(n,d,t?2:1),y=0
if("function"!=typeof v)throw TypeError(e+" is not iterable!")
if(i(v)){for(f=a(e.length);f>y;y++)if((g=t?_(l(p=e[y])[0],p[1]):_(e[y]))===c||g===u)return g}else for(m=v.call(e);!(p=m.next()).done;)if((g=o(m,_,p.value,t))===c||g===u)return g}).BREAK=c,t.RETURN=u},function(e,t){e.exports=function(e,t,n){var r=void 0===n
switch(t.length){case 0:return r?e():e.call(n)
case 1:return r?e(t[0]):e.call(n,t[0])
case 2:return r?e(t[0],t[1]):e.call(n,t[0],t[1])
case 3:return r?e(t[0],t[1],t[2]):e.call(n,t[0],t[1],t[2])
case 4:return r?e(t[0],t[1],t[2],t[3]):e.call(n,t[0],t[1],t[2],t[3])}return e.apply(n,t)}},function(e,t,n){var r=n(32),o=n(98).set,i=r.MutationObserver||r.WebKitMutationObserver,l=r.process,a=r.Promise,s="process"==n(52)(l)
e.exports=function(){var e,t,n,c=function(){var r,o
for(s&&(r=l.domain)&&r.exit();e;){o=e.fn,e=e.next
try{o()}catch(i){throw e?n():t=void 0,i}}t=void 0,r&&r.enter()}
if(s)n=function(){l.nextTick(c)}
else if(!i||r.navigator&&r.navigator.standalone)if(a&&a.resolve){var u=a.resolve(void 0)
n=function(){u.then(c)}}else n=function(){o.call(r,c)}
else{var d=!0,h=document.createTextNode("")
new i(c).observe(h,{characterData:!0}),n=function(){h.data=d=!d}}return function(r){var o={fn:r,next:void 0}
t&&(t.next=o),e||(e=o,n()),t=o}}},function(e,t,n){var r=n(32).navigator
e.exports=r&&r.userAgent||""},function(e,t,n){var r=n(42)
e.exports=function(e,t,n){for(var o in t)n&&e[o]?e[o]=t[o]:r(e,o,t[o])
return e}},function(e,t,n){"use strict"
var r=n(32),o=n(28),i=n(38),l=n(39),a=n(33)("species")
e.exports=function(e){var t="function"==typeof o[e]?o[e]:r[e]
l&&t&&!t[a]&&i.f(t,a,{configurable:!0,get:function(){return this}})}},function(e,t,n){"use strict"
var r=n(35),o=n(28),i=n(32),l=n(97),a=n(100)
r(r.P+r.R,"Promise",{finally:function(e){var t=l(this,o.Promise||i.Promise),n="function"==typeof e
return this.then(n?function(n){return a(t,e()).then((function(){return n}))}:e,n?function(n){return a(t,e()).then((function(){throw n}))}:e)}})},function(e,t,n){"use strict"
var r=n(35),o=n(77),i=n(99)
r(r.S,"Promise",{try:function(e){var t=o.f(this),n=i(e)
return(n.e?t.reject:t.resolve)(n.v),t.promise}})},function(e,t,n){"use strict"
t.__esModule=!0
var r,o=n(158),i=(r=o)&&r.__esModule?r:{default:r}
t.default=function(e){if(Array.isArray(e)){for(var t=0,n=Array(e.length);t<e.length;t++)n[t]=e[t]
return n}return(0,i.default)(e)}},function(e,t,n){e.exports={default:n(159),__esModule:!0}},function(e,t,n){n(50),n(160),e.exports=n(28).Array.from},function(e,t,n){"use strict"
var r=n(45),o=n(35),i=n(44),l=n(95),a=n(96),s=n(67),c=n(161),u=n(76)
o(o.S+o.F*!n(101)((function(e){Array.from(e)})),"Array",{from:function(e){var t,n,o,d,h=i(e),f="function"==typeof this?this:Array,p=arguments.length,m=p>1?arguments[1]:void 0,g=void 0!==m,v=0,_=u(h)
if(g&&(m=r(m,p>2?arguments[2]:void 0,2)),null==_||f==Array&&a(_))for(n=new f(t=s(h.length));t>v;v++)c(n,v,g?m(h[v],v):h[v])
else for(d=_.call(h),n=new f;!(o=d.next()).done;v++)c(n,v,g?l(d,m,[o.value,v],!0):o.value)
return n.length=v,n}})},function(e,t,n){"use strict"
var r=n(38),o=n(49)
e.exports=function(e,t,n){t in e?r.f(e,t,o(0,n)):e[t]=n}},function(e,t,n){e.exports={default:n(163),__esModule:!0}},function(e,t,n){n(164)
var r=n(28).Object
e.exports=function(e,t){return r.getOwnPropertyDescriptor(e,t)}},function(e,t,n){var r=n(43),o=n(72).f
n(62)("getOwnPropertyDescriptor",(function(){return function(e,t){return o(r(e),t)}}))},function(e,t,n){"use strict"
t.__esModule=!0
var r,o=n(85),i=(r=o)&&r.__esModule?r:{default:r}
t.default=function(e,t,n){return t in e?(0,i.default)(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}},function(e,t,n){"use strict"
t.__esModule=!0
var r=i(n(167)),o=i(n(170))
function i(e){return e&&e.__esModule?e:{default:e}}t.default=function(e,t){if(Array.isArray(e))return e
if((0,r.default)(Object(e)))return function(e,t){var n=[],r=!0,i=!1,l=void 0
try{for(var a,s=(0,o.default)(e);!(r=(a=s.next()).done)&&(n.push(a.value),!t||n.length!==t);r=!0);}catch(c){i=!0,l=c}finally{try{!r&&s.return&&s.return()}finally{if(i)throw l}}return n}(e,t)
throw new TypeError("Invalid attempt to destructure non-iterable instance")}},function(e,t,n){e.exports={default:n(168),__esModule:!0}},function(e,t,n){n(56),n(50),e.exports=n(169)},function(e,t,n){var r=n(75),o=n(33)("iterator"),i=n(47)
e.exports=n(28).isIterable=function(e){var t=Object(e)
return void 0!==t[o]||"@@iterator"in t||i.hasOwnProperty(r(t))}},function(e,t,n){e.exports={default:n(171),__esModule:!0}},function(e,t,n){n(56),n(50),e.exports=n(172)},function(e,t,n){var r=n(36),o=n(76)
e.exports=n(28).getIterator=function(e){var t=o(e)
if("function"!=typeof t)throw TypeError(e+" is not iterable!")
return r(t.call(e))}},function(e,t,n){var r=n(174)((function(e,t,n){return e+(n?"-":"")+t.toLowerCase()}))
e.exports=r},function(e,t,n){var r=n(175),o=n(176),i=n(187),l=RegExp("['’]","g")
e.exports=function(e){return function(t){return r(i(o(t).replace(l,"")),e,"")}}},function(e,t){e.exports=function(e,t,n,r){var o=-1,i=null==e?0:e.length
for(r&&i&&(n=e[++o]);++o<i;)n=t(n,e[o],o,e)
return n}},function(e,t,n){var r=n(177),o=n(78),i=/[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g,l=RegExp("[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]","g")
e.exports=function(e){return(e=o(e))&&e.replace(i,r).replace(l,"")}},function(e,t,n){var r=n(178)({"À":"A","Á":"A","Â":"A","Ã":"A","Ä":"A","Å":"A","à":"a","á":"a","â":"a","ã":"a","ä":"a","å":"a","Ç":"C","ç":"c","Ð":"D","ð":"d","È":"E","É":"E","Ê":"E","Ë":"E","è":"e","é":"e","ê":"e","ë":"e","Ì":"I","Í":"I","Î":"I","Ï":"I","ì":"i","í":"i","î":"i","ï":"i","Ñ":"N","ñ":"n","Ò":"O","Ó":"O","Ô":"O","Õ":"O","Ö":"O","Ø":"O","ò":"o","ó":"o","ô":"o","õ":"o","ö":"o","ø":"o","Ù":"U","Ú":"U","Û":"U","Ü":"U","ù":"u","ú":"u","û":"u","ü":"u","Ý":"Y","ý":"y","ÿ":"y","Æ":"Ae","æ":"ae","Þ":"Th","þ":"th","ß":"ss","Ā":"A","Ă":"A","Ą":"A","ā":"a","ă":"a","ą":"a","Ć":"C","Ĉ":"C","Ċ":"C","Č":"C","ć":"c","ĉ":"c","ċ":"c","č":"c","Ď":"D","Đ":"D","ď":"d","đ":"d","Ē":"E","Ĕ":"E","Ė":"E","Ę":"E","Ě":"E","ē":"e","ĕ":"e","ė":"e","ę":"e","ě":"e","Ĝ":"G","Ğ":"G","Ġ":"G","Ģ":"G","ĝ":"g","ğ":"g","ġ":"g","ģ":"g","Ĥ":"H","Ħ":"H","ĥ":"h","ħ":"h","Ĩ":"I","Ī":"I","Ĭ":"I","Į":"I","İ":"I","ĩ":"i","ī":"i","ĭ":"i","į":"i","ı":"i","Ĵ":"J","ĵ":"j","Ķ":"K","ķ":"k","ĸ":"k","Ĺ":"L","Ļ":"L","Ľ":"L","Ŀ":"L","Ł":"L","ĺ":"l","ļ":"l","ľ":"l","ŀ":"l","ł":"l","Ń":"N","Ņ":"N","Ň":"N","Ŋ":"N","ń":"n","ņ":"n","ň":"n","ŋ":"n","Ō":"O","Ŏ":"O","Ő":"O","ō":"o","ŏ":"o","ő":"o","Ŕ":"R","Ŗ":"R","Ř":"R","ŕ":"r","ŗ":"r","ř":"r","Ś":"S","Ŝ":"S","Ş":"S","Š":"S","ś":"s","ŝ":"s","ş":"s","š":"s","Ţ":"T","Ť":"T","Ŧ":"T","ţ":"t","ť":"t","ŧ":"t","Ũ":"U","Ū":"U","Ŭ":"U","Ů":"U","Ű":"U","Ų":"U","ũ":"u","ū":"u","ŭ":"u","ů":"u","ű":"u","ų":"u","Ŵ":"W","ŵ":"w","Ŷ":"Y","ŷ":"y","Ÿ":"Y","Ź":"Z","Ż":"Z","Ž":"Z","ź":"z","ż":"z","ž":"z","Ĳ":"IJ","ĳ":"ij","Œ":"Oe","œ":"oe","ŉ":"'n","ſ":"s"})
e.exports=r},function(e,t){e.exports=function(e){return function(t){return null==e?void 0:e[t]}}},function(e,t,n){var r=n(79),o=n(181),i=n(182),l=n(104),a=r?r.prototype:void 0,s=a?a.toString:void 0
e.exports=function e(t){if("string"==typeof t)return t
if(i(t))return o(t,e)+""
if(l(t))return s?s.call(t):""
var n=t+""
return"0"==n&&1/t==-Infinity?"-0":n}},function(e,t,n){(function(t){var n="object"==typeof t&&t&&t.Object===Object&&t
e.exports=n}).call(this,n(58))},function(e,t){e.exports=function(e,t){for(var n=-1,r=null==e?0:e.length,o=Array(r);++n<r;)o[n]=t(e[n],n,e)
return o}},function(e,t){var n=Array.isArray
e.exports=n},function(e,t,n){var r=n(79),o=n(184),i=n(185),l=r?r.toStringTag:void 0
e.exports=function(e){return null==e?void 0===e?"[object Undefined]":"[object Null]":l&&l in Object(e)?o(e):i(e)}},function(e,t,n){var r=n(79),o=Object.prototype,i=o.hasOwnProperty,l=o.toString,a=r?r.toStringTag:void 0
e.exports=function(e){var t=i.call(e,a),n=e[a]
try{e[a]=void 0
var r=!0}catch(s){}var o=l.call(e)
return r&&(t?e[a]=n:delete e[a]),o}},function(e,t){var n=Object.prototype.toString
e.exports=function(e){return n.call(e)}},function(e,t){e.exports=function(e){return null!=e&&"object"==typeof e}},function(e,t,n){var r=n(188),o=n(189),i=n(78),l=n(190)
e.exports=function(e,t,n){return e=i(e),void 0===(t=n?void 0:t)?o(e)?l(e):r(e):e.match(t)||[]}},function(e,t){var n=/[^\x00-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g
e.exports=function(e){return e.match(n)||[]}},function(e,t){var n=/[a-z][A-Z]|[A-Z]{2}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/
e.exports=function(e){return n.test(e)}},function(e,t){var n="\\ud800-\\udfff",r="\\u2700-\\u27bf",o="a-z\\xdf-\\xf6\\xf8-\\xff",i="A-Z\\xc0-\\xd6\\xd8-\\xde",l="\\xac\\xb1\\xd7\\xf7\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf\\u2000-\\u206f \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000",a="["+l+"]",s="\\d+",c="["+r+"]",u="["+o+"]",d="[^"+n+l+s+r+o+i+"]",h="(?:\\ud83c[\\udde6-\\uddff]){2}",f="[\\ud800-\\udbff][\\udc00-\\udfff]",p="["+i+"]",m="(?:"+u+"|"+d+")",g="(?:"+p+"|"+d+")",v="(?:['’](?:d|ll|m|re|s|t|ve))?",_="(?:['’](?:D|LL|M|RE|S|T|VE))?",y="(?:[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]|\\ud83c[\\udffb-\\udfff])?",b="[\\ufe0e\\ufe0f]?",S=b+y+("(?:\\u200d(?:"+["[^"+n+"]",h,f].join("|")+")"+b+y+")*"),w="(?:"+[c,h,f].join("|")+")"+S,x=RegExp([p+"?"+u+"+"+v+"(?="+[a,p,"$"].join("|")+")",g+"+"+_+"(?="+[a,p+m,"$"].join("|")+")",p+"?"+m+"+"+v,p+"+"+_,"\\d*(?:1ST|2ND|3RD|(?![123])\\dTH)(?=\\b|[a-z_])","\\d*(?:1st|2nd|3rd|(?![123])\\dth)(?=\\b|[A-Z_])",s,w].join("|"),"g")
e.exports=function(e){return e.match(x)||[]}},function(e,t,n){"use strict"
Object.defineProperty(t,"__esModule",{value:!0})
const r=n(0)
t.default=function(e,t,n){(0,r.useEffect)((()=>{if(!t)return
const r=n=>{e.current&&!e.current.contains(n.target)&&t(n)}
return document.addEventListener("mousedown",r,n),()=>{document.removeEventListener("mousedown",r,n)}}))}},function(e,t,n){var r=n(193)("floor")
e.exports=r},function(e,t,n){var r=n(103),o=n(194),i=n(105),l=n(78),a=r.isFinite,s=Math.min
e.exports=function(e){var t=Math[e]
return function(e,n){if(e=i(e),(n=null==n?0:s(o(n),292))&&a(e)){var r=(l(e)+"e").split("e"),c=t(r[0]+"e"+(+r[1]+n))
return+((r=(l(c)+"e").split("e"))[0]+"e"+(+r[1]-n))}return t(e)}}},function(e,t,n){var r=n(195)
e.exports=function(e){var t=r(e),n=t%1
return t==t?n?t-n:t:0}},function(e,t,n){var r=n(105),o=1/0
e.exports=function(e){return e?(e=r(e))===o||e===-1/0?17976931348623157e292*(e<0?-1:1):e==e?e:0:0===e?e:0}},function(e,t){e.exports=function(e){var t=typeof e
return null!=e&&("object"==t||"function"==t)}},function(e,t,n){var r=n(198),o=n(199)
"string"==typeof(o=o.__esModule?o.default:o)&&(o=[[e.i,o,""]])
var i,l=0,a={injectType:"lazyStyleTag",insert:"head",singleton:!1},s={}
o.locals&&(s.locals=o.locals),s.use=function(){return l++||(i=r(o,a)),s},s.unuse=function(){l>0&&! --l&&(i(),i=null)},e.exports=s},function(e,t,n){"use strict"
var r,o=function(){return void 0===r&&(r=Boolean(window&&document&&document.all&&!window.atob)),r},i=function(){var e={}
return function(t){if(void 0===e[t]){var n=document.querySelector(t)
if(window.HTMLIFrameElement&&n instanceof window.HTMLIFrameElement)try{n=n.contentDocument.head}catch(r){n=null}e[t]=n}return e[t]}}(),l=[]
function a(e){for(var t=-1,n=0;n<l.length;n++)if(l[n].identifier===e){t=n
break}return t}function s(e,t){for(var n={},r=[],o=0;o<e.length;o++){var i=e[o],s=t.base?i[0]+t.base:i[0],c=n[s]||0,u="".concat(s," ").concat(c)
n[s]=c+1
var d=a(u),h={css:i[1],media:i[2],sourceMap:i[3]};-1!==d?(l[d].references++,l[d].updater(h)):l.push({identifier:u,updater:g(h,t),references:1}),r.push(u)}return r}function c(e){var t=document.createElement("style"),r=e.attributes||{}
if(void 0===r.nonce){var o=n.nc
o&&(r.nonce=o)}if(Object.keys(r).forEach((function(e){t.setAttribute(e,r[e])})),"function"==typeof e.insert)e.insert(t)
else{var l=i(e.insert||"head")
if(!l)throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.")
l.appendChild(t)}return t}var u,d=(u=[],function(e,t){return u[e]=t,u.filter(Boolean).join("\n")})
function h(e,t,n,r){var o=n?"":r.media?"@media ".concat(r.media," {").concat(r.css,"}"):r.css
if(e.styleSheet)e.styleSheet.cssText=d(t,o)
else{var i=document.createTextNode(o),l=e.childNodes
l[t]&&e.removeChild(l[t]),l.length?e.insertBefore(i,l[t]):e.appendChild(i)}}function f(e,t,n){var r=n.css,o=n.media,i=n.sourceMap
if(o?e.setAttribute("media",o):e.removeAttribute("media"),i&&btoa&&(r+="\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(i))))," */")),e.styleSheet)e.styleSheet.cssText=r
else{for(;e.firstChild;)e.removeChild(e.firstChild)
e.appendChild(document.createTextNode(r))}}var p=null,m=0
function g(e,t){var n,r,o
if(t.singleton){var i=m++
n=p||(p=c(t)),r=h.bind(null,n,i,!1),o=h.bind(null,n,i,!0)}else n=c(t),r=f.bind(null,n,t),o=function(){(function(e){if(null===e.parentNode)return!1
e.parentNode.removeChild(e)})(n)}
return r(e),function(t){if(t){if(t.css===e.css&&t.media===e.media&&t.sourceMap===e.sourceMap)return
r(e=t)}else o()}}e.exports=function(e,t){(t=t||{}).singleton||"boolean"==typeof t.singleton||(t.singleton=o())
var n=s(e=e||[],t)
return function(e){if(e=e||[],"[object Array]"===Object.prototype.toString.call(e)){for(var r=0;r<n.length;r++){var o=a(n[r])
l[o].references--}for(var i=s(e,t),c=0;c<n.length;c++){var u=a(n[c])
0===l[u].references&&(l[u].updater(),l.splice(u,1))}n=i}}}},function(e,t,n){var r=n(200),o=n(201),i=n(202)
t=r(!1)
var l=o(i)
t.push([e.i,".alerts-mfe {\n  display: flex;\n  flex: 1 1 auto;\n  flex-direction: column;\n}\n.ig-flyout .ig-flyout_list-wrapper .alerts [role='rowgroup'] {\n  margin: auto;\n}\n.ig-flyout .ig-flyout_list-wrapper .alerts [role='rowgroup'] .ig-grid_row {\n  border-width: 1px;\n  border-style: solid;\n  border-image: linear-gradient(to right, transparent 15px, var(--alerts-divider-border) 15px) 100% 1;\n  border-top: none;\n}\n.ig-flyout .ig-flyout_list-wrapper .alerts [role='rowgroup'] .ig-grid_row,\n.ig-flyout .ig-flyout_list-wrapper .alerts [role='rowgroup'] .ig-grid_row--selected,\n.ig-flyout .ig-flyout_list-wrapper .alerts [role='rowgroup'] .ig-grid_row:not(.ig-grid_group-row):hover {\n  margin: auto;\n  padding: 0 0 0 15px;\n}\n.alerts {\n  background-color: var(--workspace-panel-background);\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n}\n.alerts-management_tabs {\n  padding: 8px 0 9px 15px;\n  border-bottom: 1px solid var(--alerts-tabs-border);\n}\n.alerts-grid.ig-grid {\n  display: flex;\n  flex-direction: column;\n  flex: 1 1 auto;\n}\n.alerts-move-by-cell {\n  position: relative;\n  width: 120px;\n  text-align: right;\n  justify-content: flex-end;\n}\n.alerts-grid .ig-grid-options {\n  left: -4px;\n}\n.alerts-grid .ig-grid_header-item {\n  flex: 0 0 auto;\n  text-transform: uppercase;\n}\n.alerts-grid .ig-grid_row-notification {\n  position: absolute;\n  width: 100%;\n}\n.alerts-grid_header,\n.alerts-grid .ig-grid_row {\n  max-width: 1089px;\n  min-width: 640px;\n}\n.alerts .alerts-grid_header.ig-grid_header {\n  margin-left: 16px;\n  padding-left: 0;\n}\n.alerts-grid_header.ig-grid_header {\n  padding-top: 0;\n}\n.alerts-grid [role='rowgroup'] {\n  margin-left: 15px;\n}\n.ig-flyout .ig-flyout_list-wrapper .alerts-grid_body.ig-grid_body,\n.alerts-grid_body.ig-grid_body {\n  flex: 1 1 auto;\n  overflow: initial;\n  padding-left: 0;\n}\n.alerts-grid .ig-grid_cell {\n  padding: 0 5px;\n  flex: 0 0 auto;\n}\n.alerts-grid .btn.delete {\n  width: 100%;\n}\n.alerts_market {\n  max-width: 312px;\n  width: 148px;\n}\n.alerts_grid-body .alerts_market {\n  font-weight: 500;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.alerts .cell-header-alerts-moves-by-change {\n  padding-right: 40px;\n}\n.alerts .cell-message {\n  flex: 1 1 auto;\n  justify-content: flex-start;\n  max-width: 256px;\n  min-width: 120px;\n  text-align: left;\n  width: 140px;\n}\n.alerts .cell-market-name {\n  align-items: flex-start;\n  display: flex;\n  flex: 1 1 auto;\n  justify-content: flex-start;\n  width: 90px;\n  max-width: 280px;\n  min-width: 90px;\n  overflow: hidden;\n  padding-left: 0;\n  text-align: left;\n}\n.alerts .cell-market-name--narrow {\n  max-width: 120px;\n}\n.alerts .cell-market-name_name {\n  padding-left: 8px;\n}\n.alerts .cell-market-name-header {\n  padding-left: 21px;\n}\n.alerts .cell-trigger {\n  flex: 1 1 auto;\n  min-width: 200px;\n  width: 200px;\n}\n.alerts .cell-trigger > div {\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.alerts .cell-quick-edit_input_level {\n  text-align: right;\n}\n.alerts .cell-quick-edit_input button {\n  width: 16px;\n}\n.alerts .cell-quick-edit_input button.pulse-button {\n  width: 11px;\n}\n.alerts .cell-quick-edit_current-type-btn {\n  font-size: 11px;\n}\n.text-nowrap {\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  overflow: hidden;\n}\n.tether-element {\n  z-index: 10000;\n}\n.tooltip {\n  position: relative;\n  padding: 12px 12px 12px;\n  min-width: 140px;\n  box-shadow: var(--alerts-tooltip-shadow);\n  max-width: 200px;\n  text-align: left !important;\n  left: -22px;\n  top: 8px;\n}\n.tether-abutted-top .tooltip {\n  top: -5px;\n}\n.tooltip--default {\n  border: 1px solid var(--alerts-tooltip-border);\n  border-radius: 2px;\n  color: #11203e;\n  background-color: var(--alerts-tooltip-bg);\n}\n.tooltip::before {\n  left: 15px;\n}\n.tether-element-attached-top .tooltip::before {\n  top: -20px;\n  border-bottom-color: var(--alerts-tooltip-border) !important;\n  border-right-color: transparent !important;\n}\n.tether-element-attached-bottom .tooltip::before {\n  bottom: -20px;\n  border-top-color: var(--alerts-tooltip-border) !important;\n  border-right-color: transparent !important;\n}\n.tooltip::after {\n  left: 15px;\n}\n.tether-element-attached-top .tooltip::after {\n  top: -18px;\n  border-bottom-color: var(--alerts-tooltip-bg) !important;\n  border-right-color: transparent !important;\n}\n.tether-element-attached-bottom .tooltip::after {\n  bottom: -18px;\n  border-top-color: var(--alerts-tooltip-bg) !important;\n  border-right-color: transparent !important;\n}\n.tooltip::before,\n.tooltip::after {\n  content: '';\n  position: absolute;\n  display: block;\n  width: 1px;\n  border: 10px solid transparent;\n  pointer-events: none;\n}\n.alert--triggered {\n  color: var(--alerts-row-disabled);\n}\n.ig-grid_header-item.alerts-level-cell {\n  padding-right: 15px;\n}\n.alerts-level-cell {\n  text-align: right;\n  justify-content: flex-end;\n  width: 100px;\n}\n.ig-grid_header-item.alerts-latest-cell {\n  padding-right: 8px;\n}\n.alerts-latest-cell {\n  width: 120px;\n  text-align: right;\n  justify-content: flex-end;\n}\n.alerts-time-frame-cell {\n  width: 80px;\n  text-align: right;\n  justify-content: flex-end;\n}\n.cell-resolution {\n  justify-content: flex-end;\n  text-align: right;\n  text-transform: capitalize;\n  width: 89px;\n}\n.cell-price-resolution {\n  justify-content: flex-end;\n  text-align: right;\n  text-transform: capitalize;\n  width: 50px;\n}\n.cell-last-triggered {\n  justify-content: flex-end;\n  text-align: right;\n  width: 150px;\n}\n.cell-delete {\n  width: 80px;\n  text-align: center;\n}\n.ig-alerts-move-by-editor .alert-type-dropdown {\n  transform: translate(5px, 12px);\n}\n.context-menu_container {\n  position: absolute;\n  background: var(--alerts-dropdown-bg);\n  color: var(--alerts-dropdown-text);\n  border: 0;\n  border-radius: 2px;\n  box-shadow: var(--alerts-tooltip-shadow);\n  min-width: 120px;\n  max-width: 500px;\n}\n.context-menu_item-group {\n  padding: 3px 0;\n  border-bottom: 1px solid var(--alerts-divider-border);\n}\n.context-menu_item {\n  position: relative;\n  padding: 2px 26px 2px 26px;\n  white-space: nowrap;\n  cursor: pointer;\n}\n.context-menu_item:hover {\n  background-color: var(--alerts-row-hover);\n}\n.context-menu_item--selected {\n  background-image: url("+l+");\n  background-position: 9px 7px;\n  background-repeat: no-repeat;\n}\n.context-menu_item--disabled {\n  color: var(--alerts-row-disabled);\n}\n.context-menu_item-menu-header {\n  font-weight: 500;\n  font-size: 11px;\n  left: 0;\n  text-transform: uppercase;\n  color: #5a5e5f;\n  letter-spacing: 0.8px;\n  cursor: default;\n  position: relative;\n  padding: 2px 8px;\n  white-space: nowrap;\n}\n",""]),e.exports=t},function(e,t,n){"use strict"
e.exports=function(e){var t=[]
return t.toString=function(){return this.map((function(t){var n=function(e,t){var n=e[1]||"",r=e[3]
if(!r)return n
if(t&&"function"==typeof btoa){var o=(l=r,a=btoa(unescape(encodeURIComponent(JSON.stringify(l)))),s="sourceMappingURL=data:application/json;charset=utf-8;base64,".concat(a),"/*# ".concat(s," */")),i=r.sources.map((function(e){return"/*# sourceURL=".concat(r.sourceRoot||"").concat(e," */")}))
return[n].concat(i).concat([o]).join("\n")}var l,a,s
return[n].join("\n")}(t,e)
return t[2]?"@media ".concat(t[2]," {").concat(n,"}"):n})).join("")},t.i=function(e,n,r){"string"==typeof e&&(e=[[null,e,""]])
var o={}
if(r)for(var i=0;i<this.length;i++){var l=this[i][0]
null!=l&&(o[l]=!0)}for(var a=0;a<e.length;a++){var s=[].concat(e[a])
r&&o[s[0]]||(n&&(s[2]?s[2]="".concat(n," and ").concat(s[2]):s[2]=n),t.push(s))}},t}},function(e,t,n){"use strict"
e.exports=function(e,t){return t||(t={}),"string"!=typeof(e=e&&e.__esModule?e.default:e)?e:(/^['"].*['"]$/.test(e)&&(e=e.slice(1,-1)),t.hash&&(e+=t.hash),/["'() \t\n]/.test(e)||t.needQuotes?'"'.concat(e.replace(/"/g,'\\"').replace(/\n/g,"\\n"),'"'):e)}},function(e,t,n){"use strict"
n.r(t),t.default="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAiIGhlaWdodD0iOCIgdmlld0JveD0iMCAwIDEwIDgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHRpdGxlPnRpY2sgaWNvbjwvdGl0bGU+PHBhdGggZD0iTTIuODMzIDUuODJMOC41My4xMiA5LjI0LjgzIDMuNTQgNi41MjZsLS43MDctLjcwN3pNMCA0LjQxbC43MTItLjcxMyAyLjgzIDIuODMtLjcxNC43MUwwIDQuNDF6IiBmaWxsPSIjNWE1ZTVmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz4K"},function(e,t,n){"use strict"
n.r(t)
var r=n(0),o=n.n(r)
const i=Object(r.createContext)(void 0),l=({children:e,cst:t,xst:n,apiHost:r,sessionData:l,proxyAccounts:a=[],isWhiteLabel:s=!1,version:c})=>{const u=!!l.accounts&&l.accounts.some((e=>"IGCRY"===e.productCode)),d=l.hasActiveLiveAccounts,h=l.swapBand
return o.a.createElement(i.Provider,{value:{cst:t,xst:n,apiHost:r,currentAccount:l.accounts?l.accounts.find((({accountId:e})=>e===l.currentAccountId)):{},version:c,...l,proxyAccounts:a,isWhiteLabel:s,hasLicensedCryptoAccount:u,hasActiveLiveAccounts:d,swapBand:h}},e)},a=()=>Object(r.useContext)(i),s=(e,t)=>{switch(e.sessionReloadChanges&&(e=>"ADDED"===e.type||"DELETE"===e.type||"UPDATE"===e.type)(t)&&(e={...e,sessionReloadChanges:[...e.sessionReloadChanges,t]}),t.type){case"ADD_VALIDATION_ERROR":return{...e,validationError:{alert:t.alert,message:t.message}}
case"ADDED":return{...e,data:[...e.data,t.alert]}
case"CLEAR_VALIDATION_ERROR":return{...e,validationError:void 0}
case"DELETE":return{...e,data:e.data.filter((e=>e.id!==t.id))}
case"FOCUS_FIELD":return{...e,focusedField:t.field,validationError:t.field?void 0:e.validationError}
case"LOADING_STARTED":return{...e,data:[],isLoading:!0,sessionReloadChanges:void 0}
case"SESSION_RELOAD_STARTED":return{...e,sessionReloadChanges:[]}
case"SESSION_RELOAD_COMPLETE":{const{sessionReloadChanges:n}=e,r={...e,isLoading:!1,data:t.data,error:null,sessionReloadChanges:void 0}
return n?n.reduce(((e,t)=>"ADDED"===t.type&&e.data.some((({id:e})=>e===t.alert.id))?e:s(e,"UPDATE"===t.type?{...t,transaction:void 0}:t)),r):r}case"SESSION_RELOAD_FAILED":return{...e,sessionReloadChanges:void 0}
case"LOADING_COMPLETE":const{data:n}=t
return{...e,isLoading:!1,data:n,error:null}
case"TRANSACTION_COMPLETE":return{...e,transactions:{...e.transactions,[t.alert.id]:t.transaction}}
case"TRANSACTION_EXPIRED":if(e.transactions[t.alert.id]===t.transaction){const{[t.alert.id]:n,...r}=e.transactions
return{...e,transactions:{...r}}}return e
case"UPDATE":return{...e,data:e.data.map((e=>e.id===t.alertId?Object.assign({},e,t.values):e)),focusedField:t.transaction&&"IN_PROGRESS"===t.transaction.status?void 0:e.focusedField,transactions:t.transaction?{...e.transactions,[t.alertId]:t.transaction}:e.transactions,validationError:void 0}
case"ERROR":return{...e,error:t.error,isLoading:!1}
default:return e}}
var c=s
const u={min:5,precision:0,step:1},d={min:.1,precision:2,step:.1}
var h=n(22)
const f=Object.freeze({CRYPTO_LICENSED:{adapterSet:"DEFAULT_REMOTE",usesSessionEndpoint:!0},INVESTMENTS:{adapterSet:"DEFAULT_REMOTE",usesSessionEndpoint:!0},DEFAULT:{domain:"wtp.",adapterSet:"InVisionProvider",usesSessionEndpoint:!1}})
const p="sessionReplacedEvent",m=o.a.createContext(void 0),g=()=>Object(r.useContext)(m),v=({accountId:e,children:t,cst:n,apiHost:i,lsDomain:l,isIndependent:a=!1,lightstreamerService:s,instanceType:c="DEFAULT",sessionUrl:u})=>{const{adapterSet:d}=function(e="DEFAULT"){const{domain:t,adapterSet:n}=f[e]
return{domain:t,adapterSet:n,instanceType:e}}(c),g=function({apiHost:e,instanceType:t="DEFAULT",sessionUrl:n}){const r=f[t]
if(r.usesSessionEndpoint){if(!n)throw new Error(`Missing sessionUrl for ${t}`)
return n}const o=function(e=""){const t=e.split("://")[1]||e
return/^(?:igpc|localhost)/i.test(t)||t.startsWith("net")?"net-":t.startsWith("web")?"web-":t.startsWith("demo")?"demo-":""}(e)
return location.origin}({apiHost:i,instanceType:c,sessionUrl:u}),v=Object(r.useMemo)((()=>s?s.ensureClientCreated(c):new h.LightstreamerClient(g,d)),[g,d,s,c]),_=Object(r.useRef)(v),y=Object(r.useMemo)((()=>(({current:e})=>(t,n,r,o,i)=>{const l=new h.Subscription(t,n,r)
return i&&l.setDataAdapter&&l.setDataAdapter(i),"MERGE"!==t&&"DISTINCT"!==t||!l.setRequestedSnapshot||l.setRequestedSnapshot("yes"),l.addListener({onItemUpdate(e){const t={}
e.forEachChangedField(((e,n,r)=>{t[e]=r})),o(t)}}),e.subscribe(l),l})(_)),[_]),b=Object(r.useMemo)((()=>(({current:e})=>t=>{e.unsubscribe(t)})(_)),[_]),S=Object(r.useCallback)((e=>{if(!s||!s.on||!s.un)return()=>{}
const{on:t,un:n}=s,r={}
return t(p,(t=>{(t||"DEFAULT")===c&&e()}),r),()=>n(p,r)}),[c,s])
return Object(r.useEffect)((()=>{if(!s){const t=v.connectionDetails
return t.setUser(e),t.setPassword(`CST-${n}`),v.connect(),()=>{v.disconnect()}}}),[e,v,n,a,s]),o.a.createElement(m.Provider,{value:{subscribe:y,unsubscribe:b,onSessionReplaced:S}},t)}
var _=n(23),y=n(24),b=n.n(y),S=n(106),w=n.n(S)
const x=e=>{const{value:t,isoCode:n,clientLocale:r,removeTrailingZeros:o,omitSymbol:i}=e,l="JPY"===n?0:2,a={style:i?"decimal":"currency",currency:n,minimumFractionDigits:l,maximumFractionDigits:l},s=new Intl.NumberFormat(r.replace("_","-"),a).format(t)
return o?s.replace(/\.0*$/,""):s},C=Object(r.createContext)({t:()=>{throw new Error("You forgot to wrap your component in <L10nContext>.")},formatDate:()=>"",formatDateTime:()=>"",formatFullDate:()=>"",formatCurrency:()=>""}),T=({children:e,clientLocale:t,translations:n,heartbeat:i,timezoneOffset:l})=>{const a=b.a.tz("Europe/London").utcOffset()+60*l,s=t.replace("_","-"),c=Object(r.useMemo)((()=>(e,t={})=>Object.keys(t).reduce(((e,n)=>e.replace(`{${n}}`,`${t[n]}`)),w()(n,e,`[[${e}]]`))),[n])
return o.a.createElement(C.Provider,{value:{t:c,formatDate:(e,t="L")=>{const n=b()(e),r=b()(i?+i:void 0).isSame(e,"day")
return n.locale(s).utcOffset(a).format(r?"LT":t)},formatFullDate:(e,t="LLL",n="x")=>b.a.parseZone(e,n).utcOffset(a).locale(s).format(t),formatDateTime:e=>b()(e).locale(s).utcOffset(a).format("DD/MM/YY HH:mm"),formatCurrency:x}},e)},E=()=>Object(r.useContext)(C)
function R(e,t,n){const o=Object(r.useRef)(n)
o.current=n,Object(r.useEffect)((()=>{function n(e){o.current(e)}return e.on(t,n),()=>e.off(t,n)}),[e,t])}var I="URLSearchParams"in self,O="Symbol"in self&&"iterator"in Symbol,k="FileReader"in self&&"Blob"in self&&function(){try{return new Blob,!0}catch(e){return!1}}(),M="FormData"in self,z="ArrayBuffer"in self
if(z)var A=["[object Int8Array]","[object Uint8Array]","[object Uint8ClampedArray]","[object Int16Array]","[object Uint16Array]","[object Int32Array]","[object Uint32Array]","[object Float32Array]","[object Float64Array]"],P=ArrayBuffer.isView||function(e){return e&&A.indexOf(Object.prototype.toString.call(e))>-1}
function L(e){if("string"!=typeof e&&(e=String(e)),/[^a-z0-9\-#$%&'*+.^_`|~]/i.test(e))throw new TypeError("Invalid character in header field name")
return e.toLowerCase()}function N(e){return"string"!=typeof e&&(e=String(e)),e}function D(e){var t={next:function(){var t=e.shift()
return{done:void 0===t,value:t}}}
return O&&(t[Symbol.iterator]=function(){return t}),t}function j(e){this.map={},e instanceof j?e.forEach((function(e,t){this.append(t,e)}),this):Array.isArray(e)?e.forEach((function(e){this.append(e[0],e[1])}),this):e&&Object.getOwnPropertyNames(e).forEach((function(t){this.append(t,e[t])}),this)}function G(e){if(e.bodyUsed)return Promise.reject(new TypeError("Already read"))
e.bodyUsed=!0}function F(e){return new Promise((function(t,n){e.onload=function(){t(e.result)},e.onerror=function(){n(e.error)}}))}function W(e){var t=new FileReader,n=F(t)
return t.readAsArrayBuffer(e),n}function H(e){if(e.slice)return e.slice(0)
var t=new Uint8Array(e.byteLength)
return t.set(new Uint8Array(e)),t.buffer}function U(){return this.bodyUsed=!1,this._initBody=function(e){var t
this._bodyInit=e,e?"string"==typeof e?this._bodyText=e:k&&Blob.prototype.isPrototypeOf(e)?this._bodyBlob=e:M&&FormData.prototype.isPrototypeOf(e)?this._bodyFormData=e:I&&URLSearchParams.prototype.isPrototypeOf(e)?this._bodyText=e.toString():z&&k&&((t=e)&&DataView.prototype.isPrototypeOf(t))?(this._bodyArrayBuffer=H(e.buffer),this._bodyInit=new Blob([this._bodyArrayBuffer])):z&&(ArrayBuffer.prototype.isPrototypeOf(e)||P(e))?this._bodyArrayBuffer=H(e):this._bodyText=e=Object.prototype.toString.call(e):this._bodyText="",this.headers.get("content-type")||("string"==typeof e?this.headers.set("content-type","text/plain;charset=UTF-8"):this._bodyBlob&&this._bodyBlob.type?this.headers.set("content-type",this._bodyBlob.type):I&&URLSearchParams.prototype.isPrototypeOf(e)&&this.headers.set("content-type","application/x-www-form-urlencoded;charset=UTF-8"))},k&&(this.blob=function(){var e=G(this)
if(e)return e
if(this._bodyBlob)return Promise.resolve(this._bodyBlob)
if(this._bodyArrayBuffer)return Promise.resolve(new Blob([this._bodyArrayBuffer]))
if(this._bodyFormData)throw new Error("could not read FormData body as blob")
return Promise.resolve(new Blob([this._bodyText]))},this.arrayBuffer=function(){return this._bodyArrayBuffer?G(this)||Promise.resolve(this._bodyArrayBuffer):this.blob().then(W)}),this.text=function(){var e=G(this)
if(e)return e
if(this._bodyBlob)return function(e){var t=new FileReader,n=F(t)
return t.readAsText(e),n}(this._bodyBlob)
if(this._bodyArrayBuffer)return Promise.resolve(function(e){for(var t=new Uint8Array(e),n=new Array(t.length),r=0;r<t.length;r++)n[r]=String.fromCharCode(t[r])
return n.join("")}(this._bodyArrayBuffer))
if(this._bodyFormData)throw new Error("could not read FormData body as text")
return Promise.resolve(this._bodyText)},M&&(this.formData=function(){return this.text().then($)}),this.json=function(){return this.text().then(JSON.parse)},this}j.prototype.append=function(e,t){e=L(e),t=N(t)
var n=this.map[e]
this.map[e]=n?n+", "+t:t},j.prototype.delete=function(e){delete this.map[L(e)]},j.prototype.get=function(e){return e=L(e),this.has(e)?this.map[e]:null},j.prototype.has=function(e){return this.map.hasOwnProperty(L(e))},j.prototype.set=function(e,t){this.map[L(e)]=N(t)},j.prototype.forEach=function(e,t){for(var n in this.map)this.map.hasOwnProperty(n)&&e.call(t,this.map[n],n,this)},j.prototype.keys=function(){var e=[]
return this.forEach((function(t,n){e.push(n)})),D(e)},j.prototype.values=function(){var e=[]
return this.forEach((function(t){e.push(t)})),D(e)},j.prototype.entries=function(){var e=[]
return this.forEach((function(t,n){e.push([n,t])})),D(e)},O&&(j.prototype[Symbol.iterator]=j.prototype.entries)
var B=["DELETE","GET","HEAD","OPTIONS","POST","PUT"]
function V(e,t){var n,r,o=(t=t||{}).body
if(e instanceof V){if(e.bodyUsed)throw new TypeError("Already read")
this.url=e.url,this.credentials=e.credentials,t.headers||(this.headers=new j(e.headers)),this.method=e.method,this.mode=e.mode,this.signal=e.signal,o||null==e._bodyInit||(o=e._bodyInit,e.bodyUsed=!0)}else this.url=String(e)
if(this.credentials=t.credentials||this.credentials||"same-origin",!t.headers&&this.headers||(this.headers=new j(t.headers)),this.method=(n=t.method||this.method||"GET",r=n.toUpperCase(),B.indexOf(r)>-1?r:n),this.mode=t.mode||this.mode||null,this.signal=t.signal||this.signal,this.referrer=null,("GET"===this.method||"HEAD"===this.method)&&o)throw new TypeError("Body not allowed for GET or HEAD requests")
this._initBody(o)}function $(e){var t=new FormData
return e.trim().split("&").forEach((function(e){if(e){var n=e.split("="),r=n.shift().replace(/\+/g," "),o=n.join("=").replace(/\+/g," ")
t.append(decodeURIComponent(r),decodeURIComponent(o))}})),t}function q(e,t){t||(t={}),this.type="default",this.status=void 0===t.status?200:t.status,this.ok=this.status>=200&&this.status<300,this.statusText="statusText"in t?t.statusText:"OK",this.headers=new j(t.headers),this.url=t.url||"",this._initBody(e)}V.prototype.clone=function(){return new V(this,{body:this._bodyInit})},U.call(V.prototype),U.call(q.prototype),q.prototype.clone=function(){return new q(this._bodyInit,{status:this.status,statusText:this.statusText,headers:new j(this.headers),url:this.url})},q.error=function(){var e=new q(null,{status:0,statusText:""})
return e.type="error",e}
var Y=[301,302,303,307,308]
q.redirect=function(e,t){if(-1===Y.indexOf(t))throw new RangeError("Invalid status code")
return new q(null,{status:t,headers:{location:e}})}
var K=self.DOMException
try{new K}catch(Jn){(K=function(e,t){this.message=e,this.name=t
var n=Error(e)
this.stack=n.stack}).prototype=Object.create(Error.prototype),K.prototype.constructor=K}function X(e,t){return new Promise((function(n,r){var o=new V(e,t)
if(o.signal&&o.signal.aborted)return r(new K("Aborted","AbortError"))
var i=new XMLHttpRequest
function l(){i.abort()}i.onload=function(){var e,t,r={status:i.status,statusText:i.statusText,headers:(e=i.getAllResponseHeaders()||"",t=new j,e.replace(/\r?\n[\t ]+/g," ").split(/\r?\n/).forEach((function(e){var n=e.split(":"),r=n.shift().trim()
if(r){var o=n.join(":").trim()
t.append(r,o)}})),t)}
r.url="responseURL"in i?i.responseURL:r.headers.get("X-Request-URL")
var o="response"in i?i.response:i.responseText
n(new q(o,r))},i.onerror=function(){r(new TypeError("Network request failed"))},i.ontimeout=function(){r(new TypeError("Network request failed"))},i.onabort=function(){r(new K("Aborted","AbortError"))},i.open(o.method,o.url,!0),"include"===o.credentials?i.withCredentials=!0:"omit"===o.credentials&&(i.withCredentials=!1),"responseType"in i&&k&&(i.responseType="blob"),o.headers.forEach((function(e,t){i.setRequestHeader(t,e)})),o.signal&&(o.signal.addEventListener("abort",l),i.onreadystatechange=function(){4===i.readyState&&o.signal.removeEventListener("abort",l)}),i.send(void 0===o._bodyInit?null:o._bodyInit)}))}X.polyfill=!0,self.fetch||(self.fetch=X,self.Headers=j,self.Request=V,self.Response=q)
var Z=window.fetch
var J=(e,t,n)=>{let r=null,o=null
return window.AbortController&&(o=new AbortController,r=o.signal),[(o,i={})=>{let l={signal:r,headers:{"content-type":"application/json; charset=UTF-8"},...i}
return t&&(l.headers.cst=t),e&&(l.headers["x-security-token"]=e),n&&(l.headers["ig-account-id"]=n),Z(o,l)},()=>{o&&o.abort()}]}
let Q
function ee(e){return!!e.length&&"alertTypeData"in e[0]}(function(e){e.PriceChange="PRICE_CHANGE_ALERT",e.PriceLevel="PRICE_ALERT",e.Indicator="INDICATOR_ALERT"})(Q||(Q={}))
var te=e=>{const{apiHost:t,cst:n,clientLocale:o,xst:i,currentAccountId:l}=a(),{t:s}=E(),[h,f]=Object(r.useReducer)(c,{data:[],error:null,isLoading:!0,transactions:{}}),p=Object(r.useCallback)((async e=>{const[r]=J(i,n),o=await r(`${t}/nwtpdeal/v2/markets/details/${e}`)
if(!o.ok)return
const l=await o.json()
return _.Instrument.populateWithV2MarketData(l)}),[t,n,i]),[m,v]=Object(r.useState)(0),y=Object(r.useRef)(!1),{subscribe:b,unsubscribe:S,onSessionReplaced:w}=g()
Object(r.useEffect)((()=>w((()=>{y.current=!0,v((e=>e+1))}))),[w])
const x=Object(r.useRef)(!1)
Object(r.useEffect)((()=>{const t=y.current
y.current=!1
let n=!0
return(async()=>{try{t?f({type:"SESSION_RELOAD_STARTED"}):(x.current=!1,f({type:"LOADING_STARTED"}))
const r=await e.getAll()
if(ee(r)){const e=(await Promise.all([...new Set(r.map((({alertTypeData:e})=>e.epic)))].map(p))).reduce(((e,t)=>e.set(t.epic,t)),new Map)
r.forEach((t=>t.market=e.get(t.alertTypeData.epic)))}n&&(x.current=!0,f({type:t?"SESSION_RELOAD_COMPLETE":"LOADING_COMPLETE",data:r}))}catch(r){if(!n)return
t&&f({type:"SESSION_RELOAD_FAILED"}),t&&x.current||f({type:"ERROR",error:r.message})}})(),()=>{n=!1}}),[e,t,o,n,p,m,i])
const{data:C}=h
R(e,_.ServiceEvents.ADDED,(async e=>{if("alertTypeData"in e){const t=ee(C)?C.find((t=>t.alertTypeData.epic===e.alertTypeData.epic)):null
e.market=(null==t?void 0:t.market)||await p(e.alertTypeData.epic)}f({type:"ADDED",alert:e.snapshot?e.snapshot():e})})),R(e,_.ServiceEvents.UPDATED,(e=>{f({type:"UPDATE",alertId:e.id,values:e})})),R(e,_.ServiceEvents.REMOVED,(e=>{f({type:"DELETE",id:e})}))
const T=Object(r.useCallback)(((t,n)=>{if("priceChange"in n&&"priceChange"in t){const e=t.changeType||n.changeType,{min:r}="PERCENT"===e?d:u
if("number"==typeof t.priceChange&&t.priceChange<r)return void f({type:"ADD_VALIDATION_ERROR",alert:n,message:s("change-not-valid",{minValue:r})})}const r={key:"timePeriod"in t?"TIME_FRAME":"MOVE_BY",status:"IN_PROGRESS"}
f({type:"UPDATE",alertId:n.id,values:{...t,triggeredTime:void 0},transaction:r}),(async()=>{let o=null
try{const r={...n,...t}
delete r.market,"triggeredTime"in r&&(delete r.triggeredTime,delete r.creationTime),await e.update(r)}catch(l){f({type:"UPDATE",alertId:n.id,values:n,transaction:r}),o=l}finally{var i
const e={key:r.key,status:o?"FAILURE":"SUCCESS",message:null===(i=o)||void 0===i?void 0:i.toString()}
f({type:"TRANSACTION_COMPLETE",alert:n,error:o,transaction:e}),await new Promise((e=>setTimeout(e,3e3))),f({type:"TRANSACTION_EXPIRED",alert:n,transaction:e})}})()}),[e,s]),I=Object(r.useCallback)((t=>{const{id:n}=t;(async()=>{const r={key:"DELETE",status:"IN_PROGRESS"}
try{f({type:"UPDATE",alertId:n,values:{},transaction:r}),await e.delete(n),f({type:"TRANSACTION_EXPIRED",alert:t,transaction:r})}catch(o){}})()}),[e]),O=({ALU:e})=>{const t=e.replace(/^ALU /,"").split("|"),{alertId:n,alertType:r,eventType:o,timestamp:i}=t.reduce(((e,t)=>{const[n,r]=t.split("=")
return e[n]=r,e}),{})
o.includes("TRIGGERED")&&f({type:"UPDATE",alertId:r===Q.Indicator?n:+n,values:{timestamp:+i,triggeredTime:+i,status:o}})}
return Object(r.useEffect)((()=>{const e=b("RAW",[`V2-M-MESSAGE_EVENT_HANDLER|${l}-ACTION`],["ALU"],O)
return()=>S(e)}),[b,S,l]),Object(r.useEffect)((()=>{!h.focusedField&&document.activeElement instanceof HTMLElement&&document.activeElement.blur()}),[h.focusedField]),{...h,dispatch:f,updateAlert:T,deleteAlert:I}},ne=n(34),re=n.n(ne),oe=n(81),ie=n.n(oe)
var le=Object.assign((e=>{const{t:t}=E(),[n,i]=Object(r.useState)(!1),l=Object(r.useRef)(n)
Object(r.useEffect)((()=>{l.current=n}),[n]),Object(r.useEffect)((()=>(document.addEventListener("click",a,!0),()=>{document.removeEventListener("click",a,!0)})),[])
const a=e=>{const t=e.target
t&&!t.closest(".context-menu_container.grid-options")&&l.current&&i(!1)}
return o.a.createElement(ie.a,{attachment:"bottom left",targetAttachment:"bottom left",constraints:[{to:"scrollParent",attachment:"together"}],renderTarget:e=>o.a.createElement("div",{className:re()({"ig-grid-options":!0,"ig-grid-options--active":n}),ref:e},o.a.createElement("button",{className:"ig-grid_header-item ig-grid_header-grid-options-item ig-grid-options-button",onClick:()=>{i(!n)},"aria-label":t("add-remove-columns"),type:"button"})),renderElement:r=>n&&o.a.createElement("div",Object.assign({className:"context-menu_container grid-options","data-testid":"grid-options",ref:r},e),o.a.createElement("div",{className:"context-menu_item-group"},o.a.createElement("div",{className:"context-menu_item-menu-header",key:"add-remove-grid-option-header"},t("add-remove-columns")),e.children))})}),{Option:({children:e,disabled:t=!1,visible:n=!0,...r})=>o.a.createElement("div",Object.assign({className:re()({"context-menu_item":!0,"context-menu_item--disabled":t,"context-menu_item--selected":!t&&n})},r),e)}),ae=n(29),se=n.n(ae),ce=n(26),ue=n.n(ce),de=n(27),he=n.n(de),fe=n(30),pe=n.n(fe),me=n(31),ge=n.n(me)
function ve(){var e=this.constructor.getDerivedStateFromProps(this.props,this.state)
null!=e&&this.setState(e)}function _e(e){this.setState(function(t){var n=this.constructor.getDerivedStateFromProps(e,t)
return null!=n?n:null}.bind(this))}function ye(e,t){try{var n=this.props,r=this.state
this.props=e,this.state=t,this.__reactInternalSnapshotFlag=!0,this.__reactInternalSnapshot=this.getSnapshotBeforeUpdate(n,r)}finally{this.props=n,this.state=r}}function be(e){var t=e.prototype
if(!t||!t.isReactComponent)throw new Error("Can only polyfill class components")
if("function"!=typeof e.getDerivedStateFromProps&&"function"!=typeof t.getSnapshotBeforeUpdate)return e
var n=null,r=null,o=null
if("function"==typeof t.componentWillMount?n="componentWillMount":"function"==typeof t.UNSAFE_componentWillMount&&(n="UNSAFE_componentWillMount"),"function"==typeof t.componentWillReceiveProps?r="componentWillReceiveProps":"function"==typeof t.UNSAFE_componentWillReceiveProps&&(r="UNSAFE_componentWillReceiveProps"),"function"==typeof t.componentWillUpdate?o="componentWillUpdate":"function"==typeof t.UNSAFE_componentWillUpdate&&(o="UNSAFE_componentWillUpdate"),null!==n||null!==r||null!==o){var i=e.displayName||e.name,l="function"==typeof e.getDerivedStateFromProps?"getDerivedStateFromProps()":"getSnapshotBeforeUpdate()"
throw Error("Unsafe legacy lifecycles will not be called for components using new component APIs.\n\n"+i+" uses "+l+" but also contains the following legacy lifecycles:"+(null!==n?"\n  "+n:"")+(null!==r?"\n  "+r:"")+(null!==o?"\n  "+o:"")+"\n\nThe above lifecycles should be removed. Learn more about this warning here:\nhttps://fb.me/react-async-component-lifecycle-hooks")}if("function"==typeof e.getDerivedStateFromProps&&(t.componentWillMount=ve,t.componentWillReceiveProps=_e),"function"==typeof t.getSnapshotBeforeUpdate){if("function"!=typeof t.componentDidUpdate)throw new Error("Cannot polyfill getSnapshotBeforeUpdate() for components that do not define componentDidUpdate() on the prototype")
t.componentWillUpdate=ye
var a=t.componentDidUpdate
t.componentDidUpdate=function(e,t,n){var r=this.__reactInternalSnapshotFlag?this.__reactInternalSnapshot:n
a.call(this,e,t,r)}}return e}ve.__suppressDeprecationWarning=!0,_e.__suppressDeprecationWarning=!0,ye.__suppressDeprecationWarning=!0
var Se=n(94),we=n.n(Se),xe=n(37),Ce=n.n(xe)
function Te(e){var t,n,r=""
if(e)if("object"==typeof e)if(Array.isArray(e))for(t=0;t<e.length;t++)e[t]&&(n=Te(e[t]))&&(r&&(r+=" "),r+=n)
else for(t in e)e[t]&&(n=Te(t))&&(r&&(r+=" "),r+=n)
else"boolean"==typeof e||e.call||(r&&(r+=" "),r+=e)
return r}var Ee=function(){for(var e,t=0,n="";t<arguments.length;)(e=Te(arguments[t++]))&&(n&&(n+=" "),n+=e)
return n}
function Re(e){var t=e.cellCount,n=e.cellSize,r=e.computeMetadataCallback,o=e.computeMetadataCallbackProps,i=e.nextCellsCount,l=e.nextCellSize,a=e.nextScrollToIndex,s=e.scrollToIndex,c=e.updateScrollOffsetForScrollToIndex
t===i&&("number"!=typeof n&&"number"!=typeof l||n===l)||(r(o),s>=0&&s===a&&c())}var Ie=n(73),Oe=n.n(Ie),ke=(n(25),function(){function e(t){var n=t.cellCount,r=t.cellSizeGetter,o=t.estimatedCellSize
ue()(this,e),this._cellSizeAndPositionData={},this._lastMeasuredIndex=-1,this._lastBatchedIndex=-1,this._cellSizeGetter=r,this._cellCount=n,this._estimatedCellSize=o}return he()(e,[{key:"areOffsetsAdjusted",value:function(){return!1}},{key:"configure",value:function(e){var t=e.cellCount,n=e.estimatedCellSize,r=e.cellSizeGetter
this._cellCount=t,this._estimatedCellSize=n,this._cellSizeGetter=r}},{key:"getCellCount",value:function(){return this._cellCount}},{key:"getEstimatedCellSize",value:function(){return this._estimatedCellSize}},{key:"getLastMeasuredIndex",value:function(){return this._lastMeasuredIndex}},{key:"getOffsetAdjustment",value:function(){return 0}},{key:"getSizeAndPositionOfCell",value:function(e){if(e<0||e>=this._cellCount)throw Error("Requested index "+e+" is outside of range 0.."+this._cellCount)
if(e>this._lastMeasuredIndex)for(var t=this.getSizeAndPositionOfLastMeasuredCell(),n=t.offset+t.size,r=this._lastMeasuredIndex+1;r<=e;r++){var o=this._cellSizeGetter({index:r})
if(void 0===o||isNaN(o))throw Error("Invalid size returned for cell "+r+" of value "+o)
null===o?(this._cellSizeAndPositionData[r]={offset:n,size:0},this._lastBatchedIndex=e):(this._cellSizeAndPositionData[r]={offset:n,size:o},n+=o,this._lastMeasuredIndex=e)}return this._cellSizeAndPositionData[e]}},{key:"getSizeAndPositionOfLastMeasuredCell",value:function(){return this._lastMeasuredIndex>=0?this._cellSizeAndPositionData[this._lastMeasuredIndex]:{offset:0,size:0}}},{key:"getTotalSize",value:function(){var e=this.getSizeAndPositionOfLastMeasuredCell()
return e.offset+e.size+(this._cellCount-this._lastMeasuredIndex-1)*this._estimatedCellSize}},{key:"getUpdatedOffsetForIndex",value:function(e){var t=e.align,n=void 0===t?"auto":t,r=e.containerSize,o=e.currentOffset,i=e.targetIndex
if(r<=0)return 0
var l=this.getSizeAndPositionOfCell(i),a=l.offset,s=a-r+l.size,c=void 0
switch(n){case"start":c=a
break
case"end":c=s
break
case"center":c=a-(r-l.size)/2
break
default:c=Math.max(s,Math.min(a,o))}var u=this.getTotalSize()
return Math.max(0,Math.min(u-r,c))}},{key:"getVisibleCellRange",value:function(e){var t=e.containerSize,n=e.offset
if(0===this.getTotalSize())return{}
var r=n+t,o=this._findNearestCell(n),i=this.getSizeAndPositionOfCell(o)
n=i.offset+i.size
for(var l=o;n<r&&l<this._cellCount-1;)l++,n+=this.getSizeAndPositionOfCell(l).size
return{start:o,stop:l}}},{key:"resetCell",value:function(e){this._lastMeasuredIndex=Math.min(this._lastMeasuredIndex,e-1)}},{key:"_binarySearch",value:function(e,t,n){for(;t<=e;){var r=t+Math.floor((e-t)/2),o=this.getSizeAndPositionOfCell(r).offset
if(o===n)return r
o<n?t=r+1:o>n&&(e=r-1)}return t>0?t-1:0}},{key:"_exponentialSearch",value:function(e,t){for(var n=1;e<this._cellCount&&this.getSizeAndPositionOfCell(e).offset<t;)e+=n,n*=2
return this._binarySearch(Math.min(e,this._cellCount-1),Math.floor(e/2),t)}},{key:"_findNearestCell",value:function(e){if(isNaN(e))throw Error("Invalid offset "+e+" specified")
e=Math.max(0,e)
var t=this.getSizeAndPositionOfLastMeasuredCell(),n=Math.max(0,this._lastMeasuredIndex)
return t.offset>=e?this._binarySearch(n,0,e):this._exponentialSearch(n,e)}}]),e}()),Me=function(){return"undefined"!=typeof window&&window.chrome?16777100:15e5},ze=function(){function e(t){var n=t.maxScrollSize,r=void 0===n?Me():n,o=Oe()(t,["maxScrollSize"])
ue()(this,e),this._cellSizeAndPositionManager=new ke(o),this._maxScrollSize=r}return he()(e,[{key:"areOffsetsAdjusted",value:function(){return this._cellSizeAndPositionManager.getTotalSize()>this._maxScrollSize}},{key:"configure",value:function(e){this._cellSizeAndPositionManager.configure(e)}},{key:"getCellCount",value:function(){return this._cellSizeAndPositionManager.getCellCount()}},{key:"getEstimatedCellSize",value:function(){return this._cellSizeAndPositionManager.getEstimatedCellSize()}},{key:"getLastMeasuredIndex",value:function(){return this._cellSizeAndPositionManager.getLastMeasuredIndex()}},{key:"getOffsetAdjustment",value:function(e){var t=e.containerSize,n=e.offset,r=this._cellSizeAndPositionManager.getTotalSize(),o=this.getTotalSize(),i=this._getOffsetPercentage({containerSize:t,offset:n,totalSize:o})
return Math.round(i*(o-r))}},{key:"getSizeAndPositionOfCell",value:function(e){return this._cellSizeAndPositionManager.getSizeAndPositionOfCell(e)}},{key:"getSizeAndPositionOfLastMeasuredCell",value:function(){return this._cellSizeAndPositionManager.getSizeAndPositionOfLastMeasuredCell()}},{key:"getTotalSize",value:function(){return Math.min(this._maxScrollSize,this._cellSizeAndPositionManager.getTotalSize())}},{key:"getUpdatedOffsetForIndex",value:function(e){var t=e.align,n=void 0===t?"auto":t,r=e.containerSize,o=e.currentOffset,i=e.targetIndex
o=this._safeOffsetToOffset({containerSize:r,offset:o})
var l=this._cellSizeAndPositionManager.getUpdatedOffsetForIndex({align:n,containerSize:r,currentOffset:o,targetIndex:i})
return this._offsetToSafeOffset({containerSize:r,offset:l})}},{key:"getVisibleCellRange",value:function(e){var t=e.containerSize,n=e.offset
return n=this._safeOffsetToOffset({containerSize:t,offset:n}),this._cellSizeAndPositionManager.getVisibleCellRange({containerSize:t,offset:n})}},{key:"resetCell",value:function(e){this._cellSizeAndPositionManager.resetCell(e)}},{key:"_getOffsetPercentage",value:function(e){var t=e.containerSize,n=e.offset,r=e.totalSize
return r<=t?0:n/(r-t)}},{key:"_offsetToSafeOffset",value:function(e){var t=e.containerSize,n=e.offset,r=this._cellSizeAndPositionManager.getTotalSize(),o=this.getTotalSize()
if(r===o)return n
var i=this._getOffsetPercentage({containerSize:t,offset:n,totalSize:r})
return Math.round(i*(o-t))}},{key:"_safeOffsetToOffset",value:function(e){var t=e.containerSize,n=e.offset,r=this._cellSizeAndPositionManager.getTotalSize(),o=this.getTotalSize()
if(r===o)return n
var i=this._getOffsetPercentage({containerSize:t,offset:n,totalSize:o})
return Math.round(i*(r-t))}}]),e}(),Ae=n(74),Pe=n.n(Ae)
function Le(){var e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0],t={}
return function(n){var r=n.callback,o=n.indices,i=Pe()(o),l=!e||i.every((function(e){var t=o[e]
return Array.isArray(t)?t.length>0:t>=0})),a=i.length!==Pe()(t).length||i.some((function(e){var n=t[e],r=o[e]
return Array.isArray(r)?n.join(",")!==r.join(","):n!==r}))
t=o,l&&a&&r(o)}}function Ne(e){var t=e.cellSize,n=e.cellSizeAndPositionManager,r=e.previousCellsCount,o=e.previousCellSize,i=e.previousScrollToAlignment,l=e.previousScrollToIndex,a=e.previousSize,s=e.scrollOffset,c=e.scrollToAlignment,u=e.scrollToIndex,d=e.size,h=e.sizeJustIncreasedFromZero,f=e.updateScrollIndexCallback,p=n.getCellCount(),m=u>=0&&u<p
m&&(d!==a||h||!o||"number"==typeof t&&t!==o||c!==i||u!==l)?f(u):!m&&p>0&&(d<a||p<r)&&s>n.getTotalSize()-d&&f(p-1)}var De,je=!("undefined"==typeof window||!window.document||!window.document.createElement)
function Ge(e){if((!De&&0!==De||e)&&je){var t=document.createElement("div")
t.style.position="absolute",t.style.top="-9999px",t.style.width="50px",t.style.height="50px",t.style.overflow="scroll",document.body.appendChild(t),De=t.offsetWidth-t.clientWidth,document.body.removeChild(t)}return De}var Fe=n(145),We=n.n(Fe),He=void 0,Ue=(He="undefined"!=typeof window?window:"undefined"!=typeof self?self:{}).requestAnimationFrame||He.webkitRequestAnimationFrame||He.mozRequestAnimationFrame||He.oRequestAnimationFrame||He.msRequestAnimationFrame||function(e){return He.setTimeout(e,1e3/60)},Be=He.cancelAnimationFrame||He.webkitCancelAnimationFrame||He.mozCancelAnimationFrame||He.oCancelAnimationFrame||He.msCancelAnimationFrame||function(e){He.clearTimeout(e)},Ve=Ue,$e=Be,qe=function(e){return $e(e.id)},Ye=function(e,t){var n=void 0
We.a.resolve().then((function(){n=Date.now()}))
var r={id:Ve((function o(){Date.now()-n>=t?e.call():r.id=Ve(o)}))}
return r},Ke="observed",Xe="requested",Ze=function(e){function t(e){ue()(this,t)
var n=pe()(this,(t.__proto__||se()(t)).call(this,e))
n._onGridRenderedMemoizer=Le(),n._onScrollMemoizer=Le(!1),n._deferredInvalidateColumnIndex=null,n._deferredInvalidateRowIndex=null,n._recomputeScrollLeftFlag=!1,n._recomputeScrollTopFlag=!1,n._horizontalScrollBarSize=0,n._verticalScrollBarSize=0,n._scrollbarPresenceChanged=!1,n._renderedColumnStartIndex=0,n._renderedColumnStopIndex=0,n._renderedRowStartIndex=0,n._renderedRowStopIndex=0,n._styleCache={},n._cellCache={},n._debounceScrollEndedCallback=function(){n._disablePointerEventsTimeoutId=null,n.setState({isScrolling:!1,needToResetStyleCache:!1})},n._invokeOnGridRenderedHelper=function(){var e=n.props.onSectionRendered
n._onGridRenderedMemoizer({callback:e,indices:{columnOverscanStartIndex:n._columnStartIndex,columnOverscanStopIndex:n._columnStopIndex,columnStartIndex:n._renderedColumnStartIndex,columnStopIndex:n._renderedColumnStopIndex,rowOverscanStartIndex:n._rowStartIndex,rowOverscanStopIndex:n._rowStopIndex,rowStartIndex:n._renderedRowStartIndex,rowStopIndex:n._renderedRowStopIndex}})},n._setScrollingContainerRef=function(e){n._scrollingContainer=e},n._onScroll=function(e){e.target===n._scrollingContainer&&n.handleScrollEvent(e.target)}
var r=new ze({cellCount:e.columnCount,cellSizeGetter:function(n){return t._wrapSizeGetter(e.columnWidth)(n)},estimatedCellSize:t._getEstimatedColumnSize(e)}),o=new ze({cellCount:e.rowCount,cellSizeGetter:function(n){return t._wrapSizeGetter(e.rowHeight)(n)},estimatedCellSize:t._getEstimatedRowSize(e)})
return n.state={instanceProps:{columnSizeAndPositionManager:r,rowSizeAndPositionManager:o,prevColumnWidth:e.columnWidth,prevRowHeight:e.rowHeight,prevColumnCount:e.columnCount,prevRowCount:e.rowCount,prevIsScrolling:!0===e.isScrolling,prevScrollToColumn:e.scrollToColumn,prevScrollToRow:e.scrollToRow,scrollbarSize:0,scrollbarSizeMeasured:!1},isScrolling:!1,scrollDirectionHorizontal:1,scrollDirectionVertical:1,scrollLeft:0,scrollTop:0,scrollPositionChangeReason:null,needToResetStyleCache:!1},e.scrollToRow>0&&(n._initialScrollTop=n._getCalculatedScrollTop(e,n.state)),e.scrollToColumn>0&&(n._initialScrollLeft=n._getCalculatedScrollLeft(e,n.state)),n}return ge()(t,e),he()(t,[{key:"getOffsetForCell",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.alignment,n=void 0===t?this.props.scrollToAlignment:t,r=e.columnIndex,o=void 0===r?this.props.scrollToColumn:r,i=e.rowIndex,l=void 0===i?this.props.scrollToRow:i,a=Ce()({},this.props,{scrollToAlignment:n,scrollToColumn:o,scrollToRow:l})
return{scrollLeft:this._getCalculatedScrollLeft(a),scrollTop:this._getCalculatedScrollTop(a)}}},{key:"getTotalRowsHeight",value:function(){return this.state.instanceProps.rowSizeAndPositionManager.getTotalSize()}},{key:"getTotalColumnsWidth",value:function(){return this.state.instanceProps.columnSizeAndPositionManager.getTotalSize()}},{key:"handleScrollEvent",value:function(e){var t=e.scrollLeft,n=void 0===t?0:t,r=e.scrollTop,o=void 0===r?0:r
if(!(o<0)){this._debounceScrollEnded()
var i=this.props,l=i.autoHeight,a=i.autoWidth,s=i.height,c=i.width,u=this.state.instanceProps,d=u.scrollbarSize,h=u.rowSizeAndPositionManager.getTotalSize(),f=u.columnSizeAndPositionManager.getTotalSize(),p=Math.min(Math.max(0,f-c+d),n),m=Math.min(Math.max(0,h-s+d),o)
if(this.state.scrollLeft!==p||this.state.scrollTop!==m){var g={isScrolling:!0,scrollDirectionHorizontal:p!==this.state.scrollLeft?p>this.state.scrollLeft?1:-1:this.state.scrollDirectionHorizontal,scrollDirectionVertical:m!==this.state.scrollTop?m>this.state.scrollTop?1:-1:this.state.scrollDirectionVertical,scrollPositionChangeReason:Ke}
l||(g.scrollTop=m),a||(g.scrollLeft=p),g.needToResetStyleCache=!1,this.setState(g)}this._invokeOnScrollMemoizer({scrollLeft:p,scrollTop:m,totalColumnsWidth:f,totalRowsHeight:h})}}},{key:"invalidateCellSizeAfterRender",value:function(e){var t=e.columnIndex,n=e.rowIndex
this._deferredInvalidateColumnIndex="number"==typeof this._deferredInvalidateColumnIndex?Math.min(this._deferredInvalidateColumnIndex,t):t,this._deferredInvalidateRowIndex="number"==typeof this._deferredInvalidateRowIndex?Math.min(this._deferredInvalidateRowIndex,n):n}},{key:"measureAllCells",value:function(){var e=this.props,t=e.columnCount,n=e.rowCount,r=this.state.instanceProps
r.columnSizeAndPositionManager.getSizeAndPositionOfCell(t-1),r.rowSizeAndPositionManager.getSizeAndPositionOfCell(n-1)}},{key:"recomputeGridSize",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.columnIndex,n=void 0===t?0:t,r=e.rowIndex,o=void 0===r?0:r,i=this.props,l=i.scrollToColumn,a=i.scrollToRow,s=this.state.instanceProps
s.columnSizeAndPositionManager.resetCell(n),s.rowSizeAndPositionManager.resetCell(o),this._recomputeScrollLeftFlag=l>=0&&(1===this.state.scrollDirectionHorizontal?n<=l:n>=l),this._recomputeScrollTopFlag=a>=0&&(1===this.state.scrollDirectionVertical?o<=a:o>=a),this._styleCache={},this._cellCache={},this.forceUpdate()}},{key:"scrollToCell",value:function(e){var t=e.columnIndex,n=e.rowIndex,r=this.props.columnCount,o=this.props
r>1&&void 0!==t&&this._updateScrollLeftForScrollToColumn(Ce()({},o,{scrollToColumn:t})),void 0!==n&&this._updateScrollTopForScrollToRow(Ce()({},o,{scrollToRow:n}))}},{key:"componentDidMount",value:function(){var e=this.props,n=e.getScrollbarSize,r=e.height,o=e.scrollLeft,i=e.scrollToColumn,l=e.scrollTop,a=e.scrollToRow,s=e.width,c=this.state.instanceProps
if(this._initialScrollTop=0,this._initialScrollLeft=0,this._handleInvalidatedGridSize(),c.scrollbarSizeMeasured||this.setState((function(e){var t=Ce()({},e,{needToResetStyleCache:!1})
return t.instanceProps.scrollbarSize=n(),t.instanceProps.scrollbarSizeMeasured=!0,t})),"number"==typeof o&&o>=0||"number"==typeof l&&l>=0){var u=t._getScrollToPositionStateUpdate({prevState:this.state,scrollLeft:o,scrollTop:l})
u&&(u.needToResetStyleCache=!1,this.setState(u))}this._scrollingContainer&&(this._scrollingContainer.scrollLeft!==this.state.scrollLeft&&(this._scrollingContainer.scrollLeft=this.state.scrollLeft),this._scrollingContainer.scrollTop!==this.state.scrollTop&&(this._scrollingContainer.scrollTop=this.state.scrollTop))
var d=r>0&&s>0
i>=0&&d&&this._updateScrollLeftForScrollToColumn(),a>=0&&d&&this._updateScrollTopForScrollToRow(),this._invokeOnGridRenderedHelper(),this._invokeOnScrollMemoizer({scrollLeft:o||0,scrollTop:l||0,totalColumnsWidth:c.columnSizeAndPositionManager.getTotalSize(),totalRowsHeight:c.rowSizeAndPositionManager.getTotalSize()}),this._maybeCallOnScrollbarPresenceChange()}},{key:"componentDidUpdate",value:function(e,t){var n=this,r=this.props,o=r.autoHeight,i=r.autoWidth,l=r.columnCount,a=r.height,s=r.rowCount,c=r.scrollToAlignment,u=r.scrollToColumn,d=r.scrollToRow,h=r.width,f=this.state,p=f.scrollLeft,m=f.scrollPositionChangeReason,g=f.scrollTop,v=f.instanceProps
this._handleInvalidatedGridSize()
var _=l>0&&0===e.columnCount||s>0&&0===e.rowCount
m===Xe&&(!i&&p>=0&&(p!==this._scrollingContainer.scrollLeft||_)&&(this._scrollingContainer.scrollLeft=p),!o&&g>=0&&(g!==this._scrollingContainer.scrollTop||_)&&(this._scrollingContainer.scrollTop=g))
var y=(0===e.width||0===e.height)&&a>0&&h>0
if(this._recomputeScrollLeftFlag?(this._recomputeScrollLeftFlag=!1,this._updateScrollLeftForScrollToColumn(this.props)):Ne({cellSizeAndPositionManager:v.columnSizeAndPositionManager,previousCellsCount:e.columnCount,previousCellSize:e.columnWidth,previousScrollToAlignment:e.scrollToAlignment,previousScrollToIndex:e.scrollToColumn,previousSize:e.width,scrollOffset:p,scrollToAlignment:c,scrollToIndex:u,size:h,sizeJustIncreasedFromZero:y,updateScrollIndexCallback:function(){return n._updateScrollLeftForScrollToColumn(n.props)}}),this._recomputeScrollTopFlag?(this._recomputeScrollTopFlag=!1,this._updateScrollTopForScrollToRow(this.props)):Ne({cellSizeAndPositionManager:v.rowSizeAndPositionManager,previousCellsCount:e.rowCount,previousCellSize:e.rowHeight,previousScrollToAlignment:e.scrollToAlignment,previousScrollToIndex:e.scrollToRow,previousSize:e.height,scrollOffset:g,scrollToAlignment:c,scrollToIndex:d,size:a,sizeJustIncreasedFromZero:y,updateScrollIndexCallback:function(){return n._updateScrollTopForScrollToRow(n.props)}}),this._invokeOnGridRenderedHelper(),p!==t.scrollLeft||g!==t.scrollTop){var b=v.rowSizeAndPositionManager.getTotalSize(),S=v.columnSizeAndPositionManager.getTotalSize()
this._invokeOnScrollMemoizer({scrollLeft:p,scrollTop:g,totalColumnsWidth:S,totalRowsHeight:b})}this._maybeCallOnScrollbarPresenceChange()}},{key:"componentWillUnmount",value:function(){this._disablePointerEventsTimeoutId&&qe(this._disablePointerEventsTimeoutId)}},{key:"render",value:function(){var e=this.props,t=e.autoContainerWidth,n=e.autoHeight,o=e.autoWidth,i=e.className,l=e.containerProps,a=e.containerRole,s=e.containerStyle,c=e.height,u=e.id,d=e.noContentRenderer,h=e.role,f=e.style,p=e.tabIndex,m=e.width,g=this.state,v=g.instanceProps,_=g.needToResetStyleCache,y=this._isScrolling(),b={boxSizing:"border-box",direction:"ltr",height:n?"auto":c,position:"relative",width:o?"auto":m,WebkitOverflowScrolling:"touch",willChange:"transform"}
_&&(this._styleCache={}),this.state.isScrolling||this._resetStyleCache(),this._calculateChildrenToRender(this.props,this.state)
var S=v.columnSizeAndPositionManager.getTotalSize(),w=v.rowSizeAndPositionManager.getTotalSize(),x=w>c?v.scrollbarSize:0,C=S>m?v.scrollbarSize:0
C===this._horizontalScrollBarSize&&x===this._verticalScrollBarSize||(this._horizontalScrollBarSize=C,this._verticalScrollBarSize=x,this._scrollbarPresenceChanged=!0),b.overflowX=S+x<=m?"hidden":"auto",b.overflowY=w+C<=c?"hidden":"auto"
var T=this._childrenToDisplay,E=0===T.length&&c>0&&m>0
return r.createElement("div",Ce()({ref:this._setScrollingContainerRef},l,{"aria-label":this.props["aria-label"],"aria-readonly":this.props["aria-readonly"],className:Ee("ReactVirtualized__Grid",i),id:u,onScroll:this._onScroll,role:h,style:Ce()({},b,f),tabIndex:p}),T.length>0&&r.createElement("div",{className:"ReactVirtualized__Grid__innerScrollContainer",role:a,style:Ce()({width:t?"auto":S,height:w,maxWidth:S,maxHeight:w,overflow:"hidden",pointerEvents:y?"none":"",position:"relative"},s)},T),E&&d())}},{key:"_calculateChildrenToRender",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.props,t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.state,n=e.cellRenderer,r=e.cellRangeRenderer,o=e.columnCount,i=e.deferredMeasurementCache,l=e.height,a=e.overscanColumnCount,s=e.overscanIndicesGetter,c=e.overscanRowCount,u=e.rowCount,d=e.width,h=e.isScrollingOptOut,f=t.scrollDirectionHorizontal,p=t.scrollDirectionVertical,m=t.instanceProps,g=this._initialScrollTop>0?this._initialScrollTop:t.scrollTop,v=this._initialScrollLeft>0?this._initialScrollLeft:t.scrollLeft,_=this._isScrolling(e,t)
if(this._childrenToDisplay=[],l>0&&d>0){var y=m.columnSizeAndPositionManager.getVisibleCellRange({containerSize:d,offset:v}),b=m.rowSizeAndPositionManager.getVisibleCellRange({containerSize:l,offset:g}),S=m.columnSizeAndPositionManager.getOffsetAdjustment({containerSize:d,offset:v}),w=m.rowSizeAndPositionManager.getOffsetAdjustment({containerSize:l,offset:g})
this._renderedColumnStartIndex=y.start,this._renderedColumnStopIndex=y.stop,this._renderedRowStartIndex=b.start,this._renderedRowStopIndex=b.stop
var x=s({direction:"horizontal",cellCount:o,overscanCellsCount:a,scrollDirection:f,startIndex:"number"==typeof y.start?y.start:0,stopIndex:"number"==typeof y.stop?y.stop:-1}),C=s({direction:"vertical",cellCount:u,overscanCellsCount:c,scrollDirection:p,startIndex:"number"==typeof b.start?b.start:0,stopIndex:"number"==typeof b.stop?b.stop:-1}),T=x.overscanStartIndex,E=x.overscanStopIndex,R=C.overscanStartIndex,I=C.overscanStopIndex
if(i){if(!i.hasFixedHeight())for(var O=R;O<=I;O++)if(!i.has(O,0)){T=0,E=o-1
break}if(!i.hasFixedWidth())for(var k=T;k<=E;k++)if(!i.has(0,k)){R=0,I=u-1
break}}this._childrenToDisplay=r({cellCache:this._cellCache,cellRenderer:n,columnSizeAndPositionManager:m.columnSizeAndPositionManager,columnStartIndex:T,columnStopIndex:E,deferredMeasurementCache:i,horizontalOffsetAdjustment:S,isScrolling:_,isScrollingOptOut:h,parent:this,rowSizeAndPositionManager:m.rowSizeAndPositionManager,rowStartIndex:R,rowStopIndex:I,scrollLeft:v,scrollTop:g,styleCache:this._styleCache,verticalOffsetAdjustment:w,visibleColumnIndices:y,visibleRowIndices:b}),this._columnStartIndex=T,this._columnStopIndex=E,this._rowStartIndex=R,this._rowStopIndex=I}}},{key:"_debounceScrollEnded",value:function(){var e=this.props.scrollingResetTimeInterval
this._disablePointerEventsTimeoutId&&qe(this._disablePointerEventsTimeoutId),this._disablePointerEventsTimeoutId=Ye(this._debounceScrollEndedCallback,e)}},{key:"_handleInvalidatedGridSize",value:function(){if("number"==typeof this._deferredInvalidateColumnIndex&&"number"==typeof this._deferredInvalidateRowIndex){var e=this._deferredInvalidateColumnIndex,t=this._deferredInvalidateRowIndex
this._deferredInvalidateColumnIndex=null,this._deferredInvalidateRowIndex=null,this.recomputeGridSize({columnIndex:e,rowIndex:t})}}},{key:"_invokeOnScrollMemoizer",value:function(e){var t=this,n=e.scrollLeft,r=e.scrollTop,o=e.totalColumnsWidth,i=e.totalRowsHeight
this._onScrollMemoizer({callback:function(e){var n=e.scrollLeft,r=e.scrollTop,l=t.props,a=l.height;(0,l.onScroll)({clientHeight:a,clientWidth:l.width,scrollHeight:i,scrollLeft:n,scrollTop:r,scrollWidth:o})},indices:{scrollLeft:n,scrollTop:r}})}},{key:"_isScrolling",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.props,t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.state
return Object.hasOwnProperty.call(e,"isScrolling")?Boolean(e.isScrolling):Boolean(t.isScrolling)}},{key:"_maybeCallOnScrollbarPresenceChange",value:function(){if(this._scrollbarPresenceChanged){var e=this.props.onScrollbarPresenceChange
this._scrollbarPresenceChanged=!1,e({horizontal:this._horizontalScrollBarSize>0,size:this.state.instanceProps.scrollbarSize,vertical:this._verticalScrollBarSize>0})}}},{key:"scrollToPosition",value:function(e){var n=e.scrollLeft,r=e.scrollTop,o=t._getScrollToPositionStateUpdate({prevState:this.state,scrollLeft:n,scrollTop:r})
o&&(o.needToResetStyleCache=!1,this.setState(o))}},{key:"_getCalculatedScrollLeft",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.props,n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.state
return t._getCalculatedScrollLeft(e,n)}},{key:"_updateScrollLeftForScrollToColumn",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.props,n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.state,r=t._getScrollLeftForScrollToColumnStateUpdate(e,n)
r&&(r.needToResetStyleCache=!1,this.setState(r))}},{key:"_getCalculatedScrollTop",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.props,n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.state
return t._getCalculatedScrollTop(e,n)}},{key:"_resetStyleCache",value:function(){var e=this._styleCache,t=this._cellCache,n=this.props.isScrollingOptOut
this._cellCache={},this._styleCache={}
for(var r=this._rowStartIndex;r<=this._rowStopIndex;r++)for(var o=this._columnStartIndex;o<=this._columnStopIndex;o++){var i=r+"-"+o
this._styleCache[i]=e[i],n&&(this._cellCache[i]=t[i])}}},{key:"_updateScrollTopForScrollToRow",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.props,n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.state,r=t._getScrollTopForScrollToRowStateUpdate(e,n)
r&&(r.needToResetStyleCache=!1,this.setState(r))}}],[{key:"getDerivedStateFromProps",value:function(e,n){var r={}
0===e.columnCount&&0!==n.scrollLeft||0===e.rowCount&&0!==n.scrollTop?(r.scrollLeft=0,r.scrollTop=0):(e.scrollLeft!==n.scrollLeft&&e.scrollToColumn<0||e.scrollTop!==n.scrollTop&&e.scrollToRow<0)&&we()(r,t._getScrollToPositionStateUpdate({prevState:n,scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}))
var o=n.instanceProps
r.needToResetStyleCache=!1,e.columnWidth===o.prevColumnWidth&&e.rowHeight===o.prevRowHeight||(r.needToResetStyleCache=!0),o.columnSizeAndPositionManager.configure({cellCount:e.columnCount,estimatedCellSize:t._getEstimatedColumnSize(e),cellSizeGetter:t._wrapSizeGetter(e.columnWidth)}),o.rowSizeAndPositionManager.configure({cellCount:e.rowCount,estimatedCellSize:t._getEstimatedRowSize(e),cellSizeGetter:t._wrapSizeGetter(e.rowHeight)}),0!==o.prevColumnCount&&0!==o.prevRowCount||(o.prevColumnCount=0,o.prevRowCount=0),e.autoHeight&&!1===e.isScrolling&&!0===o.prevIsScrolling&&we()(r,{isScrolling:!1})
var i=void 0,l=void 0
return Re({cellCount:o.prevColumnCount,cellSize:"number"==typeof o.prevColumnWidth?o.prevColumnWidth:null,computeMetadataCallback:function(){return o.columnSizeAndPositionManager.resetCell(0)},computeMetadataCallbackProps:e,nextCellsCount:e.columnCount,nextCellSize:"number"==typeof e.columnWidth?e.columnWidth:null,nextScrollToIndex:e.scrollToColumn,scrollToIndex:o.prevScrollToColumn,updateScrollOffsetForScrollToIndex:function(){i=t._getScrollLeftForScrollToColumnStateUpdate(e,n)}}),Re({cellCount:o.prevRowCount,cellSize:"number"==typeof o.prevRowHeight?o.prevRowHeight:null,computeMetadataCallback:function(){return o.rowSizeAndPositionManager.resetCell(0)},computeMetadataCallbackProps:e,nextCellsCount:e.rowCount,nextCellSize:"number"==typeof e.rowHeight?e.rowHeight:null,nextScrollToIndex:e.scrollToRow,scrollToIndex:o.prevScrollToRow,updateScrollOffsetForScrollToIndex:function(){l=t._getScrollTopForScrollToRowStateUpdate(e,n)}}),o.prevColumnCount=e.columnCount,o.prevColumnWidth=e.columnWidth,o.prevIsScrolling=!0===e.isScrolling,o.prevRowCount=e.rowCount,o.prevRowHeight=e.rowHeight,o.prevScrollToColumn=e.scrollToColumn,o.prevScrollToRow=e.scrollToRow,o.scrollbarSize=e.getScrollbarSize(),void 0===o.scrollbarSize?(o.scrollbarSizeMeasured=!1,o.scrollbarSize=0):o.scrollbarSizeMeasured=!0,r.instanceProps=o,Ce()({},r,i,l)}},{key:"_getEstimatedColumnSize",value:function(e){return"number"==typeof e.columnWidth?e.columnWidth:e.estimatedColumnSize}},{key:"_getEstimatedRowSize",value:function(e){return"number"==typeof e.rowHeight?e.rowHeight:e.estimatedRowSize}},{key:"_getScrollToPositionStateUpdate",value:function(e){var t=e.prevState,n=e.scrollLeft,r=e.scrollTop,o={scrollPositionChangeReason:Xe}
return"number"==typeof n&&n>=0&&(o.scrollDirectionHorizontal=n>t.scrollLeft?1:-1,o.scrollLeft=n),"number"==typeof r&&r>=0&&(o.scrollDirectionVertical=r>t.scrollTop?1:-1,o.scrollTop=r),"number"==typeof n&&n>=0&&n!==t.scrollLeft||"number"==typeof r&&r>=0&&r!==t.scrollTop?o:null}},{key:"_wrapSizeGetter",value:function(e){return"function"==typeof e?e:function(){return e}}},{key:"_getCalculatedScrollLeft",value:function(e,t){var n=e.columnCount,r=e.height,o=e.scrollToAlignment,i=e.scrollToColumn,l=e.width,a=t.scrollLeft,s=t.instanceProps
if(n>0){var c=n-1,u=i<0?c:Math.min(c,i),d=s.rowSizeAndPositionManager.getTotalSize(),h=s.scrollbarSizeMeasured&&d>r?s.scrollbarSize:0
return s.columnSizeAndPositionManager.getUpdatedOffsetForIndex({align:o,containerSize:l-h,currentOffset:a,targetIndex:u})}return 0}},{key:"_getScrollLeftForScrollToColumnStateUpdate",value:function(e,n){var r=n.scrollLeft,o=t._getCalculatedScrollLeft(e,n)
return"number"==typeof o&&o>=0&&r!==o?t._getScrollToPositionStateUpdate({prevState:n,scrollLeft:o,scrollTop:-1}):null}},{key:"_getCalculatedScrollTop",value:function(e,t){var n=e.height,r=e.rowCount,o=e.scrollToAlignment,i=e.scrollToRow,l=e.width,a=t.scrollTop,s=t.instanceProps
if(r>0){var c=r-1,u=i<0?c:Math.min(c,i),d=s.columnSizeAndPositionManager.getTotalSize(),h=s.scrollbarSizeMeasured&&d>l?s.scrollbarSize:0
return s.rowSizeAndPositionManager.getUpdatedOffsetForIndex({align:o,containerSize:n-h,currentOffset:a,targetIndex:u})}return 0}},{key:"_getScrollTopForScrollToRowStateUpdate",value:function(e,n){var r=n.scrollTop,o=t._getCalculatedScrollTop(e,n)
return"number"==typeof o&&o>=0&&r!==o?t._getScrollToPositionStateUpdate({prevState:n,scrollLeft:-1,scrollTop:o}):null}}]),t}(r.PureComponent)
Ze.defaultProps={"aria-label":"grid","aria-readonly":!0,autoContainerWidth:!1,autoHeight:!1,autoWidth:!1,cellRangeRenderer:function(e){for(var t=e.cellCache,n=e.cellRenderer,r=e.columnSizeAndPositionManager,o=e.columnStartIndex,i=e.columnStopIndex,l=e.deferredMeasurementCache,a=e.horizontalOffsetAdjustment,s=e.isScrolling,c=e.isScrollingOptOut,u=e.parent,d=e.rowSizeAndPositionManager,h=e.rowStartIndex,f=e.rowStopIndex,p=e.styleCache,m=e.verticalOffsetAdjustment,g=e.visibleColumnIndices,v=e.visibleRowIndices,_=[],y=r.areOffsetsAdjusted()||d.areOffsetsAdjusted(),b=!s&&!y,S=h;S<=f;S++)for(var w=d.getSizeAndPositionOfCell(S),x=o;x<=i;x++){var C=r.getSizeAndPositionOfCell(x),T=x>=g.start&&x<=g.stop&&S>=v.start&&S<=v.stop,E=S+"-"+x,R=void 0
b&&p[E]?R=p[E]:l&&!l.has(S,x)?R={height:"auto",left:0,position:"absolute",top:0,width:"auto"}:(R={height:w.size,left:C.offset+a,position:"absolute",top:w.offset+m,width:C.size},p[E]=R)
var I={columnIndex:x,isScrolling:s,isVisible:T,key:E,parent:u,rowIndex:S,style:R},O=void 0
!c&&!s||a||m?O=n(I):(t[E]||(t[E]=n(I)),O=t[E]),null!=O&&!1!==O&&_.push(O)}return _},containerRole:"rowgroup",containerStyle:{},estimatedColumnSize:100,estimatedRowSize:30,getScrollbarSize:Ge,noContentRenderer:function(){return null},onScroll:function(){},onScrollbarPresenceChange:function(){},onSectionRendered:function(){},overscanColumnCount:0,overscanIndicesGetter:function(e){var t=e.cellCount,n=e.overscanCellsCount,r=e.scrollDirection,o=e.startIndex,i=e.stopIndex
return 1===r?{overscanStartIndex:Math.max(0,o),overscanStopIndex:Math.min(t-1,i+n)}:{overscanStartIndex:Math.max(0,o-n),overscanStopIndex:Math.min(t-1,i)}},overscanRowCount:10,role:"grid",scrollingResetTimeInterval:150,scrollToAlignment:"auto",scrollToColumn:-1,scrollToRow:-1,style:{},tabIndex:0,isScrollingOptOut:!1},Ze.propTypes=null,be(Ze)
var Je=Ze
function Qe(e){var t=e.cellCount,n=e.overscanCellsCount,r=e.scrollDirection,o=e.startIndex,i=e.stopIndex
return n=Math.max(1,n),1===r?{overscanStartIndex:Math.max(0,o-1),overscanStopIndex:Math.min(t-1,i+n)}:{overscanStartIndex:Math.max(0,o-n),overscanStopIndex:Math.min(t-1,i+1)}}var et=function(e){function t(){var e,n,r,o
ue()(this,t)
for(var i=arguments.length,l=Array(i),a=0;a<i;a++)l[a]=arguments[a]
return n=r=pe()(this,(e=t.__proto__||se()(t)).call.apply(e,[this].concat(l))),r.state={scrollToColumn:0,scrollToRow:0},r._columnStartIndex=0,r._columnStopIndex=0,r._rowStartIndex=0,r._rowStopIndex=0,r._onKeyDown=function(e){var t=r.props,n=t.columnCount,o=t.disabled,i=t.mode,l=t.rowCount
if(!o){var a=r._getScrollState(),s=a.scrollToColumn,c=a.scrollToRow,u=r._getScrollState(),d=u.scrollToColumn,h=u.scrollToRow
switch(e.key){case"ArrowDown":h="cells"===i?Math.min(h+1,l-1):Math.min(r._rowStopIndex+1,l-1)
break
case"ArrowLeft":d="cells"===i?Math.max(d-1,0):Math.max(r._columnStartIndex-1,0)
break
case"ArrowRight":d="cells"===i?Math.min(d+1,n-1):Math.min(r._columnStopIndex+1,n-1)
break
case"ArrowUp":h="cells"===i?Math.max(h-1,0):Math.max(r._rowStartIndex-1,0)}d===s&&h===c||(e.preventDefault(),r._updateScrollState({scrollToColumn:d,scrollToRow:h}))}},r._onSectionRendered=function(e){var t=e.columnStartIndex,n=e.columnStopIndex,o=e.rowStartIndex,i=e.rowStopIndex
r._columnStartIndex=t,r._columnStopIndex=n,r._rowStartIndex=o,r._rowStopIndex=i},o=n,pe()(r,o)}return ge()(t,e),he()(t,[{key:"setScrollIndexes",value:function(e){var t=e.scrollToColumn,n=e.scrollToRow
this.setState({scrollToRow:n,scrollToColumn:t})}},{key:"render",value:function(){var e=this.props,t=e.className,n=e.children,o=this._getScrollState(),i=o.scrollToColumn,l=o.scrollToRow
return r.createElement("div",{className:t,onKeyDown:this._onKeyDown},n({onSectionRendered:this._onSectionRendered,scrollToColumn:i,scrollToRow:l}))}},{key:"_getScrollState",value:function(){return this.props.isControlled?this.props:this.state}},{key:"_updateScrollState",value:function(e){var t=e.scrollToColumn,n=e.scrollToRow,r=this.props,o=r.isControlled,i=r.onScrollToChange
"function"==typeof i&&i({scrollToColumn:t,scrollToRow:n}),o||this.setState({scrollToColumn:t,scrollToRow:n})}}],[{key:"getDerivedStateFromProps",value:function(e,t){return e.isControlled?null:e.scrollToColumn!==t.scrollToColumn||e.scrollToRow!==t.scrollToRow?{scrollToColumn:e.scrollToColumn,scrollToRow:e.scrollToRow}:null}}]),t}(r.PureComponent)
et.defaultProps={disabled:!1,isControlled:!1,mode:"edges",scrollToColumn:0,scrollToRow:0},et.propTypes=null,be(et)
var tt=n(102),nt=function(e){function t(){var e,n,r,o
ue()(this,t)
for(var i=arguments.length,l=Array(i),a=0;a<i;a++)l[a]=arguments[a]
return n=r=pe()(this,(e=t.__proto__||se()(t)).call.apply(e,[this].concat(l))),r.state={height:r.props.defaultHeight||0,width:r.props.defaultWidth||0},r._onResize=function(){var e=r.props,t=e.disableHeight,n=e.disableWidth,o=e.onResize
if(r._parentNode){var i=r._parentNode.offsetHeight||0,l=r._parentNode.offsetWidth||0,a=(r._window||window).getComputedStyle(r._parentNode)||{},s=parseInt(a.paddingLeft,10)||0,c=parseInt(a.paddingRight,10)||0,u=parseInt(a.paddingTop,10)||0,d=parseInt(a.paddingBottom,10)||0,h=i-u-d,f=l-s-c;(!t&&r.state.height!==h||!n&&r.state.width!==f)&&(r.setState({height:i-u-d,width:l-s-c}),o({height:i,width:l}))}},r._setRef=function(e){r._autoSizer=e},o=n,pe()(r,o)}return ge()(t,e),he()(t,[{key:"componentDidMount",value:function(){var e=this.props.nonce
this._autoSizer&&this._autoSizer.parentNode&&this._autoSizer.parentNode.ownerDocument&&this._autoSizer.parentNode.ownerDocument.defaultView&&this._autoSizer.parentNode instanceof this._autoSizer.parentNode.ownerDocument.defaultView.HTMLElement&&(this._parentNode=this._autoSizer.parentNode,this._window=this._autoSizer.parentNode.ownerDocument.defaultView,this._detectElementResize=Object(tt.a)(e,this._window),this._detectElementResize.addResizeListener(this._parentNode,this._onResize),this._onResize())}},{key:"componentWillUnmount",value:function(){this._detectElementResize&&this._parentNode&&this._detectElementResize.removeResizeListener(this._parentNode,this._onResize)}},{key:"render",value:function(){var e=this.props,t=e.children,n=e.className,o=e.disableHeight,i=e.disableWidth,l=e.style,a=this.state,s=a.height,c=a.width,u={overflow:"visible"},d={}
return o||(u.height=0,d.height=s),i||(u.width=0,d.width=c),r.createElement("div",{className:n,ref:this._setRef,style:Ce()({},u,l)},t(d))}}]),t}(r.PureComponent)
nt.defaultProps={onResize:function(){},disableHeight:!1,disableWidth:!1,style:{}},nt.propTypes=null
var rt=nt,ot=n(1),it=n.n(ot),lt=function(e){function t(){var e,n,r,o
ue()(this,t)
for(var i=arguments.length,l=Array(i),a=0;a<i;a++)l[a]=arguments[a]
return n=r=pe()(this,(e=t.__proto__||se()(t)).call.apply(e,[this].concat(l))),r._measure=function(){var e=r.props,t=e.cache,n=e.columnIndex,o=void 0===n?0:n,i=e.parent,l=e.rowIndex,a=void 0===l?r.props.index||0:l,s=r._getCellMeasurements(),c=s.height,u=s.width
c===t.getHeight(a,o)&&u===t.getWidth(a,o)||(t.set(a,o,u,c),i&&"function"==typeof i.recomputeGridSize&&i.recomputeGridSize({columnIndex:o,rowIndex:a}))},o=n,pe()(r,o)}return ge()(t,e),he()(t,[{key:"componentDidMount",value:function(){this._maybeMeasureCell()}},{key:"componentDidUpdate",value:function(){this._maybeMeasureCell()}},{key:"render",value:function(){var e=this.props.children
return"function"==typeof e?e({measure:this._measure}):e}},{key:"_getCellMeasurements",value:function(){var e=this.props.cache,t=Object(ot.findDOMNode)(this)
if(t&&t.ownerDocument&&t.ownerDocument.defaultView&&t instanceof t.ownerDocument.defaultView.HTMLElement){var n=t.style.width,r=t.style.height
e.hasFixedWidth()||(t.style.width="auto"),e.hasFixedHeight()||(t.style.height="auto")
var o=Math.ceil(t.offsetHeight),i=Math.ceil(t.offsetWidth)
return n&&(t.style.width=n),r&&(t.style.height=r),{height:o,width:i}}return{height:0,width:0}}},{key:"_maybeMeasureCell",value:function(){var e=this.props,t=e.cache,n=e.columnIndex,r=void 0===n?0:n,o=e.parent,i=e.rowIndex,l=void 0===i?this.props.index||0:i
if(!t.has(l,r)){var a=this._getCellMeasurements(),s=a.height,c=a.width
t.set(l,r,c,s),o&&"function"==typeof o.invalidateCellSizeAfterRender&&o.invalidateCellSizeAfterRender({columnIndex:r,rowIndex:l})}}}]),t}(r.PureComponent)
lt.__internalCellMeasurerFlag=!1,lt.propTypes=null;(function(){function e(){var t=this,n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{}
ue()(this,e),this._cellHeightCache={},this._cellWidthCache={},this._columnWidthCache={},this._rowHeightCache={},this._columnCount=0,this._rowCount=0,this.columnWidth=function(e){var n=e.index,r=t._keyMapper(0,n)
return t._columnWidthCache.hasOwnProperty(r)?t._columnWidthCache[r]:t._defaultWidth},this.rowHeight=function(e){var n=e.index,r=t._keyMapper(n,0)
return t._rowHeightCache.hasOwnProperty(r)?t._rowHeightCache[r]:t._defaultHeight}
var r=n.defaultHeight,o=n.defaultWidth,i=n.fixedHeight,l=n.fixedWidth,a=n.keyMapper,s=n.minHeight,c=n.minWidth
this._hasFixedHeight=!0===i,this._hasFixedWidth=!0===l,this._minHeight=s||0,this._minWidth=c||0,this._keyMapper=a||at,this._defaultHeight=Math.max(this._minHeight,"number"==typeof r?r:30),this._defaultWidth=Math.max(this._minWidth,"number"==typeof o?o:100)}he()(e,[{key:"clear",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,n=this._keyMapper(e,t)
delete this._cellHeightCache[n],delete this._cellWidthCache[n],this._updateCachedColumnAndRowSizes(e,t)}},{key:"clearAll",value:function(){this._cellHeightCache={},this._cellWidthCache={},this._columnWidthCache={},this._rowHeightCache={},this._rowCount=0,this._columnCount=0}},{key:"hasFixedHeight",value:function(){return this._hasFixedHeight}},{key:"hasFixedWidth",value:function(){return this._hasFixedWidth}},{key:"getHeight",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0
if(this._hasFixedHeight)return this._defaultHeight
var n=this._keyMapper(e,t)
return this._cellHeightCache.hasOwnProperty(n)?Math.max(this._minHeight,this._cellHeightCache[n]):this._defaultHeight}},{key:"getWidth",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0
if(this._hasFixedWidth)return this._defaultWidth
var n=this._keyMapper(e,t)
return this._cellWidthCache.hasOwnProperty(n)?Math.max(this._minWidth,this._cellWidthCache[n]):this._defaultWidth}},{key:"has",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,n=this._keyMapper(e,t)
return this._cellHeightCache.hasOwnProperty(n)}},{key:"set",value:function(e,t,n,r){var o=this._keyMapper(e,t)
t>=this._columnCount&&(this._columnCount=t+1),e>=this._rowCount&&(this._rowCount=e+1),this._cellHeightCache[o]=r,this._cellWidthCache[o]=n,this._updateCachedColumnAndRowSizes(e,t)}},{key:"_updateCachedColumnAndRowSizes",value:function(e,t){if(!this._hasFixedWidth){for(var n=0,r=0;r<this._rowCount;r++)n=Math.max(n,this.getWidth(r,t))
var o=this._keyMapper(0,t)
this._columnWidthCache[o]=n}if(!this._hasFixedHeight){for(var i=0,l=0;l<this._columnCount;l++)i=Math.max(i,this.getHeight(e,l))
var a=this._keyMapper(e,0)
this._rowHeightCache[a]=i}}},{key:"defaultHeight",get:function(){return this._defaultHeight}},{key:"defaultWidth",get:function(){return this._defaultWidth}}])})()
function at(e,t){return e+"-"+t}var st="observed",ct="requested",ut=function(e){function t(){var e
ue()(this,t)
for(var n=arguments.length,r=Array(n),o=0;o<n;o++)r[o]=arguments[o]
var i=pe()(this,(e=t.__proto__||se()(t)).call.apply(e,[this].concat(r)))
return i.state={isScrolling:!1,scrollLeft:0,scrollTop:0},i._calculateSizeAndPositionDataOnNextUpdate=!1,i._onSectionRenderedMemoizer=Le(),i._onScrollMemoizer=Le(!1),i._invokeOnSectionRenderedHelper=function(){var e=i.props,t=e.cellLayoutManager,n=e.onSectionRendered
i._onSectionRenderedMemoizer({callback:n,indices:{indices:t.getLastRenderedIndices()}})},i._setScrollingContainerRef=function(e){i._scrollingContainer=e},i._updateScrollPositionForScrollToCell=function(){var e=i.props,t=e.cellLayoutManager,n=e.height,r=e.scrollToAlignment,o=e.scrollToCell,l=e.width,a=i.state,s=a.scrollLeft,c=a.scrollTop
if(o>=0){var u=t.getScrollPositionForCell({align:r,cellIndex:o,height:n,scrollLeft:s,scrollTop:c,width:l})
u.scrollLeft===s&&u.scrollTop===c||i._setScrollPosition(u)}},i._onScroll=function(e){if(e.target===i._scrollingContainer){i._enablePointerEventsAfterDelay()
var t=i.props,n=t.cellLayoutManager,r=t.height,o=t.isScrollingChange,l=t.width,a=i._scrollbarSize,s=n.getTotalSize(),c=s.height,u=s.width,d=Math.max(0,Math.min(u-l+a,e.target.scrollLeft)),h=Math.max(0,Math.min(c-r+a,e.target.scrollTop))
if(i.state.scrollLeft!==d||i.state.scrollTop!==h){var f=e.cancelable?st:ct
i.state.isScrolling||o(!0),i.setState({isScrolling:!0,scrollLeft:d,scrollPositionChangeReason:f,scrollTop:h})}i._invokeOnScrollMemoizer({scrollLeft:d,scrollTop:h,totalWidth:u,totalHeight:c})}},i._scrollbarSize=Ge(),void 0===i._scrollbarSize?(i._scrollbarSizeMeasured=!1,i._scrollbarSize=0):i._scrollbarSizeMeasured=!0,i}return ge()(t,e),he()(t,[{key:"recomputeCellSizesAndPositions",value:function(){this._calculateSizeAndPositionDataOnNextUpdate=!0,this.forceUpdate()}},{key:"componentDidMount",value:function(){var e=this.props,t=e.cellLayoutManager,n=e.scrollLeft,r=e.scrollToCell,o=e.scrollTop
this._scrollbarSizeMeasured||(this._scrollbarSize=Ge(),this._scrollbarSizeMeasured=!0,this.setState({})),r>=0?this._updateScrollPositionForScrollToCell():(n>=0||o>=0)&&this._setScrollPosition({scrollLeft:n,scrollTop:o}),this._invokeOnSectionRenderedHelper()
var i=t.getTotalSize(),l=i.height,a=i.width
this._invokeOnScrollMemoizer({scrollLeft:n||0,scrollTop:o||0,totalHeight:l,totalWidth:a})}},{key:"componentDidUpdate",value:function(e,t){var n=this.props,r=n.height,o=n.scrollToAlignment,i=n.scrollToCell,l=n.width,a=this.state,s=a.scrollLeft,c=a.scrollPositionChangeReason,u=a.scrollTop
c===ct&&(s>=0&&s!==t.scrollLeft&&s!==this._scrollingContainer.scrollLeft&&(this._scrollingContainer.scrollLeft=s),u>=0&&u!==t.scrollTop&&u!==this._scrollingContainer.scrollTop&&(this._scrollingContainer.scrollTop=u)),r===e.height&&o===e.scrollToAlignment&&i===e.scrollToCell&&l===e.width||this._updateScrollPositionForScrollToCell(),this._invokeOnSectionRenderedHelper()}},{key:"componentWillUnmount",value:function(){this._disablePointerEventsTimeoutId&&clearTimeout(this._disablePointerEventsTimeoutId)}},{key:"render",value:function(){var e=this.props,t=e.autoHeight,n=e.cellCount,o=e.cellLayoutManager,i=e.className,l=e.height,a=e.horizontalOverscanSize,s=e.id,c=e.noContentRenderer,u=e.style,d=e.verticalOverscanSize,h=e.width,f=this.state,p=f.isScrolling,m=f.scrollLeft,g=f.scrollTop;(this._lastRenderedCellCount!==n||this._lastRenderedCellLayoutManager!==o||this._calculateSizeAndPositionDataOnNextUpdate)&&(this._lastRenderedCellCount=n,this._lastRenderedCellLayoutManager=o,this._calculateSizeAndPositionDataOnNextUpdate=!1,o.calculateSizeAndPositionData())
var v=o.getTotalSize(),_=v.height,y=v.width,b=Math.max(0,m-a),S=Math.max(0,g-d),w=Math.min(y,m+h+a),x=Math.min(_,g+l+d),C=l>0&&h>0?o.cellRenderers({height:x-S,isScrolling:p,width:w-b,x:b,y:S}):[],T={boxSizing:"border-box",direction:"ltr",height:t?"auto":l,position:"relative",WebkitOverflowScrolling:"touch",width:h,willChange:"transform"},E=_>l?this._scrollbarSize:0,R=y>h?this._scrollbarSize:0
return T.overflowX=y+E<=h?"hidden":"auto",T.overflowY=_+R<=l?"hidden":"auto",r.createElement("div",{ref:this._setScrollingContainerRef,"aria-label":this.props["aria-label"],className:Ee("ReactVirtualized__Collection",i),id:s,onScroll:this._onScroll,role:"grid",style:Ce()({},T,u),tabIndex:0},n>0&&r.createElement("div",{className:"ReactVirtualized__Collection__innerScrollContainer",style:{height:_,maxHeight:_,maxWidth:y,overflow:"hidden",pointerEvents:p?"none":"",width:y}},C),0===n&&c())}},{key:"_enablePointerEventsAfterDelay",value:function(){var e=this
this._disablePointerEventsTimeoutId&&clearTimeout(this._disablePointerEventsTimeoutId),this._disablePointerEventsTimeoutId=setTimeout((function(){(0,e.props.isScrollingChange)(!1),e._disablePointerEventsTimeoutId=null,e.setState({isScrolling:!1})}),150)}},{key:"_invokeOnScrollMemoizer",value:function(e){var t=this,n=e.scrollLeft,r=e.scrollTop,o=e.totalHeight,i=e.totalWidth
this._onScrollMemoizer({callback:function(e){var n=e.scrollLeft,r=e.scrollTop,l=t.props,a=l.height;(0,l.onScroll)({clientHeight:a,clientWidth:l.width,scrollHeight:o,scrollLeft:n,scrollTop:r,scrollWidth:i})},indices:{scrollLeft:n,scrollTop:r}})}},{key:"_setScrollPosition",value:function(e){var t=e.scrollLeft,n=e.scrollTop,r={scrollPositionChangeReason:ct}
t>=0&&(r.scrollLeft=t),n>=0&&(r.scrollTop=n),(t>=0&&t!==this.state.scrollLeft||n>=0&&n!==this.state.scrollTop)&&this.setState(r)}}],[{key:"getDerivedStateFromProps",value:function(e,t){return 0!==e.cellCount||0===t.scrollLeft&&0===t.scrollTop?e.scrollLeft!==t.scrollLeft||e.scrollTop!==t.scrollTop?{scrollLeft:null!=e.scrollLeft?e.scrollLeft:t.scrollLeft,scrollTop:null!=e.scrollTop?e.scrollTop:t.scrollTop}:null:{scrollLeft:0,scrollTop:0}}}]),t}(r.PureComponent)
ut.defaultProps={"aria-label":"grid",horizontalOverscanSize:0,noContentRenderer:function(){return null},onScroll:function(){return null},onSectionRendered:function(){return null},scrollToAlignment:"auto",scrollToCell:-1,style:{},verticalOverscanSize:0},ut.propTypes={},be(ut)
var dt=ut,ht=function(){function e(t){var n=t.height,r=t.width,o=t.x,i=t.y
ue()(this,e),this.height=n,this.width=r,this.x=o,this.y=i,this._indexMap={},this._indices=[]}return he()(e,[{key:"addCellIndex",value:function(e){var t=e.index
this._indexMap[t]||(this._indexMap[t]=!0,this._indices.push(t))}},{key:"getCellIndices",value:function(){return this._indices}},{key:"toString",value:function(){return this.x+","+this.y+" "+this.width+"x"+this.height}}]),e}(),ft=function(){function e(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:100
ue()(this,e),this._sectionSize=t,this._cellMetadata=[],this._sections={}}return he()(e,[{key:"getCellIndices",value:function(e){var t=e.height,n=e.width,r=e.x,o=e.y,i={}
return this.getSections({height:t,width:n,x:r,y:o}).forEach((function(e){return e.getCellIndices().forEach((function(e){i[e]=e}))})),Pe()(i).map((function(e){return i[e]}))}},{key:"getCellMetadata",value:function(e){var t=e.index
return this._cellMetadata[t]}},{key:"getSections",value:function(e){for(var t=e.height,n=e.width,r=e.x,o=e.y,i=Math.floor(r/this._sectionSize),l=Math.floor((r+n-1)/this._sectionSize),a=Math.floor(o/this._sectionSize),s=Math.floor((o+t-1)/this._sectionSize),c=[],u=i;u<=l;u++)for(var d=a;d<=s;d++){var h=u+"."+d
this._sections[h]||(this._sections[h]=new ht({height:this._sectionSize,width:this._sectionSize,x:u*this._sectionSize,y:d*this._sectionSize})),c.push(this._sections[h])}return c}},{key:"getTotalSectionCount",value:function(){return Pe()(this._sections).length}},{key:"toString",value:function(){var e=this
return Pe()(this._sections).map((function(t){return e._sections[t].toString()}))}},{key:"registerCell",value:function(e){var t=e.cellMetadatum,n=e.index
this._cellMetadata[n]=t,this.getSections(t).forEach((function(e){return e.addCellIndex({index:n})}))}}]),e}(),pt=ft
function mt(e){var t=e.align,n=void 0===t?"auto":t,r=e.cellOffset,o=e.cellSize,i=e.containerSize,l=e.currentOffset,a=r,s=a-i+o
switch(n){case"start":return a
case"end":return s
case"center":return a-(i-o)/2
default:return Math.max(s,Math.min(a,l))}}var gt=function(e){function t(e,n){ue()(this,t)
var r=pe()(this,(t.__proto__||se()(t)).call(this,e,n))
return r._cellMetadata=[],r._lastRenderedCellIndices=[],r._cellCache=[],r._isScrollingChange=r._isScrollingChange.bind(r),r._setCollectionViewRef=r._setCollectionViewRef.bind(r),r}return ge()(t,e),he()(t,[{key:"forceUpdate",value:function(){void 0!==this._collectionView&&this._collectionView.forceUpdate()}},{key:"recomputeCellSizesAndPositions",value:function(){this._cellCache=[],this._collectionView.recomputeCellSizesAndPositions()}},{key:"render",value:function(){var e=Oe()(this.props,[])
return r.createElement(dt,Ce()({cellLayoutManager:this,isScrollingChange:this._isScrollingChange,ref:this._setCollectionViewRef},e))}},{key:"calculateSizeAndPositionData",value:function(){var e=this.props,t=function(e){for(var t=e.cellCount,n=e.cellSizeAndPositionGetter,r=e.sectionSize,o=[],i=new pt(r),l=0,a=0,s=0;s<t;s++){var c=n({index:s})
if(null==c.height||isNaN(c.height)||null==c.width||isNaN(c.width)||null==c.x||isNaN(c.x)||null==c.y||isNaN(c.y))throw Error("Invalid metadata returned for cell "+s+":\n        x:"+c.x+", y:"+c.y+", width:"+c.width+", height:"+c.height)
l=Math.max(l,c.y+c.height),a=Math.max(a,c.x+c.width),o[s]=c,i.registerCell({cellMetadatum:c,index:s})}return{cellMetadata:o,height:l,sectionManager:i,width:a}}({cellCount:e.cellCount,cellSizeAndPositionGetter:e.cellSizeAndPositionGetter,sectionSize:e.sectionSize})
this._cellMetadata=t.cellMetadata,this._sectionManager=t.sectionManager,this._height=t.height,this._width=t.width}},{key:"getLastRenderedIndices",value:function(){return this._lastRenderedCellIndices}},{key:"getScrollPositionForCell",value:function(e){var t=e.align,n=e.cellIndex,r=e.height,o=e.scrollLeft,i=e.scrollTop,l=e.width,a=this.props.cellCount
if(n>=0&&n<a){var s=this._cellMetadata[n]
o=mt({align:t,cellOffset:s.x,cellSize:s.width,containerSize:l,currentOffset:o,targetIndex:n}),i=mt({align:t,cellOffset:s.y,cellSize:s.height,containerSize:r,currentOffset:i,targetIndex:n})}return{scrollLeft:o,scrollTop:i}}},{key:"getTotalSize",value:function(){return{height:this._height,width:this._width}}},{key:"cellRenderers",value:function(e){var t=this,n=e.height,r=e.isScrolling,o=e.width,i=e.x,l=e.y,a=this.props,s=a.cellGroupRenderer,c=a.cellRenderer
return this._lastRenderedCellIndices=this._sectionManager.getCellIndices({height:n,width:o,x:i,y:l}),s({cellCache:this._cellCache,cellRenderer:c,cellSizeAndPositionGetter:function(e){var n=e.index
return t._sectionManager.getCellMetadata({index:n})},indices:this._lastRenderedCellIndices,isScrolling:r})}},{key:"_isScrollingChange",value:function(e){e||(this._cellCache=[])}},{key:"_setCollectionViewRef",value:function(e){this._collectionView=e}}]),t}(r.PureComponent)
gt.defaultProps={"aria-label":"grid",cellGroupRenderer:function(e){var t=e.cellCache,n=e.cellRenderer,r=e.cellSizeAndPositionGetter,o=e.indices,i=e.isScrolling
return o.map((function(e){var o=r({index:e}),l={index:e,isScrolling:i,key:e,style:{height:o.height,left:o.x,position:"absolute",top:o.y,width:o.width}}
return i?(e in t||(t[e]=n(l)),t[e]):n(l)})).filter((function(e){return!!e}))}}
gt.propTypes={}
var vt=function(e){function t(e,n){ue()(this,t)
var r=pe()(this,(t.__proto__||se()(t)).call(this,e,n))
return r._registerChild=r._registerChild.bind(r),r}return ge()(t,e),he()(t,[{key:"componentDidUpdate",value:function(e){var t=this.props,n=t.columnMaxWidth,r=t.columnMinWidth,o=t.columnCount,i=t.width
n===e.columnMaxWidth&&r===e.columnMinWidth&&o===e.columnCount&&i===e.width||this._registeredChild&&this._registeredChild.recomputeGridSize()}},{key:"render",value:function(){var e=this.props,t=e.children,n=e.columnMaxWidth,r=e.columnMinWidth,o=e.columnCount,i=e.width,l=r||1,a=n?Math.min(n,i):i,s=i/o
return s=Math.max(l,s),s=Math.min(a,s),s=Math.floor(s),t({adjustedWidth:Math.min(i,s*o),columnWidth:s,getColumnWidth:function(){return s},registerChild:this._registerChild})}},{key:"_registerChild",value:function(e){if(e&&"function"!=typeof e.recomputeGridSize)throw Error("Unexpected child type registered; only Grid/MultiGrid children are supported.")
this._registeredChild=e,this._registeredChild&&this._registeredChild.recomputeGridSize()}}]),t}(r.PureComponent)
vt.propTypes={}
var _t=n(157),yt=n.n(_t),bt=function(e){function t(e,n){ue()(this,t)
var r=pe()(this,(t.__proto__||se()(t)).call(this,e,n))
return r._loadMoreRowsMemoizer=Le(),r._onRowsRendered=r._onRowsRendered.bind(r),r._registerChild=r._registerChild.bind(r),r}return ge()(t,e),he()(t,[{key:"resetLoadMoreRowsCache",value:function(e){this._loadMoreRowsMemoizer=Le(),e&&this._doStuff(this._lastRenderedStartIndex,this._lastRenderedStopIndex)}},{key:"render",value:function(){return(0,this.props.children)({onRowsRendered:this._onRowsRendered,registerChild:this._registerChild})}},{key:"_loadUnloadedRanges",value:function(e){var t=this,n=this.props.loadMoreRows
e.forEach((function(e){var r=n(e)
r&&r.then((function(){var n,r,o,i,l
n={lastRenderedStartIndex:t._lastRenderedStartIndex,lastRenderedStopIndex:t._lastRenderedStopIndex,startIndex:e.startIndex,stopIndex:e.stopIndex},r=n.lastRenderedStartIndex,o=n.lastRenderedStopIndex,i=n.startIndex,l=n.stopIndex,i>o||l<r||t._registeredChild&&function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,n="function"==typeof e.recomputeGridSize?e.recomputeGridSize:e.recomputeRowHeights
n?n.call(e,t):e.forceUpdate()}(t._registeredChild,t._lastRenderedStartIndex)}))}))}},{key:"_onRowsRendered",value:function(e){var t=e.startIndex,n=e.stopIndex
this._lastRenderedStartIndex=t,this._lastRenderedStopIndex=n,this._doStuff(t,n)}},{key:"_doStuff",value:function(e,t){var n,r=this,o=this.props,i=o.isRowLoaded,l=o.minimumBatchSize,a=o.rowCount,s=o.threshold,c=function(e){for(var t=e.isRowLoaded,n=e.minimumBatchSize,r=e.rowCount,o=e.startIndex,i=e.stopIndex,l=[],a=null,s=null,c=o;c<=i;c++){t({index:c})?null!==s&&(l.push({startIndex:a,stopIndex:s}),a=s=null):(s=c,null===a&&(a=c))}if(null!==s){for(var u=Math.min(Math.max(s,a+n-1),r-1),d=s+1;d<=u&&!t({index:d});d++)s=d
l.push({startIndex:a,stopIndex:s})}if(l.length)for(var h=l[0];h.stopIndex-h.startIndex+1<n&&h.startIndex>0;){var f=h.startIndex-1
if(t({index:f}))break
h.startIndex=f}return l}({isRowLoaded:i,minimumBatchSize:l,rowCount:a,startIndex:Math.max(0,e-s),stopIndex:Math.min(a-1,t+s)}),u=(n=[]).concat.apply(n,yt()(c.map((function(e){return[e.startIndex,e.stopIndex]}))))
this._loadMoreRowsMemoizer({callback:function(){r._loadUnloadedRanges(c)},indices:{squashedUnloadedRanges:u}})}},{key:"_registerChild",value:function(e){this._registeredChild=e}}]),t}(r.PureComponent)
bt.defaultProps={minimumBatchSize:10,rowCount:0,threshold:15}
bt.propTypes={}
var St=n(162),wt=n.n(St),xt=function(e){function t(){var e,n,r,o
ue()(this,t)
for(var i=arguments.length,l=Array(i),a=0;a<i;a++)l[a]=arguments[a]
return n=r=pe()(this,(e=t.__proto__||se()(t)).call.apply(e,[this].concat(l))),r._cellRenderer=function(e){var t=e.parent,n=e.rowIndex,o=e.style,i=e.isScrolling,l=e.isVisible,a=e.key,s=r.props.rowRenderer
return wt()(o,"width").writable&&(o.width="100%"),s({index:n,style:o,isScrolling:i,isVisible:l,key:a,parent:t})},r._setRef=function(e){r.Grid=e},r._onScroll=function(e){var t=e.clientHeight,n=e.scrollHeight,o=e.scrollTop;(0,r.props.onScroll)({clientHeight:t,scrollHeight:n,scrollTop:o})},r._onSectionRendered=function(e){var t=e.rowOverscanStartIndex,n=e.rowOverscanStopIndex,o=e.rowStartIndex,i=e.rowStopIndex;(0,r.props.onRowsRendered)({overscanStartIndex:t,overscanStopIndex:n,startIndex:o,stopIndex:i})},o=n,pe()(r,o)}return ge()(t,e),he()(t,[{key:"forceUpdateGrid",value:function(){this.Grid&&this.Grid.forceUpdate()}},{key:"getOffsetForRow",value:function(e){var t=e.alignment,n=e.index
return this.Grid?this.Grid.getOffsetForCell({alignment:t,rowIndex:n,columnIndex:0}).scrollTop:0}},{key:"invalidateCellSizeAfterRender",value:function(e){var t=e.columnIndex,n=e.rowIndex
this.Grid&&this.Grid.invalidateCellSizeAfterRender({rowIndex:n,columnIndex:t})}},{key:"measureAllRows",value:function(){this.Grid&&this.Grid.measureAllCells()}},{key:"recomputeGridSize",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.columnIndex,n=void 0===t?0:t,r=e.rowIndex,o=void 0===r?0:r
this.Grid&&this.Grid.recomputeGridSize({rowIndex:o,columnIndex:n})}},{key:"recomputeRowHeights",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0
this.Grid&&this.Grid.recomputeGridSize({rowIndex:e,columnIndex:0})}},{key:"scrollToPosition",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0
this.Grid&&this.Grid.scrollToPosition({scrollTop:e})}},{key:"scrollToRow",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0
this.Grid&&this.Grid.scrollToCell({columnIndex:0,rowIndex:e})}},{key:"render",value:function(){var e=this.props,t=e.className,n=e.noRowsRenderer,o=e.scrollToIndex,i=e.width,l=Ee("ReactVirtualized__List",t)
return r.createElement(Je,Ce()({},this.props,{autoContainerWidth:!0,cellRenderer:this._cellRenderer,className:l,columnWidth:i,columnCount:1,noContentRenderer:n,onScroll:this._onScroll,onSectionRendered:this._onSectionRendered,ref:this._setRef,scrollToRow:o}))}}]),t}(r.PureComponent)
xt.defaultProps={autoHeight:!1,estimatedRowSize:30,onScroll:function(){},noRowsRenderer:function(){return null},onRowsRendered:function(){},overscanIndicesGetter:Qe,overscanRowCount:10,scrollToAlignment:"auto",scrollToIndex:-1,style:{}},xt.propTypes=null
var Ct=xt,Tt=n(165),Et=n.n(Tt),Rt=n(166),It=n.n(Rt)
var Ot={ge:function(e,t,n,r,o){return"function"==typeof n?function(e,t,n,r,o){for(var i=n+1;t<=n;){var l=t+n>>>1
o(e[l],r)>=0?(i=l,n=l-1):t=l+1}return i}(e,void 0===r?0:0|r,void 0===o?e.length-1:0|o,t,n):function(e,t,n,r){for(var o=n+1;t<=n;){var i=t+n>>>1
e[i]>=r?(o=i,n=i-1):t=i+1}return o}(e,void 0===n?0:0|n,void 0===r?e.length-1:0|r,t)},gt:function(e,t,n,r,o){return"function"==typeof n?function(e,t,n,r,o){for(var i=n+1;t<=n;){var l=t+n>>>1
o(e[l],r)>0?(i=l,n=l-1):t=l+1}return i}(e,void 0===r?0:0|r,void 0===o?e.length-1:0|o,t,n):function(e,t,n,r){for(var o=n+1;t<=n;){var i=t+n>>>1
e[i]>r?(o=i,n=i-1):t=i+1}return o}(e,void 0===n?0:0|n,void 0===r?e.length-1:0|r,t)},lt:function(e,t,n,r,o){return"function"==typeof n?function(e,t,n,r,o){for(var i=t-1;t<=n;){var l=t+n>>>1
o(e[l],r)<0?(i=l,t=l+1):n=l-1}return i}(e,void 0===r?0:0|r,void 0===o?e.length-1:0|o,t,n):function(e,t,n,r){for(var o=t-1;t<=n;){var i=t+n>>>1
e[i]<r?(o=i,t=i+1):n=i-1}return o}(e,void 0===n?0:0|n,void 0===r?e.length-1:0|r,t)},le:function(e,t,n,r,o){return"function"==typeof n?function(e,t,n,r,o){for(var i=t-1;t<=n;){var l=t+n>>>1
o(e[l],r)<=0?(i=l,t=l+1):n=l-1}return i}(e,void 0===r?0:0|r,void 0===o?e.length-1:0|o,t,n):function(e,t,n,r){for(var o=t-1;t<=n;){var i=t+n>>>1
e[i]<=r?(o=i,t=i+1):n=i-1}return o}(e,void 0===n?0:0|n,void 0===r?e.length-1:0|r,t)},eq:function(e,t,n,r,o){return"function"==typeof n?function(e,t,n,r,o){for(;t<=n;){var i=t+n>>>1,l=o(e[i],r)
if(0===l)return i
l<=0?t=i+1:n=i-1}return-1}(e,void 0===r?0:0|r,void 0===o?e.length-1:0|o,t,n):function(e,t,n,r){for(;t<=n;){var o=t+n>>>1,i=e[o]
if(i===r)return o
i<=r?t=o+1:n=o-1}return-1}(e,void 0===n?0:0|n,void 0===r?e.length-1:0|r,t)}}
function kt(e,t,n,r,o){this.mid=e,this.left=t,this.right=n,this.leftPoints=r,this.rightPoints=o,this.count=(t?t.count:0)+(n?n.count:0)+r.length}var Mt=kt.prototype
function zt(e,t){e.mid=t.mid,e.left=t.left,e.right=t.right,e.leftPoints=t.leftPoints,e.rightPoints=t.rightPoints,e.count=t.count}function At(e,t){var n=Ht(t)
e.mid=n.mid,e.left=n.left,e.right=n.right,e.leftPoints=n.leftPoints,e.rightPoints=n.rightPoints,e.count=n.count}function Pt(e,t){var n=e.intervals([])
n.push(t),At(e,n)}function Lt(e,t){var n=e.intervals([]),r=n.indexOf(t)
return r<0?0:(n.splice(r,1),At(e,n),1)}function Nt(e,t,n){for(var r=0;r<e.length&&e[r][0]<=t;++r){var o=n(e[r])
if(o)return o}}function Dt(e,t,n){for(var r=e.length-1;r>=0&&e[r][1]>=t;--r){var o=n(e[r])
if(o)return o}}function jt(e,t){for(var n=0;n<e.length;++n){var r=t(e[n])
if(r)return r}}function Gt(e,t){return e-t}function Ft(e,t){var n=e[0]-t[0]
return n||e[1]-t[1]}function Wt(e,t){var n=e[1]-t[1]
return n||e[0]-t[0]}function Ht(e){if(0===e.length)return null
for(var t=[],n=0;n<e.length;++n)t.push(e[n][0],e[n][1])
t.sort(Gt)
var r=t[t.length>>1],o=[],i=[],l=[]
for(n=0;n<e.length;++n){var a=e[n]
a[1]<r?o.push(a):r<a[0]?i.push(a):l.push(a)}var s=l,c=l.slice()
return s.sort(Ft),c.sort(Wt),new kt(r,Ht(o),Ht(i),s,c)}function Ut(e){this.root=e}Mt.intervals=function(e){return e.push.apply(e,this.leftPoints),this.left&&this.left.intervals(e),this.right&&this.right.intervals(e),e},Mt.insert=function(e){var t=this.count-this.leftPoints.length
if(this.count+=1,e[1]<this.mid)this.left?4*(this.left.count+1)>3*(t+1)?Pt(this,e):this.left.insert(e):this.left=Ht([e])
else if(e[0]>this.mid)this.right?4*(this.right.count+1)>3*(t+1)?Pt(this,e):this.right.insert(e):this.right=Ht([e])
else{var n=Ot.ge(this.leftPoints,e,Ft),r=Ot.ge(this.rightPoints,e,Wt)
this.leftPoints.splice(n,0,e),this.rightPoints.splice(r,0,e)}},Mt.remove=function(e){var t=this.count-this.leftPoints
if(e[1]<this.mid)return this.left?4*(this.right?this.right.count:0)>3*(t-1)?Lt(this,e):2===(i=this.left.remove(e))?(this.left=null,this.count-=1,1):(1===i&&(this.count-=1),i):0
if(e[0]>this.mid)return this.right?4*(this.left?this.left.count:0)>3*(t-1)?Lt(this,e):2===(i=this.right.remove(e))?(this.right=null,this.count-=1,1):(1===i&&(this.count-=1),i):0
if(1===this.count)return this.leftPoints[0]===e?2:0
if(1===this.leftPoints.length&&this.leftPoints[0]===e){if(this.left&&this.right){for(var n=this,r=this.left;r.right;)n=r,r=r.right
if(n===this)r.right=this.right
else{var o=this.left,i=this.right
n.count-=r.count,n.right=r.left,r.left=o,r.right=i}zt(this,r),this.count=(this.left?this.left.count:0)+(this.right?this.right.count:0)+this.leftPoints.length}else this.left?zt(this,this.left):zt(this,this.right)
return 1}for(o=Ot.ge(this.leftPoints,e,Ft);o<this.leftPoints.length&&this.leftPoints[o][0]===e[0];++o)if(this.leftPoints[o]===e){this.count-=1,this.leftPoints.splice(o,1)
for(i=Ot.ge(this.rightPoints,e,Wt);i<this.rightPoints.length&&this.rightPoints[i][1]===e[1];++i)if(this.rightPoints[i]===e)return this.rightPoints.splice(i,1),1}return 0},Mt.queryPoint=function(e,t){if(e<this.mid){if(this.left)if(n=this.left.queryPoint(e,t))return n
return Nt(this.leftPoints,e,t)}if(e>this.mid){var n
if(this.right)if(n=this.right.queryPoint(e,t))return n
return Dt(this.rightPoints,e,t)}return jt(this.leftPoints,t)},Mt.queryInterval=function(e,t,n){var r
if(e<this.mid&&this.left&&(r=this.left.queryInterval(e,t,n)))return r
if(t>this.mid&&this.right&&(r=this.right.queryInterval(e,t,n)))return r
return t<this.mid?Nt(this.leftPoints,t,n):e>this.mid?Dt(this.rightPoints,e,n):jt(this.leftPoints,n)}
var Bt=Ut.prototype
Bt.insert=function(e){this.root?this.root.insert(e):this.root=new kt(e[0],null,null,[e],[e])},Bt.remove=function(e){if(this.root){var t=this.root.remove(e)
return 2===t&&(this.root=null),0!==t}return!1},Bt.queryPoint=function(e,t){if(this.root)return this.root.queryPoint(e,t)},Bt.queryInterval=function(e,t,n){if(e<=t&&this.root)return this.root.queryInterval(e,t,n)},Object.defineProperty(Bt,"count",{get:function(){return this.root?this.root.count:0}}),Object.defineProperty(Bt,"intervals",{get:function(){return this.root?this.root.intervals([]):[]}})
var Vt=function(){function e(){var t
ue()(this,e),this._columnSizeMap={},this._intervalTree=t&&0!==t.length?new Ut(Ht(t)):new Ut(null),this._leftMap={}}return he()(e,[{key:"estimateTotalHeight",value:function(e,t,n){var r=e-this.count
return this.tallestColumnSize+Math.ceil(r/t)*n}},{key:"range",value:function(e,t,n){var r=this
this._intervalTree.queryInterval(e,e+t,(function(e){var t=It()(e,3),o=t[0],i=(t[1],t[2])
return n(i,r._leftMap[i],o)}))}},{key:"setPosition",value:function(e,t,n,r){this._intervalTree.insert([n,n+r,e]),this._leftMap[e]=t
var o=this._columnSizeMap,i=o[t]
o[t]=void 0===i?n+r:Math.max(i,n+r)}},{key:"count",get:function(){return this._intervalTree.count}},{key:"shortestColumnSize",get:function(){var e=this._columnSizeMap,t=0
for(var n in e){var r=e[n]
t=0===t?r:Math.min(t,r)}return t}},{key:"tallestColumnSize",get:function(){var e=this._columnSizeMap,t=0
for(var n in e){var r=e[n]
t=Math.max(t,r)}return t}}]),e}(),$t=Vt,qt=function(e){function t(){var e,n,r,o
ue()(this,t)
for(var i=arguments.length,l=Array(i),a=0;a<i;a++)l[a]=arguments[a]
return n=r=pe()(this,(e=t.__proto__||se()(t)).call.apply(e,[this].concat(l))),r.state={isScrolling:!1,scrollTop:0},r._invalidateOnUpdateStartIndex=null,r._invalidateOnUpdateStopIndex=null,r._positionCache=new $t,r._startIndex=null,r._startIndexMemoized=null,r._stopIndex=null,r._stopIndexMemoized=null,r._debounceResetIsScrollingCallback=function(){r.setState({isScrolling:!1})},r._setScrollingContainerRef=function(e){r._scrollingContainer=e},r._onScroll=function(e){var t=r.props.height,n=e.currentTarget.scrollTop,o=Math.min(Math.max(0,r._getEstimatedTotalHeight()-t),n)
n===o&&(r._debounceResetIsScrolling(),r.state.scrollTop!==o&&r.setState({isScrolling:!0,scrollTop:o}))},o=n,pe()(r,o)}return ge()(t,e),he()(t,[{key:"clearCellPositions",value:function(){this._positionCache=new $t,this.forceUpdate()}},{key:"invalidateCellSizeAfterRender",value:function(e){var t=e.rowIndex
null===this._invalidateOnUpdateStartIndex?(this._invalidateOnUpdateStartIndex=t,this._invalidateOnUpdateStopIndex=t):(this._invalidateOnUpdateStartIndex=Math.min(this._invalidateOnUpdateStartIndex,t),this._invalidateOnUpdateStopIndex=Math.max(this._invalidateOnUpdateStopIndex,t))}},{key:"recomputeCellPositions",value:function(){var e=this._positionCache.count-1
this._positionCache=new $t,this._populatePositionCache(0,e),this.forceUpdate()}},{key:"componentDidMount",value:function(){this._checkInvalidateOnUpdate(),this._invokeOnScrollCallback(),this._invokeOnCellsRenderedCallback()}},{key:"componentDidUpdate",value:function(e,t){this._checkInvalidateOnUpdate(),this._invokeOnScrollCallback(),this._invokeOnCellsRenderedCallback(),this.props.scrollTop!==e.scrollTop&&this._debounceResetIsScrolling()}},{key:"componentWillUnmount",value:function(){this._debounceResetIsScrollingId&&qe(this._debounceResetIsScrollingId)}},{key:"render",value:function(){var e=this,t=this.props,n=t.autoHeight,o=t.cellCount,i=t.cellMeasurerCache,l=t.cellRenderer,a=t.className,s=t.height,c=t.id,u=t.keyMapper,d=t.overscanByPixels,h=t.role,f=t.style,p=t.tabIndex,m=t.width,g=t.rowDirection,v=this.state,_=v.isScrolling,y=v.scrollTop,b=[],S=this._getEstimatedTotalHeight(),w=this._positionCache.shortestColumnSize,x=this._positionCache.count,C=0,T=void 0
if(this._positionCache.range(Math.max(0,y-d),s+2*d,(function(t,n,r){var o
void 0===T?(C=t,T=t):(C=Math.min(C,t),T=Math.max(T,t)),b.push(l({index:t,isScrolling:_,key:u(t),parent:e,style:(o={height:i.getHeight(t)},Et()(o,"ltr"===g?"left":"right",n),Et()(o,"position","absolute"),Et()(o,"top",r),Et()(o,"width",i.getWidth(t)),o)}))})),w<y+s+d&&x<o)for(var E=Math.min(o-x,Math.ceil((y+s+d-w)/i.defaultHeight*m/i.defaultWidth)),R=x;R<x+E;R++)T=R,b.push(l({index:R,isScrolling:_,key:u(R),parent:this,style:{width:i.getWidth(R)}}))
return this._startIndex=C,this._stopIndex=T,r.createElement("div",{ref:this._setScrollingContainerRef,"aria-label":this.props["aria-label"],className:Ee("ReactVirtualized__Masonry",a),id:c,onScroll:this._onScroll,role:h,style:Ce()({boxSizing:"border-box",direction:"ltr",height:n?"auto":s,overflowX:"hidden",overflowY:S<s?"hidden":"auto",position:"relative",width:m,WebkitOverflowScrolling:"touch",willChange:"transform"},f),tabIndex:p},r.createElement("div",{className:"ReactVirtualized__Masonry__innerScrollContainer",style:{width:"100%",height:S,maxWidth:"100%",maxHeight:S,overflow:"hidden",pointerEvents:_?"none":"",position:"relative"}},b))}},{key:"_checkInvalidateOnUpdate",value:function(){if("number"==typeof this._invalidateOnUpdateStartIndex){var e=this._invalidateOnUpdateStartIndex,t=this._invalidateOnUpdateStopIndex
this._invalidateOnUpdateStartIndex=null,this._invalidateOnUpdateStopIndex=null,this._populatePositionCache(e,t),this.forceUpdate()}}},{key:"_debounceResetIsScrolling",value:function(){var e=this.props.scrollingResetTimeInterval
this._debounceResetIsScrollingId&&qe(this._debounceResetIsScrollingId),this._debounceResetIsScrollingId=Ye(this._debounceResetIsScrollingCallback,e)}},{key:"_getEstimatedTotalHeight",value:function(){var e=this.props,t=e.cellCount,n=e.cellMeasurerCache,r=e.width,o=Math.max(1,Math.floor(r/n.defaultWidth))
return this._positionCache.estimateTotalHeight(t,o,n.defaultHeight)}},{key:"_invokeOnScrollCallback",value:function(){var e=this.props,t=e.height,n=e.onScroll,r=this.state.scrollTop
this._onScrollMemoized!==r&&(n({clientHeight:t,scrollHeight:this._getEstimatedTotalHeight(),scrollTop:r}),this._onScrollMemoized=r)}},{key:"_invokeOnCellsRenderedCallback",value:function(){this._startIndexMemoized===this._startIndex&&this._stopIndexMemoized===this._stopIndex||((0,this.props.onCellsRendered)({startIndex:this._startIndex,stopIndex:this._stopIndex}),this._startIndexMemoized=this._startIndex,this._stopIndexMemoized=this._stopIndex)}},{key:"_populatePositionCache",value:function(e,t){for(var n=this.props,r=n.cellMeasurerCache,o=n.cellPositioner,i=e;i<=t;i++){var l=o(i),a=l.left,s=l.top
this._positionCache.setPosition(i,a,s,r.getHeight(i))}}}],[{key:"getDerivedStateFromProps",value:function(e,t){return void 0!==e.scrollTop&&t.scrollTop!==e.scrollTop?{isScrolling:!0,scrollTop:e.scrollTop}:null}}]),t}(r.PureComponent)
function Yt(){}qt.defaultProps={autoHeight:!1,keyMapper:function(e){return e},onCellsRendered:Yt,onScroll:Yt,overscanByPixels:20,role:"grid",scrollingResetTimeInterval:150,style:{},tabIndex:0,rowDirection:"ltr"},qt.propTypes=null
be(qt)
var Kt=function(){function e(){var t=this,n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{}
ue()(this,e),this.columnWidth=function(e){var n=e.index
t._cellMeasurerCache.columnWidth({index:n+t._columnIndexOffset})},this.rowHeight=function(e){var n=e.index
t._cellMeasurerCache.rowHeight({index:n+t._rowIndexOffset})}
var r=n.cellMeasurerCache,o=n.columnIndexOffset,i=void 0===o?0:o,l=n.rowIndexOffset,a=void 0===l?0:l
this._cellMeasurerCache=r,this._columnIndexOffset=i,this._rowIndexOffset=a}return he()(e,[{key:"clear",value:function(e,t){this._cellMeasurerCache.clear(e+this._rowIndexOffset,t+this._columnIndexOffset)}},{key:"clearAll",value:function(){this._cellMeasurerCache.clearAll()}},{key:"hasFixedHeight",value:function(){return this._cellMeasurerCache.hasFixedHeight()}},{key:"hasFixedWidth",value:function(){return this._cellMeasurerCache.hasFixedWidth()}},{key:"getHeight",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0
return this._cellMeasurerCache.getHeight(e+this._rowIndexOffset,t+this._columnIndexOffset)}},{key:"getWidth",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0
return this._cellMeasurerCache.getWidth(e+this._rowIndexOffset,t+this._columnIndexOffset)}},{key:"has",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0
return this._cellMeasurerCache.has(e+this._rowIndexOffset,t+this._columnIndexOffset)}},{key:"set",value:function(e,t,n,r){this._cellMeasurerCache.set(e+this._rowIndexOffset,t+this._columnIndexOffset,n,r)}},{key:"defaultHeight",get:function(){return this._cellMeasurerCache.defaultHeight}},{key:"defaultWidth",get:function(){return this._cellMeasurerCache.defaultWidth}}]),e}(),Xt=Kt,Zt=function(e){function t(e,n){ue()(this,t)
var r=pe()(this,(t.__proto__||se()(t)).call(this,e,n))
Jt.call(r)
var o=e.deferredMeasurementCache,i=e.fixedColumnCount,l=e.fixedRowCount
return r._maybeCalculateCachedStyles(!0),o&&(r._deferredMeasurementCacheBottomLeftGrid=l>0?new Xt({cellMeasurerCache:o,columnIndexOffset:0,rowIndexOffset:l}):o,r._deferredMeasurementCacheBottomRightGrid=i>0||l>0?new Xt({cellMeasurerCache:o,columnIndexOffset:i,rowIndexOffset:l}):o,r._deferredMeasurementCacheTopRightGrid=i>0?new Xt({cellMeasurerCache:o,columnIndexOffset:i,rowIndexOffset:0}):o),r}return ge()(t,e),he()(t,[{key:"forceUpdateGrids",value:function(){this._bottomLeftGrid&&this._bottomLeftGrid.forceUpdate(),this._bottomRightGrid&&this._bottomRightGrid.forceUpdate(),this._topLeftGrid&&this._topLeftGrid.forceUpdate(),this._topRightGrid&&this._topRightGrid.forceUpdate()}},{key:"invalidateCellSizeAfterRender",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.columnIndex,n=void 0===t?0:t,r=e.rowIndex,o=void 0===r?0:r
this._deferredInvalidateColumnIndex="number"==typeof this._deferredInvalidateColumnIndex?Math.min(this._deferredInvalidateColumnIndex,n):n,this._deferredInvalidateRowIndex="number"==typeof this._deferredInvalidateRowIndex?Math.min(this._deferredInvalidateRowIndex,o):o}},{key:"measureAllCells",value:function(){this._bottomLeftGrid&&this._bottomLeftGrid.measureAllCells(),this._bottomRightGrid&&this._bottomRightGrid.measureAllCells(),this._topLeftGrid&&this._topLeftGrid.measureAllCells(),this._topRightGrid&&this._topRightGrid.measureAllCells()}},{key:"recomputeGridSize",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.columnIndex,n=void 0===t?0:t,r=e.rowIndex,o=void 0===r?0:r,i=this.props,l=i.fixedColumnCount,a=i.fixedRowCount,s=Math.max(0,n-l),c=Math.max(0,o-a)
this._bottomLeftGrid&&this._bottomLeftGrid.recomputeGridSize({columnIndex:n,rowIndex:c}),this._bottomRightGrid&&this._bottomRightGrid.recomputeGridSize({columnIndex:s,rowIndex:c}),this._topLeftGrid&&this._topLeftGrid.recomputeGridSize({columnIndex:n,rowIndex:o}),this._topRightGrid&&this._topRightGrid.recomputeGridSize({columnIndex:s,rowIndex:o}),this._leftGridWidth=null,this._topGridHeight=null,this._maybeCalculateCachedStyles(!0)}},{key:"componentDidMount",value:function(){var e=this.props,t=e.scrollLeft,n=e.scrollTop
if(t>0||n>0){var r={}
t>0&&(r.scrollLeft=t),n>0&&(r.scrollTop=n),this.setState(r)}this._handleInvalidatedGridSize()}},{key:"componentDidUpdate",value:function(){this._handleInvalidatedGridSize()}},{key:"render",value:function(){var e=this.props,t=e.onScroll,n=e.onSectionRendered,o=(e.onScrollbarPresenceChange,e.scrollLeft,e.scrollToColumn),i=(e.scrollTop,e.scrollToRow),l=Oe()(e,["onScroll","onSectionRendered","onScrollbarPresenceChange","scrollLeft","scrollToColumn","scrollTop","scrollToRow"])
if(this._prepareForRender(),0===this.props.width||0===this.props.height)return null
var a=this.state,s=a.scrollLeft,c=a.scrollTop
return r.createElement("div",{style:this._containerOuterStyle},r.createElement("div",{style:this._containerTopStyle},this._renderTopLeftGrid(l),this._renderTopRightGrid(Ce()({},l,{onScroll:t,scrollLeft:s}))),r.createElement("div",{style:this._containerBottomStyle},this._renderBottomLeftGrid(Ce()({},l,{onScroll:t,scrollTop:c})),this._renderBottomRightGrid(Ce()({},l,{onScroll:t,onSectionRendered:n,scrollLeft:s,scrollToColumn:o,scrollToRow:i,scrollTop:c}))))}},{key:"_getBottomGridHeight",value:function(e){return e.height-this._getTopGridHeight(e)}},{key:"_getLeftGridWidth",value:function(e){var t=e.fixedColumnCount,n=e.columnWidth
if(null==this._leftGridWidth)if("function"==typeof n){for(var r=0,o=0;o<t;o++)r+=n({index:o})
this._leftGridWidth=r}else this._leftGridWidth=n*t
return this._leftGridWidth}},{key:"_getRightGridWidth",value:function(e){return e.width-this._getLeftGridWidth(e)}},{key:"_getTopGridHeight",value:function(e){var t=e.fixedRowCount,n=e.rowHeight
if(null==this._topGridHeight)if("function"==typeof n){for(var r=0,o=0;o<t;o++)r+=n({index:o})
this._topGridHeight=r}else this._topGridHeight=n*t
return this._topGridHeight}},{key:"_handleInvalidatedGridSize",value:function(){if("number"==typeof this._deferredInvalidateColumnIndex){var e=this._deferredInvalidateColumnIndex,t=this._deferredInvalidateRowIndex
this._deferredInvalidateColumnIndex=null,this._deferredInvalidateRowIndex=null,this.recomputeGridSize({columnIndex:e,rowIndex:t}),this.forceUpdate()}}},{key:"_maybeCalculateCachedStyles",value:function(e){var t=this.props,n=t.columnWidth,r=t.enableFixedColumnScroll,o=t.enableFixedRowScroll,i=t.height,l=t.fixedColumnCount,a=t.fixedRowCount,s=t.rowHeight,c=t.style,u=t.styleBottomLeftGrid,d=t.styleBottomRightGrid,h=t.styleTopLeftGrid,f=t.styleTopRightGrid,p=t.width,m=e||i!==this._lastRenderedHeight||p!==this._lastRenderedWidth,g=e||n!==this._lastRenderedColumnWidth||l!==this._lastRenderedFixedColumnCount,v=e||a!==this._lastRenderedFixedRowCount||s!==this._lastRenderedRowHeight;(e||m||c!==this._lastRenderedStyle)&&(this._containerOuterStyle=Ce()({height:i,overflow:"visible",width:p},c)),(e||m||v)&&(this._containerTopStyle={height:this._getTopGridHeight(this.props),position:"relative",width:p},this._containerBottomStyle={height:i-this._getTopGridHeight(this.props),overflow:"visible",position:"relative",width:p}),(e||u!==this._lastRenderedStyleBottomLeftGrid)&&(this._bottomLeftGridStyle=Ce()({left:0,overflowX:"hidden",overflowY:r?"auto":"hidden",position:"absolute"},u)),(e||g||d!==this._lastRenderedStyleBottomRightGrid)&&(this._bottomRightGridStyle=Ce()({left:this._getLeftGridWidth(this.props),position:"absolute"},d)),(e||h!==this._lastRenderedStyleTopLeftGrid)&&(this._topLeftGridStyle=Ce()({left:0,overflowX:"hidden",overflowY:"hidden",position:"absolute",top:0},h)),(e||g||f!==this._lastRenderedStyleTopRightGrid)&&(this._topRightGridStyle=Ce()({left:this._getLeftGridWidth(this.props),overflowX:o?"auto":"hidden",overflowY:"hidden",position:"absolute",top:0},f)),this._lastRenderedColumnWidth=n,this._lastRenderedFixedColumnCount=l,this._lastRenderedFixedRowCount=a,this._lastRenderedHeight=i,this._lastRenderedRowHeight=s,this._lastRenderedStyle=c,this._lastRenderedStyleBottomLeftGrid=u,this._lastRenderedStyleBottomRightGrid=d,this._lastRenderedStyleTopLeftGrid=h,this._lastRenderedStyleTopRightGrid=f,this._lastRenderedWidth=p}},{key:"_prepareForRender",value:function(){this._lastRenderedColumnWidth===this.props.columnWidth&&this._lastRenderedFixedColumnCount===this.props.fixedColumnCount||(this._leftGridWidth=null),this._lastRenderedFixedRowCount===this.props.fixedRowCount&&this._lastRenderedRowHeight===this.props.rowHeight||(this._topGridHeight=null),this._maybeCalculateCachedStyles(),this._lastRenderedColumnWidth=this.props.columnWidth,this._lastRenderedFixedColumnCount=this.props.fixedColumnCount,this._lastRenderedFixedRowCount=this.props.fixedRowCount,this._lastRenderedRowHeight=this.props.rowHeight}},{key:"_renderBottomLeftGrid",value:function(e){var t=e.enableFixedColumnScroll,n=e.fixedColumnCount,o=e.fixedRowCount,i=e.rowCount,l=e.hideBottomLeftGridScrollbar,a=this.state.showVerticalScrollbar
if(!n)return null
var s=a?1:0,c=this._getBottomGridHeight(e),u=this._getLeftGridWidth(e),d=this.state.showVerticalScrollbar?this.state.scrollbarSize:0,h=l?u+d:u,f=r.createElement(Je,Ce()({},e,{cellRenderer:this._cellRendererBottomLeftGrid,className:this.props.classNameBottomLeftGrid,columnCount:n,deferredMeasurementCache:this._deferredMeasurementCacheBottomLeftGrid,height:c,onScroll:t?this._onScrollTop:void 0,ref:this._bottomLeftGridRef,rowCount:Math.max(0,i-o)+s,rowHeight:this._rowHeightBottomGrid,style:this._bottomLeftGridStyle,tabIndex:null,width:h}))
return l?r.createElement("div",{className:"BottomLeftGrid_ScrollWrapper",style:Ce()({},this._bottomLeftGridStyle,{height:c,width:u,overflowY:"hidden"})},f):f}},{key:"_renderBottomRightGrid",value:function(e){var t=e.columnCount,n=e.fixedColumnCount,o=e.fixedRowCount,i=e.rowCount,l=e.scrollToColumn,a=e.scrollToRow
return r.createElement(Je,Ce()({},e,{cellRenderer:this._cellRendererBottomRightGrid,className:this.props.classNameBottomRightGrid,columnCount:Math.max(0,t-n),columnWidth:this._columnWidthRightGrid,deferredMeasurementCache:this._deferredMeasurementCacheBottomRightGrid,height:this._getBottomGridHeight(e),onScroll:this._onScroll,onScrollbarPresenceChange:this._onScrollbarPresenceChange,ref:this._bottomRightGridRef,rowCount:Math.max(0,i-o),rowHeight:this._rowHeightBottomGrid,scrollToColumn:l-n,scrollToRow:a-o,style:this._bottomRightGridStyle,width:this._getRightGridWidth(e)}))}},{key:"_renderTopLeftGrid",value:function(e){var t=e.fixedColumnCount,n=e.fixedRowCount
return t&&n?r.createElement(Je,Ce()({},e,{className:this.props.classNameTopLeftGrid,columnCount:t,height:this._getTopGridHeight(e),ref:this._topLeftGridRef,rowCount:n,style:this._topLeftGridStyle,tabIndex:null,width:this._getLeftGridWidth(e)})):null}},{key:"_renderTopRightGrid",value:function(e){var t=e.columnCount,n=e.enableFixedRowScroll,o=e.fixedColumnCount,i=e.fixedRowCount,l=e.scrollLeft,a=e.hideTopRightGridScrollbar,s=this.state,c=s.showHorizontalScrollbar,u=s.scrollbarSize
if(!i)return null
var d=c?1:0,h=this._getTopGridHeight(e),f=this._getRightGridWidth(e),p=c?u:0,m=h,g=this._topRightGridStyle
a&&(m=h+p,g=Ce()({},this._topRightGridStyle,{left:0}))
var v=r.createElement(Je,Ce()({},e,{cellRenderer:this._cellRendererTopRightGrid,className:this.props.classNameTopRightGrid,columnCount:Math.max(0,t-o)+d,columnWidth:this._columnWidthRightGrid,deferredMeasurementCache:this._deferredMeasurementCacheTopRightGrid,height:m,onScroll:n?this._onScrollLeft:void 0,ref:this._topRightGridRef,rowCount:i,scrollLeft:l,style:g,tabIndex:null,width:f}))
return a?r.createElement("div",{className:"TopRightGrid_ScrollWrapper",style:Ce()({},this._topRightGridStyle,{height:h,width:f,overflowX:"hidden"})},v):v}}],[{key:"getDerivedStateFromProps",value:function(e,t){return e.scrollLeft!==t.scrollLeft||e.scrollTop!==t.scrollTop?{scrollLeft:null!=e.scrollLeft&&e.scrollLeft>=0?e.scrollLeft:t.scrollLeft,scrollTop:null!=e.scrollTop&&e.scrollTop>=0?e.scrollTop:t.scrollTop}:null}}]),t}(r.PureComponent)
Zt.defaultProps={classNameBottomLeftGrid:"",classNameBottomRightGrid:"",classNameTopLeftGrid:"",classNameTopRightGrid:"",enableFixedColumnScroll:!1,enableFixedRowScroll:!1,fixedColumnCount:0,fixedRowCount:0,scrollToColumn:-1,scrollToRow:-1,style:{},styleBottomLeftGrid:{},styleBottomRightGrid:{},styleTopLeftGrid:{},styleTopRightGrid:{},hideTopRightGridScrollbar:!1,hideBottomLeftGridScrollbar:!1}
var Jt=function(){var e=this
this.state={scrollLeft:0,scrollTop:0,scrollbarSize:0,showHorizontalScrollbar:!1,showVerticalScrollbar:!1},this._deferredInvalidateColumnIndex=null,this._deferredInvalidateRowIndex=null,this._bottomLeftGridRef=function(t){e._bottomLeftGrid=t},this._bottomRightGridRef=function(t){e._bottomRightGrid=t},this._cellRendererBottomLeftGrid=function(t){var n=t.rowIndex,o=Oe()(t,["rowIndex"]),i=e.props,l=i.cellRenderer,a=i.fixedRowCount
return n===i.rowCount-a?r.createElement("div",{key:o.key,style:Ce()({},o.style,{height:20})}):l(Ce()({},o,{parent:e,rowIndex:n+a}))},this._cellRendererBottomRightGrid=function(t){var n=t.columnIndex,r=t.rowIndex,o=Oe()(t,["columnIndex","rowIndex"]),i=e.props,l=i.cellRenderer,a=i.fixedColumnCount,s=i.fixedRowCount
return l(Ce()({},o,{columnIndex:n+a,parent:e,rowIndex:r+s}))},this._cellRendererTopRightGrid=function(t){var n=t.columnIndex,o=Oe()(t,["columnIndex"]),i=e.props,l=i.cellRenderer,a=i.columnCount,s=i.fixedColumnCount
return n===a-s?r.createElement("div",{key:o.key,style:Ce()({},o.style,{width:20})}):l(Ce()({},o,{columnIndex:n+s,parent:e}))},this._columnWidthRightGrid=function(t){var n=t.index,r=e.props,o=r.columnCount,i=r.fixedColumnCount,l=r.columnWidth,a=e.state,s=a.scrollbarSize
return a.showHorizontalScrollbar&&n===o-i?s:"function"==typeof l?l({index:n+i}):l},this._onScroll=function(t){var n=t.scrollLeft,r=t.scrollTop
e.setState({scrollLeft:n,scrollTop:r})
var o=e.props.onScroll
o&&o(t)},this._onScrollbarPresenceChange=function(t){var n=t.horizontal,r=t.size,o=t.vertical,i=e.state,l=i.showHorizontalScrollbar,a=i.showVerticalScrollbar
if(n!==l||o!==a){e.setState({scrollbarSize:r,showHorizontalScrollbar:n,showVerticalScrollbar:o})
var s=e.props.onScrollbarPresenceChange
"function"==typeof s&&s({horizontal:n,size:r,vertical:o})}},this._onScrollLeft=function(t){var n=t.scrollLeft
e._onScroll({scrollLeft:n,scrollTop:e.state.scrollTop})},this._onScrollTop=function(t){var n=t.scrollTop
e._onScroll({scrollTop:n,scrollLeft:e.state.scrollLeft})},this._rowHeightBottomGrid=function(t){var n=t.index,r=e.props,o=r.fixedRowCount,i=r.rowCount,l=r.rowHeight,a=e.state,s=a.scrollbarSize
return a.showVerticalScrollbar&&n===i-o?s:"function"==typeof l?l({index:n+o}):l},this._topLeftGridRef=function(t){e._topLeftGrid=t},this._topRightGridRef=function(t){e._topRightGrid=t}}
Zt.propTypes={},be(Zt)
var Qt=function(e){function t(e,n){ue()(this,t)
var r=pe()(this,(t.__proto__||se()(t)).call(this,e,n))
return r.state={clientHeight:0,clientWidth:0,scrollHeight:0,scrollLeft:0,scrollTop:0,scrollWidth:0},r._onScroll=r._onScroll.bind(r),r}return ge()(t,e),he()(t,[{key:"render",value:function(){var e=this.props.children,t=this.state,n=t.clientHeight,r=t.clientWidth,o=t.scrollHeight,i=t.scrollLeft,l=t.scrollTop,a=t.scrollWidth
return e({clientHeight:n,clientWidth:r,onScroll:this._onScroll,scrollHeight:o,scrollLeft:i,scrollTop:l,scrollWidth:a})}},{key:"_onScroll",value:function(e){var t=e.clientHeight,n=e.clientWidth,r=e.scrollHeight,o=e.scrollLeft,i=e.scrollTop,l=e.scrollWidth
this.setState({clientHeight:t,clientWidth:n,scrollHeight:r,scrollLeft:o,scrollTop:i,scrollWidth:l})}}]),t}(r.PureComponent)
Qt.propTypes={}
function en(e){var t=e.className,n=e.columns,o=e.style
return r.createElement("div",{className:t,role:"row",style:o},n)}en.propTypes=null
var tn={ASC:"ASC",DESC:"DESC"}
function nn(e){var t=e.sortDirection,n=Ee("ReactVirtualized__Table__sortableHeaderIcon",{"ReactVirtualized__Table__sortableHeaderIcon--ASC":t===tn.ASC,"ReactVirtualized__Table__sortableHeaderIcon--DESC":t===tn.DESC})
return r.createElement("svg",{className:n,width:18,height:18,viewBox:"0 0 24 24"},t===tn.ASC?r.createElement("path",{d:"M7 14l5-5 5 5z"}):r.createElement("path",{d:"M7 10l5 5 5-5z"}),r.createElement("path",{d:"M0 0h24v24H0z",fill:"none"}))}function rn(e){var t=e.dataKey,n=e.label,o=e.sortBy,i=e.sortDirection,l=o===t,a=[r.createElement("span",{className:"ReactVirtualized__Table__headerTruncatedText",key:"label",title:"string"==typeof n?n:null},n)]
return l&&a.push(r.createElement(nn,{key:"SortIndicator",sortDirection:i})),a}function on(e){var t=e.className,n=e.columns,o=e.index,i=e.key,l=e.onRowClick,a=e.onRowDoubleClick,s=e.onRowMouseOut,c=e.onRowMouseOver,u=e.onRowRightClick,d=e.rowData,h=e.style,f={"aria-rowindex":o+1}
return(l||a||s||c||u)&&(f["aria-label"]="row",f.tabIndex=0,l&&(f.onClick=function(e){return l({event:e,index:o,rowData:d})}),a&&(f.onDoubleClick=function(e){return a({event:e,index:o,rowData:d})}),s&&(f.onMouseOut=function(e){return s({event:e,index:o,rowData:d})}),c&&(f.onMouseOver=function(e){return c({event:e,index:o,rowData:d})}),u&&(f.onContextMenu=function(e){return u({event:e,index:o,rowData:d})})),r.createElement("div",Ce()({},f,{className:t,key:i,role:"row",style:h}),n)}nn.propTypes={},rn.propTypes=null,on.propTypes=null
var ln=function(e){function t(){return ue()(this,t),pe()(this,(t.__proto__||se()(t)).apply(this,arguments))}return ge()(t,e),t}(r.Component)
ln.defaultProps={cellDataGetter:function(e){var t=e.dataKey,n=e.rowData
return"function"==typeof n.get?n.get(t):n[t]},cellRenderer:function(e){var t=e.cellData
return null==t?"":String(t)},defaultSortDirection:tn.ASC,flexGrow:0,flexShrink:1,headerRenderer:rn,style:{}}
ln.propTypes={}
var an=function(e){function t(e){ue()(this,t)
var n=pe()(this,(t.__proto__||se()(t)).call(this,e))
return n.state={scrollbarWidth:0},n._createColumn=n._createColumn.bind(n),n._createRow=n._createRow.bind(n),n._onScroll=n._onScroll.bind(n),n._onSectionRendered=n._onSectionRendered.bind(n),n._setRef=n._setRef.bind(n),n}return ge()(t,e),he()(t,[{key:"forceUpdateGrid",value:function(){this.Grid&&this.Grid.forceUpdate()}},{key:"getOffsetForRow",value:function(e){var t=e.alignment,n=e.index
return this.Grid?this.Grid.getOffsetForCell({alignment:t,rowIndex:n}).scrollTop:0}},{key:"invalidateCellSizeAfterRender",value:function(e){var t=e.columnIndex,n=e.rowIndex
this.Grid&&this.Grid.invalidateCellSizeAfterRender({rowIndex:n,columnIndex:t})}},{key:"measureAllRows",value:function(){this.Grid&&this.Grid.measureAllCells()}},{key:"recomputeGridSize",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.columnIndex,n=void 0===t?0:t,r=e.rowIndex,o=void 0===r?0:r
this.Grid&&this.Grid.recomputeGridSize({rowIndex:o,columnIndex:n})}},{key:"recomputeRowHeights",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0
this.Grid&&this.Grid.recomputeGridSize({rowIndex:e})}},{key:"scrollToPosition",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0
this.Grid&&this.Grid.scrollToPosition({scrollTop:e})}},{key:"scrollToRow",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0
this.Grid&&this.Grid.scrollToCell({columnIndex:0,rowIndex:e})}},{key:"getScrollbarWidth",value:function(){if(this.Grid){var e=Object(ot.findDOMNode)(this.Grid),t=e.clientWidth||0
return(e.offsetWidth||0)-t}return 0}},{key:"componentDidMount",value:function(){this._setScrollbarWidth()}},{key:"componentDidUpdate",value:function(){this._setScrollbarWidth()}},{key:"render",value:function(){var e=this,t=this.props,n=t.children,o=t.className,i=t.disableHeader,l=t.gridClassName,a=t.gridStyle,s=t.headerHeight,c=t.headerRowRenderer,u=t.height,d=t.id,h=t.noRowsRenderer,f=t.rowClassName,p=t.rowStyle,m=t.scrollToIndex,g=t.style,v=t.width,_=this.state.scrollbarWidth,y=i?u:u-s,b="function"==typeof f?f({index:-1}):f,S="function"==typeof p?p({index:-1}):p
return this._cachedColumnStyles=[],r.Children.toArray(n).forEach((function(t,n){var r=e._getFlexStyleForColumn(t,t.props.style)
e._cachedColumnStyles[n]=Ce()({overflow:"hidden"},r)})),r.createElement("div",{"aria-label":this.props["aria-label"],"aria-labelledby":this.props["aria-labelledby"],"aria-colcount":r.Children.toArray(n).length,"aria-rowcount":this.props.rowCount,className:Ee("ReactVirtualized__Table",o),id:d,role:"grid",style:g},!i&&c({className:Ee("ReactVirtualized__Table__headerRow",b),columns:this._getHeaderColumns(),style:Ce()({height:s,overflow:"hidden",paddingRight:_,width:v},S)}),r.createElement(Je,Ce()({},this.props,{"aria-readonly":null,autoContainerWidth:!0,className:Ee("ReactVirtualized__Table__Grid",l),cellRenderer:this._createRow,columnWidth:v,columnCount:1,height:y,id:void 0,noContentRenderer:h,onScroll:this._onScroll,onSectionRendered:this._onSectionRendered,ref:this._setRef,role:"rowgroup",scrollbarWidth:_,scrollToRow:m,style:Ce()({},a,{overflowX:"hidden"})})))}},{key:"_createColumn",value:function(e){var t=e.column,n=e.columnIndex,o=e.isScrolling,i=e.parent,l=e.rowData,a=e.rowIndex,s=this.props.onColumnClick,c=t.props,u=c.cellDataGetter,d=c.cellRenderer,h=c.className,f=c.columnData,p=c.dataKey,m=c.id,g=d({cellData:u({columnData:f,dataKey:p,rowData:l}),columnData:f,columnIndex:n,dataKey:p,isScrolling:o,parent:i,rowData:l,rowIndex:a}),v=this._cachedColumnStyles[n],_="string"==typeof g?g:null
return r.createElement("div",{"aria-colindex":n+1,"aria-describedby":m,className:Ee("ReactVirtualized__Table__rowColumn",h),key:"Row"+a+"-Col"+n,onClick:function(e){s&&s({columnData:f,dataKey:p,event:e})},role:"gridcell",style:v,title:_},g)}},{key:"_createHeader",value:function(e){var t=e.column,n=e.index,o=this.props,i=o.headerClassName,l=o.headerStyle,a=o.onHeaderClick,s=o.sort,c=o.sortBy,u=o.sortDirection,d=t.props,h=d.columnData,f=d.dataKey,p=d.defaultSortDirection,m=d.disableSort,g=d.headerRenderer,v=d.id,_=d.label,y=!m&&s,b=Ee("ReactVirtualized__Table__headerColumn",i,t.props.headerClassName,{ReactVirtualized__Table__sortableHeaderColumn:y}),S=this._getFlexStyleForColumn(t,Ce()({},l,t.props.headerStyle)),w=g({columnData:h,dataKey:f,disableSort:m,label:_,sortBy:c,sortDirection:u}),x=void 0,C=void 0,T=void 0,E=void 0,R=void 0
if(y||a){var I=c!==f?p:u===tn.DESC?tn.ASC:tn.DESC,O=function(e){y&&s({defaultSortDirection:p,event:e,sortBy:f,sortDirection:I}),a&&a({columnData:h,dataKey:f,event:e})}
R=t.props["aria-label"]||_||f,E="none",T=0,x=O,C=function(e){"Enter"!==e.key&&" "!==e.key||O(e)}}return c===f&&(E=u===tn.ASC?"ascending":"descending"),r.createElement("div",{"aria-label":R,"aria-sort":E,className:b,id:v,key:"Header-Col"+n,onClick:x,onKeyDown:C,role:"columnheader",style:S,tabIndex:T},w)}},{key:"_createRow",value:function(e){var t=this,n=e.rowIndex,o=e.isScrolling,i=e.key,l=e.parent,a=e.style,s=this.props,c=s.children,u=s.onRowClick,d=s.onRowDoubleClick,h=s.onRowRightClick,f=s.onRowMouseOver,p=s.onRowMouseOut,m=s.rowClassName,g=s.rowGetter,v=s.rowRenderer,_=s.rowStyle,y=this.state.scrollbarWidth,b="function"==typeof m?m({index:n}):m,S="function"==typeof _?_({index:n}):_,w=g({index:n}),x=r.Children.toArray(c).map((function(e,r){return t._createColumn({column:e,columnIndex:r,isScrolling:o,parent:l,rowData:w,rowIndex:n,scrollbarWidth:y})})),C=Ee("ReactVirtualized__Table__row",b),T=Ce()({},a,{height:this._getRowHeight(n),overflow:"hidden",paddingRight:y},S)
return v({className:C,columns:x,index:n,isScrolling:o,key:i,onRowClick:u,onRowDoubleClick:d,onRowRightClick:h,onRowMouseOver:f,onRowMouseOut:p,rowData:w,style:T})}},{key:"_getFlexStyleForColumn",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=e.props.flexGrow+" "+e.props.flexShrink+" "+e.props.width+"px",r=Ce()({},t,{flex:n,msFlex:n,WebkitFlex:n})
return e.props.maxWidth&&(r.maxWidth=e.props.maxWidth),e.props.minWidth&&(r.minWidth=e.props.minWidth),r}},{key:"_getHeaderColumns",value:function(){var e=this,t=this.props,n=t.children
return(t.disableHeader?[]:r.Children.toArray(n)).map((function(t,n){return e._createHeader({column:t,index:n})}))}},{key:"_getRowHeight",value:function(e){var t=this.props.rowHeight
return"function"==typeof t?t({index:e}):t}},{key:"_onScroll",value:function(e){var t=e.clientHeight,n=e.scrollHeight,r=e.scrollTop;(0,this.props.onScroll)({clientHeight:t,scrollHeight:n,scrollTop:r})}},{key:"_onSectionRendered",value:function(e){var t=e.rowOverscanStartIndex,n=e.rowOverscanStopIndex,r=e.rowStartIndex,o=e.rowStopIndex;(0,this.props.onRowsRendered)({overscanStartIndex:t,overscanStopIndex:n,startIndex:r,stopIndex:o})}},{key:"_setRef",value:function(e){this.Grid=e}},{key:"_setScrollbarWidth",value:function(){var e=this.getScrollbarWidth()
this.setState({scrollbarWidth:e})}}]),t}(r.PureComponent)
an.defaultProps={disableHeader:!1,estimatedRowSize:30,headerHeight:0,headerStyle:{},noRowsRenderer:function(){return null},onRowsRendered:function(){return null},onScroll:function(){return null},overscanIndicesGetter:Qe,overscanRowCount:10,rowRenderer:on,headerRowRenderer:en,rowStyle:{},scrollToAlignment:"auto",scrollToIndex:-1,style:{}}
an.propTypes={}
var sn=[],cn=null,un=null
function dn(){un&&(un=null,document.body&&null!=cn&&(document.body.style.pointerEvents=cn),cn=null)}function hn(){dn(),sn.forEach((function(e){return e.__resetIsScrolling()}))}function fn(e){e.currentTarget===window&&null==cn&&document.body&&(cn=document.body.style.pointerEvents,document.body.style.pointerEvents="none"),function(){un&&qe(un)
var e=0
sn.forEach((function(t){e=Math.max(e,t.props.scrollingResetTimeInterval)})),un=Ye(hn,e)}(),sn.forEach((function(t){t.props.scrollElement===e.currentTarget&&t.__handleWindowScrollEvent()}))}function pn(e,t){sn.some((function(e){return e.props.scrollElement===t}))||t.addEventListener("scroll",fn),sn.push(e)}function mn(e,t){(sn=sn.filter((function(t){return t!==e}))).length||(t.removeEventListener("scroll",fn),un&&(qe(un),dn()))}var gn=function(e){return e===window},vn=function(e){return e.getBoundingClientRect()}
function _n(e,t){if(e){if(gn(e)){var n=window,r=n.innerHeight,o=n.innerWidth
return{height:"number"==typeof r?r:0,width:"number"==typeof o?o:0}}return vn(e)}return{height:t.serverHeight,width:t.serverWidth}}function yn(e){return gn(e)&&document.documentElement?{top:"scrollY"in window?window.scrollY:document.documentElement.scrollTop,left:"scrollX"in window?window.scrollX:document.documentElement.scrollLeft}:{top:e.scrollTop,left:e.scrollLeft}}var bn=function(){return"undefined"!=typeof window?window:void 0},Sn=function(e){function t(){var e,n,r,o
ue()(this,t)
for(var i=arguments.length,l=Array(i),a=0;a<i;a++)l[a]=arguments[a]
return n=r=pe()(this,(e=t.__proto__||se()(t)).call.apply(e,[this].concat(l))),r._window=bn(),r._isMounted=!1,r._positionFromTop=0,r._positionFromLeft=0,r.state=Ce()({},_n(r.props.scrollElement,r.props),{isScrolling:!1,scrollLeft:0,scrollTop:0}),r._registerChild=function(e){!e||e instanceof Element||console.warn("WindowScroller registerChild expects to be passed Element or null"),r._child=e,r.updatePosition()},r._onChildScroll=function(e){var t=e.scrollTop
if(r.state.scrollTop!==t){var n=r.props.scrollElement
n&&("function"==typeof n.scrollTo?n.scrollTo(0,t+r._positionFromTop):n.scrollTop=t+r._positionFromTop)}},r._registerResizeListener=function(e){e===window?window.addEventListener("resize",r._onResize,!1):r._detectElementResize.addResizeListener(e,r._onResize)},r._unregisterResizeListener=function(e){e===window?window.removeEventListener("resize",r._onResize,!1):e&&r._detectElementResize.removeResizeListener(e,r._onResize)},r._onResize=function(){r.updatePosition()},r.__handleWindowScrollEvent=function(){if(r._isMounted){var e=r.props.onScroll,t=r.props.scrollElement
if(t){var n=yn(t),o=Math.max(0,n.left-r._positionFromLeft),i=Math.max(0,n.top-r._positionFromTop)
r.setState({isScrolling:!0,scrollLeft:o,scrollTop:i}),e({scrollLeft:o,scrollTop:i})}}},r.__resetIsScrolling=function(){r.setState({isScrolling:!1})},o=n,pe()(r,o)}return ge()(t,e),he()(t,[{key:"updatePosition",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.props.scrollElement,t=this.props.onResize,n=this.state,r=n.height,o=n.width,i=this._child||ot.findDOMNode(this)
if(i instanceof Element&&e){var l=function(e,t){if(gn(t)&&document.documentElement){var n=document.documentElement,r=vn(e),o=vn(n)
return{top:r.top-o.top,left:r.left-o.left}}var i=yn(t),l=vn(e),a=vn(t)
return{top:l.top+i.top-a.top,left:l.left+i.left-a.left}}(i,e)
this._positionFromTop=l.top,this._positionFromLeft=l.left}var a=_n(e,this.props)
r===a.height&&o===a.width||(this.setState({height:a.height,width:a.width}),t({height:a.height,width:a.width}))}},{key:"componentDidMount",value:function(){var e=this.props.scrollElement
this._detectElementResize=Object(tt.a)(),this.updatePosition(e),e&&(pn(this,e),this._registerResizeListener(e)),this._isMounted=!0}},{key:"componentDidUpdate",value:function(e,t){var n=this.props.scrollElement,r=e.scrollElement
r!==n&&null!=r&&null!=n&&(this.updatePosition(n),mn(this,r),pn(this,n),this._unregisterResizeListener(r),this._registerResizeListener(n))}},{key:"componentWillUnmount",value:function(){var e=this.props.scrollElement
e&&(mn(this,e),this._unregisterResizeListener(e)),this._isMounted=!1}},{key:"render",value:function(){var e=this.props.children,t=this.state,n=t.isScrolling,r=t.scrollTop,o=t.scrollLeft,i=t.height,l=t.width
return e({onChildScroll:this._onChildScroll,registerChild:this._registerChild,height:i,isScrolling:n,scrollLeft:o,scrollTop:r,width:l})}}]),t}(r.PureComponent)
Sn.defaultProps={onResize:function(){},onScroll:function(){},scrollingResetTimeInterval:150,scrollElement:bn(),serverHeight:0,serverWidth:0},Sn.propTypes=null
var wn=n(173),xn=n.n(wn)
var Cn=({alert:e,rawMarketStatus:t})=>{const{t:n}=E(),{currentAccount:i,igCompany:l}=a(),[s,c]=Object(r.useState)(!1),{availableForTrade:u,displayPeriod:d,instrumentType:h,isBinary:f,isKnockout:p,isShare:m}=e.market,g="DFB"===d||"-"===d||f?"":d,v=e=>e?`market-status-${xn()(e)}`:"",y=(e=>{const{productCode:t}=e
return["IGISA","IGJISA","IGSTK","IGSIPP"].includes(t)})(i),b=_.MarketStatus.resolve({rawMarketStatus:t,instrumentType:h,isShare:m,availableForTrade:u,isShareDealing:y,isAmerican:"igus"===l}),S=`market-status cell-market-name_status ${v(b)}`
return o.a.createElement("div",{className:"cell-market-name_wrapper"},b&&o.a.createElement(ie.a,{attachment:"top left",targetAttachment:"bottom left",constraints:[{to:"scrollParent",attachment:"together"}],renderTarget:t=>o.a.createElement("span",{className:S,"data-testid":"market-status","data-for":`${e.id}`,ref:t,onMouseOver:()=>c(!0),onMouseOut:()=>c(!1)}),renderElement:e=>s&&o.a.createElement("div",{ref:e,className:"tooltip tooltip--default"},n(v(b)))}),o.a.createElement("strong",{className:"cell-market-name_name",title:e.market.instrumentName},e.market.instrumentName,p&&g&&o.a.createElement("span",{className:"cell-market-name_period text-muted"},g)),!p&&g&&o.a.createElement("span",{className:"cell-market-name_period text-muted"},g))},Tn=n(80),En=n.n(Tn)
function Rn(e,t){if(!Number.isFinite(+e))return+e
const[n,r=0]=`${e}`.split("e")
return+`${n}e${+r+t}`}function In(e,t){return Rn(Math.round(Rn(e,+t)),-t)}const On=(e,t,n,r)=>"+"===e?+t+n>r:+t-n<r
var kn=e=>{const{className:t,decimalPlaces:n,error:i,max:l=1/0,min:a=0,onClick:s,onKeyDown:c,onUpdate:u,step:d=1,value:h,...f}=e,[p,m]=Object(r.useState)(`${h||""}`)
Object(r.useEffect)((()=>{m(`${h||""}`)}),[h])
const g=a<0,v=Object(r.useMemo)((()=>n||(e=>(e.toString().split(".")[1]||"").length)(d)),[n,d]),_=Object(r.useMemo)((()=>{const e=(e=>{if("number"==typeof e&&!isFinite(e))return 1/0
const[t]=`${e}`.split(".")
return t.replace("-","").length})(l)
return e===1/0?new RegExp(`^${g?"-?":""}\\d*(\\.\\d{0,${v}})?$`):new RegExp(`^${g?"-?":""}\\d{0,${e}}(\\.\\d{0,${v}})?$`)}),[v,g,l]),y=Object(r.useRef)(null),b=()=>{const e=Math.min(+l,Rn(Rn(h||0,v)+Rn(+d,v),-v))
u(e),w()},S=()=>{const e=Math.max(+a,Rn(Rn(h||0,v)-Rn(+d,v),-v))
u(e),w()},w=()=>{var e
null==y||null===(e=y.current)||void 0===e||e.focus()},x=On("+",p,+d,+l),C=On("-",p,+d,+a)
return o.a.createElement("div",{className:"numeric-input-with-incrementors",onClick:s},o.a.createElement("input",Object.assign({autoComplete:"off",className:re()("numeric-input-with-incrementors_input form-control",t,{"form-control--danger":i}),inputMode:"numeric",type:"text",min:a,max:l,step:d,value:p,onChange:({target:e})=>{const t=e.value,n=t.endsWith(".")||t.includes(".")&&t.endsWith("0")||"-"===t
_.test(t)&&(!t||n||+t<=l)?(m(t),n||u(""===t?void 0:+t)):m(p)},onKeyDown:e=>{"ArrowDown"===e.key?S():"ArrowUp"===e.key&&b(),c&&c(e)}},f,{ref:y})),o.a.createElement("button",{className:re()("pulse-button numeric-input-with-incrementors_increment",{"numeric-input-with-incrementors_increment--disabled":x}),disabled:x||f.disabled,onClick:b,type:"button"},"+"),o.a.createElement("button",{className:re()("pulse-button numeric-input-with-incrementors_decrement",{"numeric-input-with-incrementors_decrement--disabled":C}),disabled:C||f.disabled,onClick:S,type:"button"},"-"),i)}
var Mn=({alert:e,hasError:t,isFocused:n,isShowingMicroTicket:i,isSuccessful:l,onActivate:a,onBlur:s,onShowMicroTicket:c,tetherRef:h,updateAlert:f})=>{const{t:p}=E(),m=Object(r.useRef)(null),[g,v]=Object(r.useState)(e.priceChange)
Object(r.useEffect)((()=>{n||t||v(e.priceChange)}),[e,n,t]),En()(m,n?e=>{i||(e.preventDefault(),b(),s())}:void 0,{capture:!0})
const{min:_,step:y}="PERCENT"===e.changeType?d:u,b=()=>{g!==e.priceChange&&f({priceChange:g||0},e)}
return o.a.createElement("div",{className:re()("cell-quick-edit inline-editor",{"inline-editor--active":n}),ref:m},o.a.createElement("div",{ref:h,className:"cell-quick-edit_wrapper"},o.a.createElement("div",{className:"cell-quick-edit_input cell-quick-edit_input--disguise cell-quick-edit_input--empty"},n&&o.a.createElement("button",{"aria-label":p("update"),className:re()("btn btn-grid cell-quick-edit_input_expand",{"btn-grid--visible":n}),onClick:c}),o.a.createElement("div",{className:re()("cell-quick-edit_input_level ig-grid_cell--editable",{"feedback--danger":t,"feedback--success":l,"ig-grid_cell--focused":n})},o.a.createElement(kn,{min:_,onClick:({target:e})=>{a(),e instanceof HTMLInputElement&&e.select()},onKeyDown:({key:t,target:n})=>{switch(t){case"Enter":return b(),void s()
case"Escape":return v(e.priceChange),void s()}},onUpdate:e=>{v(e)},step:y,value:g}))),o.a.createElement("div",{className:"cell-quick-edit_current-type-btn",onClick:c},p(e.changeType.toLowerCase()))))}
var zn=e=>null==e?void 0:e.toLowerCase().replace("_","-")
var An=({alert:e,columnVisibilityById:t,deleteAlert:n,focusedField:i,isSelected:l,onContextMenuClick:s,onFocus:c,onSelectAlert:u,style:d,tetherRef:h,transaction:f,updateAlert:p,validationErrorMessage:m})=>{const{t:v,formatFullDate:_}=E(),y=re()({"ig-grid_row":!0,"ig-grid_row--in-progress":f&&"IN_PROGRESS"===f.status,"ig-grid_row--selected":l}),[b,S]=Object(r.useState)(e.market.marketStatus),{currentAccountId:w}=a(),{subscribe:x,unsubscribe:C}=g()
Object(r.useEffect)((()=>{const t=x("MERGE",[`MARKET_V4:${w}:${e.market.epic}`],["MARKET_STATUS"],(e=>{S(e.MARKET_STATUS)}))
return()=>C(t)}),[e,w,x,C])
const T=e.triggeredTime?_(e.triggeredTime,"L LTS"):"-"
return o.a.createElement("li",{className:y,"data-testid":"alert",onContextMenu:t=>{s(t.nativeEvent,e),t.preventDefault()},style:d},f&&"FAILURE"===f.status&&o.a.createElement("div",{className:"ig-grid_row-notification feedback feedback--danger"},v("error-generic")),o.a.createElement("div",{className:"ig-grid_cell cell-market-name",onClick:()=>u(e)},o.a.createElement(Cn,{alert:e,rawMarketStatus:b})),o.a.createElement("div",{className:"ig-grid_cell alerts-move-by-cell"},o.a.createElement(Mn,{alert:e,hasError:!!m,isSuccessful:!!f&&"SUCCESS"===f.status&&"MOVE_BY"===f.key,isFocused:"MOVE_BY"===(null==i?void 0:i.field)&&(null==i?void 0:i.alert.id)===e.id,isShowingMicroTicket:"MOVE_BY"===(null==i?void 0:i.field)&&(null==i?void 0:i.alert.id)===e.id&&(null==i?void 0:i.isExpanded),onBlur:()=>{c(void 0)},onActivate:()=>{c({alert:e,field:"MOVE_BY",isExpanded:!1})},onShowMicroTicket:()=>{c({alert:e,field:"MOVE_BY",isExpanded:!0})},tetherRef:"MOVE_BY"===(null==i?void 0:i.field)?h:void 0,updateAlert:p}),m&&o.a.createElement("div",{className:"feedback_anchor feedback_anchor--danger feedback_anchor--under"},o.a.createElement("div",{className:"feedback feedback--danger nowrap"},o.a.createElement("ul",{className:"list-plain"},o.a.createElement("li",null,m))))),o.a.createElement("div",{className:re()("ig-grid_cell alerts-time-frame-cell alerts-dropdown-menu ig-grid_cell--editable",{"feedback--success":f&&"SUCCESS"===f.status&&"TIME_FRAME"===f.key}),onClick:()=>{c({alert:e,field:"TIME_FRAME",isExpanded:!0})},ref:"TIME_FRAME"===(null==i?void 0:i.field)?h:void 0},v(zn(e.timePeriod))),t.message&&o.a.createElement("div",{className:"ig-grid_cell cell-message text-nowrap",onClick:()=>u(e),title:e.message},e.message?e.message:"-"),t.triggered&&o.a.createElement("div",{className:"ig-grid_cell cell-last-triggered text-nowrap",title:T,onClick:()=>u(e)},T),o.a.createElement("div",{className:"ig-grid_cell cell-delete text-nowrap","data-automation":"delete",title:v("delete")},o.a.createElement("button",{className:"btn btn-grid delete",onClick:t=>{n(e),t.stopPropagation()}},v("delete"))))},Pn=n(192),Ln=n.n(Pn)
var Nn=({alert:e,onDismiss:t,updateAlert:n,validationErrorMessage:i})=>{const{t:l}=E(),[a,s]=Object(r.useState)(!1),[c,h]=Object(r.useState)(e.changeType),[f,p]=Object(r.useState)(e.priceChange),m=()=>{f===e.priceChange&&c===e.changeType||n({priceChange:f||0,changeType:c},e)},{min:g,step:v}="PERCENT"===c?d:u
return o.a.createElement("div",{className:"micro-ticket ig-alerts-move-by-editor container level-editor level-editor-alert-price-change","data-testid":"move-by-micro-ticket"},o.a.createElement("form",{className:"ticket-form ticket-form--padded row form-overlay",onClick:()=>a&&s(!1),onSubmit:e=>{e.preventDefault(),m()}},o.a.createElement("section",{className:"ig-alerts_price-change-field form-group form-group--inline no-gutter indicative-field"},o.a.createElement("div",{className:"col-4"},o.a.createElement("label",null,l("moves-by-micro-ticket.change"))),o.a.createElement("div",{className:"col-4"},o.a.createElement(kn,{autoFocus:!0,className:re()({"feedback--warn":!!i}),min:g,onFocus:({target:e})=>e.select(),onKeyDown:({key:e})=>{switch(e){case"Enter":return void m()
case"Escape":return void t()}},onUpdate:e=>{p(e)},step:v,value:f}),i&&o.a.createElement("div",{className:"feedback_anchor feedback_anchor--warn feedback_anchor--under"},o.a.createElement("div",{className:"feedback feedback--warn nowrap"},o.a.createElement("ul",{className:"list-plain"},o.a.createElement("li",null,i))))),o.a.createElement("div",{className:"col-4 col-padding-xs"},o.a.createElement("div",{className:"help-block"},o.a.createElement("div",{className:"ig-dropdown-select_control",onClick:()=>s(!0)},o.a.createElement("span",{className:"ig-dropdown-select_control_text","data-automation":"alerts-change-type"},l(`moves-by-micro-ticket.${c.toLowerCase()}`)),o.a.createElement("div",{className:"ig-dropdown-select_control_arrow"}))),a&&o.a.createElement("div",{className:"alert-type-dropdown ember-basic-dropdown-content basic-dropdown_content ig-dropdown-select-content ember-basic-dropdown-content--left ember-basic-dropdown-content--below ember-basic-dropdown--transitioned-in"},o.a.createElement("ul",null,["PERCENT","POINTS"].map((e=>o.a.createElement("li",{className:re()({"is-selected":e===c}),key:e,onClick:()=>{const{min:t,precision:n}="PERCENT"===e?d:u
f&&p(Math.max(Ln()(f,n),t)),h(e)}},o.a.createElement("div",{className:"item"},l(`moves-by-micro-ticket.${e.toLowerCase()}`))))))))),o.a.createElement("div",{className:"form-group--inline no-gutter indicative-row"},o.a.createElement("div",{className:"col-offset-4 col-8"},o.a.createElement("input",{"data-automation":"micro-ticket-submit",className:"btn-primary",type:"submit",value:l("update")})))))},Dn=function(){const[e,t]=Object(r.useState)(0),[n,o]=Object(r.useState)(0)
return[e,n,({target:e})=>{e instanceof HTMLDivElement&&"grid"===e.getAttribute("role")&&t(e.scrollLeft)},({vertical:e,size:t})=>o(e?t:0)]},jn=n(82),Gn=n.n(jn)
var Fn=({alerts:e,clearValidationError:t,columnVisibilityById:n,deleteAlert:i,focusedField:l,minWidth:a,onContextMenuClick:s,onFocusField:c,onSelectAlert:u,selectedAlertId:d,transactions:h,toggleColumn:f,updateAlert:p,validationError:m})=>{const{t:g}=E(),v=re()({"cell-market-name":!0,"cell-market-name-header":!0,"ig-grid_header-item":!0,"ig-grid_header-item--responsive":!0,"ig-grid_header-item--pad-left":!0}),[y,b]=function(e={}){const t=Object(r.useRef)(null),n=Object(r.useRef)()
return Object(r.useEffect)((()=>()=>{n.current&&n.current.destroy()}),[]),[r=>{if(!r)return
const o={attachment:"top left",constraints:[{to:"scrollParent",attachment:"together"}],element:t.current,target:r,targetAttachment:"bottom left",...e}
n.current?n.current.setOptions(o):n.current=new Gn.a(o)},t]}(),[S,w,x,C]=Dn(),T=Object(r.useCallback)(((e,t)=>{p(e,t)}),[p]),R=l&&l.isExpanded
function I({key:t,style:r,index:a}){const f=e[a],p=h[f.id],g=(null==l?void 0:l.alert.id)===f.id,v=m&&m.alert.id===f.id&&!R?m.message:void 0
return o.a.createElement(An,{alert:f,columnVisibilityById:n,deleteAlert:i,focusedField:g?l:void 0,isSelected:d===f.id,key:t,onContextMenuClick:s,onFocus:c,onSelectAlert:u,tetherRef:g?y:void 0,style:r,transaction:p,updateAlert:T,validationErrorMessage:v})}return Object(r.useEffect)((()=>{if(m)return document.addEventListener("mousedown",t,{capture:!0}),()=>{document.removeEventListener("mousedown",t,{capture:!0})}})),En()(b,(null==l?void 0:l.isExpanded)?e=>{e.preventDefault(),c(void 0)}:void 0,{capture:!0}),o.a.createElement("div",{className:"alerts-grid ig-grid"},o.a.createElement("div",{className:"alerts-grid_header ig-grid_header",style:{transform:`translateX(-${S}px)`,marginRight:`${w+4}px`}},f&&o.a.createElement(le,{onClick:({target:e})=>{e instanceof HTMLDivElement&&e.dataset.key&&f(e.dataset.key)}},o.a.createElement(le.Option,{disabled:!0},g("market")),o.a.createElement(le.Option,{disabled:!0},g("moves-by")),o.a.createElement(le.Option,{disabled:!0},g("time-frame")),o.a.createElement(le.Option,{visible:n.message,"data-key":"message"},g("message")),o.a.createElement(le.Option,{visible:n.triggered,"data-key":"triggered"},g("last-triggered"))),o.a.createElement("div",{className:v},o.a.createElement("span",{className:"column-label"},g("market"))),o.a.createElement("div",{className:"ig-grid_header-item cell-header-alerts-moves-by-change alerts-move-by-cell"},o.a.createElement("span",{className:"column-label"},g("moves-by"))),o.a.createElement("div",{className:"ig-grid_header-item alerts-time-frame-cell"},o.a.createElement("span",{className:"column-label"},g("time-frame"))),n.message&&o.a.createElement("div",{className:"ig-grid_header-item cell-message"},o.a.createElement("span",{className:"column-label"},g("message"))),n.triggered&&o.a.createElement("div",{className:"ig-grid_header-item cell-last-triggered"},o.a.createElement("span",{className:"column-label"},g("last-triggered"))),o.a.createElement("div",{className:"ig-grid_header-item cell-delete"})),o.a.createElement("div",{className:"alerts-grid_body ig-grid_body",onScroll:x},o.a.createElement(rt,null,(({height:t,width:n})=>o.a.createElement(Ct,{containerStyle:{minHeight:"100%",minWidth:a},height:t,onScrollbarPresenceChange:C,rowCount:e.length,rowHeight:24,rowRenderer:I,style:{overflowX:"auto",paddingRight:"4px"},width:n}))),it.a.createPortal(o.a.createElement("div",{ref:b},function(e,t,n,r,i,l){if(!i||!i.isExpanded)return
const a=i.alert
switch(i.field){case"MOVE_BY":const i=l&&l.alert.id===a.id?l.message:void 0
return o.a.createElement(Nn,{alert:a,onDismiss:()=>{r(),n(void 0)},updateAlert:(e,n)=>t(e,n),validationErrorMessage:i})
case"TIME_FRAME":return o.a.createElement("div",{className:"context-menu_container","data-testid":"context-menu"},Object.values(_.AlertEnums.TimePeriod).map((n=>{const r=e(zn(n))
return o.a.createElement("div",{className:"context-menu_item-group",key:n},o.a.createElement("div",{className:re()("context-menu_item",{"context-menu_item--selected":a.timePeriod===n}),onClick:e=>{t({timePeriod:n},a),e.stopPropagation()},title:r},o.a.createElement("div",{className:"context-menu_item-content"},o.a.createElement("span",{className:"context-menu_label"},r))))})))}return o.a.createElement(o.a.Fragment,null)}(g,p,c,t,l,m)),document.body)))}
const Wn="price-tick--down",Hn=`${Wn}-2`,Un="price-tick--up",Bn=`${Un}-2`
var Vn=o.a.memo((({className:e,price:t=0})=>{const n=function(e){const t=Object(r.useRef)()
return Object(r.useEffect)((()=>{t.current=e})),t.current}(t),i=Object(r.useRef)("")
let l=""
return n&&(t>n?l=i.current===Un?Bn:Un:t<n&&(l=i.current===Wn?Hn:Wn),i.current=l),o.a.createElement("span",{className:re()("price-tick",l,e)},t)}))
var $n=({alert:e,columnVisibilityById:t,deleteAlert:n,focusedField:i,isSelected:l,onContextMenuClick:s,onFocus:c,onSelectAlert:u,style:d,tetherRef:h,transaction:f,updateAlert:p})=>{const{t:m,formatFullDate:v}=E(),{market:_}=e,y=In(e.level/(_.scalingFactor||1),_.decimalPlacesFactor),[b,S]=Object(r.useState)(y)
Object(r.useEffect)((()=>S(y)),[y])
const[w,x]=Object(r.useState)(e.latest),[C,T]=Object(r.useState)(e.market.marketStatus),R=Object(r.useRef)(null),I="TRIGGERED"===e.status,O=I?v(e.timestamp,"L LTS"):"-",k=(null==i?void 0:i.alert.id)===e.id,{currentAccountId:M}=a(),{subscribe:z,unsubscribe:A}=g()
Object(r.useEffect)((()=>{const t=e.marketAttribute.replace("_PRICE",""),n=[t,"MARKET_STATUS"],r=z("MERGE",[`MARKET_V4:${M}:${e.market.epic}`],n,(e=>{t in e&&x(e[t]),"MARKET_STATUS"in e&&T(e.MARKET_STATUS)}))
return()=>A(r)}),[e,M,z,A])
const P=()=>{if(!b)return void S(y)
const t=In(b*(_.scalingFactor||1),_.decimalPlacesFactor)
e.level!==t?p({level:t},e):S(y)}
return En()(R,k?e=>{e.preventDefault(),P(),c(void 0)}:void 0,{capture:!0}),o.a.createElement("li",{className:re()("ig-grid_row",{"ig-grid_row--in-progress":f&&"IN_PROGRESS"===f.status,"ig-grid_row--selected":l,"alert--triggered ":I}),"data-testid":"alert",onContextMenu:t=>{s(t.nativeEvent,e),t.preventDefault()},style:d},f&&"FAILURE"===f.status&&o.a.createElement("div",{className:"ig-grid_row-notification feedback feedback--danger"},m("error-generic")),o.a.createElement("div",{className:"ig-grid_cell cell-market-name",onClick:t=>u(e)},o.a.createElement(Cn,{alert:e,rawMarketStatus:C})),o.a.createElement("div",{className:"alerts-level-cell ig-grid_cell"},o.a.createElement("div",{className:re()("cell-quick-edit cell-quick-edit_input_level ig-grid_cell--editable ig-grid_cell--editable-disguise",{"feedback--success":f&&"SUCCESS"===f.status,"ig-grid_cell--focused":k}),ref:R},o.a.createElement(kn,{disabled:I,decimalPlaces:_.decimalPlacesFactor,onClick:({target:t})=>{I||(c({alert:e,field:"LEVEL",isExpanded:!1}),t instanceof HTMLInputElement&&t.select())},onKeyDown:({key:e,target:t})=>{switch(e){case"Enter":return P(),void(t instanceof HTMLInputElement&&t.blur())
case"Escape":return S(y),c(void 0),void(t instanceof HTMLInputElement&&t.blur())}},onUpdate:e=>{S(e)},value:b,step:1/(e.market.scalingFactor||1)}))),t.latest&&o.a.createElement(Vn,{className:"ig-grid_cell alerts-latest-cell",price:w}),t.message&&o.a.createElement("div",{className:"ig-grid_cell cell-message text-nowrap",onClick:t=>u(e),title:e.message},e.message?e.message:"-"),t.triggered&&o.a.createElement("div",{className:"ig-grid_cell cell-last-triggered text-nowrap",title:O,onClick:t=>u(e)},O),o.a.createElement("div",{className:"ig-grid_cell cell-delete text-nowrap","data-automation":"delete",title:m("delete")},o.a.createElement("button",{className:"btn btn-grid delete",onClick:t=>{n(e),t.stopPropagation()}},m("delete"))))}
var qn=({alerts:e,columnVisibilityById:t,deleteAlert:n,focusedField:i,minWidth:l,onContextMenuClick:a,onFocusField:s,onSelectAlert:c,selectedAlertId:u,transactions:d,toggleColumn:h,updateAlert:f})=>{const{t:p}=E(),m=re()({"cell-market-name":!0,"cell-market-name-header":!0,"ig-grid_header-item":!0,"ig-grid_header-item--responsive":!0,"ig-grid_header-item--pad-left":!0}),[g,v,_,y]=Dn(),b=Object(r.useCallback)(((e,t)=>{f(e,t)}),[f])
function S({key:r,style:l,index:h}){const f=e[h],p=d[f.id],m=(null==i?void 0:i.alert.id)===f.id
return o.a.createElement($n,{alert:f,columnVisibilityById:t,deleteAlert:n,focusedField:m?i:void 0,isSelected:u===f.id,key:r,onContextMenuClick:a,onFocus:s,onSelectAlert:c,style:l,transaction:p,updateAlert:b})}return o.a.createElement("div",{className:"alerts-grid ig-grid"},o.a.createElement("div",{className:"alerts-grid_header ig-grid_header",style:{transform:`translateX(-${g}px)`,marginRight:2*v+"px"}},h&&o.a.createElement(le,{onClick:({target:e})=>{e instanceof HTMLDivElement&&e.dataset.key&&h(e.dataset.key)}},o.a.createElement(le.Option,{disabled:!0},p("market")),o.a.createElement(le.Option,{disabled:!0},p("level")),o.a.createElement(le.Option,{visible:t.latest,"data-key":"latest"},p("latest-price")),o.a.createElement(le.Option,{visible:t.message,"data-key":"message"},p("message")),o.a.createElement(le.Option,{visible:t.triggered,"data-key":"triggered"},p("triggered"))),o.a.createElement("div",{className:m},o.a.createElement("span",{className:"column-label"},p("market"))),o.a.createElement("div",{className:"ig-grid_header-item alerts-level-cell"},o.a.createElement("span",{className:"column-label"},p("level"))),t.latest&&o.a.createElement("div",{className:"ig-grid_header-item alerts-latest-cell"},o.a.createElement("span",{className:"column-label"},p("latest-price"))),t.message&&o.a.createElement("div",{className:"ig-grid_header-item cell-message"},o.a.createElement("span",{className:"column-label"},p("message"))),t.triggered&&o.a.createElement("div",{className:"ig-grid_header-item cell-last-triggered"},o.a.createElement("span",{className:"column-label"},p("triggered"))),o.a.createElement("div",{className:"ig-grid_header-item cell-delete"})),o.a.createElement("div",{className:"alerts-grid_body ig-grid_body",onScroll:_},o.a.createElement(rt,null,(({height:t,width:n})=>o.a.createElement(Ct,{containerStyle:{minWidth:l},height:t,onScrollbarPresenceChange:y,rowCount:e.length,rowHeight:24,rowRenderer:S,style:{overflowX:"auto",paddingRight:`${v}px`},width:n})))))}
var Yn=({alert:e,columnVisibilityById:t,deleteAlert:n,isSelected:i,onContextMenuClick:l,onSelectAlert:s,style:c,transaction:u})=>{var d
const{t:h,formatFullDate:f}=E(),{market:p}=e,[m,v]=Object(r.useState)(p.marketStatus),_=null===(d=e.status)||void 0===d?void 0:d.includes("TRIGGERED"),y=_?f(e.timestamp,"L LTS"):"-",{currentAccountId:b}=a(),{subscribe:S,unsubscribe:w}=g()
Object(r.useEffect)((()=>{const t=S("MERGE",[`MARKET_V4:${b}:${e.alertTypeData.epic}`],["MARKET_STATUS"],(e=>{v(e.MARKET_STATUS)}))
return()=>w(t)}),[e,b,S,w])
const x=h(e.alertTypeData.logicalGroup),{conditionMessage:C}=e.alertTypeData,T=C.replace(/\n(?!$)/g,`\n${x} `),R=h("alert-types").split("|"),I=C.split("\n").map(((e,t)=>{const n=R.find((t=>e.includes(t)))
return e&&o.a.createElement("div",{key:t},n&&o.a.createElement("strong",null,t>0&&x," ",n)," ",n?e.replace(n,""):e)}))
return o.a.createElement("li",{className:re()("ig-grid_row",{"ig-grid_row--in-progress":u&&"IN_PROGRESS"===u.status,"ig-grid_row--selected":i,"alert--triggered":_&&!e.isRecursive}),"data-testid":"alert",onClick:t=>s(e),onContextMenu:t=>{l(t.nativeEvent,e),t.preventDefault()},style:c},o.a.createElement("div",{className:"ig-grid_cell cell-market-name cell-market-name--narrow"},o.a.createElement(Cn,{alert:e,rawMarketStatus:m})),o.a.createElement("div",{className:"ig-grid_cell cell-resolution"},h(`resolution-type.${e.alertTypeData.resolution}`)),o.a.createElement("div",{className:"ig-grid_cell cell-price-resolution"},h(e.alertTypeData.priceType.toLowerCase())),o.a.createElement("div",{className:"ig-grid_cell cell-trigger",title:T},I),t.message&&o.a.createElement("div",{className:"ig-grid_cell cell-message text-nowrap",title:e.message},e.message||"-"),t.triggered&&o.a.createElement("div",{className:"ig-grid_cell cell-last-triggered text-nowrap",title:y},y),o.a.createElement("div",{className:"ig-grid_cell cell-delete text-nowrap","data-automation":"delete",title:h("delete")},o.a.createElement("button",{className:"btn btn-grid delete",onClick:t=>{n(e),t.stopPropagation()}},h("delete"))))}
var Kn=({alerts:e,columnVisibilityById:t,deleteAlert:n,minWidth:r,onContextMenuClick:i,onSelectAlert:l,selectedAlertId:a,transactions:s,toggleColumn:c})=>{const{t:u}=E(),[d,h,f,p]=Dn()
function m({key:r,style:c,index:u}){const d=e[u],h=s[d.id]
return o.a.createElement(Yn,{alert:d,columnVisibilityById:t,deleteAlert:n,isSelected:a===d.id,key:r,onContextMenuClick:i,onSelectAlert:l,style:c,transaction:h})}return o.a.createElement("div",{className:"alerts-grid ig-grid"},o.a.createElement("div",{className:"alerts-grid_header ig-grid_header",style:{transform:`translateX(-${d}px)`,marginRight:2*h+"px"}},c&&o.a.createElement(le,{onClick:({target:e})=>{e instanceof HTMLDivElement&&e.dataset.key&&c(e.dataset.key)}},o.a.createElement(le.Option,{disabled:!0},u("market")),o.a.createElement(le.Option,{disabled:!0},u("resolution")),o.a.createElement(le.Option,{disabled:!0},u("price")),o.a.createElement(le.Option,{disabled:!0},u("trigger")),o.a.createElement(le.Option,{visible:t.message,"data-key":"message"},u("message")),o.a.createElement(le.Option,{visible:t.triggered,"data-key":"triggered"},u("last-triggered"))),o.a.createElement("div",{className:re()("cell-market-name cell-market-name--narrow cell-market-name-header ig-grid_header-item ig-grid_header-item--responsive",{"ig-grid_header-item--pad-left":!0})},o.a.createElement("span",{className:"column-label"},u("market"))),o.a.createElement("div",{className:"ig-grid_header-item cell-resolution"},o.a.createElement("span",{className:"column-label"},u("resolution"))),o.a.createElement("div",{className:"ig-grid_header-item cell-price-resolution"},o.a.createElement("span",{className:"column-label"},u("price"))),o.a.createElement("div",{className:"ig-grid_header-item cell-trigger"},o.a.createElement("span",{className:"column-label"},u("trigger"))),t.message&&o.a.createElement("div",{className:"ig-grid_header-item cell-message"},o.a.createElement("span",{className:"column-label"},u("message"))),t.triggered&&o.a.createElement("div",{className:"ig-grid_header-item cell-last-triggered"},o.a.createElement("span",{className:"column-label"},u("last-triggered"))),o.a.createElement("div",{className:"ig-grid_header-item cell-delete"})),o.a.createElement("div",{className:"alerts-grid_body ig-grid_body",onScroll:f},o.a.createElement(rt,null,(({height:t,width:n})=>o.a.createElement(Ct,{containerStyle:{minWidth:r},height:t,onScrollbarPresenceChange:p,rowCount:e.length,rowHeight:({index:t})=>24*e[t].alertTypeData.conditions.length,rowRenderer:m,style:{overflowX:"auto",paddingRight:`${h}px`},width:n})))))}
var Xn=({alertService:e,alertType:t,columnVisibility:n,onActiveTabChange:i,onContextMenuClick:l,onFirstContentRender:a,onSelectAlert:s,onVisibleColumnsChanged:c,selectedAlertId:u})=>{const{t:d}=E(),{data:h,deleteAlert:f,dispatch:p,error:m,focusedField:g,isLoading:v,transactions:_,updateAlert:y,validationError:b}=te(e);(function(e,t){const[n,o]=Object(r.useState)(!1)
Object(r.useLayoutEffect)((()=>{!e||t||n||(o(!0),e())}),[t,n,e])})(a,v)
const S=Object(r.useMemo)((()=>{const e=t===Q.PriceChange?{message:!0,latest:!1,triggered:!0}:{message:!0,latest:!0,triggered:!0}
return n?n.reduce(((e,{id:t,isVisible:n})=>(e[t]=n,e)),e):e}),[t,n]),w=c&&(e=>{c(Object.entries(S).map((([t,n])=>({id:t,isVisible:t===e?!n:n}))))})
return o.a.createElement("section",{className:"alerts"},o.a.createElement("div",{className:"alerts-management_tabs"},o.a.createElement("ul",{className:"tabs-nav tabs-nav--align-left"},o.a.createElement("li",{className:re()({"tabs-nav_tab":!0,"tabs-nav_tab--active":t===Q.PriceChange}),"data-automation":Q.PriceChange,onClick:()=>{i(Q.PriceChange)}},o.a.createElement("span",{className:"tabs-nav_tab-text"},d("price-change"))),o.a.createElement("li",{className:re()({"tabs-nav_tab":!0,"tabs-nav_tab--active":t===Q.PriceLevel}),"data-automation":Q.PriceLevel,onClick:()=>{i(Q.PriceLevel)}},o.a.createElement("span",{className:"tabs-nav_tab-text"},d("price-level"))),o.a.createElement("li",{className:re()({"tabs-nav_tab":!0,"tabs-nav_tab--active":t===Q.Indicator}),"data-automation":Q.Indicator,onClick:()=>{i(Q.Indicator)}},o.a.createElement("span",{className:"tabs-nav_tab-text"},d("indicator"))))),v?o.a.createElement(o.a.Fragment,null):m?o.a.createElement("p",{className:"alerts-grid_empty","data-testid":"no-records-message"},d("unavailable-error-message")):h.length?function(e){return!!e.length&&"changeType"in e[0]}(h)?o.a.createElement(Fn,{alerts:h,clearValidationError:()=>p({type:"CLEAR_VALIDATION_ERROR"}),columnVisibilityById:S,deleteAlert:f,focusedField:g,minWidth:"640px",onContextMenuClick:l,onFocusField:e=>p({type:"FOCUS_FIELD",field:e}),onSelectAlert:s,selectedAlertId:u,transactions:_,toggleColumn:w,updateAlert:y,validationError:b}):function(e){return!!e.length&&"condition"in e[0]}(h)?o.a.createElement(qn,{alerts:h,columnVisibilityById:S,deleteAlert:f,focusedField:g,minWidth:"640px",onContextMenuClick:l,onFocusField:e=>p({type:"FOCUS_FIELD",field:e}),onSelectAlert:s,selectedAlertId:u,transactions:_,toggleColumn:w,updateAlert:y,validationError:b}):ee(h)?o.a.createElement(Kn,{alerts:h,columnVisibilityById:S,deleteAlert:f,minWidth:"780px",onContextMenuClick:l,onSelectAlert:s,selectedAlertId:u,transactions:_,toggleColumn:w,validationError:b}):o.a.createElement(o.a.Fragment,null):o.a.createElement("p",{className:"ig-grid_empty","data-automation":"no-records-message"},d("no-alerts-set")))},Zn=n(197)
n.n(Zn).a.use()
t.default=e=>{const t=function(e,t){switch(e){case Q.PriceChange:return t.alertPriceChangeService
case Q.PriceLevel:return t.alertPriceLevelService
case Q.Indicator:return t.alertIndicatorService}}(e.alertType,e.alertServices)
return o.a.createElement(l,e,o.a.createElement(T,{translations:e.translations,clientLocale:e.sessionData.clientLocale,timezoneOffset:e.sessionData.timezoneOffset},o.a.createElement(v,{isIndependent:e.isIndependent,apiHost:e.apiHost,cst:e.cst,accountId:e.sessionData.currentAccountId,lightstreamerService:e.lightstreamerService},o.a.createElement(Xn,{alertService:t,alertType:e.alertType,columnVisibility:e.columnVisibility,onActiveTabChange:e.onActiveTabChange,onContextMenuClick:e.onContextMenuClick,onFirstContentRender:e.onFirstContentRender,onSelectAlert:e.onSelectAlert,onVisibleColumnsChanged:e.onVisibleColumnsChanged,selectedAlertId:e.selectedAlertId}))))}}])])
