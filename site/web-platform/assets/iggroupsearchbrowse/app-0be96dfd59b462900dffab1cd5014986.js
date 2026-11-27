(this["webpackJsonp@iggroup/search-browse"]=this["webpackJsonp@iggroup/search-browse"]||[]).push([[16],Array(25).concat([function(e,t,r){var n=r(50),a="object"==typeof self&&self&&self.Object===Object&&self,o=n||a||Function("return this")()
e.exports=o},function(e,t){var r=Array.isArray
e.exports=r},function(e,t,r){var n

;/*!
  Copyright (c) 2017 Jed Watson.
  Licensed under the MIT License (MIT), see
  http://jedwatson.github.io/classnames
*/(function(){"use strict"
var r={}.hasOwnProperty
function a(){for(var e=[],t=0;t<arguments.length;t++){var n=arguments[t]
if(n){var o=typeof n
if("string"===o||"number"===o)e.push(n)
else if(Array.isArray(n)&&n.length){var s=a.apply(null,n)
s&&e.push(s)}else if("object"===o)for(var i in n)r.call(n,i)&&n[i]&&e.push(i)}}return e.join(" ")}e.exports?(a.default=a,e.exports=a):void 0===(n=function(){return a}.apply(t,[]))||(e.exports=n)})()},function(e,t,r){var n=r(93),a=r(96)
e.exports=function(e,t){var r=a(e,t)
return n(r)?r:void 0}},,function(e,t,r){var n=r(32),a=r(84),o=r(85),s=n?n.toStringTag:void 0
e.exports=function(e){return null==e?void 0===e?"[object Undefined]":"[object Null]":s&&s in Object(e)?a(e):o(e)}},function(e,t){e.exports=function(e){return null!=e&&"object"==typeof e}},function(e,t,r){var n=r(25).Symbol
e.exports=n},function(e,t,r){var n=r(119),a=r(120),o=r(121),s=r(122),i=r(123)
function c(e){var t=-1,r=null==e?0:e.length
for(this.clear();++t<r;){var n=e[t]
this.set(n[0],n[1])}}c.prototype.clear=n,c.prototype.delete=a,c.prototype.get=o,c.prototype.has=s,c.prototype.set=i,e.exports=c},function(e,t,r){var n=r(60)
e.exports=function(e,t){for(var r=e.length;r--;)if(n(e[r][0],t))return r
return-1}},function(e,t,r){var n=r(28)(Object,"create")
e.exports=n},function(e,t,r){var n=r(137)
e.exports=function(e,t){var r=e.__data__
return n(t)?r["string"==typeof t?"string":"hash"]:r.map}},function(e,t,r){var n=r(42)
e.exports=function(e){if("string"==typeof e||n(e))return e
var t=e+""
return"0"==t&&1/e==-Infinity?"-0":t}},function(e,t,r){"use strict";(function(e){var n=r(0),a=function(){function e(e,t){for(var r=0;r<t.length;r++){var n=t[r]
n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}return function(t,r,n){return r&&e(t.prototype,r),n&&e(t,n),t}}(),o=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]
for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},s=function(e,t){if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called")
return!t||"object"!=typeof t&&"function"!=typeof t?e:t},i=function(e,t){if(Array.isArray(e))return e
if(Symbol.iterator in Object(e))return function(e,t){var r=[],n=!0,a=!1,o=void 0
try{for(var s,i=e[Symbol.iterator]();!(n=(s=i.next()).done)&&(r.push(s.value),!t||r.length!==t);n=!0);}catch(c){a=!0,o=c}finally{try{!n&&i.return&&i.return()}finally{if(a)throw o}}return r}(e,t)
throw new TypeError("Invalid attempt to destructure non-iterable instance")},c=void 0
c="undefined"!=typeof window?window:"undefined"!=typeof self?self:e
var l=null,u=null,p=c.clearTimeout,f=c.setTimeout,d=c.cancelAnimationFrame||c.mozCancelAnimationFrame||c.webkitCancelAnimationFrame,m=c.requestAnimationFrame||c.mozRequestAnimationFrame||c.webkitRequestAnimationFrame
function h(e){var t=void 0,r=void 0,n=void 0,a=void 0,o=void 0,s=void 0,i=void 0,p="undefined"!=typeof document&&document.attachEvent
if(!p){s=function(e){var t=e.__resizeTriggers__,r=t.firstElementChild,n=t.lastElementChild,a=r.firstElementChild
n.scrollLeft=n.scrollWidth,n.scrollTop=n.scrollHeight,a.style.width=r.offsetWidth+1+"px",a.style.height=r.offsetHeight+1+"px",r.scrollLeft=r.scrollWidth,r.scrollTop=r.scrollHeight},o=function(e){return e.offsetWidth!==e.__resizeLast__.width||e.offsetHeight!==e.__resizeLast__.height},i=function(e){if(!(e.target.className&&"function"==typeof e.target.className.indexOf&&e.target.className.indexOf("contract-trigger")<0&&e.target.className.indexOf("expand-trigger")<0)){var t=this
s(this),this.__resizeRAF__&&l(this.__resizeRAF__),this.__resizeRAF__=u((function(){o(t)&&(t.__resizeLast__.width=t.offsetWidth,t.__resizeLast__.height=t.offsetHeight,t.__resizeListeners__.forEach((function(r){r.call(t,e)})))}))}}
var f=!1,d=""
n="animationstart"
var m="Webkit Moz O ms".split(" "),h="webkitAnimationStart animationstart oAnimationStart MSAnimationStart".split(" "),g=document.createElement("fakeelement")
if(void 0!==g.style.animationName&&(f=!0),!1===f)for(var b=0;b<m.length;b++)if(void 0!==g.style[m[b]+"AnimationName"]){d="-"+m[b].toLowerCase()+"-",n=h[b],f=!0
break}t="@"+d+"keyframes "+(r="resizeanim")+" { from { opacity: 0; } to { opacity: 0; } } ",a=d+"animation: 1ms "+r+"; "}return{addResizeListener:function(o,l){if(p)o.attachEvent("onresize",l)
else{if(!o.__resizeTriggers__){var u=o.ownerDocument,f=c.getComputedStyle(o)
f&&"static"===f.position&&(o.style.position="relative"),function(r){if(!r.getElementById("detectElementResize")){var n=(t||"")+".resize-triggers { "+(a||"")+'visibility: hidden; opacity: 0; } .resize-triggers, .resize-triggers > div, .contract-trigger:before { content: " "; display: block; position: absolute; top: 0; left: 0; height: 100%; width: 100%; overflow: hidden; z-index: -1; } .resize-triggers > div { background: #eee; overflow: auto; } .contract-trigger:before { width: 200%; height: 200%; }',o=r.head||r.getElementsByTagName("head")[0],s=r.createElement("style")
s.id="detectElementResize",s.type="text/css",null!=e&&s.setAttribute("nonce",e),s.styleSheet?s.styleSheet.cssText=n:s.appendChild(r.createTextNode(n)),o.appendChild(s)}}(u),o.__resizeLast__={},o.__resizeListeners__=[],(o.__resizeTriggers__=u.createElement("div")).className="resize-triggers"
var d=u.createElement("div")
d.className="expand-trigger",d.appendChild(u.createElement("div"))
var m=u.createElement("div")
m.className="contract-trigger",o.__resizeTriggers__.appendChild(d),o.__resizeTriggers__.appendChild(m),o.appendChild(o.__resizeTriggers__),s(o),o.addEventListener("scroll",i,!0),n&&(o.__resizeTriggers__.__animationListener__=function(e){e.animationName===r&&s(o)},o.__resizeTriggers__.addEventListener(n,o.__resizeTriggers__.__animationListener__))}o.__resizeListeners__.push(l)}},removeResizeListener:function(e,t){if(p)e.detachEvent("onresize",t)
else if(e.__resizeListeners__.splice(e.__resizeListeners__.indexOf(t),1),!e.__resizeListeners__.length){e.removeEventListener("scroll",i,!0),e.__resizeTriggers__.__animationListener__&&(e.__resizeTriggers__.removeEventListener(n,e.__resizeTriggers__.__animationListener__),e.__resizeTriggers__.__animationListener__=null)
try{e.__resizeTriggers__=!e.removeChild(e.__resizeTriggers__)}catch(r){}}}}}null==d||null==m?(l=p,u=function(e){return f(e,20)}):(l=function(e){var t=i(e,2),r=t[0],n=t[1]
d(r),p(n)},u=function(e){var t=m((function(){p(r),e()})),r=f((function(){d(t),e()}),20)
return[t,r]})
var g=function(e){function t(){var e,r,n;(function(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")})(this,t)
for(var a=arguments.length,o=Array(a),i=0;i<a;i++)o[i]=arguments[i]
return r=n=s(this,(e=t.__proto__||Object.getPrototypeOf(t)).call.apply(e,[this].concat(o))),n.state={height:n.props.defaultHeight||0,width:n.props.defaultWidth||0},n._onResize=function(){var e=n.props,t=e.disableHeight,r=e.disableWidth,a=e.onResize
if(n._parentNode){var o=n._parentNode.offsetHeight||0,s=n._parentNode.offsetWidth||0,i=window.getComputedStyle(n._parentNode)||{},c=parseInt(i.paddingLeft,10)||0,l=parseInt(i.paddingRight,10)||0,u=parseInt(i.paddingTop,10)||0,p=parseInt(i.paddingBottom,10)||0,f=o-u-p,d=s-c-l;(!t&&n.state.height!==f||!r&&n.state.width!==d)&&(n.setState({height:o-u-p,width:s-c-l}),a({height:o,width:s}))}},n._setRef=function(e){n._autoSizer=e},s(n,r)}return function(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+typeof t)
e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)}(t,e),a(t,[{key:"componentDidMount",value:function(){var e=this.props.nonce
this._autoSizer&&this._autoSizer.parentNode&&this._autoSizer.parentNode.ownerDocument&&this._autoSizer.parentNode.ownerDocument.defaultView&&this._autoSizer.parentNode instanceof this._autoSizer.parentNode.ownerDocument.defaultView.HTMLElement&&(this._parentNode=this._autoSizer.parentNode,this._detectElementResize=h(e),this._detectElementResize.addResizeListener(this._parentNode,this._onResize),this._onResize())}},{key:"componentWillUnmount",value:function(){this._detectElementResize&&this._parentNode&&this._detectElementResize.removeResizeListener(this._parentNode,this._onResize)}},{key:"render",value:function(){var e=this.props,t=e.children,r=e.className,a=e.disableHeight,s=e.disableWidth,i=e.style,c=this.state,l=c.height,u=c.width,p={overflow:"visible"},f={},d=!1
return a||(0===l&&(d=!0),p.height=0,f.height=l),s||(0===u&&(d=!0),p.width=0,f.width=u),Object(n.createElement)("div",{className:r,ref:this._setRef,style:o({},p,i)},!d&&t(f))}}]),t}(n.PureComponent)
g.defaultProps={onResize:function(){},disableHeight:!1,disableWidth:!1,style:{}},t.a=g}).call(this,r(49))},function(e,t,r){"use strict"
var n=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}}
Object.defineProperty(t,"__esModule",{value:!0})
const a=n(r(73))
t.default=a.default},function(e,t,r){var n=r(77)((function(e,t,r){return e+(r?"-":"")+t.toLowerCase()}))
e.exports=n},function(e,t,r){var n=r(82)
e.exports=function(e){return null==e?"":n(e)}},function(e,t,r){var n=r(30),a=r(31)
e.exports=function(e){return"symbol"==typeof e||a(e)&&"[object Symbol]"==n(e)}},function(e,t){e.exports=function(e){var t=typeof e
return null!=e&&("object"==t||"function"==t)}},function(e,t,r){var n=r(104),a=r(111),o=r(58)
e.exports=function(e){return o(e)?n(e):a(e)}},function(e,t){e.exports=function(e){return"number"==typeof e&&e>-1&&e%1==0&&e<=9007199254740991}},function(e,t,r){var n=r(28)(r(25),"Map")
e.exports=n},function(e,t,r){var n=r(129),a=r(136),o=r(138),s=r(139),i=r(140)
function c(e){var t=-1,r=null==e?0:e.length
for(this.clear();++t<r;){var n=e[t]
this.set(n[0],n[1])}}c.prototype.clear=n,c.prototype.delete=a,c.prototype.get=o,c.prototype.has=s,c.prototype.set=i,e.exports=c},function(e,t,r){var n=r(26),a=r(42),o=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,s=/^\w*$/
e.exports=function(e,t){if(n(e))return!1
var r=typeof e
return!("number"!=r&&"symbol"!=r&&"boolean"!=r&&null!=e&&!a(e))||(s.test(e)||!o.test(e)||null!=t&&e in Object(t))}},function(e,t){var r
r=function(){return this}()
try{r=r||new Function("return this")()}catch(n){"object"==typeof window&&(r=window)}e.exports=r},function(e,t,r){(function(t){var r="object"==typeof t&&t&&t.Object===Object&&t
e.exports=r}).call(this,r(49))},function(e,t,r){var n=r(30),a=r(43)
e.exports=function(e){if(!a(e))return!1
var t=n(e)
return"[object Function]"==t||"[object GeneratorFunction]"==t||"[object AsyncFunction]"==t||"[object Proxy]"==t}},function(e,t){var r=Function.prototype.toString
e.exports=function(e){if(null!=e){try{return r.call(e)}catch(t){}try{return e+""}catch(t){}}return""}},function(e,t,r){var n=r(106),a=r(31),o=Object.prototype,s=o.hasOwnProperty,i=o.propertyIsEnumerable,c=n(function(){return arguments}())?n:function(e){return a(e)&&s.call(e,"callee")&&!i.call(e,"callee")}
e.exports=c},function(e,t,r){(function(e){var n=r(25),a=r(107),o=t&&!t.nodeType&&t,s=o&&"object"==typeof e&&e&&!e.nodeType&&e,i=s&&s.exports===o?n.Buffer:void 0,c=(i?i.isBuffer:void 0)||a
e.exports=c}).call(this,r(55)(e))},function(e,t){e.exports=function(e){return e.webpackPolyfill||(e.deprecate=function(){},e.paths=[],e.children||(e.children=[]),Object.defineProperty(e,"loaded",{enumerable:!0,get:function(){return e.l}}),Object.defineProperty(e,"id",{enumerable:!0,get:function(){return e.i}}),e.webpackPolyfill=1),e}},function(e,t){var r=/^(?:0|[1-9]\d*)$/
e.exports=function(e,t){var n=typeof e
return!!(t=null==t?9007199254740991:t)&&("number"==n||"symbol"!=n&&r.test(e))&&e>-1&&e%1==0&&e<t}},function(e,t,r){var n=r(108),a=r(109),o=r(110),s=o&&o.isTypedArray,i=s?a(s):n
e.exports=i},function(e,t,r){var n=r(51),a=r(45)
e.exports=function(e){return null!=e&&a(e.length)&&!n(e)}},function(e,t,r){var n=r(33),a=r(124),o=r(125),s=r(126),i=r(127),c=r(128)
function l(e){var t=this.__data__=new n(e)
this.size=t.size}l.prototype.clear=a,l.prototype.delete=o,l.prototype.get=s,l.prototype.has=i,l.prototype.set=c,e.exports=l},function(e,t){e.exports=function(e,t){return e===t||e!=e&&t!=t}},function(e,t,r){var n=r(141),a=r(31)
e.exports=function e(t,r,o,s,i){return t===r||(null==t||null==r||!a(t)&&!a(r)?t!=t&&r!=r:n(t,r,o,s,e,i))}},function(e,t,r){var n=r(142),a=r(145),o=r(146)
e.exports=function(e,t,r,s,i,c){var l=1&r,u=e.length,p=t.length
if(u!=p&&!(l&&p>u))return!1
var f=c.get(e)
if(f&&c.get(t))return f==t
var d=-1,m=!0,h=2&r?new n:void 0
for(c.set(e,t),c.set(t,e);++d<u;){var g=e[d],b=t[d]
if(s)var y=l?s(b,g,d,t,e,c):s(g,b,d,e,t,c)
if(void 0!==y){if(y)continue
m=!1
break}if(h){if(!a(t,(function(e,t){if(!o(h,t)&&(g===e||i(g,e,r,s,c)))return h.push(t)}))){m=!1
break}}else if(g!==b&&!i(g,b,r,s,c)){m=!1
break}}return c.delete(e),c.delete(t),m}},function(e,t,r){var n=r(43)
e.exports=function(e){return e==e&&!n(e)}},function(e,t){e.exports=function(e,t){return function(r){return null!=r&&(r[e]===t&&(void 0!==t||e in Object(r)))}}},function(e,t,r){var n=r(66),a=r(37)
e.exports=function(e,t){for(var r=0,o=(t=n(t,e)).length;null!=e&&r<o;)e=e[a(t[r++])]
return r&&r==o?e:void 0}},function(e,t,r){var n=r(26),a=r(48),o=r(166),s=r(41)
e.exports=function(e,t){return n(e)?e:a(e,t)?[e]:o(s(e))}},,,function(e,t,r){var n=r(70),a=r(71)
"string"==typeof(a=a.__esModule?a.default:a)&&(a=[[e.i,a,""]])
var o,s=0,i={injectType:"lazyStyleTag",insert:"head",singleton:!1},c={}
a.locals&&(c.locals=a.locals),c.use=function(){return s++||(o=n(a,i)),c},c.unuse=function(){s>0&&! --s&&(o(),o=null)},e.exports=c},function(e,t,r){"use strict"
var n,a=function(){return void 0===n&&(n=Boolean(window&&document&&document.all&&!window.atob)),n},o=function(){var e={}
return function(t){if(void 0===e[t]){var r=document.querySelector(t)
if(window.HTMLIFrameElement&&r instanceof window.HTMLIFrameElement)try{r=r.contentDocument.head}catch(n){r=null}e[t]=r}return e[t]}}(),s=[]
function i(e){for(var t=-1,r=0;r<s.length;r++)if(s[r].identifier===e){t=r
break}return t}function c(e,t){for(var r={},n=[],a=0;a<e.length;a++){var o=e[a],c=t.base?o[0]+t.base:o[0],l=r[c]||0,u="".concat(c," ").concat(l)
r[c]=l+1
var p=i(u),f={css:o[1],media:o[2],sourceMap:o[3]};-1!==p?(s[p].references++,s[p].updater(f)):s.push({identifier:u,updater:g(f,t),references:1}),n.push(u)}return n}function l(e){var t=document.createElement("style"),n=e.attributes||{}
if(void 0===n.nonce){var a=r.nc
a&&(n.nonce=a)}if(Object.keys(n).forEach((function(e){t.setAttribute(e,n[e])})),"function"==typeof e.insert)e.insert(t)
else{var s=o(e.insert||"head")
if(!s)throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.")
s.appendChild(t)}return t}var u,p=(u=[],function(e,t){return u[e]=t,u.filter(Boolean).join("\n")})
function f(e,t,r,n){var a=r?"":n.media?"@media ".concat(n.media," {").concat(n.css,"}"):n.css
if(e.styleSheet)e.styleSheet.cssText=p(t,a)
else{var o=document.createTextNode(a),s=e.childNodes
s[t]&&e.removeChild(s[t]),s.length?e.insertBefore(o,s[t]):e.appendChild(o)}}function d(e,t,r){var n=r.css,a=r.media,o=r.sourceMap
if(a?e.setAttribute("media",a):e.removeAttribute("media"),o&&btoa&&(n+="\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(o))))," */")),e.styleSheet)e.styleSheet.cssText=n
else{for(;e.firstChild;)e.removeChild(e.firstChild)
e.appendChild(document.createTextNode(n))}}var m=null,h=0
function g(e,t){var r,n,a
if(t.singleton){var o=h++
r=m||(m=l(t)),n=f.bind(null,r,o,!1),a=f.bind(null,r,o,!0)}else r=l(t),n=d.bind(null,r,t),a=function(){(function(e){if(null===e.parentNode)return!1
e.parentNode.removeChild(e)})(r)}
return n(e),function(t){if(t){if(t.css===e.css&&t.media===e.media&&t.sourceMap===e.sourceMap)return
n(e=t)}else a()}}e.exports=function(e,t){(t=t||{}).singleton||"boolean"==typeof t.singleton||(t.singleton=a())
var r=c(e=e||[],t)
return function(e){if(e=e||[],"[object Array]"===Object.prototype.toString.call(e)){for(var n=0;n<r.length;n++){var a=i(r[n])
s[a].references--}for(var o=c(e,t),l=0;l<r.length;l++){var u=i(r[l])
0===s[u].references&&(s[u].updater(),s.splice(u,1))}r=o}}}},function(e,t,r){(t=r(72)(!1)).push([e.i,"@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n/**\n * Mixin to place spinner of given size on given position\n *\n * @example\n *\n *.spinner-large {\n *  .spinner(30px);\n *}\n *\n *.spinner-centered-large {\n *  .spinner(30px; absolute; 50%; 50%);\n *}\n */\n.mfe-search-browse {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  padding-top: 16px;\n  background-color: var(--workspace-panel-background);\n  border-radius: 3px;\n  overflow-x: hidden;\n}\n.mfe-search-browse-footer {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  margin-top: auto;\n  height: 50px;\n}\n.mfe-search-browse-uphold_logo {\n  width: 153px;\n  height: 40px;\n  background-image: var(--powered-by-uphold);\n  background-repeat: no-repeat;\n  background-position: center;\n  background-size: contain;\n}\n.mfe-search-browse_search-section {\n  margin-bottom: 14px;\n}\n.mfe-search-browse_search-section-shadow {\n  box-shadow: var(--main-section-shadow-color);\n}\n.mfe-search-browse_search-input {\n  line-height: 20px;\n  outline: 0;\n  background-color: var(--search-input-background-color);\n  color: var(--search-input-text-color);\n  font-size: 13px;\n  display: block;\n  background-image: none;\n  border: 1px solid var(--search-input-border-color);\n  box-shadow: 0 0 0 transparent;\n  width: 100%;\n  padding: 4px 8px 2px;\n  height: auto;\n  border-radius: 3px;\n}\n.mfe-search-browse_search-input:focus {\n  border: 1px solid var(--search-input-focus-border-color);\n  box-shadow: 0 0 0 transparent, 0 0 0 1px var(--search-input-focus-shadow-color);\n}\n.mfe-search-browse .closed,\n.mfe-search-browse .offline,\n.mfe-search-browse .tradeable,\n.mfe-search-browse .not-defined,\n.mfe-search-browse .edit,\n.mfe-search-browse .auction,\n.mfe-search-browse .auction-no-edit,\n.mfe-search-browse .partial-fill,\n.mfe-search-browse .unavailable,\n.mfe-search-browse .suspended,\n.mfe-search-browse .unsupported {\n  display: inline-block;\n  width: 13px;\n  height: 16px;\n  background-size: 10px;\n  background-repeat: no-repeat;\n  background-position: left center;\n  top: 3px;\n  position: relative;\n}\n.mfe-search-browse .closed {\n  background-image: var(--icon-market-status-closed);\n}\n.mfe-search-browse .offline {\n  background-image: var(--icon-market-status-offline);\n}\n.mfe-search-browse .tradeable,\n.mfe-search-browse .not-defined {\n  background-image: var(--icon-market-status-tradeable);\n}\n.mfe-search-browse .edit {\n  background-image: var(--icon-market-status-edit);\n}\n.mfe-search-browse .auction {\n  background-image: var(--icon-market-status-auction);\n}\n.mfe-search-browse .auction-no-edit {\n  background-image: var(--icon-market-status-auction-no-edit);\n}\n.mfe-search-browse .partial-fill {\n  background-image: var(--icon-market-status-partial-fill);\n}\n.mfe-search-browse .suspended {\n  background-image: var(--icon-market-status-suspended);\n}\n.mfe-search-browse .unavailable,\n.mfe-search-browse .unsupported {\n  background-image: var(--icon-market-status-unsupported);\n}\n.mfe-search-browse.mfe-search-browse-investments .unavailable {\n  background-image: var(--icon-market-status-closed);\n}\n.mfe-search-browse_filter-badges {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  position: relative;\n  padding: 0;\n  list-style: none;\n  margin: 0 0 10px 36px;\n}\n.mfe-search-browse_filter-badges li {\n  float: left;\n  height: 24px;\n  border-radius: 2px;\n  margin: 0 6px 6px 0;\n  padding: 6px 6px 0 8px;\n  background-color: var(--filter-selection-bg-colour);\n  color: var(--filter-selection-text-colour);\n  font-size: 11px;\n  font-weight: 600;\n  line-height: 1;\n  text-transform: capitalize;\n}\n.mfe-search-browse_filter-badges li button {\n  appearance: none;\n  border: none;\n  margin: 0 0 0 8px;\n  padding: 0;\n  width: 12px;\n  height: 12px;\n  cursor: pointer;\n  background: var(--filter-selection-close-icon) center center no-repeat;\n  background-size: 8px;\n  vertical-align: bottom;\n}\n.mfe-search-browse_filter-badges li button:hover {\n  background-image: var(--filter-selection-close-icon-hover);\n}\n.mfe-search-browse .mfe-search-browse-header {\n  display: flex;\n  position: relative;\n  max-width: 100%;\n  height: 24px;\n  line-height: 24px;\n  padding: 0 0 0 16px;\n  cursor: default;\n}\n.mfe-search-browse .mfe-search-browse-header_market,\n.mfe-search-browse .mfe-search-browse-header_price,\n.mfe-search-browse .mfe-search-browse-header_price-with-price-ticks,\n.mfe-search-browse .mfe-search-browse-header_buy,\n.mfe-search-browse .mfe-search-browse-header_buy-with-price-ticks,\n.mfe-search-browse .mfe-search-browse-header_sell,\n.mfe-search-browse .mfe-search-browse-header_sell-with-price-ticks,\n.mfe-search-browse .mfe-search-browse-header_change,\n.mfe-search-browse .mfe-search-browse-header_percent-change,\n.mfe-search-browse .mfe-search-browse-header_level,\n.mfe-search-browse .mfe-search-browse-header_level-with-price-ticks,\n.mfe-search-browse .mfe-search-browse-header_swap-rate-short,\n.mfe-search-browse .mfe-search-browse-header_swap-rate-long {\n  font-size: 11px;\n  font-weight: 400;\n  color: var(--text-secondary);\n  text-transform: uppercase;\n}\n.mfe-search-browse .mfe-search-browse-header_status {\n  width: 20px;\n  min-width: 20px;\n  max-width: 20px;\n}\n.mfe-search-browse .mfe-search-browse-header_market {\n  flex-grow: 1;\n  width: 40px;\n  min-width: 40px;\n  max-width: 100%;\n  justify-content: flex-start;\n  text-align: left;\n  cursor: default;\n  overflow-x: hidden;\n  text-overflow: ellipsis;\n}\n.mfe-search-browse .mfe-search-browse-header_price,\n.mfe-search-browse .mfe-search-browse-header_buy,\n.mfe-search-browse .mfe-search-browse-header_sell {\n  width: 77px;\n  min-width: 77px;\n  max-width: 77px;\n  justify-content: flex-end;\n  text-align: right;\n}\n.mfe-search-browse .mfe-search-browse-header_price-with-price-ticks,\n.mfe-search-browse .mfe-search-browse-header_buy-with-price-ticks,\n.mfe-search-browse .mfe-search-browse-header_sell-with-price-ticks {\n  margin-right: 8px;\n  width: 69px;\n  min-width: 69px;\n  max-width: 69px;\n  justify-content: flex-end;\n  text-align: right;\n}\nhtml[data-account-type='crypto'] .mfe-search-browse .mfe-search-browse-header_price-with-price-ticks {\n  width: 60px;\n  min-width: 60px;\n  max-width: 60px;\n}\n.mfe-search-browse .mfe-search-browse-header_change,\n.mfe-search-browse .mfe-search-browse-header_percent-change,\n.mfe-search-browse .mfe-search-browse-header_swap-rate-short,\n.mfe-search-browse .mfe-search-browse-header_swap-rate-long {\n  width: 80px;\n  min-width: 80px;\n  max-width: 80px;\n  justify-content: flex-end;\n  text-align: right;\n}\nhtml[data-account-type='crypto'] .mfe-search-browse .mfe-search-browse-header_percent-change {\n  width: 100px;\n  min-width: 100px;\n  max-width: 100px;\n  justify-content: flex-end;\n  text-align: right;\n}\nhtml[data-account-type='crypto'] .mfe-search-browse .mfe-search-browse-header_price {\n  width: 50px;\n  min-width: 50px;\n  max-width: 50px;\n  justify-content: flex-end;\n  text-align: right;\n}\nhtml[data-account-type='crypto'] .mfe-search-browse .mfe-search-browse-header_change {\n  width: 90px;\n  min-width: 90px;\n  max-width: 90px;\n  justify-content: flex-end;\n  text-align: right;\n}\n.mfe-search-browse .mfe-search-browse-header_level {\n  width: 80px;\n  min-width: 80px;\n  max-width: 80px;\n  justify-content: flex-end;\n  text-align: right;\n}\n.mfe-search-browse .mfe-search-browse-header_level-with-price-ticks {\n  margin-right: 8px;\n  width: 69px;\n  min-width: 69px;\n  max-width: 69px;\n  justify-content: flex-end;\n  text-align: right;\n}\n.mfe-search-browse .mfe-search-browse-header_chevron {\n  width: 35px;\n  min-width: 35px;\n  max-width: 35px;\n}\n.mfe-search-browse .mfe-search-browse-header_empty {\n  width: 20px;\n  min-width: 20px;\n  max-width: 20px;\n}\n.mfe-search-browse .mfe-search-browse-header--sorting {\n  cursor: pointer;\n}\n.mfe-search-browse .mfe-search-browse-header--sorting:hover .price-sort-icon .sortable-icon:not(.sorted-column) {\n  opacity: 50%;\n}\n.mfe-search-browse .mfe-search-browse-header .price-sort-icon {\n  display: inline-block;\n  width: 16px;\n  text-align: center;\n}\n.mfe-search-browse .mfe-search-browse-header .price-sort-icon .sortable-icon {\n  display: inline-block;\n  content: '';\n  width: 8px;\n  height: 10px;\n  background-image: var(--icon-sort);\n  background-repeat: no-repeat;\n  background-size: 8px 10px;\n  background-position: left bottom;\n  opacity: 0;\n}\n.mfe-search-browse .mfe-search-browse-header .price-sort-icon .sortable-icon.sort-ascending {\n  transform: rotate(180deg);\n  background-position: left top;\n}\n.mfe-search-browse .mfe-search-browse-header .price-sort-icon .sortable-icon.sorted-column {\n  opacity: 100%;\n}\n.mfe-search-browse_with-scrollbar .mfe-search-browse-header {\n  max-width: 100%;\n  margin-right: 10px;\n}\n.mfe-search-browse_filters {\n  display: flex;\n  align-items: center;\n  margin: 0 0 10px 36px;\n  color: var(--text-primary);\n  height: 34px;\n}\n.mfe-search-browse_filters-container {\n  position: relative;\n}\n.mfe-search-browse_filters-label {\n  font-weight: 500;\n  margin-right: 5px;\n}\n.mfe-search-browse_filters-button {\n  display: flex;\n  align-items: center;\n  justify-content: flex-start;\n  appearance: none;\n  background-size: 9px 5px,\n        100% auto;\n  border-radius: 2px;\n  padding: 5px 30px 5px 5px;\n  border: 1px solid var(--filter-dropdown-border-color);\n  box-shadow: 0 2px 2px 0 rgba(38, 38, 41, 0.11);\n  /* stylelint-disable-next-line declaration-block-no-shorthand-property-overrides */\n  background: var(--filter-dropdown-chevron) calc(100% - 5px) center no-repeat var(--filter-dropdown-bg);\n  white-space: nowrap;\n  font-weight: 400;\n  height: 24px;\n  margin: 0 5px;\n}\n.mfe-search-browse_filters-button:hover {\n  border: 1px solid var(--filter-dropdown-selected-border-color);\n}\n.mfe-search-browse_filters-button:active {\n  box-shadow: none;\n  background-color: var(--input-focus-bg);\n  border: 1px solid var(--filter-dropdown-selected-border-color);\n}\n.mfe-search-browse_filters-dropdown-section {\n  display: flex;\n  flex-direction: column;\n  position: absolute;\n  left: 36px;\n  width: 500px;\n  max-height: calc(100% - 205px);\n  box-shadow: 2px 2px 10px rgba(0, 41, 84, 0.2);\n  border: 0;\n  border-radius: 2px;\n  background-color: var(--platform-dropdown-bg);\n  color: var(--text-primary);\n  z-index: 1;\n}\n.mfe-search-browse_filters-dropdown-section_list {\n  padding: 15px 30px;\n  flex-grow: 1;\n  flex-shrink: 1;\n  overflow-y: auto;\n}\n.mfe-search-browse_filters-dropdown-section_list ul {\n  display: flex;\n  flex-wrap: wrap;\n  list-style: none;\n  margin: 0;\n  padding: 0;\n}\n.mfe-search-browse_filters-dropdown-section_list ul li {\n  width: calc(50% - 0.5em);\n  padding: 0;\n  cursor: default;\n  overflow: hidden;\n}\n.mfe-search-browse_filters-dropdown-section_list ul li:nth-child(2n + 1) {\n  margin-right: 1em;\n}\n.mfe-search-browse_filters-dropdown-section_list ul li:hover {\n  background-color: var(--row-hover);\n}\n.mfe-search-browse_filters-dropdown-section_list ul li label {\n  display: flex;\n  align-items: flex-start;\n  padding: 3px 0 3px 5px;\n  cursor: pointer;\n  margin: 0;\n  font-weight: 500;\n  text-transform: capitalize;\n  width: 100%;\n}\n.mfe-search-browse_filters-dropdown-section_list ul li label input {\n  margin-right: 5px;\n}\n.mfe-search-browse_filters-dropdown-section_list input[type='checkbox'] {\n  display: inline;\n  margin-right: 5px;\n  margin-top: 4px;\n}\n.mfe-search-browse_filters-dropdown-section_view-more,\n.mfe-search-browse_filters-dropdown-section_view-less {\n  display: flex;\n  justify-content: center;\n  flex-grow: 0;\n  flex-shrink: 0;\n  padding: 5px 5px 10px;\n}\n.mfe-search-browse_filters-dropdown-section_view-more button,\n.mfe-search-browse_filters-dropdown-section_view-less button {\n  background-size: 8px;\n  cursor: pointer;\n  color: var(--text-link);\n  padding-left: 12px;\n  border: none;\n}\n.mfe-search-browse_filters-dropdown-section_view-more button:hover,\n.mfe-search-browse_filters-dropdown-section_view-less button:hover {\n  text-decoration: underline;\n}\n.mfe-search-browse_filters-dropdown-section_view-more button {\n  background: var(--filter-dropdown-more-chevrons) left 8px no-repeat;\n  background-size: 8px;\n}\n.mfe-search-browse_filters-dropdown-section_view-less button {\n  background: var(--filter-dropdown-less-chevrons) left 8px no-repeat;\n  background-size: 8px;\n}\n.mfe-search-browse_options-filters {\n  display: grid;\n  grid-template-rows: repeat(2, 1fr);\n  grid-template-columns: repeat(5, 1fr);\n  grid-gap: 0px;\n  gap: 0px;\n}\n.mfe-search-browse_options-filters--single-row {\n  grid-template-rows: 1fr;\n}\n.mfe-search-browse_options-filters-asset-class-label,\n.mfe-search-browse_options-filters-expiry-label {\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--text-primary);\n  align-self: center;\n  padding-left: 36px;\n}\n.mfe-search-browse_options-filters-asset-class-label {\n  grid-row-start: 1;\n  grid-column-start: 1;\n  grid-row-end: 2;\n  grid-column-end: 2;\n}\n.mfe-search-browse_options-filters-expiry-label {\n  grid-row-start: 2;\n  grid-column-start: 1;\n  grid-row-end: 3;\n  grid-column-end: 2;\n}\n.mfe-search-browse_options-filters--single-row .mfe-search-browse_options-filters-expiry-label {\n  grid-row-start: 1;\n  grid-row-end: 2;\n}\n.mfe-search-browse_options-filters-asset-class-buttons,\n.mfe-search-browse_options-filters-expiry-buttons {\n  padding: 8px;\n}\n.mfe-search-browse_options-filters-asset-class-buttons {\n  grid-row-start: 1;\n  grid-column-start: 2;\n  grid-row-end: 2;\n  grid-column-end: 6;\n}\n.mfe-search-browse_options-filters-expiry-buttons {\n  grid-row-start: 2;\n  grid-column-start: 2;\n  grid-row-end: 3;\n  grid-column-end: 6;\n}\n.mfe-search-browse_options-filters--single-row .mfe-search-browse_options-filters-expiry-buttons {\n  grid-row-start: 1;\n  grid-row-end: 2;\n}\n.mfe-search-browse_options-filters-button {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--text-primary);\n  background: var(--options-filters-button-bg);\n  border: 1px solid var(--options-filters-button-border-color);\n  border-radius: 16px;\n  padding: 6px 18px;\n  margin-right: 8px;\n}\n.mfe-search-browse_options-filters-button:hover {\n  background: var(--options-filters-button-hover-bg);\n}\n.mfe-search-browse_options-filters-button--active {\n  background: var(--options-filters-button-hover-bg);\n  border-color: var(--options-filters-active-button-border-color);\n}\n.mfe-search-browse-list-container {\n  display: flex;\n  flex-grow: 1;\n}\n.mfe-search-browse-list_empty {\n  display: flex;\n  flex-direction: column;\n  width: 100%;\n  margin-top: 50px;\n  font-size: 13px;\n  color: var(--error-message-color);\n  text-align: center;\n  padding: 0 32px;\n  white-space: pre-line;\n}\n.mfe-search-browse-row {\n  display: flex;\n  max-width: 100%;\n  top: 1px;\n  height: 24px;\n  line-height: 24px;\n  padding: 0 0 0 16px;\n  cursor: pointer;\n}\n.mfe-search-browse-row_market,\n.mfe-search-browse-row_change-plus,\n.mfe-search-browse-row_percent-change-plus,\n.mfe-search-browse-row_change-minus,\n.mfe-search-browse-row_percent-change-minus,\n.mfe-search-browse-row_change-zero,\n.mfe-search-browse-row_percent-change-zero,\n.mfe-search-browse-row_status,\n.mfe-search-browse-row_price,\n.mfe-search-browse-row_sell,\n.mfe-search-browse-row_buy,\n.mfe-search-browse-row_chevron,\n.mfe-search-browse-row_level,\n.mfe-search-browse-row_swap-rate-short,\n.mfe-search-browse-row_swap-rate-long {\n  border-bottom: 1px solid var(--divider-border);\n  font-size: 13px;\n}\n.mfe-search-browse-row_status {\n  width: 20px;\n  min-width: 20px;\n  max-width: 20px;\n}\n.mfe-search-browse-row_market {\n  justify-content: space-between;\n  display: flex;\n  align-items: center;\n  flex-grow: 1;\n  width: 40px;\n  min-width: 40px;\n  max-width: 100%;\n  text-align: left;\n  cursor: pointer;\n  font-weight: 500;\n  color: var(--text-primary);\n  line-height: 23px;\n}\n.mfe-search-browse-row_market-name {\n  overflow-x: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  padding-right: 5px;\n}\n.mfe-search-browse-row_market-name img {\n  width: 12px;\n  height: 12px;\n  margin-right: 10px;\n  position: relative;\n  top: 1px;\n}\n.mfe-search-browse-row_market-name .crypto-code-label {\n  color: var(--text-tertiary);\n  font-size: 11px;\n  font-weight: 400;\n  text-transform: uppercase;\n}\n.mfe-search-browse-row_market-cell-delay-time {\n  font-size: 11px;\n  cursor: help;\n  background: var(--btn-delayed-price-bg);\n  color: var(--btn-delayed-price-text);\n  border-radius: 2px;\n  padding: 0 3px;\n  height: 18px;\n  line-height: 18px;\n}\n.mfe-search-browse-row_price,\n.mfe-search-browse-row_buy,\n.mfe-search-browse-row_sell,\n.mfe-search-browse-row_swap-rate-short,\n.mfe-search-browse-row_swap-rate-long {\n  width: 77px;\n  min-width: 77px;\n  max-width: 77px;\n  justify-content: flex-end;\n  text-align: right;\n  color: var(--text-primary);\n}\n.mfe-search-browse-row_change-plus,\n.mfe-search-browse-row_change-minus,\n.mfe-search-browse-row_percent-change-plus,\n.mfe-search-browse-row_percent-change-minus,\n.mfe-search-browse-row_change-zero,\n.mfe-search-browse-row_percent-change-zero,\n.mfe-search-browse-row_level,\n.mfe-search-browse-row_swap-rate-short,\n.mfe-search-browse-row_swap-rate-long {\n  width: 80px;\n  min-width: 80px;\n  max-width: 80px;\n  justify-content: flex-end;\n  text-align: right;\n}\nhtml[data-account-type='crypto'] .mfe-search-browse-row_price,\nhtml[data-account-type='crypto'] .mfe-search-browse-row_change-plus,\nhtml[data-account-type='crypto'] .mfe-search-browse-row_change-zero,\nhtml[data-account-type='crypto'] .mfe-search-browse-row_change-minus {\n  width: 90px;\n  min-width: 90px;\n  max-width: 90px;\n  justify-content: flex-end;\n  text-align: right;\n}\nhtml[data-account-type='crypto'] .mfe-search-browse-row_percent-change-plus,\nhtml[data-account-type='crypto'] .mfe-search-browse-row_percent-change-zero,\nhtml[data-account-type='crypto'] .mfe-search-browse-row_percent-change-minus {\n  width: 100px;\n  min-width: 100px;\n  max-width: 100px;\n  justify-content: flex-end;\n  text-align: right;\n}\n.mfe-search-browse--cryptocurrency .mfe-search-browse-row_buy,\n.mfe-search-browse--cryptocurrency .mfe-search-browse-row_sell {\n  width: 108px;\n  min-width: 108px;\n  max-width: 108px;\n}\n.mfe-search-browse-row_chevron {\n  width: 35px;\n  min-width: 35px;\n  max-width: 35px;\n  background-repeat: no-repeat;\n  background-size: 12px;\n  background-position: 75% center;\n  display: inline-block;\n}\n.mfe-search-browse-row_chevron--opened {\n  background-image: var(--icon-menu-opened-chevron);\n}\n.mfe-search-browse-row_chevron--closed {\n  background-image: var(--icon-menu-closed-chevron);\n}\n.mfe-search-browse-row_empty {\n  width: 20px;\n  min-width: 20px;\n  max-width: 20px;\n}\n.mfe-search-browse-row_change-plus,\n.mfe-search-browse-row_percent-change-plus {\n  color: var(--market-movement-up);\n}\n.mfe-search-browse-row_change-minus,\n.mfe-search-browse-row_percent-change-minus {\n  color: var(--market-movement-down);\n}\nhtml[lang='ja'] .mfe-search-browse-row .mfe-search-browse-row_change-plus,\nhtml[lang='ja'] .mfe-search-browse-row .mfe-search-browse-row_percent-change-plus {\n  color: var(--market-movement-down);\n}\nhtml[lang='ja'] .mfe-search-browse-row .mfe-search-browse-row_change-minus,\nhtml[lang='ja'] .mfe-search-browse-row .mfe-search-browse-row_percent-change-minus {\n  color: var(--market-movement-up);\n}\n.mfe-search-browse-row_change-zero,\n.mfe-search-browse-row_percent-change-zero {\n  color: var(--text-primary);\n}\n.mfe-search-browse-row_grid-body {\n  height: calc(100% - 50px);\n}\n.mfe-search-browse-row::after {\n  content: '';\n  width: 0;\n}\n.mfe-search-browse-row:hover {\n  background: var(--row-hover);\n}\n.mfe-search-browse-row--selected {\n  background: var(--row-highlighted);\n}\n.mfe-search-browse-row--selected::after {\n  content: '';\n  display: block;\n  position: absolute;\n  left: 0;\n  top: 0;\n  transition: width 75ms ease-out;\n  width: 4px;\n  height: 24px;\n  background-color: var(--tab-indicator);\n}\n.mfe-search-browse-options-row {\n  display: flex;\n  max-width: 680px;\n  height: 24px;\n  line-height: 24px;\n  padding: 0 0 0 16px;\n  cursor: pointer;\n  position: relative;\n}\n.mfe-search-browse-options-row::after {\n  content: '';\n  display: block;\n  position: absolute;\n  left: 0;\n  top: 0;\n  width: 0;\n  height: 24px;\n}\n.mfe-search-browse-options-row:hover {\n  background-color: var(--row-hover);\n}\n.mfe-search-browse-options-row-label {\n  border-bottom: 1px solid var(--divider-border);\n  width: 100%;\n  margin-right: 20px;\n  padding-left: 20px;\n}\n.mfe-search-browse-options-row-label-expiry {\n  color: var(--text-secondary);\n}\n.mfe-search-browse-options-row--selected {\n  background: var(--row-highlighted);\n}\n.mfe-search-browse-options-row--selected::after {\n  content: '';\n  display: block;\n  position: absolute;\n  left: 0;\n  top: 0;\n  transition: width 75ms ease-out;\n  width: 4px;\n  height: 24px;\n  background-color: var(--tab-indicator);\n}\n.mfe-search-browse_spinner {\n  animation: spin 600ms steps(12, end) infinite;\n  background: transparent var(--icon-spinner) no-repeat center center;\n  display: block;\n  height: 35px;\n  width: 35px;\n  /* by default do nothing */\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  margin: -17px 0 0 -17px;\n}\n.mfe-search-browse_group-header-list {\n  display: flex;\n  justify-content: flex-start;\n  flex-wrap: wrap;\n  margin: 0;\n  padding: 0;\n  height: 20px;\n  overflow: hidden;\n  list-style: none;\n}\n.mfe-search-browse_group-header-list-container {\n  margin: 0 15px 10px;\n  padding: 7px 0;\n  border-bottom: 1px solid var(--header-groups-border);\n}\n.mfe-search-browse_group-header-list-item {\n  padding: 0 8px;\n  white-space: nowrap;\n  cursor: pointer;\n}\n.mfe-search-browse-new-badge-rebrand {\n  font-size: 10px;\n  font-weight: 600;\n  height: 14px;\n  background: var(--new-badge-background-rebrand);\n  border-radius: 4px;\n  padding: 0 7px;\n  margin-left: 6px;\n  color: var(--new-badge-text-color-rebrand);\n  line-height: 16px;\n  text-transform: uppercase;\n}\n.market-status-tooltip {\n  position: absolute;\n  top: 25px;\n  left: -11px;\n  background-color: var(--tooltip-background);\n  color: var(--tooltip-text);\n  border: 1px solid var(--tooltip-border);\n  border-radius: 2px;\n  white-space: nowrap;\n  font-size: 13px;\n  font-weight: 400;\n  line-height: 20px;\n  box-shadow: var(--tooltip-shadow);\n  padding: 8px 16px;\n  z-index: 1;\n}\n.market-status-tooltip::before,\n.market-status-tooltip::after {\n  position: absolute;\n  display: block;\n  content: '';\n  width: 14px;\n  height: 14px;\n  transform: rotate(45deg);\n  left: 8px;\n  z-index: 1;\n}\n.market-status-tooltip::before {\n  background: var(--tooltip-border);\n  top: -8px;\n}\n.market-status-tooltip::after {\n  background: var(--tooltip-background);\n  top: -6px;\n}\n.single-select_items {\n  list-style: none;\n  padding: 0;\n  margin: 0;\n  top: 24px;\n  z-index: 1;\n}\n.single-select_items .ig-context-menu_label {\n  font-size: 13px;\n  font-weight: 400;\n}\n.single-select_anchor {\n  display: flex;\n  cursor: pointer;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.single-select_anchor-label {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.single-select_anchor .sortable-icon {\n  display: inline-block;\n  content: '';\n  flex: 1 1 12px;\n  width: 12px;\n  height: 10px;\n  background-image: var(--icon-sort);\n  background-repeat: no-repeat;\n  background-size: 8px 10px;\n  background-position: 3px bottom;\n  margin-top: 6px;\n}\n.single-select_anchor .sortable-icon.sort-ascending {\n  transform: rotate(180deg);\n  background-position: left top;\n}\n.single-select_anchor .sortable-icon.shown-opaque-on-hover {\n  opacity: 0;\n}\n.single-select_anchor:hover .shown-opaque-on-hover {\n  opacity: 50%;\n}\n.single-select_lowercase-label {\n  text-transform: none;\n}\n.market-status-tooltip-top,\n.market-status-tooltip-bottom {\n  position: absolute;\n  left: -11px;\n  background-color: var(--tooltip-background);\n  color: var(--tooltip-text);\n  border: 1px solid var(--tooltip-border);\n  border-radius: 2px;\n  white-space: nowrap;\n  font-size: 13px;\n  font-weight: 400;\n  line-height: 20px;\n  box-shadow: var(--tooltip-shadow);\n  padding: 8px 16px;\n  z-index: 1;\n  pointer-events: none;\n}\n.market-status-tooltip-top::before,\n.market-status-tooltip-bottom::before,\n.market-status-tooltip-top::after,\n.market-status-tooltip-bottom::after {\n  position: absolute;\n  display: block;\n  content: '';\n  width: 14px;\n  height: 14px;\n  transform: rotate(45deg);\n  left: 8px;\n  z-index: 1;\n}\n.market-status-tooltip-top::before,\n.market-status-tooltip-bottom::before {\n  background: var(--tooltip-border);\n}\n.market-status-tooltip-top::after,\n.market-status-tooltip-bottom::after {\n  background: var(--tooltip-background);\n}\n.market-status-tooltip-bottom {\n  top: 25px;\n}\n.market-status-tooltip-bottom::before {\n  top: -8px;\n}\n.market-status-tooltip-bottom::after {\n  top: -6px;\n}\n.market-status-tooltip-top {\n  top: -50px;\n}\n.market-status-tooltip-top::before {\n  top: 30px;\n}\n.market-status-tooltip-top::after {\n  top: 28px;\n}\n.mfe-search-browse_list-group-header {\n  list-style: none;\n}\n.mfe-search-browse_list-group-header div {\n  padding-top: 20px;\n  padding-left: 36px;\n  text-transform: uppercase;\n  font-size: 11px;\n  font-weight: 400;\n}\n.mfe-search-browse_list-group-header--top div {\n  padding-top: 0;\n}\n.mfe-search-browse-options-view_list-container {\n  overflow-y: auto;\n  padding-bottom: 32px;\n}\n.mfe-search-browse-options-view_asset-class-header {\n  font-size: 15px;\n  font-weight: 600;\n  margin: 24px 0 16px 36px;\n}\n.mfe-search-browse-header_swap-rate-short,\n.mfe-search-browse-header_swap-rate-long {\n  position: relative;\n  -webkit-text-decoration: underline dotted #b0b0b8;\n          text-decoration: underline dotted #b0b0b8;\n}\n.mfe-search-browse-header_swap-rate-short .swap-band-info-tooltip {\n  left: -80px;\n}\n.mfe-search-browse-header_swap-rate-short .swap-band-info-tooltip::before,\n.mfe-search-browse-header_swap-rate-short .swap-band-info-tooltip::after {\n  left: 50%;\n  transform: translateX(-50%) rotate(45deg);\n}\n.mfe-search-browse-header_swap-rate-long .swap-band-info-tooltip {\n  right: 0;\n}\n.mfe-search-browse-header_swap-rate-long .swap-band-info-tooltip::before,\n.mfe-search-browse-header_swap-rate-long .swap-band-info-tooltip::after {\n  left: 80%;\n}\n.swap-band-info-tooltip {\n  position: absolute;\n  top: 30px;\n  width: 250px;\n  background-color: var(--tooltip-background);\n  color: var(--tooltip-text);\n  border: 1px solid var(--tooltip-border);\n  border-radius: 2px;\n  white-space: normal;\n  font-size: 13px;\n  font-weight: 400;\n  line-height: 20px;\n  box-shadow: var(--tooltip-shadow);\n  padding: 8px 16px;\n  z-index: 1;\n  pointer-events: none;\n}\n.swap-band-info-tooltip::before,\n.swap-band-info-tooltip::after {\n  position: absolute;\n  display: block;\n  content: '';\n  width: 14px;\n  height: 14px;\n  transform: rotate(45deg);\n  left: 8px;\n  z-index: 1;\n}\n.swap-band-info-tooltip::before {\n  background: var(--tooltip-border);\n  top: -8px;\n}\n.swap-band-info-tooltip::after {\n  background: var(--tooltip-background);\n  top: -6px;\n}\n.mfe-search-browse-header_currency-switch {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-shrink: 0;\n}\n.mfe-search-browse_currency-switch {\n  display: flex;\n  align-items: center;\n  grid-gap: 4px;\n  gap: 4px;\n  background: transparent;\n  border: none;\n  padding: 0;\n  margin: 0;\n  cursor: pointer;\n  flex-shrink: 0;\n}\n.mfe-search-browse_currency-switch:hover {\n  opacity: 0.8;\n}\n.mfe-search-browse_currency-switch .switch-icon {\n  height: 12px;\n  width: 12px;\n  background-image: var(--crypto-diagonal-arrows-switch-icon);\n  background-size: contain;\n  background-repeat: no-repeat;\n}\n.mfe-search-browse_currency-switch .currency-label {\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--market-movement-up);\n  text-transform: uppercase;\n}\n.mfe-search-browse--cryptocurrency .mfe-search-browse-header_sell,\n.mfe-search-browse--cryptocurrency .mfe-search-browse-header_buy {\n  width: 108px;\n  min-width: 108px;\n  max-width: 108px;\n}\n.mfe-search-browse--cryptocurrency .mfe-search-browse-header_sell-with-price-ticks,\n.mfe-search-browse--cryptocurrency .mfe-search-browse-header_buy-with-price-ticks {\n  width: 100px;\n  min-width: 100px;\n  max-width: 100px;\n}\n.mfe-search-browse-banners {\n  background: var(--workspace-panel-background);\n  padding: 0 16px 16px;\n}\n.mfe-search-browse-banner_cryptocurrency {\n  background-color: var(--attention-background);\n  border: 1px solid var(--cryptocurrency-banner-border-color);\n  padding: 12px 20px;\n  border-radius: 4px;\n}\n.mfe-search-browse-banner_cryptocurrency-label {\n  margin-right: 16px;\n  font-size: 16px;\n  font-weight: 600;\n}\n.mfe-search-browse-banner_cryptocurrency-link {\n  margin-top: 8px;\n}\n.mfe-search-browse-banner_cryptocurrency-link a {\n  font-size: 13px;\n  font-weight: 400;\n  color: var(--text-link);\n  text-decoration: none;\n}\n.mfe-search-browse-banner_cryptocurrency-link a:hover {\n  text-decoration: underline;\n}\n.mfe-search-browse-banner_cryptocurrency-icon {\n  position: relative;\n  top: 3px;\n  width: 10px;\n  height: 13px;\n  display: inline-block;\n  margin-left: 4px;\n  background-size: 10px;\n  background-repeat: no-repeat;\n  background-image: var(--icon-popout-blue);\n}\n.mfe-search-browse-banner_cryptocurrency-dubai {\n  display: flex;\n  align-items: center;\n  position: relative;\n  flex: 0 1 auto;\n  padding: 0 16px;\n  height: 65px;\n  border-style: solid;\n  border-color: var(--cryptocurrency-banner-border-color);\n  border-width: 1px;\n  border-radius: 8px;\n  background-image: var(--cryptocurrency-banner-background-image);\n}\n.mfe-search-browse-banner_cryptocurrency-dubai-text {\n  float: left;\n  position: relative;\n  min-height: 1px;\n  padding-left: 8px;\n  padding-right: 8px;\n  margin-right: 50px;\n}\n.mfe-search-browse-banner_cryptocurrency-dubai-text-link,\n.mfe-search-browse-banner_cryptocurrency-dubai-text-link:hover {\n  color: var(--cryptocurrency-banner-link-color);\n  text-decoration: none;\n  outline: none;\n}\n.mfe-search-browse-banner_cryptocurrency-dubai-icon {\n  position: absolute;\n  padding: 8px;\n  right: 25px;\n  top: 8px;\n  width: 48px;\n  height: 48px;\n  background-image: var(--cryptocurrency-banner-icon);\n}\n.mfe-search-browse-banner_crypto-account {\n  border-radius: 3px;\n  background: var(--crypto-coin-graphic) no-repeat, var(--spot-crypto-banner-background) padding-box, linear-gradient(180deg, #ff9d01 10%, #ff5d01 35%, #ff0000 75%, #ff0095 100%) border-box;\n  border: 2px solid transparent;\n  background-size: 125px;\n  background-position: 106% -25px, 0 0, 0 0;\n}\n.mfe-search-browse-banner_crypto-account_main {\n  padding: 10px 18px;\n}\n.mfe-search-browse-banner_crypto-account_content {\n  border-radius: 3px;\n}\n.mfe-search-browse-banner_crypto-account_content .heading-row,\n.mfe-search-browse-banner_crypto-account_content .action-row {\n  display: flex;\n  grid-gap: 10px;\n  gap: 10px;\n  flex-direction: row;\n  justify-content: flex-start;\n  align-items: center;\n}\n.mfe-search-browse-banner_crypto-account_content .heading {\n  color: var(--text-primary);\n  font-size: 18px;\n}\n.mfe-search-browse-banner_crypto-account_content .partner-branding {\n  border: 1px solid #e4eaf2;\n  border-radius: 22px;\n  height: 22px;\n}\n.mfe-search-browse-banner_crypto-account_content .partner-branding .mfe-search-browse-uphold_logo {\n  background-image: var(--powered-by-uphold);\n  background-size: 95px 20px;\n  width: 113px;\n  height: 22px;\n}\n.mfe-search-browse-banner_crypto-account_content .message {\n  color: var(--text-secondary);\n  font-size: 13px;\n}\n.mfe-search-browse-banner_crypto-account_line {\n  height: 1.6px;\n  background-color: var(--divider-border);\n  margin-bottom: 16px;\n}\n.mfe-search-browse-banner_crypto-account_risk-warning {\n  background: var(--crypto-risk-warning-background);\n  border-radius: 20px 20px 0 0;\n  color: var(--text-crypto-risk-warning);\n  font-size: 13px;\n  padding: 8px 18px;\n  text-align: left;\n}\n.mfe-search-browse-banner_crypto-account_risk-warning .mfe-search-browse-banner_crypto-account_learn-more-link {\n  color: var(--text-risk-warning);\n  text-decoration: underline;\n}\n.mfe-search-browse-banner_crypto-account_risk-warning .mfe-search-browse-banner_crypto-account_learn-more-link:hover {\n  color: var(--text-crypto-risk-warning);\n  text-decoration: underline;\n}\n.mfe-search-browse-banner_japanese-shares {\n  color: var(--text-color);\n  position: relative;\n  padding: 12px 20px;\n  border: 1px solid var(--collapsible-info-box-border-color);\n  border-radius: 4px;\n  background-color: var(--collapsible-info-box-bg-color);\n}\n.mfe-search-browse-banner_japanese-shares-icon {\n  position: relative;\n  top: 3px;\n  width: 10px;\n  height: 13px;\n  display: inline-block;\n  margin-left: 4px;\n  background-size: 10px;\n  background-repeat: no-repeat;\n  background-image: var(--icon-popout-blue);\n}\n.mfe-search-browse-banner_japanese-shares p {\n  margin: 8px 0 0;\n}\n.mfe-search-browse-banner_japanese-shares a.mfe-search-browse-banner_japanese-shares-link {\n  font-size: 13px;\n  color: var(--link-primary-color);\n  text-decoration: none;\n}\n.mfe-search-browse-banner_japanese-shares a.mfe-search-browse-banner_japanese-shares-link:hover {\n  text-decoration: underline;\n}\n",""]),e.exports=t},function(e,t,r){"use strict"
e.exports=function(e){var t=[]
return t.toString=function(){return this.map((function(t){var r=function(e,t){var r=e[1]||"",n=e[3]
if(!n)return r
if(t&&"function"==typeof btoa){var a=(s=n,i=btoa(unescape(encodeURIComponent(JSON.stringify(s)))),c="sourceMappingURL=data:application/json;charset=utf-8;base64,".concat(i),"/*# ".concat(c," */")),o=n.sources.map((function(e){return"/*# sourceURL=".concat(n.sourceRoot||"").concat(e," */")}))
return[r].concat(o).concat([a]).join("\n")}var s,i,c
return[r].join("\n")}(t,e)
return t[2]?"@media ".concat(t[2]," {").concat(r,"}"):r})).join("")},t.i=function(e,r,n){"string"==typeof e&&(e=[[null,e,""]])
var a={}
if(n)for(var o=0;o<this.length;o++){var s=this[o][0]
null!=s&&(a[s]=!0)}for(var i=0;i<e.length;i++){var c=[].concat(e[i])
n&&a[c[0]]||(r&&(c[2]?c[2]="".concat(r," and ").concat(c[2]):c[2]=r),t.push(c))}},t}},function(e,t,r){"use strict"
Object.defineProperty(t,"__esModule",{value:!0})
const n=r(0)
t.default=function(e,t,r){(0,n.useEffect)((()=>{if(!t)return
const n=r=>{e.current&&!e.current.contains(r.target)&&t(r)}
return document.addEventListener("mousedown",n,r),()=>{document.removeEventListener("mousedown",n,r)}}))}},function(e,t,r){"use strict"
var n=r(75),a={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},o={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},s={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},i={}
function c(e){return n.isMemo(e)?s:i[e.$$typeof]||a}i[n.ForwardRef]={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},i[n.Memo]=s
var l=Object.defineProperty,u=Object.getOwnPropertyNames,p=Object.getOwnPropertySymbols,f=Object.getOwnPropertyDescriptor,d=Object.getPrototypeOf,m=Object.prototype
e.exports=function e(t,r,n){if("string"!=typeof r){if(m){var a=d(r)
a&&a!==m&&e(t,a,n)}var s=u(r)
p&&(s=s.concat(p(r)))
for(var i=c(t),h=c(r),g=0;g<s.length;++g){var b=s[g]
if(!(o[b]||n&&n[b]||h&&h[b]||i&&i[b])){var y=f(r,b)
try{l(t,b,y)}catch(v){}}}}return t}},function(e,t,r){"use strict"
e.exports=r(76)},function(e,t,r){"use strict"

;/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var n="function"==typeof Symbol&&Symbol.for,a=n?Symbol.for("react.element"):60103,o=n?Symbol.for("react.portal"):60106,s=n?Symbol.for("react.fragment"):60107,i=n?Symbol.for("react.strict_mode"):60108,c=n?Symbol.for("react.profiler"):60114,l=n?Symbol.for("react.provider"):60109,u=n?Symbol.for("react.context"):60110,p=n?Symbol.for("react.async_mode"):60111,f=n?Symbol.for("react.concurrent_mode"):60111,d=n?Symbol.for("react.forward_ref"):60112,m=n?Symbol.for("react.suspense"):60113,h=n?Symbol.for("react.suspense_list"):60120,g=n?Symbol.for("react.memo"):60115,b=n?Symbol.for("react.lazy"):60116,y=n?Symbol.for("react.block"):60121,v=n?Symbol.for("react.fundamental"):60117,w=n?Symbol.for("react.responder"):60118,E=n?Symbol.for("react.scope"):60119
function _(e){if("object"==typeof e&&null!==e){var t=e.$$typeof
switch(t){case a:switch(e=e.type){case p:case f:case s:case c:case i:case m:return e
default:switch(e=e&&e.$$typeof){case u:case d:case b:case g:case l:return e
default:return t}}case o:return t}}}function x(e){return _(e)===f}t.AsyncMode=p,t.ConcurrentMode=f,t.ContextConsumer=u,t.ContextProvider=l,t.Element=a,t.ForwardRef=d,t.Fragment=s,t.Lazy=b,t.Memo=g,t.Portal=o,t.Profiler=c,t.StrictMode=i,t.Suspense=m,t.isAsyncMode=function(e){return x(e)||_(e)===p},t.isConcurrentMode=x,t.isContextConsumer=function(e){return _(e)===u},t.isContextProvider=function(e){return _(e)===l},t.isElement=function(e){return"object"==typeof e&&null!==e&&e.$$typeof===a},t.isForwardRef=function(e){return _(e)===d},t.isFragment=function(e){return _(e)===s},t.isLazy=function(e){return _(e)===b},t.isMemo=function(e){return _(e)===g},t.isPortal=function(e){return _(e)===o},t.isProfiler=function(e){return _(e)===c},t.isStrictMode=function(e){return _(e)===i},t.isSuspense=function(e){return _(e)===m},t.isValidElementType=function(e){return"string"==typeof e||"function"==typeof e||e===s||e===f||e===c||e===i||e===m||e===h||"object"==typeof e&&null!==e&&(e.$$typeof===b||e.$$typeof===g||e.$$typeof===l||e.$$typeof===u||e.$$typeof===d||e.$$typeof===v||e.$$typeof===w||e.$$typeof===E||e.$$typeof===y)},t.typeOf=_},function(e,t,r){var n=r(78),a=r(79),o=r(86),s=RegExp("['’]","g")
e.exports=function(e){return function(t){return n(o(a(t).replace(s,"")),e,"")}}},function(e,t){e.exports=function(e,t,r,n){var a=-1,o=null==e?0:e.length
for(n&&o&&(r=e[++a]);++a<o;)r=t(r,e[a],a,e)
return r}},function(e,t,r){var n=r(80),a=r(41),o=/[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g,s=RegExp("[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]","g")
e.exports=function(e){return(e=a(e))&&e.replace(o,n).replace(s,"")}},function(e,t,r){var n=r(81)({"À":"A","Á":"A","Â":"A","Ã":"A","Ä":"A","Å":"A","à":"a","á":"a","â":"a","ã":"a","ä":"a","å":"a","Ç":"C","ç":"c","Ð":"D","ð":"d","È":"E","É":"E","Ê":"E","Ë":"E","è":"e","é":"e","ê":"e","ë":"e","Ì":"I","Í":"I","Î":"I","Ï":"I","ì":"i","í":"i","î":"i","ï":"i","Ñ":"N","ñ":"n","Ò":"O","Ó":"O","Ô":"O","Õ":"O","Ö":"O","Ø":"O","ò":"o","ó":"o","ô":"o","õ":"o","ö":"o","ø":"o","Ù":"U","Ú":"U","Û":"U","Ü":"U","ù":"u","ú":"u","û":"u","ü":"u","Ý":"Y","ý":"y","ÿ":"y","Æ":"Ae","æ":"ae","Þ":"Th","þ":"th","ß":"ss","Ā":"A","Ă":"A","Ą":"A","ā":"a","ă":"a","ą":"a","Ć":"C","Ĉ":"C","Ċ":"C","Č":"C","ć":"c","ĉ":"c","ċ":"c","č":"c","Ď":"D","Đ":"D","ď":"d","đ":"d","Ē":"E","Ĕ":"E","Ė":"E","Ę":"E","Ě":"E","ē":"e","ĕ":"e","ė":"e","ę":"e","ě":"e","Ĝ":"G","Ğ":"G","Ġ":"G","Ģ":"G","ĝ":"g","ğ":"g","ġ":"g","ģ":"g","Ĥ":"H","Ħ":"H","ĥ":"h","ħ":"h","Ĩ":"I","Ī":"I","Ĭ":"I","Į":"I","İ":"I","ĩ":"i","ī":"i","ĭ":"i","į":"i","ı":"i","Ĵ":"J","ĵ":"j","Ķ":"K","ķ":"k","ĸ":"k","Ĺ":"L","Ļ":"L","Ľ":"L","Ŀ":"L","Ł":"L","ĺ":"l","ļ":"l","ľ":"l","ŀ":"l","ł":"l","Ń":"N","Ņ":"N","Ň":"N","Ŋ":"N","ń":"n","ņ":"n","ň":"n","ŋ":"n","Ō":"O","Ŏ":"O","Ő":"O","ō":"o","ŏ":"o","ő":"o","Ŕ":"R","Ŗ":"R","Ř":"R","ŕ":"r","ŗ":"r","ř":"r","Ś":"S","Ŝ":"S","Ş":"S","Š":"S","ś":"s","ŝ":"s","ş":"s","š":"s","Ţ":"T","Ť":"T","Ŧ":"T","ţ":"t","ť":"t","ŧ":"t","Ũ":"U","Ū":"U","Ŭ":"U","Ů":"U","Ű":"U","Ų":"U","ũ":"u","ū":"u","ŭ":"u","ů":"u","ű":"u","ų":"u","Ŵ":"W","ŵ":"w","Ŷ":"Y","ŷ":"y","Ÿ":"Y","Ź":"Z","Ż":"Z","Ž":"Z","ź":"z","ż":"z","ž":"z","Ĳ":"IJ","ĳ":"ij","Œ":"Oe","œ":"oe","ŉ":"'n","ſ":"s"})
e.exports=n},function(e,t){e.exports=function(e){return function(t){return null==e?void 0:e[t]}}},function(e,t,r){var n=r(32),a=r(83),o=r(26),s=r(42),i=n?n.prototype:void 0,c=i?i.toString:void 0
e.exports=function e(t){if("string"==typeof t)return t
if(o(t))return a(t,e)+""
if(s(t))return c?c.call(t):""
var r=t+""
return"0"==r&&1/t==-Infinity?"-0":r}},function(e,t){e.exports=function(e,t){for(var r=-1,n=null==e?0:e.length,a=Array(n);++r<n;)a[r]=t(e[r],r,e)
return a}},function(e,t,r){var n=r(32),a=Object.prototype,o=a.hasOwnProperty,s=a.toString,i=n?n.toStringTag:void 0
e.exports=function(e){var t=o.call(e,i),r=e[i]
try{e[i]=void 0
var n=!0}catch(c){}var a=s.call(e)
return n&&(t?e[i]=r:delete e[i]),a}},function(e,t){var r=Object.prototype.toString
e.exports=function(e){return r.call(e)}},function(e,t,r){var n=r(87),a=r(88),o=r(41),s=r(89)
e.exports=function(e,t,r){return e=o(e),void 0===(t=r?void 0:t)?a(e)?s(e):n(e):e.match(t)||[]}},function(e,t){var r=/[^\x00-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g
e.exports=function(e){return e.match(r)||[]}},function(e,t){var r=/[a-z][A-Z]|[A-Z]{2}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/
e.exports=function(e){return r.test(e)}},function(e,t){var r="\\ud800-\\udfff",n="\\u2700-\\u27bf",a="a-z\\xdf-\\xf6\\xf8-\\xff",o="A-Z\\xc0-\\xd6\\xd8-\\xde",s="\\xac\\xb1\\xd7\\xf7\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf\\u2000-\\u206f \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000",i="["+s+"]",c="\\d+",l="["+n+"]",u="["+a+"]",p="[^"+r+s+c+n+a+o+"]",f="(?:\\ud83c[\\udde6-\\uddff]){2}",d="[\\ud800-\\udbff][\\udc00-\\udfff]",m="["+o+"]",h="(?:"+u+"|"+p+")",g="(?:"+m+"|"+p+")",b="(?:['’](?:d|ll|m|re|s|t|ve))?",y="(?:['’](?:D|LL|M|RE|S|T|VE))?",v="(?:[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]|\\ud83c[\\udffb-\\udfff])?",w="[\\ufe0e\\ufe0f]?",E=w+v+("(?:\\u200d(?:"+["[^"+r+"]",f,d].join("|")+")"+w+v+")*"),_="(?:"+[l,f,d].join("|")+")"+E,x=RegExp([m+"?"+u+"+"+b+"(?="+[i,m,"$"].join("|")+")",g+"+"+y+"(?="+[i,m+h,"$"].join("|")+")",m+"?"+h+"+"+b,m+"+"+y,"\\d*(?:1ST|2ND|3RD|(?![123])\\dTH)(?=\\b|[a-z_])","\\d*(?:1st|2nd|3rd|(?![123])\\dth)(?=\\b|[A-Z_])",c,_].join("|"),"g")
e.exports=function(e){return e.match(x)||[]}},function(e,t,r){var n=r(91),a=r(97),o=Object.prototype.hasOwnProperty,s=a((function(e,t,r){o.call(e,r)?e[r].push(t):n(e,r,[t])}))
e.exports=s},function(e,t,r){var n=r(92)
e.exports=function(e,t,r){"__proto__"==t&&n?n(e,t,{configurable:!0,enumerable:!0,value:r,writable:!0}):e[t]=r}},function(e,t,r){var n=r(28),a=function(){try{var e=n(Object,"defineProperty")
return e({},"",{}),e}catch(t){}}()
e.exports=a},function(e,t,r){var n=r(51),a=r(94),o=r(43),s=r(52),i=/^\[object .+?Constructor\]$/,c=Function.prototype,l=Object.prototype,u=c.toString,p=l.hasOwnProperty,f=RegExp("^"+u.call(p).replace(/[\\^$.*+?()[\]{}|]/g,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$")
e.exports=function(e){return!(!o(e)||a(e))&&(n(e)?f:i).test(s(e))}},function(e,t,r){var n,a=r(95),o=(n=/[^.]+$/.exec(a&&a.keys&&a.keys.IE_PROTO||""))?"Symbol(src)_1."+n:""
e.exports=function(e){return!!o&&o in e}},function(e,t,r){var n=r(25)["__core-js_shared__"]
e.exports=n},function(e,t){e.exports=function(e,t){return null==e?void 0:e[t]}},function(e,t,r){var n=r(98),a=r(99),o=r(116),s=r(26)
e.exports=function(e,t){return function(r,i){var c=s(r)?n:a,l=t?t():{}
return c(r,e,o(i,2),l)}}},function(e,t){e.exports=function(e,t,r,n){for(var a=-1,o=null==e?0:e.length;++a<o;){var s=e[a]
t(n,s,r(s),e)}return n}},function(e,t,r){var n=r(100)
e.exports=function(e,t,r,a){return n(e,(function(e,n,o){t(a,e,r(e),o)})),a}},function(e,t,r){var n=r(101),a=r(115)(n)
e.exports=a},function(e,t,r){var n=r(102),a=r(44)
e.exports=function(e,t){return e&&n(e,t,a)}},function(e,t,r){var n=r(103)()
e.exports=n},function(e,t){e.exports=function(e){return function(t,r,n){for(var a=-1,o=Object(t),s=n(t),i=s.length;i--;){var c=s[e?i:++a]
if(!1===r(o[c],c,o))break}return t}}},function(e,t,r){var n=r(105),a=r(53),o=r(26),s=r(54),i=r(56),c=r(57),l=Object.prototype.hasOwnProperty
e.exports=function(e,t){var r=o(e),u=!r&&a(e),p=!r&&!u&&s(e),f=!r&&!u&&!p&&c(e),d=r||u||p||f,m=d?n(e.length,String):[],h=m.length
for(var g in e)!t&&!l.call(e,g)||d&&("length"==g||p&&("offset"==g||"parent"==g)||f&&("buffer"==g||"byteLength"==g||"byteOffset"==g)||i(g,h))||m.push(g)
return m}},function(e,t){e.exports=function(e,t){for(var r=-1,n=Array(e);++r<e;)n[r]=t(r)
return n}},function(e,t,r){var n=r(30),a=r(31)
e.exports=function(e){return a(e)&&"[object Arguments]"==n(e)}},function(e,t){e.exports=function(){return!1}},function(e,t,r){var n=r(30),a=r(45),o=r(31),s={}
s["[object Float32Array]"]=s["[object Float64Array]"]=s["[object Int8Array]"]=s["[object Int16Array]"]=s["[object Int32Array]"]=s["[object Uint8Array]"]=s["[object Uint8ClampedArray]"]=s["[object Uint16Array]"]=s["[object Uint32Array]"]=!0,s["[object Arguments]"]=s["[object Array]"]=s["[object ArrayBuffer]"]=s["[object Boolean]"]=s["[object DataView]"]=s["[object Date]"]=s["[object Error]"]=s["[object Function]"]=s["[object Map]"]=s["[object Number]"]=s["[object Object]"]=s["[object RegExp]"]=s["[object Set]"]=s["[object String]"]=s["[object WeakMap]"]=!1,e.exports=function(e){return o(e)&&a(e.length)&&!!s[n(e)]}},function(e,t){e.exports=function(e){return function(t){return e(t)}}},function(e,t,r){(function(e){var n=r(50),a=t&&!t.nodeType&&t,o=a&&"object"==typeof e&&e&&!e.nodeType&&e,s=o&&o.exports===a&&n.process,i=function(){try{var e=o&&o.require&&o.require("util").types
return e||s&&s.binding&&s.binding("util")}catch(t){}}()
e.exports=i}).call(this,r(55)(e))},function(e,t,r){var n=r(112),a=r(113),o=Object.prototype.hasOwnProperty
e.exports=function(e){if(!n(e))return a(e)
var t=[]
for(var r in Object(e))o.call(e,r)&&"constructor"!=r&&t.push(r)
return t}},function(e,t){var r=Object.prototype
e.exports=function(e){var t=e&&e.constructor
return e===("function"==typeof t&&t.prototype||r)}},function(e,t,r){var n=r(114)(Object.keys,Object)
e.exports=n},function(e,t){e.exports=function(e,t){return function(r){return e(t(r))}}},function(e,t,r){var n=r(58)
e.exports=function(e,t){return function(r,a){if(null==r)return r
if(!n(r))return e(r,a)
for(var o=r.length,s=t?o:-1,i=Object(r);(t?s--:++s<o)&&!1!==a(i[s],s,i););return r}}},function(e,t,r){var n=r(117),a=r(164),o=r(172),s=r(26),i=r(173)
e.exports=function(e){return"function"==typeof e?e:null==e?o:"object"==typeof e?s(e)?a(e[0],e[1]):n(e):i(e)}},function(e,t,r){var n=r(118),a=r(163),o=r(64)
e.exports=function(e){var t=a(e)
return 1==t.length&&t[0][2]?o(t[0][0],t[0][1]):function(r){return r===e||n(r,e,t)}}},function(e,t,r){var n=r(59),a=r(61)
e.exports=function(e,t,r,o){var s=r.length,i=s,c=!o
if(null==e)return!i
for(e=Object(e);s--;){var l=r[s]
if(c&&l[2]?l[1]!==e[l[0]]:!(l[0]in e))return!1}for(;++s<i;){var u=(l=r[s])[0],p=e[u],f=l[1]
if(c&&l[2]){if(void 0===p&&!(u in e))return!1}else{var d=new n
if(o)var m=o(p,f,u,e,t,d)
if(!(void 0===m?a(f,p,3,o,d):m))return!1}}return!0}},function(e,t){e.exports=function(){this.__data__=[],this.size=0}},function(e,t,r){var n=r(34),a=Array.prototype.splice
e.exports=function(e){var t=this.__data__,r=n(t,e)
return!(r<0)&&(r==t.length-1?t.pop():a.call(t,r,1),--this.size,!0)}},function(e,t,r){var n=r(34)
e.exports=function(e){var t=this.__data__,r=n(t,e)
return r<0?void 0:t[r][1]}},function(e,t,r){var n=r(34)
e.exports=function(e){return n(this.__data__,e)>-1}},function(e,t,r){var n=r(34)
e.exports=function(e,t){var r=this.__data__,a=n(r,e)
return a<0?(++this.size,r.push([e,t])):r[a][1]=t,this}},function(e,t,r){var n=r(33)
e.exports=function(){this.__data__=new n,this.size=0}},function(e,t){e.exports=function(e){var t=this.__data__,r=t.delete(e)
return this.size=t.size,r}},function(e,t){e.exports=function(e){return this.__data__.get(e)}},function(e,t){e.exports=function(e){return this.__data__.has(e)}},function(e,t,r){var n=r(33),a=r(46),o=r(47)
e.exports=function(e,t){var r=this.__data__
if(r instanceof n){var s=r.__data__
if(!a||s.length<199)return s.push([e,t]),this.size=++r.size,this
r=this.__data__=new o(s)}return r.set(e,t),this.size=r.size,this}},function(e,t,r){var n=r(130),a=r(33),o=r(46)
e.exports=function(){this.size=0,this.__data__={hash:new n,map:new(o||a),string:new n}}},function(e,t,r){var n=r(131),a=r(132),o=r(133),s=r(134),i=r(135)
function c(e){var t=-1,r=null==e?0:e.length
for(this.clear();++t<r;){var n=e[t]
this.set(n[0],n[1])}}c.prototype.clear=n,c.prototype.delete=a,c.prototype.get=o,c.prototype.has=s,c.prototype.set=i,e.exports=c},function(e,t,r){var n=r(35)
e.exports=function(){this.__data__=n?n(null):{},this.size=0}},function(e,t){e.exports=function(e){var t=this.has(e)&&delete this.__data__[e]
return this.size-=t?1:0,t}},function(e,t,r){var n=r(35),a=Object.prototype.hasOwnProperty
e.exports=function(e){var t=this.__data__
if(n){var r=t[e]
return"__lodash_hash_undefined__"===r?void 0:r}return a.call(t,e)?t[e]:void 0}},function(e,t,r){var n=r(35),a=Object.prototype.hasOwnProperty
e.exports=function(e){var t=this.__data__
return n?void 0!==t[e]:a.call(t,e)}},function(e,t,r){var n=r(35)
e.exports=function(e,t){var r=this.__data__
return this.size+=this.has(e)?0:1,r[e]=n&&void 0===t?"__lodash_hash_undefined__":t,this}},function(e,t,r){var n=r(36)
e.exports=function(e){var t=n(this,e).delete(e)
return this.size-=t?1:0,t}},function(e,t){e.exports=function(e){var t=typeof e
return"string"==t||"number"==t||"symbol"==t||"boolean"==t?"__proto__"!==e:null===e}},function(e,t,r){var n=r(36)
e.exports=function(e){return n(this,e).get(e)}},function(e,t,r){var n=r(36)
e.exports=function(e){return n(this,e).has(e)}},function(e,t,r){var n=r(36)
e.exports=function(e,t){var r=n(this,e),a=r.size
return r.set(e,t),this.size+=r.size==a?0:1,this}},function(e,t,r){var n=r(59),a=r(62),o=r(147),s=r(151),i=r(158),c=r(26),l=r(54),u=r(57),p="[object Arguments]",f="[object Array]",d="[object Object]",m=Object.prototype.hasOwnProperty
e.exports=function(e,t,r,h,g,b){var y=c(e),v=c(t),w=y?f:i(e),E=v?f:i(t),_=(w=w==p?d:w)==d,x=(E=E==p?d:E)==d,S=w==E
if(S&&l(e)){if(!l(t))return!1
y=!0,_=!1}if(S&&!_)return b||(b=new n),y||u(e)?a(e,t,r,h,g,b):o(e,t,w,r,h,g,b)
if(!(1&r)){var T=_&&m.call(e,"__wrapped__"),N=x&&m.call(t,"__wrapped__")
if(T||N){var k=T?e.value():e,O=N?t.value():t
return b||(b=new n),g(k,O,r,h,b)}}return!!S&&(b||(b=new n),s(e,t,r,h,g,b))}},function(e,t,r){var n=r(47),a=r(143),o=r(144)
function s(e){var t=-1,r=null==e?0:e.length
for(this.__data__=new n;++t<r;)this.add(e[t])}s.prototype.add=s.prototype.push=a,s.prototype.has=o,e.exports=s},function(e,t){e.exports=function(e){return this.__data__.set(e,"__lodash_hash_undefined__"),this}},function(e,t){e.exports=function(e){return this.__data__.has(e)}},function(e,t){e.exports=function(e,t){for(var r=-1,n=null==e?0:e.length;++r<n;)if(t(e[r],r,e))return!0
return!1}},function(e,t){e.exports=function(e,t){return e.has(t)}},function(e,t,r){var n=r(32),a=r(148),o=r(60),s=r(62),i=r(149),c=r(150),l=n?n.prototype:void 0,u=l?l.valueOf:void 0
e.exports=function(e,t,r,n,l,p,f){switch(r){case"[object DataView]":if(e.byteLength!=t.byteLength||e.byteOffset!=t.byteOffset)return!1
e=e.buffer,t=t.buffer
case"[object ArrayBuffer]":return!(e.byteLength!=t.byteLength||!p(new a(e),new a(t)))
case"[object Boolean]":case"[object Date]":case"[object Number]":return o(+e,+t)
case"[object Error]":return e.name==t.name&&e.message==t.message
case"[object RegExp]":case"[object String]":return e==t+""
case"[object Map]":var d=i
case"[object Set]":var m=1&n
if(d||(d=c),e.size!=t.size&&!m)return!1
var h=f.get(e)
if(h)return h==t
n|=2,f.set(e,t)
var g=s(d(e),d(t),n,l,p,f)
return f.delete(e),g
case"[object Symbol]":if(u)return u.call(e)==u.call(t)}return!1}},function(e,t,r){var n=r(25).Uint8Array
e.exports=n},function(e,t){e.exports=function(e){var t=-1,r=Array(e.size)
return e.forEach((function(e,n){r[++t]=[n,e]})),r}},function(e,t){e.exports=function(e){var t=-1,r=Array(e.size)
return e.forEach((function(e){r[++t]=e})),r}},function(e,t,r){var n=r(152),a=Object.prototype.hasOwnProperty
e.exports=function(e,t,r,o,s,i){var c=1&r,l=n(e),u=l.length
if(u!=n(t).length&&!c)return!1
for(var p=u;p--;){var f=l[p]
if(!(c?f in t:a.call(t,f)))return!1}var d=i.get(e)
if(d&&i.get(t))return d==t
var m=!0
i.set(e,t),i.set(t,e)
for(var h=c;++p<u;){var g=e[f=l[p]],b=t[f]
if(o)var y=c?o(b,g,f,t,e,i):o(g,b,f,e,t,i)
if(!(void 0===y?g===b||s(g,b,r,o,i):y)){m=!1
break}h||(h="constructor"==f)}if(m&&!h){var v=e.constructor,w=t.constructor
v==w||!("constructor"in e)||!("constructor"in t)||"function"==typeof v&&v instanceof v&&"function"==typeof w&&w instanceof w||(m=!1)}return i.delete(e),i.delete(t),m}},function(e,t,r){var n=r(153),a=r(155),o=r(44)
e.exports=function(e){return n(e,o,a)}},function(e,t,r){var n=r(154),a=r(26)
e.exports=function(e,t,r){var o=t(e)
return a(e)?o:n(o,r(e))}},function(e,t){e.exports=function(e,t){for(var r=-1,n=t.length,a=e.length;++r<n;)e[a+r]=t[r]
return e}},function(e,t,r){var n=r(156),a=r(157),o=Object.prototype.propertyIsEnumerable,s=Object.getOwnPropertySymbols,i=s?function(e){return null==e?[]:(e=Object(e),n(s(e),(function(t){return o.call(e,t)})))}:a
e.exports=i},function(e,t){e.exports=function(e,t){for(var r=-1,n=null==e?0:e.length,a=0,o=[];++r<n;){var s=e[r]
t(s,r,e)&&(o[a++]=s)}return o}},function(e,t){e.exports=function(){return[]}},function(e,t,r){var n=r(159),a=r(46),o=r(160),s=r(161),i=r(162),c=r(30),l=r(52),u="[object Map]",p="[object Promise]",f="[object Set]",d="[object WeakMap]",m="[object DataView]",h=l(n),g=l(a),b=l(o),y=l(s),v=l(i),w=c;(n&&w(new n(new ArrayBuffer(1)))!=m||a&&w(new a)!=u||o&&w(o.resolve())!=p||s&&w(new s)!=f||i&&w(new i)!=d)&&(w=function(e){var t=c(e),r="[object Object]"==t?e.constructor:void 0,n=r?l(r):""
if(n)switch(n){case h:return m
case g:return u
case b:return p
case y:return f
case v:return d}return t}),e.exports=w},function(e,t,r){var n=r(28)(r(25),"DataView")
e.exports=n},function(e,t,r){var n=r(28)(r(25),"Promise")
e.exports=n},function(e,t,r){var n=r(28)(r(25),"Set")
e.exports=n},function(e,t,r){var n=r(28)(r(25),"WeakMap")
e.exports=n},function(e,t,r){var n=r(63),a=r(44)
e.exports=function(e){for(var t=a(e),r=t.length;r--;){var o=t[r],s=e[o]
t[r]=[o,s,n(s)]}return t}},function(e,t,r){var n=r(61),a=r(165),o=r(169),s=r(48),i=r(63),c=r(64),l=r(37)
e.exports=function(e,t){return s(e)&&i(t)?c(l(e),t):function(r){var s=a(r,e)
return void 0===s&&s===t?o(r,e):n(t,s,3)}}},function(e,t,r){var n=r(65)
e.exports=function(e,t,r){var a=null==e?void 0:n(e,t)
return void 0===a?r:a}},function(e,t,r){var n=r(167),a=/[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,o=/\\(\\)?/g,s=n((function(e){var t=[]
return 46===e.charCodeAt(0)&&t.push(""),e.replace(a,(function(e,r,n,a){t.push(n?a.replace(o,"$1"):r||e)})),t}))
e.exports=s},function(e,t,r){var n=r(168)
e.exports=function(e){var t=n(e,(function(e){return 500===r.size&&r.clear(),e})),r=t.cache
return t}},function(e,t,r){var n=r(47)
function a(e,t){if("function"!=typeof e||null!=t&&"function"!=typeof t)throw new TypeError("Expected a function")
var r=function(){var n=arguments,a=t?t.apply(this,n):n[0],o=r.cache
if(o.has(a))return o.get(a)
var s=e.apply(this,n)
return r.cache=o.set(a,s)||o,s}
return r.cache=new(a.Cache||n),r}a.Cache=n,e.exports=a},function(e,t,r){var n=r(170),a=r(171)
e.exports=function(e,t){return null!=e&&a(e,t,n)}},function(e,t){e.exports=function(e,t){return null!=e&&t in Object(e)}},function(e,t,r){var n=r(66),a=r(53),o=r(26),s=r(56),i=r(45),c=r(37)
e.exports=function(e,t,r){for(var l=-1,u=(t=n(t,e)).length,p=!1;++l<u;){var f=c(t[l])
if(!(p=null!=e&&r(e,f)))break
e=e[f]}return p||++l!=u?p:!!(u=null==e?0:e.length)&&i(u)&&s(f,u)&&(o(e)||a(e))}},function(e,t){e.exports=function(e){return e}},function(e,t,r){var n=r(174),a=r(175),o=r(48),s=r(37)
e.exports=function(e){return o(e)?n(s(e)):a(e)}},function(e,t){e.exports=function(e){return function(t){return null==t?void 0:t[e]}}},function(e,t,r){var n=r(65)
e.exports=function(e){return function(t){return n(t,e)}}},function(e,t,r){"use strict"
r.r(t)
var n=r(0),a=r.n(n),o=r(69),s=r.n(o),i=function(e,t){return i=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r])},i(e,t)}
function c(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Class extends value "+String(t)+" is not a constructor or null")
function r(){this.constructor=e}i(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r)}var l=function(){return l=Object.assign||function(e){for(var t,r=1,n=arguments.length;r<n;r++)for(var a in t=arguments[r])Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a])
return e},l.apply(this,arguments)}
function u(e,t){var r={}
for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&t.indexOf(n)<0&&(r[n]=e[n])
if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var a=0
for(n=Object.getOwnPropertySymbols(e);a<n.length;a++)t.indexOf(n[a])<0&&Object.prototype.propertyIsEnumerable.call(e,n[a])&&(r[n[a]]=e[n[a]])}return r}Object.create
function p(e,t,r){if(r||2===arguments.length)for(var n,a=0,o=t.length;a<o;a++)!n&&a in t||(n||(n=Array.prototype.slice.call(t,0,a)),n[a]=t[a])
return e.concat(n||Array.prototype.slice.call(t))}Object.create
r(74)
var f,d,m
function h(e,t,r){if(void 0===r&&(r=Error),!e)throw new r(t)}function g(e){return e.type===d.literal}function b(e){return e.type===d.argument}function y(e){return e.type===d.number}function v(e){return e.type===d.date}function w(e){return e.type===d.time}function E(e){return e.type===d.select}function _(e){return e.type===d.plural}function x(e){return e.type===d.pound}function S(e){return e.type===d.tag}function T(e){return!(!e||"object"!=typeof e||e.type!==m.number)}function N(e){return!(!e||"object"!=typeof e||e.type!==m.dateTime)}(function(e){e[e.EXPECT_ARGUMENT_CLOSING_BRACE=1]="EXPECT_ARGUMENT_CLOSING_BRACE",e[e.EMPTY_ARGUMENT=2]="EMPTY_ARGUMENT",e[e.MALFORMED_ARGUMENT=3]="MALFORMED_ARGUMENT",e[e.EXPECT_ARGUMENT_TYPE=4]="EXPECT_ARGUMENT_TYPE",e[e.INVALID_ARGUMENT_TYPE=5]="INVALID_ARGUMENT_TYPE",e[e.EXPECT_ARGUMENT_STYLE=6]="EXPECT_ARGUMENT_STYLE",e[e.INVALID_NUMBER_SKELETON=7]="INVALID_NUMBER_SKELETON",e[e.INVALID_DATE_TIME_SKELETON=8]="INVALID_DATE_TIME_SKELETON",e[e.EXPECT_NUMBER_SKELETON=9]="EXPECT_NUMBER_SKELETON",e[e.EXPECT_DATE_TIME_SKELETON=10]="EXPECT_DATE_TIME_SKELETON",e[e.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE=11]="UNCLOSED_QUOTE_IN_ARGUMENT_STYLE",e[e.EXPECT_SELECT_ARGUMENT_OPTIONS=12]="EXPECT_SELECT_ARGUMENT_OPTIONS",e[e.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE=13]="EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE",e[e.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE=14]="INVALID_PLURAL_ARGUMENT_OFFSET_VALUE",e[e.EXPECT_SELECT_ARGUMENT_SELECTOR=15]="EXPECT_SELECT_ARGUMENT_SELECTOR",e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR=16]="EXPECT_PLURAL_ARGUMENT_SELECTOR",e[e.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT=17]="EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT",e[e.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT=18]="EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT",e[e.INVALID_PLURAL_ARGUMENT_SELECTOR=19]="INVALID_PLURAL_ARGUMENT_SELECTOR",e[e.DUPLICATE_PLURAL_ARGUMENT_SELECTOR=20]="DUPLICATE_PLURAL_ARGUMENT_SELECTOR",e[e.DUPLICATE_SELECT_ARGUMENT_SELECTOR=21]="DUPLICATE_SELECT_ARGUMENT_SELECTOR",e[e.MISSING_OTHER_CLAUSE=22]="MISSING_OTHER_CLAUSE",e[e.INVALID_TAG=23]="INVALID_TAG",e[e.INVALID_TAG_NAME=25]="INVALID_TAG_NAME",e[e.UNMATCHED_CLOSING_TAG=26]="UNMATCHED_CLOSING_TAG",e[e.UNCLOSED_TAG=27]="UNCLOSED_TAG"})(f||(f={})),function(e){e[e.literal=0]="literal",e[e.argument=1]="argument",e[e.number=2]="number",e[e.date=3]="date",e[e.time=4]="time",e[e.select=5]="select",e[e.plural=6]="plural",e[e.pound=7]="pound",e[e.tag=8]="tag"}(d||(d={})),function(e){e[e.number=0]="number",e[e.dateTime=1]="dateTime"}(m||(m={}))
var k=/[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/,O=/(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g
function R(e){var t={}
return e.replace(O,(function(e){var r=e.length
switch(e[0]){case"G":t.era=4===r?"long":5===r?"narrow":"short"
break
case"y":t.year=2===r?"2-digit":"numeric"
break
case"Y":case"u":case"U":case"r":throw new RangeError("`Y/u/U/r` (year) patterns are not supported, use `y` instead")
case"q":case"Q":throw new RangeError("`q/Q` (quarter) patterns are not supported")
case"M":case"L":t.month=["numeric","2-digit","short","long","narrow"][r-1]
break
case"w":case"W":throw new RangeError("`w/W` (week) patterns are not supported")
case"d":t.day=["numeric","2-digit"][r-1]
break
case"D":case"F":case"g":throw new RangeError("`D/F/g` (day) patterns are not supported, use `d` instead")
case"E":t.weekday=4===r?"short":5===r?"narrow":"short"
break
case"e":if(r<4)throw new RangeError("`e..eee` (weekday) patterns are not supported")
t.weekday=["short","long","narrow","short"][r-4]
break
case"c":if(r<4)throw new RangeError("`c..ccc` (weekday) patterns are not supported")
t.weekday=["short","long","narrow","short"][r-4]
break
case"a":t.hour12=!0
break
case"b":case"B":throw new RangeError("`b/B` (period) patterns are not supported, use `a` instead")
case"h":t.hourCycle="h12",t.hour=["numeric","2-digit"][r-1]
break
case"H":t.hourCycle="h23",t.hour=["numeric","2-digit"][r-1]
break
case"K":t.hourCycle="h11",t.hour=["numeric","2-digit"][r-1]
break
case"k":t.hourCycle="h24",t.hour=["numeric","2-digit"][r-1]
break
case"j":case"J":case"C":throw new RangeError("`j/J/C` (hour) patterns are not supported, use `h/H/K/k` instead")
case"m":t.minute=["numeric","2-digit"][r-1]
break
case"s":t.second=["numeric","2-digit"][r-1]
break
case"S":case"A":throw new RangeError("`S/A` (second) patterns are not supported, use `s` instead")
case"z":t.timeZoneName=r<4?"short":"long"
break
case"Z":case"O":case"v":case"V":case"X":case"x":throw new RangeError("`Z/O/v/V/X/x` (timeZone) patterns are not supported, use `z` instead")}return""})),t}var I=/[\t-\r \x85\u200E\u200F\u2028\u2029]/i
var C,A=/^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g,P=/^(@+)?(\+|#+)?[rs]?$/g,L=/(\*)(0+)|(#+)(0+)|(0+)/g,M=/^(0+)$/
function j(e){var t={}
return"r"===e[e.length-1]?t.roundingPriority="morePrecision":"s"===e[e.length-1]&&(t.roundingPriority="lessPrecision"),e.replace(P,(function(e,r,n){return"string"!=typeof n?(t.minimumSignificantDigits=r.length,t.maximumSignificantDigits=r.length):"+"===n?t.minimumSignificantDigits=r.length:"#"===r[0]?t.maximumSignificantDigits=r.length:(t.minimumSignificantDigits=r.length,t.maximumSignificantDigits=r.length+("string"==typeof n?n.length:0)),""})),t}function F(e){switch(e){case"sign-auto":return{signDisplay:"auto"}
case"sign-accounting":case"()":return{currencySign:"accounting"}
case"sign-always":case"+!":return{signDisplay:"always"}
case"sign-accounting-always":case"()!":return{signDisplay:"always",currencySign:"accounting"}
case"sign-except-zero":case"+?":return{signDisplay:"exceptZero"}
case"sign-accounting-except-zero":case"()?":return{signDisplay:"exceptZero",currencySign:"accounting"}
case"sign-never":case"+_":return{signDisplay:"never"}}}function D(e){var t
if("E"===e[0]&&"E"===e[1]?(t={notation:"engineering"},e=e.slice(2)):"E"===e[0]&&(t={notation:"scientific"},e=e.slice(1)),t){var r=e.slice(0,2)
if("+!"===r?(t.signDisplay="always",e=e.slice(2)):"+?"===r&&(t.signDisplay="exceptZero",e=e.slice(2)),!M.test(e))throw new Error("Malformed concise eng/scientific notation")
t.minimumIntegerDigits=e.length}return t}function U(e){var t=F(e)
return t||{}}function z(e){for(var t={},r=0,n=e;r<n.length;r++){var a=n[r]
switch(a.stem){case"percent":case"%":t.style="percent"
continue
case"%x100":t.style="percent",t.scale=100
continue
case"currency":t.style="currency",t.currency=a.options[0]
continue
case"group-off":case",_":t.useGrouping=!1
continue
case"precision-integer":case".":t.maximumFractionDigits=0
continue
case"measure-unit":case"unit":t.style="unit",t.unit=a.options[0].replace(/^(.*?)-/,"")
continue
case"compact-short":case"K":t.notation="compact",t.compactDisplay="short"
continue
case"compact-long":case"KK":t.notation="compact",t.compactDisplay="long"
continue
case"scientific":t=l(l(l({},t),{notation:"scientific"}),a.options.reduce((function(e,t){return l(l({},e),U(t))}),{}))
continue
case"engineering":t=l(l(l({},t),{notation:"engineering"}),a.options.reduce((function(e,t){return l(l({},e),U(t))}),{}))
continue
case"notation-simple":t.notation="standard"
continue
case"unit-width-narrow":t.currencyDisplay="narrowSymbol",t.unitDisplay="narrow"
continue
case"unit-width-short":t.currencyDisplay="code",t.unitDisplay="short"
continue
case"unit-width-full-name":t.currencyDisplay="name",t.unitDisplay="long"
continue
case"unit-width-iso-code":t.currencyDisplay="symbol"
continue
case"scale":t.scale=parseFloat(a.options[0])
continue
case"integer-width":if(a.options.length>1)throw new RangeError("integer-width stems only accept a single optional option")
a.options[0].replace(L,(function(e,r,n,a,o,s){if(r)t.minimumIntegerDigits=n.length
else{if(a&&o)throw new Error("We currently do not support maximum integer digits")
if(s)throw new Error("We currently do not support exact integer digits")}return""}))
continue}if(M.test(a.stem))t.minimumIntegerDigits=a.stem.length
else if(A.test(a.stem)){if(a.options.length>1)throw new RangeError("Fraction-precision stems only accept a single optional option")
a.stem.replace(A,(function(e,r,n,a,o,s){return"*"===n?t.minimumFractionDigits=r.length:a&&"#"===a[0]?t.maximumFractionDigits=a.length:o&&s?(t.minimumFractionDigits=o.length,t.maximumFractionDigits=o.length+s.length):(t.minimumFractionDigits=r.length,t.maximumFractionDigits=r.length),""}))
var o=a.options[0]
"w"===o?t=l(l({},t),{trailingZeroDisplay:"stripIfInteger"}):o&&(t=l(l({},t),j(o)))}else if(P.test(a.stem))t=l(l({},t),j(a.stem))
else{var s=F(a.stem)
s&&(t=l(l({},t),s))
var i=D(a.stem)
i&&(t=l(l({},t),i))}}return t}var G=new RegExp("^".concat(k.source,"*")),$=new RegExp("".concat(k.source,"*$"))
function B(e,t){return{start:e,end:t}}var H=!!String.prototype.startsWith,V=!!String.fromCodePoint,Y=!!Object.fromEntries,X=!!String.prototype.codePointAt,K=!!String.prototype.trimStart,W=!!String.prototype.trimEnd,q=!!Number.isSafeInteger?Number.isSafeInteger:function(e){return"number"==typeof e&&isFinite(e)&&Math.floor(e)===e&&Math.abs(e)<=9007199254740991},Z=!0
try{Z="a"===(null===(C=oe("([^\\p{White_Space}\\p{Pattern_Syntax}]*)","yu").exec("a"))||void 0===C?void 0:C[0])}catch(co){Z=!1}var J,Q=H?function(e,t,r){return e.startsWith(t,r)}:function(e,t,r){return e.slice(r,r+t.length)===t},ee=V?String.fromCodePoint:function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t]
for(var r,n="",a=e.length,o=0;a>o;){if((r=e[o++])>1114111)throw RangeError(r+" is not a valid code point")
n+=r<65536?String.fromCharCode(r):String.fromCharCode(55296+((r-=65536)>>10),r%1024+56320)}return n},te=Y?Object.fromEntries:function(e){for(var t={},r=0,n=e;r<n.length;r++){var a=n[r],o=a[0],s=a[1]
t[o]=s}return t},re=X?function(e,t){return e.codePointAt(t)}:function(e,t){var r=e.length
if(!(t<0||t>=r)){var n,a=e.charCodeAt(t)
return a<55296||a>56319||t+1===r||(n=e.charCodeAt(t+1))<56320||n>57343?a:n-56320+(a-55296<<10)+65536}},ne=K?function(e){return e.trimStart()}:function(e){return e.replace(G,"")},ae=W?function(e){return e.trimEnd()}:function(e){return e.replace($,"")}
function oe(e,t){return new RegExp(e,t)}if(Z){var se=oe("([^\\p{White_Space}\\p{Pattern_Syntax}]*)","yu")
J=function(e,t){var r
return se.lastIndex=t,null!==(r=se.exec(e)[1])&&void 0!==r?r:""}}else J=function(e,t){for(var r=[];;){var n=re(e,t)
if(void 0===n||le(n)||ue(n))break
r.push(n),t+=n>=65536?2:1}return ee.apply(void 0,r)}
var ie=function(){function e(e,t){void 0===t&&(t={}),this.message=e,this.position={offset:0,line:1,column:1},this.ignoreTag=!!t.ignoreTag,this.requiresOtherClause=!!t.requiresOtherClause,this.shouldParseSkeletons=!!t.shouldParseSkeletons}return e.prototype.parse=function(){if(0!==this.offset())throw Error("parser can only be used once")
return this.parseMessage(0,"",!1)},e.prototype.parseMessage=function(e,t,r){for(var n=[];!this.isEOF();){var a=this.char()
if(123===a){if((o=this.parseArgument(e,r)).err)return o
n.push(o.val)}else{if(125===a&&e>0)break
if(35!==a||"plural"!==t&&"selectordinal"!==t){if(60===a&&!this.ignoreTag&&47===this.peek()){if(r)break
return this.error(f.UNMATCHED_CLOSING_TAG,B(this.clonePosition(),this.clonePosition()))}if(60===a&&!this.ignoreTag&&ce(this.peek()||0)){if((o=this.parseTag(e,t)).err)return o
n.push(o.val)}else{var o
if((o=this.parseLiteral(e,t)).err)return o
n.push(o.val)}}else{var s=this.clonePosition()
this.bump(),n.push({type:d.pound,location:B(s,this.clonePosition())})}}}return{val:n,err:null}},e.prototype.parseTag=function(e,t){var r=this.clonePosition()
this.bump()
var n=this.parseTagName()
if(this.bumpSpace(),this.bumpIf("/>"))return{val:{type:d.literal,value:"<".concat(n,"/>"),location:B(r,this.clonePosition())},err:null}
if(this.bumpIf(">")){var a=this.parseMessage(e+1,t,!0)
if(a.err)return a
var o=a.val,s=this.clonePosition()
if(this.bumpIf("</")){if(this.isEOF()||!ce(this.char()))return this.error(f.INVALID_TAG,B(s,this.clonePosition()))
var i=this.clonePosition()
return n!==this.parseTagName()?this.error(f.UNMATCHED_CLOSING_TAG,B(i,this.clonePosition())):(this.bumpSpace(),this.bumpIf(">")?{val:{type:d.tag,value:n,children:o,location:B(r,this.clonePosition())},err:null}:this.error(f.INVALID_TAG,B(s,this.clonePosition())))}return this.error(f.UNCLOSED_TAG,B(r,this.clonePosition()))}return this.error(f.INVALID_TAG,B(r,this.clonePosition()))},e.prototype.parseTagName=function(){var e,t=this.offset()
for(this.bump();!this.isEOF()&&(45===(e=this.char())||46===e||e>=48&&e<=57||95===e||e>=97&&e<=122||e>=65&&e<=90||183==e||e>=192&&e<=214||e>=216&&e<=246||e>=248&&e<=893||e>=895&&e<=8191||e>=8204&&e<=8205||e>=8255&&e<=8256||e>=8304&&e<=8591||e>=11264&&e<=12271||e>=12289&&e<=55295||e>=63744&&e<=64975||e>=65008&&e<=65533||e>=65536&&e<=983039);)this.bump()
return this.message.slice(t,this.offset())},e.prototype.parseLiteral=function(e,t){for(var r=this.clonePosition(),n="";;){var a=this.tryParseQuote(t)
if(a)n+=a
else{var o=this.tryParseUnquoted(e,t)
if(o)n+=o
else{var s=this.tryParseLeftAngleBracket()
if(!s)break
n+=s}}}var i=B(r,this.clonePosition())
return{val:{type:d.literal,value:n,location:i},err:null}},e.prototype.tryParseLeftAngleBracket=function(){return this.isEOF()||60!==this.char()||!this.ignoreTag&&(ce(e=this.peek()||0)||47===e)?null:(this.bump(),"<")
var e},e.prototype.tryParseQuote=function(e){if(this.isEOF()||39!==this.char())return null
switch(this.peek()){case 39:return this.bump(),this.bump(),"'"
case 123:case 60:case 62:case 125:break
case 35:if("plural"===e||"selectordinal"===e)break
return null
default:return null}this.bump()
var t=[this.char()]
for(this.bump();!this.isEOF();){var r=this.char()
if(39===r){if(39!==this.peek()){this.bump()
break}t.push(39),this.bump()}else t.push(r)
this.bump()}return ee.apply(void 0,t)},e.prototype.tryParseUnquoted=function(e,t){if(this.isEOF())return null
var r=this.char()
return 60===r||123===r||35===r&&("plural"===t||"selectordinal"===t)||125===r&&e>0?null:(this.bump(),ee(r))},e.prototype.parseArgument=function(e,t){var r=this.clonePosition()
if(this.bump(),this.bumpSpace(),this.isEOF())return this.error(f.EXPECT_ARGUMENT_CLOSING_BRACE,B(r,this.clonePosition()))
if(125===this.char())return this.bump(),this.error(f.EMPTY_ARGUMENT,B(r,this.clonePosition()))
var n=this.parseIdentifierIfPossible().value
if(!n)return this.error(f.MALFORMED_ARGUMENT,B(r,this.clonePosition()))
if(this.bumpSpace(),this.isEOF())return this.error(f.EXPECT_ARGUMENT_CLOSING_BRACE,B(r,this.clonePosition()))
switch(this.char()){case 125:return this.bump(),{val:{type:d.argument,value:n,location:B(r,this.clonePosition())},err:null}
case 44:return this.bump(),this.bumpSpace(),this.isEOF()?this.error(f.EXPECT_ARGUMENT_CLOSING_BRACE,B(r,this.clonePosition())):this.parseArgumentOptions(e,t,n,r)
default:return this.error(f.MALFORMED_ARGUMENT,B(r,this.clonePosition()))}},e.prototype.parseIdentifierIfPossible=function(){var e=this.clonePosition(),t=this.offset(),r=J(this.message,t),n=t+r.length
return this.bumpTo(n),{value:r,location:B(e,this.clonePosition())}},e.prototype.parseArgumentOptions=function(e,t,r,n){var a,o=this.clonePosition(),s=this.parseIdentifierIfPossible().value,i=this.clonePosition()
switch(s){case"":return this.error(f.EXPECT_ARGUMENT_TYPE,B(o,i))
case"number":case"date":case"time":this.bumpSpace()
var c=null
if(this.bumpIf(",")){this.bumpSpace()
var u=this.clonePosition()
if((w=this.parseSimpleArgStyleIfPossible()).err)return w
if(0===(g=ae(w.val)).length)return this.error(f.EXPECT_ARGUMENT_STYLE,B(this.clonePosition(),this.clonePosition()))
c={style:g,styleLocation:B(u,this.clonePosition())}}if((E=this.tryParseArgumentClose(n)).err)return E
var p=B(n,this.clonePosition())
if(c&&Q(null==c?void 0:c.style,"::",0)){var h=ne(c.style.slice(2))
if("number"===s)return(w=this.parseNumberSkeletonFromString(h,c.styleLocation)).err?w:{val:{type:d.number,value:r,location:p,style:w.val},err:null}
if(0===h.length)return this.error(f.EXPECT_DATE_TIME_SKELETON,p)
var g={type:m.dateTime,pattern:h,location:c.styleLocation,parsedOptions:this.shouldParseSkeletons?R(h):{}}
return{val:{type:"date"===s?d.date:d.time,value:r,location:p,style:g},err:null}}return{val:{type:"number"===s?d.number:"date"===s?d.date:d.time,value:r,location:p,style:null!==(a=null==c?void 0:c.style)&&void 0!==a?a:null},err:null}
case"plural":case"selectordinal":case"select":var b=this.clonePosition()
if(this.bumpSpace(),!this.bumpIf(","))return this.error(f.EXPECT_SELECT_ARGUMENT_OPTIONS,B(b,l({},b)))
this.bumpSpace()
var y=this.parseIdentifierIfPossible(),v=0
if("select"!==s&&"offset"===y.value){if(!this.bumpIf(":"))return this.error(f.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE,B(this.clonePosition(),this.clonePosition()))
var w
if(this.bumpSpace(),(w=this.tryParseDecimalInteger(f.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE,f.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE)).err)return w
this.bumpSpace(),y=this.parseIdentifierIfPossible(),v=w.val}var E,_=this.tryParsePluralOrSelectOptions(e,s,t,y)
if(_.err)return _
if((E=this.tryParseArgumentClose(n)).err)return E
var x=B(n,this.clonePosition())
return"select"===s?{val:{type:d.select,value:r,options:te(_.val),location:x},err:null}:{val:{type:d.plural,value:r,options:te(_.val),offset:v,pluralType:"plural"===s?"cardinal":"ordinal",location:x},err:null}
default:return this.error(f.INVALID_ARGUMENT_TYPE,B(o,i))}},e.prototype.tryParseArgumentClose=function(e){return this.isEOF()||125!==this.char()?this.error(f.EXPECT_ARGUMENT_CLOSING_BRACE,B(e,this.clonePosition())):(this.bump(),{val:!0,err:null})},e.prototype.parseSimpleArgStyleIfPossible=function(){for(var e=0,t=this.clonePosition();!this.isEOF();){switch(this.char()){case 39:this.bump()
var r=this.clonePosition()
if(!this.bumpUntil("'"))return this.error(f.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE,B(r,this.clonePosition()))
this.bump()
break
case 123:e+=1,this.bump()
break
case 125:if(!(e>0))return{val:this.message.slice(t.offset,this.offset()),err:null}
e-=1
break
default:this.bump()}}return{val:this.message.slice(t.offset,this.offset()),err:null}},e.prototype.parseNumberSkeletonFromString=function(e,t){var r=[]
try{r=function(e){if(0===e.length)throw new Error("Number skeleton cannot be empty")
for(var t=[],r=0,n=e.split(I).filter((function(e){return e.length>0}));r<n.length;r++){var a=n[r].split("/")
if(0===a.length)throw new Error("Invalid number skeleton")
for(var o=a[0],s=a.slice(1),i=0,c=s;i<c.length;i++)if(0===c[i].length)throw new Error("Invalid number skeleton")
t.push({stem:o,options:s})}return t}(e)}catch(n){return this.error(f.INVALID_NUMBER_SKELETON,t)}return{val:{type:m.number,tokens:r,location:t,parsedOptions:this.shouldParseSkeletons?z(r):{}},err:null}},e.prototype.tryParsePluralOrSelectOptions=function(e,t,r,n){for(var a,o=!1,s=[],i=new Set,c=n.value,l=n.location;;){if(0===c.length){var u=this.clonePosition()
if("select"===t||!this.bumpIf("="))break
var p=this.tryParseDecimalInteger(f.EXPECT_PLURAL_ARGUMENT_SELECTOR,f.INVALID_PLURAL_ARGUMENT_SELECTOR)
if(p.err)return p
l=B(u,this.clonePosition()),c=this.message.slice(u.offset,this.offset())}if(i.has(c))return this.error("select"===t?f.DUPLICATE_SELECT_ARGUMENT_SELECTOR:f.DUPLICATE_PLURAL_ARGUMENT_SELECTOR,l)
"other"===c&&(o=!0),this.bumpSpace()
var d=this.clonePosition()
if(!this.bumpIf("{"))return this.error("select"===t?f.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT:f.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT,B(this.clonePosition(),this.clonePosition()))
var m=this.parseMessage(e+1,t,r)
if(m.err)return m
var h=this.tryParseArgumentClose(d)
if(h.err)return h
s.push([c,{value:m.val,location:B(d,this.clonePosition())}]),i.add(c),this.bumpSpace(),c=(a=this.parseIdentifierIfPossible()).value,l=a.location}return 0===s.length?this.error("select"===t?f.EXPECT_SELECT_ARGUMENT_SELECTOR:f.EXPECT_PLURAL_ARGUMENT_SELECTOR,B(this.clonePosition(),this.clonePosition())):this.requiresOtherClause&&!o?this.error(f.MISSING_OTHER_CLAUSE,B(this.clonePosition(),this.clonePosition())):{val:s,err:null}},e.prototype.tryParseDecimalInteger=function(e,t){var r=1,n=this.clonePosition()
this.bumpIf("+")||this.bumpIf("-")&&(r=-1)
for(var a=!1,o=0;!this.isEOF();){var s=this.char()
if(!(s>=48&&s<=57))break
a=!0,o=10*o+(s-48),this.bump()}var i=B(n,this.clonePosition())
return a?q(o*=r)?{val:o,err:null}:this.error(t,i):this.error(e,i)},e.prototype.offset=function(){return this.position.offset},e.prototype.isEOF=function(){return this.offset()===this.message.length},e.prototype.clonePosition=function(){return{offset:this.position.offset,line:this.position.line,column:this.position.column}},e.prototype.char=function(){var e=this.position.offset
if(e>=this.message.length)throw Error("out of bound")
var t=re(this.message,e)
if(void 0===t)throw Error("Offset ".concat(e," is at invalid UTF-16 code unit boundary"))
return t},e.prototype.error=function(e,t){return{val:null,err:{kind:e,message:this.message,location:t}}},e.prototype.bump=function(){if(!this.isEOF()){var e=this.char()
10===e?(this.position.line+=1,this.position.column=1,this.position.offset+=1):(this.position.column+=1,this.position.offset+=e<65536?1:2)}},e.prototype.bumpIf=function(e){if(Q(this.message,e,this.offset())){for(var t=0;t<e.length;t++)this.bump()
return!0}return!1},e.prototype.bumpUntil=function(e){var t=this.offset(),r=this.message.indexOf(e,t)
return r>=0?(this.bumpTo(r),!0):(this.bumpTo(this.message.length),!1)},e.prototype.bumpTo=function(e){if(this.offset()>e)throw Error("targetOffset ".concat(e," must be greater than or equal to the current offset ").concat(this.offset()))
for(e=Math.min(e,this.message.length);;){var t=this.offset()
if(t===e)break
if(t>e)throw Error("targetOffset ".concat(e," is at invalid UTF-16 code unit boundary"))
if(this.bump(),this.isEOF())break}},e.prototype.bumpSpace=function(){for(;!this.isEOF()&&le(this.char());)this.bump()},e.prototype.peek=function(){if(this.isEOF())return null
var e=this.char(),t=this.offset(),r=this.message.charCodeAt(t+(e>=65536?2:1))
return null!=r?r:null},e}()
function ce(e){return e>=97&&e<=122||e>=65&&e<=90}function le(e){return e>=9&&e<=13||32===e||133===e||e>=8206&&e<=8207||8232===e||8233===e}function ue(e){return e>=33&&e<=35||36===e||e>=37&&e<=39||40===e||41===e||42===e||43===e||44===e||45===e||e>=46&&e<=47||e>=58&&e<=59||e>=60&&e<=62||e>=63&&e<=64||91===e||92===e||93===e||94===e||96===e||123===e||124===e||125===e||126===e||161===e||e>=162&&e<=165||166===e||167===e||169===e||171===e||172===e||174===e||176===e||177===e||182===e||187===e||191===e||215===e||247===e||e>=8208&&e<=8213||e>=8214&&e<=8215||8216===e||8217===e||8218===e||e>=8219&&e<=8220||8221===e||8222===e||8223===e||e>=8224&&e<=8231||e>=8240&&e<=8248||8249===e||8250===e||e>=8251&&e<=8254||e>=8257&&e<=8259||8260===e||8261===e||8262===e||e>=8263&&e<=8273||8274===e||8275===e||e>=8277&&e<=8286||e>=8592&&e<=8596||e>=8597&&e<=8601||e>=8602&&e<=8603||e>=8604&&e<=8607||8608===e||e>=8609&&e<=8610||8611===e||e>=8612&&e<=8613||8614===e||e>=8615&&e<=8621||8622===e||e>=8623&&e<=8653||e>=8654&&e<=8655||e>=8656&&e<=8657||8658===e||8659===e||8660===e||e>=8661&&e<=8691||e>=8692&&e<=8959||e>=8960&&e<=8967||8968===e||8969===e||8970===e||8971===e||e>=8972&&e<=8991||e>=8992&&e<=8993||e>=8994&&e<=9e3||9001===e||9002===e||e>=9003&&e<=9083||9084===e||e>=9085&&e<=9114||e>=9115&&e<=9139||e>=9140&&e<=9179||e>=9180&&e<=9185||e>=9186&&e<=9254||e>=9255&&e<=9279||e>=9280&&e<=9290||e>=9291&&e<=9311||e>=9472&&e<=9654||9655===e||e>=9656&&e<=9664||9665===e||e>=9666&&e<=9719||e>=9720&&e<=9727||e>=9728&&e<=9838||9839===e||e>=9840&&e<=10087||10088===e||10089===e||10090===e||10091===e||10092===e||10093===e||10094===e||10095===e||10096===e||10097===e||10098===e||10099===e||10100===e||10101===e||e>=10132&&e<=10175||e>=10176&&e<=10180||10181===e||10182===e||e>=10183&&e<=10213||10214===e||10215===e||10216===e||10217===e||10218===e||10219===e||10220===e||10221===e||10222===e||10223===e||e>=10224&&e<=10239||e>=10240&&e<=10495||e>=10496&&e<=10626||10627===e||10628===e||10629===e||10630===e||10631===e||10632===e||10633===e||10634===e||10635===e||10636===e||10637===e||10638===e||10639===e||10640===e||10641===e||10642===e||10643===e||10644===e||10645===e||10646===e||10647===e||10648===e||e>=10649&&e<=10711||10712===e||10713===e||10714===e||10715===e||e>=10716&&e<=10747||10748===e||10749===e||e>=10750&&e<=11007||e>=11008&&e<=11055||e>=11056&&e<=11076||e>=11077&&e<=11078||e>=11079&&e<=11084||e>=11085&&e<=11123||e>=11124&&e<=11125||e>=11126&&e<=11157||11158===e||e>=11159&&e<=11263||e>=11776&&e<=11777||11778===e||11779===e||11780===e||11781===e||e>=11782&&e<=11784||11785===e||11786===e||11787===e||11788===e||11789===e||e>=11790&&e<=11798||11799===e||e>=11800&&e<=11801||11802===e||11803===e||11804===e||11805===e||e>=11806&&e<=11807||11808===e||11809===e||11810===e||11811===e||11812===e||11813===e||11814===e||11815===e||11816===e||11817===e||e>=11818&&e<=11822||11823===e||e>=11824&&e<=11833||e>=11834&&e<=11835||e>=11836&&e<=11839||11840===e||11841===e||11842===e||e>=11843&&e<=11855||e>=11856&&e<=11857||11858===e||e>=11859&&e<=11903||e>=12289&&e<=12291||12296===e||12297===e||12298===e||12299===e||12300===e||12301===e||12302===e||12303===e||12304===e||12305===e||e>=12306&&e<=12307||12308===e||12309===e||12310===e||12311===e||12312===e||12313===e||12314===e||12315===e||12316===e||12317===e||e>=12318&&e<=12319||12320===e||12336===e||64830===e||64831===e||e>=65093&&e<=65094}function pe(e){e.forEach((function(e){if(delete e.location,E(e)||_(e))for(var t in e.options)delete e.options[t].location,pe(e.options[t].value)
else y(e)&&T(e.style)||(v(e)||w(e))&&N(e.style)?delete e.style.location:S(e)&&pe(e.children)}))}function fe(e,t){void 0===t&&(t={}),t=l({shouldParseSkeletons:!0,requiresOtherClause:!0},t)
var r=new ie(e,t).parse()
if(r.err){var n=SyntaxError(f[r.err.kind])
throw n.location=r.err.location,n.originalMessage=r.err.message,n}return(null==t?void 0:t.captureLocation)||pe(r.val),r.val}function de(e,t){var r=t&&t.cache?t.cache:Ee,n=t&&t.serializer?t.serializer:ye
return(t&&t.strategy?t.strategy:be)(e,{cache:r,serializer:n})}function me(e,t,r,n){var a,o=null==(a=n)||"number"==typeof a||"boolean"==typeof a?n:r(n),s=t.get(o)
return void 0===s&&(s=e.call(this,n),t.set(o,s)),s}function he(e,t,r){var n=Array.prototype.slice.call(arguments,3),a=r(n),o=t.get(a)
return void 0===o&&(o=e.apply(this,n),t.set(a,o)),o}function ge(e,t,r,n,a){return r.bind(t,e,n,a)}function be(e,t){return ge(e,this,1===e.length?me:he,t.cache.create(),t.serializer)}var ye=function(){return JSON.stringify(arguments)}
function ve(){this.cache=Object.create(null)}ve.prototype.get=function(e){return this.cache[e]},ve.prototype.set=function(e,t){this.cache[e]=t}
var we,Ee={create:function(){return new ve}},_e={variadic:function(e,t){return ge(e,this,he,t.cache.create(),t.serializer)},monadic:function(e,t){return ge(e,this,me,t.cache.create(),t.serializer)}};(function(e){e.MISSING_VALUE="MISSING_VALUE",e.INVALID_VALUE="INVALID_VALUE",e.MISSING_INTL_API="MISSING_INTL_API"})(we||(we={}))
var xe,Se=function(e){function t(t,r,n){var a=e.call(this,t)||this
return a.code=r,a.originalMessage=n,a}return c(t,e),t.prototype.toString=function(){return"[formatjs Error: ".concat(this.code,"] ").concat(this.message)},t}(Error),Te=function(e){function t(t,r,n,a){return e.call(this,'Invalid values for "'.concat(t,'": "').concat(r,'". Options are "').concat(Object.keys(n).join('", "'),'"'),we.INVALID_VALUE,a)||this}return c(t,e),t}(Se),Ne=function(e){function t(t,r,n){return e.call(this,'Value for "'.concat(t,'" must be of type ').concat(r),we.INVALID_VALUE,n)||this}return c(t,e),t}(Se),ke=function(e){function t(t,r){return e.call(this,'The intl string context variable "'.concat(t,'" was not provided to the string "').concat(r,'"'),we.MISSING_VALUE,r)||this}return c(t,e),t}(Se)
function Oe(e){return"function"==typeof e}function Re(e,t,r,n,a,o,s){if(1===e.length&&g(e[0]))return[{type:xe.literal,value:e[0].value}]
for(var i=[],c=0,l=e;c<l.length;c++){var u=l[c]
if(g(u))i.push({type:xe.literal,value:u.value})
else if(x(u))"number"==typeof o&&i.push({type:xe.literal,value:r.getNumberFormat(t).format(o)})
else{var p=u.value
if(!a||!(p in a))throw new ke(p,s)
var f=a[p]
if(b(u))f&&"string"!=typeof f&&"number"!=typeof f||(f="string"==typeof f||"number"==typeof f?String(f):""),i.push({type:"string"==typeof f?xe.literal:xe.object,value:f})
else if(v(u)){var d="string"==typeof u.style?n.date[u.style]:N(u.style)?u.style.parsedOptions:void 0
i.push({type:xe.literal,value:r.getDateTimeFormat(t,d).format(f)})}else if(w(u)){d="string"==typeof u.style?n.time[u.style]:N(u.style)?u.style.parsedOptions:void 0
i.push({type:xe.literal,value:r.getDateTimeFormat(t,d).format(f)})}else if(y(u)){(d="string"==typeof u.style?n.number[u.style]:T(u.style)?u.style.parsedOptions:void 0)&&d.scale&&(f*=d.scale||1),i.push({type:xe.literal,value:r.getNumberFormat(t,d).format(f)})}else{if(S(u)){var m=u.children,h=u.value,k=a[h]
if(!Oe(k))throw new Ne(h,"function",s)
var O=k(Re(m,t,r,n,a,o).map((function(e){return e.value})))
Array.isArray(O)||(O=[O]),i.push.apply(i,O.map((function(e){return{type:"string"==typeof e?xe.literal:xe.object,value:e}})))}if(E(u)){if(!(R=u.options[f]||u.options.other))throw new Te(u.value,f,Object.keys(u.options),s)
i.push.apply(i,Re(R.value,t,r,n,a))}else if(_(u)){var R
if(!(R=u.options["=".concat(f)])){if(!Intl.PluralRules)throw new Se('Intl.PluralRules is not available in this environment.\nTry polyfilling it using "@formatjs/intl-pluralrules"\n',we.MISSING_INTL_API,s)
var I=r.getPluralRules(t,{type:u.pluralType}).select(f-(u.offset||0))
R=u.options[I]||u.options.other}if(!R)throw new Te(u.value,f,Object.keys(u.options),s)
i.push.apply(i,Re(R.value,t,r,n,a,f-(u.offset||0)))}else;}}}return function(e){return e.length<2?e:e.reduce((function(e,t){var r=e[e.length-1]
return r&&r.type===xe.literal&&t.type===xe.literal?r.value+=t.value:e.push(t),e}),[])}(i)}function Ie(e,t){return t?Object.keys(e).reduce((function(r,n){var a,o
return r[n]=(a=e[n],(o=t[n])?l(l(l({},a||{}),o||{}),Object.keys(a).reduce((function(e,t){return e[t]=l(l({},a[t]),o[t]||{}),e}),{})):a),r}),l({},e)):e}function Ce(e){return{create:function(){return{get:function(t){return e[t]},set:function(t,r){e[t]=r}}}}}(function(e){e[e.literal=0]="literal",e[e.object=1]="object"})(xe||(xe={}))
var Ae,Pe=function(){function e(t,r,n,a){var o,s=this
if(void 0===r&&(r=e.defaultLocale),this.formatterCache={number:{},dateTime:{},pluralRules:{}},this.format=function(e){var t=s.formatToParts(e)
if(1===t.length)return t[0].value
var r=t.reduce((function(e,t){return e.length&&t.type===xe.literal&&"string"==typeof e[e.length-1]?e[e.length-1]+=t.value:e.push(t.value),e}),[])
return r.length<=1?r[0]||"":r},this.formatToParts=function(e){return Re(s.ast,s.locales,s.formatters,s.formats,e,void 0,s.message)},this.resolvedOptions=function(){return{locale:Intl.NumberFormat.supportedLocalesOf(s.locales)[0]}},this.getAst=function(){return s.ast},"string"==typeof t){if(this.message=t,!e.__parse)throw new TypeError("IntlMessageFormat.__parse must be set to process `message` of type `string`")
this.ast=e.__parse(t,{ignoreTag:null==a?void 0:a.ignoreTag})}else this.ast=t
if(!Array.isArray(this.ast))throw new TypeError("A message must be provided as a String or AST.")
this.formats=Ie(e.formats,n),this.locales=r,this.formatters=a&&a.formatters||(void 0===(o=this.formatterCache)&&(o={number:{},dateTime:{},pluralRules:{}}),{getNumberFormat:de((function(){for(var e,t=[],r=0;r<arguments.length;r++)t[r]=arguments[r]
return new((e=Intl.NumberFormat).bind.apply(e,p([void 0],t,!1)))}),{cache:Ce(o.number),strategy:_e.variadic}),getDateTimeFormat:de((function(){for(var e,t=[],r=0;r<arguments.length;r++)t[r]=arguments[r]
return new((e=Intl.DateTimeFormat).bind.apply(e,p([void 0],t,!1)))}),{cache:Ce(o.dateTime),strategy:_e.variadic}),getPluralRules:de((function(){for(var e,t=[],r=0;r<arguments.length;r++)t[r]=arguments[r]
return new((e=Intl.PluralRules).bind.apply(e,p([void 0],t,!1)))}),{cache:Ce(o.pluralRules),strategy:_e.variadic})})}return Object.defineProperty(e,"defaultLocale",{get:function(){return e.memoizedDefaultLocale||(e.memoizedDefaultLocale=(new Intl.NumberFormat).resolvedOptions().locale),e.memoizedDefaultLocale},enumerable:!1,configurable:!0}),e.memoizedDefaultLocale=null,e.__parse=fe,e.formats={number:{integer:{maximumFractionDigits:0},currency:{style:"currency"},percent:{style:"percent"}},date:{short:{month:"numeric",day:"numeric",year:"2-digit"},medium:{month:"short",day:"numeric",year:"numeric"},long:{month:"long",day:"numeric",year:"numeric"},full:{weekday:"long",month:"long",day:"numeric",year:"numeric"}},time:{short:{hour:"numeric",minute:"numeric"},medium:{hour:"numeric",minute:"numeric",second:"numeric"},long:{hour:"numeric",minute:"numeric",second:"numeric",timeZoneName:"short"},full:{hour:"numeric",minute:"numeric",second:"numeric",timeZoneName:"short"}}},e}();(function(e){e.FORMAT_ERROR="FORMAT_ERROR",e.UNSUPPORTED_FORMATTER="UNSUPPORTED_FORMATTER",e.INVALID_CONFIG="INVALID_CONFIG",e.MISSING_DATA="MISSING_DATA",e.MISSING_TRANSLATION="MISSING_TRANSLATION"})(Ae||(Ae={}))
var Le=function(e){function t(r,n,a){var o=this,s=a?a instanceof Error?a:new Error(String(a)):void 0
return(o=e.call(this,"[@formatjs/intl Error ".concat(r,"] ").concat(n," \n").concat(s?"\n".concat(s.message,"\n").concat(s.stack):""))||this).code=r,"function"==typeof Error.captureStackTrace&&Error.captureStackTrace(o,t),o}return c(t,e),t}(Error),Me=function(e){function t(t,r){return e.call(this,Ae.UNSUPPORTED_FORMATTER,t,r)||this}return c(t,e),t}(Le),je=function(e){function t(t,r){return e.call(this,Ae.INVALID_CONFIG,t,r)||this}return c(t,e),t}(Le),Fe=function(e){function t(t,r){return e.call(this,Ae.MISSING_DATA,t,r)||this}return c(t,e),t}(Le),De=function(e){function t(t,r,n){return e.call(this,Ae.FORMAT_ERROR,"".concat(t," \nLocale: ").concat(r,"\n"),n)||this}return c(t,e),t}(Le),Ue=function(e){function t(t,r,n,a){var o=e.call(this,"".concat(t," \nMessageID: ").concat(null==n?void 0:n.id,"\nDefault Message: ").concat(null==n?void 0:n.defaultMessage,"\nDescription: ").concat(null==n?void 0:n.description," \n"),r,a)||this
return o.descriptor=n,o}return c(t,e),t}(De),ze=function(e){function t(t,r){var n=e.call(this,Ae.MISSING_TRANSLATION,'Missing message: "'.concat(t.id,'" for locale "').concat(r,'", using ').concat(t.defaultMessage?"default message":"id"," as fallback."))||this
return n.descriptor=t,n}return c(t,e),t}(Le)
function Ge(e,t,r){return void 0===r&&(r={}),t.reduce((function(t,n){return n in e?t[n]=e[n]:n in r&&(t[n]=r[n]),t}),{})}var $e={formats:{},messages:{},timeZone:void 0,defaultLocale:"en",defaultFormats:{},fallbackOnEmptyString:!0,onError:function(e){0}}
function Be(e){return{create:function(){return{get:function(t){return e[t]},set:function(t,r){e[t]=r}}}}}function He(e,t,r,n){var a,o=e&&e[t]
if(o&&(a=o[r]),a)return a
n(new Me("No ".concat(t," format named: ").concat(r)))}function Ve(e){h(e,"[React Intl] Could not find required `intl` object. <IntlProvider> needs to exist in the component ancestry.")}var Ye=l(l({},$e),{textComponent:n.Fragment})
function Xe(e,t){if(e===t)return!0
if(!e||!t)return!1
var r=Object.keys(e),n=Object.keys(t),a=r.length
if(n.length!==a)return!1
for(var o=0;o<a;o++){var s=r[o]
if(e[s]!==t[s]||!Object.prototype.hasOwnProperty.call(t,s))return!1}return!0}var Ke=n.createContext(null),We=(Ke.Consumer,Ke.Provider),qe=Ke
function Ze(e,t){return Object.keys(e).reduce((function(r,n){return r[n]=l({timeZone:t},e[n]),r}),{})}function Je(e,t){return Object.keys(l(l({},e),t)).reduce((function(r,n){return r[n]=l(l({},e[n]||{}),t[n]||{}),r}),{})}function Qe(e,t){if(!t)return e
var r=Pe.formats
return l(l(l({},r),e),{date:Je(Ze(r.date,t),Ze(e.date||{},t)),time:Je(Ze(r.time,t),Ze(e.time||{},t))})}function et(e,t,r,n,a){var o=e.locale,s=e.formats,i=e.messages,c=e.defaultLocale,u=e.defaultFormats,p=e.fallbackOnEmptyString,f=e.onError,m=e.timeZone,g=e.defaultRichTextElements
void 0===r&&(r={id:""})
var b=r.id,y=r.defaultMessage
h(!!b,"[@formatjs/intl] An `id` must be provided to format a message. You can either:\n1. Configure your build toolchain with [babel-plugin-formatjs](https://formatjs.io/docs/tooling/babel-plugin)\nor [@formatjs/ts-transformer](https://formatjs.io/docs/tooling/ts-transformer) OR\n2. Configure your `eslint` config to include [eslint-plugin-formatjs](https://formatjs.io/docs/tooling/linter#enforce-id)\nto autofix this issue")
var v=String(b),w=i&&Object.prototype.hasOwnProperty.call(i,v)&&i[v]
if(Array.isArray(w)&&1===w.length&&w[0].type===d.literal)return w[0].value
if(!n&&w&&"string"==typeof w&&!g)return w.replace(/'\{(.*?)\}'/gi,"{$1}")
if(n=l(l({},g),n||{}),s=Qe(s,m),u=Qe(u,m),!w){if(!1===p&&""===w)return w
if((!y||o&&o.toLowerCase()!==c.toLowerCase())&&f(new ze(r,o)),y)try{return t.getMessageFormat(y,c,u,a).format(n)}catch(E){return f(new Ue('Error formatting default message for: "'.concat(v,'", rendering default message verbatim'),o,r,E)),"string"==typeof y?y:v}return v}try{return t.getMessageFormat(w,o,s,l({formatters:t},a||{})).format(n)}catch(E){f(new Ue('Error formatting message: "'.concat(v,'", using ').concat(y?"default message":"id"," as fallback."),o,r,E))}if(y)try{return t.getMessageFormat(y,c,u,a).format(n)}catch(E){f(new Ue('Error formatting the default message for: "'.concat(v,'", rendering message verbatim'),o,r,E))}return"string"==typeof w?w:"string"==typeof y?y:v}var tt=["localeMatcher","style","currency","currencyDisplay","unit","unitDisplay","useGrouping","minimumIntegerDigits","minimumFractionDigits","maximumFractionDigits","minimumSignificantDigits","maximumSignificantDigits","compactDisplay","currencyDisplay","currencySign","notation","signDisplay","unit","unitDisplay","numberingSystem"]
function rt(e,t,r){var n=e.locale,a=e.formats,o=e.onError
void 0===r&&(r={})
var s=r.format,i=s&&He(a,"number",s,o)||{}
return t(n,Ge(r,tt,i))}function nt(e,t,r,n){void 0===n&&(n={})
try{return rt(e,t,n).format(r)}catch(a){e.onError(new Le(Ae.FORMAT_ERROR,"Error formatting number.",a))}return String(r)}function at(e,t,r,n){void 0===n&&(n={})
try{return rt(e,t,n).formatToParts(r)}catch(a){e.onError(new Le(Ae.FORMAT_ERROR,"Error formatting number.",a))}return[]}var ot=["numeric","style"]
function st(e,t,r,n,a){void 0===a&&(a={}),n||(n="second"),Intl.RelativeTimeFormat||e.onError(new Se('Intl.RelativeTimeFormat is not available in this environment.\nTry polyfilling it using "@formatjs/intl-relativetimeformat"\n',we.MISSING_INTL_API))
try{return function(e,t,r){var n=e.locale,a=e.formats,o=e.onError
void 0===r&&(r={})
var s=r.format,i=!!s&&He(a,"relative",s,o)||{}
return t(n,Ge(r,ot,i))}(e,t,a).format(r,n)}catch(o){e.onError(new De("Error formatting relative time.",e.locale,o))}return String(r)}var it=["localeMatcher","formatMatcher","timeZone","hour12","weekday","era","year","month","day","hour","minute","second","timeZoneName","hourCycle","dateStyle","timeStyle","calendar","numberingSystem"]
function ct(e,t,r,n){var a=e.locale,o=e.formats,s=e.onError,i=e.timeZone
void 0===n&&(n={})
var c=n.format,u=l(l({},i&&{timeZone:i}),c&&He(o,t,c,s)),p=Ge(n,it,u)
return"time"!==t||p.hour||p.minute||p.second||p.timeStyle||p.dateStyle||(p=l(l({},p),{hour:"numeric",minute:"numeric"})),r(a,p)}function lt(e,t){for(var r=[],n=2;n<arguments.length;n++)r[n-2]=arguments[n]
var a=r[0],o=r[1],s=void 0===o?{}:o,i="string"==typeof a?new Date(a||0):a
try{return ct(e,"date",t,s).format(i)}catch(c){e.onError(new Le(Ae.FORMAT_ERROR,"Error formatting date.",c))}return String(i)}function ut(e,t){for(var r=[],n=2;n<arguments.length;n++)r[n-2]=arguments[n]
var a=r[0],o=r[1],s=void 0===o?{}:o,i="string"==typeof a?new Date(a||0):a
try{return ct(e,"time",t,s).format(i)}catch(c){e.onError(new Le(Ae.FORMAT_ERROR,"Error formatting time.",c))}return String(i)}function pt(e,t){for(var r=[],n=2;n<arguments.length;n++)r[n-2]=arguments[n]
var a=r[0],o=r[1],s=r[2],i=void 0===s?{}:s,c=e.timeZone,l=e.locale,u=e.onError,p=Ge(i,it,c?{timeZone:c}:{})
try{return t(l,p).formatRange(a,o)}catch(f){u(new Le(Ae.FORMAT_ERROR,"Error formatting date time range.",f))}return String(a)}function ft(e,t){for(var r=[],n=2;n<arguments.length;n++)r[n-2]=arguments[n]
var a=r[0],o=r[1],s=void 0===o?{}:o,i="string"==typeof a?new Date(a||0):a
try{return ct(e,"date",t,s).formatToParts(i)}catch(c){e.onError(new Le(Ae.FORMAT_ERROR,"Error formatting date.",c))}return[]}function dt(e,t){for(var r=[],n=2;n<arguments.length;n++)r[n-2]=arguments[n]
var a=r[0],o=r[1],s=void 0===o?{}:o,i="string"==typeof a?new Date(a||0):a
try{return ct(e,"time",t,s).formatToParts(i)}catch(c){e.onError(new Le(Ae.FORMAT_ERROR,"Error formatting time.",c))}return[]}var mt=["localeMatcher","type"]
function ht(e,t,r,n){var a=e.locale,o=e.onError
void 0===n&&(n={}),Intl.PluralRules||o(new Se('Intl.PluralRules is not available in this environment.\nTry polyfilling it using "@formatjs/intl-pluralrules"\n',we.MISSING_INTL_API))
var s=Ge(n,mt)
try{return t(a,s).select(r)}catch(i){o(new De("Error formatting plural.",a,i))}return"other"}var gt=["localeMatcher","type","style"],bt=Date.now()
function yt(e,t,r,n){void 0===n&&(n={})
var a=vt(e,t,r,n).reduce((function(e,t){var r=t.value
return"string"!=typeof r?e.push(r):"string"==typeof e[e.length-1]?e[e.length-1]+=r:e.push(r),e}),[])
return 1===a.length?a[0]:a}function vt(e,t,r,n){var a=e.locale,o=e.onError
void 0===n&&(n={}),Intl.ListFormat||o(new Se('Intl.ListFormat is not available in this environment.\nTry polyfilling it using "@formatjs/intl-listformat"\n',we.MISSING_INTL_API))
var s=Ge(n,gt)
try{var i={},c=r.map((function(e,t){if("object"==typeof e){var r=function(e){return"".concat(bt,"_").concat(e,"_").concat(bt)}(t)
return i[r]=e,r}return String(e)}))
return t(a,s).formatToParts(c).map((function(e){return"literal"===e.type?e:l(l({},e),{value:i[e.value]||e.value})}))}catch(u){o(new Le(Ae.FORMAT_ERROR,"Error formatting list.",u))}return r}var wt=["localeMatcher","style","type","fallback"]
function Et(e,t,r,n){var a=e.locale,o=e.onError
Intl.DisplayNames||o(new Se('Intl.DisplayNames is not available in this environment.\nTry polyfilling it using "@formatjs/intl-displaynames"\n',we.MISSING_INTL_API))
var s=Ge(n,wt)
try{return t(a,s).of(r)}catch(i){o(new Le(Ae.FORMAT_ERROR,"Error formatting display name.",i))}}function _t(e){var t
e.defaultRichTextElements&&"string"==typeof((t=e.messages||{})?t[Object.keys(t)[0]]:void 0)&&console.warn('[@formatjs/intl] "defaultRichTextElements" was specified but "message" was not pre-compiled. \nPlease consider using "@formatjs/cli" to pre-compile your messages for performance.\nFor more details see https://formatjs.io/docs/getting-started/message-distribution')}function xt(e,t){var r=function(e){void 0===e&&(e={dateTime:{},number:{},message:{},relativeTime:{},pluralRules:{},list:{},displayNames:{}})
var t=Intl.RelativeTimeFormat,r=Intl.ListFormat,n=Intl.DisplayNames,a=de((function(){for(var e,t=[],r=0;r<arguments.length;r++)t[r]=arguments[r]
return new((e=Intl.DateTimeFormat).bind.apply(e,p([void 0],t,!1)))}),{cache:Be(e.dateTime),strategy:_e.variadic}),o=de((function(){for(var e,t=[],r=0;r<arguments.length;r++)t[r]=arguments[r]
return new((e=Intl.NumberFormat).bind.apply(e,p([void 0],t,!1)))}),{cache:Be(e.number),strategy:_e.variadic}),s=de((function(){for(var e,t=[],r=0;r<arguments.length;r++)t[r]=arguments[r]
return new((e=Intl.PluralRules).bind.apply(e,p([void 0],t,!1)))}),{cache:Be(e.pluralRules),strategy:_e.variadic})
return{getDateTimeFormat:a,getNumberFormat:o,getMessageFormat:de((function(e,t,r,n){return new Pe(e,t,r,l({formatters:{getNumberFormat:o,getDateTimeFormat:a,getPluralRules:s}},n||{}))}),{cache:Be(e.message),strategy:_e.variadic}),getRelativeTimeFormat:de((function(){for(var e=[],r=0;r<arguments.length;r++)e[r]=arguments[r]
return new(t.bind.apply(t,p([void 0],e,!1)))}),{cache:Be(e.relativeTime),strategy:_e.variadic}),getPluralRules:s,getListFormat:de((function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t]
return new(r.bind.apply(r,p([void 0],e,!1)))}),{cache:Be(e.list),strategy:_e.variadic}),getDisplayNames:de((function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t]
return new(n.bind.apply(n,p([void 0],e,!1)))}),{cache:Be(e.displayNames),strategy:_e.variadic})}}(t),n=l(l({},$e),e),a=n.locale,o=n.defaultLocale,s=n.onError
return a?!Intl.NumberFormat.supportedLocalesOf(a).length&&s?s(new Fe('Missing locale data for locale: "'.concat(a,'" in Intl.NumberFormat. Using default locale: "').concat(o,'" as fallback. See https://formatjs.io/docs/react-intl#runtime-requirements for more details'))):!Intl.DateTimeFormat.supportedLocalesOf(a).length&&s&&s(new Fe('Missing locale data for locale: "'.concat(a,'" in Intl.DateTimeFormat. Using default locale: "').concat(o,'" as fallback. See https://formatjs.io/docs/react-intl#runtime-requirements for more details'))):(s&&s(new je('"locale" was not configured, using "'.concat(o,'" as fallback. See https://formatjs.io/docs/react-intl/api#intlshape for more details'))),n.locale=n.defaultLocale||"en"),_t(n),l(l({},n),{formatters:r,formatNumber:nt.bind(null,n,r.getNumberFormat),formatNumberToParts:at.bind(null,n,r.getNumberFormat),formatRelativeTime:st.bind(null,n,r.getRelativeTimeFormat),formatDate:lt.bind(null,n,r.getDateTimeFormat),formatDateToParts:ft.bind(null,n,r.getDateTimeFormat),formatTime:ut.bind(null,n,r.getDateTimeFormat),formatDateTimeRange:pt.bind(null,n,r.getDateTimeFormat),formatTimeToParts:dt.bind(null,n,r.getDateTimeFormat),formatPlural:ht.bind(null,n,r.getPluralRules),formatMessage:et.bind(null,n,r),formatList:yt.bind(null,n,r.getListFormat),formatListToParts:vt.bind(null,n,r.getListFormat),formatDisplayName:Et.bind(null,n,r.getDisplayNames)})}function St(e){return{locale:e.locale,timeZone:e.timeZone,fallbackOnEmptyString:e.fallbackOnEmptyString,formats:e.formats,textComponent:e.textComponent,messages:e.messages,defaultLocale:e.defaultLocale,defaultFormats:e.defaultFormats,onError:e.onError,wrapRichTextChunksInFragment:e.wrapRichTextChunksInFragment,defaultRichTextElements:e.defaultRichTextElements}}function Tt(e){return e?Object.keys(e).reduce((function(t,r){var a,o=e[r]
return t[r]=Oe(o)?(a=o,function(e){return a(n.Children.toArray(e))}):o,t}),{}):e}var Nt=function(e,t,r,a){for(var o=[],s=4;s<arguments.length;s++)o[s-4]=arguments[s]
var i=Tt(a),c=et.apply(void 0,p([e,t,r,i],o,!1))
return Array.isArray(c)?n.Children.toArray(c):c},kt=function(e,t){var r=e.defaultRichTextElements,n=u(e,["defaultRichTextElements"]),a=Tt(r),o=xt(l(l(l({},Ye),n),{defaultRichTextElements:a}),t)
return l(l({},o),{formatMessage:Nt.bind(null,{locale:o.locale,timeZone:o.timeZone,fallbackOnEmptyString:o.fallbackOnEmptyString,formats:o.formats,defaultLocale:o.defaultLocale,defaultFormats:o.defaultFormats,messages:o.messages,onError:o.onError,defaultRichTextElements:a},o.formatters)})},Ot=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this
return t.cache={dateTime:{},number:{},message:{},relativeTime:{},pluralRules:{},list:{},displayNames:{}},t.state={cache:t.cache,intl:kt(St(t.props),t.cache),prevConfig:St(t.props)},t}return c(t,e),t.getDerivedStateFromProps=function(e,t){var r=t.prevConfig,n=t.cache,a=St(e)
return Xe(r,a)?null:{intl:kt(a,n),prevConfig:a}},t.prototype.render=function(){return Ve(this.state.intl),n.createElement(We,{value:this.state.intl},this.props.children)},t.displayName="IntlProvider",t.defaultProps=Ye,t}(n.PureComponent),Rt=Ot
const It=Object(n.createContext)(void 0),Ct=({children:e,cst:t,xst:r,apiHost:n,sessionData:o,proxyAccounts:s=[],isWhiteLabel:i=!1,version:c})=>{const l=!!o.accounts&&o.accounts.some((e=>"IGCRY"===e.productCode)),u=o.hasActiveLiveAccounts,p=o.swapBand
return a.a.createElement(It.Provider,{value:{cst:t,xst:r,apiHost:n,currentAccount:o.accounts?o.accounts.find((({accountId:e})=>e===o.currentAccountId)):{},version:c,...o,proxyAccounts:s,isWhiteLabel:i,hasLicensedCryptoAccount:l,hasActiveLiveAccounts:u,swapBand:p}},e)},At=()=>Object(n.useContext)(It)
var Pt=r(22)
const Lt=Object.freeze({CRYPTO_LICENSED:{adapterSet:"DEFAULT_REMOTE",usesSessionEndpoint:!0},INVESTMENTS:{adapterSet:"DEFAULT_REMOTE",usesSessionEndpoint:!0},DEFAULT:{domain:"wtp.",adapterSet:"InVisionProvider",usesSessionEndpoint:!1}})
const Mt="sessionReplacedEvent",jt=a.a.createContext(void 0),Ft=()=>Object(n.useContext)(jt),Dt=({accountId:e,children:t,cst:r,apiHost:o,lsDomain:s,isIndependent:i=!1,lightstreamerService:c,instanceType:l="DEFAULT",sessionUrl:u})=>{const{adapterSet:p}=function(e="DEFAULT"){const{domain:t,adapterSet:r}=Lt[e]
return{domain:t,adapterSet:r,instanceType:e}}(l),f=function({apiHost:e,instanceType:t="DEFAULT",sessionUrl:r}){const n=Lt[t]
if(n.usesSessionEndpoint){if(!r)throw new Error(`Missing sessionUrl for ${t}`)
return r}const a=function(e=""){const t=e.split("://")[1]||e
return/^(?:igpc|localhost)/i.test(t)||t.startsWith("net")?"net-":t.startsWith("web")?"web-":t.startsWith("demo")?"demo-":""}(e)
return location.origin}({apiHost:o,instanceType:l,sessionUrl:u}),d=Object(n.useMemo)((()=>c?c.ensureClientCreated(l):new Pt.LightstreamerClient(f,p)),[f,p,c,l]),m=Object(n.useRef)(d),h=Object(n.useMemo)((()=>(({current:e})=>(t,r,n,a,o)=>{const s=new Pt.Subscription(t,r,n)
return o&&s.setDataAdapter&&s.setDataAdapter(o),"MERGE"!==t&&"DISTINCT"!==t||!s.setRequestedSnapshot||s.setRequestedSnapshot("yes"),s.addListener({onItemUpdate(e){const t={}
e.forEachChangedField(((e,r,n)=>{t[e]=n})),a(t)}}),e.subscribe(s),s})(m)),[m]),g=Object(n.useMemo)((()=>(({current:e})=>t=>{e.unsubscribe(t)})(m)),[m]),b=Object(n.useCallback)((e=>{if(!c||!c.on||!c.un)return()=>{}
const{on:t,un:r}=c,n={}
return t(Mt,(t=>{(t||"DEFAULT")===l&&e()}),n),()=>r(Mt,n)}),[l,c])
return Object(n.useEffect)((()=>{if(!c){const t=d.connectionDetails
return t.setUser(e),t.setPassword(`CST-${r}`),d.connect(),()=>{d.disconnect()}}}),[e,d,r,i,c]),a.a.createElement(jt.Provider,{value:{subscribe:h,unsubscribe:g,onSessionReplaced:b}},t)},Ut=(e,t="")=>Object.keys(e).reduce(((r,n)=>{let a=e[n],o=t?`${t}.${n}`:n
return"string"==typeof a?r[o]=a:Object.assign(r,Ut(a,o)),r}),{})
function zt(){return zt=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]
for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},zt.apply(this,arguments)}function Gt(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called")
return e}function $t(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var Bt=Number.isNaN||function(e){return"number"==typeof e&&e!=e}
function Ht(e,t){if(e.length!==t.length)return!1
for(var r=0;r<e.length;r++)if(n=e[r],a=t[r],!(n===a||Bt(n)&&Bt(a)))return!1
var n,a
return!0}var Vt=function(e,t){var r
void 0===t&&(t=Ht)
var n,a=[],o=!1
return function(){for(var s=[],i=0;i<arguments.length;i++)s[i]=arguments[i]
return o&&r===this&&t(s,a)||(n=e.apply(this,s),o=!0,r=this,a=s),n}}
var Yt="object"==typeof performance&&"function"==typeof performance.now?function(){return performance.now()}:function(){return Date.now()}
function Xt(e){cancelAnimationFrame(e.id)}function Kt(e,t){var r=Yt()
var n={id:requestAnimationFrame((function a(){Yt()-r>=t?e.call(null):n.id=requestAnimationFrame(a)}))}
return n}var Wt=-1
function qt(e){if(void 0===e&&(e=!1),-1===Wt||e){var t=document.createElement("div"),r=t.style
r.width="50px",r.height="50px",r.overflow="scroll",document.body.appendChild(t),Wt=t.offsetWidth-t.clientWidth,document.body.removeChild(t)}return Wt}var Zt=null
function Jt(e){if(void 0===e&&(e=!1),null===Zt||e){var t=document.createElement("div"),r=t.style
r.width="50px",r.height="50px",r.overflow="scroll",r.direction="rtl"
var n=document.createElement("div"),a=n.style
return a.width="100px",a.height="100px",t.appendChild(n),document.body.appendChild(t),t.scrollLeft>0?Zt="positive-descending":(t.scrollLeft=1,Zt=0===t.scrollLeft?"negative":"positive-ascending"),document.body.removeChild(t),Zt}return Zt}var Qt=function(e,t){return e}
function er(e){var t,r=e.getItemOffset,a=e.getEstimatedTotalSize,o=e.getItemSize,s=e.getOffsetForIndexAndAlignment,i=e.getStartIndexForOffset,c=e.getStopIndexForStartIndex,l=e.initInstanceProps,u=e.shouldResetStyleCacheOnItemSizeChange,p=e.validateProps
return t=function(e){function t(t){var n
return(n=e.call(this,t)||this)._instanceProps=l(n.props,Gt(n)),n._outerRef=void 0,n._resetIsScrollingTimeoutId=null,n.state={instance:Gt(n),isScrolling:!1,scrollDirection:"forward",scrollOffset:"number"==typeof n.props.initialScrollOffset?n.props.initialScrollOffset:0,scrollUpdateWasRequested:!1},n._callOnItemsRendered=void 0,n._callOnItemsRendered=Vt((function(e,t,r,a){return n.props.onItemsRendered({overscanStartIndex:e,overscanStopIndex:t,visibleStartIndex:r,visibleStopIndex:a})})),n._callOnScroll=void 0,n._callOnScroll=Vt((function(e,t,r){return n.props.onScroll({scrollDirection:e,scrollOffset:t,scrollUpdateWasRequested:r})})),n._getItemStyle=void 0,n._getItemStyle=function(e){var t,a=n.props,s=a.direction,i=a.itemSize,c=a.layout,l=n._getItemStyleCache(u&&i,u&&c,u&&s)
if(l.hasOwnProperty(e))t=l[e]
else{var p=r(n.props,e,n._instanceProps),f=o(n.props,e,n._instanceProps),d="horizontal"===s||"horizontal"===c,m="rtl"===s,h=d?p:0
l[e]=t={position:"absolute",left:m?void 0:h,right:m?h:void 0,top:d?0:p,height:d?"100%":f,width:d?f:"100%"}}return t},n._getItemStyleCache=void 0,n._getItemStyleCache=Vt((function(e,t,r){return{}})),n._onScrollHorizontal=function(e){var t=e.currentTarget,r=t.clientWidth,a=t.scrollLeft,o=t.scrollWidth
n.setState((function(e){if(e.scrollOffset===a)return null
var t=n.props.direction,s=a
if("rtl"===t)switch(Jt()){case"negative":s=-a
break
case"positive-descending":s=o-r-a}return s=Math.max(0,Math.min(s,o-r)),{isScrolling:!0,scrollDirection:e.scrollOffset<a?"forward":"backward",scrollOffset:s,scrollUpdateWasRequested:!1}}),n._resetIsScrollingDebounced)},n._onScrollVertical=function(e){var t=e.currentTarget,r=t.clientHeight,a=t.scrollHeight,o=t.scrollTop
n.setState((function(e){if(e.scrollOffset===o)return null
var t=Math.max(0,Math.min(o,a-r))
return{isScrolling:!0,scrollDirection:e.scrollOffset<t?"forward":"backward",scrollOffset:t,scrollUpdateWasRequested:!1}}),n._resetIsScrollingDebounced)},n._outerRefSetter=function(e){var t=n.props.outerRef
n._outerRef=e,"function"==typeof t?t(e):null!=t&&"object"==typeof t&&t.hasOwnProperty("current")&&(t.current=e)},n._resetIsScrollingDebounced=function(){null!==n._resetIsScrollingTimeoutId&&Xt(n._resetIsScrollingTimeoutId),n._resetIsScrollingTimeoutId=Kt(n._resetIsScrolling,150)},n._resetIsScrolling=function(){n._resetIsScrollingTimeoutId=null,n.setState({isScrolling:!1},(function(){n._getItemStyleCache(-1,null)}))},n}$t(t,e),t.getDerivedStateFromProps=function(e,t){return tr(e,t),p(e),null}
var f=t.prototype
return f.scrollTo=function(e){e=Math.max(0,e),this.setState((function(t){return t.scrollOffset===e?null:{scrollDirection:t.scrollOffset<e?"forward":"backward",scrollOffset:e,scrollUpdateWasRequested:!0}}),this._resetIsScrollingDebounced)},f.scrollToItem=function(e,t){void 0===t&&(t="auto")
var r=this.props,n=r.itemCount,a=r.layout,o=this.state.scrollOffset
e=Math.max(0,Math.min(e,n-1))
var i=0
if(this._outerRef){var c=this._outerRef
i="vertical"===a?c.scrollWidth>c.clientWidth?qt():0:c.scrollHeight>c.clientHeight?qt():0}this.scrollTo(s(this.props,e,t,o,this._instanceProps,i))},f.componentDidMount=function(){var e=this.props,t=e.direction,r=e.initialScrollOffset,n=e.layout
if("number"==typeof r&&null!=this._outerRef){var a=this._outerRef
"horizontal"===t||"horizontal"===n?a.scrollLeft=r:a.scrollTop=r}this._callPropsCallbacks()},f.componentDidUpdate=function(){var e=this.props,t=e.direction,r=e.layout,n=this.state,a=n.scrollOffset
if(n.scrollUpdateWasRequested&&null!=this._outerRef){var o=this._outerRef
if("horizontal"===t||"horizontal"===r)if("rtl"===t)switch(Jt()){case"negative":o.scrollLeft=-a
break
case"positive-ascending":o.scrollLeft=a
break
default:var s=o.clientWidth,i=o.scrollWidth
o.scrollLeft=i-s-a}else o.scrollLeft=a
else o.scrollTop=a}this._callPropsCallbacks()},f.componentWillUnmount=function(){null!==this._resetIsScrollingTimeoutId&&Xt(this._resetIsScrollingTimeoutId)},f.render=function(){var e=this.props,t=e.children,r=e.className,o=e.direction,s=e.height,i=e.innerRef,c=e.innerElementType,l=e.innerTagName,u=e.itemCount,p=e.itemData,f=e.itemKey,d=void 0===f?Qt:f,m=e.layout,h=e.outerElementType,g=e.outerTagName,b=e.style,y=e.useIsScrolling,v=e.width,w=this.state.isScrolling,E="horizontal"===o||"horizontal"===m,_=E?this._onScrollHorizontal:this._onScrollVertical,x=this._getRangeToRender(),S=x[0],T=x[1],N=[]
if(u>0)for(var k=S;k<=T;k++)N.push(Object(n.createElement)(t,{data:p,key:d(k,p),index:k,isScrolling:y?w:void 0,style:this._getItemStyle(k)}))
var O=a(this.props,this._instanceProps)
return Object(n.createElement)(h||g||"div",{className:r,onScroll:_,ref:this._outerRefSetter,style:zt({position:"relative",height:s,width:v,overflow:"auto",WebkitOverflowScrolling:"touch",willChange:"transform",direction:o},b)},Object(n.createElement)(c||l||"div",{children:N,ref:i,style:{height:E?"100%":O,pointerEvents:w?"none":void 0,width:E?O:"100%"}}))},f._callPropsCallbacks=function(){if("function"==typeof this.props.onItemsRendered&&this.props.itemCount>0){var e=this._getRangeToRender(),t=e[0],r=e[1],n=e[2],a=e[3]
this._callOnItemsRendered(t,r,n,a)}if("function"==typeof this.props.onScroll){var o=this.state,s=o.scrollDirection,i=o.scrollOffset,c=o.scrollUpdateWasRequested
this._callOnScroll(s,i,c)}},f._getRangeToRender=function(){var e=this.props,t=e.itemCount,r=e.overscanCount,n=this.state,a=n.isScrolling,o=n.scrollDirection,s=n.scrollOffset
if(0===t)return[0,0,0,0]
var l=i(this.props,s,this._instanceProps),u=c(this.props,l,s,this._instanceProps),p=a&&"backward"!==o?1:Math.max(1,r),f=a&&"forward"!==o?1:Math.max(1,r)
return[Math.max(0,l-p),Math.max(0,Math.min(t-1,u+f)),l,u]},t}(n.PureComponent),t.defaultProps={direction:"ltr",itemData:void 0,layout:"vertical",overscanCount:2,useIsScrolling:!1},t}var tr=function(e,t){e.children,e.direction,e.height,e.layout,e.innerTagName,e.outerTagName,e.width,t.instance},rr=function(e,t,r){var n=e.itemSize,a=r.itemMetadataMap,o=r.lastMeasuredIndex
if(t>o){var s=0
if(o>=0){var i=a[o]
s=i.offset+i.size}for(var c=o+1;c<=t;c++){var l=n(c)
a[c]={offset:s,size:l},s+=l}r.lastMeasuredIndex=t}return a[t]},nr=function(e,t,r,n,a){for(;n<=r;){var o=n+Math.floor((r-n)/2),s=rr(e,o,t).offset
if(s===a)return o
s<a?n=o+1:s>a&&(r=o-1)}return n>0?n-1:0},ar=function(e,t,r,n){for(var a=e.itemCount,o=1;r<a&&rr(e,r,t).offset<n;)r+=o,o*=2
return nr(e,t,Math.min(r,a-1),Math.floor(r/2),n)},or=function(e,t){var r=e.itemCount,n=t.itemMetadataMap,a=t.estimatedItemSize,o=t.lastMeasuredIndex,s=0
if(o>=r&&(o=r-1),o>=0){var i=n[o]
s=i.offset+i.size}return s+(r-o-1)*a},sr=er({getItemOffset:function(e,t,r){return rr(e,t,r).offset},getItemSize:function(e,t,r){return r.itemMetadataMap[t].size},getEstimatedTotalSize:or,getOffsetForIndexAndAlignment:function(e,t,r,n,a,o){var s=e.direction,i=e.height,c=e.layout,l=e.width,u="horizontal"===s||"horizontal"===c?l:i,p=rr(e,t,a),f=or(e,a),d=Math.max(0,Math.min(f-u,p.offset)),m=Math.max(0,p.offset-u+p.size+o)
switch("smart"===r&&(r=n>=m-u&&n<=d+u?"auto":"center"),r){case"start":return d
case"end":return m
case"center":return Math.round(m+(d-m)/2)
default:return n>=m&&n<=d?n:n<m?m:d}},getStartIndexForOffset:function(e,t,r){return function(e,t,r){var n=t.itemMetadataMap,a=t.lastMeasuredIndex
return(a>0?n[a].offset:0)>=r?nr(e,t,a,0,r):ar(e,t,Math.max(0,a),r)}(e,r,t)},getStopIndexForStartIndex:function(e,t,r,n){for(var a=e.direction,o=e.height,s=e.itemCount,i=e.layout,c=e.width,l="horizontal"===a||"horizontal"===i?c:o,u=rr(e,t,n),p=r+l,f=u.offset+u.size,d=t;d<s-1&&f<p;)d++,f+=rr(e,d,n).size
return d},initInstanceProps:function(e,t){var r={itemMetadataMap:{},estimatedItemSize:e.estimatedItemSize||50,lastMeasuredIndex:-1}
return t.resetAfterIndex=function(e,n){void 0===n&&(n=!0),r.lastMeasuredIndex=Math.min(r.lastMeasuredIndex,e-1),t._getItemStyleCache(-1),n&&t.forceUpdate()},r},shouldResetStyleCacheOnItemSizeChange:!1,validateProps:function(e){e.itemSize}}),ir=er({getItemOffset:function(e,t){return t*e.itemSize},getItemSize:function(e,t){return e.itemSize},getEstimatedTotalSize:function(e){var t=e.itemCount
return e.itemSize*t},getOffsetForIndexAndAlignment:function(e,t,r,n,a,o){var s=e.direction,i=e.height,c=e.itemCount,l=e.itemSize,u=e.layout,p=e.width,f="horizontal"===s||"horizontal"===u?p:i,d=Math.max(0,c*l-f),m=Math.min(d,t*l),h=Math.max(0,t*l-f+l+o)
switch("smart"===r&&(r=n>=h-f&&n<=m+f?"auto":"center"),r){case"start":return m
case"end":return h
case"center":var g=Math.round(h+(m-h)/2)
return g<Math.ceil(f/2)?0:g>d+Math.floor(f/2)?d:g
default:return n>=h&&n<=m?n:n<h?h:m}},getStartIndexForOffset:function(e,t){var r=e.itemCount,n=e.itemSize
return Math.max(0,Math.min(r-1,Math.floor(t/n)))},getStopIndexForStartIndex:function(e,t,r){var n=e.direction,a=e.height,o=e.itemCount,s=e.itemSize,i=e.layout,c=e.width,l=t*s,u="horizontal"===n||"horizontal"===i?c:a,p=Math.ceil((u+r-l)/s)
return Math.max(0,Math.min(o-1,t+p-1))},initInstanceProps:function(e){},shouldResetStyleCacheOnItemSizeChange:!0,validateProps:function(e){e.itemSize}})
var cr=r(38)
var lr=function(){function e(e,t){for(var r=0;r<t.length;r++){var n=t[r]
n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}return function(t,r,n){return r&&e(t.prototype,r),n&&e(t,n),t}}(),ur=function(e,t){if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called")
return!t||"object"!=typeof t&&"function"!=typeof t?e:t},pr=function(e){function t(){var e,r,n;(function(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")})(this,t)
for(var a=arguments.length,o=Array(a),s=0;s<a;s++)o[s]=arguments[s]
return r=n=ur(this,(e=t.__proto__||Object.getPrototypeOf(t)).call.apply(e,[this].concat(o))),n._lastRenderedStartIndex=-1,n._lastRenderedStopIndex=-1,n._memoizedUnloadedRanges=[],n._onItemsRendered=function(e){var t=e.visibleStartIndex,r=e.visibleStopIndex
n._lastRenderedStartIndex=t,n._lastRenderedStopIndex=r,n._ensureRowsLoaded(t,r)},n._setRef=function(e){n._listRef=e},ur(n,r)}return function(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+typeof t)
e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)}(t,e),lr(t,[{key:"resetloadMoreItemsCache",value:function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0]
this._memoizedUnloadedRanges=[],e&&this._ensureRowsLoaded(this._lastRenderedStartIndex,this._lastRenderedStopIndex)}},{key:"componentDidMount",value:function(){0}},{key:"render",value:function(){return(0,this.props.children)({onItemsRendered:this._onItemsRendered,ref:this._setRef})}},{key:"_ensureRowsLoaded",value:function(e,t){var r=this.props,n=r.isItemLoaded,a=r.itemCount,o=r.minimumBatchSize,s=void 0===o?10:o,i=r.threshold,c=void 0===i?15:i,l=function(e){for(var t=e.isItemLoaded,r=e.itemCount,n=e.minimumBatchSize,a=e.startIndex,o=e.stopIndex,s=[],i=null,c=null,l=a;l<=o;l++)t(l)?null!==c&&(s.push(i,c),i=c=null):(c=l,null===i&&(i=l))
if(null!==c){for(var u=Math.min(Math.max(c,i+n-1),r-1),p=c+1;p<=u&&!t(p);p++)c=p
s.push(i,c)}if(s.length)for(;s[1]-s[0]+1<n&&s[0]>0;){var f=s[0]-1
if(t(f))break
s[0]=f}return s}({isItemLoaded:n,itemCount:a,minimumBatchSize:s,startIndex:Math.max(0,e-c),stopIndex:Math.min(a-1,t+c)});(this._memoizedUnloadedRanges.length!==l.length||this._memoizedUnloadedRanges.some((function(e,t){return l[t]!==e})))&&(this._memoizedUnloadedRanges=l,this._loadUnloadedRanges(l))}},{key:"_loadUnloadedRanges",value:function(e){for(var t=this,r=this.props.loadMoreItems||this.props.loadMoreRows,n=function(n){var a=e[n],o=e[n+1],s=r(a,o)
null!=s&&s.then((function(){if(function(e){var t=e.lastRenderedStartIndex,r=e.lastRenderedStopIndex,n=e.startIndex,a=e.stopIndex
return!(n>r||a<t)}({lastRenderedStartIndex:t._lastRenderedStartIndex,lastRenderedStopIndex:t._lastRenderedStopIndex,startIndex:a,stopIndex:o})){if(null==t._listRef)return
"function"==typeof t._listRef.resetAfterIndex?t._listRef.resetAfterIndex(a,!0):("function"==typeof t._listRef._getItemStyleCache&&t._listRef._getItemStyleCache(-1),t._listRef.forceUpdate())}}))},a=0;a<e.length;a+=2)n(a)}}]),t}(n.PureComponent),fr=pr
function dr(){var e=n.useContext(qe)
return Ve(e),e}function mr(e){var t=dr(),r=t.formatMessage,a=t.textComponent,o=void 0===a?n.Fragment:a,s=e.id,i=e.description,c=e.defaultMessage,l=e.values,u=e.children,p=e.tagName,f=void 0===p?o:p,d=r({id:s,description:i,defaultMessage:c},l,{ignoreTag:e.ignoreTag})
return"function"==typeof u?u(Array.isArray(d)?d:[d]):f?n.createElement(f,null,n.Children.toArray(d)):n.createElement(n.Fragment,null,d)}mr.displayName="FormattedMessage"
var hr=n.memo(mr,(function(e,t){var r=e.values,n=u(e,["values"]),a=t.values,o=u(t,["values"])
return Xe(a,r)&&Xe(n,o)}))
hr.displayName="MemoizedFormattedMessage"
var gr=hr,br=r(39),yr=r.n(br),vr=r(27),wr=r.n(vr)
const Er="price-tick--down",_r=`${Er}-2`,xr="price-tick--up",Sr=`${xr}-2`
var Tr=a.a.memo((({className:e,price:t,formatter:r})=>{const o=function(e){const t=Object(n.useRef)()
return Object(n.useEffect)((()=>{t.current=e})),t.current}(t),s=Object(n.useRef)("")
let i=""
return o&&(t>o?i=s.current===xr?Sr:xr:t<o&&(i=s.current===Er?_r:Er),s.current=i),a.a.createElement("span",{className:wr()("price-tick",i,e)},r?r(t):t)}))
const Nr=Object(n.createContext)(null),kr=Object(n.createContext)((()=>"-"))
var Or=(e,t,r,n)=>{}
const Rr=e=>e>0?"plus":e<0?"minus":"zero",Ir=e=>{const t=e.toFixed(5)
return t.length<=9?t:e.toFixed(Math.max(0,9-t.split(".")[0].length-1))},Cr=e=>e.toFixed(2),Ar=(e,t)=>e&&t&&100*t/(e-t),Pr=(e,t,r)=>isNaN(e)?t?a.a.createElement("span",{className:"price-tick"},"-"):"-":t?a.a.createElement(Tr,{price:e,formatter:r}):r(e)
var Lr=({data:e,index:t,style:r})=>{const o=e.assets[t],{dispatch:s,currency:i}=e,c=Object(n.useContext)(Nr),l=Object(n.useContext)(kr),{subscribe:u,unsubscribe:p}=Ft(),{currentAccountId:f}=At()
Object(n.useEffect)((()=>{const e=u("MERGE",[`CRYPTO:${f}:${o.code}-${i}`],["BID","ASK","MID_PRICE"],(e=>{(e.BID||e.ASK||e.MID_PRICE)&&s({type:"LIVE_PRICES_UPDATED",token:o.code,bid:e.BID,offer:e.ASK,midPrice:e.MID_PRICE})}),"CRYPTO")
return()=>{p(e)}}),[f,u,p,s,o.code,i])
const d=c&&c[o.code],m=null==d?void 0:d.price,h=null==d?void 0:d.diff,g=null==d?void 0:d.diffPercent,b=Number(m),y=Number(h),v=Number(g),w=wr()({"mfe-search-browse-row":!0,"mfe-search-browse-row--selected":e.selectedMarketId&&o.code===e.selectedMarketId})
return a.a.createElement("li",{className:w,style:r,onClick:()=>{e.selectMarket(o)},onContextMenu:t=>{e.onContextMenuClick(t.nativeEvent,o)}},a.a.createElement("div",{className:"mfe-search-browse-row_market",title:o.name},a.a.createElement("div",{className:"mfe-search-browse-row_market-name"},a.a.createElement("img",{src:o.logo,alt:o.name}),o.name," ",a.a.createElement("span",{className:"crypto-code-label"},"(",o.code,")"))),a.a.createElement("div",{"data-testid":`mfe-search-browse-row_${Fr.price}`,className:"mfe-search-browse-row_price"},Pr(b,!0,(e=>l(e,o.decimals)))),a.a.createElement("div",{"data-testid":`mfe-search-browse-row_${Fr.diff}`,className:"mfe-search-browse-row_change-"+Rr(y)},Pr(y,!1,Ir)),a.a.createElement("div",{"data-testid":`mfe-search-browse-row_${Fr.diffPercent}`,className:"mfe-search-browse-row_percent-change-"+Rr(v)},Pr(v,!1,Cr)),a.a.createElement("div",{className:"mfe-search-browse-row_empty"}))}
const Mr={GBP:"£",USD:"$"}
let jr,Fr;(function(e){e.popular="POPULAR",e.asc="ASC",e.desc="DESC"})(jr||(jr={})),function(e){e.asset="token",e.price="price",e.diff="diff",e.diffPercent="diffPercent"}(Fr||(Fr={}))
const Dr=e=>(t,r)=>{if(e){const t=e[r.token]
if(null==t?void 0:t.mid){const e=Number(r.price)-Number(t.mid)
r.diffPercent=Ar(Number(r.price),e).toFixed(2),r.diff=e.toFixed(5)}else r.diff="-",r.diffPercent="-"}else r.diff="-",r.diffPercent="-"
return t[r.token]=r,t}
var Ur=(e,t)=>{switch(t.type){case"LOADING_STARTED":return{...e,data:null,pricesByToken:null,previousDayPricesByToken:null,isLoading:!0,error:!1}
case"LOADING_COMPLETE":return{...e,data:t.data,isLoading:!1,error:!1}
case"PRICES_UPDATED":{const{prices:r}=t,n=r.reduce(Dr(e.previousDayPricesByToken||null),{})
return{...e,pricesByToken:n}}case"PREVIOUS_DAY_PRICES_UPDATED":{const r={...e,previousDayPricesByToken:t.previousDayPrices}
if(e.pricesByToken){const n=Object.values(e.pricesByToken).reduce(Dr(t.previousDayPrices),{})
r.pricesByToken=n}return r}case"LIVE_PRICES_UPDATED":{const{token:r,bid:n,offer:a,midPrice:o}=t
if(!e.pricesByToken&&!o)return e
const s=e.pricesByToken||{}
if(!(s[r]||o||n||a))return e
const i={...s[r]||{token:r,price:o||"0",diff:"0",diffPercent:"0"},...void 0!==n&&{bid:n},...void 0!==a&&{offer:a},...void 0!==o&&{midPrice:o}}
if(o&&(i.price=o,e.previousDayPricesByToken)){const t=e.previousDayPricesByToken[r]
if(null==t?void 0:t.mid){const e=Number(o)-Number(t.mid)
i.diffPercent=Ar(Number(o),e).toFixed(2),i.diff=e.toFixed(5)}else i.diff="-",i.diffPercent="-"}return{...e,pricesByToken:{...s,[r]:i}}}case"SET_SORTING":return{...e,sorting:t.sorting}
case"SET_CURRENCY":return{...e,currency:t.currency,pricesByToken:null,previousDayPricesByToken:null}
case"ERROR":return{...e,data:null,pricesByToken:null,previousDayPricesByToken:null,isLoading:!1,error:!0}
default:return e}}
const zr=["FX","COMMODITIES","BONDS_RATES"],Gr=e=>zr.includes(e)?1e3:150,$r="LOADING_COMPLETE",Br="LOADING_STARTED",Hr="LOAD_NEXT_PAGE",Vr="SET_SEARCH_PHRASE",Yr="SET_LOADING_STATE",Xr="SET_CATEGORY",Kr="SET_GENERIC_ERROR",Wr="SET_FILTERS",qr="SET_FILTERS_LIST"
let Zr;(function(e){e.popularity="popularity",e.asc="ascending",e.desc="descending"})(Zr||(Zr={}))
var Jr=(e,t)=>{switch(t.type){case Br:return{...e,isLoading:!0}
case Xr:return{...e,data:[],isCategoryChanging:!0,pageNumber:0,pageSize:100,category:t.category}
case"SET_SORTING":return{...e,data:[],pageNumber:0,sorting:t.sorting}
case $r:{const r=[...[...e.data].filter((e=>!e.isLoading)),...t.instruments]
return{...e,data:r,error:!1,isCategoryChanging:!1,isSearchPhraseChanging:!1,isFilterChanging:!1,isLoading:!1,isNotEmpty:r.length>0,totalPages:t.totalPages,totalResults:t.totalResults,isPaginationEnabled:t.isPaginationEnabled}}case Hr:if(e.pageNumber===e.totalPages-1)return{...e}
let r=[...e.data]
for(let t=0;t<e.pageSize;t++)r.push({isLoading:!0,id:"",ticker:"",instrumentName:"",exchangeCode:"",currency:"",isin:"",isFractionalAllowed:!1,lotSize:1,countryCode:"",epic:"",instrumentType:"",availableForTrade:!0,ric:""})
return{...e,data:r,pageNumber:e.pageNumber+1}
case Wr:return{...e,filters:t.filters,data:[],pageNumber:0,isFilterChanging:!0,category:e.category}
case qr:return{...e,filtersList:t.list}
case Vr:return e.searchPhrase===t.value.trimStart()?{...e}:{...e,data:[],isSearchPhraseChanging:!0,pageNumber:0,searchPhrase:t.value.trimStart(),isLoading:!1}
case Yr:return{...e,isLoading:t.state}
case Kr:return{...e,error:t.error,isLoading:!1}
default:return e}}
let Qr;(function(e){e.popularity="-underlyingPopularity,underlyingName",e.asc="+underlyingName",e.desc="-underlyingName"})(Qr||(Qr={}))
var en=({items:e,onSelect:t,placeholder:r,classForAnchor:o,selectedItemKey:s,showIcon:i=!0,showLabel:c=!0})=>{const l=dr(),u=Object(n.useRef)(null),[p,f]=Object(n.useState)(!1),d=()=>{f(!p)}
yr()(u,(()=>{p&&f(!1)}))
const m=wr()({"sortable-icon":!0,"sort-ascending":s===Qr.asc||s===jr.asc||s===Zr.asc,"shown-opaque-on-hover":!i}),h=e&&0!==e.length?e.map((e=>a.a.createElement("li",{key:e.key,className:"ig-context-menu_item-group"},a.a.createElement("div",{"data-testid":`single-select-${e.key}`,className:"ig-context-menu_item "+(e.key===s?"ig-context-menu_item--selected":""),onClick:()=>{s!==e.key&&(t(e.key),f(!1))}},a.a.createElement("div",{className:"ig-context-menu_item-content"},a.a.createElement("span",{className:"ig-context-menu_label single-select_lowercase-label"},e.displayString)))))):a.a.createElement("li",{className:"filters-multiselect_none"},l.formatMessage({id:"underlying.none-available"}))
return a.a.createElement("div",{className:o,ref:u},p&&a.a.createElement("div",{className:"filters-multiselect_dropdown single-select","data-testid":"single-select-dropdown"},a.a.createElement("ul",{className:"single-select_items ig-context-menu_container ig-context-menu_container--with-left-spacing"},h)),a.a.createElement("div",{className:"single-select_anchor"},a.a.createElement("div",{className:"single-select_anchor-label",onClick:d,"data-testid":"single-select-trigger"},a.a.createElement("span",null,r,c&&a.a.createElement(a.a.Fragment,null," (",a.a.createElement("span",{className:"single-select_lowercase-label"},(e=>{switch(e){case Qr.popularity:case jr.popular:case Zr.popularity:return l.formatMessage({id:"sorting.popularity"})
case Qr.asc:case jr.asc:case Zr.asc:return l.formatMessage({id:"sorting.asc"})
default:return l.formatMessage({id:"sorting.desc"})}})(s)),")"))),a.a.createElement("span",{"data-testid":"sortable-icon",onClick:d,className:m})))},tn="URLSearchParams"in self,rn="Symbol"in self&&"iterator"in Symbol,nn="FileReader"in self&&"Blob"in self&&function(){try{return new Blob,!0}catch(e){return!1}}(),an="FormData"in self,on="ArrayBuffer"in self
if(on)var sn=["[object Int8Array]","[object Uint8Array]","[object Uint8ClampedArray]","[object Int16Array]","[object Uint16Array]","[object Int32Array]","[object Uint32Array]","[object Float32Array]","[object Float64Array]"],cn=ArrayBuffer.isView||function(e){return e&&sn.indexOf(Object.prototype.toString.call(e))>-1}
function ln(e){if("string"!=typeof e&&(e=String(e)),/[^a-z0-9\-#$%&'*+.^_`|~]/i.test(e))throw new TypeError("Invalid character in header field name")
return e.toLowerCase()}function un(e){return"string"!=typeof e&&(e=String(e)),e}function pn(e){var t={next:function(){var t=e.shift()
return{done:void 0===t,value:t}}}
return rn&&(t[Symbol.iterator]=function(){return t}),t}function fn(e){this.map={},e instanceof fn?e.forEach((function(e,t){this.append(t,e)}),this):Array.isArray(e)?e.forEach((function(e){this.append(e[0],e[1])}),this):e&&Object.getOwnPropertyNames(e).forEach((function(t){this.append(t,e[t])}),this)}function dn(e){if(e.bodyUsed)return Promise.reject(new TypeError("Already read"))
e.bodyUsed=!0}function mn(e){return new Promise((function(t,r){e.onload=function(){t(e.result)},e.onerror=function(){r(e.error)}}))}function hn(e){var t=new FileReader,r=mn(t)
return t.readAsArrayBuffer(e),r}function gn(e){if(e.slice)return e.slice(0)
var t=new Uint8Array(e.byteLength)
return t.set(new Uint8Array(e)),t.buffer}function bn(){return this.bodyUsed=!1,this._initBody=function(e){var t
this._bodyInit=e,e?"string"==typeof e?this._bodyText=e:nn&&Blob.prototype.isPrototypeOf(e)?this._bodyBlob=e:an&&FormData.prototype.isPrototypeOf(e)?this._bodyFormData=e:tn&&URLSearchParams.prototype.isPrototypeOf(e)?this._bodyText=e.toString():on&&nn&&((t=e)&&DataView.prototype.isPrototypeOf(t))?(this._bodyArrayBuffer=gn(e.buffer),this._bodyInit=new Blob([this._bodyArrayBuffer])):on&&(ArrayBuffer.prototype.isPrototypeOf(e)||cn(e))?this._bodyArrayBuffer=gn(e):this._bodyText=e=Object.prototype.toString.call(e):this._bodyText="",this.headers.get("content-type")||("string"==typeof e?this.headers.set("content-type","text/plain;charset=UTF-8"):this._bodyBlob&&this._bodyBlob.type?this.headers.set("content-type",this._bodyBlob.type):tn&&URLSearchParams.prototype.isPrototypeOf(e)&&this.headers.set("content-type","application/x-www-form-urlencoded;charset=UTF-8"))},nn&&(this.blob=function(){var e=dn(this)
if(e)return e
if(this._bodyBlob)return Promise.resolve(this._bodyBlob)
if(this._bodyArrayBuffer)return Promise.resolve(new Blob([this._bodyArrayBuffer]))
if(this._bodyFormData)throw new Error("could not read FormData body as blob")
return Promise.resolve(new Blob([this._bodyText]))},this.arrayBuffer=function(){return this._bodyArrayBuffer?dn(this)||Promise.resolve(this._bodyArrayBuffer):this.blob().then(hn)}),this.text=function(){var e,t,r,n=dn(this)
if(n)return n
if(this._bodyBlob)return e=this._bodyBlob,t=new FileReader,r=mn(t),t.readAsText(e),r
if(this._bodyArrayBuffer)return Promise.resolve(function(e){for(var t=new Uint8Array(e),r=new Array(t.length),n=0;n<t.length;n++)r[n]=String.fromCharCode(t[n])
return r.join("")}(this._bodyArrayBuffer))
if(this._bodyFormData)throw new Error("could not read FormData body as text")
return Promise.resolve(this._bodyText)},an&&(this.formData=function(){return this.text().then(wn)}),this.json=function(){return this.text().then(JSON.parse)},this}fn.prototype.append=function(e,t){e=ln(e),t=un(t)
var r=this.map[e]
this.map[e]=r?r+", "+t:t},fn.prototype.delete=function(e){delete this.map[ln(e)]},fn.prototype.get=function(e){return e=ln(e),this.has(e)?this.map[e]:null},fn.prototype.has=function(e){return this.map.hasOwnProperty(ln(e))},fn.prototype.set=function(e,t){this.map[ln(e)]=un(t)},fn.prototype.forEach=function(e,t){for(var r in this.map)this.map.hasOwnProperty(r)&&e.call(t,this.map[r],r,this)},fn.prototype.keys=function(){var e=[]
return this.forEach((function(t,r){e.push(r)})),pn(e)},fn.prototype.values=function(){var e=[]
return this.forEach((function(t){e.push(t)})),pn(e)},fn.prototype.entries=function(){var e=[]
return this.forEach((function(t,r){e.push([r,t])})),pn(e)},rn&&(fn.prototype[Symbol.iterator]=fn.prototype.entries)
var yn=["DELETE","GET","HEAD","OPTIONS","POST","PUT"]
function vn(e,t){var r,n,a=(t=t||{}).body
if(e instanceof vn){if(e.bodyUsed)throw new TypeError("Already read")
this.url=e.url,this.credentials=e.credentials,t.headers||(this.headers=new fn(e.headers)),this.method=e.method,this.mode=e.mode,this.signal=e.signal,a||null==e._bodyInit||(a=e._bodyInit,e.bodyUsed=!0)}else this.url=String(e)
if(this.credentials=t.credentials||this.credentials||"same-origin",!t.headers&&this.headers||(this.headers=new fn(t.headers)),this.method=(r=t.method||this.method||"GET",n=r.toUpperCase(),yn.indexOf(n)>-1?n:r),this.mode=t.mode||this.mode||null,this.signal=t.signal||this.signal,this.referrer=null,("GET"===this.method||"HEAD"===this.method)&&a)throw new TypeError("Body not allowed for GET or HEAD requests")
this._initBody(a)}function wn(e){var t=new FormData
return e.trim().split("&").forEach((function(e){if(e){var r=e.split("="),n=r.shift().replace(/\+/g," "),a=r.join("=").replace(/\+/g," ")
t.append(decodeURIComponent(n),decodeURIComponent(a))}})),t}function En(e,t){t||(t={}),this.type="default",this.status=void 0===t.status?200:t.status,this.ok=this.status>=200&&this.status<300,this.statusText="statusText"in t?t.statusText:"OK",this.headers=new fn(t.headers),this.url=t.url||"",this._initBody(e)}vn.prototype.clone=function(){return new vn(this,{body:this._bodyInit})},bn.call(vn.prototype),bn.call(En.prototype),En.prototype.clone=function(){return new En(this._bodyInit,{status:this.status,statusText:this.statusText,headers:new fn(this.headers),url:this.url})},En.error=function(){var e=new En(null,{status:0,statusText:""})
return e.type="error",e}
var _n=[301,302,303,307,308]
En.redirect=function(e,t){if(-1===_n.indexOf(t))throw new RangeError("Invalid status code")
return new En(null,{status:t,headers:{location:e}})}
var xn=self.DOMException
try{new xn}catch(lo){(xn=function(e,t){this.message=e,this.name=t
var r=Error(e)
this.stack=r.stack}).prototype=Object.create(Error.prototype),xn.prototype.constructor=xn}function Sn(e,t){return new Promise((function(r,n){var a=new vn(e,t)
if(a.signal&&a.signal.aborted)return n(new xn("Aborted","AbortError"))
var o=new XMLHttpRequest
function s(){o.abort()}o.onload=function(){var e,t,n={status:o.status,statusText:o.statusText,headers:(e=o.getAllResponseHeaders()||"",t=new fn,e.replace(/\r?\n[\t ]+/g," ").split(/\r?\n/).forEach((function(e){var r=e.split(":"),n=r.shift().trim()
if(n){var a=r.join(":").trim()
t.append(n,a)}})),t)}
n.url="responseURL"in o?o.responseURL:n.headers.get("X-Request-URL")
var a="response"in o?o.response:o.responseText
r(new En(a,n))},o.onerror=function(){n(new TypeError("Network request failed"))},o.ontimeout=function(){n(new TypeError("Network request failed"))},o.onabort=function(){n(new xn("Aborted","AbortError"))},o.open(a.method,a.url,!0),"include"===a.credentials?o.withCredentials=!0:"omit"===a.credentials&&(o.withCredentials=!1),"responseType"in o&&nn&&(o.responseType="blob"),a.headers.forEach((function(e,t){o.setRequestHeader(t,e)})),a.signal&&(a.signal.addEventListener("abort",s),o.onreadystatechange=function(){4===o.readyState&&a.signal.removeEventListener("abort",s)}),o.send(void 0===a._bodyInit?null:a._bodyInit)}))}Sn.polyfill=!0,self.fetch||(self.fetch=Sn,self.Headers=fn,self.Request=vn,self.Response=En)
var Tn=window.fetch
const Nn=(e,t)=>`${e}=${t}`,kn=(e,t,r)=>`${e}${t}${r?"?"+Object.keys(r).reduce(((e,t)=>{const n=r[t]
return Array.isArray(n)?[...n.map((e=>Nn(t,e))),...e]:void 0===n?e:[Nn(t,n),...e]}),[]).join("&"):""}`
var On=(e,t,r)=>{let n=null,a=null
return window.AbortController&&(a=new AbortController,n=a.signal),[(a,o={})=>{let s={signal:n,headers:{"content-type":"application/json; charset=UTF-8"},...o}
return t&&(s.headers.cst=t),e&&(s.headers["x-security-token"]=e),r&&(s.headers["ig-account-id"]=r),Tn(a,s)},()=>{a&&a.abort()}]}
let Rn;(function(e){e[e.ASC=0]="ASC",e[e.DESC=1]="DESC"})(Rn||(Rn={}))
const In=(e,t,r)=>e.sort(((e,n)=>e[t].toLowerCase()===n[t].toLowerCase()?0:r===Rn.ASC?e[t].toLowerCase()<n[t].toLowerCase()?-1:1:e[t].toLowerCase()>n[t].toLowerCase()?-1:1)),Cn="/findergateway/v2/instruments"
var An=(e,t)=>{const{apiHost:r,cst:a,currentAccountId:o,xst:s}=At(),i=Gr(e),[c,l]=Object(n.useReducer)(Dn,{apiHost:r,category:e,data:[],error:!1,filters:[],filtersList:[],isCategoryChanging:!1,isJapanese:t,isSearchPhraseChanging:!1,isLoading:!0,isNotEmpty:!1,pageNumber:0,pageSize:i,searchPhrase:"",sorting:Fn.popularity,totalPages:1,totalResults:i,url:jn(r,e,Fn.popularity,0,[],i,"",t)}),u=Object(n.useRef)([])
return Object(n.useEffect)((()=>{const[e,r]=On(s,a,o),n=t?1:2
if(!("SEARCH"===c.category&&c.searchPhrase.length<n))return l({type:"LOADING_STARTED"}),(async()=>{try{u.current=[...u.current,r]
const t=await e(c.url,{method:"get"})
u.current=u.current.filter((e=>e!==r))
const n=await t.json();((e,t)=>{e.results.instruments.map((e=>(e.isKnockout=!!e.knockoutType,e)))})(n,c.category)
const a=n.results.instruments.filter((e=>e.availableForTrade||!e.isKnockout)),o="CRYPTOCURRENCY"!==c.category&&n.groups&&n.groups.length>0?((e,t,r)=>{let n
const a={},o=[]
switch(e.forEach((e=>{a[e.epic]=e})),r){case"+underlyingName":n=In([...t],"displayName",Rn.ASC)
break
case"-underlyingName":n=In([...t],"displayName",Rn.DESC)
break
default:n=[...t]}return n.forEach((e=>{o.push({groupKey:e.group,groupDisplayName:e.displayName})
let t,n=[]
switch(e.values.forEach((e=>{n.push({...a[e]})})),r){case"+underlyingName":t=In([...n],"underlyingName",Rn.ASC)
break
case"-underlyingName":t=In([...n],"underlyingName",Rn.DESC)
break
default:t=[...n]}o.push(...t)})),o})(a,n.groups,c.sorting):a
l({type:"SET_FILTERS_LIST",list:n.filters}),l({type:"LOADING_COMPLETE",instruments:o,totalPages:n.meta.totalPages,totalResults:n.meta.totalResults})}catch(t){"AbortError"!==t.name&&l({type:"SET_GENERIC_ERROR",error:!0})}})(),()=>r()
l({type:"SET_LOADING_STATE",state:!1})}),[r,a,o,s,c.category,c.sorting,c.url,c.pageNumber,c.searchPhrase,t]),Object(n.useEffect)((()=>()=>{u.current.map((e=>e()))}),[c.category]),{dispatch:l,...c}}
const Pn={OTHER:"OTHER",BONDS_RATES:"BONDS",COMMODITIES:"COMMODITIES",FX:"FOREX",INDICES:"INDICES",EQUITIES:"SHARES",ETF:"SHARES",CRYPTOCURRENCY:"CRYPTO"},Ln={KNOCKOUTS_SHARES:"SHARES",KNOCKOUTS_INDICES:"INDICES",KNOCKOUTS_CURRENCIES:"FOREX",KNOCKOUTS_COMMODITIES:"COMMODITIES"},Mn=e=>encodeURIComponent(e.trimStart()),jn=(e,t,r,n,a,o,s,i)=>{const c={defaultForUnderlyingOnly:!0,fields:["epic","id","underlyingId","underlyingName","name","knockoutType","baseCurrency","bloombergCode","availableForTrade","instrumentType","category"].join(","),includes:"marketSnapshotData,instrumentData",sort:r,pageNumber:n,pageSize:o}
"SEARCH"!==t&&(c.category=t)
const l=Mn(s)
return"SEARCH"===t&&l.length>0&&(c.searchTerm=l),"SEARCH"===t&&(c.separateKnockouts=!0),i&&"SEARCH"===t&&(c.allAccounts=!0),i&&"SEARCH"!==t&&(c.allAccounts="EQUITIES"!==t),a.forEach((e=>{c[e.category]?c[e.category]+=`,${encodeURIComponent(e.key)}`:c[e.category]=encodeURIComponent(e.key)})),kn(e,Cn,c)}
let Fn;(function(e){e.popularity="-underlyingPopularity,underlyingName",e.asc="+underlyingName",e.desc="-underlyingName"})(Fn||(Fn={}))
var Dn=(e,t)=>{switch(t.type){case"LOADING_STARTED":return{...e,isLoading:!0}
case"LOADING_COMPLETE":{const r=[...[...e.data].filter((e=>!e.isLoading)),...t.instruments]
return{...e,data:r,error:!1,isCategoryChanging:!1,isSearchPhraseChanging:!1,isLoading:!1,isNotEmpty:r.length>0,totalPages:t.totalPages,totalResults:t.totalResults}}case"SET_SORTING":return{...e,data:[],pageNumber:0,sorting:t.sorting,url:jn(e.apiHost,e.category,t.sorting,e.pageNumber,e.filters,e.pageSize,e.searchPhrase,e.isJapanese)}
case"SET_CATEGORY":const r=Gr(t.category)
return{...e,data:[],isCategoryChanging:!0,filters:[],pageNumber:0,pageSize:r,sorting:Fn.popularity,url:jn(e.apiHost,t.category,Fn.popularity,0,[],r,e.searchPhrase,e.isJapanese),category:t.category}
case"SET_FILTERS":return{...e,filters:t.filters,url:jn(e.apiHost,e.category,e.sorting,0,t.filters,e.pageSize,e.searchPhrase,e.isJapanese),data:[],pageNumber:0,category:e.category}
case"SET_FILTERS_LIST":return{...e,filtersList:t.list}
case"LOAD_NEXT_PAGE":if(e.pageNumber===e.totalPages-1)return{...e}
let n=[...e.data]
for(let t=0;t<e.pageSize;t++)n.push({availableForTrade:!0,categories:[""],baseCurrency:"",bloombergCode:"",epic:"",id:"",instrumentType:"",isLoading:!0,knockoutType:"",marketSnapshotData:{bidFormatted:"",delayTime:0,marketStatus:"2",netChange:"",offerFormatted:"",percentageChange:"",koUndBidFormatted:"",koUndAskFormatted:""},name:"",underlyingName:"",underlyingId:""})
return{...e,data:n,pageNumber:e.pageNumber+1,url:jn(e.apiHost,e.category,e.sorting,e.pageNumber+1,e.filters,e.pageSize,e.searchPhrase,e.isJapanese)}
case"SET_SEARCH_PHRASE":return e.searchPhrase===t.value.trimStart()?{...e}:{...e,url:jn(e.apiHost,e.category,e.sorting,0,e.filters,e.pageSize,t.value,e.isJapanese),data:[],isSearchPhraseChanging:!0,pageNumber:0,searchPhrase:t.value.trimStart(),isLoading:!1}
case"SET_LOADING_STATE":return{...e,isLoading:t.state}
case"SET_GENERIC_ERROR":return{...e,error:t.error,isLoading:!1}
default:return e}}
var Un=({priceTicksEnabled:e,sorting:t,updateSorting:r,enableSorting:o,showSwapRates:s})=>{const i=dr(),[c,l]=Object(n.useState)({short:!1,long:!1}),u=({type:e,isVisible:t})=>{l((r=>({...r,[e]:t})))},p=t&&Object.values(Zr).includes(t)?Zr:Fn
return a.a.createElement("div",{className:"mfe-search-browse-header"},a.a.createElement("div",{className:"mfe-search-browse-header_status"}),a.a.createElement("div",{className:"mfe-search-browse-header_market"+(o?" mfe-search-browse-header_market--sorting":""),title:i.formatMessage({id:"list-header.market"})},o?a.a.createElement(en,{placeholder:i.formatMessage({id:"list-header.market"}),items:[{displayString:i.formatMessage({id:"sorting.popularity"}),key:p.popularity},{displayString:i.formatMessage({id:"sorting.asc"}),key:p.asc},{displayString:i.formatMessage({id:"sorting.desc"}),key:p.desc}],onSelect:e=>r(e),classForAnchor:"ig-grid_header-item",selectedItemKey:t}):a.a.createElement(gr,{id:"list-header.market"})),a.a.createElement("div",{className:"mfe-search-browse-header_sell"+(e?"-with-price-ticks":""),title:i.formatMessage({id:"list-header.sell"})},a.a.createElement(gr,{id:"list-header.sell"})),a.a.createElement("div",{className:"mfe-search-browse-header_buy"+(e?"-with-price-ticks":""),title:i.formatMessage({id:"list-header.buy"})},a.a.createElement(gr,{id:"list-header.buy"})),a.a.createElement("div",{className:"mfe-search-browse-header_change",title:i.formatMessage({id:"list-header.change"})},a.a.createElement(gr,{id:"list-header.change"})),a.a.createElement("div",{className:"mfe-search-browse-header_percent-change",title:i.formatMessage({id:"list-header.percent-change"})},a.a.createElement(gr,{id:"list-header.percent-change"})),s?a.a.createElement(a.a.Fragment,null,a.a.createElement("div",{className:"mfe-search-browse-header_swap-rate-short","data-testid":"header-swap-rate-short",onMouseOver:()=>u({type:"short",isVisible:!0}),onMouseOut:()=>u({type:"short",isVisible:!1})},c.short&&a.a.createElement("div",{className:"swap-band-info-tooltip","data-testid":"swap-band-tooltip-short"},a.a.createElement(gr,{id:"swap-rate.details"})),a.a.createElement(gr,{id:"swap-rate.short"})),a.a.createElement("div",{className:"mfe-search-browse-header_swap-rate-long","data-testid":"header-swap-rate-long",onMouseOver:()=>u({type:"long",isVisible:!0}),onMouseOut:()=>u({type:"long",isVisible:!1})},c.long&&a.a.createElement("div",{className:"swap-band-info-tooltip","data-testid":"swap-band-tooltip-long"},a.a.createElement(gr,{id:"swap-rate.details"})),a.a.createElement(gr,{id:"swap-rate.long"}))):null,a.a.createElement("div",{className:"mfe-search-browse-header_empty"}))}
const zn=(e,t)=>{if(!e||!e.length)return!1
return e.reduce(((e,t,r)=>{if(0===r)return 24
return e+(t.groupKey?40:24)}),0)>t},Gn=e=>e&&e.current?e.current.getBoundingClientRect().top:0,$n=Object(n.createContext)({actions:{}}),Bn=({children:e,actions:t})=>a.a.createElement($n.Provider,{value:{actions:t}},e),Hn=()=>Object(n.useContext)($n),Vn={country:"countries",indexConstituency:"indices",sector:"sectors"}
var Yn=({filterKey:e,label:t,shortList:r,fullList:o,setFilters:s,category:i})=>{const c=dr(),{actions:l}=Hn(),u=Object(n.useRef)(null),[p,f]=Object(n.useState)(!1),[d,m]=Object(n.useState)(!1),h=i.toLowerCase(),g=Vn[e]||e
Object(n.useEffect)((()=>{l.onFiltersListOpen&&p&&l.onFiltersListOpen(h,g)}),[l,p,h,g]),Object(n.useEffect)((()=>{l.onFiltersListExpand&&d&&l.onFiltersListExpand(h,g)}),[l,d,h,g])
yr()(u,(()=>{p&&f(!1)}),!0)
const b=a.a.createElement("ul",null,(d?o:r).map((t=>a.a.createElement("li",{key:t.key,"data-automation":t.key},a.a.createElement("label",{"data-testid":t.displayName},a.a.createElement("input",{type:"checkbox",defaultChecked:t.isSelected,onChange:r=>{if(s(e,t.displayName,t.key,r.target.checked),l.onFiltersSet){const n=`${r.target.checked?"add":"remove"} - ${Vn[e]||e}`
l.onFiltersSet(h,n,t.key)}}}),t.displayName)))))
return a.a.createElement("div",{ref:u},a.a.createElement("button",{type:"button",className:"mfe-search-browse_filters-button",onClick:()=>f(!p),"data-automation":t},t),p&&a.a.createElement("div",{className:"mfe-search-browse_filters-dropdown-section"},a.a.createElement("div",{className:"mfe-search-browse_filters-dropdown-section_list"},b),a.a.createElement("div",{className:"mfe-search-browse_filters-dropdown-section_"+(d?"view-less":"view-more")},a.a.createElement("button",{type:"button",onClick:()=>m(!d)},d?c.formatMessage({id:"filters.view-less"}):c.formatMessage({id:"filters.view-more"})))))}
const Xn={country:"countries",indexConstituency:"indices",sector:"sectors"}
var Kn=({filterKey:e,label:t,fullList:r,setFilters:o,category:s})=>{const{actions:i}=Hn(),c=Object(n.useRef)(null),[l,u]=Object(n.useState)(!1),p=s.toLowerCase(),f=Xn[e]||e
Object(n.useEffect)((()=>{i.onFiltersListOpen&&l&&i.onFiltersListOpen(p,f)}),[i,l,p,f])
yr()(c,(()=>{l&&u(!1)}),!0)
const d=a.a.createElement("ul",null,r.map((t=>a.a.createElement("li",{key:t.key,"data-automation":t.key},a.a.createElement("label",{"data-testid":t.displayName},a.a.createElement("input",{type:"checkbox",defaultChecked:t.isSelected,onChange:r=>{if(o(e,t.displayName,t.key,r.target.checked),i.onFiltersSet){const n=`${r.target.checked?"add":"remove"} - ${Xn[e]||e}`
i.onFiltersSet(p,n,t.key)}}}),t.displayName)))))
return a.a.createElement("div",{ref:c},a.a.createElement("button",{type:"button",className:"mfe-search-browse_filters-button",onClick:()=>u(!l),"data-automation":t},t),l&&a.a.createElement("div",{className:"mfe-search-browse_filters-dropdown-section"},a.a.createElement("div",{className:"mfe-search-browse_filters-dropdown-section_list"},d)))}
var Wn=({filters:e,filtersList:t,removeActiveFilter:r,setFilters:n,category:o,isIbkr:s})=>a.a.createElement(a.a.Fragment,null,a.a.createElement("div",{className:"mfe-search-browse_filters"},a.a.createElement("div",{className:"mfe-search-browse_filters-label"},a.a.createElement(gr,{id:"filters.filter-by"})),t.map((e=>s?a.a.createElement(Kn,{key:e.key,filterKey:e.key,label:e.displayName,fullList:In(e.fullList,"displayName",Rn.ASC),setFilters:n,category:o}):a.a.createElement(Yn,{key:e.key,filterKey:e.key,label:e.displayName,shortList:In(e.shortList,"displayName",Rn.ASC),fullList:In(e.fullList,"displayName",Rn.ASC),setFilters:n,category:o})))),a.a.createElement("ul",{className:"mfe-search-browse_filter-badges"},e.map((e=>a.a.createElement("li",{key:e.key,"data-testid":`filter-badge-${e.displayName}`},e.displayName,a.a.createElement("button",{type:"button","data-testid":`remove-filter-badge-${e.displayName}`,onClick:()=>{return t=e.key,r(t)
var t}})))))),qn=r(40),Zn=r.n(qn)
const Jn=e=>Qn(e)?e.toFixed(2):e.toString(),Qn=e=>{const[t,r]=e.toString().split(".")
return!t||!r||(r.length<2||r.length<t.length||r.length>=t.length&&t.length>=3)},ea=Object.freeze({"-2":"CLOSED","-1":"CLOSED",0:"CLOSED",1:"OFFLINE",2:"TRADEABLE",3:"EDIT",4:"CLOSE_ONLY",7:"AUCTION",8:"AUCTION_NO_EDIT",9:"SUSPENDED"}),ta=e=>ea[e],ra=(e,t)=>e&&"edit"===t?"market-status-edit-ko":`market-status-${t}`,na=["Bitcoin"],aa=["atf","def","esf","frf","itf","nlf","nof","sef","enf","ief","pof","iei","sgx","aum"],oa=["atm","dem","esm","frm","itm","nlm","nom","sem","sgx","chm","dbm","inm","eng","iem","fra","por","igi","igm"],sa=["aum"],ia=["M210121","M210429","M211361","M211362"],ca=["iggb"],la=["Ether"],ua=({underlyingId:e,underlyingName:t,accountLabelType:r,webSiteId:n,clientLocale:a,isWhiteLabel:o})=>{if(o)return!1
if(e&&ia.includes(e))return!0
if(t&&"sgx"===n&&la.some((e=>t.includes(e))))return!0
if(t&&na.some((e=>t.includes(e)))){if(n&&sa.includes(n)&&"PROFESSIONAL"===r&&"en-GB"===a)return!0
if(n&&oa.includes(n)&&"PROFESSIONAL"===r)return!0
if(n&&aa.includes(n))return!0}return!1}
var pa=({data:e,index:t,style:r})=>{var o,s,i,c,l,u,p,f,d,m
const h=dr(),g=e.itemStatusMap[t],{subscribe:b,unsubscribe:y}=Ft(),{currentAccountId:v,accounts:w,swapBand:E}=At(),_=Object(n.useRef)(null),[x,S]=Object(n.useState)(parseFloat(null===(o=g.marketSnapshotData)||void 0===o?void 0:o.percentageChange)),[T,N]=Object(n.useState)(parseFloat(null===(s=g.marketSnapshotData)||void 0===s?void 0:s.netChange)),[k,O]=Object(n.useState)(ta(null===(i=g.marketSnapshotData)||void 0===i?void 0:i.marketStatus)),[R,I]=Object(n.useState)(parseFloat(null===(c=g.marketSnapshotData)||void 0===c?void 0:c.bidFormatted)),[C,A]=Object(n.useState)(parseFloat(null===(l=g.marketSnapshotData)||void 0===l?void 0:l.offerFormatted)),[P,L]=Object(n.useState)(parseFloat(null===(u=g.marketSnapshotData)||void 0===u?void 0:u.koUndAskFormatted)),[M,j]=Object(n.useState)(parseFloat(null===(p=g.marketSnapshotData)||void 0===p?void 0:p.koUndBidFormatted)),[F,D]=Object(n.useState)(null),[U,z]=Object(n.useState)(null),[G,$]=Object(n.useState)(!1)
let B
if(e.isJapanese&&!1===g.availableForTrade){var H
const e=((e,t)=>{let r="UNKNOWN"
if(void 0!==t&&t.includes("KNOCKOUTS")){const e=Ln[t]
if(e)return r=e,r}else void 0!==e&&e.forEach((e=>{const t=Pn[e]
t&&(r=t)}))
return r})(g.categories,g.instrumentType||(null===(H=g.instrumentData)||void 0===H?void 0:H.instrumentType))
B=(e=>{let t
return w.find((r=>r.assetClass===e?t=r.accountId:null)),t})(e)}Object(n.useEffect)((()=>{const e=b("MERGE",[`MARKET_V4:${B||v}:${g.epic}`],["bid","offer","change","change_pct","market_status","ko_und_ask","ko_und_bid",`swap_${E}_short`,`swap_${E}_long`],(e=>{e.bid&&I(parseFloat(e.bid)),e.offer&&A(parseFloat(e.offer)),e.change_pct&&S(parseFloat(e.change_pct)),e.change&&N(parseFloat(e.change)),e.market_status&&O(e.market_status),e.ko_und_ask&&L(parseFloat(e.ko_und_ask)),e.ko_und_bid&&j(parseFloat(e.ko_und_bid)),e[`swap_${E}_short`]&&D(parseFloat(e[`swap_${E}_short`])),e[`swap_${E}_long`]&&z(parseFloat(e[`swap_${E}_long`]))}))
return()=>{y(e)}}),[v,B,g.availableForTrade,g.epic,b,E,y])
const V=e=>e?e.toString():"-",Y=e=>void 0===e||isNaN(e)?"-":Jn(e),X=e=>void 0===e||isNaN(e)?a.a.createElement("span",{className:"price-tick"},"-"):a.a.createElement(Tr,{price:+Jn(e)}),K=k?`${W=k,Zn()(W)}`:null
var W
const q=ra(g.isKnockout,K),Z=e=>e>0?"-plus":e<0?"-minus":"-zero",J=wr()({"mfe-search-browse-row":!0,"mfe-search-browse-row--selected":e.selectedMarketId&&g.id===e.selectedMarketId}),Q=_.current?Gn(_):0,ee=e.height-Q>0,te=ua({underlyingId:g.underlyingId})
return a.a.createElement("li",{className:J,style:r,onClick:()=>{e.selectMarket&&e.selectMarket(g),e.onSelectSimpleSearchResult&&e.onSelectSimpleSearchResult(g)},ref:_,onContextMenu:t=>{e.onContextMenuClick(t.nativeEvent,g)}},a.a.createElement("div",{className:"mfe-search-browse-row_status","data-testid":"market-status",onMouseOver:()=>$(!0),onMouseOut:()=>$(!1)},k&&g.availableForTrade&&a.a.createElement("div",{className:`${K}`},G&&a.a.createElement("div",{className:ee?"market-status-tooltip-bottom":"market-status-tooltip-top","data-testid":"market-status-tooltip"},a.a.createElement(gr,{id:`${q}`}))),k&&!g.availableForTrade&&e.isJapanese&&a.a.createElement("div",{className:`${K}`},G&&a.a.createElement("div",{className:ee?"market-status-tooltip-bottom":"market-status-tooltip-top","data-testid":"market-status-tooltip"},a.a.createElement(gr,{id:`${q}`}))),k&&!g.availableForTrade&&!e.isJapanese&&a.a.createElement("div",{className:"unavailable"},G&&a.a.createElement("div",{className:ee?"market-status-tooltip-bottom":"market-status-tooltip-top","data-testid":"market-status-tooltip"},a.a.createElement(gr,{id:"market-status-unavailable"})))),a.a.createElement("div",{className:"mfe-search-browse-row_market",title:V(g.underlyingName),"data-testid":"underlying-market-name"},a.a.createElement("div",{className:"mfe-search-browse-row_market-name"},V(g.underlyingName),te&&a.a.createElement("span",{className:"mfe-search-browse-new-badge-rebrand"},a.a.createElement(gr,{id:"new-badge"}))),(null===(f=g.marketSnapshotData)||void 0===f?void 0:f.delayTime)>0&&a.a.createElement("div",{title:h.formatMessage({id:"is-delayed-price"},{delayTime:null===(d=g.marketSnapshotData)||void 0===d?void 0:d.delayTime}),className:"mfe-search-browse-row_market-cell-delay-time"},null===(m=g.marketSnapshotData)||void 0===m?void 0:m.delayTime)),a.a.createElement("div",{className:"mfe-search-browse-row_sell","data-testid":"sell"},g.isKnockout&&X(M),!g.isKnockout&&X(R)),a.a.createElement("div",{className:"mfe-search-browse-row_buy","data-testid":"buy"},g.isKnockout&&X(P),!g.isKnockout&&X(C)),a.a.createElement("div",{className:`mfe-search-browse-row_change${Z(T)}`,"data-testid":"change-price"},Y(T)),a.a.createElement("div",{className:`mfe-search-browse-row_percent-change${Z(x)}`,"data-testid":"change-percentage"},Y(x)),e.showSwapRates?a.a.createElement(a.a.Fragment,null,a.a.createElement("div",{className:"mfe-search-browse-row_swap-rate-short","data-testid":"change-swap-rate-short"},F),a.a.createElement("div",{className:"mfe-search-browse-row_swap-rate-long","data-testid":"change-swap-rate-long"},U)):null,a.a.createElement("div",{className:"mfe-search-browse-row_empty"}))}
var fa=({style:e,displayName:t,groupKey:r,index:n})=>a.a.createElement("li",{style:e,className:"mfe-search-browse_list-group-header"+(0===n?" mfe-search-browse_list-group-header--top":""),id:r},a.a.createElement("div",null,t))
var da=({data:e,index:t,style:r})=>{const n=e.itemStatusMap[t]
return n.groupKey?a.a.createElement(fa,{style:{...r},displayName:n.groupDisplayName,groupKey:n.groupKey,index:t}):a.a.createElement(pa,{index:t,style:r,data:e})}
const ma=(e,t,r)=>{const a=Object(n.useCallback)(e,[r])
Object(n.useEffect)((()=>{const e=setTimeout((()=>{a()}),t)
return()=>clearTimeout(e)}),[a,t])}
var ha=()=>{const e=dr()
return a.a.createElement("div",{className:"mfe-search-browse-banners"},a.a.createElement("div",{className:"mfe-search-browse-banner_cryptocurrency-dubai"},a.a.createElement("div",{className:"mfe-search-browse-banner_cryptocurrency-dubai-text",dangerouslySetInnerHTML:{__html:e.formatMessage({id:"banners.cryptocurrency-dubai"})}}),a.a.createElement("div",{className:"mfe-search-browse-banner_cryptocurrency-dubai-icon"})))}
var ga=({isBritish:e,isRetailAccount:t})=>{const r=dr(),n=e&&t,o=n?"banners.info-box-cryptos-pro-only":"banners.info-box-cryptos"
return a.a.createElement("div",{className:"mfe-search-browse-banners"},a.a.createElement("div",{className:"mfe-search-browse-banner_cryptocurrency"},a.a.createElement("span",{className:"mfe-search-browse-banner_cryptocurrency-label"},a.a.createElement(gr,{id:`${o}.title`})),!n&&a.a.createElement(a.a.Fragment,null,a.a.createElement("p",{"data-testid":"cryptos-banner-description-1"},a.a.createElement(gr,{id:`${o}.description-1`})),a.a.createElement("p",{"data-testid":"cryptos-banner-description-2"},a.a.createElement(gr,{id:`${o}.description-2`}))),a.a.createElement("div",{className:"mfe-search-browse-banner_cryptocurrency-link"},a.a.createElement("a",{href:r.formatMessage({id:`${o}.help-learn-more-link`}),target:"_blank",rel:"noopener noreferrer"},a.a.createElement(gr,{id:`${o}.help-learn-more`}),a.a.createElement("span",{className:"mfe-search-browse-banner_cryptocurrency-icon"})))))}
const ba={igi:"uk",igm:"uk"},ya={"https://mirage-deal.ig.com":"https://mirage.ig.com/{country}/myig/add-accounts","https://net-deal.ig.com":"https://net.ig.com/{country}/myig/add-accounts","https://web-deal.ig.com":"https://web.ig.com/{country}/myig/add-accounts","":"/{country}/myig/add-accounts","":"/{country}/myig/add-accounts"}
const va=e=>null===e||0===e.length?[]:e.map((e=>e.restrictionType))
var wa=({webSiteId:e,environment:t})=>a.a.createElement("div",{className:"mfe-search-browse-banners"},a.a.createElement("div",{className:"mfe-search-browse-banner_crypto-account"},a.a.createElement("div",{className:"mfe-search-browse-banner_crypto-account_main"},a.a.createElement("div",{className:"mfe-search-browse-banner_crypto-account_content"},a.a.createElement("div",{className:"heading-row"},a.a.createElement("span",{className:"heading"},a.a.createElement(gr,{id:"banners.crypto-cross-sell.heading"}))),a.a.createElement("div",{className:"action-row"},a.a.createElement("span",{className:"message"},a.a.createElement(gr,{id:"banners.crypto-cross-sell.message"})),a.a.createElement("button",{className:"btn-primary",onClick:()=>{const r=function(e,t){const r=ba[e]||""
return`${(ya[t]||"").replace("{country}",r)}?productCode=IGCRY`}(e,t)
window.open(r,"_self","noreferrer")}},a.a.createElement(gr,{id:"banners.crypto-cross-sell.apply-now"}))))),a.a.createElement("div",{className:"mfe-search-browse-banner_crypto-account_risk-warning"},a.a.createElement(gr,{id:"banners.crypto-cross-sell.warning.message"})," ",a.a.createElement("a",{href:"/uk/crypto-risks",target:"_blank",rel:"noopener noreferrer",className:"mfe-search-browse-banner_crypto-account_learn-more-link"},a.a.createElement(gr,{id:"banners.crypto-cross-sell.warning.link-label"})))))
var Ea=({jitFlyoutBannerUrl:e})=>a.a.createElement("div",{className:"mfe-search-browse-banners"},a.a.createElement("div",{className:"mfe-search-browse-banner_japanese-shares"},a.a.createElement("p",null,a.a.createElement(gr,{id:"banners.info-box-japan-shares.box-body"})),a.a.createElement("p",null,a.a.createElement(gr,{id:"banners.info-box-japan-shares.box-body-part2"})),a.a.createElement("p",null,a.a.createElement("a",{className:"mfe-search-browse-banner_japanese-shares-link",href:e,target:"_blank",rel:"noopener noreferrer"},a.a.createElement(gr,{id:"banners.info-box-japan-shares.link-text"}),a.a.createElement("span",{className:"mfe-search-browse-banner_japanese-shares-icon"})))))
var _a=({jitFlyoutBannerUrl:e})=>a.a.createElement("div",{className:"mfe-search-browse-banners"},a.a.createElement("div",{className:"mfe-search-browse-banner_japanese-shares"},a.a.createElement("p",null,a.a.createElement(gr,{id:"banners.info-box-japan-shares-renewal.box-body"})),a.a.createElement("p",null,a.a.createElement(gr,{id:"banners.info-box-japan-shares-renewal.box-body-part2"})),a.a.createElement("p",null,a.a.createElement("a",{className:"mfe-search-browse-banner_japanese-shares-link",href:e,target:"_blank",rel:"noopener noreferrer"},a.a.createElement(gr,{id:"banners.info-box-japan-shares-renewal.link-text"}),a.a.createElement("span",{className:"mfe-search-browse-banner_japanese-shares-icon"})))))
var xa=({jitFlyoutBannerUrl:e})=>a.a.createElement("div",{className:"mfe-search-browse-banners"},a.a.createElement("div",{className:"mfe-search-browse-banner_japanese-shares"},a.a.createElement("p",null,a.a.createElement(gr,{id:"banners.info-box-japan-crypto.box-body"})),a.a.createElement("p",null,a.a.createElement(gr,{id:"banners.info-box-japan-crypto.box-body-part2"})),a.a.createElement("p",null,a.a.createElement("a",{className:"mfe-search-browse-banner_japanese-shares-link",href:e,target:"_blank",rel:"noopener noreferrer"},a.a.createElement(gr,{id:"banners.info-box-japan-crypto.link-text"}),a.a.createElement("span",{className:"mfe-search-browse-banner_japanese-shares-icon"})))))
var Sa=({jitFlyoutBannerUrl:e})=>a.a.createElement("div",{className:"mfe-search-browse-banners"},a.a.createElement("div",{className:"mfe-search-browse-banner_japanese-shares"},a.a.createElement("p",null,a.a.createElement(gr,{id:"banners.info-box-japan-crypto-renewal.box-body"})),a.a.createElement("p",null,a.a.createElement(gr,{id:"banners.info-box-japan-crypto-renewal.box-body-part2"})),a.a.createElement("p",null,a.a.createElement("a",{className:"mfe-search-browse-banner_japanese-shares-link",href:e,target:"_blank",rel:"noopener noreferrer"},a.a.createElement(gr,{id:"banners.info-box-japan-crypto-renewal.link-text"}),a.a.createElement("span",{className:"mfe-search-browse-banner_japanese-shares-icon"})))))
var Ta=({bannersPreferences:e,category:t})=>{const{accountLabelType:r,currentAccount:n,igCompany:o,webSiteId:s,hasLicensedCryptoAccount:i,apiHost:c,hasActiveLiveAccounts:l}=At()
if(!e.showBanners)return a.a.createElement(a.a.Fragment,null)
const u="CFD"===n.siteType,p="iggb"===o,f="dbm"===s,d="igjp"===o,m="RETAIL"===r&&p,h=function(e,t,r){return!("EQUITIES"!==r||!t||e.isDemo)&&va(e.restrictions).includes("JSDA_FORM_NOT_SUBMITTED")}(e,d,t),g=function(e,t,r){return!("EQUITIES"!==r||!t||e.isDemo)&&va(e.restrictions).includes("JSDA_FORM_EXPIRED")}(e,d,t),b=function(e,t,r){return!("CRYPTOCURRENCY"!==r||!t||e.isDemo)&&va(e.restrictions).includes("JSDA_FORM_NOT_SUBMITTED")}(e,d,t),y=function(e,t,r){return!("CRYPTOCURRENCY"!==r||!t||e.isDemo)&&va(e.restrictions).includes("JSDA_FORM_EXPIRED")}(e,d,t),v=function(e,t,r){return e&&t&&"CRYPTOCURRENCY"===r}(u,f,t),w=function(e,t,r){return"CRYPTOCURRENCY"===r&&(e||t)}(e.showUnlongableCryptoInfoBox,m,t),E=function(e,t,r,n){return"CRYPTOCURRENCY"===e&&!t&&r&&ca.includes(n)}(t,i,l,o)
return a.a.createElement(a.a.Fragment,null,E&&a.a.createElement(wa,{webSiteId:s,environment:c}),E&&p&&m&&a.a.createElement("div",{className:"mfe-search-browse-banner_crypto-account_line"}),v&&a.a.createElement(ha,null),w&&a.a.createElement(ga,{isBritish:p,isRetailAccount:m}),h&&a.a.createElement(Ea,{jitFlyoutBannerUrl:e.jitFlyoutBannerUrl}),g&&a.a.createElement(_a,{jitFlyoutBannerUrl:e.jitFlyoutBannerUrl}),b&&a.a.createElement(xa,{jitFlyoutBannerUrl:e.cryptoJitFlyoutBannerUrl}),y&&a.a.createElement(Sa,{jitFlyoutBannerUrl:e.cryptoJitFlyoutBannerUrl}))}
const Na={FX:"formattedFX",INDICES:"formattedIndices",EQUITIES:"formattedShares",SHARES_SHAREDEALING:"formattedShares",COMMODITIES:"formattedCommodities",BONDS_RATES:"formattedBondsAndRates",ETF:"formattedETFs",ETF_SHAREDEALING:"formattedETFs",ETF_SHAREDEALING_COMPLEX:"formattedETFs",ETF_SHAREDEALING_SIMPLE:"formattedETFs",INVESTMENT_TRUSTS_SHAREDEALING:"formattedInvestmentTrusts"},ka={isa:"isa",jsa:"jsa",sip:"sipp"},Oa=(e,t,r,n,a)=>{const o=ka[e]
if(o&&!(null==r?void 0:r.some((e=>e.key===o)))){var s
n({type:"SET_FILTERS",filters:[]})
const e=null==t||null===(s=t.fullList)||void 0===s?void 0:s.find((e=>e.key===o))
e&&a([{category:t.key,displayName:e.displayName,key:o}])}}
var Ra=({category:e,isNonTradeable:t,priceTicksEnabled:r,selectMarket:o,onFiltersUpdated:s,selectedMarketId:i,onContextMenuClick:c,onSimpleSearchInteraction:l,onSelectSimpleSearchResult:u,bannersPreferences:p,igCompany:f,websiteId:d,selectedFilters:m})=>{const h=dr(),g="igjp"===f,[b,y]=Object(n.useState)(""),v=Object(n.useRef)(null),{data:w,dispatch:E,error:_,isCategoryChanging:x,isSearchPhraseChanging:S,isLoading:T,isNotEmpty:N,filters:k,filtersList:O,pageNumber:R,sorting:I,totalResults:C}=An(e,g)
Object(n.useEffect)((()=>{E({type:"SET_CATEGORY",category:e})}),[e,E])
const A=Object(n.useCallback)(((e,t,r,n)=>{s(n?k.concat({category:e,displayName:t,key:r}):k.filter((e=>e.key!==r)))}),[s,k])
Object(n.useEffect)((()=>{E({type:"SET_FILTERS",filters:m||[]})}),[E,m]),Object(n.useEffect)((()=>{const t=["ETF_SHAREDEALING","ETF_SHAREDEALING_SIMPLE","ETF_SHAREDEALING_COMPLEX"].includes(e),r=null==O?void 0:O.find((e=>"Tax Wrapper"===e.displayName))
r&&t&&Oa(d,r,m,E,s)}),[e,O])
const P=()=>{"SEARCH"===e&&(E({type:"SET_SEARCH_PHRASE",value:b}),l&&b.length>0&&l(b))}
if(ma((()=>P()),500,b),_)return a.a.createElement("section",{className:"mfe-search-browse","data-testid":"error-message"},a.a.createElement("div",{className:"mfe-search-browse-list_empty"},a.a.createElement(gr,{id:"generic-error"})))
const L=e=>!!w[e],M=()=>{E({type:"LOAD_NEXT_PAGE"})},j=g&&"FX"===e,F={isJapanese:g,itemStatusMap:w,showSwapRates:j,selectMarket:o,selectedMarketId:i,onContextMenuClick:c,onSelectSimpleSearchResult:u},D="SEARCH"===e,U=document.querySelector(".mfe-search-browse-list"),z=U?U.clientHeight:0,G=zn(w,z),$=!N&&!T&&!w.length,B=1e3===Gr(e),H=!B||B&&w.length>0,V=e=>0===e?24:w[e].groupKey?40:24,Y=w.filter((e=>void 0!==e.groupKey)),X=((e,t,r)=>e.length>0&&t&&"FX"===r)(w,g,e),K=b.trimStart(),W=D,q=D&&!g&&1===K.length&&!T,Z=g?1:2,J=!D||D&&K.length>Z-1,Q=!t&&$&&!D,ee=!t&&$&&D&&K.length>0,te=D&&T&&0===R
if(x&&!D)return a.a.createElement("div",{className:"mfe-search-browse_spinner"})
const re=D?`mfe-search-browse mfe-search-browse_search-section-shadow mfe-search-browse--${e.toLowerCase()}`:`mfe-search-browse mfe-search-browse--${e.toLowerCase()}`
return a.a.createElement(a.a.Fragment,null,W&&a.a.createElement("section",{className:"mfe-search-browse_search-section"},a.a.createElement("input",{type:"text",className:"mfe-search-browse_search-input",value:b,onChange:({target:e})=>{y(e.value)},placeholder:h.formatMessage({id:"search-for-a-market"}),"data-testid":"search-input",autoFocus:!0,maxLength:90})),te&&a.a.createElement("section",{className:re},a.a.createElement("div",{className:"mfe-search-browse_spinner"})),q&&a.a.createElement("section",{className:re},a.a.createElement("div",{className:"mfe-search-browse-list_empty"},a.a.createElement(gr,{id:"type-one-more-character"}))),!te&&J&&a.a.createElement("section",{className:`${re} ${G?"mfe-search-browse_with-scrollbar":""}`},a.a.createElement(Ta,{bannersPreferences:p,category:e}),!t&&O.length>0&&a.a.createElement(Wn,{filters:k,filtersList:O,removeActiveFilter:e=>{s(k.filter((t=>t.key!==e)))},setFilters:A,category:e,isIbkr:!1}),X&&a.a.createElement("div",{className:"mfe-search-browse_group-header-list-container"},a.a.createElement("ul",{className:"mfe-search-browse_group-header-list"},Y.map((e=>a.a.createElement("li",{className:"mfe-search-browse_group-header-list-item",key:e.groupKey,onClick:()=>((e,t,r)=>{const n=t.find((t=>t.groupKey===e)),a=t.indexOf(n)
var o
r&&(null===(o=r.current)||void 0===o||o.scrollToItem(a,"start"))})(e.groupKey,w,v)},e.groupDisplayName))))),N&&!S&&a.a.createElement(Un,{priceTicksEnabled:r,sorting:I,updateSorting:e=>{E({type:"SET_SORTING",sorting:e})},enableSorting:!D,showSwapRates:j}),a.a.createElement("div",{className:"mfe-search-browse-list-container"},Q&&a.a.createElement("div",{className:"mfe-search-browse-list_empty"},a.a.createElement(gr,{id:"filters.no-filter-results",values:{formattedAssetClass:h.formatMessage({id:`formatted-asset-classes.${Na[e]}`})}})),ee&&a.a.createElement("div",{className:"mfe-search-browse-list_empty"},a.a.createElement(gr,{id:"filters.no-search-results"})),H&&a.a.createElement(cr.a,null,(({height:e,width:t})=>a.a.createElement(fr,{isItemLoaded:L,itemCount:C,loadMoreItems:M},(({onItemsRendered:r,ref:n})=>a.a.createElement(sr,{className:"mfe-search-browse-list",height:e,itemCount:w.length,itemData:{...F,height:e},itemSize:V,onItemsRendered:r,ref:e=>{n(e),v.current=e},width:t},da))))))))}
const Ia={country:"Countries",industry:"Industries",exchange:"Exchanges",assetClassification:"Asset Classifications"}
const Ca=(e,t,r)=>{var n
const a=(e=>{switch(e){case"INVESTMENT TRUST":return"investmentTrust"
case"SHARE":return"share"
case"ETF":return"etf"
case"COMPLEX ETF":return"complexEtf"
default:return""}})(t),o=null===(n=e.filters)||void 0===n?void 0:n[a],s=[]
return o?(Object.keys(o).forEach((e=>{const t={displayName:Ia[e]||e,key:e,fullList:Aa(o[e],r)}
s.push(t)})),s):s},Aa=(e,t)=>{const r=[]
return e.forEach((e=>{r.push({displayName:e,key:e,isSelected:(null==t?void 0:t.some((t=>t.key===e)))||!1})})),r},Pa=e=>e
var La=(e,t,r)=>{const{apiHost:a,cst:o,currentAccountId:s,xst:i}=At(),[c,l]=Object(n.useReducer)(Jr,{category:e,data:[],error:!1,filters:[],filtersList:[],isCategoryChanging:!1,isFilterChanging:!1,isSearchPhraseChanging:!1,isLoading:!0,isNotEmpty:!1,sorting:Zr.popularity,pageNumber:0,pageSize:100,searchPhrase:"",totalPages:1,totalResults:100,isPaginationEnabled:!0}),u=Object(n.useRef)([])
return Object(n.useEffect)((()=>{const[e,n]=On(i,o,s)
if(!("SEARCH"===c.category&&c.searchPhrase.length<2))return l({type:Br}),(async()=>{try{u.current=[...u.current,n]
const o=((e,t,r,n,a,o,s)=>{const i="SEARCH"===t,c=Mn(a),l={pageNumber:r,pageSize:n}
i||(l.sortBy=s),i&&c.length>0?l.q=c:i||(l.category=t)
const u={}
o.forEach((e=>{u[e.category]?u[e.category]+=`,${encodeURIComponent(e.key)}`:u[e.category]=encodeURIComponent(e.key)}))
const p={...l,...u}
return kn(e,"/ukinv/instruments/search",p)})(a,c.category,c.pageNumber,c.pageSize,c.searchPhrase,c.filters,c.sorting),s=await e(o,{method:"get"})
if(u.current=u.current.filter((e=>e!==n)),!s.ok)throw new Error
const i=await s.json(),p=function(e,t,r,n){return r?Ca(e,t,n):Pa(e)}(i,c.category,t,r),{instruments:f,pageNumber:d,totalResults:m,totalPages:h}=function(e,t){return t?function(e){var t,r
const{instruments:n,meta:a}=e
return{instruments:(null==n?void 0:n.map((e=>{const{chartIdentifier:t,contractId:r,country:n,ibExchangeCode:a,displayName:o,...s}=e
return{...s,instrumentName:o,id:r,countryCode:n,epic:t,exchangeCode:a,instrumentType:"SHARES",availableForTrade:!0}})))||[],pageNumber:null==a?void 0:a.pageNumber,totalPages:null!==(t=null==a?void 0:a.totalPages)&&void 0!==t?t:1,totalResults:null!==(r=null==a?void 0:a.totalResults)&&void 0!==r?r:(null==n?void 0:n.length)||0}}(e):function(e){var t,r,n
return{instruments:e.instruments,pageNumber:e.pageNumber,totalPages:null!==(t=e.totalPages)&&void 0!==t?t:1,totalResults:null!==(r=e.totalResults)&&void 0!==r?r:(null===(n=e.instruments)||void 0===n?void 0:n.length)||e.length||0}}(e)}(i,t)
l({type:qr,list:p}),l({type:$r,instruments:f,isPaginationEnabled:void 0!==d,totalPages:h,totalResults:m})}catch(o){"AbortError"!==o.name&&l({type:Kr,error:!0})}})(),()=>n()
l({type:Yr,state:!1})}),[a,o,s,i,c.category,c.pageNumber,c.pageSize,c.searchPhrase,c.filters,t,r,c.sorting]),Object(n.useEffect)((()=>()=>{u.current.map((e=>e()))}),[c.category]),{dispatch:l,...c}}
const Ma=new Map
var ja=e=>{const{instrument:t,children:r}=e,{subscribe:o,unsubscribe:s}=Ft(),{currentAccountId:i}=At(),c=Object(n.useMemo)((()=>`IBKR_PRICING:${i}:${t.ric}`),[i,t.ric]),l=Object(n.useMemo)((()=>{return e=c,Ma.has(e)||(Ma.size>=100&&Ma.delete(Ma.keys().next().value),Ma.set(e,{changePct:void 0,change:void 0,marketStatus:"",bid:void 0,offer:void 0,delayMinutes:void 0})),Ma.get(e)
var e}),[c]),[u,p]=Object(n.useState)({...l})
return Object(n.useEffect)((()=>{p({...l})
const e=o("MERGE",[c],["bid","offer","changePct","change","marketStatus","delayMinutes"],(e=>{const t=Ma.get(c)
t&&(e.bid&&(t.bid=parseFloat(e.bid)),e.offer&&(t.offer=parseFloat(e.offer)),e.changePct&&(t.changePct=parseFloat(e.changePct)),e.change&&(t.change=parseFloat(e.change)),e.marketStatus&&(t.marketStatus=e.marketStatus),e.delayMinutes&&(t.delayMinutes=parseFloat(e.delayMinutes)),p({...t}))}),"IBKR_PRICING")
return()=>{s(e)}}),[i,t.id,t.ric,o,s,c,l]),a.a.createElement(a.a.Fragment,null,r(u))}
const Fa={TRADEABLE:"tradeable",NOT_DEFINED:"tradeable",UNAVAILABLE:"closed",SUSPENDED:"suspended"}
var Da=({data:e,index:t,instrumentData:r})=>{var o
const s=dr(),i=e.itemStatusMap[t],c=Object(n.useRef)(null),[l,u]=Object(n.useState)(!1),p=e=>e?e.toString():"-",f=e=>void 0===e||isNaN(e)?"-":Jn(e),d=e=>void 0===e||isNaN(e)?a.a.createElement("span",{className:"price-tick"},"-"):a.a.createElement(Tr,{price:+Jn(e)}),m=null==r?void 0:r.marketStatus,h=null==r?void 0:r.delayMinutes,g=m?null!==(o=Fa[m.toUpperCase()])&&void 0!==o?o:Zn()(m):null,b=ra(!1,g),y=e=>void 0===e?"-zero":e>0?"-plus":e<0?"-minus":"-zero",v=wr()({"mfe-search-browse-row":!0,"mfe-search-browse-row--selected":e.selectedMarketId&&i.id===e.selectedMarketId}),w=c.current?Gn(c):0,E=e.height-w>0
return a.a.createElement("li",{className:v,onClick:()=>{e.selectMarket&&e.selectMarket({...i,contractId:i.id}),e.onSelectSimpleSearchResult&&e.onSelectSimpleSearchResult(i)},ref:c,onContextMenu:t=>{e.onContextMenuClick(t.nativeEvent,i)}},a.a.createElement("div",{className:"mfe-search-browse-row_status","data-testid":"market-status",onMouseOver:()=>u(!0),onMouseOut:()=>u(!1)},m&&a.a.createElement("div",{className:`${g}`},l&&a.a.createElement("div",{className:E?"market-status-tooltip-bottom":"market-status-tooltip-top","data-testid":"market-status-tooltip"},a.a.createElement(gr,{id:`${b}`})))),a.a.createElement("div",{className:"mfe-search-browse-row_market",title:p(i.instrumentName),"data-testid":"underlying-market-name"},a.a.createElement("div",{className:"mfe-search-browse-row_market-name"},p(i.instrumentName)),h&&h>0&&a.a.createElement("div",{title:s.formatMessage({id:"is-delayed-price-ibkr"},{delayTime:h}),className:"mfe-search-browse-row_market-cell-delay-time","data-testid":"delay-time"},h)),a.a.createElement("div",{className:"mfe-search-browse-row_sell","data-testid":"sell"},d(null==r?void 0:r.bid)),a.a.createElement("div",{className:"mfe-search-browse-row_buy","data-testid":"buy"},d(null==r?void 0:r.offer)),a.a.createElement("div",{className:`mfe-search-browse-row_change${y((null==r?void 0:r.change)||0)}`,"data-testid":"change-price"},f(null==r?void 0:r.change)),a.a.createElement("div",{className:`mfe-search-browse-row_percent-change${y(null==r?void 0:r.changePct)}`,"data-testid":"change-percentage"},f(null==r?void 0:r.changePct)),a.a.createElement("div",{className:"mfe-search-browse-row_empty"}))}
var Ua=({height:e,width:t,items:r,onItemsRendered:n,listRowData:o,listRef:s,listRefCallback:i})=>a.a.createElement(ir,{className:"mfe-search-browse-list",height:e,itemCount:r.length,itemData:{...o,height:e},itemSize:24,onItemsRendered:n,ref:e=>{i&&i(e),s.current=e},width:t},(({data:e,index:t,style:n})=>a.a.createElement("div",{style:n},a.a.createElement(ja,{instrument:r[t]},(r=>a.a.createElement(Da,{data:e,index:t,instrumentData:r}))))))
const za={SHARES_SHAREDEALING:"formattedShares",SHARE:"formattedShares",ETF_SHAREDEALING_COMPLEX:"formattedETFs","COMPLEX ETF":"formattedETFs",ETF_SHAREDEALING_SIMPLE:"formattedETFs",ETF:"formattedETFs",INVESTMENT_TRUSTS_SHAREDEALING:"formattedInvestmentTrusts","INVESTMENT TRUST":"formattedInvestmentTrusts"}
var Ga=({category:e,isIbkr:t,priceTicksEnabled:r,selectMarket:o,selectedMarketId:s,onContextMenuClick:i,onFiltersUpdated:c,onSimpleSearchInteraction:l,onSelectSimpleSearchResult:u,selectedFilters:p,websiteId:f})=>{const d=dr(),[m,h]=Object(n.useState)(""),g=Object(n.useRef)(null),{data:b,dispatch:y,error:v,filters:w,filtersList:E,isCategoryChanging:_,isFilterChanging:x,isSearchPhraseChanging:S,isLoading:T,isNotEmpty:N,pageNumber:k,totalResults:O,isPaginationEnabled:R,sorting:I}=La(e,t,p)
Object(n.useEffect)((()=>{y({type:"SET_CATEGORY",category:e})}),[e,y])
Object(n.useEffect)((()=>{const t=null==E?void 0:E.find((e=>"Tax Wrapper"===e.displayName)),r=["ETF_SHAREDEALING","ETF_SHAREDEALING_SIMPLE","ETF_SHAREDEALING_COMPLEX"].includes(e)
t&&r&&Oa(f,t,p,y,c)}),[e,E,f])
const C=e=>!!b[e],A=Object(n.useCallback)(((e,t,r,n)=>{c(n?w.concat({category:e,displayName:t,key:r}):w.filter((e=>e.key!==r)))}),[c,w])
Object(n.useEffect)((()=>{y({type:"SET_FILTERS",filters:p||[]})}),[y,p])
const P=(e,t)=>{y({type:Hr})},L=()=>{"SEARCH"===e&&(y({type:Vr,value:m}),l&&m.length>0&&l(m))}
if(ma((()=>L()),500,m),v)return a.a.createElement("section",{className:"mfe-search-browse","data-testid":"error-message"},a.a.createElement("div",{className:"mfe-search-browse-list_empty"},a.a.createElement(gr,{id:"generic-error"})))
const M={itemStatusMap:b,selectMarket:o,selectedMarketId:s,onContextMenuClick:i,onSelectSimpleSearchResult:u},j="SEARCH"===e,F=document.querySelector(".mfe-search-browse-list"),D=F?F.clientHeight:0,U=zn(b,D),z=!N&&!T&&!b.length,G=b.length>0,$=j,B=m.trimStart(),H=1===B.length&&!T,V=!j||j&&B.length>1,Y=j&&z&&B.length>0,X=T&&0===k,K=z&&!j,W=j?"mfe-search-browse mfe-search-browse_search-section-shadow":"mfe-search-browse mfe-search-browse-investments"
return!_&&!x||j?a.a.createElement(a.a.Fragment,null,$&&a.a.createElement("section",{className:"mfe-search-browse_search-section mfe-search-browse-investments"},a.a.createElement("input",{type:"text",className:"mfe-search-browse_search-input",value:m,onChange:({target:e})=>{h(e.value)},placeholder:d.formatMessage({id:"search-for-a-market"}),"data-testid":"search-input",autoFocus:!0,maxLength:90})),X&&a.a.createElement("section",{className:W},a.a.createElement("div",{className:"mfe-search-browse_spinner"})),H&&a.a.createElement("section",{className:W},a.a.createElement("div",{className:"mfe-search-browse-list_empty"},a.a.createElement(gr,{id:"type-one-more-character"}))),!X&&V&&a.a.createElement("section",{className:`${W} ${U?"mfe-search-browse_with-scrollbar":""}`},(null==E?void 0:E.length)>0&&a.a.createElement(Wn,{filters:w,filtersList:E,removeActiveFilter:e=>{c(w.filter((t=>t.key!==e)))},setFilters:A,category:e,isIbkr:t}),N&&!S&&a.a.createElement(Un,{priceTicksEnabled:r,sorting:I,updateSorting:e=>{y({type:"SET_SORTING",sorting:e})},enableSorting:!j,showSwapRates:!1}),a.a.createElement("div",{className:"mfe-search-browse-list-container"},K&&a.a.createElement("div",{className:"mfe-search-browse-list_empty"},a.a.createElement(gr,{id:"filters.no-filter-results",values:{formattedAssetClass:d.formatMessage({id:`formatted-asset-classes.${za[e]}`})}})),Y&&a.a.createElement("div",{className:"mfe-search-browse-list_empty"},a.a.createElement(gr,{id:"filters.no-search-results"})),G&&a.a.createElement(cr.a,null,(({height:e,width:t})=>R?a.a.createElement("div",{"data-testid":"paginated-list"},a.a.createElement(fr,{isItemLoaded:C,itemCount:O,loadMoreItems:P},(({onItemsRendered:r,ref:n})=>a.a.createElement(Ua,{height:e,width:t,items:b,onItemsRendered:r,listRowData:M,listRef:g,listRefCallback:n})))):a.a.createElement(Ua,{height:e,width:t,items:b,listRowData:M,listRef:g})))))):a.a.createElement("div",{className:"mfe-search-browse_spinner"})},$a=r(90),Ba=r.n($a),Ha=r(23),Va=r.n(Ha)
function Ya(e,t,r){const n={fields:["expiry","maturityType","underlyingName","referenceEpic","popularity","marketType","marketSubtype","expiryPrompt"].join(","),sort:["underlyingPopularity","maturityType","expiry"].join(","),pageSize:1e3,distinct:!0,category:t},a=function(e){const t=e.filter((e=>e.isSelected)).map((e=>e.value))
return t.includes("COMMODITY")&&t.push("PRECIOUS_METAL"),t}(r.instrumentType),o=r.maturityType.filter((e=>e.isSelected)).map((e=>e.value))
if(a.length>0){const e=a.includes("FX_PAIR"),t=a.includes("CRYPTOCURRENCY"),r=[...new Set(a.map((e=>"CRYPTOCURRENCY"===e?"FX_PAIR":e)))]
if(n.marketType=r.join(","),e||t){const r=[]
e&&r.push("fiat"),t&&r.push("crypto"),n.marketSubtype=r.join(",")}}return o.length>0&&(n.maturityType=o.join(",")),kn(e,Cn,n)}var Xa=(e,t)=>{switch(t.type){case"LOADING_COMPLETE":{const r={},n=Ba()(t.data,(({marketType:e,marketSubtype:t})=>"precious_metal"===e?"commodity":"fx_pair"===e&&"crypto"===t?"cryptocurrency":e))
return Object.entries(n).forEach((e=>{r[e[0]]=Ba()(e[1],(({referenceEpic:e})=>e))})),{...e,data:t.data,error:!1,groupedData:r,showSpinner:!1}}case"SET_CATEGORY":return{...e,category:t.category,error:!1}
case"SET_GENERIC_ERROR":return{...e,error:!0,showSpinner:!1}
case"TOGGLE_FILTER":const r=JSON.parse(JSON.stringify(e.filters))
return r[t.filterGroup].map((e=>(e.value===t.filterItem.value&&(e.isSelected=t.filterItem.isSelected),e))),{...e,error:!1,filters:r,url:Ya(e.apiHost,e.category,r)}
default:return e}}
var Ka=e=>{const{apiHost:t,cst:r,currentAccountId:a,xst:o,webSiteId:s}=At(),i=function(e){const t=Object.freeze(["atm","aum","chm","dbm","dem","eng","esm","frm","iem","igi","igm","inm","itm","nlm","nom","por","sem","sgx"]),r=Object.freeze(["atf","aum","chm","dbm","def","dem","eng","enf","esf","esm","frf","frm","iei","ief","igi","igm","iem","inm","itf","itm","nlf","nlm","nof","nom","pof","por","sef","sem","sgx"]),n={instrumentType:[{isSelected:!1,value:"INDEX"},{isSelected:!1,value:"FX_PAIR"},{isSelected:!1,value:"COMMODITY"}],maturityType:[{isSelected:!1,value:"DAILY"},{isSelected:!1,value:"WEEKLY"},{isSelected:!1,value:"MONTHLY"}]}
if(t.includes(e)){const e={isSelected:!1,value:"EQUITY"}
n.instrumentType.splice(1,0,e)}if(r.includes(e)){const e={isSelected:!1,value:"CRYPTOCURRENCY"}
n.instrumentType.push(e)}return n}(s),[c,l]=Object(n.useReducer)(Xa,{apiHost:t,category:e,data:[],error:!1,filters:i,groupedData:{},showSpinner:!0,url:Ya(t,e,i)}),u=Object(n.useRef)([])
return Object(n.useEffect)((()=>{const[e,t]=On(o,r,a)
return(async()=>{try{u.current=[...u.current,t]
const r=await e(c.url,{method:"get"})
u.current=u.current.filter((e=>e!==t))
const n=await r.json()
l({type:"LOADING_COMPLETE",data:n.results.instruments})}catch(r){"AbortError"!==r.name&&l({type:"SET_GENERIC_ERROR",error:!0})}})(),()=>t()}),[t,r,a,o,c.category,c.url]),{dispatch:l,...c}}
var Wa=({priceTicksEnabled:e})=>{const t=dr()
return a.a.createElement("div",{className:"mfe-search-browse-header"},a.a.createElement("div",{className:"mfe-search-browse-header_status"}),a.a.createElement("div",{className:"mfe-search-browse-header_market",title:t.formatMessage({id:"list-header.market"})},a.a.createElement(gr,{id:"list-header.market"})," (",a.a.createElement("span",{className:"single-select_lowercase-label"},a.a.createElement(gr,{id:"sorting.popularity"})),")"),a.a.createElement("div",{className:"mfe-search-browse-header_level"+(e?"-with-price-ticks":""),title:t.formatMessage({id:"list-header.level"})},a.a.createElement(gr,{id:"list-header.level"})),a.a.createElement("div",{className:"mfe-search-browse-header_change",title:t.formatMessage({id:"list-header.change"})},a.a.createElement(gr,{id:"list-header.change"})),a.a.createElement("div",{className:"mfe-search-browse-header_percent-change",title:t.formatMessage({id:"list-header.percent-change"})},a.a.createElement(gr,{id:"list-header.percent-change"})),a.a.createElement("div",{className:"mfe-search-browse-header_chevron"}),a.a.createElement("div",{className:"mfe-search-browse-header_empty"}))}
var qa=({instruments:e,referenceEpic:t,selectMarket:r,selectedMarketId:o,underlyingName:s,utcOffset:i})=>{const{currentAccountId:c,accountLabelType:l,webSiteId:u,clientLocale:p,igCompany:f,isWhiteLabel:d}=At(),{subscribe:m,unsubscribe:h}=Ft(),g=Object(n.useRef)(null),[b,y]=Object(n.useState)(),[v,w]=Object(n.useState)(),[E,_]=Object(n.useState)(),[x,S]=Object(n.useState)(),[T,N]=Object(n.useState)(!1),[k,O]=Object(n.useState)(!1)
Object(n.useEffect)((()=>{const e=m("MERGE",[`V2-F-FINANCIAL_MID,CPC,CPT,UBS|${t}`],["level","change_pct","change","market_status"],(e=>{e.level&&S(parseFloat(e.level)),e.change&&w(parseFloat(e.change)),e.change_pct&&y(parseFloat(e.change_pct)),e.market_status&&_(e.market_status)}))
return()=>{h(e)}}),[c,t,m,h])
const R=e=>e?e.toString():"-",I=e=>void 0===e||isNaN(e)?"-":Jn(e),C=E?Zn()(ta(E)):null,A=e=>void 0===e?"-zero":e>0?"-plus":e<0?"-minus":"-zero",P=(e,t)=>wr()({"mfe-search-browse-options-row":!0,"mfe-search-browse-options-row--selected":e&&e===`${t.referenceEpic}-${t.maturityType}-${t.expiry}`}),L=ua({underlyingName:s,accountLabelType:l,webSiteId:u,clientLocale:p,isWhiteLabel:d}),M=a.a.createElement(a.a.Fragment,null,a.a.createElement("li",{className:"mfe-search-browse-row",ref:g,onClick:()=>{O(!k)},"data-testid":"options-row"},a.a.createElement("div",{className:"mfe-search-browse-row_status","data-testid":"market-status",onMouseOver:()=>N(!0),onMouseOut:()=>N(!1)},E&&a.a.createElement("div",{className:`${C}`,"data-testid":"market-status-icon"},T&&a.a.createElement("div",{className:(()=>{const e=Gn(g),t=document.querySelector(".mfe-search-browse")
var r
return((r=t)&&r.clientHeight?r.clientHeight:0)-e>0?"market-status-tooltip-bottom":"market-status-tooltip-top"})(),"data-testid":"market-status-tooltip"},a.a.createElement(gr,{id:`market-status-${C}`})))),a.a.createElement("div",{className:"mfe-search-browse-row_market",title:R(s),"data-testid":"underlying-market-name"},a.a.createElement("div",{className:"mfe-search-browse-row_market-name"},R(s),L&&a.a.createElement("span",{className:"mfe-search-browse-new-badge-rebrand"},a.a.createElement(gr,{id:"new-badge"})))),a.a.createElement("div",{className:"mfe-search-browse-row_level","data-testid":"level"},void 0===(j=x)||isNaN(j)?a.a.createElement("span",{className:"price-tick"},"-"):a.a.createElement(Tr,{price:+Jn(j)})),a.a.createElement("div",{className:`mfe-search-browse-row_change${A(v)}`,"data-testid":"change"},I(v)),a.a.createElement("div",{className:`mfe-search-browse-row_percent-change${A(b)}`,"data-testid":"change-percentage"},I(b)),a.a.createElement("div",{className:"mfe-search-browse-row_chevron mfe-search-browse-row_chevron"+(k?"--opened":"--closed"),"data-testid":"options-row-chevron"}),a.a.createElement("div",{className:"mfe-search-browse-row_empty"})),k&&e.map((e=>a.a.createElement("li",{className:P(o,e),onClick:()=>{e&&r(e)},key:`${e.referenceEpic}-${e.maturityType}-${e.expiry}`,"data-testid":"expiry-row"},a.a.createElement("div",{className:"mfe-search-browse-options-row-label"},e.expiryPrompt,a.a.createElement("span",{className:"mfe-search-browse-options-row-label-expiry"}," - ",a.a.createElement(gr,{id:"options-view.expires"})," ",function(e,t,r){return Va()(+e).utcOffset(t||0).format(r.toString())}(e.expiry,i,"igjp"===f?"YYYY年M月D日":"DD MMM YY")))))))
var j
return M}
var Za=({filters:e,setFilters:t,igCompany:r,isNonTradeable:n})=>{const o="igjp"===r,s=o&&n,i=wr()({"mfe-search-browse_options-filters":!0,"mfe-search-browse_options-filters--single-row":o})
return s?null:a.a.createElement("div",{className:i},!o&&a.a.createElement(a.a.Fragment,null,a.a.createElement("div",{className:"mfe-search-browse_options-filters-asset-class-label"},a.a.createElement(gr,{id:"options-view.asset-class"})),a.a.createElement("div",{className:"mfe-search-browse_options-filters-asset-class-buttons"},e.instrumentType.map((e=>{const r=wr()({"mfe-search-browse_options-filters-button":!0,"mfe-search-browse_options-filters-button--active":e.isSelected})
return a.a.createElement("button",{type:"button",className:r,onClick:()=>{t("instrumentType",{isSelected:!e.isSelected,value:e.value})},key:e.value,"data-testid":`options-filters-${e.value.toLowerCase()}`},a.a.createElement(gr,{id:`options-view.instrument-type.${e.value.toLowerCase()}`}))})))),a.a.createElement("div",{className:"mfe-search-browse_options-filters-expiry-label"},a.a.createElement(gr,{id:"options-view.expiry"})),a.a.createElement("div",{className:"mfe-search-browse_options-filters-expiry-buttons"},e.maturityType.map((e=>{const r=wr()({"mfe-search-browse_options-filters-button":!0,"mfe-search-browse_options-filters-button--active":e.isSelected})
return a.a.createElement("button",{type:"button",className:r,onClick:()=>{t("maturityType",{isSelected:!e.isSelected,value:e.value})},key:e.value,"data-testid":`options-filters-${e.value.toLowerCase()}`},a.a.createElement(gr,{id:`options-view.maturity-type.${e.value.toLowerCase()}`}))}))))}
var Ja=({category:e,isNonTradeable:t,priceTicksEnabled:r,selectMarket:o,selectedMarketId:s,utcOffset:i,igCompany:c})=>{const{dispatch:l,error:u,filters:p,groupedData:f,showSpinner:d}=Ka(e)
Object(n.useEffect)((()=>{l({type:"SET_CATEGORY",category:e})}),[e,l])
const m=(e,t)=>{l({type:"TOGGLE_FILTER",filterGroup:e,filterItem:t})},h=!d&&!Object.entries(f).length,g=Object.entries(f).map((([e,t])=>a.a.createElement("div",{key:e},a.a.createElement("div",{className:"mfe-search-browse-options-view_asset-class-header"},a.a.createElement(gr,{id:`options-view.instrument-type.${e}`})),a.a.createElement(Wa,{priceTicksEnabled:r}),Object.entries(t).map((([e,t])=>a.a.createElement(qa,{instruments:t,referenceEpic:e,selectMarket:o,selectedMarketId:s,underlyingName:t[0].underlyingName,utcOffset:i,key:e}))))))
return u?a.a.createElement("section",{className:"mfe-search-browse","data-testid":"error-message"},a.a.createElement("div",{className:"mfe-search-browse-list_empty"},a.a.createElement(gr,{id:"generic-error"}))):d?a.a.createElement("section",{className:"mfe-search-browse"},a.a.createElement("div",{className:"mfe-search-browse_spinner"})):h?a.a.createElement("section",{className:"mfe-search-browse","data-testid":"empty-list"},a.a.createElement(Za,{filters:p,setFilters:m,igCompany:c,isNonTradeable:t}),a.a.createElement("div",{className:"mfe-search-browse-list_empty"},a.a.createElement(gr,{id:"options-view.no-options"}))):a.a.createElement(a.a.Fragment,null,a.a.createElement("div",{className:"mfe-search-browse"},a.a.createElement(Za,{filters:p,setFilters:m,igCompany:c,isNonTradeable:t}),a.a.createElement("div",{className:"mfe-search-browse-options-view_list-container"},a.a.createElement("div",null,g))))}
var Qa=(e,t,r)=>{Object(n.useEffect)((()=>{const[n,a]=On(t)
return(async()=>{try{const t=n(`${r}/uk-crypto-gateway/assets`,{method:"get"})
e({type:"LOADING_STARTED"})
const a=await t
if(!a.ok)throw new Error
const o=await a.json(),s=Array.from(o.assets)
e({type:"LOADING_COMPLETE",data:s})}catch(t){"AbortError"!==t.name&&e({type:"ERROR"})}})(),()=>a()}),[e,r,t])}
var eo=e=>{let t,r
return[new Promise(((n,a)=>{t=setTimeout((()=>{n()}),e),r=a})),()=>{clearTimeout(t),r&&r()}]}
const to=/(?:^|\s|,)max-age\s*=\s*(\d+)/i
const ro=(e,t,r)=>{const[n,a]=On(e),o=n(`${t}${(e=>`/uk-crypto-gateway/assets/prices/previous-day?currency=${e}`)(r)}`,{method:"get"})
return[new Promise(((e,t)=>{(async()=>{try{const t=await o
if(!t.ok)throw new Error
const r=await t.json(),n=r.prices||r,a=function(e){if(!e)return null
const t=e.match(to)
return t&&1e3*parseInt(t[1],10)}(t.headers.get("cache-control"))||3e5
e([n,a])}catch(r){t(r)}})()})),a]}
Object(n.createContext)(null)
var no=(e,t,r,a)=>{Object(n.useEffect)((()=>{let n,o=!0
return(async()=>{for(;o;)try{const[o,s]=ro(t,r,a)
n=s
const[i,c]=await o,[l,u]=eo(c)
n=u,e({type:"PREVIOUS_DAY_PRICES_UPDATED",previousDayPrices:i}),await l}catch{o=!1}})(),()=>{o=!1,n&&n()}}),[e,t,r,a])}
var ao=({selectedCurrency:e,onCurrencyChange:t})=>{const r=dr(),n="GBP"===e?"USD":"GBP"
return a.a.createElement("button",{type:"button",className:"mfe-search-browse_currency-switch",onClick:()=>{t(n)},"data-testid":"currency-toggle","aria-label":r.formatMessage({id:"currency-toggle-switch-to"},{targetCurrency:n})},a.a.createElement("span",{className:"currency-label"},n),a.a.createElement("span",{className:"switch-icon"}))}
var oo=({priceTicksEnabled:e,sorting:t,updateSorting:r,currency:n,setCurrency:o})=>{const s=dr(),i=s.formatMessage({id:"spot-crypto-list.header.price-label"},{currencySymbol:Mr[n]}),c=[{displayString:s.formatMessage({id:"sorting.popularity"}),key:jr.popular},{displayString:s.formatMessage({id:"sorting.asc"}),key:jr.asc},{displayString:s.formatMessage({id:"sorting.desc"}),key:jr.desc}]
return a.a.createElement("div",{className:"mfe-search-browse-header"},a.a.createElement("div",{"data-testid":"sortable-header-asset",className:"mfe-search-browse-header_market mfe-search-browse-header--sorting",title:s.formatMessage({id:"spot-crypto-list.header.asset"})},a.a.createElement(en,{placeholder:s.formatMessage({id:"list-header.market"}),items:c,onSelect:e=>{r({column:Fr.asset,sorting:e})},classForAnchor:"ig-grid_header-item",selectedItemKey:t.column===Fr.asset&&t.sorting||null,showIcon:t.column===Fr.asset,showLabel:t.column===Fr.asset})),o&&a.a.createElement("div",{className:"mfe-search-browse-header_currency-switch"},a.a.createElement(ao,{selectedCurrency:n,onCurrencyChange:o})),a.a.createElement("div",{"data-testid":"sortable-header-price",className:"mfe-search-browse-header--sorting sort-control--right-align mfe-search-browse-header_price"+(e?"-with-price-ticks":""),title:i,onClick:()=>r({column:Fr.price,sorting:t.column===Fr.price&&t.sorting===jr.asc?jr.desc:jr.asc})},i,a.a.createElement("span",{className:"price-sort-icon"},a.a.createElement("span",{"data-testid":`sortable-icon-${Fr.price}`,className:`sortable-icon\n             ${t.sorting===jr.asc?"sort-ascending":""}\n             ${t.column===Fr.price?"sorted-column":""}`}))),a.a.createElement("div",{"data-testid":"sortable-header-diff",className:"mfe-search-browse-header_change mfe-search-browse-header--sorting sort-control--right-align",title:s.formatMessage({id:"spot-crypto-list.header.change"}),onClick:()=>r({column:Fr.diff,sorting:t.column===Fr.diff&&t.sorting===jr.asc?jr.desc:jr.asc})},a.a.createElement(gr,{id:"spot-crypto-list.header.change"}),a.a.createElement("span",{className:"price-sort-icon"},a.a.createElement("span",{"data-testid":`sortable-icon-${Fr.diff}`,className:`sortable-icon\n             ${t.sorting===jr.asc?"sort-ascending":""}\n             ${t.column===Fr.diff?"sorted-column":""}`}))),a.a.createElement("div",{"data-testid":"sortable-header-diffPercent",className:"mfe-search-browse-header_percent-change mfe-search-browse-header--sorting sort-control--right-align",title:s.formatMessage({id:"spot-crypto-list.header.percent-change"}),onClick:()=>r({column:Fr.diffPercent,sorting:t.column===Fr.diffPercent&&t.sorting===jr.asc?jr.desc:jr.asc})},a.a.createElement(gr,{id:"spot-crypto-list.header.percent-change"}),a.a.createElement("span",{className:"price-sort-icon"},a.a.createElement("span",{"data-testid":`sortable-icon-${Fr.diffPercent}`,className:`sortable-icon\n             ${t.sorting===jr.asc?"sort-ascending":""}\n             ${t.column===Fr.diffPercent?"sorted-column":""}`}))),a.a.createElement("div",{className:"mfe-search-browse-header_empty"}))}
const so=(e,t)=>t.assets[e].code
var io=({category:e,priceTicksEnabled:t,selectMarket:r,selectedMarketId:o,onContextMenuClick:s,formatCryptoPrice:i,onSimpleSearchInteraction:c,preferredCryptoCurrency:l,onCryptoCurrencyToggle:u})=>{const p=dr(),[f,d]=Object(n.useState)(""),{setSorting:m,setCurrency:h,data:g,pricesByToken:b,isLoading:y,error:v,sorting:w,dispatch:E,currency:_}=(e=>{const{apiHost:t,xst:r}=At(),[a,o]=Object(n.useReducer)(Ur,{data:null,pricesByToken:null,previousDayPricesByToken:null,error:!1,isLoading:!1,sorting:{sorting:jr.popular,column:Fr.asset},currency:"GBP"}),s=null!=e?e:a.currency
return Qa(o,r,t),Or(o,r,t,a.data),no(o,r,t,s),{...a,currency:s,setSorting:e=>{o({type:"SET_SORTING",sorting:e})},setCurrency:e=>{o({type:"SET_CURRENCY",currency:e})},dispatch:o}})(l),x="SEARCH"===e,S=Object(n.useMemo)((()=>{let e=g&&Array.from(g)
if(e&&w.column===Fr.asset)w.sorting!==jr.popular&&e.sort(((e,t)=>w.sorting===jr.desc?t.name.localeCompare(e.name):e.name.localeCompare(t.name)))
else if(e&&b){const t=((e,t,r)=>Object.values(e).sort(((e,n)=>{const a=parseFloat(e[t]||"0"),o=parseFloat(n[t]||"0")
return r===jr.asc?a-o:o-a})).map((e=>e.token)))(b,w.column,w.sorting)
e.sort(((e,r)=>t.indexOf(e.code)-t.indexOf(r.code)))}if(e&&x&&f.trim()){const t=f.toLowerCase().trim()
e=e.filter((e=>e.code.toLowerCase().includes(t)||e.name.toLowerCase().includes(t)))}return e}),[g,f,x,b,w.column,w.sorting]),T=!!S&&S.length>0,N=y&&!v,k=!y&&!v&&T,O=v,R=!y&&!v&&x&&f.trim().length>0&&!T,I=x?"mfe-search-browse mfe-search-browse_search-section-shadow":"mfe-search-browse"
return ma((()=>{c&&f.length>0&&c(f)}),500,f),a.a.createElement(a.a.Fragment,null,x&&a.a.createElement("section",{className:"mfe-search-browse_search-section"},a.a.createElement("input",{type:"text",className:"mfe-search-browse_search-input",value:f,onChange:({target:e})=>{d(e.value)},placeholder:p.formatMessage({id:"search-for-a-cryptocurrency"}),"data-testid":"crypto-search-input",autoFocus:!0,maxLength:90})),N&&a.a.createElement("section",{className:I},a.a.createElement("div",{className:"mfe-search-browse_spinner"})),(k||O||R)&&a.a.createElement("section",{className:"mfe-search-browse mfe-search-browse_with-scrollbar"},O&&a.a.createElement("div",{className:"mfe-search-browse-list_empty","data-testid":"error-message"},a.a.createElement(gr,{id:"generic-error"})),R&&a.a.createElement("div",{className:"mfe-search-browse-list_empty"},a.a.createElement(gr,{id:"filters.no-search-results"})),k&&a.a.createElement(a.a.Fragment,null,a.a.createElement(oo,{priceTicksEnabled:t,updateSorting:m,sorting:w,enableSorting:!0,currency:_,setCurrency:e=>{u?u():h(e)}}),a.a.createElement("div",{className:"mfe-search-browse-list-container"},a.a.createElement(kr.Provider,{value:i},a.a.createElement(Nr.Provider,{value:b},a.a.createElement(cr.a,null,(({height:e,width:t})=>a.a.createElement(ir,{className:"mfe-search-browse-list",width:t,height:e,itemCount:S.length,itemData:{assets:S,selectMarket:r,selectedMarketId:o,onContextMenuClick:s,dispatch:E,currency:_},itemKey:so,itemSize:24},Lr)))))))))}
s.a.use()
t.default=({category:e,isNonTradeable:t,priceTicksEnabled:r,onContextMenuClick:n,selectMarket:o,onFiltersUpdated:s,selectedMarketId:i,onSimpleSearchInteraction:c,onSelectSimpleSearchResult:l,translations:u,bannersPreferences:p,selectedFilters:f,formatCryptoPrice:d,isIbkrEnabled:m,preferredCryptoCurrency:h,onCryptoCurrencyToggle:g,...b})=>{const y={onFiltersListOpen:b.onFiltersListOpen,onFiltersListExpand:b.onFiltersListExpand,onFiltersSet:b.onFiltersSet},v="OPTIONS"===e||"VANILLA_OPTIONS"===e,w=m&&!t,E="ukc"===b.sessionData.webSiteId,_=!v&&!E&&!w,x=void 0===b.utcOffset?0:b.utcOffset,S=b.sessionData.igCompany
let T="DEFAULT"
return"ukc"===b.sessionData.webSiteId?T="CRYPTO_LICENSED":w&&(T="INVESTMENTS"),a.a.createElement(Ct,b,a.a.createElement(Bn,{actions:y},a.a.createElement(Rt,{locale:(N=b.sessionData.clientLocale,N.replace(/_/g,"-")),messages:Ut(u)},a.a.createElement(Dt,{isIndependent:!!b.isIndependent,apiHost:b.apiHost,cst:b.cst,instanceType:T,accountId:b.sessionData.currentAccountId,lightstreamerService:b.lightstreamerService,sessionUrl:b.sessionData.lightstreamer2Endpoint},_&&a.a.createElement(Ra,{category:e,isNonTradeable:t,selectMarket:o,onFiltersUpdated:s,selectedMarketId:i,priceTicksEnabled:r,onContextMenuClick:n,igCompany:S,onSimpleSearchInteraction:c,onSelectSimpleSearchResult:l,bannersPreferences:p,websiteId:b.sessionData.webSiteId,selectedFilters:f}),v&&a.a.createElement(Ja,{category:e,isNonTradeable:t,priceTicksEnabled:r,selectMarket:o,selectedMarketId:i,utcOffset:x,igCompany:S}),E&&a.a.createElement(io,{category:e,priceTicksEnabled:r,selectMarket:o,selectedMarketId:i,onContextMenuClick:n,formatCryptoPrice:d,onSimpleSearchInteraction:c,preferredCryptoCurrency:h,onCryptoCurrencyToggle:g}),w&&a.a.createElement(Ga,{category:e,isIbkr:w,onContextMenuClick:n,onSimpleSearchInteraction:c,onSelectSimpleSearchResult:l,priceTicksEnabled:r,selectMarket:o,selectedMarketId:i,websiteId:b.sessionData.webSiteId,selectedFilters:f,onFiltersUpdated:s})))))
var N}}])])
