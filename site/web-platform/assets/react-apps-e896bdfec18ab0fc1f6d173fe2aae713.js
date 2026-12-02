(function(e){
/** @license React v17.0.2
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(){"use strict"
var t,n
t=this,n=function(e){function t(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])
return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function n(e,t,n){this.props=e,this.context=t,this.refs=N,this.updater=n||j}function r(){}function o(e,t,n){this.props=e,this.context=t,this.refs=N,this.updater=n||j}function a(e,t,n){var r,o={},a=null,l=null
if(null!=t)for(r in void 0!==t.ref&&(l=t.ref),void 0!==t.key&&(a=""+t.key),t)L.call(t,r)&&!M.hasOwnProperty(r)&&(o[r]=t[r])
var i=arguments.length-2
if(1===i)o.children=n
else if(1<i){for(var u=Array(i),s=0;s<i;s++)u[s]=arguments[s+2]
o.children=u}if(e&&e.defaultProps)for(r in i=e.defaultProps)void 0===o[r]&&(o[r]=i[r])
return{$$typeof:b,type:e,key:a,ref:l,props:o,_owner:R.current}}function l(e){return"object"==typeof e&&null!==e&&e.$$typeof===b}function i(e,t){return"object"==typeof e&&null!==e&&null!=e.key?function(e){var t={"=":"=0",":":"=2"}
return"$"+e.replace(/[=:]/g,(function(e){return t[e]}))}(""+e.key):t.toString(36)}function u(e,n,r,o,a){var s=typeof e
"undefined"!==s&&"boolean"!==s||(e=null)
var c=!1
if(null===e)c=!0
else switch(s){case"string":case"number":c=!0
break
case"object":switch(e.$$typeof){case b:case w:c=!0}}if(c)return a=a(c=e),e=""===o?"."+i(c,0):o,Array.isArray(a)?(r="",null!=e&&(r=e.replace(D,"$&/")+"/"),u(a,n,r,"",(function(e){return e}))):null!=a&&(l(a)&&(a=function(e,t){return{$$typeof:b,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}(a,r+(!a.key||c&&c.key===a.key?"":(""+a.key).replace(D,"$&/")+"/")+e)),n.push(a)),1
if(c=0,o=""===o?".":o+":",Array.isArray(e))for(var f=0;f<e.length;f++){var d=o+i(s=e[f],f)
c+=u(s,n,r,d,a)}else if(d=function(e){return null===e||"object"!=typeof e?null:"function"==typeof(e=P&&e[P]||e["@@iterator"])?e:null}(e),"function"==typeof d)for(e=d.call(e),f=0;!(s=e.next()).done;)c+=u(s=s.value,n,r,d=o+i(s,f++),a)
else if("object"===s)throw n=""+e,Error(t(31,"[object Object]"===n?"object with keys {"+Object.keys(e).join(", ")+"}":n))
return c}function s(e,t,n){if(null==e)return e
var r=[],o=0
return u(e,r,"","",(function(e){return t.call(n,e,o++)})),r}function c(e){if(-1===e._status){var t=e._result
t=t(),e._status=0,e._result=t,t.then((function(t){0===e._status&&(t=t.default,e._status=1,e._result=t)}),(function(t){0===e._status&&(e._status=2,e._result=t)}))}if(1===e._status)return e._result
throw e._result}function f(){var e=A.current
if(null===e)throw Error(t(321))
return e}function d(e,t){var n=e.length
e.push(t)
e:for(;;){var r=n-1>>>1,o=e[r]
if(!(void 0!==o&&0<m(o,t)))break e
e[r]=t,e[n]=o,n=r}}function p(e){return void 0===(e=e[0])?null:e}function h(e){var t=e[0]
if(void 0!==t){var n=e.pop()
if(n!==t){e[0]=n
e:for(var r=0,o=e.length;r<o;){var a=2*(r+1)-1,l=e[a],i=a+1,u=e[i]
if(void 0!==l&&0>m(l,n))void 0!==u&&0>m(u,l)?(e[r]=u,e[i]=n,r=i):(e[r]=l,e[a]=n,r=a)
else{if(!(void 0!==u&&0>m(u,n)))break e
e[r]=u,e[i]=n,r=i}}}return t}return null}function m(e,t){var n=e.sortIndex-t.sortIndex
return 0!==n?n:e.id-t.id}function g(e){for(var t=p(ae);null!==t;){if(null===t.callback)h(ae)
else{if(!(t.startTime<=e))break
h(ae),t.sortIndex=t.expirationTime,d(oe,t)}t=p(ae)}}function v(e){if(fe=!1,g(e),!ce)if(null!==p(oe))ce=!0,V(y)
else{var t=p(ae)
null!==t&&G(v,t.startTime-e)}}function y(e,t){ce=!1,fe&&(fe=!1,Q()),se=!0
var n=ue
try{for(g(t),ie=p(oe);null!==ie&&(!(ie.expirationTime>t)||e&&!H());){var r=ie.callback
if("function"==typeof r){ie.callback=null,ue=ie.priorityLevel
var o=r(ie.expirationTime<=t)
t=I(),"function"==typeof o?ie.callback=o:ie===p(oe)&&h(oe),g(t)}else h(oe)
ie=p(oe)}if(null!==ie)var a=!0
else{var l=p(ae)
null!==l&&G(v,l.startTime-t),a=!1}return a}finally{ie=null,ue=n,se=!1}}var b=60103,w=60106
e.Fragment=60107,e.StrictMode=60108,e.Profiler=60114
var E=60109,k=60110,S=60112
e.Suspense=60113
var x=60115,_=60116
if("function"==typeof Symbol&&Symbol.for){var C=Symbol.for
b=C("react.element"),w=C("react.portal"),e.Fragment=C("react.fragment"),e.StrictMode=C("react.strict_mode"),e.Profiler=C("react.profiler"),E=C("react.provider"),k=C("react.context"),S=C("react.forward_ref"),e.Suspense=C("react.suspense"),x=C("react.memo"),_=C("react.lazy")}var P="function"==typeof Symbol&&Symbol.iterator,O=Object.prototype.hasOwnProperty,T=Object.assign||function(e,t){if(null==e)throw new TypeError("Object.assign target cannot be null or undefined")
for(var n=Object(e),r=1;r<arguments.length;r++){var o=arguments[r]
if(null!=o){var a=void 0
for(a in o=Object(o))O.call(o,a)&&(n[a]=o[a])}}return n},j={isMounted:function(e){return!1},enqueueForceUpdate:function(e,t,n){},enqueueReplaceState:function(e,t,n,r){},enqueueSetState:function(e,t,n,r){}},N={}
n.prototype.isReactComponent={},n.prototype.setState=function(e,n){if("object"!=typeof e&&"function"!=typeof e&&null!=e)throw Error(t(85))
this.updater.enqueueSetState(this,e,n,"setState")},n.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")},r.prototype=n.prototype,(C=o.prototype=new r).constructor=o,T(C,n.prototype),C.isPureReactComponent=!0
var z,R={current:null},L=Object.prototype.hasOwnProperty,M={key:!0,ref:!0,__self:!0,__source:!0},D=/\/+/g,A={current:null}
if("object"==typeof performance&&"function"==typeof performance.now)var U=performance,I=function(){return U.now()}
else{var F=Date,B=F.now()
I=function(){return F.now()-B}}if("undefined"==typeof window||"function"!=typeof MessageChannel){var q=null,W=null,$=function(){if(null!==q)try{var e=I()
q(!0,e),q=null}catch(t){throw setTimeout($,0),t}},V=function(e){null!==q?setTimeout(V,0,e):(q=e,setTimeout($,0))},G=function(e,t){W=setTimeout(e,t)},Q=function(){clearTimeout(W)},H=function(){return!1}
C=z=function(){}}else{var K=window.setTimeout,J=window.clearTimeout
"undefined"!=typeof console&&(C=window.cancelAnimationFrame,"function"!=typeof window.requestAnimationFrame&&console.error("This browser doesn't support requestAnimationFrame. Make sure that you load a polyfill in older browsers. https://reactjs.org/link/react-polyfills"),"function"!=typeof C&&console.error("This browser doesn't support cancelAnimationFrame. Make sure that you load a polyfill in older browsers. https://reactjs.org/link/react-polyfills"))
var Z=!1,Y=null,X=-1,ee=5,te=0
H=function(){return I()>=te},C=function(){},z=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ee=0<e?Math.floor(1e3/e):5}
var ne=new MessageChannel,re=ne.port2
ne.port1.onmessage=function(){if(null!==Y){var e=I()
te=e+ee
try{Y(!0,e)?re.postMessage(null):(Z=!1,Y=null)}catch(t){throw re.postMessage(null),t}}else Z=!1},V=function(e){Y=e,Z||(Z=!0,re.postMessage(null))},G=function(e,t){X=K((function(){e(I())}),t)},Q=function(){J(X),X=-1}}var oe=[],ae=[],le=1,ie=null,ue=3,se=!1,ce=!1,fe=!1,de=0
C={ReactCurrentDispatcher:A,ReactCurrentOwner:R,IsSomeRendererActing:{current:!1},ReactCurrentBatchConfig:{transition:0},assign:T,Scheduler:{__proto__:null,unstable_ImmediatePriority:1,unstable_UserBlockingPriority:2,unstable_NormalPriority:3,unstable_IdlePriority:5,unstable_LowPriority:4,unstable_runWithPriority:function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break
default:e=3}var n=ue
ue=e
try{return t()}finally{ue=n}},unstable_next:function(e){switch(ue){case 1:case 2:case 3:var t=3
break
default:t=ue}var n=ue
ue=t
try{return e()}finally{ue=n}},unstable_scheduleCallback:function(e,t,n){var r=I()
switch(n="object"==typeof n&&null!==n&&"number"==typeof(n=n.delay)&&0<n?r+n:r,e){case 1:var o=-1
break
case 2:o=250
break
case 5:o=1073741823
break
case 4:o=1e4
break
default:o=5e3}return e={id:le++,callback:t,priorityLevel:e,startTime:n,expirationTime:o=n+o,sortIndex:-1},n>r?(e.sortIndex=n,d(ae,e),null===p(oe)&&e===p(ae)&&(fe?Q():fe=!0,G(v,n-r))):(e.sortIndex=o,d(oe,e),ce||se||(ce=!0,V(y))),e},unstable_cancelCallback:function(e){e.callback=null},unstable_wrapCallback:function(e){var t=ue
return function(){var n=ue
ue=t
try{return e.apply(this,arguments)}finally{ue=n}}},unstable_getCurrentPriorityLevel:function(){return ue},get unstable_shouldYield(){return H},unstable_requestPaint:C,unstable_continueExecution:function(){ce||se||(ce=!0,V(y))},unstable_pauseExecution:function(){},unstable_getFirstCallbackNode:function(){return p(oe)},get unstable_now(){return I},get unstable_forceFrameRate(){return z},unstable_Profiling:null},SchedulerTracing:{__proto__:null,__interactionsRef:null,__subscriberRef:null,unstable_clear:function(e){return e()},unstable_getCurrent:function(){return null},unstable_getThreadID:function(){return++de},unstable_trace:function(e,t,n){return n()},unstable_wrap:function(e){return e},unstable_subscribe:function(e){},unstable_unsubscribe:function(e){}}},e.Children={map:s,forEach:function(e,t,n){s(e,(function(){t.apply(this,arguments)}),n)},count:function(e){var t=0
return s(e,(function(){t++})),t},toArray:function(e){return s(e,(function(e){return e}))||[]},only:function(e){if(!l(e))throw Error(t(143))
return e}},e.Component=n,e.PureComponent=o,e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=C,e.cloneElement=function(e,n,r){if(null==e)throw Error(t(267,e))
var o=T({},e.props),a=e.key,l=e.ref,i=e._owner
if(null!=n){if(void 0!==n.ref&&(l=n.ref,i=R.current),void 0!==n.key&&(a=""+n.key),e.type&&e.type.defaultProps)var u=e.type.defaultProps
for(s in n)L.call(n,s)&&!M.hasOwnProperty(s)&&(o[s]=void 0===n[s]&&void 0!==u?u[s]:n[s])}var s=arguments.length-2
if(1===s)o.children=r
else if(1<s){u=Array(s)
for(var c=0;c<s;c++)u[c]=arguments[c+2]
o.children=u}return{$$typeof:b,type:e.type,key:a,ref:l,props:o,_owner:i}},e.createContext=function(e,t){return void 0===t&&(t=null),(e={$$typeof:k,_calculateChangedBits:t,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null}).Provider={$$typeof:E,_context:e},e.Consumer=e},e.createElement=a,e.createFactory=function(e){var t=a.bind(null,e)
return t.type=e,t},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:S,render:e}},e.isValidElement=l,e.lazy=function(e){return{$$typeof:_,_payload:{_status:-1,_result:e},_init:c}},e.memo=function(e,t){return{$$typeof:x,type:e,compare:void 0===t?null:t}},e.useCallback=function(e,t){return f().useCallback(e,t)},e.useContext=function(e,t){return f().useContext(e,t)},e.useDebugValue=function(e,t){},e.useEffect=function(e,t){return f().useEffect(e,t)},e.useImperativeHandle=function(e,t,n){return f().useImperativeHandle(e,t,n)},e.useLayoutEffect=function(e,t){return f().useLayoutEffect(e,t)},e.useMemo=function(e,t){return f().useMemo(e,t)},e.useReducer=function(e,t,n){return f().useReducer(e,t,n)},e.useRef=function(e){return f().useRef(e)},e.useState=function(e){return f().useState(e)},e.version="17.0.2"},"object"==typeof exports&&"undefined"!=typeof module?n(exports):"function"==typeof e&&e.amd?e(["exports"],n):n((t=t||self).React={})})()})(function(){function e(){var e=Array.prototype.slice.call(arguments)
return e.unshift("react"),define.apply(null,e)}return e.amd=!0,e}()),function(e){
/** @license React v17.0.2
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(){"use strict"
var t,n
t=this,n=function(e,t){function n(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])
return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function r(e,t){o(e,t),o(e+"Capture",t)}function o(e,t){for(bo[e]=t,e=0;e<t.length;e++)yo.add(t[e])}function a(e,t,n,r,o,a,l){this.acceptsBooleans=2===t||3===t||4===t,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=l}function l(e,t,n,r){var o=_o.hasOwnProperty(t)?_o[t]:null;(null!==o?0===o.type:!r&&2<t.length&&("o"===t[0]||"O"===t[0])&&("n"===t[1]||"N"===t[1]))||(function(e,t,n,r){if(null==t||function(e,t,n,r){if(null!==n&&0===n.type)return!1
switch(typeof t){case"function":case"symbol":return!0
case"boolean":return!r&&(null!==n?!n.acceptsBooleans:"data-"!==(e=e.toLowerCase().slice(0,5))&&"aria-"!==e)
default:return!1}}(e,t,n,r))return!0
if(r)return!1
if(null!==n)switch(n.type){case 3:return!t
case 4:return!1===t
case 5:return isNaN(t)
case 6:return isNaN(t)||1>t}return!1}(t,n,o,r)&&(n=null),r||null===o?function(e){return!!ko.call(xo,e)||!ko.call(So,e)&&(Eo.test(e)?xo[e]=!0:(So[e]=!0,!1))}(t)&&(null===n?e.removeAttribute(t):e.setAttribute(t,""+n)):o.mustUseProperty?e[o.propertyName]=null===n?3!==o.type&&"":n:(t=o.attributeName,r=o.attributeNamespace,null===n?e.removeAttribute(t):(n=3===(o=o.type)||4===o&&!0===n?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}function i(e){return null===e||"object"!=typeof e?null:"function"==typeof(e=Zo&&e[Zo]||e["@@iterator"])?e:null}function u(e,t,n){if(void 0===Ho)try{throw Error()}catch(r){Ho=(t=r.stack.trim().match(/\n( *(at )?)/))&&t[1]||""}return"\n"+Ho+e}function s(e,t){if(!e||Yo)return""
Yo=!0
var n=Error.prepareStackTrace
Error.prepareStackTrace=void 0
try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),"object"==typeof Reflect&&Reflect.construct){try{Reflect.construct(t,[])}catch(s){var r=s}Reflect.construct(e,[],t)}else{try{t.call()}catch(s){r=s}e.call(t.prototype)}else{try{throw Error()}catch(s){r=s}e()}}catch(s){if(s&&r&&"string"==typeof s.stack){for(var o=s.stack.split("\n"),a=r.stack.split("\n"),l=o.length-1,i=a.length-1;1<=l&&0<=i&&o[l]!==a[i];)i--
for(;1<=l&&0<=i;l--,i--)if(o[l]!==a[i]){if(1!==l||1!==i)do{if(l--,0>--i||o[l]!==a[i])return"\n"+o[l].replace(" at new "," at ")}while(1<=l&&0<=i)
break}}}finally{Yo=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?u(e):""}function c(e){switch(e.tag){case 5:return u(e.type)
case 16:return u("Lazy")
case 13:return u("Suspense")
case 19:return u("SuspenseList")
case 0:case 2:case 15:return e=s(e.type,!1)
case 11:return e=s(e.type.render,!1)
case 22:return e=s(e.type._render,!1)
case 1:return e=s(e.type,!0)
default:return""}}function f(e){if(null==e)return null
if("function"==typeof e)return e.displayName||e.name||null
if("string"==typeof e)return e
switch(e){case zo:return"Fragment"
case No:return"Portal"
case Lo:return"Profiler"
case Ro:return"StrictMode"
case Uo:return"Suspense"
case Io:return"SuspenseList"}if("object"==typeof e)switch(e.$$typeof){case Do:return(e.displayName||"Context")+".Consumer"
case Mo:return(e._context.displayName||"Context")+".Provider"
case Ao:var t=e.render
return t=t.displayName||t.name||"",e.displayName||(""!==t?"ForwardRef("+t+")":"ForwardRef")
case Fo:return f(e.type)
case qo:return f(e._render)
case Bo:t=e._payload,e=e._init
try{return f(e(t))}catch(n){}}return null}function d(e){switch(typeof e){case"boolean":case"number":case"object":case"string":case"undefined":return e
default:return""}}function p(e){var t=e.type
return(e=e.nodeName)&&"input"===e.toLowerCase()&&("checkbox"===t||"radio"===t)}function h(e){e._valueTracker||(e._valueTracker=function(e){var t=p(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t]
if(!e.hasOwnProperty(t)&&void 0!==n&&"function"==typeof n.get&&"function"==typeof n.set){var o=n.get,a=n.set
return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(e){r=""+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(e){r=""+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}(e))}function m(e){if(!e)return!1
var t=e._valueTracker
if(!t)return!0
var n=t.getValue(),r=""
return e&&(r=p(e)?e.checked?"true":"false":e.value),(e=r)!==n&&(t.setValue(e),!0)}function g(e){if(void 0===(e=e||("undefined"!=typeof document?document:void 0)))return null
try{return e.activeElement||e.body}catch(t){return e.body}}function v(e,t){var n=t.checked
return Oo({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:null!=n?n:e._wrapperState.initialChecked})}function y(e,t){var n=null==t.defaultValue?"":t.defaultValue,r=null!=t.checked?t.checked:t.defaultChecked
n=d(null!=t.value?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:"checkbox"===t.type||"radio"===t.type?null!=t.checked:null!=t.value}}function b(e,t){null!=(t=t.checked)&&l(e,"checked",t,!1)}function w(e,t){b(e,t)
var n=d(t.value),r=t.type
if(null!=n)"number"===r?(0===n&&""===e.value||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n)
else if("submit"===r||"reset"===r)return void e.removeAttribute("value")
t.hasOwnProperty("value")?k(e,t.type,n):t.hasOwnProperty("defaultValue")&&k(e,t.type,d(t.defaultValue)),null==t.checked&&null!=t.defaultChecked&&(e.defaultChecked=!!t.defaultChecked)}function E(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type
if(!("submit"!==r&&"reset"!==r||void 0!==t.value&&null!==t.value))return
t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}""!==(n=e.name)&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,""!==n&&(e.name=n)}function k(e,t,n){"number"===t&&g(e.ownerDocument)===e||(null==n?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}function S(e,n){return e=Oo({children:void 0},n),(n=function(e){var n=""
return t.Children.forEach(e,(function(e){null!=e&&(n+=e)})),n}(n.children))&&(e.children=n),e}function x(e,t,n,r){if(e=e.options,t){t={}
for(var o=0;o<n.length;o++)t["$"+n[o]]=!0
for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&r&&(e[n].defaultSelected=!0)}else{for(n=""+d(n),t=null,o=0;o<e.length;o++){if(e[o].value===n)return e[o].selected=!0,void(r&&(e[o].defaultSelected=!0))
null!==t||e[o].disabled||(t=e[o])}null!==t&&(t.selected=!0)}}function _(e,t){if(null!=t.dangerouslySetInnerHTML)throw Error(n(91))
return Oo({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function C(e,t){var r=t.value
if(null==r){if(r=t.children,t=t.defaultValue,null!=r){if(null!=t)throw Error(n(92))
if(Array.isArray(r)){if(!(1>=r.length))throw Error(n(93))
r=r[0]}t=r}null==t&&(t=""),r=t}e._wrapperState={initialValue:d(r)}}function P(e,t){var n=d(t.value),r=d(t.defaultValue)
null!=n&&((n=""+n)!==e.value&&(e.value=n),null==t.defaultValue&&e.defaultValue!==n&&(e.defaultValue=n)),null!=r&&(e.defaultValue=""+r)}function O(e,t){(t=e.textContent)===e._wrapperState.initialValue&&""!==t&&null!==t&&(e.value=t)}function T(e){switch(e){case"svg":return"http://www.w3.org/2000/svg"
case"math":return"http://www.w3.org/1998/Math/MathML"
default:return"http://www.w3.org/1999/xhtml"}}function j(e,t){return null==e||"http://www.w3.org/1999/xhtml"===e?T(t):"http://www.w3.org/2000/svg"===e&&"foreignObject"===t?"http://www.w3.org/1999/xhtml":e}function N(e,t,n){return null==t||"boolean"==typeof t||""===t?"":n||"number"!=typeof t||0===t||ta.hasOwnProperty(e)&&ta[e]?(""+t).trim():t+"px"}function z(e,t){for(var n in e=e.style,t)if(t.hasOwnProperty(n)){var r=0===n.indexOf("--"),o=N(n,t[n],r)
"float"===n&&(n="cssFloat"),r?e.setProperty(n,o):e[n]=o}}function R(e,t){if(t){if(ra[e]&&(null!=t.children||null!=t.dangerouslySetInnerHTML))throw Error(n(137,e))
if(null!=t.dangerouslySetInnerHTML){if(null!=t.children)throw Error(n(60))
if("object"!=typeof t.dangerouslySetInnerHTML||!("__html"in t.dangerouslySetInnerHTML))throw Error(n(61))}if(null!=t.style&&"object"!=typeof t.style)throw Error(n(62))}}function L(e,t){if(-1===e.indexOf("-"))return"string"==typeof t.is
switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1
default:return!0}}function M(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),3===e.nodeType?e.parentNode:e}function D(e){if(e=st(e)){if("function"!=typeof oa)throw Error(n(280))
var t=e.stateNode
t&&(t=ft(t),oa(e.stateNode,e.type,t))}}function A(e){aa?la?la.push(e):la=[e]:aa=e}function U(){if(aa){var e=aa,t=la
if(la=aa=null,D(e),t)for(e=0;e<t.length;e++)D(t[e])}}function I(){null===aa&&null===la||(sa(),U())}function F(e,t){var r=e.stateNode
if(null===r)return null
var o=ft(r)
if(null===o)return null
r=o[t]
e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(o=!("button"===(e=e.type)||"input"===e||"select"===e||"textarea"===e)),e=!o
break e
default:e=!1}if(e)return null
if(r&&"function"!=typeof r)throw Error(n(231,t,typeof r))
return r}function B(e,t,n,r,o,a,l,i,u){ga=!1,va=null,ma.apply(wa,arguments)}function q(e,t,r,o,a,l,i,u,s){if(B.apply(this,arguments),ga){if(!ga)throw Error(n(198))
var c=va
ga=!1,va=null,ya||(ya=!0,ba=c)}}function W(e){var t=e,n=e
if(e.alternate)for(;t.return;)t=t.return
else{e=t
do{0!=(1026&(t=e).flags)&&(n=t.return),e=t.return}while(e)}return 3===t.tag?n:null}function $(e){if(13===e.tag){var t=e.memoizedState
if(null===t&&null!==(e=e.alternate)&&(t=e.memoizedState),null!==t)return t.dehydrated}return null}function V(e){if(W(e)!==e)throw Error(n(188))}function G(e){if(e=function(e){var t=e.alternate
if(!t){if(null===(t=W(e)))throw Error(n(188))
return t!==e?null:e}for(var r=e,o=t;;){var a=r.return
if(null===a)break
var l=a.alternate
if(null===l){if(null!==(o=a.return)){r=o
continue}break}if(a.child===l.child){for(l=a.child;l;){if(l===r)return V(a),e
if(l===o)return V(a),t
l=l.sibling}throw Error(n(188))}if(r.return!==o.return)r=a,o=l
else{for(var i=!1,u=a.child;u;){if(u===r){i=!0,r=a,o=l
break}if(u===o){i=!0,o=a,r=l
break}u=u.sibling}if(!i){for(u=l.child;u;){if(u===r){i=!0,r=l,o=a
break}if(u===o){i=!0,o=l,r=a
break}u=u.sibling}if(!i)throw Error(n(189))}}if(r.alternate!==o)throw Error(n(190))}if(3!==r.tag)throw Error(n(188))
return r.stateNode.current===r?e:t}(e),!e)return null
for(var t=e;;){if(5===t.tag||6===t.tag)return t
if(t.child)t.child.return=t,t=t.child
else{if(t===e)break
for(;!t.sibling;){if(!t.return||t.return===e)return null
t=t.return}t.sibling.return=t.return,t=t.sibling}}return null}function Q(e,t){for(var n=e.alternate;null!==t;){if(t===e||t===n)return!0
t=t.return}return!1}function H(e,t,n,r,o){return{blockedOn:e,domEventName:t,eventSystemFlags:16|n,nativeEvent:o,targetContainers:[r]}}function K(e,t){switch(e){case"focusin":case"focusout":Da=null
break
case"dragenter":case"dragleave":Aa=null
break
case"mouseover":case"mouseout":Ua=null
break
case"pointerover":case"pointerout":Ia.delete(t.pointerId)
break
case"gotpointercapture":case"lostpointercapture":Fa.delete(t.pointerId)}}function J(e,t,n,r,o,a){return null===e||e.nativeEvent!==a?(e=H(t,n,r,o,a),null!==t&&null!==(t=st(t))&&ss(t),e):(e.eventSystemFlags|=r,t=e.targetContainers,null!==o&&-1===t.indexOf(o)&&t.push(o),e)}function Z(e){var t=ut(e.target)
if(null!==t){var n=W(t)
if(null!==n)if(13===(t=n.tag)){if(null!==(t=$(n)))return e.blockedOn=t,void fs(e.lanePriority,(function(){Pa(e.priority,(function(){cs(n)}))}))}else if(3===t&&n.stateNode.hydrate)return void(e.blockedOn=3===n.tag?n.stateNode.containerInfo:null)}e.blockedOn=null}function Y(e){if(null!==e.blockedOn)return!1
for(var t=e.targetContainers;0<t.length;){var n=ve(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent)
if(null!==n)return null!==(t=st(n))&&ss(t),e.blockedOn=n,!1
t.shift()}return!0}function X(e,t,n){Y(e)&&n.delete(t)}function ee(){for(La=!1;0<Ma.length;){var e=Ma[0]
if(null!==e.blockedOn){null!==(e=st(e.blockedOn))&&us(e)
break}for(var t=e.targetContainers;0<t.length;){var n=ve(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent)
if(null!==n){e.blockedOn=n
break}t.shift()}null===e.blockedOn&&Ma.shift()}null!==Da&&Y(Da)&&(Da=null),null!==Aa&&Y(Aa)&&(Aa=null),null!==Ua&&Y(Ua)&&(Ua=null),Ia.forEach(X),Fa.forEach(X)}function te(e,t){e.blockedOn===t&&(e.blockedOn=null,La||(La=!0,xa(Na,ee)))}function ne(e){if(0<Ma.length){te(Ma[0],e)
for(var t=1;t<Ma.length;t++){var n=Ma[t]
n.blockedOn===e&&(n.blockedOn=null)}}for(null!==Da&&te(Da,e),null!==Aa&&te(Aa,e),null!==Ua&&te(Ua,e),t=function(t){return te(t,e)},Ia.forEach(t),Fa.forEach(t),t=0;t<Ba.length;t++)(n=Ba[t]).blockedOn===e&&(n.blockedOn=null)
for(;0<Ba.length&&null===(t=Ba[0]).blockedOn;)Z(t),null===t.blockedOn&&Ba.shift()}function re(e,t){var n={}
return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}function oe(e){if($a[e])return $a[e]
if(!Wa[e])return e
var t,n=Wa[e]
for(t in n)if(n.hasOwnProperty(t)&&t in Va)return $a[e]=n[t]
return e}function ae(e,t){for(var n=0;n<e.length;n+=2){var o=e[n],a=e[n+1]
a="on"+(a[0].toUpperCase()+a.slice(1)),Za.set(o,t),Ja.set(o,a),r(a,[o])}}function le(e){if(0!=(1&e))return nl=15,1
if(0!=(2&e))return nl=14,2
if(0!=(4&e))return nl=13,4
var t=24&e
return 0!==t?(nl=12,t):0!=(32&e)?(nl=11,32):0!=(t=192&e)?(nl=10,t):0!=(256&e)?(nl=9,256):0!=(t=3584&e)?(nl=8,t):0!=(4096&e)?(nl=7,4096):0!=(t=4186112&e)?(nl=6,t):0!=(t=62914560&e)?(nl=5,t):67108864&e?(nl=4,67108864):0!=(134217728&e)?(nl=3,134217728):0!=(t=805306368&e)?(nl=2,t):0!=(1073741824&e)?(nl=1,1073741824):(nl=8,e)}function ie(e){switch(e){case 15:case 14:return 99
case 13:case 12:case 11:case 10:return 98
case 9:case 8:case 7:case 6:case 4:case 5:return 97
case 3:case 2:case 1:return 95
case 0:return 90
default:throw Error(n(358,e))}}function ue(e,t){var n=e.pendingLanes
if(0===n)return nl=0
var r=0,o=0,a=e.expiredLanes,l=e.suspendedLanes,i=e.pingedLanes
if(0!==a)r=a,o=nl=15
else if(0!=(a=134217727&n)){var u=a&~l
0!==u?(r=le(u),o=nl):0!=(i&=a)&&(r=le(i),o=nl)}else 0!=(a=n&~l)?(r=le(a),o=nl):0!==i&&(r=le(i),o=nl)
if(0===r)return 0
if(r=n&((0>(r=31-rl(r))?0:1<<r)<<1)-1,0!==t&&t!==r&&0==(t&l)){if(le(t),o<=nl)return t
nl=o}if(0!==(t=e.entangledLanes))for(e=e.entanglements,t&=r;0<t;)o=1<<(n=31-rl(t)),r|=e[n],t&=~o
return r}function se(e){return 0!=(e=-1073741825&e.pendingLanes)?e:1073741824&e?1073741824:0}function ce(e,t){switch(e){case 15:return 1
case 14:return 2
case 12:return 0===(e=fe(24&~t))?ce(10,t):e
case 10:return 0===(e=fe(192&~t))?ce(8,t):e
case 8:return 0===(e=fe(3584&~t))&&0===(e=fe(4186112&~t))&&(e=512),e
case 2:return 0===(t=fe(805306368&~t))&&(t=268435456),t}throw Error(n(358,e))}function fe(e){return e&-e}function de(e){for(var t=[],n=0;31>n;n++)t.push(e)
return t}function pe(e,t,n){e.pendingLanes|=t
var r=t-1
e.suspendedLanes&=r,e.pingedLanes&=r,(e=e.eventTimes)[t=31-rl(t)]=n}function he(e,t,n,r){fa||sa()
var o=ge,a=fa
fa=!0
try{ua(o,e,t,n,r)}finally{(fa=a)||I()}}function me(e,t,n,r){il(ll,ge.bind(null,e,t,n,r))}function ge(e,t,n,r){var o
if(ul)if((o=0==(4&t))&&0<Ma.length&&-1<qa.indexOf(e))e=H(null,e,t,n,r),Ma.push(e)
else{var a=ve(e,t,n,r)
if(null===a)o&&K(e,r)
else{if(o){if(-1<qa.indexOf(e))return e=H(a,e,t,n,r),void Ma.push(e)
if(function(e,t,n,r,o){switch(t){case"focusin":return Da=J(Da,e,t,n,r,o),!0
case"dragenter":return Aa=J(Aa,e,t,n,r,o),!0
case"mouseover":return Ua=J(Ua,e,t,n,r,o),!0
case"pointerover":var a=o.pointerId
return Ia.set(a,J(Ia.get(a)||null,e,t,n,r,o)),!0
case"gotpointercapture":return a=o.pointerId,Fa.set(a,J(Fa.get(a)||null,e,t,n,r,o)),!0}return!1}(a,e,t,n,r))return
K(e,r)}Ze(e,t,r,null,n)}}}function ve(e,t,n,r){var o=M(r)
if(null!==(o=ut(o))){var a=W(o)
if(null===a)o=null
else{var l=a.tag
if(13===l){if(null!==(o=$(a)))return o
o=null}else if(3===l){if(a.stateNode.hydrate)return 3===a.tag?a.stateNode.containerInfo:null
o=null}else a!==o&&(o=null)}}return Ze(e,t,r,o,n),null}function ye(){if(fl)return fl
var e,t,n=cl,r=n.length,o="value"in sl?sl.value:sl.textContent,a=o.length
for(e=0;e<r&&n[e]===o[e];e++);var l=r-e
for(t=1;t<=l&&n[r-t]===o[a-t];t++);return fl=o.slice(e,1<t?1-t:void 0)}function be(e){var t=e.keyCode
return"charCode"in e?0===(e=e.charCode)&&13===t&&(e=13):e=t,10===e&&(e=13),32<=e||13===e?e:0}function we(){return!0}function Ee(){return!1}function ke(e){function t(t,n,r,o,a){for(var l in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=o,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(l)&&(t=e[l],this[l]=t?t(o):o[l])
return this.isDefaultPrevented=(null!=o.defaultPrevented?o.defaultPrevented:!1===o.returnValue)?we:Ee,this.isPropagationStopped=Ee,this}return Oo(t.prototype,{preventDefault:function(){this.defaultPrevented=!0
var e=this.nativeEvent
e&&(e.preventDefault?e.preventDefault():"unknown"!=typeof e.returnValue&&(e.returnValue=!1),this.isDefaultPrevented=we)},stopPropagation:function(){var e=this.nativeEvent
e&&(e.stopPropagation?e.stopPropagation():"unknown"!=typeof e.cancelBubble&&(e.cancelBubble=!0),this.isPropagationStopped=we)},persist:function(){},isPersistent:we}),t}function Se(e){var t=this.nativeEvent
return t.getModifierState?t.getModifierState(e):!!(e=Pl[e])&&!!t[e]}function xe(e){return Se}function _e(e,t){switch(e){case"keyup":return-1!==Ml.indexOf(t.keyCode)
case"keydown":return 229!==t.keyCode
case"keypress":case"mousedown":case"focusout":return!0
default:return!1}}function Ce(e){return"object"==typeof(e=e.detail)&&"data"in e?e.data:null}function Pe(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase()
return"input"===t?!!Wl[e.type]:"textarea"===t}function Oe(e,t,n,r){A(r),0<(t=Xe(t,"onChange")).length&&(n=new pl("onChange","change",null,n,r),e.push({event:n,listeners:t}))}function Te(e){Ge(e,0)}function je(e){if(m(ct(e)))return e}function Ne(e,t){if("change"===e)return t}function ze(){$l&&($l.detachEvent("onpropertychange",Re),Vl=$l=null)}function Re(e){if("value"===e.propertyName&&je(Vl)){var t=[]
if(Oe(t,Vl,e,M(e)),e=Te,fa)e(t)
else{fa=!0
try{ia(e,t)}finally{fa=!1,I()}}}}function Le(e,t,n){"focusin"===e?(ze(),Vl=n,($l=t).attachEvent("onpropertychange",Re)):"focusout"===e&&ze()}function Me(e,t){if("selectionchange"===e||"keyup"===e||"keydown"===e)return je(Vl)}function De(e,t){if("click"===e)return je(t)}function Ae(e,t){if("input"===e||"change"===e)return je(t)}function Ue(e,t){if(Ql(e,t))return!0
if("object"!=typeof e||null===e||"object"!=typeof t||null===t)return!1
var n=Object.keys(e),r=Object.keys(t)
if(n.length!==r.length)return!1
for(r=0;r<n.length;r++)if(!Hl.call(t,n[r])||!Ql(e[n[r]],t[n[r]]))return!1
return!0}function Ie(e){for(;e&&e.firstChild;)e=e.firstChild
return e}function Fe(e,t){var n,r=Ie(e)
for(e=0;r;){if(3===r.nodeType){if(n=e+r.textContent.length,e<=t&&n>=t)return{node:r,offset:t-e}
e=n}e:{for(;r;){if(r.nextSibling){r=r.nextSibling
break e}r=r.parentNode}r=void 0}r=Ie(r)}}function Be(e,t){return!(!e||!t)&&(e===t||(!e||3!==e.nodeType)&&(t&&3===t.nodeType?Be(e,t.parentNode):"contains"in e?e.contains(t):!!e.compareDocumentPosition&&!!(16&e.compareDocumentPosition(t))))}function qe(){for(var e=window,t=g();t instanceof e.HTMLIFrameElement;){try{var n="string"==typeof t.contentWindow.location.href}catch(r){n=!1}if(!n)break
t=g((e=t.contentWindow).document)}return t}function We(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase()
return t&&("input"===t&&("text"===e.type||"search"===e.type||"tel"===e.type||"url"===e.type||"password"===e.type)||"textarea"===t||"true"===e.contentEditable)}function $e(e,t,n){var r=n.window===n?n.document:9===n.nodeType?n:n.ownerDocument
Xl||null==Jl||Jl!==g(r)||(r="selectionStart"in(r=Jl)&&We(r)?{start:r.selectionStart,end:r.selectionEnd}:{anchorNode:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection()).anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset},Yl&&Ue(Yl,r)||(Yl=r,0<(r=Xe(Zl,"onSelect")).length&&(t=new pl("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Jl)))}function Ve(e,t,n){var r=e.type||"unknown-event"
e.currentTarget=n,q(r,t,void 0,e),e.currentTarget=null}function Ge(e,t){t=0!=(4&t)
for(var n=0;n<e.length;n++){var r=e[n],o=r.event
r=r.listeners
e:{var a=void 0
if(t)for(var l=r.length-1;0<=l;l--){var i=r[l],u=i.instance,s=i.currentTarget
if(i=i.listener,u!==a&&o.isPropagationStopped())break e
Ve(o,i,s),a=u}else for(l=0;l<r.length;l++){if(u=(i=r[l]).instance,s=i.currentTarget,i=i.listener,u!==a&&o.isPropagationStopped())break e
Ve(o,i,s),a=u}}}if(ya)throw e=ba,ya=!1,ba=null,e}function Qe(e,t){var n=dt(t),r=e+"__bubble"
n.has(r)||(Je(t,e,2,!1),n.add(r))}function He(e){e[ni]||(e[ni]=!0,yo.forEach((function(t){ti.has(t)||Ke(t,!1,e,null),Ke(t,!0,e,null)})))}function Ke(e,t,n,r){var o=4<arguments.length&&void 0!==arguments[4]?arguments[4]:0,a=n
if("selectionchange"===e&&9!==n.nodeType&&(a=n.ownerDocument),null!==r&&!t&&ti.has(e)){if("scroll"!==e)return
o|=2,a=r}var l=dt(a),i=e+"__"+(t?"capture":"bubble")
l.has(i)||(t&&(o|=4),Je(a,e,o,t),l.add(i))}function Je(e,t,n,r,o){switch(void 0===(o=Za.get(t))?2:o){case 0:o=he
break
case 1:o=me
break
default:o=ge}n=o.bind(null,t,n,e),o=void 0,!pa||"touchstart"!==t&&"touchmove"!==t&&"wheel"!==t||(o=!0),r?void 0!==o?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):void 0!==o?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function Ze(e,t,n,r,o){var a=r
if(0==(1&t)&&0==(2&t)&&null!==r)e:for(;;){if(null===r)return
var l=r.tag
if(3===l||4===l){var i=r.stateNode.containerInfo
if(i===o||8===i.nodeType&&i.parentNode===o)break
if(4===l)for(l=r.return;null!==l;){var u=l.tag
if((3===u||4===u)&&((u=l.stateNode.containerInfo)===o||8===u.nodeType&&u.parentNode===o))return
l=l.return}for(;null!==i;){if(null===(l=ut(i)))return
if(5===(u=l.tag)||6===u){r=a=l
continue e}i=i.parentNode}}r=r.return}(function(e,t,n){if(da)return e(t,n)
da=!0
try{return ca(e,t,n)}finally{da=!1,I()}})((function(){var r=a,o=M(n),l=[]
e:{var i=Ja.get(e)
if(void 0!==i){var u=pl,s=e
switch(e){case"keypress":if(0===be(n))break e
case"keydown":case"keyup":u=Tl
break
case"focusin":s="focus",u=bl
break
case"focusout":s="blur",u=bl
break
case"beforeblur":case"afterblur":u=bl
break
case"click":if(2===n.button)break e
case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":u=vl
break
case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":u=yl
break
case"touchcancel":case"touchend":case"touchmove":case"touchstart":u=Nl
break
case Ga:case Qa:case Ha:u=wl
break
case Ka:u=zl
break
case"scroll":u=ml
break
case"wheel":u=Ll
break
case"copy":case"cut":case"paste":u=kl
break
case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":u=jl}var c=0!=(4&t),f=!c&&"scroll"===e,d=c?null!==i?i+"Capture":null:i
c=[]
for(var p,h=r;null!==h;){var m=(p=h).stateNode
if(5===p.tag&&null!==m&&(p=m,null!==d&&null!=(m=F(h,d))&&c.push(Ye(h,m,p))),f)break
h=h.return}0<c.length&&(i=new u(i,s,null,n,o),l.push({event:i,listeners:c}))}}if(0==(7&t)){if(u="mouseout"===e||"pointerout"===e,(!(i="mouseover"===e||"pointerover"===e)||0!=(16&t)||!(s=n.relatedTarget||n.fromElement)||!ut(s)&&!s[fi])&&(u||i)&&(i=o.window===o?o:(i=o.ownerDocument)?i.defaultView||i.parentWindow:window,u?(u=r,null!==(s=(s=n.relatedTarget||n.toElement)?ut(s):null)&&(s!==(f=W(s))||5!==s.tag&&6!==s.tag)&&(s=null)):(u=null,s=r),u!==s)){if(c=vl,m="onMouseLeave",d="onMouseEnter",h="mouse","pointerout"!==e&&"pointerover"!==e||(c=jl,m="onPointerLeave",d="onPointerEnter",h="pointer"),f=null==u?i:ct(u),p=null==s?i:ct(s),(i=new c(m,h+"leave",u,n,o)).target=f,i.relatedTarget=p,m=null,ut(o)===r&&((c=new c(d,h+"enter",s,n,o)).target=p,c.relatedTarget=f,m=c),f=m,u&&s)e:{for(d=s,h=0,p=c=u;p;p=et(p))h++
for(p=0,m=d;m;m=et(m))p++
for(;0<h-p;)c=et(c),h--
for(;0<p-h;)d=et(d),p--
for(;h--;){if(c===d||null!==d&&c===d.alternate)break e
c=et(c),d=et(d)}c=null}else c=null
null!==u&&tt(l,i,u,c,!1),null!==s&&null!==f&&tt(l,f,s,c,!0)}if("select"===(u=(i=r?ct(r):window).nodeName&&i.nodeName.toLowerCase())||"input"===u&&"file"===i.type)var g=Ne
else if(Pe(i))if(Gl)g=Ae
else{g=Me
var v=Le}else(u=i.nodeName)&&"input"===u.toLowerCase()&&("checkbox"===i.type||"radio"===i.type)&&(g=De)
switch(g&&(g=g(e,r))?Oe(l,g,n,o):(v&&v(e,i,r),"focusout"===e&&(v=i._wrapperState)&&v.controlled&&"number"===i.type&&k(i,"number",i.value)),v=r?ct(r):window,e){case"focusin":(Pe(v)||"true"===v.contentEditable)&&(Jl=v,Zl=r,Yl=null)
break
case"focusout":Yl=Zl=Jl=null
break
case"mousedown":Xl=!0
break
case"contextmenu":case"mouseup":case"dragend":Xl=!1,$e(l,n,o)
break
case"selectionchange":if(Kl)break
case"keydown":case"keyup":$e(l,n,o)}var y
if(Dl)e:{switch(e){case"compositionstart":var b="onCompositionStart"
break e
case"compositionend":b="onCompositionEnd"
break e
case"compositionupdate":b="onCompositionUpdate"
break e}b=void 0}else ql?_e(e,n)&&(b="onCompositionEnd"):"keydown"===e&&229===n.keyCode&&(b="onCompositionStart")
b&&(Il&&"ko"!==n.locale&&(ql||"onCompositionStart"!==b?"onCompositionEnd"===b&&ql&&(y=ye()):(cl="value"in(sl=o)?sl.value:sl.textContent,ql=!0)),0<(v=Xe(r,b)).length&&(b=new Sl(b,e,null,n,o),l.push({event:b,listeners:v}),(y||null!==(y=Ce(n)))&&(b.data=y))),(y=Ul?function(e,t){switch(e){case"compositionend":return Ce(t)
case"keypress":return 32!==t.which?null:(Bl=!0,Fl)
case"textInput":return(e=t.data)===Fl&&Bl?null:e
default:return null}}(e,n):function(e,t){if(ql)return"compositionend"===e||!Dl&&_e(e,t)?(e=ye(),fl=cl=sl=null,ql=!1,e):null
switch(e){case"paste":default:return null
case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char
if(t.which)return String.fromCharCode(t.which)}return null
case"compositionend":return Il&&"ko"!==t.locale?null:t.data}}(e,n))&&0<(r=Xe(r,"onBeforeInput")).length&&(o=new xl("onBeforeInput","beforeinput",null,n,o),l.push({event:o,listeners:r}),o.data=y)}Ge(l,t)}))}function Ye(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Xe(e,t){for(var n=t+"Capture",r=[];null!==e;){var o=e,a=o.stateNode
5===o.tag&&null!==a&&(o=a,null!=(a=F(e,n))&&r.unshift(Ye(e,a,o)),null!=(a=F(e,t))&&r.push(Ye(e,a,o))),e=e.return}return r}function et(e){if(null===e)return null
do{e=e.return}while(e&&5!==e.tag)
return e||null}function tt(e,t,n,r,o){for(var a=t._reactName,l=[];null!==n&&n!==r;){var i=n,u=i.alternate,s=i.stateNode
if(null!==u&&u===r)break
5===i.tag&&null!==s&&(i=s,o?null!=(u=F(n,a))&&l.unshift(Ye(n,u,i)):o||null!=(u=F(n,a))&&l.push(Ye(n,u,i))),n=n.return}0!==l.length&&e.push({event:t,listeners:l})}function nt(){}function rt(e,t){switch(e){case"button":case"input":case"select":case"textarea":return!!t.autoFocus}return!1}function ot(e,t){return"textarea"===e||"option"===e||"noscript"===e||"string"==typeof t.children||"number"==typeof t.children||"object"==typeof t.dangerouslySetInnerHTML&&null!==t.dangerouslySetInnerHTML&&null!=t.dangerouslySetInnerHTML.__html}function at(e){(1===e.nodeType||9===e.nodeType&&null!=(e=e.body))&&(e.textContent="")}function lt(e){for(;null!=e;e=e.nextSibling){var t=e.nodeType
if(1===t||3===t)break}return e}function it(e){e=e.previousSibling
for(var t=0;e;){if(8===e.nodeType){var n=e.data
if("$"===n||"$!"===n||"$?"===n){if(0===t)return e
t--}else"/$"===n&&t++}e=e.previousSibling}return null}function ut(e){var t=e[si]
if(t)return t
for(var n=e.parentNode;n;){if(t=n[fi]||n[si]){if(n=t.alternate,null!==t.child||null!==n&&null!==n.child)for(e=it(e);null!==e;){if(n=e[si])return n
e=it(e)}return t}n=(e=n).parentNode}return null}function st(e){return!(e=e[si]||e[fi])||5!==e.tag&&6!==e.tag&&13!==e.tag&&3!==e.tag?null:e}function ct(e){if(5===e.tag||6===e.tag)return e.stateNode
throw Error(n(33))}function ft(e){return e[ci]||null}function dt(e){var t=e[di]
return void 0===t&&(t=e[di]=new Set),t}function pt(e){return{current:e}}function ht(e,t){0>hi||(e.current=pi[hi],pi[hi]=null,hi--)}function mt(e,t,n){hi++,pi[hi]=e.current,e.current=t}function gt(e,t){var n=e.type.contextTypes
if(!n)return mi
var r=e.stateNode
if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext
var o,a={}
for(o in n)a[o]=t[o]
return r&&((e=e.stateNode).__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=a),a}function vt(e){return null!=(e=e.childContextTypes)}function yt(e,t,r){if(gi.current!==mi)throw Error(n(168))
mt(gi,t),mt(vi,r)}function bt(e,t,r){var o=e.stateNode
if(e=t.childContextTypes,"function"!=typeof o.getChildContext)return r
for(var a in o=o.getChildContext())if(!(a in e))throw Error(n(108,f(t)||"Unknown",a))
return Oo({},r,o)}function wt(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||mi,yi=gi.current,mt(gi,e),mt(vi,vi.current),!0}function Et(e,t,r){var o=e.stateNode
if(!o)throw Error(n(169))
r?(e=bt(e,t,yi),o.__reactInternalMemoizedMergedChildContext=e,ht(vi),ht(gi),mt(gi,e)):ht(vi),mt(vi,r)}function kt(){switch(xi()){case _i:return 99
case Ci:return 98
case Pi:return 97
case Oi:return 96
case Ti:return 95
default:throw Error(n(332))}}function St(e){switch(e){case 99:return _i
case 98:return Ci
case 97:return Pi
case 96:return Oi
case 95:return Ti
default:throw Error(n(332))}}function xt(e,t){return e=St(e),Ei(e,t)}function _t(e,t,n){return e=St(e),ki(e,t,n)}function Ct(){if(null!==Li){var e=Li
Li=null,Si(e)}Pt()}function Pt(){if(!Mi&&null!==Ri){Mi=!0
var e=0
try{var t=Ri
xt(99,(function(){for(;e<t.length;e++){var n=t[e]
do{n=n(!0)}while(null!==n)}})),Ri=null}catch(n){throw null!==Ri&&(Ri=Ri.slice(e+1)),ki(_i,Ct),n}finally{Mi=!1}}}function Ot(e,t){if(e&&e.defaultProps){for(var n in t=Oo({},t),e=e.defaultProps)void 0===t[n]&&(t[n]=e[n])
return t}return t}function Tt(){qi=Bi=Fi=null}function jt(e){var t=Ii.current
ht(Ii),e.type._context._currentValue=t}function Nt(e,t){for(;null!==e;){var n=e.alternate
if((e.childLanes&t)===t){if(null===n||(n.childLanes&t)===t)break
n.childLanes|=t}else e.childLanes|=t,null!==n&&(n.childLanes|=t)
e=e.return}}function zt(e,t){Fi=e,qi=Bi=null,null!==(e=e.dependencies)&&null!==e.firstContext&&(0!=(e.lanes&t)&&(vu=!0),e.firstContext=null)}function Rt(e,t){if(qi!==e&&!1!==t&&0!==t)if("number"==typeof t&&1073741823!==t||(qi=e,t=1073741823),t={context:e,observedBits:t,next:null},null===Bi){if(null===Fi)throw Error(n(308))
Bi=t,Fi.dependencies={lanes:0,firstContext:t,responders:null}}else Bi=Bi.next=t
return e._currentValue}function Lt(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null},effects:null}}function Mt(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Dt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function At(e,t){if(null!==(e=e.updateQueue)){var n=(e=e.shared).pending
null===n?t.next=t:(t.next=n.next,n.next=t),e.pending=t}}function Ut(e,t){var n=e.updateQueue,r=e.alternate
if(null!==r&&n===(r=r.updateQueue)){var o=null,a=null
if(null!==(n=n.firstBaseUpdate)){do{var l={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null}
null===a?o=a=l:a=a.next=l,n=n.next}while(null!==n)
null===a?o=a=t:a=a.next=t}else o=a=t
return n={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:a,shared:r.shared,effects:r.effects},void(e.updateQueue=n)}null===(e=n.lastBaseUpdate)?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function It(e,t,n,r){var o=e.updateQueue
Wi=!1
var a=o.firstBaseUpdate,l=o.lastBaseUpdate,i=o.shared.pending
if(null!==i){o.shared.pending=null
var u=i,s=u.next
u.next=null,null===l?a=s:l.next=s,l=u
var c=e.alternate
if(null!==c){var f=(c=c.updateQueue).lastBaseUpdate
f!==l&&(null===f?c.firstBaseUpdate=s:f.next=s,c.lastBaseUpdate=u)}}if(null!==a){for(f=o.baseState,l=0,c=s=u=null;;){i=a.lane
var d=a.eventTime
if((r&i)===i){null!==c&&(c=c.next={eventTime:d,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null})
e:{var p=e,h=a
switch(i=t,d=n,h.tag){case 1:if("function"==typeof(p=h.payload)){f=p.call(d,f,i)
break e}f=p
break e
case 3:p.flags=-4097&p.flags|64
case 0:if(null==(i="function"==typeof(p=h.payload)?p.call(d,f,i):p))break e
f=Oo({},f,i)
break e
case 2:Wi=!0}}null!==a.callback&&(e.flags|=32,null===(i=o.effects)?o.effects=[a]:i.push(a))}else d={eventTime:d,lane:i,tag:a.tag,payload:a.payload,callback:a.callback,next:null},null===c?(s=c=d,u=f):c=c.next=d,l|=i
if(null===(a=a.next)){if(null===(i=o.shared.pending))break
a=i.next,i.next=null,o.lastBaseUpdate=i,o.shared.pending=null}}null===c&&(u=f),o.baseState=u,o.firstBaseUpdate=s,o.lastBaseUpdate=c,Au|=l,e.lanes=l,e.memoizedState=f}}function Ft(e,t,r){if(e=t.effects,t.effects=null,null!==e)for(t=0;t<e.length;t++){var o=e[t],a=o.callback
if(null!==a){if(o.callback=null,o=r,"function"!=typeof a)throw Error(n(191,a))
a.call(o)}}}function Bt(e,t,n,r){n=null==(n=n(r,t=e.memoizedState))?t:Oo({},t,n),e.memoizedState=n,0===e.lanes&&(e.updateQueue.baseState=n)}function qt(e,t,n,r,o,a,l){return"function"==typeof(e=e.stateNode).shouldComponentUpdate?e.shouldComponentUpdate(r,a,l):!(t.prototype&&t.prototype.isPureReactComponent&&Ue(n,r)&&Ue(o,a))}function Wt(e,t,n){var r=!1,o=mi,a=t.contextType
return"object"==typeof a&&null!==a?a=Rt(a):(o=vt(t)?yi:gi.current,a=(r=null!=(r=t.contextTypes))?gt(e,o):mi),t=new t(n,a),e.memoizedState=null!==t.state&&void 0!==t.state?t.state:null,t.updater=Vi,e.stateNode=t,t._reactInternals=e,r&&((e=e.stateNode).__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=a),t}function $t(e,t,n,r){e=t.state,"function"==typeof t.componentWillReceiveProps&&t.componentWillReceiveProps(n,r),"function"==typeof t.UNSAFE_componentWillReceiveProps&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Vi.enqueueReplaceState(t,t.state,null)}function Vt(e,t,n,r){var o=e.stateNode
o.props=n,o.state=e.memoizedState,o.refs=$i,Lt(e)
var a=t.contextType
"object"==typeof a&&null!==a?o.context=Rt(a):(a=vt(t)?yi:gi.current,o.context=gt(e,a)),It(e,n,o,r),o.state=e.memoizedState,"function"==typeof(a=t.getDerivedStateFromProps)&&(Bt(e,t,a,n),o.state=e.memoizedState),"function"==typeof t.getDerivedStateFromProps||"function"==typeof o.getSnapshotBeforeUpdate||"function"!=typeof o.UNSAFE_componentWillMount&&"function"!=typeof o.componentWillMount||(t=o.state,"function"==typeof o.componentWillMount&&o.componentWillMount(),"function"==typeof o.UNSAFE_componentWillMount&&o.UNSAFE_componentWillMount(),t!==o.state&&Vi.enqueueReplaceState(o,o.state,null),It(e,n,o,r),o.state=e.memoizedState),"function"==typeof o.componentDidMount&&(e.flags|=4)}function Gt(e,t,r){if(null!==(e=r.ref)&&"function"!=typeof e&&"object"!=typeof e){if(r._owner){if(r=r._owner){if(1!==r.tag)throw Error(n(309))
var o=r.stateNode}if(!o)throw Error(n(147,e))
var a=""+e
return null!==t&&null!==t.ref&&"function"==typeof t.ref&&t.ref._stringRef===a?t.ref:(t=function(e){var t=o.refs
t===$i&&(t=o.refs={}),null===e?delete t[a]:t[a]=e},t._stringRef=a,t)}if("string"!=typeof e)throw Error(n(284))
if(!r._owner)throw Error(n(290,e))}return e}function Qt(e,t){if("textarea"!==e.type)throw Error(n(31,"[object Object]"===Object.prototype.toString.call(t)?"object with keys {"+Object.keys(t).join(", ")+"}":t))}function Ht(e){function t(t,n){if(e){var r=t.lastEffect
null!==r?(r.nextEffect=n,t.lastEffect=n):t.firstEffect=t.lastEffect=n,n.nextEffect=null,n.flags=8}}function r(n,r){if(!e)return null
for(;null!==r;)t(n,r),r=r.sibling
return null}function o(e,t){for(e=new Map;null!==t;)null!==t.key?e.set(t.key,t):e.set(t.index,t),t=t.sibling
return e}function a(e,t){return(e=eo(e,t)).index=0,e.sibling=null,e}function l(t,n,r){return t.index=r,e?null!==(r=t.alternate)?(r=r.index)<n?(t.flags=2,n):r:(t.flags=2,n):n}function u(t){return e&&null===t.alternate&&(t.flags=2),t}function s(e,t,n,r){return null===t||6!==t.tag?((t=oo(n,e.mode,r)).return=e,t):((t=a(t,n)).return=e,t)}function c(e,t,n,r){return null!==t&&t.elementType===n.type?((r=a(t,n.props)).ref=Gt(e,t,n),r.return=e,r):((r=to(n.type,n.key,n.props,null,e.mode,r)).ref=Gt(e,t,n),r.return=e,r)}function d(e,t,n,r){return null===t||4!==t.tag||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?((t=ao(n,e.mode,r)).return=e,t):((t=a(t,n.children||[])).return=e,t)}function p(e,t,n,r,o){return null===t||7!==t.tag?((t=no(n,e.mode,r,o)).return=e,t):((t=a(t,n)).return=e,t)}function h(e,t,n){if("string"==typeof t||"number"==typeof t)return(t=oo(""+t,e.mode,n)).return=e,t
if("object"==typeof t&&null!==t){switch(t.$$typeof){case jo:return(n=to(t.type,t.key,t.props,null,e.mode,n)).ref=Gt(e,null,t),n.return=e,n
case No:return(t=ao(t,e.mode,n)).return=e,t}if(Gi(t)||i(t))return(t=no(t,e.mode,n,null)).return=e,t
Qt(e,t)}return null}function m(e,t,n,r){var o=null!==t?t.key:null
if("string"==typeof n||"number"==typeof n)return null!==o?null:s(e,t,""+n,r)
if("object"==typeof n&&null!==n){switch(n.$$typeof){case jo:return n.key===o?n.type===zo?p(e,t,n.props.children,r,o):c(e,t,n,r):null
case No:return n.key===o?d(e,t,n,r):null}if(Gi(n)||i(n))return null!==o?null:p(e,t,n,r,null)
Qt(e,n)}return null}function g(e,t,n,r,o){if("string"==typeof r||"number"==typeof r)return s(t,e=e.get(n)||null,""+r,o)
if("object"==typeof r&&null!==r){switch(r.$$typeof){case jo:return e=e.get(null===r.key?n:r.key)||null,r.type===zo?p(t,e,r.props.children,o,r.key):c(t,e,r,o)
case No:return d(t,e=e.get(null===r.key?n:r.key)||null,r,o)}if(Gi(r)||i(r))return p(t,e=e.get(n)||null,r,o,null)
Qt(t,r)}return null}function v(n,a,i,u){for(var s=null,c=null,f=a,d=a=0,p=null;null!==f&&d<i.length;d++){f.index>d?(p=f,f=null):p=f.sibling
var v=m(n,f,i[d],u)
if(null===v){null===f&&(f=p)
break}e&&f&&null===v.alternate&&t(n,f),a=l(v,a,d),null===c?s=v:c.sibling=v,c=v,f=p}if(d===i.length)return r(n,f),s
if(null===f){for(;d<i.length;d++)null!==(f=h(n,i[d],u))&&(a=l(f,a,d),null===c?s=f:c.sibling=f,c=f)
return s}for(f=o(n,f);d<i.length;d++)null!==(p=g(f,n,d,i[d],u))&&(e&&null!==p.alternate&&f.delete(null===p.key?d:p.key),a=l(p,a,d),null===c?s=p:c.sibling=p,c=p)
return e&&f.forEach((function(e){return t(n,e)})),s}function y(a,u,s,c){var f=i(s)
if("function"!=typeof f)throw Error(n(150))
if(null==(s=f.call(s)))throw Error(n(151))
for(var d=f=null,p=u,v=u=0,y=null,b=s.next();null!==p&&!b.done;v++,b=s.next()){p.index>v?(y=p,p=null):y=p.sibling
var w=m(a,p,b.value,c)
if(null===w){null===p&&(p=y)
break}e&&p&&null===w.alternate&&t(a,p),u=l(w,u,v),null===d?f=w:d.sibling=w,d=w,p=y}if(b.done)return r(a,p),f
if(null===p){for(;!b.done;v++,b=s.next())null!==(b=h(a,b.value,c))&&(u=l(b,u,v),null===d?f=b:d.sibling=b,d=b)
return f}for(p=o(a,p);!b.done;v++,b=s.next())null!==(b=g(p,a,v,b.value,c))&&(e&&null!==b.alternate&&p.delete(null===b.key?v:b.key),u=l(b,u,v),null===d?f=b:d.sibling=b,d=b)
return e&&p.forEach((function(e){return t(a,e)})),f}return function(e,o,l,s){var c="object"==typeof l&&null!==l&&l.type===zo&&null===l.key
c&&(l=l.props.children)
var d="object"==typeof l&&null!==l
if(d)switch(l.$$typeof){case jo:e:{for(d=l.key,c=o;null!==c;){if(c.key===d){if(7===c.tag){if(l.type===zo){r(e,c.sibling),(o=a(c,l.props.children)).return=e,e=o
break e}}else if(c.elementType===l.type){r(e,c.sibling),(o=a(c,l.props)).ref=Gt(e,c,l),o.return=e,e=o
break e}r(e,c)
break}t(e,c),c=c.sibling}l.type===zo?((o=no(l.props.children,e.mode,s,l.key)).return=e,e=o):((s=to(l.type,l.key,l.props,null,e.mode,s)).ref=Gt(e,o,l),s.return=e,e=s)}return u(e)
case No:e:{for(c=l.key;null!==o;){if(o.key===c){if(4===o.tag&&o.stateNode.containerInfo===l.containerInfo&&o.stateNode.implementation===l.implementation){r(e,o.sibling),(o=a(o,l.children||[])).return=e,e=o
break e}r(e,o)
break}t(e,o),o=o.sibling}(o=ao(l,e.mode,s)).return=e,e=o}return u(e)}if("string"==typeof l||"number"==typeof l)return l=""+l,null!==o&&6===o.tag?(r(e,o.sibling),(o=a(o,l)).return=e,e=o):(r(e,o),(o=oo(l,e.mode,s)).return=e,e=o),u(e)
if(Gi(l))return v(e,o,l,s)
if(i(l))return y(e,o,l,s)
if(d&&Qt(e,l),void 0===l&&!c)switch(e.tag){case 1:case 22:case 0:case 11:case 15:throw Error(n(152,f(e.type)||"Component"))}return r(e,o)}}function Kt(e){if(e===Ki)throw Error(n(174))
return e}function Jt(e,t){switch(mt(Yi,t),mt(Zi,e),mt(Ji,Ki),e=t.nodeType){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:j(null,"")
break
default:t=j(t=(e=8===e?t.parentNode:t).namespaceURI||null,e=e.tagName)}ht(Ji),mt(Ji,t)}function Zt(e){ht(Ji),ht(Zi),ht(Yi)}function Yt(e){Kt(Yi.current)
var t=Kt(Ji.current),n=j(t,e.type)
t!==n&&(mt(Zi,e),mt(Ji,n))}function Xt(e){Zi.current===e&&(ht(Ji),ht(Zi))}function en(e){for(var t=e;null!==t;){if(13===t.tag){var n=t.memoizedState
if(null!==n&&(null===(n=n.dehydrated)||"$?"===n.data||"$!"===n.data))return t}else if(19===t.tag&&void 0!==t.memoizedProps.revealOrder){if(0!=(64&t.flags))return t}else if(null!==t.child){t.child.return=t,t=t.child
continue}if(t===e)break
for(;null===t.sibling;){if(null===t.return||t.return===e)return null
t=t.return}t.sibling.return=t.return,t=t.sibling}return null}function tn(e,t){var n=is(5,null,null,0)
n.elementType="DELETED",n.type="DELETED",n.stateNode=t,n.return=e,n.flags=8,null!==e.lastEffect?(e.lastEffect.nextEffect=n,e.lastEffect=n):e.firstEffect=e.lastEffect=n}function nn(e,t){switch(e.tag){case 5:var n=e.type
return null!==(t=1!==t.nodeType||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t)&&(e.stateNode=t,!0)
case 6:return null!==(t=""===e.pendingProps||3!==t.nodeType?null:t)&&(e.stateNode=t,!0)
default:return!1}}function rn(e){if(nu){var t=tu
if(t){var n=t
if(!nn(e,t)){if(!(t=lt(n.nextSibling))||!nn(e,t))return e.flags=-1025&e.flags|2,nu=!1,void(eu=e)
tn(eu,n)}eu=e,tu=lt(t.firstChild)}else e.flags=-1025&e.flags|2,nu=!1,eu=e}}function on(e){for(e=e.return;null!==e&&5!==e.tag&&3!==e.tag&&13!==e.tag;)e=e.return
eu=e}function an(e){if(e!==eu)return!1
if(!nu)return on(e),nu=!0,!1
var t=e.type
if(5!==e.tag||"head"!==t&&"body"!==t&&!ot(t,e.memoizedProps))for(t=tu;t;)tn(e,t),t=lt(t.nextSibling)
if(on(e),13===e.tag){if(!(e=null!==(e=e.memoizedState)?e.dehydrated:null))throw Error(n(317))
e:{for(e=e.nextSibling,t=0;e;){if(8===e.nodeType){var r=e.data
if("/$"===r){if(0===t){tu=lt(e.nextSibling)
break e}t--}else"$"!==r&&"$!"!==r&&"$?"!==r||t++}e=e.nextSibling}tu=null}}else tu=eu?lt(e.stateNode.nextSibling):null
return!0}function ln(){tu=eu=null,nu=!1}function un(){for(var e=0;e<ru.length;e++)ru[e]._workInProgressVersionPrimary=null
ru.length=0}function sn(){throw Error(n(321))}function cn(e,t){if(null===t)return!1
for(var n=0;n<t.length&&n<e.length;n++)if(!Ql(e[n],t[n]))return!1
return!0}function fn(e,t,r,o,a,l){if(lu=l,iu=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,ou.current=null===e||null===e.memoizedState?pu:hu,e=r(o,a),fu){l=0
do{if(fu=!1,!(25>l))throw Error(n(301))
l+=1,su=uu=null,t.updateQueue=null,ou.current=mu,e=r(o,a)}while(fu)}if(ou.current=du,t=null!==uu&&null!==uu.next,lu=0,su=uu=iu=null,cu=!1,t)throw Error(n(300))
return e}function dn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null}
return null===su?iu.memoizedState=su=e:su=su.next=e,su}function pn(){if(null===uu){var e=iu.alternate
e=null!==e?e.memoizedState:null}else e=uu.next
var t=null===su?iu.memoizedState:su.next
if(null!==t)su=t,uu=e
else{if(null===e)throw Error(n(310))
e={memoizedState:(uu=e).memoizedState,baseState:uu.baseState,baseQueue:uu.baseQueue,queue:uu.queue,next:null},null===su?iu.memoizedState=su=e:su=su.next=e}return su}function hn(e,t){return"function"==typeof t?t(e):t}function mn(e,t,r){if(null===(r=(t=pn()).queue))throw Error(n(311))
r.lastRenderedReducer=e
var o=uu,a=o.baseQueue,l=r.pending
if(null!==l){if(null!==a){var i=a.next
a.next=l.next,l.next=i}o.baseQueue=a=l,r.pending=null}if(null!==a){a=a.next,o=o.baseState
var u=i=l=null,s=a
do{var c=s.lane
if((lu&c)===c)null!==u&&(u=u.next={lane:0,action:s.action,eagerReducer:s.eagerReducer,eagerState:s.eagerState,next:null}),o=s.eagerReducer===e?s.eagerState:e(o,s.action)
else{var f={lane:c,action:s.action,eagerReducer:s.eagerReducer,eagerState:s.eagerState,next:null}
null===u?(i=u=f,l=o):u=u.next=f,iu.lanes|=c,Au|=c}s=s.next}while(null!==s&&s!==a)
null===u?l=o:u.next=i,Ql(o,t.memoizedState)||(vu=!0),t.memoizedState=o,t.baseState=l,t.baseQueue=u,r.lastRenderedState=o}return[t.memoizedState,r.dispatch]}function gn(e,t,r){if(null===(r=(t=pn()).queue))throw Error(n(311))
r.lastRenderedReducer=e
var o=r.dispatch,a=r.pending,l=t.memoizedState
if(null!==a){r.pending=null
var i=a=a.next
do{l=e(l,i.action),i=i.next}while(i!==a)
Ql(l,t.memoizedState)||(vu=!0),t.memoizedState=l,null===t.baseQueue&&(t.baseState=l),r.lastRenderedState=l}return[l,o]}function vn(e,t,r){var o=t._getVersion
o=o(t._source)
var a=t._workInProgressVersionPrimary
if(null!==a?e=a===o:(e=e.mutableReadLanes,(e=(lu&e)===e)&&(t._workInProgressVersionPrimary=o,ru.push(t))),e)return r(t._source)
throw ru.push(t),Error(n(350))}function yn(e,t,r,o){var a=Tu
if(null===a)throw Error(n(349))
var l=t._getVersion,i=l(t._source),u=ou.current,s=u.useState((function(){return vn(a,t,r)})),c=s[1],f=s[0]
s=su
var d=e.memoizedState,p=d.refs,h=p.getSnapshot,m=d.source
d=d.subscribe
var g=iu
return e.memoizedState={refs:p,source:t,subscribe:o},u.useEffect((function(){p.getSnapshot=r,p.setSnapshot=c
var e=l(t._source)
if(!Ql(i,e)){e=r(t._source),Ql(f,e)||(c(e),e=Sr(g),a.mutableReadLanes|=e&a.pendingLanes),e=a.mutableReadLanes,a.entangledLanes|=e
for(var n=a.entanglements,o=e;0<o;){var u=31-rl(o),s=1<<u
n[u]|=e,o&=~s}}}),[r,t,o]),u.useEffect((function(){return o(t._source,(function(){var e=p.getSnapshot,n=p.setSnapshot
try{n(e(t._source))
var r=Sr(g)
a.mutableReadLanes|=r&a.pendingLanes}catch(o){n((function(){throw o}))}}))}),[t,o]),Ql(h,r)&&Ql(m,t)&&Ql(d,o)||((e={pending:null,dispatch:null,lastRenderedReducer:hn,lastRenderedState:f}).dispatch=c=Mn.bind(null,iu,e),s.queue=e,s.baseQueue=null,f=vn(a,t,r),s.memoizedState=s.baseState=f),f}function bn(e,t,n){return yn(pn(),e,t,n)}function wn(e){var t=dn()
return"function"==typeof e&&(e=e()),t.memoizedState=t.baseState=e,e=(e=t.queue={pending:null,dispatch:null,lastRenderedReducer:hn,lastRenderedState:e}).dispatch=Mn.bind(null,iu,e),[t.memoizedState,e]}function En(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},null===(t=iu.updateQueue)?(t={lastEffect:null},iu.updateQueue=t,t.lastEffect=e.next=e):null===(n=t.lastEffect)?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function kn(e){return e={current:e},dn().memoizedState=e}function Sn(e){return pn().memoizedState}function xn(e,t,n,r){var o=dn()
iu.flags|=e,o.memoizedState=En(1|t,n,void 0,void 0===r?null:r)}function _n(e,t,n,r){var o=pn()
r=void 0===r?null:r
var a=void 0
if(null!==uu){var l=uu.memoizedState
if(a=l.destroy,null!==r&&cn(r,l.deps))return void En(t,n,a,r)}iu.flags|=e,o.memoizedState=En(1|t,n,a,r)}function Cn(e,t){return xn(516,4,e,t)}function Pn(e,t){return _n(516,4,e,t)}function On(e,t){return _n(4,2,e,t)}function Tn(e,t){return"function"==typeof t?(e=e(),t(e),function(){t(null)}):null!=t?(e=e(),t.current=e,function(){t.current=null}):void 0}function jn(e,t,n){return n=null!=n?n.concat([e]):null,_n(4,2,Tn.bind(null,t,e),n)}function Nn(e,t){}function zn(e,t){var n=pn()
t=void 0===t?null:t
var r=n.memoizedState
return null!==r&&null!==t&&cn(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Rn(e,t){var n=pn()
t=void 0===t?null:t
var r=n.memoizedState
return null!==r&&null!==t&&cn(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Ln(e,t){var n=kt()
xt(98>n?98:n,(function(){e(!0)})),xt(97<n?97:n,(function(){var n=au.transition
au.transition=1
try{e(!1),t()}finally{au.transition=n}}))}function Mn(e,t,n){var r=kr(),o=Sr(e),a={lane:o,action:n,eagerReducer:null,eagerState:null,next:null},l=t.pending
if(null===l?a.next=a:(a.next=l.next,l.next=a),t.pending=a,l=e.alternate,e===iu||null!==l&&l===iu)fu=cu=!0
else{if(0===e.lanes&&(null===l||0===l.lanes)&&null!==(l=t.lastRenderedReducer))try{var i=t.lastRenderedState,u=l(i,n)
if(a.eagerReducer=l,a.eagerState=u,Ql(u,i))return}catch(s){}xr(e,o,r)}}function Dn(e,t,n,r){t.child=null===e?Hi(t,null,n,r):Qi(t,e.child,n,r)}function An(e,t,n,r,o){n=n.render
var a=t.ref
return zt(t,o),r=fn(e,t,n,r,a,o),null===e||vu?(t.flags|=1,Dn(e,t,r,o),t.child):(t.updateQueue=e.updateQueue,t.flags&=-517,e.lanes&=~o,Xn(e,t,o))}function Un(e,t,n,r,o,a){if(null===e){var l=n.type
return"function"!=typeof l||Xr(l)||void 0!==l.defaultProps||null!==n.compare||void 0!==n.defaultProps?((e=to(n.type,null,r,t,t.mode,a)).ref=t.ref,e.return=t,t.child=e):(t.tag=15,t.type=l,In(e,t,l,r,o,a))}return l=e.child,0==(o&a)&&(o=l.memoizedProps,(n=null!==(n=n.compare)?n:Ue)(o,r)&&e.ref===t.ref)?Xn(e,t,a):(t.flags|=1,(e=eo(l,r)).ref=t.ref,e.return=t,t.child=e)}function In(e,t,n,r,o,a){if(null!==e&&Ue(e.memoizedProps,r)&&e.ref===t.ref){if(vu=!1,0==(a&o))return t.lanes=e.lanes,Xn(e,t,a)
0!=(16384&e.flags)&&(vu=!0)}return qn(e,t,n,r,a)}function Fn(e,t,n){var r=t.pendingProps,o=r.children,a=null!==e?e.memoizedState:null
if("hidden"===r.mode||"unstable-defer-without-hiding"===r.mode)if(0==(4&t.mode))t.memoizedState={baseLanes:0},zr(0,n)
else{if(0==(1073741824&n))return e=null!==a?a.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e},zr(0,e),null
t.memoizedState={baseLanes:0},zr(0,null!==a?a.baseLanes:n)}else null!==a?(r=a.baseLanes|n,t.memoizedState=null):r=n,zr(0,r)
return Dn(e,t,o,n),t.child}function Bn(e,t){var n=t.ref;(null===e&&null!==n||null!==e&&e.ref!==n)&&(t.flags|=128)}function qn(e,t,n,r,o){var a=vt(n)?yi:gi.current
return a=gt(t,a),zt(t,o),n=fn(e,t,n,r,a,o),null===e||vu?(t.flags|=1,Dn(e,t,n,o),t.child):(t.updateQueue=e.updateQueue,t.flags&=-517,e.lanes&=~o,Xn(e,t,o))}function Wn(e,t,n,r,o){if(vt(n)){var a=!0
wt(t)}else a=!1
if(zt(t,o),null===t.stateNode)null!==e&&(e.alternate=null,t.alternate=null,t.flags|=2),Wt(t,n,r),Vt(t,n,r,o),r=!0
else if(null===e){var l=t.stateNode,i=t.memoizedProps
l.props=i
var u=l.context,s=n.contextType
s="object"==typeof s&&null!==s?Rt(s):gt(t,s=vt(n)?yi:gi.current)
var c=n.getDerivedStateFromProps,f="function"==typeof c||"function"==typeof l.getSnapshotBeforeUpdate
f||"function"!=typeof l.UNSAFE_componentWillReceiveProps&&"function"!=typeof l.componentWillReceiveProps||(i!==r||u!==s)&&$t(t,l,r,s),Wi=!1
var d=t.memoizedState
l.state=d,It(t,r,l,o),u=t.memoizedState,i!==r||d!==u||vi.current||Wi?("function"==typeof c&&(Bt(t,n,c,r),u=t.memoizedState),(i=Wi||qt(t,n,i,r,d,u,s))?(f||"function"!=typeof l.UNSAFE_componentWillMount&&"function"!=typeof l.componentWillMount||("function"==typeof l.componentWillMount&&l.componentWillMount(),"function"==typeof l.UNSAFE_componentWillMount&&l.UNSAFE_componentWillMount()),"function"==typeof l.componentDidMount&&(t.flags|=4)):("function"==typeof l.componentDidMount&&(t.flags|=4),t.memoizedProps=r,t.memoizedState=u),l.props=r,l.state=u,l.context=s,r=i):("function"==typeof l.componentDidMount&&(t.flags|=4),r=!1)}else{l=t.stateNode,Mt(e,t),i=t.memoizedProps,s=t.type===t.elementType?i:Ot(t.type,i),l.props=s,f=t.pendingProps,d=l.context,u="object"==typeof(u=n.contextType)&&null!==u?Rt(u):gt(t,u=vt(n)?yi:gi.current)
var p=n.getDerivedStateFromProps;(c="function"==typeof p||"function"==typeof l.getSnapshotBeforeUpdate)||"function"!=typeof l.UNSAFE_componentWillReceiveProps&&"function"!=typeof l.componentWillReceiveProps||(i!==f||d!==u)&&$t(t,l,r,u),Wi=!1,d=t.memoizedState,l.state=d,It(t,r,l,o)
var h=t.memoizedState
i!==f||d!==h||vi.current||Wi?("function"==typeof p&&(Bt(t,n,p,r),h=t.memoizedState),(s=Wi||qt(t,n,s,r,d,h,u))?(c||"function"!=typeof l.UNSAFE_componentWillUpdate&&"function"!=typeof l.componentWillUpdate||("function"==typeof l.componentWillUpdate&&l.componentWillUpdate(r,h,u),"function"==typeof l.UNSAFE_componentWillUpdate&&l.UNSAFE_componentWillUpdate(r,h,u)),"function"==typeof l.componentDidUpdate&&(t.flags|=4),"function"==typeof l.getSnapshotBeforeUpdate&&(t.flags|=256)):("function"!=typeof l.componentDidUpdate||i===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),"function"!=typeof l.getSnapshotBeforeUpdate||i===e.memoizedProps&&d===e.memoizedState||(t.flags|=256),t.memoizedProps=r,t.memoizedState=h),l.props=r,l.state=h,l.context=u,r=s):("function"!=typeof l.componentDidUpdate||i===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),"function"!=typeof l.getSnapshotBeforeUpdate||i===e.memoizedProps&&d===e.memoizedState||(t.flags|=256),r=!1)}return $n(e,t,n,r,a,o)}function $n(e,t,n,r,o,a){Bn(e,t)
var l=0!=(64&t.flags)
if(!r&&!l)return o&&Et(t,n,!1),Xn(e,t,a)
r=t.stateNode,gu.current=t
var i=l&&"function"!=typeof n.getDerivedStateFromError?null:r.render()
return t.flags|=1,null!==e&&l?(t.child=Qi(t,e.child,null,a),t.child=Qi(t,null,i,a)):Dn(e,t,i,a),t.memoizedState=r.state,o&&Et(t,n,!0),t.child}function Vn(e){var t=e.stateNode
t.pendingContext?yt(0,t.pendingContext,t.pendingContext!==t.context):t.context&&yt(0,t.context,!1),Jt(e,t.containerInfo)}function Gn(e,t,n){var r,o=t.pendingProps,a=Xi.current,l=!1
return(r=0!=(64&t.flags))||(r=(null===e||null!==e.memoizedState)&&0!=(2&a)),r?(l=!0,t.flags&=-65):null!==e&&null===e.memoizedState||void 0===o.fallback||!0===o.unstable_avoidThisFallback||(a|=1),mt(Xi,1&a),null===e?(void 0!==o.fallback&&rn(t),e=o.children,a=o.fallback,l?(e=Qn(t,e,a,n),t.child.memoizedState={baseLanes:n},t.memoizedState=yu,e):"number"==typeof o.unstable_expectedLoadTime?(e=Qn(t,e,a,n),t.child.memoizedState={baseLanes:n},t.memoizedState=yu,t.lanes=33554432,e):((n=ro({mode:"visible",children:e},t.mode,n,null)).return=t,t.child=n)):(e.memoizedState,l?(o=Kn(e,t,o.children,o.fallback,n),l=t.child,a=e.child.memoizedState,l.memoizedState=null===a?{baseLanes:n}:{baseLanes:a.baseLanes|n},l.childLanes=e.childLanes&~n,t.memoizedState=yu,o):(n=Hn(e,t,o.children,n),t.memoizedState=null,n))}function Qn(e,t,n,r){var o=e.mode,a=e.child
return t={mode:"hidden",children:t},0==(2&o)&&null!==a?(a.childLanes=0,a.pendingProps=t):a=ro(t,o,0,null),n=no(n,o,r,null),a.return=e,n.return=e,a.sibling=n,e.child=a,n}function Hn(e,t,n,r){var o=e.child
return e=o.sibling,n=eo(o,{mode:"visible",children:n}),0==(2&t.mode)&&(n.lanes=r),n.return=t,n.sibling=null,null!==e&&(e.nextEffect=null,e.flags=8,t.firstEffect=t.lastEffect=e),t.child=n}function Kn(e,t,n,r,o){var a=t.mode,l=e.child
e=l.sibling
var i={mode:"hidden",children:n}
return 0==(2&a)&&t.child!==l?((n=t.child).childLanes=0,n.pendingProps=i,null!==(l=n.lastEffect)?(t.firstEffect=n.firstEffect,t.lastEffect=l,l.nextEffect=null):t.firstEffect=t.lastEffect=null):n=eo(l,i),null!==e?r=eo(e,r):(r=no(r,a,o,null)).flags|=2,r.return=t,n.return=t,n.sibling=r,t.child=n,r}function Jn(e,t){e.lanes|=t
var n=e.alternate
null!==n&&(n.lanes|=t),Nt(e.return,t)}function Zn(e,t,n,r,o,a){var l=e.memoizedState
null===l?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:o,lastEffect:a}:(l.isBackwards=t,l.rendering=null,l.renderingStartTime=0,l.last=r,l.tail=n,l.tailMode=o,l.lastEffect=a)}function Yn(e,t,n){var r=t.pendingProps,o=r.revealOrder,a=r.tail
if(Dn(e,t,r.children,n),0!=(2&(r=Xi.current)))r=1&r|2,t.flags|=64
else{if(null!==e&&0!=(64&e.flags))e:for(e=t.child;null!==e;){if(13===e.tag)null!==e.memoizedState&&Jn(e,n)
else if(19===e.tag)Jn(e,n)
else if(null!==e.child){e.child.return=e,e=e.child
continue}if(e===t)break e
for(;null===e.sibling;){if(null===e.return||e.return===t)break e
e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(mt(Xi,r),0==(2&t.mode))t.memoizedState=null
else switch(o){case"forwards":for(n=t.child,o=null;null!==n;)null!==(e=n.alternate)&&null===en(e)&&(o=n),n=n.sibling
null===(n=o)?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),Zn(t,!1,o,n,a,t.lastEffect)
break
case"backwards":for(n=null,o=t.child,t.child=null;null!==o;){if(null!==(e=o.alternate)&&null===en(e)){t.child=o
break}e=o.sibling,o.sibling=n,n=o,o=e}Zn(t,!0,n,null,a,t.lastEffect)
break
case"together":Zn(t,!1,null,null,void 0,t.lastEffect)
break
default:t.memoizedState=null}return t.child}function Xn(e,t,r){if(null!==e&&(t.dependencies=e.dependencies),Au|=t.lanes,0!=(r&t.childLanes)){if(null!==e&&t.child!==e.child)throw Error(n(153))
if(null!==t.child){for(r=eo(e=t.child,e.pendingProps),t.child=r,r.return=t;null!==e.sibling;)e=e.sibling,(r=r.sibling=eo(e,e.pendingProps)).return=t
r.sibling=null}return t.child}return null}function er(e,t){if(!nu)switch(e.tailMode){case"hidden":t=e.tail
for(var n=null;null!==t;)null!==t.alternate&&(n=t),t=t.sibling
null===n?e.tail=null:n.sibling=null
break
case"collapsed":n=e.tail
for(var r=null;null!==n;)null!==n.alternate&&(r=n),n=n.sibling
null===r?t||null===e.tail?e.tail=null:e.tail.sibling=null:r.sibling=null}}function tr(e,t,r){var o=t.pendingProps
switch(t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return null
case 1:case 17:return vt(t.type)&&(ht(vi),ht(gi)),null
case 3:return Zt(),ht(vi),ht(gi),un(),(o=t.stateNode).pendingContext&&(o.context=o.pendingContext,o.pendingContext=null),null!==e&&null!==e.child||(an(t)?t.flags|=4:o.hydrate||(t.flags|=256)),wu(t),null
case 5:Xt(t)
var a=Kt(Yi.current)
if(r=t.type,null!==e&&null!=t.stateNode)Eu(e,t,r,o,a),e.ref!==t.ref&&(t.flags|=128)
else{if(!o){if(null===t.stateNode)throw Error(n(166))
return null}if(e=Kt(Ji.current),an(t)){o=t.stateNode,r=t.type
var i=t.memoizedProps
switch(o[si]=t,o[ci]=i,r){case"dialog":Qe("cancel",o),Qe("close",o)
break
case"iframe":case"object":case"embed":Qe("load",o)
break
case"video":case"audio":for(e=0;e<ei.length;e++)Qe(ei[e],o)
break
case"source":Qe("error",o)
break
case"img":case"image":case"link":Qe("error",o),Qe("load",o)
break
case"details":Qe("toggle",o)
break
case"input":y(o,i),Qe("invalid",o)
break
case"select":o._wrapperState={wasMultiple:!!i.multiple},Qe("invalid",o)
break
case"textarea":C(o,i),Qe("invalid",o)}for(var u in R(r,i),e=null,i)i.hasOwnProperty(u)&&(a=i[u],"children"===u?"string"==typeof a?o.textContent!==a&&(e=["children",a]):"number"==typeof a&&o.textContent!==""+a&&(e=["children",""+a]):bo.hasOwnProperty(u)&&null!=a&&"onScroll"===u&&Qe("scroll",o))
switch(r){case"input":h(o),E(o,i,!0)
break
case"textarea":h(o),O(o)
break
case"select":case"option":break
default:"function"==typeof i.onClick&&(o.onclick=nt)}o=e,t.updateQueue=o,null!==o&&(t.flags|=4)}else{switch(u=9===a.nodeType?a:a.ownerDocument,"http://www.w3.org/1999/xhtml"===e&&(e=T(r)),"http://www.w3.org/1999/xhtml"===e?"script"===r?((e=u.createElement("div")).innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):"string"==typeof o.is?e=u.createElement(r,{is:o.is}):(e=u.createElement(r),"select"===r&&(u=e,o.multiple?u.multiple=!0:o.size&&(u.size=o.size))):e=u.createElementNS(e,r),e[si]=t,e[ci]=o,bu(e,t,!1,!1),t.stateNode=e,u=L(r,o),r){case"dialog":Qe("cancel",e),Qe("close",e),a=o
break
case"iframe":case"object":case"embed":Qe("load",e),a=o
break
case"video":case"audio":for(a=0;a<ei.length;a++)Qe(ei[a],e)
a=o
break
case"source":Qe("error",e),a=o
break
case"img":case"image":case"link":Qe("error",e),Qe("load",e),a=o
break
case"details":Qe("toggle",e),a=o
break
case"input":y(e,o),a=v(e,o),Qe("invalid",e)
break
case"option":a=S(e,o)
break
case"select":e._wrapperState={wasMultiple:!!o.multiple},a=Oo({},o,{value:void 0}),Qe("invalid",e)
break
case"textarea":C(e,o),a=_(e,o),Qe("invalid",e)
break
default:a=o}R(r,a)
var s=a
for(i in s)if(s.hasOwnProperty(i)){var c=s[i]
"style"===i?z(e,c):"dangerouslySetInnerHTML"===i?null!=(c=c?c.__html:void 0)&&Xo(e,c):"children"===i?"string"==typeof c?("textarea"!==r||""!==c)&&ea(e,c):"number"==typeof c&&ea(e,""+c):"suppressContentEditableWarning"!==i&&"suppressHydrationWarning"!==i&&"autoFocus"!==i&&(bo.hasOwnProperty(i)?null!=c&&"onScroll"===i&&Qe("scroll",e):null!=c&&l(e,i,c,u))}switch(r){case"input":h(e),E(e,o,!1)
break
case"textarea":h(e),O(e)
break
case"option":null!=o.value&&e.setAttribute("value",""+d(o.value))
break
case"select":e.multiple=!!o.multiple,null!=(i=o.value)?x(e,!!o.multiple,i,!1):null!=o.defaultValue&&x(e,!!o.multiple,o.defaultValue,!0)
break
default:"function"==typeof a.onClick&&(e.onclick=nt)}rt(r,o)&&(t.flags|=4)}null!==t.ref&&(t.flags|=128)}return null
case 6:if(e&&null!=t.stateNode)ku(e,t,e.memoizedProps,o)
else{if("string"!=typeof o&&null===t.stateNode)throw Error(n(166))
r=Kt(Yi.current),Kt(Ji.current),an(t)?(o=t.stateNode,r=t.memoizedProps,o[si]=t,o.nodeValue!==r&&(t.flags|=4)):((o=(9===r.nodeType?r:r.ownerDocument).createTextNode(o))[si]=t,t.stateNode=o)}return null
case 13:return ht(Xi),o=t.memoizedState,0!=(64&t.flags)?(t.lanes=r,t):(o=null!==o,r=!1,null===e?void 0!==t.memoizedProps.fallback&&an(t):r=null!==e.memoizedState,o&&!r&&0!=(2&t.mode)&&(null===e&&!0!==t.memoizedProps.unstable_avoidThisFallback||0!=(1&Xi.current)?0===Lu&&(Lu=3):(0!==Lu&&3!==Lu||(Lu=4),null===Tu||0==(134217727&Au)&&0==(134217727&Uu)||Or(Tu,Nu))),(o||r)&&(t.flags|=4),null)
case 4:return Zt(),wu(t),null===e&&He(t.stateNode.containerInfo),null
case 10:return jt(t),null
case 19:if(ht(Xi),null===(o=t.memoizedState))return null
if(i=0!=(64&t.flags),null===(u=o.rendering))if(i)er(o,!1)
else{if(0!==Lu||null!==e&&0!=(64&e.flags))for(e=t.child;null!==e;){if(null!==(u=en(e))){for(t.flags|=64,er(o,!1),null!==(i=u.updateQueue)&&(t.updateQueue=i,t.flags|=4),null===o.lastEffect&&(t.firstEffect=null),t.lastEffect=o.lastEffect,o=r,r=t.child;null!==r;)e=o,(i=r).flags&=2,i.nextEffect=null,i.firstEffect=null,i.lastEffect=null,null===(u=i.alternate)?(i.childLanes=0,i.lanes=e,i.child=null,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=u.childLanes,i.lanes=u.lanes,i.child=u.child,i.memoizedProps=u.memoizedProps,i.memoizedState=u.memoizedState,i.updateQueue=u.updateQueue,i.type=u.type,e=u.dependencies,i.dependencies=null===e?null:{lanes:e.lanes,firstContext:e.firstContext}),r=r.sibling
return mt(Xi,1&Xi.current|2),t.child}e=e.sibling}null!==o.tail&&Ai()>qu&&(t.flags|=64,i=!0,er(o,!1),t.lanes=33554432)}else{if(!i)if(null!==(e=en(u))){if(t.flags|=64,i=!0,null!==(r=e.updateQueue)&&(t.updateQueue=r,t.flags|=4),er(o,!0),null===o.tail&&"hidden"===o.tailMode&&!u.alternate&&!nu)return null!==(t=t.lastEffect=o.lastEffect)&&(t.nextEffect=null),null}else 2*Ai()-o.renderingStartTime>qu&&1073741824!==r&&(t.flags|=64,i=!0,er(o,!1),t.lanes=33554432)
o.isBackwards?(u.sibling=t.child,t.child=u):(null!==(r=o.last)?r.sibling=u:t.child=u,o.last=u)}return null!==o.tail?(r=o.tail,o.rendering=r,o.tail=r.sibling,o.lastEffect=t.lastEffect,o.renderingStartTime=Ai(),r.sibling=null,t=Xi.current,mt(Xi,i?1&t|2:1&t),r):null
case 23:case 24:return zu=Ru.current,ht(Ru),null!==e&&null!==e.memoizedState!=(null!==t.memoizedState)&&"unstable-defer-without-hiding"!==o.mode&&(t.flags|=4),null}throw Error(n(156,t.tag))}function nr(e,t){switch(e.tag){case 1:return vt(e.type)&&(ht(vi),ht(gi)),4096&(t=e.flags)?(e.flags=-4097&t|64,e):null
case 3:if(Zt(),ht(vi),ht(gi),un(),0!=(64&(t=e.flags)))throw Error(n(285))
return e.flags=-4097&t|64,e
case 5:return Xt(e),null
case 13:return ht(Xi),4096&(t=e.flags)?(e.flags=-4097&t|64,e):null
case 19:return ht(Xi),null
case 4:return Zt(),null
case 10:return jt(e),null
case 23:case 24:return zu=Ru.current,ht(Ru),null
default:return null}}function rr(e,t){try{var n="",r=t
do{n+=c(r),r=r.return}while(r)
var o=n}catch(a){o="\nError generating stack: "+a.message+"\n"+a.stack}return{value:e,source:t,stack:o}}function or(e,t){try{console.error(t.value)}catch(n){setTimeout((function(){throw n}))}}function ar(e,t,n){(n=Dt(-1,n)).tag=3,n.payload={element:null}
var r=t.value
return n.callback=function(){$u||($u=!0,Vu=r),or(0,t)},n}function lr(e,t,n){(n=Dt(-1,n)).tag=3
var r=e.type.getDerivedStateFromError
if("function"==typeof r){var o=t.value
n.payload=function(){return or(0,t),r(o)}}var a=e.stateNode
return null!==a&&"function"==typeof a.componentDidCatch&&(n.callback=function(){"function"!=typeof r&&(null===Gu?Gu=new Set([this]):Gu.add(this),or(0,t))
var e=t.stack
this.componentDidCatch(t.value,{componentStack:null!==e?e:""})}),n}function ir(e){var t=e.ref
if(null!==t)if("function"==typeof t)try{t(null)}catch(n){Kr(e,n)}else t.current=null}function ur(e,t){switch(t.tag){case 0:case 11:case 15:case 22:case 5:case 6:case 4:case 17:return
case 1:if(256&t.flags&&null!==e){var r=e.memoizedProps,o=e.memoizedState
t=(e=t.stateNode).getSnapshotBeforeUpdate(t.elementType===t.type?r:Ot(t.type,r),o),e.__reactInternalSnapshotBeforeUpdate=t}return
case 3:return void(256&t.flags&&at(t.stateNode.containerInfo))}throw Error(n(163))}function sr(e,t,r,o){switch(r.tag){case 0:case 11:case 15:case 22:if(null!==(t=null!==(t=r.updateQueue)?t.lastEffect:null)){e=t=t.next
do{3==(3&e.tag)&&(o=e.create,e.destroy=o()),e=e.next}while(e!==t)}if(null!==(t=null!==(t=r.updateQueue)?t.lastEffect:null)){e=t=t.next
do{var a=e
o=a.next,0!=(4&(a=a.tag))&&0!=(1&a)&&(Gr(r,e),Vr(r,e)),e=o}while(e!==t)}return
case 1:return e=r.stateNode,4&r.flags&&(null===t?e.componentDidMount():(o=r.elementType===r.type?t.memoizedProps:Ot(r.type,t.memoizedProps),e.componentDidUpdate(o,t.memoizedState,e.__reactInternalSnapshotBeforeUpdate))),void(null!==(t=r.updateQueue)&&Ft(r,t,e))
case 3:if(null!==(t=r.updateQueue)){if(e=null,null!==r.child)switch(r.child.tag){case 5:case 1:e=r.child.stateNode}Ft(r,t,e)}return
case 5:return e=r.stateNode,void(null===t&&4&r.flags&&rt(r.type,r.memoizedProps)&&e.focus())
case 6:case 4:case 12:case 19:case 17:case 20:case 21:case 23:case 24:return
case 13:return void(null===r.memoizedState&&(r=r.alternate,null!==r&&(r=r.memoizedState,null!==r&&(r=r.dehydrated,null!==r&&ne(r)))))}throw Error(n(163))}function cr(e,t){for(var n=e;;){if(5===n.tag){var r=n.stateNode
if(t)"function"==typeof(r=r.style).setProperty?r.setProperty("display","none","important"):r.display="none"
else{r=n.stateNode
var o=n.memoizedProps.style
o=null!=o&&o.hasOwnProperty("display")?o.display:null,r.style.display=N("display",o)}}else if(6===n.tag)n.stateNode.nodeValue=t?"":n.memoizedProps
else if((23!==n.tag&&24!==n.tag||null===n.memoizedState||n===e)&&null!==n.child){n.child.return=n,n=n.child
continue}if(n===e)break
for(;null===n.sibling;){if(null===n.return||n.return===e)return
n=n.return}n.sibling.return=n.return,n=n.sibling}}function fr(e,t,n){if(wi&&"function"==typeof wi.onCommitFiberUnmount)try{wi.onCommitFiberUnmount(bi,t)}catch(a){}switch(t.tag){case 0:case 11:case 14:case 15:case 22:if(null!==(e=t.updateQueue)&&null!==(e=e.lastEffect)){n=e=e.next
do{var r=n,o=r.destroy
if(r=r.tag,void 0!==o)if(0!=(4&r))Gr(t,n)
else{r=t
try{o()}catch(a){Kr(r,a)}}n=n.next}while(n!==e)}break
case 1:if(ir(t),"function"==typeof(e=t.stateNode).componentWillUnmount)try{e.props=t.memoizedProps,e.state=t.memoizedState,e.componentWillUnmount()}catch(a){Kr(t,a)}break
case 5:ir(t)
break
case 4:vr(e,t)}}function dr(e){e.alternate=null,e.child=null,e.dependencies=null,e.firstEffect=null,e.lastEffect=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.return=null,e.updateQueue=null}function pr(e){return 5===e.tag||3===e.tag||4===e.tag}function hr(e){e:{for(var t=e.return;null!==t;){if(pr(t))break e
t=t.return}throw Error(n(160))}var r=t
switch(t=r.stateNode,r.tag){case 5:var o=!1
break
case 3:case 4:t=t.containerInfo,o=!0
break
default:throw Error(n(161))}16&r.flags&&(ea(t,""),r.flags&=-17)
e:t:for(r=e;;){for(;null===r.sibling;){if(null===r.return||pr(r.return)){r=null
break e}r=r.return}for(r.sibling.return=r.return,r=r.sibling;5!==r.tag&&6!==r.tag&&18!==r.tag;){if(2&r.flags)continue t
if(null===r.child||4===r.tag)continue t
r.child.return=r,r=r.child}if(!(2&r.flags)){r=r.stateNode
break e}}o?mr(e,r,t):gr(e,r,t)}function mr(e,t,n){var r=e.tag,o=5===r||6===r
if(o)e=o?e.stateNode:e.stateNode.instance,t?8===n.nodeType?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(8===n.nodeType?(t=n.parentNode).insertBefore(e,n):(t=n).appendChild(e),null!=(n=n._reactRootContainer)||null!==t.onclick||(t.onclick=nt))
else if(4!==r&&null!==(e=e.child))for(mr(e,t,n),e=e.sibling;null!==e;)mr(e,t,n),e=e.sibling}function gr(e,t,n){var r=e.tag,o=5===r||6===r
if(o)e=o?e.stateNode:e.stateNode.instance,t?n.insertBefore(e,t):n.appendChild(e)
else if(4!==r&&null!==(e=e.child))for(gr(e,t,n),e=e.sibling;null!==e;)gr(e,t,n),e=e.sibling}function vr(e,t,r){r=t
for(var o,a,l=!1;;){if(!l){o=r.return
e:for(;;){if(null===o)throw Error(n(160))
switch(a=o.stateNode,o.tag){case 5:o=a,a=!1
break e
case 3:case 4:o=a.containerInfo,a=!0
break e}o=o.return}l=!0}if(5===r.tag||6===r.tag){e:for(var i=e,u=r,s=u;;)if(fr(i,s),null!==s.child&&4!==s.tag)s.child.return=s,s=s.child
else{if(s===u)break e
for(;null===s.sibling;){if(null===s.return||s.return===u)break e
s=s.return}s.sibling.return=s.return,s=s.sibling}a?(i=o,u=r.stateNode,8===i.nodeType?i.parentNode.removeChild(u):i.removeChild(u)):o.removeChild(r.stateNode)}else if(4===r.tag){if(null!==r.child){o=r.stateNode.containerInfo,a=!0,r.child.return=r,r=r.child
continue}}else if(fr(e,r),null!==r.child){r.child.return=r,r=r.child
continue}if(r===t)break
for(;null===r.sibling;){if(null===r.return||r.return===t)return
4===(r=r.return).tag&&(l=!1)}r.sibling.return=r.return,r=r.sibling}}function yr(e,t){switch(t.tag){case 0:case 11:case 14:case 15:case 22:var r=t.updateQueue
if(null!==(r=null!==r?r.lastEffect:null)){var o=r=r.next
do{3==(3&o.tag)&&(e=o.destroy,o.destroy=void 0,void 0!==e&&e()),o=o.next}while(o!==r)}return
case 1:case 12:case 17:return
case 5:if(null!=(r=t.stateNode)){o=t.memoizedProps
var a=null!==e?e.memoizedProps:o
e=t.type
var i=t.updateQueue
if(t.updateQueue=null,null!==i){for(r[ci]=o,"input"===e&&"radio"===o.type&&null!=o.name&&b(r,o),L(e,a),t=L(e,o),a=0;a<i.length;a+=2){var u=i[a],s=i[a+1]
"style"===u?z(r,s):"dangerouslySetInnerHTML"===u?Xo(r,s):"children"===u?ea(r,s):l(r,u,s,t)}switch(e){case"input":w(r,o)
break
case"textarea":P(r,o)
break
case"select":e=r._wrapperState.wasMultiple,r._wrapperState.wasMultiple=!!o.multiple,null!=(i=o.value)?x(r,!!o.multiple,i,!1):e!==!!o.multiple&&(null!=o.defaultValue?x(r,!!o.multiple,o.defaultValue,!0):x(r,!!o.multiple,o.multiple?[]:"",!1))}}}return
case 6:if(null===t.stateNode)throw Error(n(162))
return void(t.stateNode.nodeValue=t.memoizedProps)
case 3:return void((r=t.stateNode).hydrate&&(r.hydrate=!1,ne(r.containerInfo)))
case 13:return null!==t.memoizedState&&(Bu=Ai(),cr(t.child,!0)),void br(t)
case 19:return void br(t)
case 23:case 24:return void cr(t,null!==t.memoizedState)}throw Error(n(163))}function br(e){var t=e.updateQueue
if(null!==t){e.updateQueue=null
var n=e.stateNode
null===n&&(n=e.stateNode=new xu),t.forEach((function(t){var r=Zr.bind(null,e,t)
n.has(t)||(n.add(t),t.then(r,r))}))}}function wr(e,t){return null!==e&&(null===(e=e.memoizedState)||null!==e.dehydrated)&&null!==(t=t.memoizedState)&&null===t.dehydrated}function Er(){qu=Ai()+500}function kr(){return 0!=(48&Ou)?Ai():-1!==ts?ts:ts=Ai()}function Sr(e){if(0==(2&(e=e.mode)))return 1
if(0==(4&e))return 99===kt()?1:2
if(0===ns&&(ns=Du),0!==Ui.transition){0!==rs&&(rs=null!==Fu?Fu.pendingLanes:0),e=ns
var t=4186112&~rs
return 0==(t&=-t)&&0==(t=(e=4186112&~e)&-e)&&(t=8192),t}return e=kt(),e=ce(0!=(4&Ou)&&98===e?12:e=function(e){switch(e){case 99:return 15
case 98:return 10
case 97:case 96:return 8
case 95:return 2
default:return 0}}(e),ns)}function xr(e,t,r){if(50<Xu)throw Xu=0,es=null,Error(n(185))
if(null===(e=_r(e,t)))return null
pe(e,t,r),e===Tu&&(Uu|=t,4===Lu&&Or(e,Nu))
var o=kt()
1===t?0!=(8&Ou)&&0==(48&Ou)?Tr(e):(Cr(e,r),0===Ou&&(Er(),Ct())):(0==(4&Ou)||98!==o&&99!==o||(null===Yu?Yu=new Set([e]):Yu.add(e)),Cr(e,r)),Fu=e}function _r(e,t){e.lanes|=t
var n=e.alternate
for(null!==n&&(n.lanes|=t),n=e,e=e.return;null!==e;)e.childLanes|=t,null!==(n=e.alternate)&&(n.childLanes|=t),n=e,e=e.return
return 3===n.tag?n.stateNode:null}function Cr(e,t){for(var n=e.callbackNode,r=e.suspendedLanes,o=e.pingedLanes,a=e.expirationTimes,l=e.pendingLanes;0<l;){var i=31-rl(l),u=1<<i,s=a[i]
if(-1===s){if(0==(u&r)||0!=(u&o)){s=t,le(u)
var c=nl
a[i]=10<=c?s+250:6<=c?s+5e3:-1}}else s<=t&&(e.expiredLanes|=u)
l&=~u}if(r=ue(e,e===Tu?Nu:0),t=nl,0===r)null!==n&&(n!==ji&&Si(n),e.callbackNode=null,e.callbackPriority=0)
else{if(null!==n){if(e.callbackPriority===t)return
n!==ji&&Si(n)}15===t?(n=Tr.bind(null,e),null===Ri?(Ri=[n],Li=ki(_i,Pt)):Ri.push(n),n=ji):n=14===t?_t(99,Tr.bind(null,e)):_t(n=ie(t),Pr.bind(null,e)),e.callbackPriority=t,e.callbackNode=n}}function Pr(e){if(ts=-1,rs=ns=0,0!=(48&Ou))throw Error(n(327))
var t=e.callbackNode
if($r()&&e.callbackNode!==t)return null
var r=ue(e,e===Tu?Nu:0)
if(0===r)return null
var o=r,a=Ou
Ou|=16
var l=Mr()
for(Tu===e&&Nu===o||(Er(),Rr(e,o));;)try{Ur()
break}catch(u){Lr(e,u)}if(Tt(),Cu.current=l,Ou=a,null!==ju?o=0:(Tu=null,Nu=0,o=Lu),0!=(Du&Uu))Rr(e,0)
else if(0!==o){if(2===o&&(Ou|=64,e.hydrate&&(e.hydrate=!1,at(e.containerInfo)),0!==(r=se(e))&&(o=Dr(e,r))),1===o)throw t=Mu,Rr(e,0),Or(e,r),Cr(e,Ai()),t
switch(e.finishedWork=e.current.alternate,e.finishedLanes=r,o){case 0:case 1:throw Error(n(345))
case 2:case 5:Br(e)
break
case 3:if(Or(e,r),(62914560&r)===r&&10<(o=Bu+500-Ai())){if(0!==ue(e,0))break
if(((a=e.suspendedLanes)&r)!==r){kr(),e.pingedLanes|=e.suspendedLanes&a
break}e.timeoutHandle=ai(Br.bind(null,e),o)
break}Br(e)
break
case 4:if(Or(e,r),(4186112&r)===r)break
for(o=e.eventTimes,a=-1;0<r;){var i=31-rl(r)
l=1<<i,(i=o[i])>a&&(a=i),r&=~l}if(r=a,10<(r=(120>(r=Ai()-r)?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*_u(r/1960))-r)){e.timeoutHandle=ai(Br.bind(null,e),r)
break}Br(e)
break
default:throw Error(n(329))}}return Cr(e,Ai()),e.callbackNode===t?Pr.bind(null,e):null}function Or(e,t){for(t&=~Iu,t&=~Uu,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-rl(t),r=1<<n
e[n]=-1,t&=~r}}function Tr(e){if(0!=(48&Ou))throw Error(n(327))
if($r(),e===Tu&&0!=(e.expiredLanes&Nu)){var t=Nu,r=Dr(e,t)
0!=(Du&Uu)&&(r=Dr(e,t=ue(e,t)))}else r=Dr(e,t=ue(e,0))
if(0!==e.tag&&2===r&&(Ou|=64,e.hydrate&&(e.hydrate=!1,at(e.containerInfo)),0!==(t=se(e))&&(r=Dr(e,t))),1===r)throw r=Mu,Rr(e,0),Or(e,t),Cr(e,Ai()),r
return e.finishedWork=e.current.alternate,e.finishedLanes=t,Br(e),Cr(e,Ai()),null}function jr(e,t){var n=Ou
Ou|=1
try{return e(t)}finally{0===(Ou=n)&&(Er(),Ct())}}function Nr(e,t){var n=Ou
Ou&=-2,Ou|=8
try{return e(t)}finally{0===(Ou=n)&&(Er(),Ct())}}function zr(e,t){mt(Ru,zu),zu|=t,Du|=t}function Rr(e,t){e.finishedWork=null,e.finishedLanes=0
var n=e.timeoutHandle
if(-1!==n&&(e.timeoutHandle=-1,li(n)),null!==ju)for(n=ju.return;null!==n;){var r=n
switch(r.tag){case 1:null!=(r=r.type.childContextTypes)&&(ht(vi),ht(gi))
break
case 3:Zt(),ht(vi),ht(gi),un()
break
case 5:Xt(r)
break
case 4:Zt()
break
case 13:case 19:ht(Xi)
break
case 10:jt(r)
break
case 23:case 24:zu=Ru.current,ht(Ru)}n=n.return}Tu=e,ju=eo(e.current,null),Nu=zu=Du=t,Lu=0,Mu=null,Iu=Uu=Au=0}function Lr(e,t){for(;;){var n=ju
try{if(Tt(),ou.current=du,cu){for(var r=iu.memoizedState;null!==r;){var o=r.queue
null!==o&&(o.pending=null),r=r.next}cu=!1}if(lu=0,su=uu=iu=null,fu=!1,Pu.current=null,null===n||null===n.return){Lu=1,Mu=t,ju=null
break}e:{var a=e,l=n.return,i=n,u=t
if(t=Nu,i.flags|=2048,i.firstEffect=i.lastEffect=null,null!==u&&"object"==typeof u&&"function"==typeof u.then){var s=u
if(0==(2&i.mode)){var c=i.alternate
c?(i.updateQueue=c.updateQueue,i.memoizedState=c.memoizedState,i.lanes=c.lanes):(i.updateQueue=null,i.memoizedState=null)}var d=0!=(1&Xi.current),p=l
do{var h
if(h=13===p.tag){var m=p.memoizedState
if(null!==m)h=null!==m.dehydrated
else{var g=p.memoizedProps
h=void 0!==g.fallback&&(!0!==g.unstable_avoidThisFallback||!d)}}if(h){var v=p.updateQueue
if(null===v){var y=new Set
y.add(s),p.updateQueue=y}else v.add(s)
if(0==(2&p.mode)){if(p.flags|=64,i.flags|=16384,i.flags&=-2981,1===i.tag)if(null===i.alternate)i.tag=17
else{var b=Dt(-1,1)
b.tag=2,At(i,b)}i.lanes|=1
break e}u=void 0,i=t
var w=a.pingCache
if(null===w?(w=a.pingCache=new Su,u=new Set,w.set(s,u)):void 0===(u=w.get(s))&&(u=new Set,w.set(s,u)),!u.has(i)){u.add(i)
var E=Jr.bind(null,a,s,i)
s.then(E,E)}p.flags|=4096,p.lanes=t
break e}p=p.return}while(null!==p)
u=Error((f(i.type)||"A React component")+" suspended while rendering, but no fallback UI was specified.\n\nAdd a <Suspense fallback=...> component higher in the tree to provide a loading indicator or placeholder to display.")}5!==Lu&&(Lu=2),u=rr(u,i),p=l
do{switch(p.tag){case 3:a=u,p.flags|=4096,t&=-t,p.lanes|=t,Ut(p,ar(0,a,t))
break e
case 1:a=u
var k=p.type,S=p.stateNode
if(0==(64&p.flags)&&("function"==typeof k.getDerivedStateFromError||null!==S&&"function"==typeof S.componentDidCatch&&(null===Gu||!Gu.has(S)))){p.flags|=4096,t&=-t,p.lanes|=t,Ut(p,lr(p,a,t))
break e}}p=p.return}while(null!==p)}Fr(n)}catch(x){t=x,ju===n&&null!==n&&(ju=n=n.return)
continue}break}}function Mr(){var e=Cu.current
return Cu.current=du,null===e?du:e}function Dr(e,t){var r=Ou
Ou|=16
var o=Mr()
for(Tu===e&&Nu===t||Rr(e,t);;)try{Ar()
break}catch(a){Lr(e,a)}if(Tt(),Ou=r,Cu.current=o,null!==ju)throw Error(n(261))
return Tu=null,Nu=0,Lu}function Ar(){for(;null!==ju;)Ir(ju)}function Ur(){for(;null!==ju&&!Ni();)Ir(ju)}function Ir(e){var t=ls(e.alternate,e,zu)
e.memoizedProps=e.pendingProps,null===t?Fr(e):ju=t,Pu.current=null}function Fr(e){var t=e
do{var n=t.alternate
if(e=t.return,0==(2048&t.flags)){if(null!==(n=tr(n,t,zu)))return void(ju=n)
if(24!==(n=t).tag&&23!==n.tag||null===n.memoizedState||0!=(1073741824&zu)||0==(4&n.mode)){for(var r=0,o=n.child;null!==o;)r|=o.lanes|o.childLanes,o=o.sibling
n.childLanes=r}null!==e&&0==(2048&e.flags)&&(null===e.firstEffect&&(e.firstEffect=t.firstEffect),null!==t.lastEffect&&(null!==e.lastEffect&&(e.lastEffect.nextEffect=t.firstEffect),e.lastEffect=t.lastEffect),1<t.flags&&(null!==e.lastEffect?e.lastEffect.nextEffect=t:e.firstEffect=t,e.lastEffect=t))}else{if(null!==(n=nr(t)))return n.flags&=2047,void(ju=n)
null!==e&&(e.firstEffect=e.lastEffect=null,e.flags|=2048)}if(null!==(t=t.sibling))return void(ju=t)
ju=t=e}while(null!==t)
0===Lu&&(Lu=5)}function Br(e){var t=kt()
return xt(99,qr.bind(null,e,t)),null}function qr(e,t){do{$r()}while(null!==Hu)
if(0!=(48&Ou))throw Error(n(327))
var r=e.finishedWork
if(null===r)return null
if(e.finishedWork=null,e.finishedLanes=0,r===e.current)throw Error(n(177))
e.callbackNode=null
var o=r.lanes|r.childLanes,a=o,l=e.pendingLanes&~a
e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=a,e.mutableReadLanes&=a,e.entangledLanes&=a,a=e.entanglements
for(var i=e.eventTimes,u=e.expirationTimes;0<l;){var s=31-rl(l),c=1<<s
a[s]=0,i[s]=-1,u[s]=-1,l&=~c}if(null!==Yu&&0==(24&o)&&Yu.has(e)&&Yu.delete(e),e===Tu&&(ju=Tu=null,Nu=0),1<r.flags?null!==r.lastEffect?(r.lastEffect.nextEffect=r,o=r.firstEffect):o=r:o=r.firstEffect,null!==o){if(a=Ou,Ou|=32,Pu.current=null,ri=ul,We(i=qe())){if("selectionStart"in i)u={start:i.selectionStart,end:i.selectionEnd}
else e:if(u=(u=i.ownerDocument)&&u.defaultView||window,(c=u.getSelection&&u.getSelection())&&0!==c.rangeCount){u=c.anchorNode,l=c.anchorOffset,s=c.focusNode,c=c.focusOffset
try{u.nodeType,s.nodeType}catch(C){u=null
break e}var f=0,d=-1,p=-1,h=0,m=0,g=i,v=null
t:for(;;){for(var y;g!==u||0!==l&&3!==g.nodeType||(d=f+l),g!==s||0!==c&&3!==g.nodeType||(p=f+c),3===g.nodeType&&(f+=g.nodeValue.length),null!==(y=g.firstChild);)v=g,g=y
for(;;){if(g===i)break t
if(v===u&&++h===l&&(d=f),v===s&&++m===c&&(p=f),null!==(y=g.nextSibling))break
v=(g=v).parentNode}g=y}u=-1===d||-1===p?null:{start:d,end:p}}else u=null
u=u||{start:0,end:0}}else u=null
oi={focusedElem:i,selectionRange:u},ul=!1,os=null,as=!1,Wu=o
do{try{Wr()}catch(C){if(null===Wu)throw Error(n(330))
Kr(Wu,C),Wu=Wu.nextEffect}}while(null!==Wu)
os=null,Wu=o
do{try{for(i=e;null!==Wu;){var b=Wu.flags
if(16&b&&ea(Wu.stateNode,""),128&b){var w=Wu.alternate
if(null!==w){var E=w.ref
null!==E&&("function"==typeof E?E(null):E.current=null)}}switch(1038&b){case 2:hr(Wu),Wu.flags&=-3
break
case 6:hr(Wu),Wu.flags&=-3,yr(Wu.alternate,Wu)
break
case 1024:Wu.flags&=-1025
break
case 1028:Wu.flags&=-1025,yr(Wu.alternate,Wu)
break
case 4:yr(Wu.alternate,Wu)
break
case 8:vr(i,u=Wu)
var k=u.alternate
dr(u),null!==k&&dr(k)}Wu=Wu.nextEffect}}catch(C){if(null===Wu)throw Error(n(330))
Kr(Wu,C),Wu=Wu.nextEffect}}while(null!==Wu)
if(E=oi,w=qe(),b=E.focusedElem,i=E.selectionRange,w!==b&&b&&b.ownerDocument&&Be(b.ownerDocument.documentElement,b)){null!==i&&We(b)&&(w=i.start,void 0===(E=i.end)&&(E=w),"selectionStart"in b?(b.selectionStart=w,b.selectionEnd=Math.min(E,b.value.length)):(E=(w=b.ownerDocument||document)&&w.defaultView||window).getSelection&&(E=E.getSelection(),u=b.textContent.length,k=Math.min(i.start,u),i=void 0===i.end?k:Math.min(i.end,u),!E.extend&&k>i&&(u=i,i=k,k=u),u=Fe(b,k),l=Fe(b,i),u&&l&&(1!==E.rangeCount||E.anchorNode!==u.node||E.anchorOffset!==u.offset||E.focusNode!==l.node||E.focusOffset!==l.offset)&&((w=w.createRange()).setStart(u.node,u.offset),E.removeAllRanges(),k>i?(E.addRange(w),E.extend(l.node,l.offset)):(w.setEnd(l.node,l.offset),E.addRange(w))))),w=[]
for(E=b;E=E.parentNode;)1===E.nodeType&&w.push({element:E,left:E.scrollLeft,top:E.scrollTop})
for("function"==typeof b.focus&&b.focus(),b=0;b<w.length;b++)(E=w[b]).element.scrollLeft=E.left,E.element.scrollTop=E.top}ul=!!ri,oi=ri=null,e.current=r,Wu=o
do{try{for(b=e;null!==Wu;){var S=Wu.flags
if(36&S&&sr(b,Wu.alternate,Wu),128&S){w=void 0
var x=Wu.ref
if(null!==x){var _=Wu.stateNode
Wu.tag,w=_,"function"==typeof x?x(w):x.current=w}}Wu=Wu.nextEffect}}catch(C){if(null===Wu)throw Error(n(330))
Kr(Wu,C),Wu=Wu.nextEffect}}while(null!==Wu)
Wu=null,zi(),Ou=a}else e.current=r
if(Qu)Qu=!1,Hu=e,Ku=t
else for(Wu=o;null!==Wu;)t=Wu.nextEffect,Wu.nextEffect=null,8&Wu.flags&&((S=Wu).sibling=null,S.stateNode=null),Wu=t
if(0===(o=e.pendingLanes)&&(Gu=null),1===o?e===es?Xu++:(Xu=0,es=e):Xu=0,r=r.stateNode,wi&&"function"==typeof wi.onCommitFiberRoot)try{wi.onCommitFiberRoot(bi,r,void 0,64==(64&r.current.flags))}catch(C){}if(Cr(e,Ai()),$u)throw $u=!1,e=Vu,Vu=null,e
return 0!=(8&Ou)||Ct(),null}function Wr(){for(;null!==Wu;){var e=Wu.alternate
as||null===os||(0!=(8&Wu.flags)?Q(Wu,os)&&(as=!0):13===Wu.tag&&wr(e,Wu)&&Q(Wu,os)&&(as=!0))
var t=Wu.flags
0!=(256&t)&&ur(e,Wu),0==(512&t)||Qu||(Qu=!0,_t(97,(function(){return $r(),null}))),Wu=Wu.nextEffect}}function $r(){if(90!==Ku){var e=97<Ku?97:Ku
return Ku=90,xt(e,Qr)}return!1}function Vr(e,t){Ju.push(t,e),Qu||(Qu=!0,_t(97,(function(){return $r(),null})))}function Gr(e,t){Zu.push(t,e),Qu||(Qu=!0,_t(97,(function(){return $r(),null})))}function Qr(){if(null===Hu)return!1
var e=Hu
if(Hu=null,0!=(48&Ou))throw Error(n(331))
var t=Ou
Ou|=32
var r=Zu
Zu=[]
for(var o=0;o<r.length;o+=2){var a=r[o],l=r[o+1],i=a.destroy
if(a.destroy=void 0,"function"==typeof i)try{i()}catch(s){if(null===l)throw Error(n(330))
Kr(l,s)}}for(r=Ju,Ju=[],o=0;o<r.length;o+=2){a=r[o],l=r[o+1]
try{var u=a.create
a.destroy=u()}catch(s){if(null===l)throw Error(n(330))
Kr(l,s)}}for(u=e.current.firstEffect;null!==u;)e=u.nextEffect,u.nextEffect=null,8&u.flags&&(u.sibling=null,u.stateNode=null),u=e
return Ou=t,Ct(),!0}function Hr(e,t,n){At(e,t=ar(0,t=rr(n,t),1)),t=kr(),null!==(e=_r(e,1))&&(pe(e,1,t),Cr(e,t))}function Kr(e,t){if(3===e.tag)Hr(e,e,t)
else for(var n=e.return;null!==n;){if(3===n.tag){Hr(n,e,t)
break}if(1===n.tag){var r=n.stateNode
if("function"==typeof n.type.getDerivedStateFromError||"function"==typeof r.componentDidCatch&&(null===Gu||!Gu.has(r))){var o=lr(n,e=rr(t,e),1)
if(At(n,o),o=kr(),null!==(n=_r(n,1)))pe(n,1,o),Cr(n,o)
else if("function"==typeof r.componentDidCatch&&(null===Gu||!Gu.has(r)))try{r.componentDidCatch(t,e)}catch(a){}break}}n=n.return}}function Jr(e,t,n){var r=e.pingCache
null!==r&&r.delete(t),t=kr(),e.pingedLanes|=e.suspendedLanes&n,Tu===e&&(Nu&n)===n&&(4===Lu||3===Lu&&(62914560&Nu)===Nu&&500>Ai()-Bu?Rr(e,0):Iu|=n),Cr(e,t)}function Zr(e,t){var n=e.stateNode
null!==n&&n.delete(t),0==(t=0)&&(0==(2&(t=e.mode))?t=1:0==(4&t)?t=99===kt()?1:2:(0===ns&&(ns=Du),0===(t=fe(62914560&~ns))&&(t=4194304))),n=kr(),null!==(e=_r(e,t))&&(pe(e,t,n),Cr(e,n))}function Yr(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.flags=0,this.lastEffect=this.firstEffect=this.nextEffect=null,this.childLanes=this.lanes=0,this.alternate=null}function Xr(e){return!(!(e=e.prototype)||!e.isReactComponent)}function eo(e,t){var n=e.alternate
return null===n?((n=is(e.tag,t,e.key,e.mode)).elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.nextEffect=null,n.firstEffect=null,n.lastEffect=null),n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=null===t?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function to(e,t,r,o,a,l){var i=2
if(o=e,"function"==typeof e)Xr(e)&&(i=1)
else if("string"==typeof e)i=5
else e:switch(e){case zo:return no(r.children,a,l,t)
case $o:i=8,a|=16
break
case Ro:i=8,a|=1
break
case Lo:return(e=is(12,r,t,8|a)).elementType=Lo,e.type=Lo,e.lanes=l,e
case Uo:return(e=is(13,r,t,a)).type=Uo,e.elementType=Uo,e.lanes=l,e
case Io:return(e=is(19,r,t,a)).elementType=Io,e.lanes=l,e
case Vo:return ro(r,a,l,t)
case Go:return(e=is(24,r,t,a)).elementType=Go,e.lanes=l,e
default:if("object"==typeof e&&null!==e)switch(e.$$typeof){case Mo:i=10
break e
case Do:i=9
break e
case Ao:i=11
break e
case Fo:i=14
break e
case Bo:i=16,o=null
break e
case qo:i=22
break e}throw Error(n(130,null==e?e:typeof e,""))}return(t=is(i,r,t,a)).elementType=e,t.type=o,t.lanes=l,t}function no(e,t,n,r){return(e=is(7,e,r,t)).lanes=n,e}function ro(e,t,n,r){return(e=is(23,e,r,t)).elementType=Vo,e.lanes=n,e}function oo(e,t,n){return(e=is(6,e,null,t)).lanes=n,e}function ao(e,t,n){return(t=is(4,null!==e.children?e.children:[],e.key,t)).lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function lo(e,t,n){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.pendingContext=this.context=null,this.hydrate=n,this.callbackNode=null,this.callbackPriority=0,this.eventTimes=de(0),this.expirationTimes=de(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=de(0),this.mutableSourceEagerHydrationData=null}function io(e,t,r,o){var a=t.current,l=kr(),i=Sr(a)
e:if(r){t:{if(W(r=r._reactInternals)!==r||1!==r.tag)throw Error(n(170))
var u=r
do{switch(u.tag){case 3:u=u.stateNode.context
break t
case 1:if(vt(u.type)){u=u.stateNode.__reactInternalMemoizedMergedChildContext
break t}}u=u.return}while(null!==u)
throw Error(n(171))}if(1===r.tag){var s=r.type
if(vt(s)){r=bt(r,s,u)
break e}}r=u}else r=mi
return null===t.context?t.context=r:t.pendingContext=r,(t=Dt(l,i)).payload={element:e},null!==(o=void 0===o?null:o)&&(t.callback=o),At(a,t),xr(a,i,l),i}function uo(e){return(e=e.current).child?(e.child.tag,e.child.stateNode):null}function so(e,t){if(null!==(e=e.memoizedState)&&null!==e.dehydrated){var n=e.retryLane
e.retryLane=0!==n&&n<t?n:t}}function co(e,t){so(e,t),(e=e.alternate)&&so(e,t)}function fo(e){return null===(e=G(e))?null:e.stateNode}function po(e){return null}function ho(e,t,n){var r=null!=n&&null!=n.hydrationOptions&&n.hydrationOptions.mutableSources||null
if(n=new lo(e,t,null!=n&&!0===n.hydrate),t=is(3,null,null,2===t?7:1===t?3:0),n.current=t,t.stateNode=n,Lt(t),e[fi]=n.current,He(8===e.nodeType?e.parentNode:e),r)for(e=0;e<r.length;e++){var o=(t=r[e])._getVersion
o=o(t._source),null==n.mutableSourceEagerHydrationData?n.mutableSourceEagerHydrationData=[t,o]:n.mutableSourceEagerHydrationData.push(t,o)}this._internalRoot=n}function mo(e){return!(!e||1!==e.nodeType&&9!==e.nodeType&&11!==e.nodeType&&(8!==e.nodeType||" react-mount-point-unstable "!==e.nodeValue))}function go(e,t,n,r,o){var a=n._reactRootContainer
if(a){var l=a._internalRoot
if("function"==typeof o){var i=o
o=function(){var e=uo(l)
i.call(e)}}io(t,l,e,o)}else{if(a=n._reactRootContainer=function(e,t){if(t||(t=!(!(t=e?9===e.nodeType?e.documentElement:e.firstChild:null)||1!==t.nodeType||!t.hasAttribute("data-reactroot"))),!t)for(var n;n=e.lastChild;)e.removeChild(n)
return new ho(e,0,t?{hydrate:!0}:void 0)}(n,r),l=a._internalRoot,"function"==typeof o){var u=o
o=function(){var e=uo(l)
u.call(e)}}Nr((function(){io(t,l,e,o)}))}return uo(l)}function vo(e,t){var r=2<arguments.length&&void 0!==arguments[2]?arguments[2]:null
if(!mo(t))throw Error(n(200))
return function(e,t,n){var r=3<arguments.length&&void 0!==arguments[3]?arguments[3]:null
return{$$typeof:No,key:null==r?null:""+r,children:e,containerInfo:t,implementation:n}}(e,t,null,r)}if(!t)throw Error(n(227))
var yo=new Set,bo={},wo=!("undefined"==typeof window||void 0===window.document||void 0===window.document.createElement),Eo=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,ko=Object.prototype.hasOwnProperty,So={},xo={},_o={}
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach((function(e){_o[e]=new a(e,0,!1,e,null,!1,!1)})),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach((function(e){var t=e[0]
_o[t]=new a(t,1,!1,e[1],null,!1,!1)})),["contentEditable","draggable","spellCheck","value"].forEach((function(e){_o[e]=new a(e,2,!1,e.toLowerCase(),null,!1,!1)})),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach((function(e){_o[e]=new a(e,2,!1,e,null,!1,!1)})),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach((function(e){_o[e]=new a(e,3,!1,e.toLowerCase(),null,!1,!1)})),["checked","multiple","muted","selected"].forEach((function(e){_o[e]=new a(e,3,!0,e,null,!1,!1)})),["capture","download"].forEach((function(e){_o[e]=new a(e,4,!1,e,null,!1,!1)})),["cols","rows","size","span"].forEach((function(e){_o[e]=new a(e,6,!1,e,null,!1,!1)})),["rowSpan","start"].forEach((function(e){_o[e]=new a(e,5,!1,e.toLowerCase(),null,!1,!1)}))
var Co=/[\-:]([a-z])/g,Po=function(e){return e[1].toUpperCase()}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach((function(e){var t=e.replace(Co,Po)
_o[t]=new a(t,1,!1,e,null,!1,!1)})),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach((function(e){var t=e.replace(Co,Po)
_o[t]=new a(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)})),["xml:base","xml:lang","xml:space"].forEach((function(e){var t=e.replace(Co,Po)
_o[t]=new a(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)})),["tabIndex","crossOrigin"].forEach((function(e){_o[e]=new a(e,1,!1,e.toLowerCase(),null,!1,!1)})),_o.xlinkHref=new a("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach((function(e){_o[e]=new a(e,1,!1,e.toLowerCase(),null,!0,!0)}))
var Oo=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.assign,To=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,jo=60103,No=60106,zo=60107,Ro=60108,Lo=60114,Mo=60109,Do=60110,Ao=60112,Uo=60113,Io=60120,Fo=60115,Bo=60116,qo=60121,Wo=60128,$o=60129,Vo=60130,Go=60131
if("function"==typeof Symbol&&Symbol.for){var Qo=Symbol.for
jo=Qo("react.element"),No=Qo("react.portal"),zo=Qo("react.fragment"),Ro=Qo("react.strict_mode"),Lo=Qo("react.profiler"),Mo=Qo("react.provider"),Do=Qo("react.context"),Ao=Qo("react.forward_ref"),Uo=Qo("react.suspense"),Io=Qo("react.suspense_list"),Fo=Qo("react.memo"),Bo=Qo("react.lazy"),qo=Qo("react.block"),Qo("react.scope"),Wo=Qo("react.opaque.id"),$o=Qo("react.debug_trace_mode"),Vo=Qo("react.offscreen"),Go=Qo("react.legacy_hidden")}var Ho,Ko,Jo,Zo="function"==typeof Symbol&&Symbol.iterator,Yo=!1,Xo=(Jo=function(e,t){if("http://www.w3.org/2000/svg"!==e.namespaceURI||"innerHTML"in e)e.innerHTML=t
else{for((Ko=Ko||document.createElement("div")).innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Ko.firstChild;e.firstChild;)e.removeChild(e.firstChild)
for(;t.firstChild;)e.appendChild(t.firstChild)}},"undefined"!=typeof MSApp&&MSApp.execUnsafeLocalFunction?function(e,t,n,r){MSApp.execUnsafeLocalFunction((function(){return Jo(e,t)}))}:Jo),ea=function(e,t){if(t){var n=e.firstChild
if(n&&n===e.lastChild&&3===n.nodeType)return void(n.nodeValue=t)}e.textContent=t},ta={animationIterationCount:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},na=["Webkit","ms","Moz","O"]
Object.keys(ta).forEach((function(e){na.forEach((function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),ta[t]=ta[e]}))}))
var ra=Oo({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0}),oa=null,aa=null,la=null,ia=function(e,t){return e(t)},ua=function(e,t,n,r,o){return e(t,n,r,o)},sa=function(){},ca=ia,fa=!1,da=!1,pa=!1
if(wo)try{var ha={}
Object.defineProperty(ha,"passive",{get:function(){pa=!0}}),window.addEventListener("test",ha,ha),window.removeEventListener("test",ha,ha)}catch(Jo){pa=!1}var ma=function(e,t,n,r,o,a,l,i,u){var s=Array.prototype.slice.call(arguments,3)
try{t.apply(n,s)}catch(c){this.onError(c)}},ga=!1,va=null,ya=!1,ba=null,wa={onError:function(e){ga=!0,va=e}},Ea=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.Scheduler,ka=Ea.unstable_cancelCallback,Sa=Ea.unstable_now,xa=Ea.unstable_scheduleCallback,_a=Ea.unstable_shouldYield,Ca=Ea.unstable_requestPaint,Pa=Ea.unstable_runWithPriority,Oa=Ea.unstable_getCurrentPriorityLevel,Ta=Ea.unstable_ImmediatePriority,ja=Ea.unstable_UserBlockingPriority,Na=Ea.unstable_NormalPriority,za=Ea.unstable_LowPriority,Ra=Ea.unstable_IdlePriority,La=!1,Ma=[],Da=null,Aa=null,Ua=null,Ia=new Map,Fa=new Map,Ba=[],qa="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" "),Wa={animationend:re("Animation","AnimationEnd"),animationiteration:re("Animation","AnimationIteration"),animationstart:re("Animation","AnimationStart"),transitionend:re("Transition","TransitionEnd")},$a={},Va={}
wo&&(Va=document.createElement("div").style,"AnimationEvent"in window||(delete Wa.animationend.animation,delete Wa.animationiteration.animation,delete Wa.animationstart.animation),"TransitionEvent"in window||delete Wa.transitionend.transition)
var Ga=oe("animationend"),Qa=oe("animationiteration"),Ha=oe("animationstart"),Ka=oe("transitionend"),Ja=new Map,Za=new Map,Ya=["abort","abort",Ga,"animationEnd",Qa,"animationIteration",Ha,"animationStart","canplay","canPlay","canplaythrough","canPlayThrough","durationchange","durationChange","emptied","emptied","encrypted","encrypted","ended","ended","error","error","gotpointercapture","gotPointerCapture","load","load","loadeddata","loadedData","loadedmetadata","loadedMetadata","loadstart","loadStart","lostpointercapture","lostPointerCapture","playing","playing","progress","progress","seeking","seeking","stalled","stalled","suspend","suspend","timeupdate","timeUpdate",Ka,"transitionEnd","waiting","waiting"]
Sa()
var Xa,el,tl,nl=8,rl=Math.clz32?Math.clz32:function(e){return 0===e?32:31-(ol(e)/al|0)|0},ol=Math.log,al=Math.LN2,ll=ja,il=Pa,ul=!0,sl=null,cl=null,fl=null,dl={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},pl=ke(dl),hl=Oo({},dl,{view:0,detail:0}),ml=ke(hl),gl=Oo({},hl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:xe,button:0,buttons:0,relatedTarget:function(e){return void 0===e.relatedTarget?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==tl&&(tl&&"mousemove"===e.type?(Xa=e.screenX-tl.screenX,el=e.screenY-tl.screenY):el=Xa=0,tl=e),Xa)},movementY:function(e){return"movementY"in e?e.movementY:el}}),vl=ke(gl),yl=ke(Oo({},gl,{dataTransfer:0})),bl=ke(Oo({},hl,{relatedTarget:0})),wl=ke(Oo({},dl,{animationName:0,elapsedTime:0,pseudoElement:0})),El=Oo({},dl,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),kl=ke(El),Sl=ke(Oo({},dl,{data:0})),xl=Sl,_l={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Cl={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Pl={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"},Ol=Oo({},hl,{key:function(e){if(e.key){var t=_l[e.key]||e.key
if("Unidentified"!==t)return t}return"keypress"===e.type?13===(e=be(e))?"Enter":String.fromCharCode(e):"keydown"===e.type||"keyup"===e.type?Cl[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:xe,charCode:function(e){return"keypress"===e.type?be(e):0},keyCode:function(e){return"keydown"===e.type||"keyup"===e.type?e.keyCode:0},which:function(e){return"keypress"===e.type?be(e):"keydown"===e.type||"keyup"===e.type?e.keyCode:0}}),Tl=ke(Ol),jl=ke(Oo({},gl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),Nl=ke(Oo({},hl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:xe})),zl=ke(Oo({},dl,{propertyName:0,elapsedTime:0,pseudoElement:0})),Rl=Oo({},gl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Ll=ke(Rl),Ml=[9,13,27,32],Dl=wo&&"CompositionEvent"in window,Al=null
wo&&"documentMode"in document&&(Al=document.documentMode)
var Ul=wo&&"TextEvent"in window&&!Al,Il=wo&&(!Dl||Al&&8<Al&&11>=Al),Fl=String.fromCharCode(32),Bl=!1,ql=!1,Wl={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0},$l=null,Vl=null,Gl=!1
wo&&(Gl=function(e){if(!wo)return!1
var t=(e="on"+e)in document
return t||((t=document.createElement("div")).setAttribute(e,"return;"),t="function"==typeof t[e]),t}("input")&&(!document.documentMode||9<document.documentMode))
var Ql="function"==typeof Object.is?Object.is:function(e,t){return e===t&&(0!==e||1/e==1/t)||e!=e&&t!=t},Hl=Object.prototype.hasOwnProperty,Kl=wo&&"documentMode"in document&&11>=document.documentMode,Jl=null,Zl=null,Yl=null,Xl=!1
ae("cancel cancel click click close close contextmenu contextMenu copy copy cut cut auxclick auxClick dblclick doubleClick dragend dragEnd dragstart dragStart drop drop focusin focus focusout blur input input invalid invalid keydown keyDown keypress keyPress keyup keyUp mousedown mouseDown mouseup mouseUp paste paste pause pause play play pointercancel pointerCancel pointerdown pointerDown pointerup pointerUp ratechange rateChange reset reset seeked seeked submit submit touchcancel touchCancel touchend touchEnd touchstart touchStart volumechange volumeChange".split(" "),0),ae("drag drag dragenter dragEnter dragexit dragExit dragleave dragLeave dragover dragOver mousemove mouseMove mouseout mouseOut mouseover mouseOver pointermove pointerMove pointerout pointerOut pointerover pointerOver scroll scroll toggle toggle touchmove touchMove wheel wheel".split(" "),1),ae(Ya,2),function(e,t){for(var n=0;n<e.length;n++)Za.set(e[n],0)}("change selectionchange textInput compositionstart compositionend compositionupdate".split(" ")),o("onMouseEnter",["mouseout","mouseover"]),o("onMouseLeave",["mouseout","mouseover"]),o("onPointerEnter",["pointerout","pointerover"]),o("onPointerLeave",["pointerout","pointerover"]),r("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),r("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),r("onBeforeInput",["compositionend","keypress","textInput","paste"]),r("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),r("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),r("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "))
var ei="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ti=new Set("cancel close invalid load scroll toggle".split(" ").concat(ei)),ni="_reactListening"+Math.random().toString(36).slice(2),ri=null,oi=null,ai="function"==typeof setTimeout?setTimeout:void 0,li="function"==typeof clearTimeout?clearTimeout:void 0,ii=0,ui=Math.random().toString(36).slice(2),si="__reactFiber$"+ui,ci="__reactProps$"+ui,fi="__reactContainer$"+ui,di="__reactEvents$"+ui,pi=[],hi=-1,mi={},gi=pt(mi),vi=pt(!1),yi=mi,bi=null,wi=null,Ei=Pa,ki=xa,Si=ka,xi=Oa,_i=Ta,Ci=ja,Pi=Na,Oi=za,Ti=Ra,ji={},Ni=_a,zi=void 0!==Ca?Ca:function(){},Ri=null,Li=null,Mi=!1,Di=Sa(),Ai=1e4>Di?Sa:function(){return Sa()-Di},Ui=To.ReactCurrentBatchConfig,Ii=pt(null),Fi=null,Bi=null,qi=null,Wi=!1,$i=(new t.Component).refs,Vi={isMounted:function(e){return!!(e=e._reactInternals)&&W(e)===e},enqueueSetState:function(e,t,n){e=e._reactInternals
var r=kr(),o=Sr(e),a=Dt(r,o)
a.payload=t,null!=n&&(a.callback=n),At(e,a),xr(e,o,r)},enqueueReplaceState:function(e,t,n){e=e._reactInternals
var r=kr(),o=Sr(e),a=Dt(r,o)
a.tag=1,a.payload=t,null!=n&&(a.callback=n),At(e,a),xr(e,o,r)},enqueueForceUpdate:function(e,t){e=e._reactInternals
var n=kr(),r=Sr(e),o=Dt(n,r)
o.tag=2,null!=t&&(o.callback=t),At(e,o),xr(e,r,n)}},Gi=Array.isArray,Qi=Ht(!0),Hi=Ht(!1),Ki={},Ji=pt(Ki),Zi=pt(Ki),Yi=pt(Ki),Xi=pt(0),eu=null,tu=null,nu=!1,ru=[],ou=To.ReactCurrentDispatcher,au=To.ReactCurrentBatchConfig,lu=0,iu=null,uu=null,su=null,cu=!1,fu=!1,du={readContext:Rt,useCallback:sn,useContext:sn,useEffect:sn,useImperativeHandle:sn,useLayoutEffect:sn,useMemo:sn,useReducer:sn,useRef:sn,useState:sn,useDebugValue:sn,useDeferredValue:sn,useTransition:sn,useMutableSource:sn,useOpaqueIdentifier:sn,unstable_isNewReconciler:!1},pu={readContext:Rt,useCallback:function(e,t){return dn().memoizedState=[e,void 0===t?null:t],e},useContext:Rt,useEffect:Cn,useImperativeHandle:function(e,t,n){return n=null!=n?n.concat([e]):null,xn(4,2,Tn.bind(null,t,e),n)},useLayoutEffect:function(e,t){return xn(4,2,e,t)},useMemo:function(e,t){var n=dn()
return t=void 0===t?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=dn()
return t=void 0!==n?n(t):t,r.memoizedState=r.baseState=t,e=(e=r.queue={pending:null,dispatch:null,lastRenderedReducer:e,lastRenderedState:t}).dispatch=Mn.bind(null,iu,e),[r.memoizedState,e]},useRef:kn,useState:wn,useDebugValue:Nn,useDeferredValue:function(e){var t=wn(e),n=t[0],r=t[1]
return Cn((function(){var t=au.transition
au.transition=1
try{r(e)}finally{au.transition=t}}),[e]),n},useTransition:function(){var e=wn(!1),t=e[0]
return kn(e=Ln.bind(null,e[1])),[e,t]},useMutableSource:function(e,t,n){var r=dn()
return r.memoizedState={refs:{getSnapshot:t,setSnapshot:null},source:e,subscribe:n},yn(r,e,t,n)},useOpaqueIdentifier:function(){if(nu){var e=!1,t=function(e){return{$$typeof:Wo,toString:e,valueOf:e}}((function(){throw e||(e=!0,r("r:"+(ii++).toString(36))),Error(n(355))})),r=wn(t)[1]
return 0==(2&iu.mode)&&(iu.flags|=516,En(5,(function(){r("r:"+(ii++).toString(36))}),void 0,null)),t}return wn(t="r:"+(ii++).toString(36)),t},unstable_isNewReconciler:!1},hu={readContext:Rt,useCallback:zn,useContext:Rt,useEffect:Pn,useImperativeHandle:jn,useLayoutEffect:On,useMemo:Rn,useReducer:mn,useRef:Sn,useState:function(e){return mn(hn)},useDebugValue:Nn,useDeferredValue:function(e){var t=mn(hn),n=t[0],r=t[1]
return Pn((function(){var t=au.transition
au.transition=1
try{r(e)}finally{au.transition=t}}),[e]),n},useTransition:function(){var e=mn(hn)[0]
return[Sn().current,e]},useMutableSource:bn,useOpaqueIdentifier:function(){return mn(hn)[0]},unstable_isNewReconciler:!1},mu={readContext:Rt,useCallback:zn,useContext:Rt,useEffect:Pn,useImperativeHandle:jn,useLayoutEffect:On,useMemo:Rn,useReducer:gn,useRef:Sn,useState:function(e){return gn(hn)},useDebugValue:Nn,useDeferredValue:function(e){var t=gn(hn),n=t[0],r=t[1]
return Pn((function(){var t=au.transition
au.transition=1
try{r(e)}finally{au.transition=t}}),[e]),n},useTransition:function(){var e=gn(hn)[0]
return[Sn().current,e]},useMutableSource:bn,useOpaqueIdentifier:function(){return gn(hn)[0]},unstable_isNewReconciler:!1},gu=To.ReactCurrentOwner,vu=!1,yu={dehydrated:null,retryLane:0},bu=function(e,t,n,r){for(n=t.child;null!==n;){if(5===n.tag||6===n.tag)e.appendChild(n.stateNode)
else if(4!==n.tag&&null!==n.child){n.child.return=n,n=n.child
continue}if(n===t)break
for(;null===n.sibling;){if(null===n.return||n.return===t)return
n=n.return}n.sibling.return=n.return,n=n.sibling}},wu=function(e){},Eu=function(e,t,n,r,o){var a=e.memoizedProps
if(a!==r){switch(e=t.stateNode,Kt(Ji.current),o=null,n){case"input":a=v(e,a),r=v(e,r),o=[]
break
case"option":a=S(e,a),r=S(e,r),o=[]
break
case"select":a=Oo({},a,{value:void 0}),r=Oo({},r,{value:void 0}),o=[]
break
case"textarea":a=_(e,a),r=_(e,r),o=[]
break
default:"function"!=typeof a.onClick&&"function"==typeof r.onClick&&(e.onclick=nt)}var l
for(s in R(n,r),n=null,a)if(!r.hasOwnProperty(s)&&a.hasOwnProperty(s)&&null!=a[s])if("style"===s){var i=a[s]
for(l in i)i.hasOwnProperty(l)&&(n||(n={}),n[l]="")}else"dangerouslySetInnerHTML"!==s&&"children"!==s&&"suppressContentEditableWarning"!==s&&"suppressHydrationWarning"!==s&&"autoFocus"!==s&&(bo.hasOwnProperty(s)?o||(o=[]):(o=o||[]).push(s,null))
for(s in r){var u=r[s]
if(i=null!=a?a[s]:void 0,r.hasOwnProperty(s)&&u!==i&&(null!=u||null!=i))if("style"===s)if(i){for(l in i)!i.hasOwnProperty(l)||u&&u.hasOwnProperty(l)||(n||(n={}),n[l]="")
for(l in u)u.hasOwnProperty(l)&&i[l]!==u[l]&&(n||(n={}),n[l]=u[l])}else n||(o||(o=[]),o.push(s,n)),n=u
else"dangerouslySetInnerHTML"===s?(u=u?u.__html:void 0,i=i?i.__html:void 0,null!=u&&i!==u&&(o=o||[]).push(s,u)):"children"===s?"string"!=typeof u&&"number"!=typeof u||(o=o||[]).push(s,""+u):"suppressContentEditableWarning"!==s&&"suppressHydrationWarning"!==s&&(bo.hasOwnProperty(s)?(null!=u&&"onScroll"===s&&Qe("scroll",e),o||i===u||(o=[])):"object"==typeof u&&null!==u&&u.$$typeof===Wo?u.toString():(o=o||[]).push(s,u))}n&&(o=o||[]).push("style",n)
var s=o;(t.updateQueue=s)&&(t.flags|=4)}},ku=function(e,t,n,r){n!==r&&(t.flags|=4)},Su="function"==typeof WeakMap?WeakMap:Map,xu="function"==typeof WeakSet?WeakSet:Set,_u=Math.ceil,Cu=To.ReactCurrentDispatcher,Pu=To.ReactCurrentOwner,Ou=0,Tu=null,ju=null,Nu=0,zu=0,Ru=pt(0),Lu=0,Mu=null,Du=0,Au=0,Uu=0,Iu=0,Fu=null,Bu=0,qu=1/0,Wu=null,$u=!1,Vu=null,Gu=null,Qu=!1,Hu=null,Ku=90,Ju=[],Zu=[],Yu=null,Xu=0,es=null,ts=-1,ns=0,rs=0,os=null,as=!1,ls=function(e,t,r){var o=t.lanes
if(null!==e)if(e.memoizedProps!==t.pendingProps||vi.current)vu=!0
else{if(0==(r&o)){switch(vu=!1,t.tag){case 3:Vn(t),ln()
break
case 5:Yt(t)
break
case 1:vt(t.type)&&wt(t)
break
case 4:Jt(t,t.stateNode.containerInfo)
break
case 10:o=t.memoizedProps.value
var a=t.type._context
mt(Ii,a._currentValue),a._currentValue=o
break
case 13:if(null!==t.memoizedState)return 0!=(r&t.child.childLanes)?Gn(e,t,r):(mt(Xi,1&Xi.current),null!==(t=Xn(e,t,r))?t.sibling:null)
mt(Xi,1&Xi.current)
break
case 19:if(o=0!=(r&t.childLanes),0!=(64&e.flags)){if(o)return Yn(e,t,r)
t.flags|=64}if(null!==(a=t.memoizedState)&&(a.rendering=null,a.tail=null,a.lastEffect=null),mt(Xi,Xi.current),o)break
return null
case 23:case 24:return t.lanes=0,Fn(e,t,r)}return Xn(e,t,r)}vu=0!=(16384&e.flags)}else vu=!1
switch(t.lanes=0,t.tag){case 2:if(o=t.type,null!==e&&(e.alternate=null,t.alternate=null,t.flags|=2),e=t.pendingProps,a=gt(t,gi.current),zt(t,r),a=fn(null,t,o,e,a,r),t.flags|=1,"object"==typeof a&&null!==a&&"function"==typeof a.render&&void 0===a.$$typeof){if(t.tag=1,t.memoizedState=null,t.updateQueue=null,vt(o)){var l=!0
wt(t)}else l=!1
t.memoizedState=null!==a.state&&void 0!==a.state?a.state:null,Lt(t)
var i=o.getDerivedStateFromProps
"function"==typeof i&&Bt(t,o,i,e),a.updater=Vi,t.stateNode=a,a._reactInternals=t,Vt(t,o,e,r),t=$n(null,t,o,!0,l,r)}else t.tag=0,Dn(null,t,a,r),t=t.child
return t
case 16:a=t.elementType
e:{switch(null!==e&&(e.alternate=null,t.alternate=null,t.flags|=2),e=t.pendingProps,a=(l=a._init)(a._payload),t.type=a,l=t.tag=function(e){if("function"==typeof e)return Xr(e)?1:0
if(null!=e){if((e=e.$$typeof)===Ao)return 11
if(e===Fo)return 14}return 2}(a),e=Ot(a,e),l){case 0:t=qn(null,t,a,e,r)
break e
case 1:t=Wn(null,t,a,e,r)
break e
case 11:t=An(null,t,a,e,r)
break e
case 14:t=Un(null,t,a,Ot(a.type,e),o,r)
break e}throw Error(n(306,a,""))}return t
case 0:return o=t.type,a=t.pendingProps,qn(e,t,o,a=t.elementType===o?a:Ot(o,a),r)
case 1:return o=t.type,a=t.pendingProps,Wn(e,t,o,a=t.elementType===o?a:Ot(o,a),r)
case 3:if(Vn(t),o=t.updateQueue,null===e||null===o)throw Error(n(282))
if(o=t.pendingProps,a=null!==(a=t.memoizedState)?a.element:null,Mt(e,t),It(t,o,null,r),(o=t.memoizedState.element)===a)ln(),t=Xn(e,t,r)
else{if((l=(a=t.stateNode).hydrate)&&(tu=lt(t.stateNode.containerInfo.firstChild),eu=t,l=nu=!0),l){if(null!=(e=a.mutableSourceEagerHydrationData))for(a=0;a<e.length;a+=2)(l=e[a])._workInProgressVersionPrimary=e[a+1],ru.push(l)
for(r=Hi(t,null,o,r),t.child=r;r;)r.flags=-3&r.flags|1024,r=r.sibling}else Dn(e,t,o,r),ln()
t=t.child}return t
case 5:return Yt(t),null===e&&rn(t),o=t.type,a=t.pendingProps,l=null!==e?e.memoizedProps:null,i=a.children,ot(o,a)?i=null:null!==l&&ot(o,l)&&(t.flags|=16),Bn(e,t),Dn(e,t,i,r),t.child
case 6:return null===e&&rn(t),null
case 13:return Gn(e,t,r)
case 4:return Jt(t,t.stateNode.containerInfo),o=t.pendingProps,null===e?t.child=Qi(t,null,o,r):Dn(e,t,o,r),t.child
case 11:return o=t.type,a=t.pendingProps,An(e,t,o,a=t.elementType===o?a:Ot(o,a),r)
case 7:return Dn(e,t,t.pendingProps,r),t.child
case 8:case 12:return Dn(e,t,t.pendingProps.children,r),t.child
case 10:e:{o=t.type._context,a=t.pendingProps,i=t.memoizedProps,l=a.value
var u=t.type._context
if(mt(Ii,u._currentValue),u._currentValue=l,null!==i)if(u=i.value,0==(l=Ql(u,l)?0:0|("function"==typeof o._calculateChangedBits?o._calculateChangedBits(u,l):1073741823))){if(i.children===a.children&&!vi.current){t=Xn(e,t,r)
break e}}else for(null!==(u=t.child)&&(u.return=t);null!==u;){var s=u.dependencies
if(null!==s){i=u.child
for(var c=s.firstContext;null!==c;){if(c.context===o&&0!=(c.observedBits&l)){1===u.tag&&((c=Dt(-1,r&-r)).tag=2,At(u,c)),u.lanes|=r,null!==(c=u.alternate)&&(c.lanes|=r),Nt(u.return,r),s.lanes|=r
break}c=c.next}}else i=10===u.tag&&u.type===t.type?null:u.child
if(null!==i)i.return=u
else for(i=u;null!==i;){if(i===t){i=null
break}if(null!==(u=i.sibling)){u.return=i.return,i=u
break}i=i.return}u=i}Dn(e,t,a.children,r),t=t.child}return t
case 9:return a=t.type,o=(l=t.pendingProps).children,zt(t,r),o=o(a=Rt(a,l.unstable_observedBits)),t.flags|=1,Dn(e,t,o,r),t.child
case 14:return l=Ot(a=t.type,t.pendingProps),Un(e,t,a,l=Ot(a.type,l),o,r)
case 15:return In(e,t,t.type,t.pendingProps,o,r)
case 17:return o=t.type,a=t.pendingProps,a=t.elementType===o?a:Ot(o,a),null!==e&&(e.alternate=null,t.alternate=null,t.flags|=2),t.tag=1,vt(o)?(e=!0,wt(t)):e=!1,zt(t,r),Wt(t,o,a),Vt(t,o,a,r),$n(null,t,o,!0,e,r)
case 19:return Yn(e,t,r)
case 23:case 24:return Fn(e,t,r)}throw Error(n(156,t.tag))},is=function(e,t,n,r){return new Yr(e,t,n,r)}
ho.prototype.render=function(e){io(e,this._internalRoot,null,null)},ho.prototype.unmount=function(){var e=this._internalRoot,t=e.containerInfo
io(null,e,null,(function(){t[fi]=null}))}
var us=function(e){13===e.tag&&(xr(e,4,kr()),co(e,4))},ss=function(e){13===e.tag&&(xr(e,67108864,kr()),co(e,67108864))},cs=function(e){if(13===e.tag){var t=kr(),n=Sr(e)
xr(e,n,t),co(e,n)}},fs=function(e,t){return t()}
oa=function(e,t,r){switch(t){case"input":if(w(e,r),t=r.name,"radio"===r.type&&null!=t){for(r=e;r.parentNode;)r=r.parentNode
for(r=r.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<r.length;t++){var o=r[t]
if(o!==e&&o.form===e.form){var a=ft(o)
if(!a)throw Error(n(90))
m(o),w(o,a)}}}break
case"textarea":P(e,r)
break
case"select":null!=(t=r.value)&&x(e,!!r.multiple,t,!1)}},function(e,t,n,r){ia=e,ua=function(e,t,n,r,o){var a=Ou
Ou|=4
try{return xt(98,e.bind(null,t,n,r,o))}finally{0===(Ou=a)&&(Er(),Ct())}},sa=function(){0==(49&Ou)&&(function(){if(null!==Yu){var e=Yu
Yu=null,e.forEach((function(e){e.expiredLanes|=24&e.pendingLanes,Cr(e,Ai())}))}Ct()}(),$r())},ca=function(e,t){var n=Ou
Ou|=2
try{return e(t)}finally{0===(Ou=n)&&(Er(),Ct())}}}(jr)
var ds={Events:[st,ct,ft,A,U,$r,{current:!1}]};(function(e){if(e={bundleType:e.bundleType,version:e.version,rendererPackageName:e.rendererPackageName,rendererConfig:e.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:To.ReactCurrentDispatcher,findHostInstanceByFiber:fo,findFiberByHostInstance:e.findFiberByHostInstance||po,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null},"undefined"==typeof __REACT_DEVTOOLS_GLOBAL_HOOK__)e=!1
else{var t=__REACT_DEVTOOLS_GLOBAL_HOOK__
if(!t.isDisabled&&t.supportsFiber)try{bi=t.inject(e),wi=t}catch(n){}e=!0}})({findFiberByHostInstance:ut,bundleType:0,version:"17.0.2",rendererPackageName:"react-dom"}),e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ds,e.createPortal=vo,e.findDOMNode=function(e){if(null==e)return null
if(1===e.nodeType)return e
var t=e._reactInternals
if(void 0===t){if("function"==typeof e.render)throw Error(n(188))
throw Error(n(268,Object.keys(e)))}return e=null===(e=G(t))?null:e.stateNode},e.flushSync=function(e,t){var n=Ou
if(0!=(48&n))return e(t)
Ou|=1
try{if(e)return xt(99,e.bind(null,t))}finally{Ou=n,Ct()}},e.hydrate=function(e,t,r){if(!mo(t))throw Error(n(200))
return go(null,e,t,!0,r)},e.render=function(e,t,r){if(!mo(t))throw Error(n(200))
return go(null,e,t,!1,r)},e.unmountComponentAtNode=function(e){if(!mo(e))throw Error(n(40))
return!!e._reactRootContainer&&(Nr((function(){go(null,null,e,!1,(function(){e._reactRootContainer=null,e[fi]=null}))})),!0)},e.unstable_batchedUpdates=jr,e.unstable_createPortal=function(e,t){return vo(e,t,2<arguments.length&&void 0!==arguments[2]?arguments[2]:null)},e.unstable_renderSubtreeIntoContainer=function(e,t,r,o){if(!mo(r))throw Error(n(200))
if(null==e||void 0===e._reactInternals)throw Error(n(38))
return go(e,t,r,!1,o)},e.version="17.0.2"},"object"==typeof exports&&"undefined"!=typeof module?n(exports,require("react")):"function"==typeof e&&e.amd?e(["exports","react"],n):n((t=t||self).ReactDOM={},t.React)})()}(function(){function e(){var e=Array.prototype.slice.call(arguments)
return e.unshift("react-dom"),define.apply(null,e)}return e.amd=!0,e}()),function(e){var t,n
t=this,n=function(e){"use strict"
var t=Object.freeze({__proto__:null,get start(){return Ae},get ensureJQuerySupport(){return fe},get setBootstrapMaxTime(){return G},get setMountMaxTime(){return Q},get setUnmountMaxTime(){return H},get setUnloadMaxTime(){return K},get registerApplication(){return Se},get unregisterApplication(){return _e},get getMountedApps(){return we},get getAppStatus(){return ke},get unloadApplication(){return Ce},get checkActivityFunctions(){return xe},get getAppNames(){return Ee},get pathToActiveWhen(){return Te},get navigateToUrl(){return re},get triggerAppChange(){return Re},get addErrorHandler(){return u},get removeErrorHandler(){return s},get mountRootParcel(){return B},get NOT_LOADED(){return d},get LOADING_SOURCE_CODE(){return p},get NOT_BOOTSTRAPPED(){return h},get BOOTSTRAPPING(){return m},get NOT_MOUNTED(){return g},get MOUNTING(){return v},get UPDATING(){return b},get LOAD_ERROR(){return k},get MOUNTED(){return y},get UNLOADING(){return E},get UNMOUNTING(){return w},get SKIP_BECAUSE_BROKEN(){return S}})
function n(e){return(n="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function r(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var o=("undefined"!=typeof globalThis?globalThis:"undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof self?self:{}).CustomEvent,a=function(){try{var e=new o("cat",{detail:{foo:"bar"}})
return"cat"===e.type&&"bar"===e.detail.foo}catch(e){}return!1}()?o:"undefined"!=typeof document&&"function"==typeof document.createEvent?function(e,t){var n=document.createEvent("CustomEvent")
return t?n.initCustomEvent(e,t.bubbles,t.cancelable,t.detail):n.initCustomEvent(e,!1,!1,void 0),n}:function(e,t){var n=document.createEventObject()
return n.type=e,t?(n.bubbles=Boolean(t.bubbles),n.cancelable=Boolean(t.cancelable),n.detail=t.detail):(n.bubbles=!1,n.cancelable=!1,n.detail=void 0),n},l=[]
function i(e,t,n){var r=f(e,t,n)
l.length?l.forEach((function(e){return e(r)})):setTimeout((function(){throw r}))}function u(e){if("function"!=typeof e)throw Error(c(28,!1))
l.push(e)}function s(e){if("function"!=typeof e)throw Error(c(29,!1))
var t=!1
return l=l.filter((function(n){var r=n===e
return t=t||r,!r})),t}function c(e,t){for(var n=arguments.length,r=new Array(n>2?n-2:0),o=2;o<n;o++)r[o-2]=arguments[o]
return"single-spa minified message #".concat(e,": ").concat(t?t+" ":"","See https://single-spa.js.org/error/?code=").concat(e).concat(r.length?"&arg=".concat(r.join("&arg=")):"")}function f(e,t,n){var r,o="".concat(O(t)," '").concat(C(t),"' died in status ").concat(t.status,": ")
if(e instanceof Error){try{e.message=o+e.message}catch(e){}r=e}else{console.warn(c(30,!1,t.status,C(t)))
try{r=Error(o+JSON.stringify(e))}catch(t){r=e}}return r.appOrParcelName=C(t),t.status=n,r}var d="NOT_LOADED",p="LOADING_SOURCE_CODE",h="NOT_BOOTSTRAPPED",m="BOOTSTRAPPING",g="NOT_MOUNTED",v="MOUNTING",y="MOUNTED",b="UPDATING",w="UNMOUNTING",E="UNLOADING",k="LOAD_ERROR",S="SKIP_BECAUSE_BROKEN"
function x(e){return e.status===y}function _(e){try{return e.activeWhen(window.location)}catch(t){return i(t,e,S),!1}}function C(e){return e.name}function P(e){return Boolean(e.unmountThisParcel)}function O(e){return P(e)?"parcel":"application"}function T(){for(var e=arguments.length-1;e>0;e--)for(var t in arguments[e])"__proto__"!==t&&(arguments[e-1][t]=arguments[e][t])
return arguments[0]}function j(e,t){for(var n=0;n<e.length;n++)if(t(e[n]))return e[n]
return null}function N(e){return e&&("function"==typeof e||(t=e,Array.isArray(t)&&!j(t,(function(e){return"function"!=typeof e}))))
var t}function z(e,t){var n=e[t]||[]
0===(n=Array.isArray(n)?n:[n]).length&&(n=[function(){return Promise.resolve()}])
var r=O(e),o=C(e)
return function(e){return n.reduce((function(n,a,l){return n.then((function(){var n=a(e)
return R(n)?n:Promise.reject(c(15,!1,r,o,t,l))}))}),Promise.resolve())}}function R(e){return e&&"function"==typeof e.then&&"function"==typeof e.catch}function L(e,t){return Promise.resolve().then((function(){return e.status!==h?e:(e.status=m,e.bootstrap?J(e,"bootstrap").then(n).catch((function(n){if(t)throw f(n,e,S)
return i(n,e,S),e})):Promise.resolve().then(n))}))
function n(){return e.status=g,e}}function M(e,t){return Promise.resolve().then((function(){if(e.status!==y)return e
e.status=w
var n=Object.keys(e.parcels).map((function(t){return e.parcels[t].unmountThisParcel()}))
return Promise.all(n).then(r,(function(n){return r().then((function(){var r=Error(n.message)
if(t)throw f(r,e,S)
i(r,e,S)}))})).then((function(){return e}))
function r(){return J(e,"unmount").then((function(){e.status=g})).catch((function(n){if(t)throw f(n,e,S)
i(n,e,S)}))}}))}var D=!1,A=!1
function U(e,t){return Promise.resolve().then((function(){return e.status!==g?e:(D||(window.dispatchEvent(new a("single-spa:before-first-mount")),D=!0),J(e,"mount").then((function(){return e.status=y,A||(window.dispatchEvent(new a("single-spa:first-mount")),A=!0),e})).catch((function(n){return e.status=y,M(e,!0).then(r,r)
function r(){if(t)throw f(n,e,S)
return i(n,e,S),e}})))}))}var I=0,F={parcels:{}}
function B(){return q.apply(F,arguments)}function q(e,t){var r=this
if(!e||"object"!==n(e)&&"function"!=typeof e)throw Error(c(2,!1))
if(e.name&&"string"!=typeof e.name)throw Error(c(3,!1,n(e.name)))
if("object"!==n(t))throw Error(c(4,!1,name,n(t)))
if(!t.domElement)throw Error(c(5,!1,name))
var o,a=I++,l="function"==typeof e,i=l?e:function(){return Promise.resolve(e)},u={id:a,parcels:{},status:l?p:h,customProps:t,parentName:C(r),unmountThisParcel:function(){return w.then((function(){if(u.status!==y)throw Error(c(6,!1,name,u.status))
return M(u,!0)})).then((function(e){return u.parentName&&delete r.parcels[u.id],e})).then((function(e){return d(e),e})).catch((function(e){throw u.status=S,m(e),e}))}}
r.parcels[a]=u
var s=i()
if(!s||"function"!=typeof s.then)throw Error(c(7,!1))
var d,m,v=(s=s.then((function(e){if(!e)throw Error(c(8,!1))
var t=e.name||"parcel-".concat(a)
if(Object.prototype.hasOwnProperty.call(e,"bootstrap")&&!N(e.bootstrap))throw Error(c(9,!1,t))
if(!N(e.mount))throw Error(c(10,!1,t))
if(!N(e.unmount))throw Error(c(11,!1,t))
if(e.update&&!N(e.update))throw Error(c(12,!1,t))
var n=z(e,"bootstrap"),r=z(e,"mount"),l=z(e,"unmount")
u.status=h,u.name=t,u.bootstrap=n,u.mount=r,u.unmount=l,u.timeouts=Z(e.timeouts),e.update&&(u.update=z(e,"update"),o.update=function(e){return u.customProps=e,W(function(e){return Promise.resolve().then((function(){if(e.status!==y)throw Error(c(32,!1,C(e)))
return e.status=b,J(e,"update").then((function(){return e.status=y,e})).catch((function(t){throw f(t,e,S)}))}))}(u))})}))).then((function(){return L(u,!0)})),w=v.then((function(){return U(u,!0)})),E=new Promise((function(e,t){d=e,m=t}))
return o={mount:function(){return W(Promise.resolve().then((function(){if(u.status!==g)throw Error(c(13,!1,name,u.status))
return r.parcels[a]=u,U(u)})))},unmount:function(){return W(u.unmountThisParcel())},getStatus:function(){return u.status},loadPromise:W(s),bootstrapPromise:W(v),mountPromise:W(w),unmountPromise:W(E)}}function W(e){return e.then((function(){return null}))}function $(e){var r=C(e),o="function"==typeof e.customProps?e.customProps(r,window.location):e.customProps;("object"!==n(o)||null===o||Array.isArray(o))&&(o={},console.warn(c(40,!1),r,o))
var a=T({},o,{name:r,mountParcel:q.bind(e),singleSpa:t})
return P(e)&&(a.unmountSelf=e.unmountThisParcel),a}var V={bootstrap:{millis:4e3,dieOnTimeout:!1,warningMillis:1e3},mount:{millis:3e3,dieOnTimeout:!1,warningMillis:1e3},unmount:{millis:3e3,dieOnTimeout:!1,warningMillis:1e3},unload:{millis:3e3,dieOnTimeout:!1,warningMillis:1e3},update:{millis:3e3,dieOnTimeout:!1,warningMillis:1e3}}
function G(e,t,n){if("number"!=typeof e||e<=0)throw Error(c(16,!1))
V.bootstrap={millis:e,dieOnTimeout:t,warningMillis:n||1e3}}function Q(e,t,n){if("number"!=typeof e||e<=0)throw Error(c(17,!1))
V.mount={millis:e,dieOnTimeout:t,warningMillis:n||1e3}}function H(e,t,n){if("number"!=typeof e||e<=0)throw Error(c(18,!1))
V.unmount={millis:e,dieOnTimeout:t,warningMillis:n||1e3}}function K(e,t,n){if("number"!=typeof e||e<=0)throw Error(c(19,!1))
V.unload={millis:e,dieOnTimeout:t,warningMillis:n||1e3}}function J(e,t){var n=e.timeouts[t],r=n.warningMillis,o=O(e)
return new Promise((function(a,l){var i=!1,u=!1
e[t]($(e)).then((function(e){i=!0,a(e)})).catch((function(e){i=!0,l(e)})),setTimeout((function(){return f(1)}),r),setTimeout((function(){return f(!0)}),n.millis)
var s=c(31,!1,t,o,C(e),n.millis)
function f(e){if(!i)if(!0===e)u=!0,n.dieOnTimeout?l(Error(s)):console.error(s)
else if(!u){var t=e,o=t*r
console.warn(s),o+r<n.millis&&setTimeout((function(){return f(t+1)}),r)}}}))}function Z(e){var t={}
for(var n in V)t[n]=T({},V[n],e&&e[n]||{})
return t}function Y(e){return Promise.resolve().then((function(){return e.loadPromise?e.loadPromise:e.status!==d&&e.status!==k?e:(e.status=p,e.loadPromise=Promise.resolve().then((function(){var o=e.loadApp($(e))
if(!R(o))throw r=!0,Error(c(33,!1,C(e)))
return o.then((function(r){var o
e.loadErrorTime=null,"object"!==n(t=r)&&(o=34),Object.prototype.hasOwnProperty.call(t,"bootstrap")&&!N(t.bootstrap)&&(o=35),N(t.mount)||(o=36),N(t.unmount)||(o=37)
var a=O(t)
if(o){var l
try{l=JSON.stringify(t)}catch(e){}return console.error(c(o,!1,a,C(e),l),t),i(void 0,e,S),e}return t.devtools&&t.devtools.overlays&&(e.devtools.overlays=T({},e.devtools.overlays,t.devtools.overlays)),e.status=h,e.bootstrap=z(t,"bootstrap"),e.mount=z(t,"mount"),e.unmount=z(t,"unmount"),e.unload=z(t,"unload"),e.timeouts=Z(t.timeouts),delete e.loadPromise,e}))})).catch((function(t){var n
return delete e.loadPromise,r?n=S:(n=k,e.loadErrorTime=(new Date).getTime()),i(t,e,n),e})))
var t,r}))}var X,ee="undefined"!=typeof window,te={hashchange:[],popstate:[]},ne=["hashchange","popstate"]
function re(e){var t
if("string"==typeof e)t=e
else if(this&&this.href)t=this.href
else{if(!(e&&e.currentTarget&&e.currentTarget.href&&e.preventDefault))throw Error(c(14,!1))
t=e.currentTarget.href,e.preventDefault()}var n=se(window.location.href),r=se(t)
0===t.indexOf("#")?window.location.hash=r.hash:n.host!==r.host&&r.host?window.location.href=t:r.pathname===n.pathname&&r.search===n.search?window.location.hash=r.hash:window.history.pushState(null,null,t)}function oe(e){var t=this
if(e){var n=e[0].type
ne.indexOf(n)>=0&&te[n].forEach((function(n){try{n.apply(t,e)}catch(e){setTimeout((function(){throw e}))}}))}}function ae(){Le([],arguments)}function le(e,t){return function(){var n=window.location.href,r=e.apply(this,arguments),o=window.location.href
return X&&n===o||(Ue()?window.dispatchEvent(function(e,t){var n
try{n=new PopStateEvent("popstate",{state:e})}catch(t){(n=document.createEvent("PopStateEvent")).initPopStateEvent("popstate",!1,!1,e)}return n.singleSpa=!0,n.singleSpaTrigger=t,n}(window.history.state,t)):Le([])),r}}if(ee){window.addEventListener("hashchange",ae),window.addEventListener("popstate",ae)
var ie=window.addEventListener,ue=window.removeEventListener
window.addEventListener=function(e,t){if(!("function"==typeof t&&ne.indexOf(e)>=0)||j(te[e],(function(e){return e===t})))return ie.apply(this,arguments)
te[e].push(t)},window.removeEventListener=function(e,t){if(!("function"==typeof t&&ne.indexOf(e)>=0))return ue.apply(this,arguments)
te[e]=te[e].filter((function(e){return e!==t}))},window.history.pushState=le(window.history.pushState,"pushState"),window.history.replaceState=le(window.history.replaceState,"replaceState"),window.singleSpaNavigate?console.warn(c(41,!1)):window.singleSpaNavigate=re}function se(e){var t=document.createElement("a")
return t.href=e,t}var ce=!1
function fe(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:window.jQuery
if(e||window.$&&window.$.fn&&window.$.fn.jquery&&(e=window.$),e&&!ce){var t=e.fn.on,n=e.fn.off
e.fn.on=function(e,n){return de.call(this,t,window.addEventListener,e,n,arguments)},e.fn.off=function(e,t){return de.call(this,n,window.removeEventListener,e,t,arguments)},ce=!0}}function de(e,t,n,r,o){return"string"!=typeof n?e.apply(this,o):(n.split(/\s+/).forEach((function(e){ne.indexOf(e)>=0&&(t(e,r),n=n.replace(e,""))})),""===n.trim()?this:e.apply(this,o))}var pe={}
function he(e){return Promise.resolve().then((function(){var t=pe[C(e)]
if(!t)return e
if(e.status===d)return me(e,t),e
if(e.status===E)return t.promise.then((function(){return e}))
if(e.status!==g&&e.status!==k)return e
var n=e.status===k?Promise.resolve():J(e,"unload")
return e.status=E,n.then((function(){return me(e,t),e})).catch((function(n){return function(e,t,n){delete pe[C(e)],delete e.bootstrap,delete e.mount,delete e.unmount,delete e.unload,i(n,e,S),t.reject(n)}(e,t,n),e}))}))}function me(e,t){delete pe[C(e)],delete e.bootstrap,delete e.mount,delete e.unmount,delete e.unload,e.status=d,t.resolve()}function ge(e,t,n,r){pe[C(e)]={app:e,resolve:n,reject:r},Object.defineProperty(pe[C(e)],"promise",{get:t})}function ve(e){return pe[e]}var ye=[]
function be(){var e=[],t=[],n=[],r=[],o=(new Date).getTime()
return ye.forEach((function(a){var l=a.status!==S&&_(a)
switch(a.status){case k:l&&o-a.loadErrorTime>=200&&n.push(a)
break
case d:case p:l&&n.push(a)
break
case h:case g:!l&&ve(C(a))?e.push(a):l&&r.push(a)
break
case y:l||t.push(a)}})),{appsToUnload:e,appsToUnmount:t,appsToLoad:n,appsToMount:r}}function we(){return ye.filter(x).map(C)}function Ee(){return ye.map(C)}function ke(e){var t=j(ye,(function(t){return C(t)===e}))
return t?t.status:null}function Se(e,t,r,o){var a=function(e,t,r,o){var a,l={name:null,loadApp:null,activeWhen:null,customProps:null}
return"object"===n(e)?(function(e){if(Array.isArray(e)||null===e)throw Error(c(39,!1))
var t=["name","app","activeWhen","customProps"],r=Object.keys(e).reduce((function(e,n){return t.indexOf(n)>=0?e:e.concat(n)}),[])
if(0!==r.length)throw Error(c(38,!1,t.join(", "),r.join(", ")))
if("string"!=typeof e.name||0===e.name.length)throw Error(c(20,!1))
if("object"!==n(e.app)&&"function"!=typeof e.app)throw Error(c(20,!1))
var o=function(e){return"string"==typeof e||"function"==typeof e}
if(!(o(e.activeWhen)||Array.isArray(e.activeWhen)&&e.activeWhen.every(o)))throw Error(c(24,!1))
if(!Oe(e.customProps))throw Error(c(22,!1))}(e),l.name=e.name,l.loadApp=e.app,l.activeWhen=e.activeWhen,l.customProps=e.customProps):(function(e,t,n,r){if("string"!=typeof e||0===e.length)throw Error(c(20,!1))
if(!t)throw Error(c(23,!1))
if("function"!=typeof n)throw Error(c(24,!1))
if(!Oe(r))throw Error(c(22,!1))}(e,t,r,o),l.name=e,l.loadApp=t,l.activeWhen=r,l.customProps=o),l.loadApp="function"!=typeof(a=l.loadApp)?function(){return Promise.resolve(a)}:a,l.customProps=function(e){return e||{}}(l.customProps),l.activeWhen=function(e){var t=Array.isArray(e)?e:[e]
return t=t.map((function(e){return"function"==typeof e?e:Te(e)})),function(e){return t.some((function(t){return t(e)}))}}(l.activeWhen),l}(e,t,r,o)
if(-1!==Ee().indexOf(a.name))throw Error(c(21,!1,a.name))
ye.push(T({loadErrorTime:null,status:d,parcels:{},devtools:{overlays:{options:{},selectors:[]}}},a)),ee&&(fe(),Le())}function xe(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:window.location
return ye.filter((function(t){return t.activeWhen(e)})).map(C)}function _e(e){if(0===ye.filter((function(t){return C(t)===e})).length)throw Error(c(25,!1,e))
return Ce(e).then((function(){var t=ye.map(C).indexOf(e)
ye.splice(t,1)}))}function Ce(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{waitForUnmount:!1}
if("string"!=typeof e)throw Error(c(26,!1))
var n=j(ye,(function(t){return C(t)===e}))
if(!n)throw Error(c(27,!1,e))
var r,o=ve(C(n))
if(t&&t.waitForUnmount){if(o)return o.promise
var a=new Promise((function(e,t){ge(n,(function(){return a}),e,t)}))
return a}return o?(r=o.promise,Pe(n,o.resolve,o.reject)):r=new Promise((function(e,t){ge(n,(function(){return r}),e,t),Pe(n,e,t)})),r}function Pe(e,t,n){M(e).then(he).then((function(){t(),setTimeout((function(){Le()}))})).catch(n)}function Oe(e){return!e||"function"==typeof e||"object"===n(e)&&null!==e&&!Array.isArray(e)}function Te(e,t){var n=function(e,t){var n=0,r=!1,o="^"
"/"!==e[0]&&(e="/"+e)
for(var a=0;a<e.length;a++){var l=e[a];(!r&&":"===l||r&&"/"===l)&&i(a)}return i(e.length),new RegExp(o,"i")
function i(a){var l=e.slice(n,a).replace(/[|\\{}()[\]^$+*?.]/g,"\\$&")
if(o+=r?"[^/]+/?":l,a===e.length)if(r)t&&(o+="$")
else{var i=t?"":".*"
o="/"===o.charAt(o.length-1)?"".concat(o).concat(i,"$"):"".concat(o,"(/").concat(i,")?(#.*)?$")}r=!r,n=a}}(e,t)
return function(e){var t=e.origin
t||(t="".concat(e.protocol,"//").concat(e.host))
var r=e.href.replace(t,"").replace(e.search,"").split("?")[0]
return n.test(r)}}var je=!1,Ne=[],ze=ee&&window.location.href
function Re(){return Le()}function Le(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1?arguments[1]:void 0
if(je)return new Promise((function(e,n){Ne.push({resolve:e,reject:n,eventArguments:t})}))
var n,o=be(),l=o.appsToUnload,i=o.appsToUnmount,u=o.appsToLoad,s=o.appsToMount,c=!1,f=ze,p=ze=window.location.href
return Ue()?(je=!0,n=l.concat(u,i,s),Promise.resolve().then((function(){if(window.dispatchEvent(new a(0===n.length?"single-spa:before-no-app-change":"single-spa:before-app-change",b(!0))),window.dispatchEvent(new a("single-spa:before-routing-event",b(!0,{cancelNavigation:h}))),c)return window.dispatchEvent(new a("single-spa:before-mount-routing-event",b(!0))),m(),void re(f)
var t=l.map(he),r=i.map(M).map((function(e){return e.then(he)})).concat(t),o=Promise.all(r)
o.then((function(){window.dispatchEvent(new a("single-spa:before-mount-routing-event",b(!0)))}))
var d=u.map((function(e){return Y(e).then((function(e){return Me(e,o)}))})),p=s.filter((function(e){return u.indexOf(e)<0})).map((function(e){return Me(e,o)}))
return o.catch((function(e){throw v(),e})).then((function(){return v(),Promise.all(d.concat(p)).catch((function(t){throw e.forEach((function(e){return e.reject(t)})),t})).then(m)}))}))):(n=u,Promise.resolve().then((function(){var e=u.map(Y)
return Promise.all(e).then(v).then((function(){return[]})).catch((function(e){throw v(),e}))})))
function h(){c=!0}function m(){var t=we()
e.forEach((function(e){return e.resolve(t)}))
try{var r=0===n.length?"single-spa:no-app-change":"single-spa:app-change"
window.dispatchEvent(new a(r,b())),window.dispatchEvent(new a("single-spa:routing-event",b()))}catch(e){setTimeout((function(){throw e}))}if(je=!1,Ne.length>0){var o=Ne
Ne=[],Le(o)}return t}function v(){e.forEach((function(e){oe(e.eventArguments)})),oe(t)}function b(){var e,o=arguments.length>0&&void 0!==arguments[0]&&arguments[0],a=arguments.length>1?arguments[1]:void 0,h={},m=(r(e={},y,[]),r(e,g,[]),r(e,d,[]),r(e,S,[]),e)
o?(u.concat(s).forEach((function(e,t){b(e,y)})),l.forEach((function(e){b(e,d)})),i.forEach((function(e){b(e,g)}))):n.forEach((function(e){b(e)}))
var v={detail:{newAppStatuses:h,appsByNewStatus:m,totalAppChanges:n.length,originalEvent:null==t?void 0:t[0],oldUrl:f,newUrl:p,navigationIsCanceled:c}}
return a&&T(v.detail,a),v
function b(e,t){var n=C(e)
t=t||ke(n),h[n]=t,(m[t]=m[t]||[]).push(n)}}}function Me(e,t){return _(e)?L(e).then((function(e){return t.then((function(){return _(e)?U(e):e}))})):t.then((function(){return e}))}var De=!1
function Ae(e){var t
De=!0,e&&e.urlRerouteOnly&&(t=e.urlRerouteOnly,X=t),ee&&Le()}function Ue(){return De}ee&&setTimeout((function(){De||console.warn(c(1,!1))}),5e3)
var Ie={getRawAppData:function(){return[].concat(ye)},reroute:Le,NOT_LOADED:d,toLoadPromise:Y,toBootstrapPromise:L,unregisterApplication:_e}
ee&&window.__SINGLE_SPA_DEVTOOLS__&&(window.__SINGLE_SPA_DEVTOOLS__.exposedMethods=Ie),e.BOOTSTRAPPING=m,e.LOADING_SOURCE_CODE=p,e.LOAD_ERROR=k,e.MOUNTED=y,e.MOUNTING=v,e.NOT_BOOTSTRAPPED=h,e.NOT_LOADED=d,e.NOT_MOUNTED=g,e.SKIP_BECAUSE_BROKEN=S,e.UNLOADING=E,e.UNMOUNTING=w,e.UPDATING=b,e.addErrorHandler=u,e.checkActivityFunctions=xe,e.ensureJQuerySupport=fe,e.getAppNames=Ee,e.getAppStatus=ke,e.getMountedApps=we,e.mountRootParcel=B,e.navigateToUrl=re,e.pathToActiveWhen=Te,e.registerApplication=Se,e.removeErrorHandler=s,e.setBootstrapMaxTime=G,e.setMountMaxTime=Q,e.setUnloadMaxTime=K,e.setUnmountMaxTime=H,e.start=Ae,e.triggerAppChange=Re,e.unloadApplication=Ce,e.unregisterApplication=_e,Object.defineProperty(e,"__esModule",{value:!0})},"object"==typeof exports&&"undefined"!=typeof module?n(exports):"function"==typeof e&&e.amd?e(["exports"],n):n((t=t||self).singleSpa={})}(function(){function e(){var e=Array.prototype.slice.call(arguments)
return e.unshift("single-spa"),define.apply(null,e)}return e.amd=!0,e}()),function(e){var t,n
t=this,n=function(e){"use strict"
function t(e){return(t="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function n(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function r(e,t){var n=Object.keys(e)
if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e)
t&&(r=r.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,r)}return n}e.SingleSpaContext=null
var o={React:null,ReactDOM:null,rootComponent:null,loadRootComponent:null,suppressComponentDidCatchWarning:!1,domElements:{},errorBoundary:null,domElementGetter:null,parcelCanUpdate:!0}
function a(e,t){return e.rootComponent?Promise.resolve():e.loadRootComponent(t).then((function(t){e.rootComponent=t}))}function l(e,t){return new Promise((function(n,r){e.suppressComponentDidCatchWarning||!function(e){if(!(e&&"string"==typeof e.version&&e.version.indexOf(".")>=0))return!1
var t=e.version.slice(0,e.version.indexOf("."))
try{return Number(t)>=16}catch(e){return!1}}(e.React)||e.errorBoundary||(e.rootComponent.prototype?e.rootComponent.prototype.componentDidCatch||console.warn("single-spa-react: ".concat(t.name||t.appName||t.childAppName,"'s rootComponent should implement componentDidCatch to avoid accidentally unmounting the entire single-spa application.")):console.warn("single-spa-react: ".concat(t.name||t.appName||t.childAppName,"'s rootComponent does not implement an error boundary.  If using a functional component, consider providing an opts.errorBoundary to singleSpaReact(opts).")))
var o=function(e,t){return(t=t&&t.customProps?t.customProps:t).domElement?function(){return t.domElement}:t.domElementGetter?t.domElementGetter:e.domElementGetter?e.domElementGetter:function(e){var t=e.appName||e.name
if(!t)throw Error("single-spa-react was not given an application name as a prop, so it can't make a unique dom element container for the react application")
var n="single-spa-application:".concat(t)
return function(){var e=document.getElementById(n)
return e||((e=document.createElement("div")).id=n,document.body.appendChild(e)),e}}(t)}(e,t)
if("function"!=typeof o)throw new Error("single-spa-react: the domElementGetter for react application '".concat(t.appName||t.name,"' is not a function"))
var a=c(e,t),l=function(e,t){var n=e(t)
if(!n)throw new Error("single-spa-react: domElementGetter function for application '".concat(t.appName||t.name,"' did not return a valid dom element. Please pass a valid domElement or domElementGetter via opts or props"))
return n}(o,t)
s({elementToRender:a,domElement:l,whenFinished:function(){n(this)},opts:e}),e.domElements[t.name]=l}))}function i(e,t){return Promise.resolve().then((function(){e.ReactDOM.unmountComponentAtNode(e.domElements[t.name]),delete e.domElements[t.name]}))}function u(e,t){return new Promise((function(n,r){s({elementToRender:c(e,t),domElement:e.domElements[t.name],whenFinished:function(){n(this)},opts:e})}))}function s(e){var t=e.opts,n=e.elementToRender,r=e.domElement,o=e.whenFinished
return"createRoot"===t.renderType?t.ReactDOM.createRoot(r).render(n,o):"createBlockingRoot"===t.renderType?t.ReactDOM.createBlockingRoot(r).render(n,o):"hydrate"===t.renderType?t.ReactDOM.hydrate(n,r,o):t.ReactDOM.render(n,r,o)}function c(t,n){var r=t.React.createElement(t.rootComponent,n),o=e.SingleSpaContext?t.React.createElement(e.SingleSpaContext.Provider,{value:n},r):r
return t.errorBoundary&&(t.errorBoundaryClass=t.errorBoundaryClass||function(e){function t(n){e.React.Component.apply(this,arguments),this.state={caughtError:null,caughtErrorInfo:null},t.displayName="SingleSpaReactErrorBoundary(".concat(n.name,")")}return t.prototype=Object.create(e.React.Component.prototype),t.prototype.render=function(){return this.state.caughtError?e.errorBoundary(this.state.caughtError,this.state.caughtErrorInfo,this.props):this.props.children},t.prototype.componentDidCatch=function(e,t){this.setState({caughtError:e,caughtErrorInfo:t})},t}(t),o=t.React.createElement(t.errorBoundaryClass,n,o)),o}e.default=function(s){if("object"!==t(s))throw new Error("single-spa-react requires a configuration object")
var c=function(e){for(var t=1;t<arguments.length;t++){var o=null!=arguments[t]?arguments[t]:{}
t%2?r(Object(o),!0).forEach((function(t){n(e,t,o[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(o)):r(Object(o)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(o,t))}))}return e}({},o,{},s)
if(!c.React)throw new Error("single-spa-react must be passed opts.React")
if(!c.ReactDOM)throw new Error("single-spa-react must be passed opts.ReactDOM")
if(!c.rootComponent&&!c.loadRootComponent)throw new Error("single-spa-react must be passed opts.rootComponent or opts.loadRootComponent")
if(c.errorBoundary&&"function"!=typeof c.errorBoundary)throw Error("The errorBoundary opt for single-spa-react must either be omitted or be a function that returns React elements")
!e.SingleSpaContext&&c.React.createContext&&(e.SingleSpaContext=c.React.createContext())
var f={bootstrap:a.bind(null,c),mount:l.bind(null,c),unmount:i.bind(null,c)}
return c.parcelCanUpdate&&(f.update=u.bind(null,c)),f},Object.defineProperty(e,"__esModule",{value:!0})},"object"==typeof exports&&"undefined"!=typeof module?n(exports):"function"==typeof e&&e.amd?e(["exports"],n):n((t=t||self).singleSpaReact={})}(function(){function e(){var e=Array.prototype.slice.call(arguments)
return e.unshift("single-spa-react"),define.apply(null,e)}return e.amd=!0,e}()),function(e){(function(t,n){if("object"==typeof exports&&"object"==typeof module)module.exports=n(require("react"),require("react-dom"),require("single-spa-react"),require("lightstreamer-client-web"),require("ig-trading"),require("moment"))
else if("function"==typeof e&&e.amd)e(["react","react-dom","single-spa-react","lightstreamer-client-web","ig-trading","moment"],n)
else{var r="object"==typeof exports?n(require("react"),require("react-dom"),require("single-spa-react"),require("lightstreamer-client-web"),require("ig-trading"),require("moment")):n(t.react,t["react-dom"],t["single-spa-react"],t["lightstreamer-client-web"],t["ig-trading"],t.moment)
for(var o in r)("object"==typeof exports?exports:t)[o]=r[o]}})(this,(function(e,t,n,r,o,a){return function(e){function t(t){for(var n,o,a=t[0],l=t[1],i=0,s=[];i<a.length;i++)o=a[i],Object.prototype.hasOwnProperty.call(r,o)&&r[o]&&s.push(r[o][0]),r[o]=0
for(n in l)Object.prototype.hasOwnProperty.call(l,n)&&(e[n]=l[n])
for(u&&u(t);s.length;)s.shift()()}var n={},r={18:0}
function o(t){if(n[t])return n[t].exports
var r=n[t]={i:t,l:!1,exports:{}}
return e[t].call(r.exports,r,r.exports,o),r.l=!0,r.exports}o.e=function(e){var t=[],n=r[e]
if(0!==n)if(n)t.push(n[2])
else{var a=new Promise((function(t,o){n=r[e]=[t,o]}))
t.push(n[2]=a)
var l,i=document.createElement("script")
i.charset="utf-8",i.timeout=120,o.nc&&i.setAttribute("nonce",o.nc),i.src=o.p+window.__manifest_iggroupalerts[e]
var u=new Error
l=function(t){i.onerror=i.onload=null,clearTimeout(s)
var n=r[e]
if(0!==n){if(n){var o=t&&("load"===t.type?"missing":t.type),a=t&&t.target&&t.target.src
u.message="Loading chunk "+e+" failed.\n("+o+": "+a+")",u.name="ChunkLoadError",u.type=o,u.request=a,n[1](u)}r[e]=void 0}}
var s=setTimeout((function(){l({type:"timeout",target:i})}),12e4)
i.onerror=i.onload=l,document.head.appendChild(i)}return Promise.all(t)},o.m=e,o.c=n,o.d=function(e,t,n){o.o(e,t)||Object.defineProperty(e,t,{enumerable:!0,get:n})},o.r=function(e){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},o.t=function(e,t){if(1&t&&(e=o(e)),8&t)return e
if(4&t&&"object"==typeof e&&e&&e.__esModule)return e
var n=Object.create(null)
if(o.r(n),Object.defineProperty(n,"default",{enumerable:!0,value:e}),2&t&&"string"!=typeof e)for(var r in e)o.d(n,r,function(t){return e[t]}.bind(null,r))
return n},o.n=function(e){var t=e&&e.__esModule?function(){return e.default}:function(){return e}
return o.d(t,"a",t),t},o.o=function(e,t){return Object.prototype.hasOwnProperty.call(e,t)},o.p="",o.oe=function(e){throw console.error(e),e}
var a=this["webpackJsonp@iggroup/alerts"]=this["webpackJsonp@iggroup/alerts"]||[],l=a.push.bind(a)
a.push=t,a=a.slice()
for(var i=0;i<a.length;i++)t(a[i])
var u=l
return o(o.s=21)}([function(t,n){t.exports=e},function(e,n){e.exports=t},function(e,t){e.exports=n},,,,,,,,,,,,,,,,,,function(e,t,n){var r={"./de":[3,0],"./de.json":[3,0],"./en":[9,1],"./en-GB-zam":[4,2],"./en-GB-zam.json":[4,2],"./en-GB-zim":[5,3],"./en-GB-zim.json":[5,3],"./en-US":[6,4],"./en-US.json":[6,4],"./en-ZA-zam":[7,5],"./en-ZA-zam.json":[7,5],"./en-ZA-zim":[8,6],"./en-ZA-zim.json":[8,6],"./en.json":[9,1],"./es":[10,7],"./es.json":[10,7],"./fr":[11,8],"./fr.json":[11,8],"./it":[12,9],"./it.json":[12,9],"./ja":[13,10],"./ja.json":[13,10],"./nl":[14,11],"./nl.json":[14,11],"./no":[15,12],"./no.json":[15,12],"./pt":[16,13],"./pt.json":[16,13],"./sv":[17,14],"./sv.json":[17,14],"./zh-CN":[18,15],"./zh-CN.json":[18,15],"./zh-TW":[19,16],"./zh-TW.json":[19,16]}
function o(e){if(!n.o(r,e))return Promise.resolve().then((function(){var t=new Error("Cannot find module '"+e+"'")
throw t.code="MODULE_NOT_FOUND",t}))
var t=r[e],o=t[0]
return n.e(t[1]).then((function(){return n.t(o,7)}))}o.keys=function(){return Object.keys(r)},o.id=20,e.exports=o},function(e,t,n){"use strict"
n.r(t)
var r=n(0),o=n.n(r),a=n(1),l=n.n(a),i=n(2),u=n.n(i)
var s=(e,t="")=>{const n=e.split("-").concat(t)
let r=n.length
do{const e=n.slice(0,r).join("-")
if(["de","en-GB-zam","en-GB-zim","en-US","en-ZA-zam","en-ZA-zim","en","es","fr","it","ja","nl","no","pt","sv","zh-CN","zh-TW"].includes(e))return e
r--}while(r>0)
return"en"}
t.default=u()({React:o.a,ReactDOM:l.a,loadRootComponent:({sessionData:{clientLocale:e,webSiteId:t}})=>{let r=s(e.replace("_","-"),t)
return Promise.all([n.e(17).then(n.bind(null,203)),n(20)(`./${r}`)]).then((([{default:e},{default:t}])=>class extends o.a.Component{constructor(e){super(e),this.state={hasError:!1}}componentDidCatch(e){this.setState({hasError:!0}),this.props.onError&&this.props.onError(e)}render(){if(this.state.hasError)return null
const n=this.props
return o.a.createElement(e,Object.assign({},n,{translations:t}))}}))}})},function(e,t){e.exports=r},function(e,t){e.exports=o},function(e,t){e.exports=a}])}))}(function(){function e(){var e=Array.prototype.slice.call(arguments)
return e.unshift("@iggroup/alerts"),define.apply(null,e)}return e.amd=!0,e}()),function(e){(function(t,n){if("object"==typeof exports&&"object"==typeof module)module.exports=n(require("react"),require("react-dom"),require("single-spa-react"),require("lightstreamer-client-web"),require("moment"))
else if("function"==typeof e&&e.amd)e(["react","react-dom","single-spa-react","lightstreamer-client-web","moment"],n)
else{var r="object"==typeof exports?n(require("react"),require("react-dom"),require("single-spa-react"),require("lightstreamer-client-web"),require("moment")):n(t.react,t["react-dom"],t["single-spa-react"],t["lightstreamer-client-web"],t.moment)
for(var o in r)("object"==typeof exports?exports:t)[o]=r[o]}})(this,(function(e,t,n,r,o){return function(e){function t(t){for(var n,o,a=t[0],l=t[1],i=0,s=[];i<a.length;i++)o=a[i],Object.prototype.hasOwnProperty.call(r,o)&&r[o]&&s.push(r[o][0]),r[o]=0
for(n in l)Object.prototype.hasOwnProperty.call(l,n)&&(e[n]=l[n])
for(u&&u(t);s.length;)s.shift()()}var n={},r={20:0}
function o(t){if(n[t])return n[t].exports
var r=n[t]={i:t,l:!1,exports:{}}
return e[t].call(r.exports,r,r.exports,o),r.l=!0,r.exports}o.e=function(e){var t=[],n=r[e]
if(0!==n)if(n)t.push(n[2])
else{var a=new Promise((function(t,o){n=r[e]=[t,o]}))
t.push(n[2]=a)
var l,i=document.createElement("script")
i.charset="utf-8",i.timeout=120,o.nc&&i.setAttribute("nonce",o.nc),i.src=o.p+window.__manifest_iggroupfeed[e]
var u=new Error
l=function(t){i.onerror=i.onload=null,clearTimeout(s)
var n=r[e]
if(0!==n){if(n){var o=t&&("load"===t.type?"missing":t.type),a=t&&t.target&&t.target.src
u.message="Loading chunk "+e+" failed.\n("+o+": "+a+")",u.name="ChunkLoadError",u.type=o,u.request=a,n[1](u)}r[e]=void 0}}
var s=setTimeout((function(){l({type:"timeout",target:i})}),12e4)
i.onerror=i.onload=l,document.head.appendChild(i)}return Promise.all(t)},o.m=e,o.c=n,o.d=function(e,t,n){o.o(e,t)||Object.defineProperty(e,t,{enumerable:!0,get:n})},o.r=function(e){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},o.t=function(e,t){if(1&t&&(e=o(e)),8&t)return e
if(4&t&&"object"==typeof e&&e&&e.__esModule)return e
var n=Object.create(null)
if(o.r(n),Object.defineProperty(n,"default",{enumerable:!0,value:e}),2&t&&"string"!=typeof e)for(var r in e)o.d(n,r,function(t){return e[t]}.bind(null,r))
return n},o.n=function(e){var t=e&&e.__esModule?function(){return e.default}:function(){return e}
return o.d(t,"a",t),t},o.o=function(e,t){return Object.prototype.hasOwnProperty.call(e,t)},o.p="",o.oe=function(e){throw console.error(e),e}
var a=this["webpackJsonp@iggroup/feed"]=this["webpackJsonp@iggroup/feed"]||[],l=a.push.bind(a)
a.push=t,a=a.slice()
for(var i=0;i<a.length;i++)t(a[i])
var u=l
return o(o.s=23)}({0:function(t,n){t.exports=e},1:function(e,n){e.exports=t},2:function(e,t){e.exports=n},22:function(e,t,n){var r={"./de":[3,0],"./de.json":[3,0],"./en":[11,1],"./en-GB-aus":[4,2],"./en-GB-aus.json":[4,2],"./en-GB-igs":[5,3],"./en-GB-igs.json":[5,3],"./en-GB-zam":[6,4],"./en-GB-zam.json":[6,4],"./en-GB-zim":[7,5],"./en-GB-zim.json":[7,5],"./en-US":[8,6],"./en-US.json":[8,6],"./en-ZA-zam":[9,7],"./en-ZA-zam.json":[9,7],"./en-ZA-zim":[10,8],"./en-ZA-zim.json":[10,8],"./en.json":[11,1],"./es":[12,9],"./es.json":[12,9],"./fr":[13,10],"./fr.json":[13,10],"./it":[14,11],"./it.json":[14,11],"./ja":[15,12],"./ja.json":[15,12],"./nl":[16,13],"./nl.json":[16,13],"./no":[17,14],"./no.json":[17,14],"./pt":[18,15],"./pt.json":[18,15],"./sv":[19,16],"./sv.json":[19,16],"./zh-CN":[20,17],"./zh-CN.json":[20,17],"./zh-TW":[21,18],"./zh-TW.json":[21,18]}
function o(e){if(!n.o(r,e))return Promise.resolve().then((function(){var t=new Error("Cannot find module '"+e+"'")
throw t.code="MODULE_NOT_FOUND",t}))
var t=r[e],o=t[0]
return n.e(t[1]).then((function(){return n.t(o,7)}))}o.keys=function(){return Object.keys(r)},o.id=22,e.exports=o},23:function(e,t,n){"use strict"
n.r(t)
var r=n(0),o=n.n(r),a=n(1),l=n.n(a),i=n(2),u=n.n(i)
var s=(e,t="")=>{const n=e.split("-").concat(t)
let r=n.length
do{const e=n.slice(0,r).join("-")
if(["de","en-GB-aus","en-GB-igs","en-GB-zam","en-GB-zim","en-US","en-ZA-zam","en-ZA-zim","en","es","fr","it","ja","nl","no","pt","sv","zh-CN","zh-TW"].includes(e))return e
r--}while(r>0)
return"en"}
function c(e,t){if(!e)return!0
if(e>=3)return!1
const n=Date.now()
return null!==t&&n-t>=26784e5}n.d(t,"shouldShowCryptoCrossSellBanner",(function(){return c}))
t.default=u()({React:o.a,ReactDOM:l.a,loadRootComponent:({sessionData:{clientLocale:e,webSiteId:t}})=>{let r=s(e.replace("_","-"),t)
return Promise.all([n.e(19).then(n.bind(null,280)),n(22)(`./${r}`)]).then((([{default:e},{default:t}])=>class extends o.a.Component{constructor(e){super(e),this.state={hasError:!1}}componentDidCatch(e){this.setState({hasError:!0}),this.props.onError&&this.props.onError(e)}render(){if(!this.state.hasError){const n=this.props
return o.a.createElement(e,Object.assign({},n,{translations:t}))}return null}}))}})},24:function(e,t){e.exports=r},25:function(e,t){e.exports=o}})}))}(function(){function e(){var e=Array.prototype.slice.call(arguments)
return e.unshift("@iggroup/feed"),define.apply(null,e)}return e.amd=!0,e}()),function(e){(function(t,n){if("object"==typeof exports&&"object"==typeof module)module.exports=n(require("react"),require("react-dom"),require("single-spa-react"),require("moment"))
else if("function"==typeof e&&e.amd)e(["react","react-dom","single-spa-react","moment"],n)
else{var r="object"==typeof exports?n(require("react"),require("react-dom"),require("single-spa-react"),require("moment")):n(t.react,t["react-dom"],t["single-spa-react"],t.moment)
for(var o in r)("object"==typeof exports?exports:t)[o]=r[o]}})(this,(function(e,t,n,r){return function(e){function t(t){for(var n,o,a=t[0],l=t[1],i=0,s=[];i<a.length;i++)o=a[i],Object.prototype.hasOwnProperty.call(r,o)&&r[o]&&s.push(r[o][0]),r[o]=0
for(n in l)Object.prototype.hasOwnProperty.call(l,n)&&(e[n]=l[n])
for(u&&u(t);s.length;)s.shift()()}var n={},r={15:0}
function o(t){if(n[t])return n[t].exports
var r=n[t]={i:t,l:!1,exports:{}}
return e[t].call(r.exports,r,r.exports,o),r.l=!0,r.exports}o.e=function(e){var t=[],n=r[e]
if(0!==n)if(n)t.push(n[2])
else{var a=new Promise((function(t,o){n=r[e]=[t,o]}))
t.push(n[2]=a)
var l,i=document.createElement("script")
i.charset="utf-8",i.timeout=120,o.nc&&i.setAttribute("nonce",o.nc),i.src=o.p+window.__manifest_iggroupnews[e]
var u=new Error
l=function(t){i.onerror=i.onload=null,clearTimeout(s)
var n=r[e]
if(0!==n){if(n){var o=t&&("load"===t.type?"missing":t.type),a=t&&t.target&&t.target.src
u.message="Loading chunk "+e+" failed.\n("+o+": "+a+")",u.name="ChunkLoadError",u.type=o,u.request=a,n[1](u)}r[e]=void 0}}
var s=setTimeout((function(){l({type:"timeout",target:i})}),12e4)
i.onerror=i.onload=l,document.head.appendChild(i)}return Promise.all(t)},o.m=e,o.c=n,o.d=function(e,t,n){o.o(e,t)||Object.defineProperty(e,t,{enumerable:!0,get:n})},o.r=function(e){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},o.t=function(e,t){if(1&t&&(e=o(e)),8&t)return e
if(4&t&&"object"==typeof e&&e&&e.__esModule)return e
var n=Object.create(null)
if(o.r(n),Object.defineProperty(n,"default",{enumerable:!0,value:e}),2&t&&"string"!=typeof e)for(var r in e)o.d(n,r,function(t){return e[t]}.bind(null,r))
return n},o.n=function(e){var t=e&&e.__esModule?function(){return e.default}:function(){return e}
return o.d(t,"a",t),t},o.o=function(e,t){return Object.prototype.hasOwnProperty.call(e,t)},o.p="",o.oe=function(e){throw console.error(e),e}
var a=this["webpackJsonp@iggroup/news"]=this["webpackJsonp@iggroup/news"]||[],l=a.push.bind(a)
a.push=t,a=a.slice()
for(var i=0;i<a.length;i++)t(a[i])
var u=l
return o(o.s=18)}([function(t,n){t.exports=e},function(e,n){e.exports=t},function(e,t){e.exports=n},,,,,,,,,,,,,,,function(e,t,n){var r={"./de":[3,0],"./de.json":[3,0],"./en":[5,1],"./en-US":[4,2],"./en-US.json":[4,2],"./en.json":[5,1],"./es":[6,3],"./es.json":[6,3],"./fr":[7,4],"./fr.json":[7,4],"./it":[8,5],"./it.json":[8,5],"./ja":[9,6],"./ja.json":[9,6],"./nl":[10,7],"./nl.json":[10,7],"./no":[11,8],"./no.json":[11,8],"./pt":[12,9],"./pt.json":[12,9],"./sv":[13,10],"./sv.json":[13,10],"./zh-CN":[14,11],"./zh-CN.json":[14,11],"./zh-TW":[16,12],"./zh-TW-inm":[15,13],"./zh-TW-inm.json":[15,13],"./zh-TW.json":[16,12]}
function o(e){if(!n.o(r,e))return Promise.resolve().then((function(){var t=new Error("Cannot find module '"+e+"'")
throw t.code="MODULE_NOT_FOUND",t}))
var t=r[e],o=t[0]
return n.e(t[1]).then((function(){return n.t(o,7)}))}o.keys=function(){return Object.keys(r)},o.id=17,e.exports=o},function(e,t,n){"use strict"
n.r(t)
var r=n(0),o=n.n(r),a=n(1),l=n.n(a),i=n(2),u=n.n(i)
var s=(e,t="")=>{const n=e.split("-").concat(t)
let r=n.length
do{const e=n.slice(0,r).join("-")
if(["de","en-US","en","es","fr","it","ja","nl","no","pt","sv","zh-CN","zh-TW-inm","zh-TW"].includes(e))return e
r--}while(r>0)
return"en"}
t.default=u()({React:o.a,ReactDOM:l.a,loadRootComponent:({sessionData:{clientLocale:e,webSiteId:t},theme:r})=>{let a=s(e.replace("_","-"),t)
return Promise.all([n.e(14).then(n.bind(null,52)),n(17)(`./${a}`)]).then((([{default:e},{default:t}])=>class extends o.a.Component{constructor(e){super(e),this.state={hasError:!1}}componentDidCatch(e){this.setState({hasError:!0}),this.props.onError&&this.props.onError(e)}render(){if(!this.state.hasError){const n=this.props
return o.a.createElement(e,Object.assign({},n,{translations:t}))}return null}}))}})},function(e,t){e.exports=r}])}))}(function(){function e(){var e=Array.prototype.slice.call(arguments)
return e.unshift("@iggroup/news"),define.apply(null,e)}return e.amd=!0,e}()),function(e){(function(t,n){if("object"==typeof exports&&"object"==typeof module)module.exports=n(require("react"),require("react-dom"),require("single-spa-react"),require("lightstreamer-client-web"),require("moment"))
else if("function"==typeof e&&e.amd)e(["react","react-dom","single-spa-react","lightstreamer-client-web","moment"],n)
else{var r="object"==typeof exports?n(require("react"),require("react-dom"),require("single-spa-react"),require("lightstreamer-client-web"),require("moment")):n(t.react,t["react-dom"],t["single-spa-react"],t["lightstreamer-client-web"],t.moment)
for(var o in r)("object"==typeof exports?exports:t)[o]=r[o]}})(this,(function(e,t,n,r,o){return function(e){function t(t){for(var n,o,a=t[0],l=t[1],i=0,s=[];i<a.length;i++)o=a[i],Object.prototype.hasOwnProperty.call(r,o)&&r[o]&&s.push(r[o][0]),r[o]=0
for(n in l)Object.prototype.hasOwnProperty.call(l,n)&&(e[n]=l[n])
for(u&&u(t);s.length;)s.shift()()}var n={},r={17:0}
function o(t){if(n[t])return n[t].exports
var r=n[t]={i:t,l:!1,exports:{}}
return e[t].call(r.exports,r,r.exports,o),r.l=!0,r.exports}o.e=function(e){var t=[],n=r[e]
if(0!==n)if(n)t.push(n[2])
else{var a=new Promise((function(t,o){n=r[e]=[t,o]}))
t.push(n[2]=a)
var l,i=document.createElement("script")
i.charset="utf-8",i.timeout=120,o.nc&&i.setAttribute("nonce",o.nc),i.src=o.p+window.__manifest_iggroupsearchbrowse[e]
var u=new Error
l=function(t){i.onerror=i.onload=null,clearTimeout(s)
var n=r[e]
if(0!==n){if(n){var o=t&&("load"===t.type?"missing":t.type),a=t&&t.target&&t.target.src
u.message="Loading chunk "+e+" failed.\n("+o+": "+a+")",u.name="ChunkLoadError",u.type=o,u.request=a,n[1](u)}r[e]=void 0}}
var s=setTimeout((function(){l({type:"timeout",target:i})}),12e4)
i.onerror=i.onload=l,document.head.appendChild(i)}return Promise.all(t)},o.m=e,o.c=n,o.d=function(e,t,n){o.o(e,t)||Object.defineProperty(e,t,{enumerable:!0,get:n})},o.r=function(e){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},o.t=function(e,t){if(1&t&&(e=o(e)),8&t)return e
if(4&t&&"object"==typeof e&&e&&e.__esModule)return e
var n=Object.create(null)
if(o.r(n),Object.defineProperty(n,"default",{enumerable:!0,value:e}),2&t&&"string"!=typeof e)for(var r in e)o.d(n,r,function(t){return e[t]}.bind(null,r))
return n},o.n=function(e){var t=e&&e.__esModule?function(){return e.default}:function(){return e}
return o.d(t,"a",t),t},o.o=function(e,t){return Object.prototype.hasOwnProperty.call(e,t)},o.p="",o.oe=function(e){throw console.error(e),e}
var a=this["webpackJsonp@iggroup/search-browse"]=this["webpackJsonp@iggroup/search-browse"]||[],l=a.push.bind(a)
a.push=t,a=a.slice()
for(var i=0;i<a.length;i++)t(a[i])
var u=l
return o(o.s=21)}([function(t,n){t.exports=e},function(e,n){e.exports=t},function(e,t,n){var r,o

;/*!
 * JavaScript Cookie v2.2.1
 * https://github.com/js-cookie/js-cookie
 *
 * Copyright 2006, 2015 Klaus Hartl & Fagner Brack
 * Released under the MIT license
 */(function(a){if(void 0===(o="function"==typeof(r=a)?r.call(t,n,t,e):r)||(e.exports=o),!0,e.exports=a(),!!0){var l=window.Cookies,i=window.Cookies=a()
i.noConflict=function(){return window.Cookies=l,i}}})((function(){function e(){for(var e=0,t={};e<arguments.length;e++){var n=arguments[e]
for(var r in n)t[r]=n[r]}return t}function t(e){return e.replace(/(%[0-9A-Z]{2})+/g,decodeURIComponent)}return function n(r){function o(){}function a(t,n,a){if("undefined"!=typeof document){"number"==typeof(a=e({path:"/"},o.defaults,a)).expires&&(a.expires=new Date(1*new Date+864e5*a.expires)),a.expires=a.expires?a.expires.toUTCString():""
try{var l=JSON.stringify(n);/^[\{\[]/.test(l)&&(n=l)}catch(s){}n=r.write?r.write(n,t):encodeURIComponent(String(n)).replace(/%(23|24|26|2B|3A|3C|3E|3D|2F|3F|40|5B|5D|5E|60|7B|7D|7C)/g,decodeURIComponent),t=encodeURIComponent(String(t)).replace(/%(23|24|26|2B|5E|60|7C)/g,decodeURIComponent).replace(/[\(\)]/g,escape)
var i=""
for(var u in a)a[u]&&(i+="; "+u,!0!==a[u]&&(i+="="+a[u].split(";")[0]))
return document.cookie=t+"="+n+i}}function l(e,n){if("undefined"!=typeof document){for(var o={},a=document.cookie?document.cookie.split("; "):[],l=0;l<a.length;l++){var i=a[l].split("="),u=i.slice(1).join("=")
n||'"'!==u.charAt(0)||(u=u.slice(1,-1))
try{var s=t(i[0])
if(u=(r.read||r)(u,s)||t(u),n)try{u=JSON.parse(u)}catch(c){}if(o[s]=u,e===s)break}catch(c){}}return e?o[e]:o}}return o.set=a,o.get=function(e){return l(e,!1)},o.getJSON=function(e){return l(e,!0)},o.remove=function(t,n){a(t,"",e(n,{expires:-1}))},o.defaults={},o.withConverter=n,o}((function(){}))}))},function(e,t){e.exports=n},,,,,,,,,,,,,,,,,function(e,t,n){var r={"./de":[4,0],"./de.json":[4,0],"./en":[9,1],"./en-GB-zam":[5,2],"./en-GB-zam.json":[5,2],"./en-GB-zim":[6,3],"./en-GB-zim.json":[6,3],"./en-ZA-zam":[7,4],"./en-ZA-zam.json":[7,4],"./en-ZA-zim":[8,5],"./en-ZA-zim.json":[8,5],"./en.json":[9,1],"./es":[10,6],"./es.json":[10,6],"./fr":[11,7],"./fr.json":[11,7],"./it":[12,8],"./it.json":[12,8],"./ja":[13,9],"./ja.json":[13,9],"./nl":[14,10],"./nl.json":[14,10],"./no":[15,11],"./no.json":[15,11],"./pt":[16,12],"./pt.json":[16,12],"./sv":[17,13],"./sv.json":[17,13],"./zh-CN":[18,14],"./zh-CN.json":[18,14],"./zh-TW":[19,15],"./zh-TW.json":[19,15]}
function o(e){if(!n.o(r,e))return Promise.resolve().then((function(){var t=new Error("Cannot find module '"+e+"'")
throw t.code="MODULE_NOT_FOUND",t}))
var t=r[e],o=t[0]
return n.e(t[1]).then((function(){return n.t(o,7)}))}o.keys=function(){return Object.keys(r)},o.id=20,e.exports=o},function(e,t,n){"use strict"
n.r(t)
var r=n(0),o=n.n(r),a=n(1),l=n.n(a),i=n(2),u=n.n(i),s=n(3),c=n.n(s)
var f=(e,t="")=>{const n=e.split("-").concat(t)
let r=n.length
do{const e=n.slice(0,r).join("-")
if(["de","en-GB-zam","en-GB-zim","en-ZA-zam","en-ZA-zim","en","es","fr","it","ja","nl","no","pt","sv","zh-CN","zh-TW"].includes(e))return e
r--}while(r>0)
return"en"}
t.default=c()({React:o.a,ReactDOM:l.a,loadRootComponent:({isIndependent:e,sessionData:{clientLocale:t,webSiteId:r}})=>{let a=e?u.a.get("dummy-lang")||"en":f(t.replace("_","-"),r)
return Promise.all([n.e(16).then(n.bind(null,176)),n(20)(`./${a}`)]).then((([{default:e},{default:t}])=>class extends o.a.Component{constructor(e){super(e),this.state={hasError:!1}}componentDidCatch(e){this.setState({hasError:!0}),this.props.onError&&this.props.onError(e)}render(){if(!this.state.hasError){const n=this.props
return o.a.createElement(e,Object.assign({},n,{translations:t}))}return null}}))}})},function(e,t){e.exports=r},function(e,t){e.exports=o}])}))}(function(){function e(){var e=Array.prototype.slice.call(arguments)
return e.unshift("@iggroup/search-browse"),define.apply(null,e)}return e.amd=!0,e}()),function(e){(function(t,n){if("object"==typeof exports&&"object"==typeof module)module.exports=n(require("react"),require("react-dom"),require("single-spa-react"),require("lightstreamer-client-web"),require("moment"))
else if("function"==typeof e&&e.amd)e(["react","react-dom","single-spa-react","lightstreamer-client-web","moment"],n)
else{var r="object"==typeof exports?n(require("react"),require("react-dom"),require("single-spa-react"),require("lightstreamer-client-web"),require("moment")):n(t.react,t["react-dom"],t["single-spa-react"],t["lightstreamer-client-web"],t.moment)
for(var o in r)("object"==typeof exports?exports:t)[o]=r[o]}})(this,(function(e,t,n,r,o){return function(e){function t(t){for(var n,o,a=t[0],l=t[1],i=0,s=[];i<a.length;i++)o=a[i],Object.prototype.hasOwnProperty.call(r,o)&&r[o]&&s.push(r[o][0]),r[o]=0
for(n in l)Object.prototype.hasOwnProperty.call(l,n)&&(e[n]=l[n])
for(u&&u(t);s.length;)s.shift()()}var n={},r={14:0}
function o(t){if(n[t])return n[t].exports
var r=n[t]={i:t,l:!1,exports:{}}
return e[t].call(r.exports,r,r.exports,o),r.l=!0,r.exports}o.e=function(e){var t=[],n=r[e]
if(0!==n)if(n)t.push(n[2])
else{var a=new Promise((function(t,o){n=r[e]=[t,o]}))
t.push(n[2]=a)
var l,i=document.createElement("script")
i.charset="utf-8",i.timeout=120,o.nc&&i.setAttribute("nonce",o.nc),i.src=o.p+window.__manifest_iggroupsignals[e]
var u=new Error
l=function(t){i.onerror=i.onload=null,clearTimeout(s)
var n=r[e]
if(0!==n){if(n){var o=t&&("load"===t.type?"missing":t.type),a=t&&t.target&&t.target.src
u.message="Loading chunk "+e+" failed.\n("+o+": "+a+")",u.name="ChunkLoadError",u.type=o,u.request=a,n[1](u)}r[e]=void 0}}
var s=setTimeout((function(){l({type:"timeout",target:i})}),12e4)
i.onerror=i.onload=l,document.head.appendChild(i)}return Promise.all(t)},o.m=e,o.c=n,o.d=function(e,t,n){o.o(e,t)||Object.defineProperty(e,t,{enumerable:!0,get:n})},o.r=function(e){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},o.t=function(e,t){if(1&t&&(e=o(e)),8&t)return e
if(4&t&&"object"==typeof e&&e&&e.__esModule)return e
var n=Object.create(null)
if(o.r(n),Object.defineProperty(n,"default",{enumerable:!0,value:e}),2&t&&"string"!=typeof e)for(var r in e)o.d(n,r,function(t){return e[t]}.bind(null,r))
return n},o.n=function(e){var t=e&&e.__esModule?function(){return e.default}:function(){return e}
return o.d(t,"a",t),t},o.o=function(e,t){return Object.prototype.hasOwnProperty.call(e,t)},o.p="",o.oe=function(e){throw console.error(e),e}
var a=this["webpackJsonp@iggroup/signals"]=this["webpackJsonp@iggroup/signals"]||[],l=a.push.bind(a)
a.push=t,a=a.slice()
for(var i=0;i<a.length;i++)t(a[i])
var u=l
return o(o.s=17)}([function(t,n){t.exports=e},function(e,n){e.exports=t},function(e,t){e.exports=n},,,,,,,,,,,,,,function(e,t,n){var r={"./de":[3,0],"./de.json":[3,0],"./en":[5,1],"./en-US":[4,2],"./en-US.json":[4,2],"./en.json":[5,1],"./es":[6,3],"./es.json":[6,3],"./fr":[7,4],"./fr.json":[7,4],"./it":[8,5],"./it.json":[8,5],"./ja":[9,6],"./ja.json":[9,6],"./nl":[10,7],"./nl.json":[10,7],"./no":[11,8],"./no.json":[11,8],"./pt":[12,9],"./pt.json":[12,9],"./sv":[13,10],"./sv.json":[13,10],"./zh-CN":[14,11],"./zh-CN.json":[14,11],"./zh-TW":[15,12],"./zh-TW.json":[15,12]}
function o(e){if(!n.o(r,e))return Promise.resolve().then((function(){var t=new Error("Cannot find module '"+e+"'")
throw t.code="MODULE_NOT_FOUND",t}))
var t=r[e],o=t[0]
return n.e(t[1]).then((function(){return n.t(o,7)}))}o.keys=function(){return Object.keys(r)},o.id=16,e.exports=o},function(e,t,n){"use strict"
n.r(t)
var r=n(0),o=n.n(r),a=n(1),l=n.n(a),i=n(2),u=n.n(i)
var s=(e,t="")=>{const n=e.split("-").concat(t)
let r=n.length
do{const e=n.slice(0,r).join("-")
if(["de","en-US","en","es","fr","it","ja","nl","no","pt","sv","zh-CN","zh-TW"].includes(e))return e
r--}while(r>0)
return"en"}
t.default=u()({React:o.a,ReactDOM:l.a,loadRootComponent:({sessionData:{clientLocale:e,webSiteId:t}})=>{let r=s(e.replace("_","-"),t)
return Promise.all([n.e(13).then(n.bind(null,52)),n(16)(`./${r}`),window.caches&&window.caches.delete("signals")]).then((([{default:e},{default:t}])=>class extends o.a.Component{constructor(e){super(e),this.state={hasError:!1}}componentDidCatch(e){this.setState({hasError:!0}),this.props.onError&&this.props.onError(e)}render(){if(!this.state.hasError){const n=this.props
return o.a.createElement(e,Object.assign({},n,{translations:t}))}return null}}))}})},function(e,t){e.exports=r},function(e,t){e.exports=o}])}))}(function(){function e(){var e=Array.prototype.slice.call(arguments)
return e.unshift("@iggroup/signals"),define.apply(null,e)}return e.amd=!0,e}()),function(e){(function(t,n){if("object"==typeof exports&&"object"==typeof module)module.exports=n(require("react"),require("react-dom"),require("single-spa-react"),require("moment"))
else if("function"==typeof e&&e.amd)e(["react","react-dom","single-spa-react","moment"],n)
else{var r="object"==typeof exports?n(require("react"),require("react-dom"),require("single-spa-react"),require("moment")):n(t.react,t["react-dom"],t["single-spa-react"],t.moment)
for(var o in r)("object"==typeof exports?exports:t)[o]=r[o]}})(this,(function(e,t,n,r){return function(e){function t(t){for(var n,o,a=t[0],l=t[1],i=0,s=[];i<a.length;i++)o=a[i],Object.prototype.hasOwnProperty.call(r,o)&&r[o]&&s.push(r[o][0]),r[o]=0
for(n in l)Object.prototype.hasOwnProperty.call(l,n)&&(e[n]=l[n])
for(u&&u(t);s.length;)s.shift()()}var n={},r={25:0}
function o(t){if(n[t])return n[t].exports
var r=n[t]={i:t,l:!1,exports:{}}
return e[t].call(r.exports,r,r.exports,o),r.l=!0,r.exports}o.e=function(e){var t=[],n=r[e]
if(0!==n)if(n)t.push(n[2])
else{var a=new Promise((function(t,o){n=r[e]=[t,o]}))
t.push(n[2]=a)
var l,i=document.createElement("script")
i.charset="utf-8",i.timeout=120,o.nc&&i.setAttribute("nonce",o.nc),i.src=o.p+window.__manifest_iggrouphistory[e]
var u=new Error
l=function(t){i.onerror=i.onload=null,clearTimeout(s)
var n=r[e]
if(0!==n){if(n){var o=t&&("load"===t.type?"missing":t.type),a=t&&t.target&&t.target.src
u.message="Loading chunk "+e+" failed.\n("+o+": "+a+")",u.name="ChunkLoadError",u.type=o,u.request=a,n[1](u)}r[e]=void 0}}
var s=setTimeout((function(){l({type:"timeout",target:i})}),12e4)
i.onerror=i.onload=l,document.head.appendChild(i)}return Promise.all(t)},o.m=e,o.c=n,o.d=function(e,t,n){o.o(e,t)||Object.defineProperty(e,t,{enumerable:!0,get:n})},o.r=function(e){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},o.t=function(e,t){if(1&t&&(e=o(e)),8&t)return e
if(4&t&&"object"==typeof e&&e&&e.__esModule)return e
var n=Object.create(null)
if(o.r(n),Object.defineProperty(n,"default",{enumerable:!0,value:e}),2&t&&"string"!=typeof e)for(var r in e)o.d(n,r,function(t){return e[t]}.bind(null,r))
return n},o.n=function(e){var t=e&&e.__esModule?function(){return e.default}:function(){return e}
return o.d(t,"a",t),t},o.o=function(e,t){return Object.prototype.hasOwnProperty.call(e,t)},o.p="",o.oe=function(e){throw console.error(e),e}
var a=this["webpackJsonp@iggroup/history"]=this["webpackJsonp@iggroup/history"]||[],l=a.push.bind(a)
a.push=t,a=a.slice()
for(var i=0;i<a.length;i++)t(a[i])
var u=l
return o(o.s=29)}({0:function(t,n){t.exports=e},1:function(e,n){e.exports=t},2:function(e,t){e.exports=n},28:function(e,t,n){var r={"./de":[6,0],"./de-DE-atf":[4,1],"./de-DE-atf.json":[4,1],"./de-DE-def":[5,2],"./de-DE-def.json":[5,2],"./de.json":[6,0],"./en":[10,3],"./en-GB-auf":[7,4],"./en-GB-auf.json":[7,4],"./en-GB-enf":[8,5],"./en-GB-enf.json":[8,5],"./en-US":[9,6],"./en-US.json":[9,6],"./en.json":[10,3],"./es":[12,7],"./es-ES-esf":[11,8],"./es-ES-esf.json":[11,8],"./es.json":[12,7],"./fr":[14,9],"./fr-FR-frf":[13,10],"./fr-FR-frf.json":[13,10],"./fr.json":[14,9],"./it":[16,11],"./it-IT-itf":[15,12],"./it-IT-itf.json":[15,12],"./it.json":[16,11],"./ja":[17,13],"./ja.json":[17,13],"./nl":[19,14],"./nl-NL-nlf":[18,15],"./nl-NL-nlf.json":[18,15],"./nl.json":[19,14],"./no":[21,16],"./no-NO-nof":[20,17],"./no-NO-nof.json":[20,17],"./no.json":[21,16],"./pt":[23,18],"./pt-PT-pof":[22,19],"./pt-PT-pof.json":[22,19],"./pt.json":[23,18],"./sv":[25,20],"./sv-SE-sef":[24,21],"./sv-SE-sef.json":[24,21],"./sv.json":[25,20],"./zh-CN":[26,22],"./zh-CN.json":[26,22],"./zh-TW":[27,23],"./zh-TW.json":[27,23]}
function o(e){if(!n.o(r,e))return Promise.resolve().then((function(){var t=new Error("Cannot find module '"+e+"'")
throw t.code="MODULE_NOT_FOUND",t}))
var t=r[e],o=t[0]
return n.e(t[1]).then((function(){return n.t(o,7)}))}o.keys=function(){return Object.keys(r)},o.id=28,e.exports=o},29:function(e,t,n){"use strict"
n.r(t)
var r=n(0),o=n.n(r),a=n(1),l=n.n(a),i=n(2),u=n.n(i)
var s=(e,t="")=>{const n=e.split("-").concat(t)
let r=n.length
do{const e=n.slice(0,r).join("-")
if(["de-DE-atf","de-DE-def","de","en-GB-auf","en-GB-enf","en-US","en","es-ES-esf","es","fr-FR-frf","fr","it-IT-itf","it","ja","nl-NL-nlf","nl","no-NO-nof","no","pt-PT-pof","pt","sv-SE-sef","sv","zh-CN","zh-TW"].includes(e))return e
r--}while(r>0)
return"en"},c=n(3),f=n.n(c)
t.default=u()({React:o.a,ReactDOM:l.a,loadRootComponent:({isIndependent:e,sessionData:{clientLocale:t,webSiteId:r},theme:a})=>{let l=e?f.a.get("dummy-lang")||"en":s(t.replace("_","-"),r)
return Promise.all([n.e(24).then(n.bind(null,38)),n(28)(`./${l}`)]).then((([{default:e},{default:t}])=>class extends o.a.Component{constructor(e){super(e),this.state={hasError:!1}}componentDidCatch(e){this.setState({hasError:!0}),this.props.onError&&this.props.onError(e)}render(){if(!this.state.hasError){const n=this.props
return o.a.createElement(e,Object.assign({},n,{translations:t}))}return null}}))}})},3:function(e,t,n){var r,o

;/*!
 * JavaScript Cookie v2.2.1
 * https://github.com/js-cookie/js-cookie
 *
 * Copyright 2006, 2015 Klaus Hartl & Fagner Brack
 * Released under the MIT license
 */(function(a){if(void 0===(o="function"==typeof(r=a)?r.call(t,n,t,e):r)||(e.exports=o),!0,e.exports=a(),!!0){var l=window.Cookies,i=window.Cookies=a()
i.noConflict=function(){return window.Cookies=l,i}}})((function(){function e(){for(var e=0,t={};e<arguments.length;e++){var n=arguments[e]
for(var r in n)t[r]=n[r]}return t}function t(e){return e.replace(/(%[0-9A-Z]{2})+/g,decodeURIComponent)}return function n(r){function o(){}function a(t,n,a){if("undefined"!=typeof document){"number"==typeof(a=e({path:"/"},o.defaults,a)).expires&&(a.expires=new Date(1*new Date+864e5*a.expires)),a.expires=a.expires?a.expires.toUTCString():""
try{var l=JSON.stringify(n);/^[\{\[]/.test(l)&&(n=l)}catch(s){}n=r.write?r.write(n,t):encodeURIComponent(String(n)).replace(/%(23|24|26|2B|3A|3C|3E|3D|2F|3F|40|5B|5D|5E|60|7B|7D|7C)/g,decodeURIComponent),t=encodeURIComponent(String(t)).replace(/%(23|24|26|2B|5E|60|7C)/g,decodeURIComponent).replace(/[\(\)]/g,escape)
var i=""
for(var u in a)a[u]&&(i+="; "+u,!0!==a[u]&&(i+="="+a[u].split(";")[0]))
return document.cookie=t+"="+n+i}}function l(e,n){if("undefined"!=typeof document){for(var o={},a=document.cookie?document.cookie.split("; "):[],l=0;l<a.length;l++){var i=a[l].split("="),u=i.slice(1).join("=")
n||'"'!==u.charAt(0)||(u=u.slice(1,-1))
try{var s=t(i[0])
if(u=(r.read||r)(u,s)||t(u),n)try{u=JSON.parse(u)}catch(c){}if(o[s]=u,e===s)break}catch(c){}}return e?o[e]:o}}return o.set=a,o.get=function(e){return l(e,!1)},o.getJSON=function(e){return l(e,!0)},o.remove=function(t,n){a(t,"",e(n,{expires:-1}))},o.defaults={},o.withConverter=n,o}((function(){}))}))},30:function(e,t){e.exports=r}})}))}(function(){function e(){var e=Array.prototype.slice.call(arguments)
return e.unshift("@iggroup/history"),define.apply(null,e)}return e.amd=!0,e}())
