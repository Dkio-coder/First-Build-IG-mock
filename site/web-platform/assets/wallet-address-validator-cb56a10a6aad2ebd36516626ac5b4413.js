define("multicoin-address-validator",["exports"],(function(t){"use strict"
var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof self?self:{}
function r(){throw new Error("Dynamic requires are not currently supported by rollup-plugin-commonjs")}var n,i,o,s=(n=function(t,n){t.exports=function(){function t(e,n,i){function o(a,u){if(!n[a]){if(!e[a]){if(!u&&r)return r()
if(s)return s(a,!0)
var c=new Error("Cannot find module '"+a+"'")
throw c.code="MODULE_NOT_FOUND",c}var h=n[a]={exports:{}}
e[a][0].call(h.exports,(function(t){return o(e[a][1][t]||t)}),h,h.exports,t,e,n,i)}return n[a].exports}for(var s=r,a=0;a<i.length;a++)o(i[a])
return o}return t}()({1:[function(t,e,r){function n(t){if(t.length>=255)throw new TypeError("Alphabet too long")
for(var e=new Uint8Array(256),r=0;r<e.length;r++)e[r]=255
for(var n=0;n<t.length;n++){var i=t.charAt(n),o=i.charCodeAt(0)
if(255!==e[o])throw new TypeError(i+" is ambiguous")
e[o]=n}var s=t.length,a=t.charAt(0),u=Math.log(s)/Math.log(256),c=Math.log(256)/Math.log(s)
function h(e){if(e instanceof Uint8Array||(ArrayBuffer.isView(e)?e=new Uint8Array(e.buffer,e.byteOffset,e.byteLength):Array.isArray(e)&&(e=Uint8Array.from(e))),!(e instanceof Uint8Array))throw new TypeError("Expected Uint8Array")
if(0===e.length)return""
for(var r=0,n=0,i=0,o=e.length;i!==o&&0===e[i];)i++,r++
for(var u=(o-i)*c+1>>>0,h=new Uint8Array(u);i!==o;){for(var f=e[i],l=0,d=u-1;(0!==f||l<n)&&-1!==d;d--,l++)f+=256*h[d]>>>0,h[d]=f%s>>>0,f=f/s>>>0
if(0!==f)throw new Error("Non-zero carry")
n=l,i++}for(var p=u-n;p!==u&&0===h[p];)p++
for(var y=a.repeat(r);p<u;++p)y+=t.charAt(h[p])
return y}function f(t){if("string"!=typeof t)throw new TypeError("Expected String")
if(0===t.length)return new Uint8Array
for(var r=0,n=0,i=0;t[r]===a;)n++,r++
for(var o=(t.length-r)*u+1>>>0,c=new Uint8Array(o);t[r];){var h=e[t.charCodeAt(r)]
if(255===h)return
for(var f=0,l=o-1;(0!==h||f<i)&&-1!==l;l--,f++)h+=s*c[l]>>>0,c[l]=h%256>>>0,h=h/256>>>0
if(0!==h)throw new Error("Non-zero carry")
i=f,r++}for(var d=o-i;d!==o&&0===c[d];)d++
for(var p=new Uint8Array(n+(o-d)),y=n;d!==o;)p[y++]=c[d++]
return p}function l(t){var e=f(t)
if(e)return e
throw new Error("Non-base"+s+" character")}return{encode:h,decodeUnsafe:f,decode:l}}e.exports=n},{}],2:[function(t,e,r){(function(t){(function(){var r,n=1e9,i=1e6,o=20,s=4,a=-7,u=21,c=-n,h=n,f=!0,l=parseInt,d=b.prototype,p="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ$_",y=0,v=/^-?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,g=String.prototype.trim||function(){return this.replace(/^\s+|\s+$/g,"")},m=b(1)
function b(t,e){var n,i,a,u,l,d,m=this
if(!(m instanceof b))return new b(t,e)
if(t instanceof b){if(y=0,e===n)return m.s=t.s,m.e=t.e,void(m.c=(t=t.c)?t.slice():t)
t+=""}if("string"!=typeof t&&(t=(a="number"==typeof t||"[object Number]"==Object.prototype.toString.call(t))&&0===t&&1/t<0?"-0":t+""),d=t,e===n&&v.test(t))m.s="-"==t.charAt(0)?(t=t.slice(1),-1):1
else{if(10==e)return k(t,o,s)
if(t=g.call(t).replace(/^\+(?!-)/,""),m.s="-"==t.charAt(0)?(t=t.replace(/^-(?!-)/,""),-1):1,null!=e?e!=(0|e)&&f||(r=!(e>=2&&e<65))?(w(e,2),l=v.test(t)):(u="["+p.slice(0,e|=0)+"]+",t=t.replace(/\.$/,"").replace(/^\./,"0."),(l=new RegExp("^"+u+"(?:\\."+u+")?$",e<37?"i":"").test(t))?(a&&(t.replace(/^0\.0*|\./,"").length>15&&w(d,0),a=!a),t=_(t,10,e,m.s)):"Infinity"!=t&&"NaN"!=t&&(w(d,1,e),t="NaN")):l=v.test(t),!l)return m.c=m.e=null,"Infinity"!=t&&("NaN"!=t&&w(d,3),m.s=null),void(y=0)}for((n=t.indexOf("."))>-1&&(t=t.replace(".","")),(i=t.search(/e/i))>0?(n<0&&(n=i),n+=+t.slice(i+1),t=t.substring(0,i)):n<0&&(n=t.length),i=0;"0"==t.charAt(i);i++);if(e=t.length,a&&e>15&&t.slice(i).length>15&&w(d,0),y=0,(n-=i+1)>h)m.c=m.e=null
else if(i==e||n<c)m.c=[m.e=0]
else{for(;"0"==t.charAt(--e););for(m.e=n,m.c=[],n=0;i<=e;m.c[n++]=+t.charAt(i++));}}function w(t,e,n,i,o,s){if(f){var a,u=["new BigNumber","cmp","div","eq","gt","gte","lt","lte","minus","mod","plus","times","toFr"][y?y<0?-y:y:1/y<0?1:0]+"()",c=r?" out of range":" not a"+(o?" non-zero":"n")+" integer"
throw c=([u+" number type has more than 15 significant digits",u+" not a base "+n+" number",u+" base"+c,u+" not a number"][e]||n+"() "+e+(s?" not a boolean or binary digit":c+(i?" or not ["+(r?" negative, positive":" integer, integer")+" ]":"")))+": "+t,r=y=0,(a=new Error(c)).name="BigNumber Error",a}}function _(t,e,r,n){var i,o,s,a,u,c
function h(t,n){var i,o,s=0,a=t.length,u=[0]
for(n=n||r;s<a;s++){for(o=u.length,i=0;i<o;u[i]*=n,i++);for(u[0]+=p.indexOf(t.charAt(s)),i=0;i<u.length;i++)u[i]>e-1&&(null==u[i+1]&&(u[i+1]=0),u[i+1]+=u[i]/e^0,u[i]%=e)}return u.reverse()}function f(t){for(var e=0,r=t.length,n="";e<r;n+=p.charAt(t[e++]));return n}if(r<37&&(t=t.toLowerCase()),(i=t.indexOf("."))>-1)if(i=t.length-i-1,o=h(new b(r).pow(i).toF(),10),s=h((a=t.split("."))[1]),a=h(a[0]),u=(c=A(s,o,s.length-o.length,n,e,1&a[a.length-1])).c,i=c.e){for(;++i;u.unshift(0));t=f(a)+"."+f(u)}else u[0]?a[i=a.length-1]<e-1?(++a[i],t=f(a)):t=new b(f(a),e).plus(m).toS(e):t=f(a)
else t=f(h(t))
return t}function A(t,e,r,n,i,s){var a,u,f,l,d,p=e.slice(),y=a=e.length,v=t.length,g=t.slice(0,a),w=g.length,_=new b(m),A=_.c=[],x=0,k=o+(_.e=r)+1
for(_.s=n,n=k<0?0:k;w++<a;g.push(0));p.unshift(0)
do{for(f=0;f<i;f++){if(a!=(w=g.length))l=a>w?1:-1
else for(d=-1,l=0;++d<a;)if(e[d]!=g[d]){l=e[d]>g[d]?1:-1
break}if(!(l<0))break
for(u=w==a?e:p;w;){if(g[--w]<u[w]){for(d=w;d&&!g[--d];g[d]=i-1);--g[d],g[w]+=i}g[w]-=u[w]}for(;!g[0];g.shift());}A[x++]=l?f:++f,g[0]&&l?g[w]=t[y]||0:g=[t[y]]}while((y++<v||null!=g[0])&&n--)
return A[0]||1==x||(--_.e,A.shift()),x>k&&E(_,o,i,s,null!=g[0]),_.e>h?_.c=_.e=null:_.e<c&&(_.c=[_.e=0]),_}function x(t,e,r){var n=e-(t=new b(t)).e,i=t.c
if(!i)return t.toS()
for(i.length>++e&&E(t,n,10),n=0==i[0]?n+1:r?e:t.e+n+1;i.length<n;i.push(0));return n=t.e,1==r||2==r&&(--e<n||n<=a)?(t.s<0&&i[0]?"-":"")+(i.length>1?(i.splice(1,0,"."),i.join("")):i[0])+(n<0?"e":"e+")+n:t.toS()}function E(t,e,r,n,i){var o=t.c,a=t.s<0,u=r/2,c=t.e+e+1,h=o[c],f=i||c<0||null!=o[c+1]
if(i=s<4?(null!=h||f)&&(0==s||2==s&&!a||3==s&&a):h>u||h==u&&(4==s||f||6==s&&(1&o[c-1]||!e&&n)||7==s&&!a||8==s&&a),c<1||!o[0])return o.length=0,o.push(0),i?(o[0]=1,t.e=-e):t.e=0,t
if(o.length=c--,i)for(--r;++o[c]>r;)o[c]=0,c--||(++t.e,o.unshift(1))
for(c=o.length;!o[--c];o.pop());return t}function k(t,e,r){var n=s
return s=r,(t=new b(t)).c&&E(t,e,10),s=n,t}b.ROUND_UP=0,b.ROUND_DOWN=1,b.ROUND_CEIL=2,b.ROUND_FLOOR=3,b.ROUND_HALF_UP=4,b.ROUND_HALF_DOWN=5,b.ROUND_HALF_EVEN=6,b.ROUND_HALF_CEIL=7,b.ROUND_HALF_FLOOR=8,b.fromBuffer=function(t,e){e||(e={})
var r={1:"big","-1":"little"}[e.endian]||e.endian||"big",n="auto"===e.size?Math.ceil(t.length):e.size||1
if(t.length%n!=0)throw new RangeError("Buffer length ("+t.length+") must be a multiple of size ("+n+")")
for(var i=[],o=0;o<t.length;o+=n){for(var s=[],a=0;a<n;a++)s.push(t[o+("big"===r?a:n-a-1)])
i.push(s.map((function(t){return(t<16?"0":"")+t.toString(16)})).join(""))}return b(i.join(""),16)},b.config=function(){var t,e,i=0,d={},p=arguments,v=p[0],g="config",m=function(t,e,n){return!((r=t<e||t>n)||l(t)!=t&&0!==t)},b=v&&"object"==typeof v?function(){if(v.hasOwnProperty(e))return null!=(t=v[e])}:function(){if(p.length>i)return null!=(t=p[i++])}
return b(e="DECIMAL_PLACES")&&(m(t,0,n)?o=0|t:w(t,e,g)),d[e]=o,b(e="ROUNDING_MODE")&&(m(t,0,8)?s=0|t:w(t,e,g)),d[e]=s,b(e="EXPONENTIAL_AT")&&(m(t,-n,n)?a=-(u=~~(t<0?-t:+t)):!r&&t&&m(t[0],-n,0)&&m(t[1],0,n)?(a=~~t[0],u=~~t[1]):w(t,e,g,1)),d[e]=[a,u],b(e="RANGE")&&(m(t,-n,n)&&~~t?c=-(h=~~(t<0?-t:+t)):!r&&t&&m(t[0],-n,-1)&&m(t[1],1,n)?(c=~~t[0],h=~~t[1]):w(t,e,g,1,1)),d[e]=[c,h],b(e="ERRORS")&&(t===!!t||1===t||0===t?(r=y=0,l=(f=!!t)?parseInt:parseFloat):w(t,e,g,0,0,1)),d[e]=f,d},d.abs=d.absoluteValue=function(){var t=new b(this)
return t.s<0&&(t.s=1),t},d.bitLength=function(){return this.toString(2).length},d.ceil=function(){return k(this,0,2)},d.comparedTo=d.cmp=function(t,e){var r,n=this,i=n.c,o=(y=-y,t=new b(t,e)).c,s=n.s,a=t.s,u=n.e,c=t.e
if(!s||!a)return null
if(r=i&&!i[0],e=o&&!o[0],r||e)return r?e?0:-a:s
if(s!=a)return s
if(r=s<0,e=u==c,!i||!o)return e?0:!i^r?1:-1
if(!e)return u>c^r?1:-1
for(s=-1,a=(u=i.length)<(c=o.length)?u:c;++s<a;)if(i[s]!=o[s])return i[s]>o[s]^r?1:-1
return u==c?0:u>c^r?1:-1},d.dividedBy=d.div=function(t,e){var r=this.c,n=this.e,i=this.s,o=(y=2,t=new b(t,e)).c,s=t.e,a=t.s,u=i==a?1:-1
return(n||r&&r[0])&&(s||o&&o[0])?A(r,o,n-s,u,10):new b(i&&a&&(r?!o||r[0]!=o[0]:o)?r&&0==r[0]||!o?0*u:u/0:NaN)},d.equals=d.eq=function(t,e){return y=3,0===this.cmp(t,e)},d.floor=function(){return k(this,0,3)},d.greaterThan=d.gt=function(t,e){return y=4,this.cmp(t,e)>0},d.greaterThanOrEqualTo=d.gte=d.gt=function(t,e){return y=5,1==(e=this.cmp(t,e))||0===e},d.isFinite=d.isF=function(){return!!this.c},d.isNaN=function(){return!this.s},d.isNegative=d.isNeg=function(){return this.s<0},d.isZero=d.isZ=function(){return!!this.c&&0==this.c[0]},d.lessThan=d.lt=function(t,e){return y=6,this.cmp(t,e)<0},d.lessThanOrEqualTo=d.lte=d.le=function(t,e){return y=7,-1==(e=this.cmp(t,e))||0===e},d.minus=d.sub=function(t,e){var r,n,i,o,a=this,u=a.s
if(e=(y=8,t=new b(t,e)).s,!u||!e)return new b(NaN)
if(u!=e)return t.s=-e,a.plus(t)
var h=a.c,f=a.e,l=t.c,d=t.e
if(!f||!d){if(!h||!l)return h?(t.s=-e,t):new b(l?a:NaN)
if(!h[0]||!l[0])return l[0]?(t.s=-e,t):new b(h[0]?a:3==s?-0:0)}if(h=h.slice(),u=f-d){for((r=(o=u<0)?(u=-u,h):(d=f,l)).reverse(),e=u;e--;r.push(0));r.reverse()}else for(i=((o=h.length<l.length)?h:l).length,u=e=0;e<i;e++)if(h[e]!=l[e]){o=h[e]<l[e]
break}if(o&&(r=h,h=l,l=r,t.s=-t.s),(e=-((i=h.length)-l.length))>0)for(;e--;h[i++]=0);for(e=l.length;e>u;){if(h[--e]<l[e]){for(n=e;n&&!h[--n];h[n]=9);--h[n],h[e]+=10}h[e]-=l[e]}for(;0==h[--i];h.pop());for(;0==h[0];h.shift(),--d);return(d<c||!h[0])&&(h[0]||(t.s=3==s?-1:1),h=[d=0]),t.c=h,t.e=d,t},d.modulo=d.mod=function(t,e){var r=this,n=r.c,i=(y=9,t=new b(t,e)).c,a=r.s,u=t.s
return(e=!a||!u||i&&!i[0])||n&&!n[0]?new b(e?NaN:r):(r.s=t.s=1,e=1==t.cmp(r),r.s=a,t.s=u,e?new b(r):(a=o,u=s,o=0,s=1,r=r.div(t),o=a,s=u,this.minus(r.times(t))))},d.negated=d.neg=function(){var t=new b(this)
return t.s=-t.s||null,t},d.plus=d.add=function(t,e){var r,n=this,i=n.s
if(e=(y=10,t=new b(t,e)).s,!i||!e)return new b(NaN)
if(i!=e)return t.s=-e,n.minus(t)
var o=n.e,s=n.c,a=t.e,u=t.c
if(!o||!a){if(!s||!u)return new b(i/0)
if(!s[0]||!u[0])return u[0]?t:new b(s[0]?n:0*i)}if(s=s.slice(),i=o-a){for((r=i>0?(a=o,u):(i=-i,s)).reverse();i--;r.push(0));r.reverse()}for(s.length-u.length<0&&(r=u,u=s,s=r),i=u.length,e=0;i;e=(s[--i]=s[i]+u[i]+e)/10^0,s[i]%=10);for(e&&(s.unshift(e),++a>h&&(s=a=null)),i=s.length;0==s[--i];s.pop());return t.c=s,t.e=a,t}
d.toPower=d.pow=function(t){var e=0*t==0?0|t:t,n=new b(this),o=new b(m)
if(((r=t<-i||t>i)&&(e=1*t/0)||l(t)!=t&&0!==t&&!(e=NaN))&&!w(t,"exponent","pow")||!e)return new b(Math.pow(n.toS(),e))
for(e=e<0?-e:e;1&e&&(o=o.times(n)),e>>=1;)n=n.times(n)
return t<0?m.div(o):o},d.powm=function(t,e){return this.pow(t).mod(e)},d.round=function(t,e){return k(this,t=null==t||((r=t<0||t>n)||l(t)!=t)&&!w(t,"decimal places","round")?0:0|t,e=null==e||((r=e<0||e>8)||l(e)!=e&&0!==e)&&!w(e,"mode","round")?s:0|e)},d.squareRoot=d.sqrt=function(){var t,e,r,n,i=this,a=i.c,u=i.s,c=i.e,h=o,f=s,l=new b("0.5")
if(1!==u||!a||!a[0])return new b(!u||u<0&&(!a||a[0])?NaN:a?i:1/0)
for(u=Math.sqrt(i.toS()),s=1,0==u||u==1/0?((t=a.join("")).length+c&1||(t+="0"),(e=new b(Math.sqrt(t)+"")).c||(e.c=[1]),e.e=((c+1)/2|0)-(c<0||1&c)):e=new b(t=u.toString()),(u=(r=e.e)+(o+=4))<3&&(u=0),c=u;;)if(n=e,e=l.times(n.plus(i.div(n))),n.c.slice(0,u).join("")===e.c.slice(0,u).join("")){if(9!=(a=e.c)[u-=t&&e.e<r]||9!=a[u-1]||9!=a[u-2]||!(9==a[u-3]||t&&4==a[u-3])){if(!(a[c]||a[c-1]||a[c-2]||a[c-3]&&5!=a[c-3]||(a.length>c-2&&(a.length=c-2),e.times(e).eq(i)))){for(;a.length<c-3;)a.push(0)
a[c-3]++}return s=f,E(e,o=h,10),e}if(t&&9==a[u-3]&&(n=e.round(h,0)).times(n).eq(i))return s=f,o=h,n
o+=4,u+=4,t=""}},d.times=d.mul=function(t,e){var r,n=this,i=n.c,o=(y=11,t=new b(t,e)).c,s=n.e,a=t.e,u=n.s
if(t.s=u==(e=t.s)?1:-1,!(s||i&&i[0])||!(a||o&&o[0]))return new b(!u||!e||i&&!i[0]&&!o||o&&!o[0]&&!i?NaN:i&&o?0*t.s:t.s/0)
for(t.e=s+a,(u=i.length)<(e=o.length)&&(r=i,i=o,o=r,a=u,u=e,e=a),a=u+e,r=[];a--;r.push(0));for(s=e-1;s>-1;s--){for(e=0,a=u+s;a>s;e=r[a]+o[s]*i[a-s-1]+e,r[a--]=e%10|0,e=e/10|0);e&&(r[a]=(r[a]+e)%10)}for(e&&++t.e,!r[0]&&r.shift(),a=r.length;!r[--a];r.pop());return t.c=t.e>h?t.e=null:t.e<c?[t.e=0]:r,t},d.toBuffer=function(e){if("string"==typeof e){if("mpint"!==e)return"Unsupported Buffer representation"
var r=this.abs(),n=1===(h=r.toBuffer({size:1,endian:"big"})).length&&0===h[0]?0:h.length
128&h[0]&&n++
var i=new t(4+n)
n>0&&h.copy(i,4+(128&h[0]?1:0)),128&h[0]&&(i[4]=0),i[0]=n&255<<24,i[1]=n&255<<16,i[2]=65280&n,i[3]=255&n
var o=this.lt(0)
if(o)for(var s=4;s<i.length;s++)i[s]=255-i[s]
return i[4]=127&i[4]|(o?128:0),o&&i[i.length-1]++,i}e||(e={})
var a={1:"big","-1":"little"}[e.endian]||e.endian||"big",u=this.toString(16)
if("-"===u.charAt(0))throw new Error("converting negative numbers to Buffers not supported yet")
for(var c="auto"===e.size?Math.ceil(u.length/2):e.size||1,h=(n=Math.ceil(u.length/(2*c))*c,new t(n));u.length<2*n;)u="0"+u
return u.split(new RegExp("(.{"+2*c+"})")).filter((function(t){return t.length>0})).forEach((function(t,e){for(var r=0;r<c;r++)h[e*c+("big"===a?r:c-r-1)]=parseInt(t.slice(2*r,2*r+2),16)})),h},d.toExponential=d.toE=function(t){return x(this,(null==t||((r=t<0||t>n)||l(t)!=t&&0!==t)&&!w(t,"decimal places","toE"))&&this.c?this.c.length-1:0|t,1)},d.toFixed=d.toF=function(t){var e,i,o,s=this
return null==t||((r=t<0||t>n)||l(t)!=t&&0!==t)&&!w(t,"decimal places","toF")||(o=s.e+(0|t)),e=a,t=u,a=-(u=1/0),o==i?i=s.toS():(i=x(s,o),s.s<0&&s.c&&(s.c[0]?i.indexOf("-")<0&&(i="-"+i):i=i.replace(/^-/,""))),a=e,u=t,i},d.toFraction=d.toFr=function(t){var e,n,i,a,u,c,l,d=a=new b(m),p=i=new b("0"),v=this,g=v.c,_=h,A=o,x=s,E=new b(m)
if(!g)return v.toS()
for(l=E.e=g.length-v.e-1,(null==t||(!(y=12,c=new b(t)).s||(r=c.cmp(d)<0||!c.c)||f&&c.e<c.c.length-1)&&!w(t,"max denominator","toFr")||(t=c).cmp(E)>0)&&(t=l>0?E:d),h=1/0,c=new b(g.join("")),o=0,s=1;e=c.div(E),1!=(u=a.plus(e.times(p))).cmp(t);)a=p,p=u,d=i.plus(e.times(u=d)),i=u,E=c.minus(e.times(u=E)),c=u
return u=t.minus(a).div(p),i=i.plus(u.times(d)),a=a.plus(u.times(p)),i.s=d.s=v.s,o=2*l,s=x,n=d.div(p).minus(v).abs().cmp(i.div(a).minus(v).abs())<1?[d.toS(),p.toS()]:[i.toS(),a.toS()],h=_,o=A,n},d.toPrecision=d.toP=function(t){return null==t||((r=t<1||t>n)||l(t)!=t)&&!w(t,"precision","toP")?this.toS():x(this,0|--t,2)},d.toString=d.toS=function(t){var e,n,i,o=this,s=o.e
if(null===s)n=o.s?"Infinity":"NaN"
else{if(t===e&&(s<=a||s>=u))return x(o,o.c.length-1,1)
if(n=o.c.join(""),s<0){for(;++s;n="0"+n);n="0."+n}else if(i=n.length,s>0)if(++s>i)for(s-=i;s--;n+="0");else s<i&&(n=n.slice(0,s)+"."+n.slice(s))
else if(e=n.charAt(0),i>1)n=e+"."+n.slice(1)
else if("0"==e)return e
if(null!=t)if((r=!(t>=2&&t<65))||t!=(0|t)&&f)w(t,"base","toS")
else if("0"==(n=_(n,0|t,10,o.s)))return n}return o.s<0?"-"+n:n},d.valueOf=function(){return this.toS()},e.exports=b}).call(this)}).call(this,t("buffer").Buffer)},{buffer:4}],3:[function(t,e,r){r.byteLength=h,r.toByteArray=l,r.fromByteArray=y
for(var n=[],i=[],o="undefined"!=typeof Uint8Array?Uint8Array:Array,s="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",a=0,u=s.length;a<u;++a)n[a]=s[a],i[s.charCodeAt(a)]=a
function c(t){var e=t.length
if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4")
var r=t.indexOf("=")
return-1===r&&(r=e),[r,r===e?0:4-r%4]}function h(t){var e=c(t),r=e[0],n=e[1]
return 3*(r+n)/4-n}function f(t,e,r){return 3*(e+r)/4-r}function l(t){for(var e,r=c(t),n=r[0],s=r[1],a=new o(f(t,n,s)),u=0,h=s>0?n-4:n,l=0;l<h;l+=4)e=i[t.charCodeAt(l)]<<18|i[t.charCodeAt(l+1)]<<12|i[t.charCodeAt(l+2)]<<6|i[t.charCodeAt(l+3)],a[u++]=e>>16&255,a[u++]=e>>8&255,a[u++]=255&e
return 2===s&&(e=i[t.charCodeAt(l)]<<2|i[t.charCodeAt(l+1)]>>4,a[u++]=255&e),1===s&&(e=i[t.charCodeAt(l)]<<10|i[t.charCodeAt(l+1)]<<4|i[t.charCodeAt(l+2)]>>2,a[u++]=e>>8&255,a[u++]=255&e),a}function d(t){return n[t>>18&63]+n[t>>12&63]+n[t>>6&63]+n[63&t]}function p(t,e,r){for(var n,i=[],o=e;o<r;o+=3)n=(t[o]<<16&16711680)+(t[o+1]<<8&65280)+(255&t[o+2]),i.push(d(n))
return i.join("")}function y(t){for(var e,r=t.length,i=r%3,o=[],s=16383,a=0,u=r-i;a<u;a+=s)o.push(p(t,a,a+s>u?u:a+s))
return 1===i?(e=t[r-1],o.push(n[e>>2]+n[e<<4&63]+"==")):2===i&&(e=(t[r-2]<<8)+t[r-1],o.push(n[e>>10]+n[e>>4&63]+n[e<<2&63]+"=")),o.join("")}i["-".charCodeAt(0)]=62,i["_".charCodeAt(0)]=63},{}],4:[function(t,e,r){var n=t("base64-js"),i=t("ieee754")
r.Buffer=u,r.SlowBuffer=m,r.INSPECT_MAX_BYTES=50
var o=2147483647
function s(){try{var t=new Uint8Array(1)
return t.__proto__={__proto__:Uint8Array.prototype,foo:function(){return 42}},42===t.foo()}catch(e){return!1}}function a(t){if(t>o)throw new RangeError('The value "'+t+'" is invalid for option "size"')
var e=new Uint8Array(t)
return e.__proto__=u.prototype,e}function u(t,e,r){if("number"==typeof t){if("string"==typeof e)throw new TypeError('The "string" argument must be of type string. Received type number')
return l(t)}return c(t,e,r)}function c(t,e,r){if("string"==typeof t)return d(t,e)
if(ArrayBuffer.isView(t))return p(t)
if(null==t)throw TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t)
if(G(t,ArrayBuffer)||t&&G(t.buffer,ArrayBuffer))return y(t,e,r)
if("number"==typeof t)throw new TypeError('The "value" argument must not be of type number. Received type number')
var n=t.valueOf&&t.valueOf()
if(null!=n&&n!==t)return u.from(n,e,r)
var i=v(t)
if(i)return i
if("undefined"!=typeof Symbol&&null!=Symbol.toPrimitive&&"function"==typeof t[Symbol.toPrimitive])return u.from(t[Symbol.toPrimitive]("string"),e,r)
throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof t)}function h(t){if("number"!=typeof t)throw new TypeError('"size" argument must be of type number')
if(t<0)throw new RangeError('The value "'+t+'" is invalid for option "size"')}function f(t,e,r){return h(t),t<=0?a(t):void 0!==e?"string"==typeof r?a(t).fill(e,r):a(t).fill(e):a(t)}function l(t){return h(t),a(t<0?0:0|g(t))}function d(t,e){if("string"==typeof e&&""!==e||(e="utf8"),!u.isEncoding(e))throw new TypeError("Unknown encoding: "+e)
var r=0|b(t,e),n=a(r),i=n.write(t,e)
return i!==r&&(n=n.slice(0,i)),n}function p(t){for(var e=t.length<0?0:0|g(t.length),r=a(e),n=0;n<e;n+=1)r[n]=255&t[n]
return r}function y(t,e,r){if(e<0||t.byteLength<e)throw new RangeError('"offset" is outside of buffer bounds')
if(t.byteLength<e+(r||0))throw new RangeError('"length" is outside of buffer bounds')
var n
return(n=void 0===e&&void 0===r?new Uint8Array(t):void 0===r?new Uint8Array(t,e):new Uint8Array(t,e,r)).__proto__=u.prototype,n}function v(t){if(u.isBuffer(t)){var e=0|g(t.length),r=a(e)
return 0===r.length||t.copy(r,0,0,e),r}return void 0!==t.length?"number"!=typeof t.length||W(t.length)?a(0):p(t):"Buffer"===t.type&&Array.isArray(t.data)?p(t.data):void 0}function g(t){if(t>=o)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+o.toString(16)+" bytes")
return 0|t}function m(t){return+t!=t&&(t=0),u.alloc(+t)}function b(t,e){if(u.isBuffer(t))return t.length
if(ArrayBuffer.isView(t)||G(t,ArrayBuffer))return t.byteLength
if("string"!=typeof t)throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof t)
var r=t.length,n=arguments.length>2&&!0===arguments[2]
if(!n&&0===r)return 0
for(var i=!1;;)switch(e){case"ascii":case"latin1":case"binary":return r
case"utf8":case"utf-8":return Y(t).length
case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return 2*r
case"hex":return r>>>1
case"base64":return J(t).length
default:if(i)return n?-1:Y(t).length
e=(""+e).toLowerCase(),i=!0}}function w(t,e,r){var n=!1
if((void 0===e||e<0)&&(e=0),e>this.length)return""
if((void 0===r||r>this.length)&&(r=this.length),r<=0)return""
if((r>>>=0)<=(e>>>=0))return""
for(t||(t="utf8");;)switch(t){case"hex":return R(this,e,r)
case"utf8":case"utf-8":return B(this,e,r)
case"ascii":return L(this,e,r)
case"latin1":case"binary":return O(this,e,r)
case"base64":return j(this,e,r)
case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return N(this,e,r)
default:if(n)throw new TypeError("Unknown encoding: "+t)
t=(t+"").toLowerCase(),n=!0}}function _(t,e,r){var n=t[e]
t[e]=t[r],t[r]=n}function A(t,e,r,n,i){if(0===t.length)return-1
if("string"==typeof r?(n=r,r=0):r>2147483647?r=2147483647:r<-2147483648&&(r=-2147483648),W(r=+r)&&(r=i?0:t.length-1),r<0&&(r=t.length+r),r>=t.length){if(i)return-1
r=t.length-1}else if(r<0){if(!i)return-1
r=0}if("string"==typeof e&&(e=u.from(e,n)),u.isBuffer(e))return 0===e.length?-1:x(t,e,r,n,i)
if("number"==typeof e)return e&=255,"function"==typeof Uint8Array.prototype.indexOf?i?Uint8Array.prototype.indexOf.call(t,e,r):Uint8Array.prototype.lastIndexOf.call(t,e,r):x(t,[e],r,n,i)
throw new TypeError("val must be string, number or Buffer")}function x(t,e,r,n,i){var o,s=1,a=t.length,u=e.length
if(void 0!==n&&("ucs2"===(n=String(n).toLowerCase())||"ucs-2"===n||"utf16le"===n||"utf-16le"===n)){if(t.length<2||e.length<2)return-1
s=2,a/=2,u/=2,r/=2}function c(t,e){return 1===s?t[e]:t.readUInt16BE(e*s)}if(i){var h=-1
for(o=r;o<a;o++)if(c(t,o)===c(e,-1===h?0:o-h)){if(-1===h&&(h=o),o-h+1===u)return h*s}else-1!==h&&(o-=o-h),h=-1}else for(r+u>a&&(r=a-u),o=r;o>=0;o--){for(var f=!0,l=0;l<u;l++)if(c(t,o+l)!==c(e,l)){f=!1
break}if(f)return o}return-1}function E(t,e,r,n){r=Number(r)||0
var i=t.length-r
n?(n=Number(n))>i&&(n=i):n=i
var o=e.length
n>o/2&&(n=o/2)
for(var s=0;s<n;++s){var a=parseInt(e.substr(2*s,2),16)
if(W(a))return s
t[r+s]=a}return s}function k(t,e,r,n){return Z(Y(e,t.length-r),t,r,n)}function S(t,e,r,n){return Z(q(e),t,r,n)}function C(t,e,r,n){return S(t,e,r,n)}function I(t,e,r,n){return Z(J(e),t,r,n)}function M(t,e,r,n){return Z(X(e,t.length-r),t,r,n)}function j(t,e,r){return 0===e&&r===t.length?n.fromByteArray(t):n.fromByteArray(t.slice(e,r))}function B(t,e,r){r=Math.min(t.length,r)
for(var n=[],i=e;i<r;){var o,s,a,u,c=t[i],h=null,f=c>239?4:c>223?3:c>191?2:1
if(i+f<=r)switch(f){case 1:c<128&&(h=c)
break
case 2:128==(192&(o=t[i+1]))&&(u=(31&c)<<6|63&o)>127&&(h=u)
break
case 3:o=t[i+1],s=t[i+2],128==(192&o)&&128==(192&s)&&(u=(15&c)<<12|(63&o)<<6|63&s)>2047&&(u<55296||u>57343)&&(h=u)
break
case 4:o=t[i+1],s=t[i+2],a=t[i+3],128==(192&o)&&128==(192&s)&&128==(192&a)&&(u=(15&c)<<18|(63&o)<<12|(63&s)<<6|63&a)>65535&&u<1114112&&(h=u)}null===h?(h=65533,f=1):h>65535&&(h-=65536,n.push(h>>>10&1023|55296),h=56320|1023&h),n.push(h),i+=f}return U(n)}r.kMaxLength=o,u.TYPED_ARRAY_SUPPORT=s(),u.TYPED_ARRAY_SUPPORT||"undefined"==typeof console||"function"!=typeof console.error||console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support."),Object.defineProperty(u.prototype,"parent",{enumerable:!0,get:function(){if(u.isBuffer(this))return this.buffer}}),Object.defineProperty(u.prototype,"offset",{enumerable:!0,get:function(){if(u.isBuffer(this))return this.byteOffset}}),"undefined"!=typeof Symbol&&null!=Symbol.species&&u[Symbol.species]===u&&Object.defineProperty(u,Symbol.species,{value:null,configurable:!0,enumerable:!1,writable:!1}),u.poolSize=8192,u.from=function(t,e,r){return c(t,e,r)},u.prototype.__proto__=Uint8Array.prototype,u.__proto__=Uint8Array,u.alloc=function(t,e,r){return f(t,e,r)},u.allocUnsafe=function(t){return l(t)},u.allocUnsafeSlow=function(t){return l(t)},u.isBuffer=function(t){return null!=t&&!0===t._isBuffer&&t!==u.prototype},u.compare=function(t,e){if(G(t,Uint8Array)&&(t=u.from(t,t.offset,t.byteLength)),G(e,Uint8Array)&&(e=u.from(e,e.offset,e.byteLength)),!u.isBuffer(t)||!u.isBuffer(e))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array')
if(t===e)return 0
for(var r=t.length,n=e.length,i=0,o=Math.min(r,n);i<o;++i)if(t[i]!==e[i]){r=t[i],n=e[i]
break}return r<n?-1:n<r?1:0},u.isEncoding=function(t){switch(String(t).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0
default:return!1}},u.concat=function(t,e){if(!Array.isArray(t))throw new TypeError('"list" argument must be an Array of Buffers')
if(0===t.length)return u.alloc(0)
var r
if(void 0===e)for(e=0,r=0;r<t.length;++r)e+=t[r].length
var n=u.allocUnsafe(e),i=0
for(r=0;r<t.length;++r){var o=t[r]
if(G(o,Uint8Array)&&(o=u.from(o)),!u.isBuffer(o))throw new TypeError('"list" argument must be an Array of Buffers')
o.copy(n,i),i+=o.length}return n},u.byteLength=b,u.prototype._isBuffer=!0,u.prototype.swap16=function(){var t=this.length
if(t%2!=0)throw new RangeError("Buffer size must be a multiple of 16-bits")
for(var e=0;e<t;e+=2)_(this,e,e+1)
return this},u.prototype.swap32=function(){var t=this.length
if(t%4!=0)throw new RangeError("Buffer size must be a multiple of 32-bits")
for(var e=0;e<t;e+=4)_(this,e,e+3),_(this,e+1,e+2)
return this},u.prototype.swap64=function(){var t=this.length
if(t%8!=0)throw new RangeError("Buffer size must be a multiple of 64-bits")
for(var e=0;e<t;e+=8)_(this,e,e+7),_(this,e+1,e+6),_(this,e+2,e+5),_(this,e+3,e+4)
return this},u.prototype.toString=function(){var t=this.length
return 0===t?"":0===arguments.length?B(this,0,t):w.apply(this,arguments)},u.prototype.toLocaleString=u.prototype.toString,u.prototype.equals=function(t){if(!u.isBuffer(t))throw new TypeError("Argument must be a Buffer")
return this===t||0===u.compare(this,t)},u.prototype.inspect=function(){var t="",e=r.INSPECT_MAX_BYTES
return t=this.toString("hex",0,e).replace(/(.{2})/g,"$1 ").trim(),this.length>e&&(t+=" ... "),"<Buffer "+t+">"},u.prototype.compare=function(t,e,r,n,i){if(G(t,Uint8Array)&&(t=u.from(t,t.offset,t.byteLength)),!u.isBuffer(t))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof t)
if(void 0===e&&(e=0),void 0===r&&(r=t?t.length:0),void 0===n&&(n=0),void 0===i&&(i=this.length),e<0||r>t.length||n<0||i>this.length)throw new RangeError("out of range index")
if(n>=i&&e>=r)return 0
if(n>=i)return-1
if(e>=r)return 1
if(this===t)return 0
for(var o=(i>>>=0)-(n>>>=0),s=(r>>>=0)-(e>>>=0),a=Math.min(o,s),c=this.slice(n,i),h=t.slice(e,r),f=0;f<a;++f)if(c[f]!==h[f]){o=c[f],s=h[f]
break}return o<s?-1:s<o?1:0},u.prototype.includes=function(t,e,r){return-1!==this.indexOf(t,e,r)},u.prototype.indexOf=function(t,e,r){return A(this,t,e,r,!0)},u.prototype.lastIndexOf=function(t,e,r){return A(this,t,e,r,!1)}
u.prototype.write=function(t,e,r,n){if(void 0===e)n="utf8",r=this.length,e=0
else if(void 0===r&&"string"==typeof e)n=e,r=this.length,e=0
else{if(!isFinite(e))throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported")
e>>>=0,isFinite(r)?(r>>>=0,void 0===n&&(n="utf8")):(n=r,r=void 0)}var i=this.length-e
if((void 0===r||r>i)&&(r=i),t.length>0&&(r<0||e<0)||e>this.length)throw new RangeError("Attempt to write outside buffer bounds")
n||(n="utf8")
for(var o=!1;;)switch(n){case"hex":return E(this,t,e,r)
case"utf8":case"utf-8":return k(this,t,e,r)
case"ascii":return S(this,t,e,r)
case"latin1":case"binary":return C(this,t,e,r)
case"base64":return I(this,t,e,r)
case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return M(this,t,e,r)
default:if(o)throw new TypeError("Unknown encoding: "+n)
n=(""+n).toLowerCase(),o=!0}},u.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}}
var T=4096
function U(t){var e=t.length
if(e<=T)return String.fromCharCode.apply(String,t)
for(var r="",n=0;n<e;)r+=String.fromCharCode.apply(String,t.slice(n,n+=T))
return r}function L(t,e,r){var n=""
r=Math.min(t.length,r)
for(var i=e;i<r;++i)n+=String.fromCharCode(127&t[i])
return n}function O(t,e,r){var n=""
r=Math.min(t.length,r)
for(var i=e;i<r;++i)n+=String.fromCharCode(t[i])
return n}function R(t,e,r){var n=t.length;(!e||e<0)&&(e=0),(!r||r<0||r>n)&&(r=n)
for(var i="",o=e;o<r;++o)i+=$(t[o])
return i}function N(t,e,r){for(var n=t.slice(e,r),i="",o=0;o<n.length;o+=2)i+=String.fromCharCode(n[o]+256*n[o+1])
return i}function H(t,e,r){if(t%1!=0||t<0)throw new RangeError("offset is not uint")
if(t+e>r)throw new RangeError("Trying to access beyond buffer length")}function P(t,e,r,n,i,o){if(!u.isBuffer(t))throw new TypeError('"buffer" argument must be a Buffer instance')
if(e>i||e<o)throw new RangeError('"value" argument is out of bounds')
if(r+n>t.length)throw new RangeError("Index out of range")}function F(t,e,r,n,i,o){if(r+n>t.length)throw new RangeError("Index out of range")
if(r<0)throw new RangeError("Index out of range")}function z(t,e,r,n,o){return e=+e,r>>>=0,o||F(t,e,r,4),i.write(t,e,r,n,23,4),r+4}function V(t,e,r,n,o){return e=+e,r>>>=0,o||F(t,e,r,8),i.write(t,e,r,n,52,8),r+8}u.prototype.slice=function(t,e){var r=this.length;(t=~~t)<0?(t+=r)<0&&(t=0):t>r&&(t=r),(e=void 0===e?r:~~e)<0?(e+=r)<0&&(e=0):e>r&&(e=r),e<t&&(e=t)
var n=this.subarray(t,e)
return n.__proto__=u.prototype,n},u.prototype.readUIntLE=function(t,e,r){t>>>=0,e>>>=0,r||H(t,e,this.length)
for(var n=this[t],i=1,o=0;++o<e&&(i*=256);)n+=this[t+o]*i
return n},u.prototype.readUIntBE=function(t,e,r){t>>>=0,e>>>=0,r||H(t,e,this.length)
for(var n=this[t+--e],i=1;e>0&&(i*=256);)n+=this[t+--e]*i
return n},u.prototype.readUInt8=function(t,e){return t>>>=0,e||H(t,1,this.length),this[t]},u.prototype.readUInt16LE=function(t,e){return t>>>=0,e||H(t,2,this.length),this[t]|this[t+1]<<8},u.prototype.readUInt16BE=function(t,e){return t>>>=0,e||H(t,2,this.length),this[t]<<8|this[t+1]},u.prototype.readUInt32LE=function(t,e){return t>>>=0,e||H(t,4,this.length),(this[t]|this[t+1]<<8|this[t+2]<<16)+16777216*this[t+3]},u.prototype.readUInt32BE=function(t,e){return t>>>=0,e||H(t,4,this.length),16777216*this[t]+(this[t+1]<<16|this[t+2]<<8|this[t+3])},u.prototype.readIntLE=function(t,e,r){t>>>=0,e>>>=0,r||H(t,e,this.length)
for(var n=this[t],i=1,o=0;++o<e&&(i*=256);)n+=this[t+o]*i
return n>=(i*=128)&&(n-=Math.pow(2,8*e)),n},u.prototype.readIntBE=function(t,e,r){t>>>=0,e>>>=0,r||H(t,e,this.length)
for(var n=e,i=1,o=this[t+--n];n>0&&(i*=256);)o+=this[t+--n]*i
return o>=(i*=128)&&(o-=Math.pow(2,8*e)),o},u.prototype.readInt8=function(t,e){return t>>>=0,e||H(t,1,this.length),128&this[t]?-1*(255-this[t]+1):this[t]},u.prototype.readInt16LE=function(t,e){t>>>=0,e||H(t,2,this.length)
var r=this[t]|this[t+1]<<8
return 32768&r?4294901760|r:r},u.prototype.readInt16BE=function(t,e){t>>>=0,e||H(t,2,this.length)
var r=this[t+1]|this[t]<<8
return 32768&r?4294901760|r:r},u.prototype.readInt32LE=function(t,e){return t>>>=0,e||H(t,4,this.length),this[t]|this[t+1]<<8|this[t+2]<<16|this[t+3]<<24},u.prototype.readInt32BE=function(t,e){return t>>>=0,e||H(t,4,this.length),this[t]<<24|this[t+1]<<16|this[t+2]<<8|this[t+3]},u.prototype.readFloatLE=function(t,e){return t>>>=0,e||H(t,4,this.length),i.read(this,t,!0,23,4)},u.prototype.readFloatBE=function(t,e){return t>>>=0,e||H(t,4,this.length),i.read(this,t,!1,23,4)},u.prototype.readDoubleLE=function(t,e){return t>>>=0,e||H(t,8,this.length),i.read(this,t,!0,52,8)},u.prototype.readDoubleBE=function(t,e){return t>>>=0,e||H(t,8,this.length),i.read(this,t,!1,52,8)},u.prototype.writeUIntLE=function(t,e,r,n){t=+t,e>>>=0,r>>>=0,n||P(this,t,e,r,Math.pow(2,8*r)-1,0)
var i=1,o=0
for(this[e]=255&t;++o<r&&(i*=256);)this[e+o]=t/i&255
return e+r},u.prototype.writeUIntBE=function(t,e,r,n){t=+t,e>>>=0,r>>>=0,n||P(this,t,e,r,Math.pow(2,8*r)-1,0)
var i=r-1,o=1
for(this[e+i]=255&t;--i>=0&&(o*=256);)this[e+i]=t/o&255
return e+r},u.prototype.writeUInt8=function(t,e,r){return t=+t,e>>>=0,r||P(this,t,e,1,255,0),this[e]=255&t,e+1},u.prototype.writeUInt16LE=function(t,e,r){return t=+t,e>>>=0,r||P(this,t,e,2,65535,0),this[e]=255&t,this[e+1]=t>>>8,e+2},u.prototype.writeUInt16BE=function(t,e,r){return t=+t,e>>>=0,r||P(this,t,e,2,65535,0),this[e]=t>>>8,this[e+1]=255&t,e+2},u.prototype.writeUInt32LE=function(t,e,r){return t=+t,e>>>=0,r||P(this,t,e,4,4294967295,0),this[e+3]=t>>>24,this[e+2]=t>>>16,this[e+1]=t>>>8,this[e]=255&t,e+4},u.prototype.writeUInt32BE=function(t,e,r){return t=+t,e>>>=0,r||P(this,t,e,4,4294967295,0),this[e]=t>>>24,this[e+1]=t>>>16,this[e+2]=t>>>8,this[e+3]=255&t,e+4},u.prototype.writeIntLE=function(t,e,r,n){if(t=+t,e>>>=0,!n){var i=Math.pow(2,8*r-1)
P(this,t,e,r,i-1,-i)}var o=0,s=1,a=0
for(this[e]=255&t;++o<r&&(s*=256);)t<0&&0===a&&0!==this[e+o-1]&&(a=1),this[e+o]=(t/s>>0)-a&255
return e+r},u.prototype.writeIntBE=function(t,e,r,n){if(t=+t,e>>>=0,!n){var i=Math.pow(2,8*r-1)
P(this,t,e,r,i-1,-i)}var o=r-1,s=1,a=0
for(this[e+o]=255&t;--o>=0&&(s*=256);)t<0&&0===a&&0!==this[e+o+1]&&(a=1),this[e+o]=(t/s>>0)-a&255
return e+r},u.prototype.writeInt8=function(t,e,r){return t=+t,e>>>=0,r||P(this,t,e,1,127,-128),t<0&&(t=255+t+1),this[e]=255&t,e+1},u.prototype.writeInt16LE=function(t,e,r){return t=+t,e>>>=0,r||P(this,t,e,2,32767,-32768),this[e]=255&t,this[e+1]=t>>>8,e+2}
u.prototype.writeInt16BE=function(t,e,r){return t=+t,e>>>=0,r||P(this,t,e,2,32767,-32768),this[e]=t>>>8,this[e+1]=255&t,e+2},u.prototype.writeInt32LE=function(t,e,r){return t=+t,e>>>=0,r||P(this,t,e,4,2147483647,-2147483648),this[e]=255&t,this[e+1]=t>>>8,this[e+2]=t>>>16,this[e+3]=t>>>24,e+4},u.prototype.writeInt32BE=function(t,e,r){return t=+t,e>>>=0,r||P(this,t,e,4,2147483647,-2147483648),t<0&&(t=4294967295+t+1),this[e]=t>>>24,this[e+1]=t>>>16,this[e+2]=t>>>8,this[e+3]=255&t,e+4},u.prototype.writeFloatLE=function(t,e,r){return z(this,t,e,!0,r)},u.prototype.writeFloatBE=function(t,e,r){return z(this,t,e,!1,r)},u.prototype.writeDoubleLE=function(t,e,r){return V(this,t,e,!0,r)},u.prototype.writeDoubleBE=function(t,e,r){return V(this,t,e,!1,r)},u.prototype.copy=function(t,e,r,n){if(!u.isBuffer(t))throw new TypeError("argument should be a Buffer")
if(r||(r=0),n||0===n||(n=this.length),e>=t.length&&(e=t.length),e||(e=0),n>0&&n<r&&(n=r),n===r)return 0
if(0===t.length||0===this.length)return 0
if(e<0)throw new RangeError("targetStart out of bounds")
if(r<0||r>=this.length)throw new RangeError("Index out of range")
if(n<0)throw new RangeError("sourceEnd out of bounds")
n>this.length&&(n=this.length),t.length-e<n-r&&(n=t.length-e+r)
var i=n-r
if(this===t&&"function"==typeof Uint8Array.prototype.copyWithin)this.copyWithin(e,r,n)
else if(this===t&&r<e&&e<n)for(var o=i-1;o>=0;--o)t[o+e]=this[o+r]
else Uint8Array.prototype.set.call(t,this.subarray(r,n),e)
return i},u.prototype.fill=function(t,e,r,n){if("string"==typeof t){if("string"==typeof e?(n=e,e=0,r=this.length):"string"==typeof r&&(n=r,r=this.length),void 0!==n&&"string"!=typeof n)throw new TypeError("encoding must be a string")
if("string"==typeof n&&!u.isEncoding(n))throw new TypeError("Unknown encoding: "+n)
if(1===t.length){var i=t.charCodeAt(0);("utf8"===n&&i<128||"latin1"===n)&&(t=i)}}else"number"==typeof t&&(t&=255)
if(e<0||this.length<e||this.length<r)throw new RangeError("Out of range index")
if(r<=e)return this
var o
if(e>>>=0,r=void 0===r?this.length:r>>>0,t||(t=0),"number"==typeof t)for(o=e;o<r;++o)this[o]=t
else{var s=u.isBuffer(t)?t:u.from(t,n),a=s.length
if(0===a)throw new TypeError('The value "'+t+'" is invalid for argument "value"')
for(o=0;o<r-e;++o)this[o+e]=s[o%a]}return this}
var D=/[^+/0-9A-Za-z-_]/g
function K(t){if((t=(t=t.split("=")[0]).trim().replace(D,"")).length<2)return""
for(;t.length%4!=0;)t+="="
return t}function $(t){return t<16?"0"+t.toString(16):t.toString(16)}function Y(t,e){var r
e=e||1/0
for(var n=t.length,i=null,o=[],s=0;s<n;++s){if((r=t.charCodeAt(s))>55295&&r<57344){if(!i){if(r>56319){(e-=3)>-1&&o.push(239,191,189)
continue}if(s+1===n){(e-=3)>-1&&o.push(239,191,189)
continue}i=r
continue}if(r<56320){(e-=3)>-1&&o.push(239,191,189),i=r
continue}r=65536+(i-55296<<10|r-56320)}else i&&(e-=3)>-1&&o.push(239,191,189)
if(i=null,r<128){if((e-=1)<0)break
o.push(r)}else if(r<2048){if((e-=2)<0)break
o.push(r>>6|192,63&r|128)}else if(r<65536){if((e-=3)<0)break
o.push(r>>12|224,r>>6&63|128,63&r|128)}else{if(!(r<1114112))throw new Error("Invalid code point")
if((e-=4)<0)break
o.push(r>>18|240,r>>12&63|128,r>>6&63|128,63&r|128)}}return o}function q(t){for(var e=[],r=0;r<t.length;++r)e.push(255&t.charCodeAt(r))
return e}function X(t,e){for(var r,n,i,o=[],s=0;s<t.length&&!((e-=2)<0);++s)n=(r=t.charCodeAt(s))>>8,i=r%256,o.push(i),o.push(n)
return o}function J(t){return n.toByteArray(K(t))}function Z(t,e,r,n){for(var i=0;i<n&&!(i+r>=e.length||i>=t.length);++i)e[i+r]=t[i]
return i}function G(t,e){return t instanceof e||null!=t&&null!=t.constructor&&null!=t.constructor.name&&t.constructor.name===e.name}function W(t){return t!=t}},{"base64-js":3,ieee754:5}],5:[function(t,e,r){r.read=function(t,e,r,n,i){var o,s,a=8*i-n-1,u=(1<<a)-1,c=u>>1,h=-7,f=r?i-1:0,l=r?-1:1,d=t[e+f]
for(f+=l,o=d&(1<<-h)-1,d>>=-h,h+=a;h>0;o=256*o+t[e+f],f+=l,h-=8);for(s=o&(1<<-h)-1,o>>=-h,h+=n;h>0;s=256*s+t[e+f],f+=l,h-=8);if(0===o)o=1-c
else{if(o===u)return s?NaN:1/0*(d?-1:1)
s+=Math.pow(2,n),o-=c}return(d?-1:1)*s*Math.pow(2,o-n)},r.write=function(t,e,r,n,i,o){var s,a,u,c=8*o-i-1,h=(1<<c)-1,f=h>>1,l=23===i?Math.pow(2,-24)-Math.pow(2,-77):0,d=n?0:o-1,p=n?1:-1,y=e<0||0===e&&1/e<0?1:0
for(e=Math.abs(e),isNaN(e)||e===1/0?(a=isNaN(e)?1:0,s=h):(s=Math.floor(Math.log(e)/Math.LN2),e*(u=Math.pow(2,-s))<1&&(s--,u*=2),(e+=s+f>=1?l/u:l*Math.pow(2,1-f))*u>=2&&(s++,u/=2),s+f>=h?(a=0,s=h):s+f>=1?(a=(e*u-1)*Math.pow(2,i),s+=f):(a=e*Math.pow(2,f-1)*Math.pow(2,i),s=0));i>=8;t[r+d]=255&a,d+=p,a/=256,i-=8);for(s=s<<i|a,c+=i;c>0;t[r+d]=255&s,d+=p,s/=256,c-=8);t[r+d-p]|=128*y}},{}],6:[function(t,e,r){(function(t,r){var n=Math.pow(2,-24),i=Math.pow(2,32),o=Math.pow(2,53)
function s(t){var e,n=new ArrayBuffer(256),s=new DataView(n),a=0
function u(t){for(var r=n.byteLength,i=a+t;r<i;)r*=2
if(r!==n.byteLength){var o=s
n=new ArrayBuffer(r),s=new DataView(n)
for(var u=a+3>>2,c=0;c<u;++c)s.setUint32(4*c,o.getUint32(4*c))}return e=t,s}function c(){a+=e}function h(t){c(u(8).setFloat64(a,t))}function f(t){c(u(1).setUint8(a,t))}function l(t){for(var e=u(t.length),r=0;r<t.length;++r)e.setUint8(a+r,t[r])
c()}function d(t){c(u(2).setUint16(a,t))}function p(t){c(u(4).setUint32(a,t))}function y(t){var e=t%i,r=(t-e)/i,n=u(8)
n.setUint32(a,r),n.setUint32(a+4,e),c()}function v(t,e){e<24?f(t<<5|e):e<256?(f(t<<5|24),f(e)):e<65536?(f(t<<5|25),d(e)):e<4294967296?(f(t<<5|26),p(e)):(f(t<<5|27),y(e))}function g(t){var e
if(!1===t)return f(244)
if(!0===t)return f(245)
if(null===t)return f(246)
if(t===r)return f(247)
switch(typeof t){case"number":if(Math.floor(t)===t){if(0<=t&&t<=o)return v(0,t)
if(-o<=t&&t<0)return v(1,-(t+1))}return f(251),h(t)
case"string":var n=[]
for(e=0;e<t.length;++e){var i=t.charCodeAt(e)
i<128?n.push(i):i<2048?(n.push(192|i>>6),n.push(128|63&i)):i<55296?(n.push(224|i>>12),n.push(128|i>>6&63),n.push(128|63&i)):(i=(1023&i)<<10,i|=1023&t.charCodeAt(++e),i+=65536,n.push(240|i>>18),n.push(128|i>>12&63),n.push(128|i>>6&63),n.push(128|63&i))}return v(3,n.length),l(n)
default:var s
if(Array.isArray(t))for(v(4,s=t.length),e=0;e<s;++e)g(t[e])
else if(t instanceof Uint8Array)v(2,t.length),l(t)
else{var a=Object.keys(t)
for(v(5,s=a.length),e=0;e<s;++e){var u=a[e]
g(u),g(t[u])}}}}if(g(t),"slice"in n)return n.slice(0,a)
for(var m=new ArrayBuffer(a),b=new DataView(m),w=0;w<a;++w)b.setUint8(w,s.getUint8(w))
return m}function a(t,e,o){var s=new DataView(t),a=0
function u(t,e){return a+=e,t}function c(e){return u(new Uint8Array(t,a,e),e)}function h(){var t=new ArrayBuffer(4),e=new DataView(t),r=p(),i=32768&r,o=31744&r,s=1023&r
if(31744===o)o=261120
else if(0!==o)o+=114688
else if(0!==s)return s*n
return e.setUint32(0,i<<16|o<<13|s<<13),e.getFloat32(0)}function f(){return u(s.getFloat32(a),4)}function l(){return u(s.getFloat64(a),8)}function d(){return u(s.getUint8(a),1)}function p(){return u(s.getUint16(a),2)}function y(){return u(s.getUint32(a),4)}function v(){return y()*i+y()}function g(){return 255===s.getUint8(a)&&(a+=1,!0)}function m(t){if(t<24)return t
if(24===t)return d()
if(25===t)return p()
if(26===t)return y()
if(27===t)return v()
if(31===t)return-1
throw"Invalid length encoding"}function b(t){var e=d()
if(255===e)return-1
var r=m(31&e)
if(r<0||e>>5!==t)throw"Invalid indefinite length element"
return r}function w(t,e){for(var r=0;r<e;++r){var n=d()
128&n&&(n<224?(n=(31&n)<<6|63&d(),e-=1):n<240?(n=(15&n)<<12|(63&d())<<6|63&d(),e-=2):(n=(15&n)<<18|(63&d())<<12|(63&d())<<6|63&d(),e-=3)),n<65536?t.push(n):(n-=65536,t.push(55296|n>>10),t.push(56320|1023&n))}}function _(){var t,n,i=d(),s=i>>5,a=31&i
if(7===s)switch(a){case 25:return h()
case 26:return f()
case 27:return l()}if((n=m(a))<0&&(s<2||6<s))throw"Invalid length"
switch(s){case 0:return n
case 1:return-1-n
case 2:if(n<0){for(var u=[],p=0;(n=b(s))>=0;)p+=n,u.push(c(n))
var y=new Uint8Array(p),v=0
for(t=0;t<u.length;++t)y.set(u[t],v),v+=u[t].length
return y}return c(n)
case 3:var A=[]
if(n<0)for(;(n=b(s))>=0;)w(A,n)
else w(A,n)
return String.fromCharCode.apply(null,A)
case 4:var x
if(n<0)for(x=[];!g();)x.push(_())
else for(x=new Array(n),t=0;t<n;++t)x[t]=_()
return x
case 5:var E={}
for(t=0;t<n||n<0&&!g();++t)E[_()]=_()
return E
case 6:return e(_(),n)
case 7:switch(n){case 20:return!1
case 21:return!0
case 22:return null
case 23:return r
default:return o(n)}}}"function"!=typeof e&&(e=function(t){return t}),"function"!=typeof o&&(o=function(){return r})
var A=_()
if(a!==t.byteLength)throw"Remaining bytes"
return A}var u={encode:s,decode:a}
void 0!==e&&e.exports?e.exports=u:t.CBOR||(t.CBOR=u)})(this)},{}],7:[function(t,e,r){const n=t("../cjs/crc1").default
e.exports=n,e.exports.default=n},{"../cjs/crc1":32}],8:[function(t,e,r){const n=t("../cjs/crc16").default
e.exports=n,e.exports.default=n},{"../cjs/crc16":33}],9:[function(t,e,r){const n=t("../cjs/crc16ccitt").default
e.exports=n,e.exports.default=n},{"../cjs/crc16ccitt":34}],10:[function(t,e,r){const n=t("../cjs/crc16kermit").default
e.exports=n,e.exports.default=n},{"../cjs/crc16kermit":35}],11:[function(t,e,r){const n=t("../cjs/crc16modbus").default
e.exports=n,e.exports.default=n},{"../cjs/crc16modbus":36}],12:[function(t,e,r){const n=t("../cjs/crc16xmodem").default
e.exports=n,e.exports.default=n},{"../cjs/crc16xmodem":37}],13:[function(t,e,r){const n=t("../cjs/crc24").default
e.exports=n,e.exports.default=n},{"../cjs/crc24":38}],14:[function(t,e,r){const n=t("../cjs/crc32").default
e.exports=n,e.exports.default=n},{"../cjs/crc32":39}],15:[function(t,e,r){const n=t("../cjs/crc32mpeg2").default
e.exports=n,e.exports.default=n},{"../cjs/crc32mpeg2":40}],16:[function(t,e,r){const n=t("../cjs/crc8").default
e.exports=n,e.exports.default=n},{"../cjs/crc8":41}],17:[function(t,e,r){const n=t("../cjs/crc81wire").default
e.exports=n,e.exports.default=n},{"../cjs/crc81wire":42}],18:[function(t,e,r){const n=t("../cjs/crcjam").default
e.exports=n,e.exports.default=n},{"../cjs/crcjam":43}],19:[function(t,e,r){e.exports={crc1:t("./crc1"),crc8:t("./crc8"),crc81wire:t("./crc81wire"),crc16:t("./crc16"),crc16ccitt:t("./crc16ccitt"),crc16modbus:t("./crc16modbus"),crc16xmodem:t("./crc16xmodem"),crc16kermit:t("./crc16kermit"),crc24:t("./crc24"),crc32:t("./crc32"),crc32mpeg:t("./crc32mpeg2"),crcjam:t("./crcjam")},e.exports.default=e.exports},{"./crc1":7,"./crc16":8,"./crc16ccitt":9,"./crc16kermit":10,"./crc16modbus":11,"./crc16xmodem":12,"./crc24":13,"./crc32":14,"./crc32mpeg2":15,"./crc8":16,"./crc81wire":17,"./crcjam":18}],20:[function(t,e,r){Object.defineProperty(r,"__esModule",{value:!0})
const n=(t,e=0)=>{let r=~~e,n=0
for(let i=0;i<t.length;i++)n+=t[i]
return r+=n%256,r%256}
r.default=n},{}],21:[function(t,e,r){Object.defineProperty(r,"__esModule",{value:!0})
let n=[0,49345,49537,320,49921,960,640,49729,50689,1728,1920,51009,1280,50625,50305,1088,52225,3264,3456,52545,3840,53185,52865,3648,2560,51905,52097,2880,51457,2496,2176,51265,55297,6336,6528,55617,6912,56257,55937,6720,7680,57025,57217,8e3,56577,7616,7296,56385,5120,54465,54657,5440,55041,6080,5760,54849,53761,4800,4992,54081,4352,53697,53377,4160,61441,12480,12672,61761,13056,62401,62081,12864,13824,63169,63361,14144,62721,13760,13440,62529,15360,64705,64897,15680,65281,16320,16e3,65089,64001,15040,15232,64321,14592,63937,63617,14400,10240,59585,59777,10560,60161,11200,10880,59969,60929,11968,12160,61249,11520,60865,60545,11328,58369,9408,9600,58689,9984,59329,59009,9792,8704,58049,58241,9024,57601,8640,8320,57409,40961,24768,24960,41281,25344,41921,41601,25152,26112,42689,42881,26432,42241,26048,25728,42049,27648,44225,44417,27968,44801,28608,28288,44609,43521,27328,27520,43841,26880,43457,43137,26688,30720,47297,47489,31040,47873,31680,31360,47681,48641,32448,32640,48961,32e3,48577,48257,31808,46081,29888,30080,46401,30464,47041,46721,30272,29184,45761,45953,29504,45313,29120,28800,45121,20480,37057,37249,20800,37633,21440,21120,37441,38401,22208,22400,38721,21760,38337,38017,21568,39937,23744,23936,40257,24320,40897,40577,24128,23040,39617,39809,23360,39169,22976,22656,38977,34817,18624,18816,35137,19200,35777,35457,19008,19968,36545,36737,20288,36097,19904,19584,35905,17408,33985,34177,17728,34561,18368,18048,34369,33281,17088,17280,33601,16640,33217,32897,16448]
"undefined"!=typeof Int32Array&&(n=new Int32Array(n))
const i=(t,e=0)=>{let r=~~e
for(let i=0;i<t.length;i++)r=65535&(n[255&(r^t[i])]^r>>8)
return r}
r.default=i},{}],22:[function(t,e,r){Object.defineProperty(r,"__esModule",{value:!0})
let n=[0,4129,8258,12387,16516,20645,24774,28903,33032,37161,41290,45419,49548,53677,57806,61935,4657,528,12915,8786,21173,17044,29431,25302,37689,33560,45947,41818,54205,50076,62463,58334,9314,13379,1056,5121,25830,29895,17572,21637,42346,46411,34088,38153,58862,62927,50604,54669,13907,9842,5649,1584,30423,26358,22165,18100,46939,42874,38681,34616,63455,59390,55197,51132,18628,22757,26758,30887,2112,6241,10242,14371,51660,55789,59790,63919,35144,39273,43274,47403,23285,19156,31415,27286,6769,2640,14899,10770,56317,52188,64447,60318,39801,35672,47931,43802,27814,31879,19684,23749,11298,15363,3168,7233,60846,64911,52716,56781,44330,48395,36200,40265,32407,28342,24277,20212,15891,11826,7761,3696,65439,61374,57309,53244,48923,44858,40793,36728,37256,33193,45514,41451,53516,49453,61774,57711,4224,161,12482,8419,20484,16421,28742,24679,33721,37784,41979,46042,49981,54044,58239,62302,689,4752,8947,13010,16949,21012,25207,29270,46570,42443,38312,34185,62830,58703,54572,50445,13538,9411,5280,1153,29798,25671,21540,17413,42971,47098,34713,38840,59231,63358,50973,55100,9939,14066,1681,5808,26199,30326,17941,22068,55628,51565,63758,59695,39368,35305,47498,43435,22596,18533,30726,26663,6336,2273,14466,10403,52093,56156,60223,64286,35833,39896,43963,48026,19061,23124,27191,31254,2801,6864,10931,14994,64814,60687,56684,52557,48554,44427,40424,36297,31782,27655,23652,19525,15522,11395,7392,3265,61215,65342,53085,57212,44955,49082,36825,40952,28183,32310,20053,24180,11923,16050,3793,7920]
"undefined"!=typeof Int32Array&&(n=new Int32Array(n))
const i=(t,e)=>{let r=void 0!==e?~~e:65535
for(let i=0;i<t.length;i++)r=65535&(n[255&(r>>8^t[i])]^r<<8)
return r}
r.default=i},{}],23:[function(t,e,r){Object.defineProperty(r,"__esModule",{value:!0})
let n=[0,4489,8978,12955,17956,22445,25910,29887,35912,40385,44890,48851,51820,56293,59774,63735,4225,264,13203,8730,22181,18220,30135,25662,40137,36160,49115,44626,56045,52068,63999,59510,8450,12427,528,5017,26406,30383,17460,21949,44362,48323,36440,40913,60270,64231,51324,55797,12675,8202,4753,792,30631,26158,21685,17724,48587,44098,40665,36688,64495,60006,55549,51572,16900,21389,24854,28831,1056,5545,10034,14011,52812,57285,60766,64727,34920,39393,43898,47859,21125,17164,29079,24606,5281,1320,14259,9786,57037,53060,64991,60502,39145,35168,48123,43634,25350,29327,16404,20893,9506,13483,1584,6073,61262,65223,52316,56789,43370,47331,35448,39921,29575,25102,20629,16668,13731,9258,5809,1848,65487,60998,56541,52564,47595,43106,39673,35696,33800,38273,42778,46739,49708,54181,57662,61623,2112,6601,11090,15067,20068,24557,28022,31999,38025,34048,47003,42514,53933,49956,61887,57398,6337,2376,15315,10842,24293,20332,32247,27774,42250,46211,34328,38801,58158,62119,49212,53685,10562,14539,2640,7129,28518,32495,19572,24061,46475,41986,38553,34576,62383,57894,53437,49460,14787,10314,6865,2904,32743,28270,23797,19836,50700,55173,58654,62615,32808,37281,41786,45747,19012,23501,26966,30943,3168,7657,12146,16123,54925,50948,62879,58390,37033,33056,46011,41522,23237,19276,31191,26718,7393,3432,16371,11898,59150,63111,50204,54677,41258,45219,33336,37809,27462,31439,18516,23005,11618,15595,3696,8185,63375,58886,54429,50452,45483,40994,37561,33584,31687,27214,22741,18780,15843,11370,7921,3960]
"undefined"!=typeof Int32Array&&(n=new Int32Array(n))
const i=(t,e)=>{let r=void 0!==e?~~e:0
for(let i=0;i<t.length;i++)r=65535&(n[255&(r^t[i])]^r>>8)
return r}
r.default=i},{}],24:[function(t,e,r){Object.defineProperty(r,"__esModule",{value:!0})
let n=[0,49345,49537,320,49921,960,640,49729,50689,1728,1920,51009,1280,50625,50305,1088,52225,3264,3456,52545,3840,53185,52865,3648,2560,51905,52097,2880,51457,2496,2176,51265,55297,6336,6528,55617,6912,56257,55937,6720,7680,57025,57217,8e3,56577,7616,7296,56385,5120,54465,54657,5440,55041,6080,5760,54849,53761,4800,4992,54081,4352,53697,53377,4160,61441,12480,12672,61761,13056,62401,62081,12864,13824,63169,63361,14144,62721,13760,13440,62529,15360,64705,64897,15680,65281,16320,16e3,65089,64001,15040,15232,64321,14592,63937,63617,14400,10240,59585,59777,10560,60161,11200,10880,59969,60929,11968,12160,61249,11520,60865,60545,11328,58369,9408,9600,58689,9984,59329,59009,9792,8704,58049,58241,9024,57601,8640,8320,57409,40961,24768,24960,41281,25344,41921,41601,25152,26112,42689,42881,26432,42241,26048,25728,42049,27648,44225,44417,27968,44801,28608,28288,44609,43521,27328,27520,43841,26880,43457,43137,26688,30720,47297,47489,31040,47873,31680,31360,47681,48641,32448,32640,48961,32e3,48577,48257,31808,46081,29888,30080,46401,30464,47041,46721,30272,29184,45761,45953,29504,45313,29120,28800,45121,20480,37057,37249,20800,37633,21440,21120,37441,38401,22208,22400,38721,21760,38337,38017,21568,39937,23744,23936,40257,24320,40897,40577,24128,23040,39617,39809,23360,39169,22976,22656,38977,34817,18624,18816,35137,19200,35777,35457,19008,19968,36545,36737,20288,36097,19904,19584,35905,17408,33985,34177,17728,34561,18368,18048,34369,33281,17088,17280,33601,16640,33217,32897,16448]
"undefined"!=typeof Int32Array&&(n=new Int32Array(n))
const i=(t,e)=>{let r=void 0!==e?~~e:65535
for(let i=0;i<t.length;i++)r=65535&(n[255&(r^t[i])]^r>>8)
return r}
r.default=i},{}],25:[function(t,e,r){Object.defineProperty(r,"__esModule",{value:!0})
const n=(t,e)=>{let r=void 0!==e?~~e:0
for(let n=0;n<t.length;n++){let e=r>>>8&255
e^=255&t[n],e^=e>>>4,r=r<<8&65535,r^=e,e=e<<5&65535,r^=e,e=e<<7&65535,r^=e}return r}
r.default=n},{}],26:[function(t,e,r){Object.defineProperty(r,"__esModule",{value:!0})
let n=[0,8801531,9098509,825846,9692897,1419802,1651692,10452759,10584377,2608578,2839604,11344079,3303384,11807523,12104405,4128302,12930697,4391538,5217156,13227903,5679208,13690003,14450021,5910942,6606768,14844747,15604413,6837830,16197969,7431594,8256604,16494759,840169,9084178,8783076,18463,10434312,1670131,1434117,9678590,11358416,2825259,2590173,10602790,4109873,12122826,11821884,3289031,13213536,5231515,4409965,12912278,5929345,14431610,13675660,5693559,6823513,15618722,14863188,6588335,16513208,8238147,7417269,16212302,1680338,10481449,9664223,1391140,9061683,788936,36926,8838341,12067563,4091408,3340262,11844381,2868234,11372785,10555655,2579964,14478683,5939616,5650518,13661357,5180346,13190977,12967607,4428364,8219746,16457881,16234863,7468436,15633027,6866552,6578062,14816117,1405499,9649856,10463030,1698765,8819930,55329,803287,9047340,11858690,3325945,4072975,12086004,2561507,10574104,11387118,2853909,13647026,5664841,5958079,14460228,4446803,12949160,13176670,5194661,7454091,16249200,16476294,8201341,14834538,6559633,6852199,15647388,3360676,11864927,12161705,4185682,10527045,2551230,2782280,11286707,9619101,1346150,1577872,10379115,73852,8875143,9172337,899466,16124205,7357910,8182816,16421083,6680524,14918455,15678145,6911546,5736468,13747439,14507289,5968354,12873461,4334094,5159928,13170435,4167245,12180150,11879232,3346363,11301036,2767959,2532769,10545498,10360692,1596303,1360505,9604738,913813,9157998,8856728,92259,16439492,8164415,7343561,16138546,6897189,15692510,14936872,6662099,5986813,14488838,13733104,5750795,13156124,5174247,4352529,12855018,2810998,11315341,10498427,2522496,12124823,4148844,3397530,11901793,9135439,862644,110658,8912057,1606574,10407765,9590435,1317464,15706879,6940164,6651890,14889737,8145950,16384229,16161043,7394792,5123014,13133629,12910283,4370992,14535975,5997020,5707818,13718737,2504095,10516836,11329682,2796649,11916158,3383173,4130419,12143240,8893606,129117,876971,9121104,1331783,9576124,10389322,1625009,14908182,6633453,6925851,15721184,7380471,16175372,16402682,8127489,4389423,12891860,13119266,5137369,13704398,5722165,6015427,14517560]
"undefined"!=typeof Int32Array&&(n=new Int32Array(n))
const i=(t,e)=>{let r=void 0!==e?~~e:11994318
for(let i=0;i<t.length;i++)r=16777215&(n[255&(r>>16^t[i])]^r<<8)
return r}
r.default=i},{}],27:[function(t,e,r){Object.defineProperty(r,"__esModule",{value:!0})
let n=[0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117]
"undefined"!=typeof Int32Array&&(n=new Int32Array(n))
const i=(t,e)=>{let r=0===e?0:-1^~~e
for(let i=0;i<t.length;i++)r=n[255&(r^t[i])]^r>>>8
return-1^r}
r.default=i},{}],28:[function(t,e,r){Object.defineProperty(r,"__esModule",{value:!0})
let n=[0,79764919,159529838,222504665,319059676,398814059,445009330,507990021,638119352,583659535,797628118,726387553,890018660,835552979,1015980042,944750013,1276238704,1221641927,1167319070,1095957929,1595256236,1540665371,1452775106,1381403509,1780037320,1859660671,1671105958,1733955601,2031960084,2111593891,1889500026,1952343757,2552477408,2632100695,2443283854,2506133561,2334638140,2414271883,2191915858,2254759653,3190512472,3135915759,3081330742,3009969537,2905550212,2850959411,2762807018,2691435357,3560074640,3505614887,3719321342,3648080713,3342211916,3287746299,3467911202,3396681109,4063920168,4143685023,4223187782,4286162673,3779000052,3858754371,3904687514,3967668269,881225847,809987520,1023691545,969234094,662832811,591600412,771767749,717299826,311336399,374308984,453813921,533576470,25881363,88864420,134795389,214552010,2023205639,2086057648,1897238633,1976864222,1804852699,1867694188,1645340341,1724971778,1587496639,1516133128,1461550545,1406951526,1302016099,1230646740,1142491917,1087903418,2896545431,2825181984,2770861561,2716262478,3215044683,3143675388,3055782693,3001194130,2326604591,2389456536,2200899649,2280525302,2578013683,2640855108,2418763421,2498394922,3769900519,3832873040,3912640137,3992402750,4088425275,4151408268,4197601365,4277358050,3334271071,3263032808,3476998961,3422541446,3585640067,3514407732,3694837229,3640369242,1762451694,1842216281,1619975040,1682949687,2047383090,2127137669,1938468188,2001449195,1325665622,1271206113,1183200824,1111960463,1543535498,1489069629,1434599652,1363369299,622672798,568075817,748617968,677256519,907627842,853037301,1067152940,995781531,51762726,131386257,177728840,240578815,269590778,349224269,429104020,491947555,4046411278,4126034873,4172115296,4234965207,3794477266,3874110821,3953728444,4016571915,3609705398,3555108353,3735388376,3664026991,3290680682,3236090077,3449943556,3378572211,3174993278,3120533705,3032266256,2961025959,2923101090,2868635157,2813903052,2742672763,2604032198,2683796849,2461293480,2524268063,2284983834,2364738477,2175806836,2238787779,1569362073,1498123566,1409854455,1355396672,1317987909,1246755826,1192025387,1137557660,2072149281,2135122070,1912620623,1992383480,1753615357,1816598090,1627664531,1707420964,295390185,358241886,404320391,483945776,43990325,106832002,186451547,266083308,932423249,861060070,1041341759,986742920,613929101,542559546,756411363,701822548,3316196985,3244833742,3425377559,3370778784,3601682597,3530312978,3744426955,3689838204,3819031489,3881883254,3928223919,4007849240,4037393693,4100235434,4180117107,4259748804,2310601993,2373574846,2151335527,2231098320,2596047829,2659030626,2470359227,2550115596,2947551409,2876312838,2788305887,2733848168,3165939309,3094707162,3040238851,2985771188]
"undefined"!=typeof Int32Array&&(n=new Int32Array(n))
const i=(t,e)=>{let r=void 0!==e?~~e:4294967295
for(let i=0;i<t.length;i++)r=n[255&(r>>24^t[i])]^r<<8
return r}
r.default=i},{}],29:[function(t,e,r){Object.defineProperty(r,"__esModule",{value:!0})
let n=[0,7,14,9,28,27,18,21,56,63,54,49,36,35,42,45,112,119,126,121,108,107,98,101,72,79,70,65,84,83,90,93,224,231,238,233,252,251,242,245,216,223,214,209,196,195,202,205,144,151,158,153,140,139,130,133,168,175,166,161,180,179,186,189,199,192,201,206,219,220,213,210,255,248,241,246,227,228,237,234,183,176,185,190,171,172,165,162,143,136,129,134,147,148,157,154,39,32,41,46,59,60,53,50,31,24,17,22,3,4,13,10,87,80,89,94,75,76,69,66,111,104,97,102,115,116,125,122,137,142,135,128,149,146,155,156,177,182,191,184,173,170,163,164,249,254,247,240,229,226,235,236,193,198,207,200,221,218,211,212,105,110,103,96,117,114,123,124,81,86,95,88,77,74,67,68,25,30,23,16,5,2,11,12,33,38,47,40,61,58,51,52,78,73,64,71,82,85,92,91,118,113,120,127,106,109,100,99,62,57,48,55,34,37,44,43,6,1,8,15,26,29,20,19,174,169,160,167,178,181,188,187,150,145,152,159,138,141,132,131,222,217,208,215,194,197,204,203,230,225,232,239,250,253,244,243]
"undefined"!=typeof Int32Array&&(n=new Int32Array(n))
const i=(t,e=0)=>{let r=~~e
for(let i=0;i<t.length;i++)r=255&n[255&(r^t[i])]
return r}
r.default=i},{}],30:[function(t,e,r){Object.defineProperty(r,"__esModule",{value:!0})
let n=[0,94,188,226,97,63,221,131,194,156,126,32,163,253,31,65,157,195,33,127,252,162,64,30,95,1,227,189,62,96,130,220,35,125,159,193,66,28,254,160,225,191,93,3,128,222,60,98,190,224,2,92,223,129,99,61,124,34,192,158,29,67,161,255,70,24,250,164,39,121,155,197,132,218,56,102,229,187,89,7,219,133,103,57,186,228,6,88,25,71,165,251,120,38,196,154,101,59,217,135,4,90,184,230,167,249,27,69,198,152,122,36,248,166,68,26,153,199,37,123,58,100,134,216,91,5,231,185,140,210,48,110,237,179,81,15,78,16,242,172,47,113,147,205,17,79,173,243,112,46,204,146,211,141,111,49,178,236,14,80,175,241,19,77,206,144,114,44,109,51,209,143,12,82,176,238,50,108,142,208,83,13,239,177,240,174,76,18,145,207,45,115,202,148,118,40,171,245,23,73,8,86,180,234,105,55,213,139,87,9,235,181,54,104,138,212,149,203,41,119,244,170,72,22,233,183,85,11,136,214,52,106,43,117,151,201,74,20,246,168,116,42,200,150,21,75,169,247,182,232,10,84,215,137,107,53]
"undefined"!=typeof Int32Array&&(n=new Int32Array(n))
const i=(t,e=0)=>{let r=~~e
for(let i=0;i<t.length;i++)r=255&n[255&(r^t[i])]
return r}
r.default=i},{}],31:[function(t,e,r){Object.defineProperty(r,"__esModule",{value:!0})
let n=[0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117]
"undefined"!=typeof Int32Array&&(n=new Int32Array(n))
const i=(t,e=-1)=>{let r=0===e?0:~~e
for(let i=0;i<t.length;i++)r=n[255&(r^t[i])]^r>>>8
return r}
r.default=i},{}],32:[function(t,e,r){var n=this&&this.__importDefault||function(t){return t&&t.__esModule?t:{default:t}}
Object.defineProperty(r,"__esModule",{value:!0})
const i=n(t("./calculators/crc1.js")),o=n(t("./define_crc.js"))
r.default=(0,o.default)("crc1",i.default)},{"./calculators/crc1.js":20,"./define_crc.js":45}],33:[function(t,e,r){var n=this&&this.__importDefault||function(t){return t&&t.__esModule?t:{default:t}}
Object.defineProperty(r,"__esModule",{value:!0})
const i=n(t("./calculators/crc16.js")),o=n(t("./define_crc.js"))
r.default=(0,o.default)("crc-16",i.default)},{"./calculators/crc16.js":21,"./define_crc.js":45}],34:[function(t,e,r){var n=this&&this.__importDefault||function(t){return t&&t.__esModule?t:{default:t}}
Object.defineProperty(r,"__esModule",{value:!0})
const i=n(t("./calculators/crc16ccitt.js")),o=n(t("./define_crc.js"))
r.default=(0,o.default)("ccitt",i.default)},{"./calculators/crc16ccitt.js":22,"./define_crc.js":45}],35:[function(t,e,r){var n=this&&this.__importDefault||function(t){return t&&t.__esModule?t:{default:t}}
Object.defineProperty(r,"__esModule",{value:!0})
const i=n(t("./calculators/crc16kermit.js")),o=n(t("./define_crc.js"))
r.default=(0,o.default)("kermit",i.default)},{"./calculators/crc16kermit.js":23,"./define_crc.js":45}],36:[function(t,e,r){var n=this&&this.__importDefault||function(t){return t&&t.__esModule?t:{default:t}}
Object.defineProperty(r,"__esModule",{value:!0})
const i=n(t("./calculators/crc16modbus.js")),o=n(t("./define_crc.js"))
r.default=(0,o.default)("crc-16-modbus",i.default)},{"./calculators/crc16modbus.js":24,"./define_crc.js":45}],37:[function(t,e,r){var n=this&&this.__importDefault||function(t){return t&&t.__esModule?t:{default:t}}
Object.defineProperty(r,"__esModule",{value:!0})
const i=n(t("./calculators/crc16xmodem.js")),o=n(t("./define_crc.js"))
r.default=(0,o.default)("xmodem",i.default)},{"./calculators/crc16xmodem.js":25,"./define_crc.js":45}],38:[function(t,e,r){var n=this&&this.__importDefault||function(t){return t&&t.__esModule?t:{default:t}}
Object.defineProperty(r,"__esModule",{value:!0})
const i=n(t("./calculators/crc24.js")),o=n(t("./define_crc.js"))
r.default=(0,o.default)("crc-24",i.default)},{"./calculators/crc24.js":26,"./define_crc.js":45}],39:[function(t,e,r){var n=this&&this.__importDefault||function(t){return t&&t.__esModule?t:{default:t}}
Object.defineProperty(r,"__esModule",{value:!0})
const i=n(t("./calculators/crc32.js")),o=n(t("./define_crc.js"))
r.default=(0,o.default)("crc-32",i.default)},{"./calculators/crc32.js":27,"./define_crc.js":45}],40:[function(t,e,r){var n=this&&this.__importDefault||function(t){return t&&t.__esModule?t:{default:t}}
Object.defineProperty(r,"__esModule",{value:!0})
const i=n(t("./calculators/crc32mpeg2.js")),o=n(t("./define_crc.js"))
r.default=(0,o.default)("crc-32-mpeg",i.default)},{"./calculators/crc32mpeg2.js":28,"./define_crc.js":45}],41:[function(t,e,r){var n=this&&this.__importDefault||function(t){return t&&t.__esModule?t:{default:t}}
Object.defineProperty(r,"__esModule",{value:!0})
const i=n(t("./calculators/crc8.js")),o=n(t("./define_crc.js"))
r.default=(0,o.default)("crc-8",i.default)},{"./calculators/crc8.js":29,"./define_crc.js":45}],42:[function(t,e,r){var n=this&&this.__importDefault||function(t){return t&&t.__esModule?t:{default:t}}
Object.defineProperty(r,"__esModule",{value:!0})
const i=n(t("./calculators/crc81wire.js")),o=n(t("./define_crc.js"))
r.default=(0,o.default)("dallas-1-wire",i.default)},{"./calculators/crc81wire.js":30,"./define_crc.js":45}],43:[function(t,e,r){var n=this&&this.__importDefault||function(t){return t&&t.__esModule?t:{default:t}}
Object.defineProperty(r,"__esModule",{value:!0})
const i=n(t("./calculators/crcjam.js")),o=n(t("./define_crc.js"))
r.default=(0,o.default)("jam",i.default)},{"./calculators/crcjam.js":31,"./define_crc.js":45}],44:[function(t,e,r){Object.defineProperty(r,"__esModule",{value:!0})
const n=t("buffer"),i=(t,e)=>n.Buffer.from(t,e)
r.default=i},{buffer:4}],45:[function(t,e,r){var n=this&&this.__importDefault||function(t){return t&&t.__esModule?t:{default:t}}
Object.defineProperty(r,"__esModule",{value:!0})
const i=n(t("./create_buffer.js"))
function o(t,e){const r=(t,r)=>e((0,i.default)(t),r)>>>0
return r.signed=(t,r)=>e((0,i.default)(t),r),r.unsigned=r,r.model=t,r}r.default=o},{"./create_buffer.js":44}],46:[function(t,r,n){(function(t,e){(function(){
/*
	 * [js-sha512]{@link https://github.com/emn178/js-sha512}
	 *
	 * @version 0.9.0
	 * @author Chen, Yi-Cyuan [emn178@gmail.com]
	 * @copyright Chen, Yi-Cyuan 2014-2024
	 * @license MIT
	 */
(function(){var n="input is invalid type",i="finalize already called",o="object"==typeof window,s=o?window:{}
s.JS_SHA512_NO_WINDOW&&(o=!1)
var a=!o&&"object"==typeof self
!s.JS_SHA512_NO_NODE_JS&&"object"==typeof t&&t.versions&&t.versions.node?s=e:a&&(s=self)
var u=!s.JS_SHA512_NO_COMMON_JS&&"object"==typeof r&&r.exports,c=!s.JS_SHA512_NO_ARRAY_BUFFER&&"undefined"!=typeof ArrayBuffer,h="0123456789abcdef".split(""),f=[-2147483648,8388608,32768,128],l=[24,16,8,0],d=[1116352408,3609767458,1899447441,602891725,3049323471,3964484399,3921009573,2173295548,961987163,4081628472,1508970993,3053834265,2453635748,2937671579,2870763221,3664609560,3624381080,2734883394,310598401,1164996542,607225278,1323610764,1426881987,3590304994,1925078388,4068182383,2162078206,991336113,2614888103,633803317,3248222580,3479774868,3835390401,2666613458,4022224774,944711139,264347078,2341262773,604807628,2007800933,770255983,1495990901,1249150122,1856431235,1555081692,3175218132,1996064986,2198950837,2554220882,3999719339,2821834349,766784016,2952996808,2566594879,3210313671,3203337956,3336571891,1034457026,3584528711,2466948901,113926993,3758326383,338241895,168717936,666307205,1188179964,773529912,1546045734,1294757372,1522805485,1396182291,2643833823,1695183700,2343527390,1986661051,1014477480,2177026350,1206759142,2456956037,344077627,2730485921,1290863460,2820302411,3158454273,3259730800,3505952657,3345764771,106217008,3516065817,3606008344,3600352804,1432725776,4094571909,1467031594,275423344,851169720,430227734,3100823752,506948616,1363258195,659060556,3750685593,883997877,3785050280,958139571,3318307427,1322822218,3812723403,1537002063,2003034995,1747873779,3602036899,1955562222,1575990012,2024104815,1125592928,2227730452,2716904306,2361852424,442776044,2428436474,593698344,2756734187,3733110249,3204031479,2999351573,3329325298,3815920427,3391569614,3928383900,3515267271,566280711,3940187606,3454069534,4118630271,4000239992,116418474,1914138554,174292421,2731055270,289380356,3203993006,460393269,320620315,685471733,587496836,852142971,1086792851,1017036298,365543100,1126000580,2618297676,1288033470,3409855158,1501505948,4234509866,1607167915,987167468,1816402316,1246189591],p=["hex","array","digest","arrayBuffer"],y=[],v=Array.isArray
!s.JS_SHA512_NO_NODE_JS&&v||(v=function(t){return"[object Array]"===Object.prototype.toString.call(t)})
var g=ArrayBuffer.isView
!c||!s.JS_SHA512_NO_ARRAY_BUFFER_IS_VIEW&&g||(g=function(t){return"object"==typeof t&&t.buffer&&t.buffer.constructor===ArrayBuffer})
var m=function(t){var e=typeof t
if("string"===e)return[t,!0]
if("object"!==e||null===t)throw new Error(n)
if(c&&t.constructor===ArrayBuffer)return[new Uint8Array(t),!1]
if(!v(t)&&!g(t))throw new Error(n)
return[t,!1]},b=function(t,e){return function(r){return new x(e,!0).update(r)[t]()}},w=function(t){var e=b("hex",t)
e.create=function(){return new x(t)},e.update=function(t){return e.create().update(t)}
for(var r=0;r<p.length;++r){var n=p[r]
e[n]=b(n,t)}return e},_=function(t,e){return function(r,n){return new E(r,e,!0).update(n)[t]()}},A=function(t){var e=_("hex",t)
e.create=function(e){return new E(e,t)},e.update=function(t,r){return e.create(t).update(r)}
for(var r=0;r<p.length;++r){var n=p[r]
e[n]=_(n,t)}return e}
function x(t,e){e?(y[0]=y[1]=y[2]=y[3]=y[4]=y[5]=y[6]=y[7]=y[8]=y[9]=y[10]=y[11]=y[12]=y[13]=y[14]=y[15]=y[16]=y[17]=y[18]=y[19]=y[20]=y[21]=y[22]=y[23]=y[24]=y[25]=y[26]=y[27]=y[28]=y[29]=y[30]=y[31]=y[32]=0,this.blocks=y):this.blocks=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],384==t?(this.h0h=3418070365,this.h0l=3238371032,this.h1h=1654270250,this.h1l=914150663,this.h2h=2438529370,this.h2l=812702999,this.h3h=355462360,this.h3l=4144912697,this.h4h=1731405415,this.h4l=4290775857,this.h5h=2394180231,this.h5l=1750603025,this.h6h=3675008525,this.h6l=1694076839,this.h7h=1203062813,this.h7l=3204075428):256==t?(this.h0h=573645204,this.h0l=4230739756,this.h1h=2673172387,this.h1l=3360449730,this.h2h=596883563,this.h2l=1867755857,this.h3h=2520282905,this.h3l=1497426621,this.h4h=2519219938,this.h4l=2827943907,this.h5h=3193839141,this.h5l=1401305490,this.h6h=721525244,this.h6l=746961066,this.h7h=246885852,this.h7l=2177182882):224==t?(this.h0h=2352822216,this.h0l=424955298,this.h1h=1944164710,this.h1l=2312950998,this.h2h=502970286,this.h2l=855612546,this.h3h=1738396948,this.h3l=1479516111,this.h4h=258812777,this.h4l=2077511080,this.h5h=2011393907,this.h5l=79989058,this.h6h=1067287976,this.h6l=1780299464,this.h7h=286451373,this.h7l=2446758561):(this.h0h=1779033703,this.h0l=4089235720,this.h1h=3144134277,this.h1l=2227873595,this.h2h=1013904242,this.h2l=4271175723,this.h3h=2773480762,this.h3l=1595750129,this.h4h=1359893119,this.h4l=2917565137,this.h5h=2600822924,this.h5l=725511199,this.h6h=528734635,this.h6l=4215389547,this.h7h=1541459225,this.h7l=327033209),this.bits=t,this.block=this.start=this.bytes=this.hBytes=0,this.finalized=this.hashed=!1}function E(t,e,r){var n=m(t)
if(t=n[0],n[1]){for(var i,o=[],s=t.length,a=0,u=0;u<s;++u)(i=t.charCodeAt(u))<128?o[a++]=i:i<2048?(o[a++]=192|i>>>6,o[a++]=128|63&i):i<55296||i>=57344?(o[a++]=224|i>>>12,o[a++]=128|i>>>6&63,o[a++]=128|63&i):(i=65536+((1023&i)<<10|1023&t.charCodeAt(++u)),o[a++]=240|i>>>18,o[a++]=128|i>>>12&63,o[a++]=128|i>>>6&63,o[a++]=128|63&i)
t=o}t.length>128&&(t=new x(e,!0).update(t).array())
var c=[],h=[]
for(u=0;u<128;++u){var f=t[u]||0
c[u]=92^f,h[u]=54^f}x.call(this,e,r),this.update(h),this.oKeyPad=c,this.inner=!0,this.sharedMemory=r}x.prototype.update=function(t){if(this.finalized)throw new Error(i)
var e=m(t)
t=e[0]
for(var r,n,o=e[1],s=0,a=t.length,u=this.blocks;s<a;){if(this.hashed&&(this.hashed=!1,u[0]=this.block,this.block=u[1]=u[2]=u[3]=u[4]=u[5]=u[6]=u[7]=u[8]=u[9]=u[10]=u[11]=u[12]=u[13]=u[14]=u[15]=u[16]=u[17]=u[18]=u[19]=u[20]=u[21]=u[22]=u[23]=u[24]=u[25]=u[26]=u[27]=u[28]=u[29]=u[30]=u[31]=u[32]=0),o)for(n=this.start;s<a&&n<128;++s)(r=t.charCodeAt(s))<128?u[n>>>2]|=r<<l[3&n++]:r<2048?(u[n>>>2]|=(192|r>>>6)<<l[3&n++],u[n>>>2]|=(128|63&r)<<l[3&n++]):r<55296||r>=57344?(u[n>>>2]|=(224|r>>>12)<<l[3&n++],u[n>>>2]|=(128|r>>>6&63)<<l[3&n++],u[n>>>2]|=(128|63&r)<<l[3&n++]):(r=65536+((1023&r)<<10|1023&t.charCodeAt(++s)),u[n>>>2]|=(240|r>>>18)<<l[3&n++],u[n>>>2]|=(128|r>>>12&63)<<l[3&n++],u[n>>>2]|=(128|r>>>6&63)<<l[3&n++],u[n>>>2]|=(128|63&r)<<l[3&n++])
else for(n=this.start;s<a&&n<128;++s)u[n>>>2]|=t[s]<<l[3&n++]
this.lastByteIndex=n,this.bytes+=n-this.start,n>=128?(this.block=u[32],this.start=n-128,this.hash(),this.hashed=!0):this.start=n}return this.bytes>4294967295&&(this.hBytes+=this.bytes/4294967296<<0,this.bytes=this.bytes%4294967296),this},x.prototype.finalize=function(){if(!this.finalized){this.finalized=!0
var t=this.blocks,e=this.lastByteIndex
t[32]=this.block,t[e>>>2]|=f[3&e],this.block=t[32],e>=112&&(this.hashed||this.hash(),t[0]=this.block,t[1]=t[2]=t[3]=t[4]=t[5]=t[6]=t[7]=t[8]=t[9]=t[10]=t[11]=t[12]=t[13]=t[14]=t[15]=t[16]=t[17]=t[18]=t[19]=t[20]=t[21]=t[22]=t[23]=t[24]=t[25]=t[26]=t[27]=t[28]=t[29]=t[30]=t[31]=t[32]=0),t[30]=this.hBytes<<3|this.bytes>>>29,t[31]=this.bytes<<3,this.hash()}},x.prototype.hash=function(){var t,e,r,n,i,o,s,a,u,c,h,f,l,p,y,v,g,m,b,w,_,A,x,E,k,S=this.h0h,C=this.h0l,I=this.h1h,M=this.h1l,j=this.h2h,B=this.h2l,T=this.h3h,U=this.h3l,L=this.h4h,O=this.h4l,R=this.h5h,N=this.h5l,H=this.h6h,P=this.h6l,F=this.h7h,z=this.h7l,V=this.blocks
for(t=32;t<160;t+=2)e=((w=V[t-30])>>>1|(_=V[t-29])<<31)^(w>>>8|_<<24)^w>>>7,r=(_>>>1|w<<31)^(_>>>8|w<<24)^(_>>>7|w<<25),n=((w=V[t-4])>>>19|(_=V[t-3])<<13)^(_>>>29|w<<3)^w>>>6,i=(_>>>19|w<<13)^(w>>>29|_<<3)^(_>>>6|w<<26),w=V[t-32],_=V[t-31],u=((A=V[t-14])>>>16)+(w>>>16)+(e>>>16)+(n>>>16)+((a=(65535&A)+(65535&w)+(65535&e)+(65535&n)+((s=((x=V[t-13])>>>16)+(_>>>16)+(r>>>16)+(i>>>16)+((o=(65535&x)+(65535&_)+(65535&r)+(65535&i))>>>16))>>>16))>>>16),V[t]=u<<16|65535&a,V[t+1]=s<<16|65535&o
var D=S,K=C,$=I,Y=M,q=j,X=B,J=T,Z=U,G=L,W=O,Q=R,tt=N,et=H,rt=P,nt=F,it=z
for(v=$&q,g=Y&X,t=0;t<160;t+=8){e=(D>>>28|K<<4)^(K>>>2|D<<30)^(K>>>7|D<<25),r=(K>>>28|D<<4)^(D>>>2|K<<30)^(D>>>7|K<<25),n=(G>>>14|W<<18)^(G>>>18|W<<14)^(W>>>9|G<<23),i=(W>>>14|G<<18)^(W>>>18|G<<14)^(G>>>9|W<<23),m=(c=D&$)^D&q^v,b=(h=K&Y)^K&X^g,E=G&Q^~G&et,k=W&tt^~W&rt,w=V[t],_=V[t+1],w=(u=((A=d[t])>>>16)+(w>>>16)+(E>>>16)+(n>>>16)+(nt>>>16)+((a=(65535&A)+(65535&w)+(65535&E)+(65535&n)+(65535&nt)+((s=((x=d[t+1])>>>16)+(_>>>16)+(k>>>16)+(i>>>16)+(it>>>16)+((o=(65535&x)+(65535&_)+(65535&k)+(65535&i)+(65535&it))>>>16))>>>16))>>>16))<<16|65535&a,_=s<<16|65535&o,A=(u=(m>>>16)+(e>>>16)+((a=(65535&m)+(65535&e)+((s=(b>>>16)+(r>>>16)+((o=(65535&b)+(65535&r))>>>16))>>>16))>>>16))<<16|65535&a,x=s<<16|65535&o,nt=(u=(J>>>16)+(w>>>16)+((a=(65535&J)+(65535&w)+((s=(Z>>>16)+(_>>>16)+((o=(65535&Z)+(65535&_))>>>16))>>>16))>>>16))<<16|65535&a,it=s<<16|65535&o,e=((J=(u=(A>>>16)+(w>>>16)+((a=(65535&A)+(65535&w)+((s=(x>>>16)+(_>>>16)+((o=(65535&x)+(65535&_))>>>16))>>>16))>>>16))<<16|65535&a)>>>28|(Z=s<<16|65535&o)<<4)^(Z>>>2|J<<30)^(Z>>>7|J<<25),r=(Z>>>28|J<<4)^(J>>>2|Z<<30)^(J>>>7|Z<<25),n=(nt>>>14|it<<18)^(nt>>>18|it<<14)^(it>>>9|nt<<23),i=(it>>>14|nt<<18)^(it>>>18|nt<<14)^(nt>>>9|it<<23),m=(f=J&D)^J&$^c,b=(l=Z&K)^Z&Y^h,E=nt&G^~nt&Q,k=it&W^~it&tt,w=V[t+2],_=V[t+3],w=(u=((A=d[t+2])>>>16)+(w>>>16)+(E>>>16)+(n>>>16)+(et>>>16)+((a=(65535&A)+(65535&w)+(65535&E)+(65535&n)+(65535&et)+((s=((x=d[t+3])>>>16)+(_>>>16)+(k>>>16)+(i>>>16)+(rt>>>16)+((o=(65535&x)+(65535&_)+(65535&k)+(65535&i)+(65535&rt))>>>16))>>>16))>>>16))<<16|65535&a,_=s<<16|65535&o,A=(u=(m>>>16)+(e>>>16)+((a=(65535&m)+(65535&e)+((s=(b>>>16)+(r>>>16)+((o=(65535&b)+(65535&r))>>>16))>>>16))>>>16))<<16|65535&a,x=s<<16|65535&o,et=(u=(q>>>16)+(w>>>16)+((a=(65535&q)+(65535&w)+((s=(X>>>16)+(_>>>16)+((o=(65535&X)+(65535&_))>>>16))>>>16))>>>16))<<16|65535&a,rt=s<<16|65535&o,e=((q=(u=(A>>>16)+(w>>>16)+((a=(65535&A)+(65535&w)+((s=(x>>>16)+(_>>>16)+((o=(65535&x)+(65535&_))>>>16))>>>16))>>>16))<<16|65535&a)>>>28|(X=s<<16|65535&o)<<4)^(X>>>2|q<<30)^(X>>>7|q<<25),r=(X>>>28|q<<4)^(q>>>2|X<<30)^(q>>>7|X<<25),n=(et>>>14|rt<<18)^(et>>>18|rt<<14)^(rt>>>9|et<<23),i=(rt>>>14|et<<18)^(rt>>>18|et<<14)^(et>>>9|rt<<23),m=(p=q&J)^q&D^f,b=(y=X&Z)^X&K^l,E=et&nt^~et&G,k=rt&it^~rt&W,w=V[t+4],_=V[t+5]
w=(u=((A=d[t+4])>>>16)+(w>>>16)+(E>>>16)+(n>>>16)+(Q>>>16)+((a=(65535&A)+(65535&w)+(65535&E)+(65535&n)+(65535&Q)+((s=((x=d[t+5])>>>16)+(_>>>16)+(k>>>16)+(i>>>16)+(tt>>>16)+((o=(65535&x)+(65535&_)+(65535&k)+(65535&i)+(65535&tt))>>>16))>>>16))>>>16))<<16|65535&a,_=s<<16|65535&o,A=(u=(m>>>16)+(e>>>16)+((a=(65535&m)+(65535&e)+((s=(b>>>16)+(r>>>16)+((o=(65535&b)+(65535&r))>>>16))>>>16))>>>16))<<16|65535&a,x=s<<16|65535&o,Q=(u=($>>>16)+(w>>>16)+((a=(65535&$)+(65535&w)+((s=(Y>>>16)+(_>>>16)+((o=(65535&Y)+(65535&_))>>>16))>>>16))>>>16))<<16|65535&a,tt=s<<16|65535&o,e=(($=(u=(A>>>16)+(w>>>16)+((a=(65535&A)+(65535&w)+((s=(x>>>16)+(_>>>16)+((o=(65535&x)+(65535&_))>>>16))>>>16))>>>16))<<16|65535&a)>>>28|(Y=s<<16|65535&o)<<4)^(Y>>>2|$<<30)^(Y>>>7|$<<25),r=(Y>>>28|$<<4)^($>>>2|Y<<30)^($>>>7|Y<<25),n=(Q>>>14|tt<<18)^(Q>>>18|tt<<14)^(tt>>>9|Q<<23),i=(tt>>>14|Q<<18)^(tt>>>18|Q<<14)^(Q>>>9|tt<<23),m=(v=$&q)^$&J^p,b=(g=Y&X)^Y&Z^y,E=Q&et^~Q&nt,k=tt&rt^~tt&it,w=V[t+6],_=V[t+7],w=(u=((A=d[t+6])>>>16)+(w>>>16)+(E>>>16)+(n>>>16)+(G>>>16)+((a=(65535&A)+(65535&w)+(65535&E)+(65535&n)+(65535&G)+((s=((x=d[t+7])>>>16)+(_>>>16)+(k>>>16)+(i>>>16)+(W>>>16)+((o=(65535&x)+(65535&_)+(65535&k)+(65535&i)+(65535&W))>>>16))>>>16))>>>16))<<16|65535&a,_=s<<16|65535&o,A=(u=(m>>>16)+(e>>>16)+((a=(65535&m)+(65535&e)+((s=(b>>>16)+(r>>>16)+((o=(65535&b)+(65535&r))>>>16))>>>16))>>>16))<<16|65535&a,x=s<<16|65535&o,G=(u=(D>>>16)+(w>>>16)+((a=(65535&D)+(65535&w)+((s=(K>>>16)+(_>>>16)+((o=(65535&K)+(65535&_))>>>16))>>>16))>>>16))<<16|65535&a,W=s<<16|65535&o,D=(u=(A>>>16)+(w>>>16)+((a=(65535&A)+(65535&w)+((s=(x>>>16)+(_>>>16)+((o=(65535&x)+(65535&_))>>>16))>>>16))>>>16))<<16|65535&a,K=s<<16|65535&o}u=(S>>>16)+(D>>>16)+((a=(65535&S)+(65535&D)+((s=(C>>>16)+(K>>>16)+((o=(65535&C)+(65535&K))>>>16))>>>16))>>>16),this.h0h=u<<16|65535&a,this.h0l=s<<16|65535&o,u=(I>>>16)+($>>>16)+((a=(65535&I)+(65535&$)+((s=(M>>>16)+(Y>>>16)+((o=(65535&M)+(65535&Y))>>>16))>>>16))>>>16),this.h1h=u<<16|65535&a,this.h1l=s<<16|65535&o,u=(j>>>16)+(q>>>16)+((a=(65535&j)+(65535&q)+((s=(B>>>16)+(X>>>16)+((o=(65535&B)+(65535&X))>>>16))>>>16))>>>16),this.h2h=u<<16|65535&a,this.h2l=s<<16|65535&o,u=(T>>>16)+(J>>>16)+((a=(65535&T)+(65535&J)+((s=(U>>>16)+(Z>>>16)+((o=(65535&U)+(65535&Z))>>>16))>>>16))>>>16),this.h3h=u<<16|65535&a,this.h3l=s<<16|65535&o,u=(L>>>16)+(G>>>16)+((a=(65535&L)+(65535&G)+((s=(O>>>16)+(W>>>16)+((o=(65535&O)+(65535&W))>>>16))>>>16))>>>16),this.h4h=u<<16|65535&a,this.h4l=s<<16|65535&o,u=(R>>>16)+(Q>>>16)+((a=(65535&R)+(65535&Q)+((s=(N>>>16)+(tt>>>16)+((o=(65535&N)+(65535&tt))>>>16))>>>16))>>>16),this.h5h=u<<16|65535&a,this.h5l=s<<16|65535&o,u=(H>>>16)+(et>>>16)+((a=(65535&H)+(65535&et)+((s=(P>>>16)+(rt>>>16)+((o=(65535&P)+(65535&rt))>>>16))>>>16))>>>16),this.h6h=u<<16|65535&a,this.h6l=s<<16|65535&o,u=(F>>>16)+(nt>>>16)+((a=(65535&F)+(65535&nt)+((s=(z>>>16)+(it>>>16)+((o=(65535&z)+(65535&it))>>>16))>>>16))>>>16),this.h7h=u<<16|65535&a,this.h7l=s<<16|65535&o},x.prototype.hex=function(){this.finalize()
var t=this.h0h,e=this.h0l,r=this.h1h,n=this.h1l,i=this.h2h,o=this.h2l,s=this.h3h,a=this.h3l,u=this.h4h,c=this.h4l,f=this.h5h,l=this.h5l,d=this.h6h,p=this.h6l,y=this.h7h,v=this.h7l,g=this.bits,m=h[t>>>28&15]+h[t>>>24&15]+h[t>>>20&15]+h[t>>>16&15]+h[t>>>12&15]+h[t>>>8&15]+h[t>>>4&15]+h[15&t]+h[e>>>28&15]+h[e>>>24&15]+h[e>>>20&15]+h[e>>>16&15]+h[e>>>12&15]+h[e>>>8&15]+h[e>>>4&15]+h[15&e]+h[r>>>28&15]+h[r>>>24&15]+h[r>>>20&15]+h[r>>>16&15]+h[r>>>12&15]+h[r>>>8&15]+h[r>>>4&15]+h[15&r]+h[n>>>28&15]+h[n>>>24&15]+h[n>>>20&15]+h[n>>>16&15]+h[n>>>12&15]+h[n>>>8&15]+h[n>>>4&15]+h[15&n]+h[i>>>28&15]+h[i>>>24&15]+h[i>>>20&15]+h[i>>>16&15]+h[i>>>12&15]+h[i>>>8&15]+h[i>>>4&15]+h[15&i]+h[o>>>28&15]+h[o>>>24&15]+h[o>>>20&15]+h[o>>>16&15]+h[o>>>12&15]+h[o>>>8&15]+h[o>>>4&15]+h[15&o]+h[s>>>28&15]+h[s>>>24&15]+h[s>>>20&15]+h[s>>>16&15]+h[s>>>12&15]+h[s>>>8&15]+h[s>>>4&15]+h[15&s]
return g>=256&&(m+=h[a>>>28&15]+h[a>>>24&15]+h[a>>>20&15]+h[a>>>16&15]+h[a>>>12&15]+h[a>>>8&15]+h[a>>>4&15]+h[15&a]),g>=384&&(m+=h[u>>>28&15]+h[u>>>24&15]+h[u>>>20&15]+h[u>>>16&15]+h[u>>>12&15]+h[u>>>8&15]+h[u>>>4&15]+h[15&u]+h[c>>>28&15]+h[c>>>24&15]+h[c>>>20&15]+h[c>>>16&15]+h[c>>>12&15]+h[c>>>8&15]+h[c>>>4&15]+h[15&c]+h[f>>>28&15]+h[f>>>24&15]+h[f>>>20&15]+h[f>>>16&15]+h[f>>>12&15]+h[f>>>8&15]+h[f>>>4&15]+h[15&f]+h[l>>>28&15]+h[l>>>24&15]+h[l>>>20&15]+h[l>>>16&15]+h[l>>>12&15]+h[l>>>8&15]+h[l>>>4&15]+h[15&l]),512==g&&(m+=h[d>>>28&15]+h[d>>>24&15]+h[d>>>20&15]+h[d>>>16&15]+h[d>>>12&15]+h[d>>>8&15]+h[d>>>4&15]+h[15&d]+h[p>>>28&15]+h[p>>>24&15]+h[p>>>20&15]+h[p>>>16&15]+h[p>>>12&15]+h[p>>>8&15]+h[p>>>4&15]+h[15&p]+h[y>>>28&15]+h[y>>>24&15]+h[y>>>20&15]+h[y>>>16&15]+h[y>>>12&15]+h[y>>>8&15]+h[y>>>4&15]+h[15&y]+h[v>>>28&15]+h[v>>>24&15]+h[v>>>20&15]+h[v>>>16&15]+h[v>>>12&15]+h[v>>>8&15]+h[v>>>4&15]+h[15&v]),m},x.prototype.toString=x.prototype.hex,x.prototype.digest=function(){this.finalize()
var t=this.h0h,e=this.h0l,r=this.h1h,n=this.h1l,i=this.h2h,o=this.h2l,s=this.h3h,a=this.h3l,u=this.h4h,c=this.h4l,h=this.h5h,f=this.h5l,l=this.h6h,d=this.h6l,p=this.h7h,y=this.h7l,v=this.bits,g=[t>>>24&255,t>>>16&255,t>>>8&255,255&t,e>>>24&255,e>>>16&255,e>>>8&255,255&e,r>>>24&255,r>>>16&255,r>>>8&255,255&r,n>>>24&255,n>>>16&255,n>>>8&255,255&n,i>>>24&255,i>>>16&255,i>>>8&255,255&i,o>>>24&255,o>>>16&255,o>>>8&255,255&o,s>>>24&255,s>>>16&255,s>>>8&255,255&s]
return v>=256&&g.push(a>>>24&255,a>>>16&255,a>>>8&255,255&a),v>=384&&g.push(u>>>24&255,u>>>16&255,u>>>8&255,255&u,c>>>24&255,c>>>16&255,c>>>8&255,255&c,h>>>24&255,h>>>16&255,h>>>8&255,255&h,f>>>24&255,f>>>16&255,f>>>8&255,255&f),512==v&&g.push(l>>>24&255,l>>>16&255,l>>>8&255,255&l,d>>>24&255,d>>>16&255,d>>>8&255,255&d,p>>>24&255,p>>>16&255,p>>>8&255,255&p,y>>>24&255,y>>>16&255,y>>>8&255,255&y),g},x.prototype.array=x.prototype.digest,x.prototype.arrayBuffer=function(){this.finalize()
var t=this.bits,e=new ArrayBuffer(t/8),r=new DataView(e)
return r.setUint32(0,this.h0h),r.setUint32(4,this.h0l),r.setUint32(8,this.h1h),r.setUint32(12,this.h1l),r.setUint32(16,this.h2h),r.setUint32(20,this.h2l),r.setUint32(24,this.h3h),t>=256&&r.setUint32(28,this.h3l),t>=384&&(r.setUint32(32,this.h4h),r.setUint32(36,this.h4l),r.setUint32(40,this.h5h),r.setUint32(44,this.h5l)),512==t&&(r.setUint32(48,this.h6h),r.setUint32(52,this.h6l),r.setUint32(56,this.h7h),r.setUint32(60,this.h7l)),e},x.prototype.clone=function(){var t=new x(this.bits,!1)
return this.copyTo(t),t},x.prototype.copyTo=function(t){var e=0,r=["h0h","h0l","h1h","h1l","h2h","h2l","h3h","h3l","h4h","h4l","h5h","h5l","h6h","h6l","h7h","h7l","start","bytes","hBytes","finalized","hashed","lastByteIndex"]
for(e=0;e<r.length;++e)t[r[e]]=this[r[e]]
for(e=0;e<this.blocks.length;++e)t.blocks[e]=this.blocks[e]},E.prototype=new x,E.prototype.finalize=function(){if(x.prototype.finalize.call(this),this.inner){this.inner=!1
var t=this.array()
x.call(this,this.bits,this.sharedMemory),this.update(this.oKeyPad),this.update(t),x.prototype.finalize.call(this)}},E.prototype.clone=function(){var t=new E([],this.bits,!1)
this.copyTo(t),t.inner=this.inner
for(var e=0;e<this.oKeyPad.length;++e)t.oKeyPad[e]=this.oKeyPad[e]
return t}
var k=w(512)
k.sha512=k,k.sha384=w(384),k.sha512_256=w(256),k.sha512_224=w(224),k.sha512.hmac=A(512),k.sha384.hmac=A(384),k.sha512_256.hmac=A(256),k.sha512_224.hmac=A(224),u?r.exports=k:(s.sha512=k.sha512,s.sha384=k.sha384,s.sha512_256=k.sha512_256,s.sha512_224=k.sha512_224)})()}).call(this)}).call(this,t("_process"),void 0!==e?e:"undefined"!=typeof self?self:"undefined"!=typeof window?window:{})},{_process:49}],47:[function(t,e,r){var n,i
n=this,i=function(){var t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",e="ARRAYBUFFER not supported by this environment",r="UINT8ARRAY not supported by this environment"
function n(t,e,r,n){var i,o,s,a=e||[0],u=(r=r||0)>>>3,c=-1===n?3:0
for(i=0;i<t.length;i+=1)o=(s=i+u)>>>2,a.length<=o&&a.push(0),a[o]|=t[i]<<8*(c+n*(s%4))
return{value:a,binLen:8*t.length+r}}function i(i,o,s){switch(o){case"UTF8":case"UTF16BE":case"UTF16LE":break
default:throw new Error("encoding must be UTF8, UTF16BE, or UTF16LE")}switch(i){case"HEX":return function(t,e,r){return function(t,e,r,n){var i,o,s,a
if(0!=t.length%2)throw new Error("String of HEX type must be in byte increments")
var u=e||[0],c=(r=r||0)>>>3,h=-1===n?3:0
for(i=0;i<t.length;i+=2){if(o=parseInt(t.substr(i,2),16),isNaN(o))throw new Error("String of HEX type contains invalid characters")
for(s=(a=(i>>>1)+c)>>>2;u.length<=s;)u.push(0)
u[s]|=o<<8*(h+n*(a%4))}return{value:u,binLen:4*t.length+r}}(t,e,r,s)}
case"TEXT":return function(t,e,r){return function(t,e,r,n,i){var o,s,a,u,c,h,f,l,d=0,p=r||[0],y=(n=n||0)>>>3
if("UTF8"===e)for(f=-1===i?3:0,a=0;a<t.length;a+=1)for(s=[],128>(o=t.charCodeAt(a))?s.push(o):2048>o?(s.push(192|o>>>6),s.push(128|63&o)):55296>o||57344<=o?s.push(224|o>>>12,128|o>>>6&63,128|63&o):(a+=1,o=65536+((1023&o)<<10|1023&t.charCodeAt(a)),s.push(240|o>>>18,128|o>>>12&63,128|o>>>6&63,128|63&o)),u=0;u<s.length;u+=1){for(c=(h=d+y)>>>2;p.length<=c;)p.push(0)
p[c]|=s[u]<<8*(f+i*(h%4)),d+=1}else for(f=-1===i?2:0,l="UTF16LE"===e&&1!==i||"UTF16LE"!==e&&1===i,a=0;a<t.length;a+=1){for(o=t.charCodeAt(a),!0===l&&(o=(u=255&o)<<8|o>>>8),c=(h=d+y)>>>2;p.length<=c;)p.push(0)
p[c]|=o<<8*(f+i*(h%4)),d+=2}return{value:p,binLen:8*d+n}}(t,o,e,r,s)}
case"B64":return function(e,r,n){return function(e,r,n,i){var o,s,a,u,c,h,f=0,l=r||[0],d=(n=n||0)>>>3,p=-1===i?3:0,y=e.indexOf("=")
if(-1===e.search(/^[a-zA-Z0-9=+/]+$/))throw new Error("Invalid character in base-64 string")
if(e=e.replace(/=/g,""),-1!==y&&y<e.length)throw new Error("Invalid '=' found in base-64 string")
for(o=0;o<e.length;o+=4){for(u=e.substr(o,4),a=0,s=0;s<u.length;s+=1)a|=t.indexOf(u.charAt(s))<<18-6*s
for(s=0;s<u.length-1;s+=1){for(c=(h=f+d)>>>2;l.length<=c;)l.push(0)
l[c]|=(a>>>16-8*s&255)<<8*(p+i*(h%4)),f+=1}}return{value:l,binLen:8*f+n}}(e,r,n,s)}
case"BYTES":return function(t,e,r){return function(t,e,r,n){var i,o,s,a,u=e||[0],c=(r=r||0)>>>3,h=-1===n?3:0
for(o=0;o<t.length;o+=1)i=t.charCodeAt(o),s=(a=o+c)>>>2,u.length<=s&&u.push(0),u[s]|=i<<8*(h+n*(a%4))
return{value:u,binLen:8*t.length+r}}(t,e,r,s)}
case"ARRAYBUFFER":try{new ArrayBuffer(0)}catch(t){throw new Error(e)}return function(t,e,r){return function(t,e,r,i){return n(new Uint8Array(t),e,r,i)}(t,e,r,s)}
case"UINT8ARRAY":try{new Uint8Array(0)}catch(t){throw new Error(r)}return function(t,e,r){return n(t,e,r,s)}
default:throw new Error("format must be HEX, TEXT, B64, BYTES, ARRAYBUFFER, or UINT8ARRAY")}}function o(n,i,o,s){switch(n){case"HEX":return function(t){return function(t,e,r,n){var i,o,s="0123456789abcdef",a="",u=e/8,c=-1===r?3:0
for(i=0;i<u;i+=1)o=t[i>>>2]>>>8*(c+r*(i%4)),a+=s.charAt(o>>>4&15)+s.charAt(15&o)
return n.outputUpper?a.toUpperCase():a}(t,i,o,s)}
case"B64":return function(e){return function(e,r,n,i){var o,s,a,u,c,h="",f=r/8,l=-1===n?3:0
for(o=0;o<f;o+=3)for(u=o+1<f?e[o+1>>>2]:0,c=o+2<f?e[o+2>>>2]:0,a=(e[o>>>2]>>>8*(l+n*(o%4))&255)<<16|(u>>>8*(l+n*((o+1)%4))&255)<<8|c>>>8*(l+n*((o+2)%4))&255,s=0;s<4;s+=1)h+=8*o+6*s<=r?t.charAt(a>>>6*(3-s)&63):i.b64Pad
return h}(e,i,o,s)}
case"BYTES":return function(t){return function(t,e,r){var n,i,o="",s=e/8,a=-1===r?3:0
for(n=0;n<s;n+=1)i=t[n>>>2]>>>8*(a+r*(n%4))&255,o+=String.fromCharCode(i)
return o}(t,i,o)}
case"ARRAYBUFFER":try{new ArrayBuffer(0)}catch(t){throw new Error(e)}return function(t){return function(t,e,r){var n,i=e/8,o=new ArrayBuffer(i),s=new Uint8Array(o),a=-1===r?3:0
for(n=0;n<i;n+=1)s[n]=t[n>>>2]>>>8*(a+r*(n%4))&255
return o}(t,i,o)}
case"UINT8ARRAY":try{new Uint8Array(0)}catch(t){throw new Error(r)}return function(t){return function(t,e,r){var n,i=e/8,o=-1===r?3:0,s=new Uint8Array(i)
for(n=0;n<i;n+=1)s[n]=t[n>>>2]>>>8*(o+r*(n%4))&255
return s}(t,i,o)}
default:throw new Error("format must be HEX, B64, BYTES, ARRAYBUFFER, or UINT8ARRAY")}}var s=4294967296,a=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],u=[3238371032,914150663,812702999,4144912697,4290775857,1750603025,1694076839,3204075428],c=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],h="Chosen SHA variant is not supported",f="Cannot set numRounds with MAC"
function l(t,e){var r,n,i=t.binLen>>>3,o=e.binLen>>>3,s=i<<3,a=4-i<<3
if(i%4!=0){for(r=0;r<o;r+=4)n=i+r>>>2,t.value[n]|=e.value[r>>>2]<<s,t.value.push(0),t.value[n+1]|=e.value[r>>>2]>>>a
return(t.value.length<<2)-4>=o+i&&t.value.pop(),{value:t.value,binLen:t.binLen+e.binLen}}return{value:t.value.concat(e.value),binLen:t.binLen+e.binLen}}function d(t){var e={outputUpper:!1,b64Pad:"=",outputLen:-1},r=t||{},n="Output length must be a multiple of 8"
if(e.outputUpper=r.outputUpper||!1,r.b64Pad&&(e.b64Pad=r.b64Pad),r.outputLen){if(r.outputLen%8!=0)throw new Error(n)
e.outputLen=r.outputLen}else if(r.shakeLen){if(r.shakeLen%8!=0)throw new Error(n)
e.outputLen=r.shakeLen}if("boolean"!=typeof e.outputUpper)throw new Error("Invalid outputUpper formatting option")
if("string"!=typeof e.b64Pad)throw new Error("Invalid b64Pad formatting option")
return e}function p(t,e,r,n){var o=t+" must include a value and format"
if(!e){if(!n)throw new Error(o)
return n}if(void 0===e.value||!e.format)throw new Error(o)
return i(e.format,e.encoding||"UTF8",r)(e.value)}var y=function(){function t(t,e,r){var n=r||{}
if(this.t=e,this.i=n.encoding||"UTF8",this.numRounds=n.numRounds||1,isNaN(this.numRounds)||this.numRounds!==parseInt(this.numRounds,10)||1>this.numRounds)throw new Error("numRounds must a integer >= 1")
this.o=t,this.u=[],this.h=0,this.v=!1,this.A=0,this.l=!1,this.S=[],this.H=[]}return t.prototype.update=function(t){var e,r=0,n=this.p>>>5,i=this.m(t,this.u,this.h),o=i.binLen,s=i.value,a=o>>>5
for(e=0;e<a;e+=n)r+this.p<=o&&(this.U=this.R(s.slice(e,e+n),this.U),r+=this.p)
return this.A+=r,this.u=s.slice(r>>>5),this.h=o%this.p,this.v=!0,this},t.prototype.getHash=function(t,e){var r,n,i=this.T,s=d(e)
if(this.C){if(-1===s.outputLen)throw new Error("Output length must be specified in options")
i=s.outputLen}var a=o(t,i,this.F,s)
if(this.l&&this.K)return a(this.K(s))
for(n=this.g(this.u.slice(),this.h,this.A,this.L(this.U),i),r=1;r<this.numRounds;r+=1)this.C&&i%32!=0&&(n[n.length-1]&=16777215>>>24-i%32),n=this.g(n,i,0,this.B(this.o),i)
return a(n)},t.prototype.setHMACKey=function(t,e,r){if(!this.k)throw new Error("Variant does not support HMAC")
if(this.v)throw new Error("Cannot set MAC key after calling update")
var n=i(e,(r||{}).encoding||"UTF8",this.F)
this.Y(n(t))},t.prototype.Y=function(t){var e,r=this.p>>>3,n=r/4-1
if(1!==this.numRounds)throw new Error(f)
if(this.l)throw new Error("MAC key already set")
for(r<t.binLen/8&&(t.value=this.g(t.value,t.binLen,0,this.B(this.o),this.T));t.value.length<=n;)t.value.push(0)
for(e=0;e<=n;e+=1)this.S[e]=909522486^t.value[e],this.H[e]=1549556828^t.value[e]
this.U=this.R(this.S,this.U),this.A=this.p,this.l=!0},t.prototype.getHMAC=function(t,e){var r=d(e)
return o(t,this.T,this.F,r)(this.N())},t.prototype.N=function(){var t
if(!this.l)throw new Error("Cannot call getHMAC without first setting MAC key")
var e=this.g(this.u.slice(),this.h,this.A,this.L(this.U),this.T)
return t=this.R(this.H,this.B(this.o)),this.g(e,this.T,this.p,t,this.T)},t}(),v=function(t,e){return v=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(t,e){t.__proto__=e}||function(t,e){for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r])},v(t,e)}
function g(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Class extends value "+String(e)+" is not a constructor or null")
function r(){this.constructor=t}v(t,e),t.prototype=null===e?Object.create(e):(r.prototype=e.prototype,new r)}function m(t,e){return t<<e|t>>>32-e}function b(t,e){return t>>>e|t<<32-e}function w(t,e){return t>>>e}function _(t,e,r){return t^e^r}function A(t,e,r){return t&e^~t&r}function x(t,e,r){return t&e^t&r^e&r}function E(t){return b(t,2)^b(t,13)^b(t,22)}function k(t,e){var r=(65535&t)+(65535&e)
return(65535&(t>>>16)+(e>>>16)+(r>>>16))<<16|65535&r}function S(t,e,r,n){var i=(65535&t)+(65535&e)+(65535&r)+(65535&n)
return(65535&(t>>>16)+(e>>>16)+(r>>>16)+(n>>>16)+(i>>>16))<<16|65535&i}function C(t,e,r,n,i){var o=(65535&t)+(65535&e)+(65535&r)+(65535&n)+(65535&i)
return(65535&(t>>>16)+(e>>>16)+(r>>>16)+(n>>>16)+(i>>>16)+(o>>>16))<<16|65535&o}function I(t){return b(t,7)^b(t,18)^w(t,3)}function M(t){return b(t,6)^b(t,11)^b(t,25)}function j(t){return[1732584193,4023233417,2562383102,271733878,3285377520]}function B(t,e){var r,n,i,o,s,a,u,c=[]
for(r=e[0],n=e[1],i=e[2],o=e[3],s=e[4],u=0;u<80;u+=1)c[u]=u<16?t[u]:m(c[u-3]^c[u-8]^c[u-14]^c[u-16],1),a=u<20?C(m(r,5),A(n,i,o),s,1518500249,c[u]):u<40?C(m(r,5),_(n,i,o),s,1859775393,c[u]):u<60?C(m(r,5),x(n,i,o),s,2400959708,c[u]):C(m(r,5),_(n,i,o),s,3395469782,c[u]),s=o,o=i,i=m(n,30),n=r,r=a
return e[0]=k(r,e[0]),e[1]=k(n,e[1]),e[2]=k(i,e[2]),e[3]=k(o,e[3]),e[4]=k(s,e[4]),e}function T(t,e,r,n){for(var i,o=15+(e+65>>>9<<4),a=e+r;t.length<=o;)t.push(0)
for(t[e>>>5]|=128<<24-e%32,t[o]=4294967295&a,t[o-1]=a/s|0,i=0;i<t.length;i+=16)n=B(t.slice(i,i+16),n)
return n}"function"==typeof SuppressedError&&SuppressedError
var U=function(t){function e(e,r,n){var o=this
if("SHA-1"!==e)throw new Error(h)
var s=n||{}
return(o=t.call(this,e,r,n)||this).k=!0,o.K=o.N,o.F=-1,o.m=i(o.t,o.i,o.F),o.R=B,o.L=function(t){return t.slice()},o.B=j,o.g=T,o.U=[1732584193,4023233417,2562383102,271733878,3285377520],o.p=512,o.T=160,o.C=!1,s.hmacKey&&o.Y(p("hmacKey",s.hmacKey,o.F)),o}return g(e,t),e}(y)
function L(t){return"SHA-224"==t?u.slice():c.slice()}function O(t,e){var r,n,i,o,s,u,c,h,f,l,d,p,y=[]
for(r=e[0],n=e[1],i=e[2],o=e[3],s=e[4],u=e[5],c=e[6],h=e[7],d=0;d<64;d+=1)y[d]=d<16?t[d]:S(b(p=y[d-2],17)^b(p,19)^w(p,10),y[d-7],I(y[d-15]),y[d-16]),f=C(h,M(s),A(s,u,c),a[d],y[d]),l=k(E(r),x(r,n,i)),h=c,c=u,u=s,s=k(o,f),o=i,i=n,n=r,r=k(f,l)
return e[0]=k(r,e[0]),e[1]=k(n,e[1]),e[2]=k(i,e[2]),e[3]=k(o,e[3]),e[4]=k(s,e[4]),e[5]=k(u,e[5]),e[6]=k(c,e[6]),e[7]=k(h,e[7]),e}var R=function(t){function e(e,r,n){var o=this
if("SHA-224"!==e&&"SHA-256"!==e)throw new Error(h)
var a=n||{}
return(o=t.call(this,e,r,n)||this).K=o.N,o.k=!0,o.F=-1,o.m=i(o.t,o.i,o.F),o.R=O,o.L=function(t){return t.slice()},o.B=L,o.g=function(t,r,n,i){return function(t,e,r,n,i){for(var o,a=15+(e+65>>>9<<4),u=e+r;t.length<=a;)t.push(0)
for(t[e>>>5]|=128<<24-e%32,t[a]=4294967295&u,t[a-1]=u/s|0,o=0;o<t.length;o+=16)n=O(t.slice(o,o+16),n)
return"SHA-224"===i?[n[0],n[1],n[2],n[3],n[4],n[5],n[6]]:n}(t,r,n,i,e)},o.U=L(e),o.p=512,o.T="SHA-224"===e?224:256,o.C=!1,a.hmacKey&&o.Y(p("hmacKey",a.hmacKey,o.F)),o}return g(e,t),e}(y),N=function(t,e){this.I=t,this.M=e}
function H(t,e){var r
return e>32?(r=64-e,new N(t.M<<e|t.I>>>r,t.I<<e|t.M>>>r)):0!==e?(r=32-e,new N(t.I<<e|t.M>>>r,t.M<<e|t.I>>>r)):t}function P(t,e){var r
return e<32?(r=32-e,new N(t.I>>>e|t.M<<r,t.M>>>e|t.I<<r)):(r=64-e,new N(t.M>>>e|t.I<<r,t.I>>>e|t.M<<r))}function F(t,e){return new N(t.I>>>e,t.M>>>e|t.I<<32-e)}function z(t,e,r){return new N(t.I&e.I^~t.I&r.I,t.M&e.M^~t.M&r.M)}function V(t,e,r){return new N(t.I&e.I^t.I&r.I^e.I&r.I,t.M&e.M^t.M&r.M^e.M&r.M)}function D(t){var e=P(t,28),r=P(t,34),n=P(t,39)
return new N(e.I^r.I^n.I,e.M^r.M^n.M)}function K(t,e){var r,n
r=(65535&t.M)+(65535&e.M)
var i=(65535&(n=(t.M>>>16)+(e.M>>>16)+(r>>>16)))<<16|65535&r
return r=(65535&t.I)+(65535&e.I)+(n>>>16),n=(t.I>>>16)+(e.I>>>16)+(r>>>16),new N((65535&n)<<16|65535&r,i)}function $(t,e,r,n){var i,o
i=(65535&t.M)+(65535&e.M)+(65535&r.M)+(65535&n.M)
var s=(65535&(o=(t.M>>>16)+(e.M>>>16)+(r.M>>>16)+(n.M>>>16)+(i>>>16)))<<16|65535&i
return i=(65535&t.I)+(65535&e.I)+(65535&r.I)+(65535&n.I)+(o>>>16),o=(t.I>>>16)+(e.I>>>16)+(r.I>>>16)+(n.I>>>16)+(i>>>16),new N((65535&o)<<16|65535&i,s)}function Y(t,e,r,n,i){var o,s
o=(65535&t.M)+(65535&e.M)+(65535&r.M)+(65535&n.M)+(65535&i.M)
var a=(65535&(s=(t.M>>>16)+(e.M>>>16)+(r.M>>>16)+(n.M>>>16)+(i.M>>>16)+(o>>>16)))<<16|65535&o
return o=(65535&t.I)+(65535&e.I)+(65535&r.I)+(65535&n.I)+(65535&i.I)+(s>>>16),s=(t.I>>>16)+(e.I>>>16)+(r.I>>>16)+(n.I>>>16)+(i.I>>>16)+(o>>>16),new N((65535&s)<<16|65535&o,a)}function q(t,e){return new N(t.I^e.I,t.M^e.M)}function X(t){var e=P(t,1),r=P(t,8),n=F(t,7)
return new N(e.I^r.I^n.I,e.M^r.M^n.M)}function J(t){var e=P(t,14),r=P(t,18),n=P(t,41)
return new N(e.I^r.I^n.I,e.M^r.M^n.M)}var Z=[new N(a[0],3609767458),new N(a[1],602891725),new N(a[2],3964484399),new N(a[3],2173295548),new N(a[4],4081628472),new N(a[5],3053834265),new N(a[6],2937671579),new N(a[7],3664609560),new N(a[8],2734883394),new N(a[9],1164996542),new N(a[10],1323610764),new N(a[11],3590304994),new N(a[12],4068182383),new N(a[13],991336113),new N(a[14],633803317),new N(a[15],3479774868),new N(a[16],2666613458),new N(a[17],944711139),new N(a[18],2341262773),new N(a[19],2007800933),new N(a[20],1495990901),new N(a[21],1856431235),new N(a[22],3175218132),new N(a[23],2198950837),new N(a[24],3999719339),new N(a[25],766784016),new N(a[26],2566594879),new N(a[27],3203337956),new N(a[28],1034457026),new N(a[29],2466948901),new N(a[30],3758326383),new N(a[31],168717936),new N(a[32],1188179964),new N(a[33],1546045734),new N(a[34],1522805485),new N(a[35],2643833823),new N(a[36],2343527390),new N(a[37],1014477480),new N(a[38],1206759142),new N(a[39],344077627),new N(a[40],1290863460),new N(a[41],3158454273),new N(a[42],3505952657),new N(a[43],106217008),new N(a[44],3606008344),new N(a[45],1432725776),new N(a[46],1467031594),new N(a[47],851169720),new N(a[48],3100823752),new N(a[49],1363258195),new N(a[50],3750685593),new N(a[51],3785050280),new N(a[52],3318307427),new N(a[53],3812723403),new N(a[54],2003034995),new N(a[55],3602036899),new N(a[56],1575990012),new N(a[57],1125592928),new N(a[58],2716904306),new N(a[59],442776044),new N(a[60],593698344),new N(a[61],3733110249),new N(a[62],2999351573),new N(a[63],3815920427),new N(3391569614,3928383900),new N(3515267271,566280711),new N(3940187606,3454069534),new N(4118630271,4000239992),new N(116418474,1914138554),new N(174292421,2731055270),new N(289380356,3203993006),new N(460393269,320620315),new N(685471733,587496836),new N(852142971,1086792851),new N(1017036298,365543100),new N(1126000580,2618297676),new N(1288033470,3409855158),new N(1501505948,4234509866),new N(1607167915,987167468),new N(1816402316,1246189591)]
function G(t){return"SHA-384"===t?[new N(3418070365,u[0]),new N(1654270250,u[1]),new N(2438529370,u[2]),new N(355462360,u[3]),new N(1731405415,u[4]),new N(41048885895,u[5]),new N(3675008525,u[6]),new N(1203062813,u[7])]:[new N(c[0],4089235720),new N(c[1],2227873595),new N(c[2],4271175723),new N(c[3],1595750129),new N(c[4],2917565137),new N(c[5],725511199),new N(c[6],4215389547),new N(c[7],327033209)]}function W(t,e){var r,n,i,o,s,a,u,c,h,f,l,d,p,y,v,g,m=[]
for(r=e[0],n=e[1],i=e[2],o=e[3],s=e[4],a=e[5],u=e[6],c=e[7],l=0;l<80;l+=1)l<16?(d=2*l,m[l]=new N(t[d],t[d+1])):m[l]=$((y=void 0,v=void 0,g=void 0,y=P(p=m[l-2],19),v=P(p,61),g=F(p,6),new N(y.I^v.I^g.I,y.M^v.M^g.M)),m[l-7],X(m[l-15]),m[l-16]),h=Y(c,J(s),z(s,a,u),Z[l],m[l]),f=K(D(r),V(r,n,i)),c=u,u=a,a=s,s=K(o,h),o=i,i=n,n=r,r=K(h,f)
return e[0]=K(r,e[0]),e[1]=K(n,e[1]),e[2]=K(i,e[2]),e[3]=K(o,e[3]),e[4]=K(s,e[4]),e[5]=K(a,e[5]),e[6]=K(u,e[6]),e[7]=K(c,e[7]),e}var Q=function(t){function e(e,r,n){var o=this
if("SHA-384"!==e&&"SHA-512"!==e)throw new Error(h)
var a=n||{}
return(o=t.call(this,e,r,n)||this).K=o.N,o.k=!0,o.F=-1,o.m=i(o.t,o.i,o.F),o.R=W,o.L=function(t){return t.slice()},o.B=G,o.g=function(t,r,n,i){return function(t,e,r,n,i){for(var o,a=31+(e+129>>>10<<5),u=e+r;t.length<=a;)t.push(0)
for(t[e>>>5]|=128<<24-e%32,t[a]=4294967295&u,t[a-1]=u/s|0,o=0;o<t.length;o+=32)n=W(t.slice(o,o+32),n)
return"SHA-384"===i?[n[0].I,n[0].M,n[1].I,n[1].M,n[2].I,n[2].M,n[3].I,n[3].M,n[4].I,n[4].M,n[5].I,n[5].M]:[n[0].I,n[0].M,n[1].I,n[1].M,n[2].I,n[2].M,n[3].I,n[3].M,n[4].I,n[4].M,n[5].I,n[5].M,n[6].I,n[6].M,n[7].I,n[7].M]}(t,r,n,i,e)},o.U=G(e),o.p=1024,o.T="SHA-384"===e?384:512,o.C=!1,a.hmacKey&&o.Y(p("hmacKey",a.hmacKey,o.F)),o}return g(e,t),e}(y),tt=[new N(0,1),new N(0,32898),new N(2147483648,32906),new N(2147483648,2147516416),new N(0,32907),new N(0,2147483649),new N(2147483648,2147516545),new N(2147483648,32777),new N(0,138),new N(0,136),new N(0,2147516425),new N(0,2147483658),new N(0,2147516555),new N(2147483648,139),new N(2147483648,32905),new N(2147483648,32771),new N(2147483648,32770),new N(2147483648,128),new N(0,32778),new N(2147483648,2147483658),new N(2147483648,2147516545),new N(2147483648,32896),new N(0,2147483649),new N(2147483648,2147516424)],et=[[0,36,3,41,18],[1,44,10,45,2],[62,6,43,15,61],[28,55,25,21,56],[27,20,39,8,14]]
function rt(t){var e,r=[]
for(e=0;e<5;e+=1)r[e]=[new N(0,0),new N(0,0),new N(0,0),new N(0,0),new N(0,0)]
return r}function nt(t){var e,r=[]
for(e=0;e<5;e+=1)r[e]=t[e].slice()
return r}function it(t,e){var r,n,i,o,s,a,u,c,h,f=[],l=[]
if(null!==t)for(n=0;n<t.length;n+=2)e[(n>>>1)%5][(n>>>1)/5|0]=q(e[(n>>>1)%5][(n>>>1)/5|0],new N(t[n+1],t[n]))
for(r=0;r<24;r+=1){for(o=rt(),n=0;n<5;n+=1)f[n]=(s=e[n][0],a=e[n][1],u=e[n][2],c=e[n][3],h=e[n][4],new N(s.I^a.I^u.I^c.I^h.I,s.M^a.M^u.M^c.M^h.M))
for(n=0;n<5;n+=1)l[n]=q(f[(n+4)%5],H(f[(n+1)%5],1))
for(n=0;n<5;n+=1)for(i=0;i<5;i+=1)e[n][i]=q(e[n][i],l[n])
for(n=0;n<5;n+=1)for(i=0;i<5;i+=1)o[i][(2*n+3*i)%5]=H(e[n][i],et[n][i])
for(n=0;n<5;n+=1)for(i=0;i<5;i+=1)e[n][i]=q(o[n][i],new N(~o[(n+1)%5][i].I&o[(n+2)%5][i].I,~o[(n+1)%5][i].M&o[(n+2)%5][i].M))
e[0][0]=q(e[0][0],tt[r])}return e}function ot(t){var e,r,n=0,i=[0,0],o=[4294967295&t,t/s&2097151]
for(e=6;e>=0;e--)0==(r=o[e>>2]>>>8*e&255)&&0===n||(i[n+1>>2]|=r<<8*(n+1),n+=1)
return n=0!==n?n:1,i[0]|=n,{value:n+1>4?i:[i[0]],binLen:8+8*n}}function st(t){return l(ot(t.binLen),t)}function at(t,e){var r,n=ot(e),i=e>>>2,o=(i-(n=l(n,t)).value.length%i)%i
for(r=0;r<o;r++)n.value.push(0)
return n.value}var ut=function(t){function e(e,r,n){var o=this,s=6,a=0,u=n||{}
if(1!==(o=t.call(this,e,r,n)||this).numRounds){if(u.kmacKey||u.hmacKey)throw new Error(f)
if("CSHAKE128"===o.o||"CSHAKE256"===o.o)throw new Error("Cannot set numRounds for CSHAKE variants")}switch(o.F=1,o.m=i(o.t,o.i,o.F),o.R=it,o.L=nt,o.B=rt,o.U=rt(),o.C=!1,e){case"SHA3-224":o.p=a=1152,o.T=224,o.k=!0,o.K=o.N
break
case"SHA3-256":o.p=a=1088,o.T=256,o.k=!0,o.K=o.N
break
case"SHA3-384":o.p=a=832,o.T=384,o.k=!0,o.K=o.N
break
case"SHA3-512":o.p=a=576,o.T=512,o.k=!0,o.K=o.N
break
case"SHAKE128":s=31,o.p=a=1344,o.T=-1,o.C=!0,o.k=!1,o.K=null
break
case"SHAKE256":s=31,o.p=a=1088,o.T=-1,o.C=!0,o.k=!1,o.K=null
break
case"KMAC128":s=4,o.p=a=1344,o.X(n),o.T=-1,o.C=!0,o.k=!1,o.K=o.O
break
case"KMAC256":s=4,o.p=a=1088,o.X(n),o.T=-1,o.C=!0,o.k=!1,o.K=o.O
break
case"CSHAKE128":o.p=a=1344,s=o.j(n),o.T=-1,o.C=!0,o.k=!1,o.K=null
break
case"CSHAKE256":o.p=a=1088,s=o.j(n),o.T=-1,o.C=!0,o.k=!1,o.K=null
break
default:throw new Error(h)}return o.g=function(t,e,r,n,i){return function(t,e,r,n,i,o,s){var a,u,c=0,h=[],f=i>>>5,l=e>>>5
for(a=0;a<l&&e>=i;a+=f)n=it(t.slice(a,a+f),n),e-=i
for(t=t.slice(a),e%=i;t.length<f;)t.push(0)
for(t[(a=e>>>3)>>2]^=o<<a%4*8,t[f-1]^=2147483648,n=it(t,n);32*h.length<s&&(u=n[c%5][c/5|0],h.push(u.M),!(32*h.length>=s));)h.push(u.I),0==64*(c+=1)%i&&(it(null,n),c=0)
return h}(t,e,0,n,a,s,i)},u.hmacKey&&o.Y(p("hmacKey",u.hmacKey,o.F)),o}return g(e,t),e.prototype.j=function(t,e){var r=function(t){var e=t||{}
return{funcName:p("funcName",e.funcName,1,{value:[],binLen:0}),customization:p("Customization",e.customization,1,{value:[],binLen:0})}}(t||{})
e&&(r.funcName=e)
var n=l(st(r.funcName),st(r.customization))
if(0!==r.customization.binLen||0!==r.funcName.binLen){for(var i=at(n,this.p>>>3),o=0;o<i.length;o+=this.p>>>5)this.U=this.R(i.slice(o,o+(this.p>>>5)),this.U),this.A+=this.p
return 4}return 31},e.prototype.X=function(t){var e=function(t){var e=t||{}
return{kmacKey:p("kmacKey",e.kmacKey,1),funcName:{value:[1128353099],binLen:32},customization:p("Customization",e.customization,1,{value:[],binLen:0})}}(t||{})
this.j(t,e.funcName)
for(var r=at(st(e.kmacKey),this.p>>>3),n=0;n<r.length;n+=this.p>>>5)this.U=this.R(r.slice(n,n+(this.p>>>5)),this.U),this.A+=this.p
this.l=!0},e.prototype.O=function(t){var e=l({value:this.u.slice(),binLen:this.h},function(t){var e,r,n=0,i=[0,0],o=[4294967295&t,t/s&2097151]
for(e=6;e>=0;e--)0==(r=o[e>>2]>>>8*e&255)&&0===n||(i[n>>2]|=r<<8*n,n+=1)
return i[(n=0!==n?n:1)>>2]|=n<<8*n,{value:n+1>4?i:[i[0]],binLen:8+8*n}}(t.outputLen))
return this.g(e.value,e.binLen,this.A,this.L(this.U),t.outputLen)},e}(y)
return function(){function t(t,e,r){if("SHA-1"==t)this._=new U(t,e,r)
else if("SHA-224"==t||"SHA-256"==t)this._=new R(t,e,r)
else if("SHA-384"==t||"SHA-512"==t)this._=new Q(t,e,r)
else{if("SHA3-224"!=t&&"SHA3-256"!=t&&"SHA3-384"!=t&&"SHA3-512"!=t&&"SHAKE128"!=t&&"SHAKE256"!=t&&"CSHAKE128"!=t&&"CSHAKE256"!=t&&"KMAC128"!=t&&"KMAC256"!=t)throw new Error(h)
this._=new ut(t,e,r)}}return t.prototype.update=function(t){return this._.update(t),this},t.prototype.getHash=function(t,e){return this._.getHash(t,e)},t.prototype.setHMACKey=function(t,e,r){this._.setHMACKey(t,e,r)},t.prototype.getHMAC=function(t,e){return this._.getHMAC(t,e)},t}()},"object"==typeof r&&void 0!==e?e.exports=i():(n="undefined"!=typeof globalThis?globalThis:n||self).jsSHA=i()},{}],48:[function(t,r,n){(function(t){(function(){var e=200,i="__lodash_hash_undefined__",o=1,s=2,a=9007199254740991,u="[object Arguments]",c="[object Array]",h="[object AsyncFunction]",f="[object Boolean]",l="[object Date]",d="[object Error]",p="[object Function]",y="[object GeneratorFunction]",v="[object Map]",g="[object Number]",m="[object Null]",b="[object Object]",w="[object Promise]",_="[object Proxy]",A="[object RegExp]",x="[object Set]",E="[object String]",k="[object Symbol]",S="[object Undefined]",C="[object WeakMap]",I="[object ArrayBuffer]",M="[object DataView]",j="[object Float64Array]",B="[object Int8Array]",T="[object Int16Array]",U="[object Int32Array]",L="[object Uint8Array]",O="[object Uint8ClampedArray]",R="[object Uint16Array]",N="[object Uint32Array]",H=/[\\^$.*+?()[\]{}|]/g,P=/^\[object .+?Constructor\]$/,F=/^(?:0|[1-9]\d*)$/,z={}
z["[object Float32Array]"]=z[j]=z[B]=z[T]=z[U]=z[L]=z[O]=z[R]=z[N]=!0,z[u]=z[c]=z[I]=z[f]=z[M]=z[l]=z[d]=z[p]=z[v]=z[g]=z[b]=z[A]=z[x]=z[E]=z[C]=!1
var V="object"==typeof t&&t&&t.Object===Object&&t,D="object"==typeof self&&self&&self.Object===Object&&self,K=V||D||Function("return this")(),$="object"==typeof n&&n&&!n.nodeType&&n,Y=$&&"object"==typeof r&&r&&!r.nodeType&&r,q=Y&&Y.exports===$,X=q&&V.process,J=function(){try{return X&&X.binding&&X.binding("util")}catch(t){}}(),Z=J&&J.isTypedArray
function G(t,e){for(var r=-1,n=null==t?0:t.length,i=0,o=[];++r<n;){var s=t[r]
e(s,r,t)&&(o[i++]=s)}return o}function W(t,e){for(var r=-1,n=e.length,i=t.length;++r<n;)t[i+r]=e[r]
return t}function Q(t,e){for(var r=-1,n=null==t?0:t.length;++r<n;)if(e(t[r],r,t))return!0
return!1}function tt(t,e){for(var r=-1,n=Array(t);++r<t;)n[r]=e(r)
return n}function et(t){return function(e){return t(e)}}function rt(t,e){return t.has(e)}function nt(t,e){return null==t?void 0:t[e]}function it(t){var e=-1,r=Array(t.size)
return t.forEach((function(t,n){r[++e]=[n,t]})),r}function ot(t,e){return function(r){return t(e(r))}}function st(t){var e=-1,r=Array(t.size)
return t.forEach((function(t){r[++e]=t})),r}var at,ut=Array.prototype,ct=Function.prototype,ht=Object.prototype,ft=K["__core-js_shared__"],lt=ct.toString,dt=ht.hasOwnProperty,pt=(at=/[^.]+$/.exec(ft&&ft.keys&&ft.keys.IE_PROTO||""))?"Symbol(src)_1."+at:"",yt=ht.toString,vt=RegExp("^"+lt.call(dt).replace(H,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$"),gt=q?K.Buffer:void 0,mt=K.Symbol,bt=K.Uint8Array,wt=ht.propertyIsEnumerable,_t=ut.splice,At=mt?mt.toStringTag:void 0,xt=Object.getOwnPropertySymbols,Et=gt?gt.isBuffer:void 0,kt=ot(Object.keys,Object),St=Ce(K,"DataView"),Ct=Ce(K,"Map"),It=Ce(K,"Promise"),Mt=Ce(K,"Set"),jt=Ce(K,"WeakMap"),Bt=Ce(Object,"create"),Tt=Re(St),Ut=Re(Ct),Lt=Re(It),Ot=Re(Mt),Rt=Re(jt),Nt=mt?mt.prototype:void 0,Ht=Nt?Nt.valueOf:void 0
function Pt(t){var e=-1,r=null==t?0:t.length
for(this.clear();++e<r;){var n=t[e]
this.set(n[0],n[1])}}function Ft(){this.__data__=Bt?Bt(null):{},this.size=0}function zt(t){var e=this.has(t)&&delete this.__data__[t]
return this.size-=e?1:0,e}function Vt(t){var e=this.__data__
if(Bt){var r=e[t]
return r===i?void 0:r}return dt.call(e,t)?e[t]:void 0}function Dt(t){var e=this.__data__
return Bt?void 0!==e[t]:dt.call(e,t)}function Kt(t,e){var r=this.__data__
return this.size+=this.has(t)?0:1,r[t]=Bt&&void 0===e?i:e,this}function $t(t){var e=-1,r=null==t?0:t.length
for(this.clear();++e<r;){var n=t[e]
this.set(n[0],n[1])}}function Yt(){this.__data__=[],this.size=0}function qt(t){var e=this.__data__,r=de(e,t)
return!(r<0||(r==e.length-1?e.pop():_t.call(e,r,1),--this.size,0))}function Xt(t){var e=this.__data__,r=de(e,t)
return r<0?void 0:e[r][1]}function Jt(t){return de(this.__data__,t)>-1}function Zt(t,e){var r=this.__data__,n=de(r,t)
return n<0?(++this.size,r.push([t,e])):r[n][1]=e,this}function Gt(t){var e=-1,r=null==t?0:t.length
for(this.clear();++e<r;){var n=t[e]
this.set(n[0],n[1])}}function Wt(){this.size=0,this.__data__={hash:new Pt,map:new(Ct||$t),string:new Pt}}function Qt(t){var e=Se(this,t).delete(t)
return this.size-=e?1:0,e}function te(t){return Se(this,t).get(t)}function ee(t){return Se(this,t).has(t)}function re(t,e){var r=Se(this,t),n=r.size
return r.set(t,e),this.size+=r.size==n?0:1,this}function ne(t){var e=-1,r=null==t?0:t.length
for(this.__data__=new Gt;++e<r;)this.add(t[e])}function ie(t){return this.__data__.set(t,i),this}function oe(t){return this.__data__.has(t)}function se(t){var e=this.__data__=new $t(t)
this.size=e.size}function ae(){this.__data__=new $t,this.size=0}function ue(t){var e=this.__data__,r=e.delete(t)
return this.size=e.size,r}function ce(t){return this.__data__.get(t)}function he(t){return this.__data__.has(t)}function fe(t,r){var n=this.__data__
if(n instanceof $t){var i=n.__data__
if(!Ct||i.length<e-1)return i.push([t,r]),this.size=++n.size,this
n=this.__data__=new Gt(i)}return n.set(t,r),this.size=n.size,this}function le(t,e){var r=Pe(t),n=!r&&He(t),i=!r&&!n&&ze(t),o=!r&&!n&&!i&&qe(t),s=r||n||i||o,a=s?tt(t.length,String):[],u=a.length
for(var c in t)!e&&!dt.call(t,c)||s&&("length"==c||i&&("offset"==c||"parent"==c)||o&&("buffer"==c||"byteLength"==c||"byteOffset"==c)||Be(c,u))||a.push(c)
return a}function de(t,e){for(var r=t.length;r--;)if(Ne(t[r][0],e))return r
return-1}function pe(t,e,r){var n=e(t)
return Pe(t)?n:W(n,r(t))}function ye(t){return null==t?void 0===t?S:m:At&&At in Object(t)?Ie(t):Oe(t)}function ve(t){return Ye(t)&&ye(t)==u}function ge(t,e,r,n,i){return t===e||(null==t||null==e||!Ye(t)&&!Ye(e)?t!=t&&e!=e:me(t,e,r,n,ge,i))}function me(t,e,r,n,i,s){var a=Pe(t),h=Pe(e),f=a?c:je(t),l=h?c:je(e),d=(f=f==u?b:f)==b,p=(l=l==u?b:l)==b,y=f==l
if(y&&ze(t)){if(!ze(e))return!1
a=!0,d=!1}if(y&&!d)return s||(s=new se),a||qe(t)?Ae(t,e,r,n,i,s):xe(t,e,f,r,n,i,s)
if(!(r&o)){var v=d&&dt.call(t,"__wrapped__"),g=p&&dt.call(e,"__wrapped__")
if(v||g){var m=v?t.value():t,w=g?e.value():e
return s||(s=new se),i(m,w,r,n,s)}}return!!y&&(s||(s=new se),Ee(t,e,r,n,i,s))}function be(t){return!(!$e(t)||Ue(t))&&(De(t)?vt:P).test(Re(t))}function we(t){return Ye(t)&&Ke(t.length)&&!!z[ye(t)]}function _e(t){if(!Le(t))return kt(t)
var e=[]
for(var r in Object(t))dt.call(t,r)&&"constructor"!=r&&e.push(r)
return e}function Ae(t,e,r,n,i,a){var u=r&o,c=t.length,h=e.length
if(c!=h&&!(u&&h>c))return!1
var f=a.get(t)
if(f&&a.get(e))return f==e
var l=-1,d=!0,p=r&s?new ne:void 0
for(a.set(t,e),a.set(e,t);++l<c;){var y=t[l],v=e[l]
if(n)var g=u?n(v,y,l,e,t,a):n(y,v,l,t,e,a)
if(void 0!==g){if(g)continue
d=!1
break}if(p){if(!Q(e,(function(t,e){if(!rt(p,e)&&(y===t||i(y,t,r,n,a)))return p.push(e)}))){d=!1
break}}else if(y!==v&&!i(y,v,r,n,a)){d=!1
break}}return a.delete(t),a.delete(e),d}function xe(t,e,r,n,i,a,u){switch(r){case M:if(t.byteLength!=e.byteLength||t.byteOffset!=e.byteOffset)return!1
t=t.buffer,e=e.buffer
case I:return!(t.byteLength!=e.byteLength||!a(new bt(t),new bt(e)))
case f:case l:case g:return Ne(+t,+e)
case d:return t.name==e.name&&t.message==e.message
case A:case E:return t==e+""
case v:var c=it
case x:var h=n&o
if(c||(c=st),t.size!=e.size&&!h)return!1
var p=u.get(t)
if(p)return p==e
n|=s,u.set(t,e)
var y=Ae(c(t),c(e),n,i,a,u)
return u.delete(t),y
case k:if(Ht)return Ht.call(t)==Ht.call(e)}return!1}function Ee(t,e,r,n,i,s){var a=r&o,u=ke(t),c=u.length
if(c!=ke(e).length&&!a)return!1
for(var h=c;h--;){var f=u[h]
if(!(a?f in e:dt.call(e,f)))return!1}var l=s.get(t)
if(l&&s.get(e))return l==e
var d=!0
s.set(t,e),s.set(e,t)
for(var p=a;++h<c;){var y=t[f=u[h]],v=e[f]
if(n)var g=a?n(v,y,f,e,t,s):n(y,v,f,t,e,s)
if(!(void 0===g?y===v||i(y,v,r,n,s):g)){d=!1
break}p||(p="constructor"==f)}if(d&&!p){var m=t.constructor,b=e.constructor
m==b||!("constructor"in t)||!("constructor"in e)||"function"==typeof m&&m instanceof m&&"function"==typeof b&&b instanceof b||(d=!1)}return s.delete(t),s.delete(e),d}function ke(t){return pe(t,Xe,Me)}function Se(t,e){var r=t.__data__
return Te(e)?r["string"==typeof e?"string":"hash"]:r.map}function Ce(t,e){var r=nt(t,e)
return be(r)?r:void 0}function Ie(t){var e=dt.call(t,At),r=t[At]
try{t[At]=void 0
var n=!0}catch(o){}var i=yt.call(t)
return n&&(e?t[At]=r:delete t[At]),i}Pt.prototype.clear=Ft,Pt.prototype.delete=zt,Pt.prototype.get=Vt,Pt.prototype.has=Dt,Pt.prototype.set=Kt,$t.prototype.clear=Yt,$t.prototype.delete=qt,$t.prototype.get=Xt,$t.prototype.has=Jt,$t.prototype.set=Zt,Gt.prototype.clear=Wt,Gt.prototype.delete=Qt,Gt.prototype.get=te,Gt.prototype.has=ee,Gt.prototype.set=re,ne.prototype.add=ne.prototype.push=ie,ne.prototype.has=oe,se.prototype.clear=ae,se.prototype.delete=ue,se.prototype.get=ce,se.prototype.has=he,se.prototype.set=fe
var Me=xt?function(t){return null==t?[]:(t=Object(t),G(xt(t),(function(e){return wt.call(t,e)})))}:Je,je=ye
function Be(t,e){return!!(e=null==e?a:e)&&("number"==typeof t||F.test(t))&&t>-1&&t%1==0&&t<e}function Te(t){var e=typeof t
return"string"==e||"number"==e||"symbol"==e||"boolean"==e?"__proto__"!==t:null===t}function Ue(t){return!!pt&&pt in t}function Le(t){var e=t&&t.constructor
return t===("function"==typeof e&&e.prototype||ht)}function Oe(t){return yt.call(t)}function Re(t){if(null!=t){try{return lt.call(t)}catch(e){}try{return t+""}catch(e){}}return""}function Ne(t,e){return t===e||t!=t&&e!=e}(St&&je(new St(new ArrayBuffer(1)))!=M||Ct&&je(new Ct)!=v||It&&je(It.resolve())!=w||Mt&&je(new Mt)!=x||jt&&je(new jt)!=C)&&(je=function(t){var e=ye(t),r=e==b?t.constructor:void 0,n=r?Re(r):""
if(n)switch(n){case Tt:return M
case Ut:return v
case Lt:return w
case Ot:return x
case Rt:return C}return e})
var He=ve(function(){return arguments}())?ve:function(t){return Ye(t)&&dt.call(t,"callee")&&!wt.call(t,"callee")},Pe=Array.isArray
function Fe(t){return null!=t&&Ke(t.length)&&!De(t)}var ze=Et||Ze
function Ve(t,e){return ge(t,e)}function De(t){if(!$e(t))return!1
var e=ye(t)
return e==p||e==y||e==h||e==_}function Ke(t){return"number"==typeof t&&t>-1&&t%1==0&&t<=a}function $e(t){var e=typeof t
return null!=t&&("object"==e||"function"==e)}function Ye(t){return null!=t&&"object"==typeof t}var qe=Z?et(Z):we
function Xe(t){return Fe(t)?le(t):_e(t)}function Je(){return[]}function Ze(){return!1}r.exports=Ve}).call(this)}).call(this,void 0!==e?e:"undefined"!=typeof self?self:"undefined"!=typeof window?window:{})},{}],49:[function(t,e,r){var n,i,o=e.exports={}
function s(){throw new Error("setTimeout has not been defined")}function a(){throw new Error("clearTimeout has not been defined")}function u(t){if(n===setTimeout)return setTimeout(t,0)
if((n===s||!n)&&setTimeout)return n=setTimeout,setTimeout(t,0)
try{return n(t,0)}catch(e){try{return n.call(null,t,0)}catch(e){return n.call(this,t,0)}}}function c(t){if(i===clearTimeout)return clearTimeout(t)
if((i===a||!i)&&clearTimeout)return i=clearTimeout,clearTimeout(t)
try{return i(t)}catch(e){try{return i.call(null,t)}catch(e){return i.call(this,t)}}}(function(){try{n="function"==typeof setTimeout?setTimeout:s}catch(t){n=s}try{i="function"==typeof clearTimeout?clearTimeout:a}catch(t){i=a}})()
var h,f=[],l=!1,d=-1
function p(){l&&h&&(l=!1,h.length?f=h.concat(f):d=-1,f.length&&y())}function y(){if(!l){var t=u(p)
l=!0
for(var e=f.length;e;){for(h=f,f=[];++d<e;)h&&h[d].run()
d=-1,e=f.length}h=null,l=!1,c(t)}}function v(t,e){this.fun=t,this.array=e}function g(){}o.nextTick=function(t){var e=new Array(arguments.length-1)
if(arguments.length>1)for(var r=1;r<arguments.length;r++)e[r-1]=arguments[r]
f.push(new v(t,e)),1!==f.length||l||u(y)},v.prototype.run=function(){this.fun.apply(null,this.array)},o.title="browser",o.browser=!0,o.env={},o.argv=[],o.version="",o.versions={},o.on=g,o.addListener=g,o.once=g,o.off=g,o.removeListener=g,o.removeAllListeners=g,o.emit=g,o.prependListener=g,o.prependOnceListener=g,o.listeners=function(t){return[]},o.binding=function(t){throw new Error("process.binding is not supported")},o.cwd=function(){return"/"},o.chdir=function(t){throw new Error("process.chdir is not supported")},o.umask=function(){return 0}},{}],50:[function(t,e,r){var n=t("cbor-js"),i=t("crc"),o=t("./crypto/base58"),s=t("./bip173_validator")
function a(t){try{var e=o.decode(t)
return n.decode(new Uint8Array(e).buffer)}catch(r){return null}}function u(t){var e=a(t)
if(!e||!Array.isArray(e)&&2!=e.length)return!1
var r=e[0],n=e[1]
return"number"==typeof n&&i.crc32(r)==n}function c(t,e,r){return s.isValidAddress(t,e,r)}e.exports={isValidAddress:function(t,e,r={}){return u(t)||c(t,e,r)}}},{"./bip173_validator":55,"./crypto/base58":58,"cbor-js":6,crc:19}],51:[function(t,e,r){const n=t("./crypto/utils"),i=4,o=58
e.exports={isValidAddress:function(t,e,r={}){return this.verifyChecksum(t)},verifyChecksum:function(t){if(t.length!==o)return!1
{const e=n.base32.b32decode(t),r=e.slice(0,e.length-i),o=n.byteArray2hexStr(e.slice(-4)).toString("HEX")
return n.sha512_256(n.byteArray2hexStr(r)).substr(2*-i)===o}}}},{"./crypto/utils":66}],52:[function(t,e,r){e.exports={isValidAddress:function(t){return!!/^0x[0-9a-fA-F]{64}$/.test(t)}}},{}],53:[function(t,e,r){const n=t("./crypto/base58")
e.exports={isValidAddress:function(t,e,r={}){try{if(!t||0==t.length)return!1
if(e.minLength&&t.length<e.minLength)return!1
if(e.maxLength&&t.length>e.maxLength)return!1
try{const e=n.decode(t)
if(!e||!e.length)return!1}catch(i){return!1}return!0}catch(i){return!1}}}},{"./crypto/base58":58}],54:[function(t,e,r){var n=t("./crypto/utils"),i=t("./crypto/bech32"),o=t("./bitcoin_validator")
function s(t,e,r){var o,s=r?r.networkType:"",a="bitcoincash",u=new RegExp(e.regexp),c=t.split(":")
if(1===c.length)o=t
else{if("bitcoincash"!==c[0])return!1
o=c[1]}if(!u.test(o))return!1
if(o.toLowerCase()!=o&&o.toUpperCase()!=o)return!1
var h=n.base32.b32decode(o)
"testnet"===s&&(a="bchtest")
try{if(i.verifyChecksum(a,h,i.encodings.BECH32))return!1}catch(f){return!1}return!0}e.exports={isValidAddress:function(t,e,r){return s(t,e,r)||o.isValidAddress(t,e,r)}}},{"./bitcoin_validator":56,"./crypto/bech32":59,"./crypto/utils":66}],55:[function(t,e,r){var n=t("./crypto/bech32")
e.exports={isValidAddress:function(t,e,r={}){const{networkType:i="prod"}=r,o=n.decode(t,n.encodings.BECH32)
if(!o)return!1
const s=o.hrp
let a
if("prod"===i||"testnet"===i)a=e.bech32Hrp[i]
else{if(!e.bech32Hrp)return!1
a=e.bech32Hrp.prod.concat(e.bech32Hrp.testnet)}return-1!==a.indexOf(s)}}},{"./crypto/bech32":59}],56:[function(t,e,r){(function(r){(function(){var n=t("./crypto/base58"),i=t("./crypto/segwit_addr"),o=t("./crypto/utils"),s="prod"
function a(t){try{return n.decode(t)}catch(e){return null}}function u(t,e){switch(t){case"blake256keccak256":var n=o.blake2b256(e)
return o.keccak256Checksum(r.from(n,"hex"))
case"blake256":return o.blake256Checksum(e)
case"keccak256":return o.keccak256Checksum(e)
default:return o.sha256Checksum(e)}}function c(t,e){var r=(e=e||{}).expectedLength||25,n=e.hashFunction||"sha256",i=a(t)
if(i){var s=i.length
return s!==r?null:!(e.regex&&!e.regex.test(t))&&(o.toHex(i.slice(s-4,s))===u(n,o.toHex(i.slice(0,s-4)))?o.toHex(i.slice(0,r-24)):null)}return null}function h(t,e,r){const{networkType:n=s}=r
var i,o=c(t,e)
if(o){if("prod"===n||"testnet"===n)i=e.addressTypes[n]
else{if(!e.addressTypes)return!1
i=e.addressTypes.prod.concat(e.addressTypes.testnet)}return i.indexOf(o)>=0}return!1}e.exports={isValidAddress:function(t,e,r={}){return h(t,e,r)||i.isValidAddress(t,e,r)}}}).call(this)}).call(this,t("buffer").Buffer)},{"./crypto/base58":58,"./crypto/segwit_addr":64,"./crypto/utils":66,buffer:4}],57:[function(t,e,r){var n="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567",i=function(t){var e=[],r=Math.floor(t.length/5),i=t.length%5
if(0!=i){for(var o=0;o<5-i;o++)t+="\0"
r+=1}for(o=0;o<r;o++)e.push(n.charAt(t.charCodeAt(5*o)>>3)),e.push(n.charAt((7&t.charCodeAt(5*o))<<2|t.charCodeAt(5*o+1)>>6)),e.push(n.charAt((63&t.charCodeAt(5*o+1))>>1)),e.push(n.charAt((1&t.charCodeAt(5*o+1))<<4|t.charCodeAt(5*o+2)>>4)),e.push(n.charAt((15&t.charCodeAt(5*o+2))<<1|t.charCodeAt(5*o+3)>>7)),e.push(n.charAt((127&t.charCodeAt(5*o+3))>>2)),e.push(n.charAt((3&t.charCodeAt(5*o+3))<<3|t.charCodeAt(5*o+4)>>5)),e.push(n.charAt(31&t.charCodeAt(5*o+4)))
var s=0
for(1==i?s=6:2==i?s=4:3==i?s=3:4==i&&(s=1),o=0;o<s;o++)e.pop()
for(o=0;o<s;o++)e.push("=")
return e.join("")},o=function(t){for(var e=new ArrayBuffer(5*t.length/8),r=new Uint8Array(e),i=0;i<t.length/8;i++){for(var o=[0,0,0,0,0,0,0,0],s=0;s<8;++s)o[s]=n.indexOf(t[8*i+s])
s=0,r[5*i+0]=o[s+0]<<3|o[s+1]>>2,r[5*i+1]=(3&o[s+1])<<6|o[s+2]<<1|o[s+3]>>4,r[5*i+2]=(15&o[s+3])<<4|o[s+4]>>1,r[5*i+3]=(1&o[s+4])<<7|o[s+5]<<2|o[s+6]>>3,r[5*i+4]=(7&o[s+6])<<5|o[s+7]}return r}
e.exports={b32decode:o,b32encode:i}},{}],58:[function(t,e,r){for(var n="123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz",i={},o=0;o<n.length;++o)i[n.charAt(o)]=o
var s=n.length
e.exports={decode:function(t){if(0===t.length)return[]
var e,r,n=[0]
for(e=0;e<t.length;++e){var o=t[e]
if(!(o in i))throw new Error("Non-base58 character")
for(r=0;r<n.length;++r)n[r]*=s
n[0]+=i[o]
var a=0
for(r=0;r<n.length;++r)n[r]+=a,a=n[r]>>8,n[r]&=255
for(;a;)n.push(255&a),a>>=8}for(e=0;"1"===t[e]&&e<t.length-1;++e)n.push(0)
return n.reverse()}}},{}],59:[function(t,e,r){var n="qpzry9x8gf2tvdw0s3jn54khce6mua7l",i=[996825010,642813549,513874426,1027748829,705979059]
const o={BECH32:"bech32",BECH32M:"bech32m"}
function s(t){return t==o.BECH32?1:t==o.BECH32M?734539939:null}function a(t){for(var e=1,r=0;r<t.length;++r){var n=e>>25
e=(33554431&e)<<5^t[r]
for(var o=0;o<5;++o)n>>o&1&&(e^=i[o])}return e}function u(t){var e,r=[]
for(e=0;e<t.length;++e)r.push(t.charCodeAt(e)>>5)
for(r.push(0),e=0;e<t.length;++e)r.push(31&t.charCodeAt(e))
return r}function c(t,e,r){return a(u(t).concat(e))===s(r)}function h(t,e,r){for(var n=a(u(t).concat(e).concat([0,0,0,0,0,0]))^s(r),i=[],o=0;o<6;++o)i.push(n>>5*(5-o)&31)
return i}function f(t,e,r){for(var i=e.concat(h(t,e,r)),o=t+"1",s=0;s<i.length;++s)o+=n.charAt(i[s])
return o}function l(t,e){var r,i=!1,o=!1
for(r=0;r<t.length;++r){if(t.charCodeAt(r)<33||t.charCodeAt(r)>126)return null
t.charCodeAt(r)>=97&&t.charCodeAt(r)<=122&&(i=!0),t.charCodeAt(r)>=65&&t.charCodeAt(r)<=90&&(o=!0)}if(i&&o)return null
var s=(t=t.toLowerCase()).lastIndexOf("1")
if(s<1||s+7>t.length||t.length>110)return null
var a=t.substring(0,s),u=[]
for(r=s+1;r<t.length;++r){var h=n.indexOf(t.charAt(r))
if(-1===h)return null
u.push(h)}return c(a,u,e)?{hrp:a,data:u.slice(0,u.length-6)}:null}e.exports={decode:l,encode:f,encodings:o,verifyChecksum:c}},{}],60:[function(t,e,r){(function(t){var e={}
function r(t,n,i){if(i!==e)return t instanceof r?t:void 0===t?o:r.parse(t)
for(t=t||[];t.length&&!t[t.length-1];)--t.length
this._d=t,this._s=t.length?n||1:0}r._construct=function(t,n){return new r(t,n,e)}
var n=1e7,i=7
r.base=n,r.base_log10=i
var o=new r([],0,e)
r.ZERO=o
var s=new r([1],1,e)
r.ONE=s
var a=new r(s._d,-1,e)
r.M_ONE=a,r._0=o,r._1=s,r.small=[o,s,new r([2],1,e),new r([3],1,e),new r([4],1,e),new r([5],1,e),new r([6],1,e),new r([7],1,e),new r([8],1,e),new r([9],1,e),new r([10],1,e),new r([11],1,e),new r([12],1,e),new r([13],1,e),new r([14],1,e),new r([15],1,e),new r([16],1,e),new r([17],1,e),new r([18],1,e),new r([19],1,e),new r([20],1,e),new r([21],1,e),new r([22],1,e),new r([23],1,e),new r([24],1,e),new r([25],1,e),new r([26],1,e),new r([27],1,e),new r([28],1,e),new r([29],1,e),new r([30],1,e),new r([31],1,e),new r([32],1,e),new r([33],1,e),new r([34],1,e),new r([35],1,e),new r([36],1,e)],r.digits="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""),r.prototype.toString=function(t){if((t=+t||10)<2||t>36)throw new Error("illegal radix "+t+".")
if(0===this._s)return"0"
if(10===t){var e=this._s<0?"-":""
e+=this._d[this._d.length-1].toString()
for(var n=this._d.length-2;n>=0;n--){for(var o=this._d[n].toString();o.length<i;)o="0"+o
e+=o}return e}var s=r.digits
t=r.small[t]
for(var a,u=this._s,c=this.abs(),h=[];0!==c._s;){var f=c.divRem(t)
c=f[0],a=f[1],h.push(s[a.valueOf()])}return(u<0?"-":"")+h.reverse().join("")},r.radixRegex=[/^$/,/^$/,/^[01]*$/,/^[012]*$/,/^[0-3]*$/,/^[0-4]*$/,/^[0-5]*$/,/^[0-6]*$/,/^[0-7]*$/,/^[0-8]*$/,/^[0-9]*$/,/^[0-9aA]*$/,/^[0-9abAB]*$/,/^[0-9abcABC]*$/,/^[0-9a-dA-D]*$/,/^[0-9a-eA-E]*$/,/^[0-9a-fA-F]*$/,/^[0-9a-gA-G]*$/,/^[0-9a-hA-H]*$/,/^[0-9a-iA-I]*$/,/^[0-9a-jA-J]*$/,/^[0-9a-kA-K]*$/,/^[0-9a-lA-L]*$/,/^[0-9a-mA-M]*$/,/^[0-9a-nA-N]*$/,/^[0-9a-oA-O]*$/,/^[0-9a-pA-P]*$/,/^[0-9a-qA-Q]*$/,/^[0-9a-rA-R]*$/,/^[0-9a-sA-S]*$/,/^[0-9a-tA-T]*$/,/^[0-9a-uA-U]*$/,/^[0-9a-vA-V]*$/,/^[0-9a-wA-W]*$/,/^[0-9a-xA-X]*$/,/^[0-9a-yA-Y]*$/,/^[0-9a-zA-Z]*$/],r.parse=function(t,n){function s(t){return(t=t.replace(/\s*[*xX]\s*10\s*(\^|\*\*)\s*/,"e")).replace(/^([+\-])?(\d+)\.?(\d*)[eE]([+\-]?\d+)$/,(function(t,e,r,n,i){var o=(i=+i)<0,s=r.length+i
t=(o?r:n).length,i=(i=Math.abs(i))>=t?i-t+o:0
var a=new Array(i+1).join("0"),u=r+n
return(e||"")+(o?u=a+u:u+=a).substr(0,s+=o?a.length:0)+(s<u.length?"."+u.substr(s):"")}))}var a
t=t.toString(),void 0!==n&&10!=+n||(t=s(t)),a=void 0===n?"0[xcb]":16==n?"0x":8==n?"0c":2==n?"0b":""
var u=new RegExp("^([+\\-]?)("+a+")?([0-9a-z]*)(?:\\.\\d*)?$","i").exec(t)
if(u){var c=u[1]||"+",h=u[2]||"",f=u[3]||""
if(void 0===n)n="0x"===h||"0X"===h?16:"0c"===h||"0C"===h?8:"0b"===h||"0B"===h?2:10
else if(n<2||n>36)throw new Error("Illegal radix "+n+".")
if(n=+n,!r.radixRegex[n].test(f))throw new Error("Bad digit for radix "+n)
if(0===(f=f.replace(/^0+/,"").split("")).length)return o
if(c="-"===c?-1:1,10==n){for(var l=[];f.length>=i;)l.push(parseInt(f.splice(f.length-r.base_log10,r.base_log10).join(""),10))
return l.push(parseInt(f.join(""),10)),new r(l,c,e)}l=o,n=r.small[n]
for(var d=r.small,p=0;p<f.length;p++)l=l.multiply(n).add(d[parseInt(f[p],36)])
return new r(l._d,c,e)}throw new Error("Invalid BigInteger format: "+t)},r.prototype.add=function(t){if(0===this._s)return r(t)
if(0===(t=r(t))._s)return this
if(this._s!==t._s)return t=t.negate(),this.subtract(t)
for(var i,o=this._d,s=t._d,a=o.length,u=s.length,c=new Array(Math.max(a,u)+1),h=Math.min(a,u),f=0,l=0;l<h;l++)i=o[l]+s[l]+f,c[l]=i%n,f=i/n|0
for(u>a&&(o=s,a=u),l=h;f&&l<a;l++)i=o[l]+f,c[l]=i%n,f=i/n|0
for(f&&(c[l]=f);l<a;l++)c[l]=o[l]
return new r(c,this._s,e)},r.prototype.negate=function(){return new r(this._d,0|-this._s,e)},r.prototype.abs=function(){return this._s<0?this.negate():this},r.prototype.subtract=function(t){if(0===this._s)return r(t).negate()
if(0===(t=r(t))._s)return this
if(this._s!==t._s)return t=t.negate(),this.add(t)
var i=this
this._s<0&&(i=new r(t._d,1,e),t=new r(this._d,1,e))
var s=i.compareAbs(t)
if(0===s)return o
if(s<0){var a=t
t=i,i=a}var u,c,h=i._d,f=t._d,l=h.length,d=f.length,p=new Array(l),y=0
for(u=0;u<d;u++)(c=h[u]-y-f[u])<0?(c+=n,y=1):y=0,p[u]=c
for(u=d;u<l;u++){if(!((c=h[u]-y)<0)){p[u++]=c
break}c+=n,p[u]=c}for(;u<l;u++)p[u]=h[u]
return new r(p,s,e)},function(){function t(t,i){for(var o=t._d,s=o.slice(),a=0;;){var u=(o[a]||0)+1
if(s[a]=u%n,u<=n-1)break;++a}return new r(s,i,e)}function i(t,i){for(var o=t._d,s=o.slice(),a=0;;){var u=(o[a]||0)-1
if(!(u<0)){s[a]=u
break}s[a]=u+n,++a}return new r(s,i,e)}r.prototype.next=function(){switch(this._s){case 0:return s
case-1:return i(this,-1)
default:return t(this,1)}},r.prototype.prev=function(){switch(this._s){case 0:return a
case-1:return t(this,-1)
default:return i(this,1)}}}(),r.prototype.compareAbs=function(t){if(this===t)return 0
if(!(t instanceof r)){if(!isFinite(t))return isNaN(t)?t:-1
t=r(t)}if(0===this._s)return 0!==t._s?-1:0
if(0===t._s)return 1
var e=this._d.length,n=t._d.length
if(e<n)return-1
if(e>n)return 1
for(var i=this._d,o=t._d,s=e-1;s>=0;s--)if(i[s]!==o[s])return i[s]<o[s]?-1:1
return 0},r.prototype.compare=function(t){return this===t?0:(t=r(t),0===this._s?-t._s:this._s===t._s?this.compareAbs(t)*this._s:this._s)},r.prototype.isUnit=function(){return this===s||this===a||1===this._d.length&&1===this._d[0]},r.prototype.multiply=function(t){if(0===this._s)return o
if(0===(t=r(t))._s)return o
if(this.isUnit())return this._s<0?t.negate():t
if(t.isUnit())return t._s<0?this.negate():this
if(this===t)return this.square()
var i,s=this._d.length>=t._d.length,a=(s?this:t)._d,u=(s?t:this)._d,c=a.length,h=u.length,f=c+h,l=new Array(f)
for(i=0;i<f;i++)l[i]=0
for(i=0;i<h;i++){for(var d,p=0,y=u[i],v=c+i,g=i;g<v;g++)p=(d=l[g]+y*a[g-i]+p)/n|0,l[g]=d%n|0
p&&(p=(d=l[g]+p)/n|0,l[g]=d%n)}return new r(l,this._s*t._s,e)},r.prototype.multiplySingleDigit=function(t){if(0===t||0===this._s)return o
if(1===t)return this
var i
if(1===this._d.length)return new r((i=this._d[0]*t)>=n?[i%n|0,i/n|0]:[i],1,e)
if(2===t)return this.add(this)
if(this.isUnit())return new r([t],1,e)
for(var s=this._d,a=s.length,u=a+1,c=new Array(u),h=0;h<u;h++)c[h]=0
for(var f=0,l=0;l<a;l++)f=(i=t*s[l]+f)/n|0,c[l]=i%n|0
return f&&(c[l]=f),new r(c,1,e)},r.prototype.square=function(){if(0===this._s)return o
if(this.isUnit())return s
var t,i,a,u,c=this._d,h=c.length,f=new Array(h+h+1)
for(u=0;u<h;u++)a=2*u,i=(t=c[u]*c[u])/n|0,f[a]=t%n,f[a+1]=i
for(u=0;u<h;u++){i=0,a=2*u+1
for(var l=u+1;l<h;l++,a++)i=(t=c[l]*c[u]*2+f[a]+i)/n|0,f[a]=t%n
var d=i+f[a=h+u]
i=d/n|0,f[a]=d%n,f[a+1]+=i}return new r(f,1,e)},r.prototype.quotient=function(t){return this.divRem(t)[0]},r.prototype.divide=r.prototype.quotient,r.prototype.remainder=function(t){return this.divRem(t)[1]},r.prototype.divRem=function(t){if(0===(t=r(t))._s)throw new Error("Divide by zero")
if(0===this._s)return[o,o]
if(1===t._d.length)return this.divRemSmall(t._s*t._d[0])
switch(this.compareAbs(t)){case 0:return[this._s===t._s?s:a,o]
case-1:return[o,this]}for(var i,u=this._s*t._s,c=t.abs(),h=this._d,f=h.length,l=(t._d.length,[]),d=new r([],0,e);f;)if(d._d.unshift(h[--f]),(d=new r(d._d,1,e)).compareAbs(t)<0)l.push(0)
else{if(0===d._s)i=0
else{var p=d._d.length,y=c._d.length,v=d._d[p-1]*n+d._d[p-2],g=c._d[y-1]*n+c._d[y-2]
d._d.length>c._d.length&&(v=(v+1)*n),i=Math.ceil(v/g)}do{var m=c.multiplySingleDigit(i)
if(m.compareAbs(d)<=0)break
i--}while(i)
if(l.push(i),i){var b=d.subtract(m)
d._d=b._d.slice()}}return[new r(l.reverse(),u,e),new r(d._d,this._s,e)]},r.prototype.divRemSmall=function(t){var i
if(0==(t=+t))throw new Error("Divide by zero")
var s=t<0?-1:1,a=this._s*s
if((t=Math.abs(t))<1||t>=n)throw new Error("Argument out of range")
if(0===this._s)return[o,o]
if(1===t||-1===t)return[1===a?this.abs():new r(this._d,a,e),o]
if(1===this._d.length){var u=new r([this._d[0]/t|0],1,e)
return i=new r([this._d[0]%t|0],1,e),a<0&&(u=u.negate()),this._s<0&&(i=i.negate()),[u,i]}for(var c,h=this._d.slice(),f=new Array(h.length),l=0,d=0,p=0;h.length;)(l=l*n+h[h.length-1])<t?(f[p++]=0,h.pop(),d=n*d+l):(d=l-t*(c=0===l?0:l/t|0),f[p++]=c,c?(h.pop(),l=d):h.pop())
return i=new r([d],1,e),this._s<0&&(i=i.negate()),[new r(f.reverse(),a,e),i]},r.prototype.isEven=function(){var t=this._d
return 0===this._s||0===t.length||t[0]%2==0},r.prototype.isOdd=function(){return!this.isEven()},r.prototype.sign=function(){return this._s},r.prototype.isPositive=function(){return this._s>0},r.prototype.isNegative=function(){return this._s<0},r.prototype.isZero=function(){return 0===this._s}
r.prototype.exp10=function(t){if(0==(t=+t))return this
if(Math.abs(t)>Number(u))throw new Error("exponent too large in BigInteger.exp10")
if(0===this._s)return o
if(t>0){for(var n=new r(this._d.slice(),this._s,e);t>=i;t-=i)n._d.unshift(0)
return 0==t?n:(n._s=1,n=n.multiplySingleDigit(Math.pow(10,t)),this._s<0?n.negate():n)}if(-t>=this._d.length*i)return o
for(n=new r(this._d.slice(),this._s,e),t=-t;t>=i;t-=i)n._d.shift()
return 0==t?n:n.divRemSmall(Math.pow(10,t))[0]},r.prototype.pow=function(t){if(this.isUnit())return this._s>0||r(t).isOdd()?this:this.negate()
if(0===(t=r(t))._s)return s
if(t._s<0){if(0===this._s)throw new Error("Divide by zero")
return o}if(0===this._s)return o
if(t.isUnit())return this
if(t.compareAbs(u)>0)throw new Error("exponent too large in BigInteger.pow")
for(var e=this,n=s,i=r.small[2];t.isPositive();){if(t.isOdd()&&(n=n.multiply(e),t.isUnit()))return n
e=e.square(),t=t.quotient(i)}return n},r.prototype.modPow=function(t,e){for(var n=s,i=this;t.isPositive();)t.isOdd()&&(n=n.multiply(i).remainder(e)),(t=t.quotient(r.small[2])).isPositive()&&(i=i.square().remainder(e))
return n},r.prototype.log=function(){switch(this._s){case 0:return-1/0
case-1:return NaN}var t=this._d.length
if(t*i<30)return Math.log(this.valueOf())
var o=Math.ceil(30/i),s=this._d.slice(t-o)
return Math.log(new r(s,1,e).valueOf())+(t-o)*Math.log(n)},r.prototype.valueOf=function(){return parseInt(this.toString(),10)},r.prototype.toJSValue=function(){return parseInt(this.toString(),10)},r.prototype.lowVal=function(){return this._d[0]||0}
var u=r(2147483647)
r.MAX_EXP=u,function(){function t(t){return function(e){return t.call(r(e))}}function e(t){return function(e,n){return t.call(r(e),r(n))}}function n(t){return function(e,n,i){return t.call(r(e),r(n),r(i))}}(function(){var i,o,s="toJSValue,isEven,isOdd,sign,isZero,isNegative,abs,isUnit,square,negate,isPositive,toString,next,prev,log".split(","),a="compare,remainder,divRem,subtract,add,quotient,divide,multiply,pow,compareAbs".split(","),u=["modPow"]
for(i=0;i<s.length;i++)r[o=s[i]]=t(r.prototype[o])
for(i=0;i<a.length;i++)r[o=a[i]]=e(r.prototype[o])
for(i=0;i<u.length;i++)r[o=u[i]]=n(r.prototype[o])
r.exp10=function(t,e){return r(t).exp10(e)}})()}(),t.JSBigInt=r})(void 0!==r?r:this)},{}],61:[function(t,r,n){(function(e,n){(function(){e.Buffer||(e.Buffer=t("buffer").Buffer),u.sigma=[[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[14,10,4,8,9,15,13,6,1,12,0,2,11,7,5,3],[11,8,12,0,5,2,15,13,10,14,3,6,7,1,9,4],[7,9,3,1,13,12,11,14,2,6,5,10,4,0,15,8],[9,0,5,7,2,4,10,15,14,1,11,12,6,8,3,13],[2,12,6,10,0,11,8,3,4,13,7,5,15,14,1,9],[12,5,1,15,14,13,4,10,0,7,6,3,9,2,8,11],[13,11,7,14,12,1,3,9,5,0,15,4,8,6,2,10],[6,15,14,9,11,3,0,8,12,2,13,7,1,4,10,5],[10,2,8,4,7,6,1,5,15,11,9,14,3,12,13,0],[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[14,10,4,8,9,15,13,6,1,12,0,2,11,7,5,3],[11,8,12,0,5,2,15,13,10,14,3,6,7,1,9,4],[7,9,3,1,13,12,11,14,2,6,5,10,4,0,15,8],[9,0,5,7,2,4,10,15,14,1,11,12,6,8,3,13],[2,12,6,10,0,11,8,3,4,13,7,5,15,14,1,9]],u.u256=[608135816,2242054355,320440878,57701188,2752067618,698298832,137296536,3964562569,1160258022,953160567,3193202383,887688300,3232508343,3380367581,1065670069,3041331479],u.padding=n.from([128,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]),u.prototype._length_carry=function(t){for(var e=0;e<t.length&&!(t[e]<4294967296);++e)t[e]-=4294967296,t[e+1]+=1},u.prototype.update=function(t,e){t=n.from(t,e)
for(var r=this._block,i=0;this._blockOffset+t.length-i>=r.length;){for(var o=this._blockOffset;o<r.length;)r[o++]=t[i++]
this._length[0]+=8*r.length,this._length_carry(this._length),this._compress(),this._blockOffset=0}for(;i<t.length;)r[this._blockOffset++]=t[i++]
return this}
var i=n.from([1]),o=n.from([129])
function s(t,e){return(t<<32-e|t>>>e)>>>0}function a(t,e,r,n,i,o,a,c){var h=u.sigma,f=u.u256
t[n]=t[n]+((e[h[r][c]]^f[h[r][c+1]])>>>0)+t[i]>>>0,t[a]=s(t[a]^t[n],16),t[o]=t[o]+t[a]>>>0,t[i]=s(t[i]^t[o],12),t[n]=t[n]+((e[h[r][c+1]]^f[h[r][c]])>>>0)+t[i]>>>0,t[a]=s(t[a]^t[n],8),t[o]=t[o]+t[a]>>>0,t[i]=s(t[i]^t[o],7)}function u(){this._h=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],this._s=[0,0,0,0],this._block=n.allocUnsafe(64),this._blockOffset=0,this._length=[0,0],this._nullt=!1,this._zo=i,this._oo=o}u.prototype._compress=function(){var t,e=u.u256,r=new Array(16),n=new Array(16)
for(t=0;t<16;++t)n[t]=this._block.readUInt32BE(4*t)
for(t=0;t<8;++t)r[t]=this._h[t]>>>0
for(t=8;t<12;++t)r[t]=(this._s[t-8]^e[t-8])>>>0
for(t=12;t<16;++t)r[t]=e[t-8]
for(this._nullt||(r[12]=(r[12]^this._length[0])>>>0,r[13]=(r[13]^this._length[0])>>>0,r[14]=(r[14]^this._length[1])>>>0,r[15]=(r[15]^this._length[1])>>>0),t=0;t<14;++t)a(r,n,t,0,4,8,12,0),a(r,n,t,1,5,9,13,2),a(r,n,t,2,6,10,14,4),a(r,n,t,3,7,11,15,6),a(r,n,t,0,5,10,15,8),a(r,n,t,1,6,11,12,10),a(r,n,t,2,7,8,13,12),a(r,n,t,3,4,9,14,14)
for(t=0;t<16;++t)this._h[t%8]=(this._h[t%8]^r[t])>>>0
for(t=0;t<8;++t)this._h[t]=(this._h[t]^this._s[t%4])>>>0},u.prototype._padding=function(){var t=this._length[0]+8*this._blockOffset,e=this._length[1]
t>=4294967296&&(t-=4294967296,e+=1)
var r=n.allocUnsafe(8)
r.writeUInt32BE(e,0),r.writeUInt32BE(t,4),55===this._blockOffset?(this._length[0]-=8,this.update(this._oo)):(this._blockOffset<55?(0===this._blockOffset&&(this._nullt=!0),this._length[0]-=8*(55-this._blockOffset),this.update(u.padding.slice(0,55-this._blockOffset))):(this._length[0]-=8*(64-this._blockOffset),this.update(u.padding.slice(0,64-this._blockOffset)),this._length[0]-=440,this.update(u.padding.slice(1,56)),this._nullt=!0),this.update(this._zo),this._length[0]-=8),this._length[0]-=64,this.update(r)},u.prototype.digest=function(t){this._padding()
for(var e=n.allocUnsafe(32),r=0;r<8;++r)e.writeUInt32BE(this._h[r],4*r)
return e.toString(t)},r.exports=u}).call(this)}).call(this,void 0!==e?e:"undefined"!=typeof self?self:"undefined"!=typeof window?window:{},t("buffer").Buffer)},{buffer:4}],62:[function(t,e,r){function n(t,e,r){var n=t[e]+t[r],i=t[e+1]+t[r+1]
n>=4294967296&&i++,t[e]=n,t[e+1]=i}function i(t,e,r,n){var i=t[e]+r
r<0&&(i+=4294967296)
var o=t[e+1]+n
i>=4294967296&&o++,t[e]=i,t[e+1]=o}function o(t,e){return t[e]^t[e+1]<<8^t[e+2]<<16^t[e+3]<<24}function s(t,e,r,o,s,a){var u=h[s],f=h[s+1],l=h[a],d=h[a+1]
n(c,t,e),i(c,t,u,f)
var p=c[o]^c[t],y=c[o+1]^c[t+1]
c[o]=y,c[o+1]=p,n(c,r,o),p=c[e]^c[r],y=c[e+1]^c[r+1],c[e]=p>>>24^y<<8,c[e+1]=y>>>24^p<<8,n(c,t,e),i(c,t,l,d),p=c[o]^c[t],y=c[o+1]^c[t+1],c[o]=p>>>16^y<<16,c[o+1]=y>>>16^p<<16,n(c,r,o),p=c[e]^c[r],y=c[e+1]^c[r+1],c[e]=y>>>31^p<<1,c[e+1]=p>>>31^y<<1}var a=new Uint32Array([4089235720,1779033703,2227873595,3144134277,4271175723,1013904242,1595750129,2773480762,2917565137,1359893119,725511199,2600822924,4215389547,528734635,327033209,1541459225]),u=new Uint8Array([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,14,10,4,8,9,15,13,6,1,12,0,2,11,7,5,3,11,8,12,0,5,2,15,13,10,14,3,6,7,1,9,4,7,9,3,1,13,12,11,14,2,6,5,10,4,0,15,8,9,0,5,7,2,4,10,15,14,1,11,12,6,8,3,13,2,12,6,10,0,11,8,3,4,13,7,5,15,14,1,9,12,5,1,15,14,13,4,10,0,7,6,3,9,2,8,11,13,11,7,14,12,1,3,9,5,0,15,4,8,6,2,10,6,15,14,9,11,3,0,8,12,2,13,7,1,4,10,5,10,2,8,4,7,6,1,5,15,11,9,14,3,12,13,0,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,14,10,4,8,9,15,13,6,1,12,0,2,11,7,5,3].map((function(t){return 2*t}))),c=new Uint32Array(32),h=new Uint32Array(32)
function f(t,e){var r=0
for(r=0;r<16;r++)c[r]=t.h[r],c[r+16]=a[r]
for(c[24]=c[24]^t.t,c[25]=c[25]^t.t/4294967296,e&&(c[28]=~c[28],c[29]=~c[29]),r=0;r<32;r++)h[r]=o(t.b,4*r)
for(r=0;r<12;r++)s(0,8,16,24,u[16*r+0],u[16*r+1]),s(2,10,18,26,u[16*r+2],u[16*r+3]),s(4,12,20,28,u[16*r+4],u[16*r+5]),s(6,14,22,30,u[16*r+6],u[16*r+7]),s(0,10,20,30,u[16*r+8],u[16*r+9]),s(2,12,22,24,u[16*r+10],u[16*r+11]),s(4,14,16,26,u[16*r+12],u[16*r+13]),s(6,8,18,28,u[16*r+14],u[16*r+15])
for(r=0;r<16;r++)t.h[r]=t.h[r]^c[r]^c[r+16]}var l=new Uint8Array([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0])
function d(t,e,r,n){l.fill(0),this.b=new Uint8Array(128),this.h=new Uint32Array(16),this.t=0,this.c=0,this.outlen=t,l[0]=t,e&&(l[1]=e.length),l[2]=1,l[3]=1,r&&l.set(r,32),n&&l.set(n,48)
for(var i=0;i<16;i++)this.h[i]=a[i]^o(l,4*i)
e&&(p(this,e),this.c=128)}function p(t,e){for(var r=0;r<e.length;r++)128===t.c&&(t.t+=t.c,f(t,!1),t.c=0),t.b[t.c++]=e[r]}function y(t,e){for(t.t+=t.c;t.c<128;)t.b[t.c++]=0
f(t,!0)
for(var r=0;r<t.outlen;r++)e[r]=t.h[r>>2]>>8*(3&r)
return e}function v(t){for(var e="",r=0;r<t.length;r++)e+=g(t[r])
return e}function g(t){return t<16?"0"+t.toString(16):t.toString(16)}d.prototype.update=function(t){return p(this,t),this},d.prototype.digest=function(t){var e=t&&"binary"!==t&&"hex"!==t?t:new Uint8Array(this.outlen)
return y(this,e),"hex"===t?v(e):e},d.prototype.final=d.prototype.digest,e.exports=d},{}],63:[function(t,e,r){var n=t("./biginteger").JSBigInt,i=function(){for(var t={},e="123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz",r=[],i=0;i<e.length;i++)r.push(e.charCodeAt(i))
var o=[0,2,3,5,6,7,9,10,11],s=r.length,a=8,u=11,c=new n(2).pow(64)
function h(t){if(t.length%2!=0)throw"Hex string has invalid length!"
for(var e=new Uint8Array(t.length/2),r=0;r<t.length/2;++r)e[r]=parseInt(t.slice(2*r,2*r+2),16)
return e}function f(t){for(var e=[],r=0;r<t.length;++r)e.push(("0"+t[r].toString(16)).slice(-2))
return e.join("")}function l(t){for(var e=new Uint8Array(t.length),r=0;r<t.length;r++)e[r]=t.charCodeAt(r)
return e}function d(t){for(var e=[],r=0;r<t.length;r++)e.push(String.fromCharCode(t[r]))
return e.join("")}function p(t){if(t.length<1||t.length>8)throw"Invalid input length"
var e=n.ZERO,r=new n(2).pow(8),i=0
switch(9-t.length){case 1:e=e.add(t[i++])
case 2:e=e.multiply(r).add(t[i++])
case 3:e=e.multiply(r).add(t[i++])
case 4:e=e.multiply(r).add(t[i++])
case 5:e=e.multiply(r).add(t[i++])
case 6:e=e.multiply(r).add(t[i++])
case 7:e=e.multiply(r).add(t[i++])
case 8:e=e.multiply(r).add(t[i++])
break
default:throw"Impossible condition"}return e}function y(t,e){var r=new Uint8Array(e)
if(e<1||e>8)throw"Invalid input length"
for(var i=new n(2).pow(8),o=e-1;o>=0;o--)r[o]=t.remainder(i).toJSValue(),t=t.divide(i)
return r}return t.encode_block=function(t,e,n){if(t.length<1||t.length>u)throw"Invalid block length: "+t.length
for(var i=p(t),a=o[t.length]-1;1===i.compare(0);){var c=i.divRem(s),h=c[1]
i=c[0],e[n+a]=r[h.toJSValue()],a--}return e},t.encode=function(e){var n=h(e)
if(0===n.length)return""
var i,s=Math.floor(n.length/a),c=n.length%a,f=s*u+o[c],l=new Uint8Array(f)
for(i=0;i<f;++i)l[i]=r[0]
for(i=0;i<s;i++)l=t.encode_block(n.subarray(i*a,i*a+a),l,i*u)
return c>0&&(l=t.encode_block(n.subarray(s*a,s*a+c),l,s*u)),d(l)},t.decode_block=function(t,e,i){if(t.length<1||t.length>u)throw"Invalid block length: "+t.length
var h=o.indexOf(t.length)
if(h<=0)throw"Invalid block size"
for(var f=new n(0),l=new n(1),d=t.length-1;d>=0;d--){var p=r.indexOf(t[d])
if(p<0)throw"Invalid symbol"
var v=l.multiply(p).add(f)
if(1===v.compare(c))throw"Overflow"
f=v,l=l.multiply(s)}if(h<a&&new n(2).pow(8*h).compare(f)<=0)throw"Overflow 2"
return e.set(y(f,h),i),e},t.decode=function(e){if(0===(e=l(e)).length)return""
var r=Math.floor(e.length/u),n=e.length%u,i=o.indexOf(n)
if(i<0)throw"Invalid encoded length"
for(var s=new Uint8Array(r*a+i),c=0;c<r;c++)s=t.decode_block(e.subarray(c*u,c*u+u),s,c*a)
return n>0&&(s=t.decode_block(e.subarray(r*u,r*u+n),s,r*a)),f(s)},t}()
e.exports=i},{"./biginteger":60}],64:[function(t,e,r){var n=t("./bech32")
function i(t,e,r,n){for(var i=0,o=0,s=[],a=(1<<r)-1,u=0;u<t.length;++u){var c=t[u]
if(c<0||c>>e!=0)return null
for(i=i<<e|c,o+=e;o>=r;)o-=r,s.push(i>>o&a)}if(n)o>0&&s.push(i<<r-o&a)
else if(o>=e||i<<r-o&a)return null
return s}function o(t,e){var r=!1,o=n.decode(e,n.encodings.BECH32)
if(null===o&&(o=n.decode(e,n.encodings.BECH32M),r=!0),null===o||o.hrp!==t||o.data.length<1||o.data[0]>16)return null
var s=i(o.data.slice(1),5,8,!1)
return null===s||s.length<2||s.length>40||0===o.data[0]&&20!==s.length&&32!==s.length||0===o.data[0]&&r?null:0===o.data[0]||r?{version:o.data[0],program:s}:null}function s(t,e,r){var s=n.encodings.BECH32
e>0&&(s=n.encodings.BECH32M)
var a=n.encode(t,[e].concat(i(r,8,5,!0)),s)
return null===o(t,a)?null:a}var a="prod"
function u(t,e,r={}){if(!e.bech32Hrp||0===e.bech32Hrp.length)return!1
const{networkType:n=a}=r
var i
if("prod"===n||"testnet"===n)i=e.bech32Hrp[n]
else{if(!e.bech32Hrp)return!1
i=e.bech32Hrp.prod.concat(e.bech32Hrp.testnet)}for(var u of i){var c=o(u,t)
if(c)return s(u,c.version,c.program)===t.toLowerCase()}return!1}e.exports={encode:s,decode:o,isValidAddress:u}},{"./bech32":59}],65:[function(t,r,n){(function(t,e){(function(){var n="input is invalid type",i="object"==typeof window,o=i?window:{}
o.JS_SHA3_NO_WINDOW&&(i=!1)
var s=!i&&"object"==typeof self
!o.JS_SHA3_NO_NODE_JS&&"object"==typeof t&&t.versions&&t.versions.node?o=e:s&&(o=self)
var a=!o.JS_SHA3_NO_ARRAY_BUFFER&&"undefined"!=typeof ArrayBuffer,u="0123456789abcdef".split(""),c=[31,7936,2031616,520093696],h=[4,1024,262144,67108864],f=[1,256,65536,16777216],l=[6,1536,393216,100663296],d=[0,8,16,24],p=[1,0,32898,0,32906,2147483648,2147516416,2147483648,32907,0,2147483649,0,2147516545,2147483648,32777,2147483648,138,0,136,0,2147516425,0,2147483658,0,2147516555,0,139,2147483648,32905,2147483648,32771,2147483648,32770,2147483648,128,2147483648,32778,0,2147483658,2147483648,2147516545,2147483648,32896,2147483648,2147483649,0,2147516424,2147483648],y=[224,256,384,512],v=[128,256],g=["hex","buffer","arrayBuffer","array","digest"],m={128:168,256:136}
!o.JS_SHA3_NO_NODE_JS&&Array.isArray||(Array.isArray=function(t){return"[object Array]"===Object.prototype.toString.call(t)}),!a||!o.JS_SHA3_NO_ARRAY_BUFFER_IS_VIEW&&ArrayBuffer.isView||(ArrayBuffer.isView=function(t){return"object"==typeof t&&t.buffer&&t.buffer.constructor===ArrayBuffer})
for(var b=function(t,e,r){return function(n){return new R(t,e,t).update(n)[r]()}},w=function(t,e,r){return function(n,i){return new R(t,e,i).update(n)[r]()}},_=function(t,e,r){return function(e,n,i,o){return M["cshake"+t].update(e,n,i,o)[r]()}},A=function(t,e,r){return function(e,n,i,o){return M["kmac"+t].update(e,n,i,o)[r]()}},x=function(t,e,r,n){for(var i=0;i<g.length;++i){var o=g[i]
t[o]=e(r,n,o)}return t},E=function(t,e){var r=b(t,e,"hex")
return r.create=function(){return new R(t,e,t)},r.update=function(t){return r.create().update(t)},x(r,b,t,e)},k=function(t,e){var r=w(t,e,"hex")
return r.create=function(r){return new R(t,e,r)},r.update=function(t,e){return r.create(e).update(t)},x(r,w,t,e)},S=function(t,e){var r=m[t],n=_(t,e,"hex")
return n.create=function(n,i,o){return i||o?new R(t,e,n).bytepad([i,o],r):M["shake"+t].create(n)},n.update=function(t,e,r,i){return n.create(e,r,i).update(t)},x(n,_,t,e)},C=function(t,e){var r=m[t],n=A(t,e,"hex")
return n.create=function(n,i,o){return new N(t,e,i).bytepad(["KMAC",o],r).bytepad([n],r)},n.update=function(t,e,r,i){return n.create(t,r,i).update(e)},x(n,A,t,e)},I=[{name:"keccak",padding:f,bits:y,createMethod:E},{name:"sha3",padding:l,bits:y,createMethod:E},{name:"shake",padding:c,bits:v,createMethod:k},{name:"cshake",padding:h,bits:v,createMethod:S},{name:"kmac",padding:h,bits:v,createMethod:C}],M={},j=0;j<I.length;++j)for(var B=I[j],T=B.bits,U=0;U<T.length;++U){var L=B.name+"_"+T[U]
if(M[L]=B.createMethod(T[U],B.padding),"sha3"!==B.name){var O=B.name+T[U]
M[O]=M[L]}}function R(t,e,r){this.blocks=[],this.s=[],this.padding=e,this.outputBits=r,this.reset=!0,this.finalized=!1,this.block=0,this.start=0,this.blockCount=1600-(t<<1)>>5,this.byteCount=this.blockCount<<2,this.outputBlocks=r>>5,this.extraBytes=(31&r)>>3
for(var n=0;n<50;++n)this.s[n]=0}function N(t,e,r){R.call(this,t,e,r)}R.prototype.update=function(t){if(!this.finalized){var e,r=typeof t
if("string"!==r){if("object"!==r)throw n
if(null===t)throw n
if(a&&t.constructor===ArrayBuffer)t=new Uint8Array(t)
else if(!(Array.isArray(t)||a&&ArrayBuffer.isView(t)))throw n
e=!0}for(var i,o,s=this.blocks,u=this.byteCount,c=t.length,h=this.blockCount,f=0,l=this.s;f<c;){if(this.reset)for(this.reset=!1,s[0]=this.block,i=1;i<h+1;++i)s[i]=0
if(e)for(i=this.start;f<c&&i<u;++f)s[i>>2]|=t[f]<<d[3&i++]
else for(i=this.start;f<c&&i<u;++f)(o=t.charCodeAt(f))<128?s[i>>2]|=o<<d[3&i++]:o<2048?(s[i>>2]|=(192|o>>6)<<d[3&i++],s[i>>2]|=(128|63&o)<<d[3&i++]):o<55296||o>=57344?(s[i>>2]|=(224|o>>12)<<d[3&i++],s[i>>2]|=(128|o>>6&63)<<d[3&i++],s[i>>2]|=(128|63&o)<<d[3&i++]):(o=65536+((1023&o)<<10|1023&t.charCodeAt(++f)),s[i>>2]|=(240|o>>18)<<d[3&i++],s[i>>2]|=(128|o>>12&63)<<d[3&i++],s[i>>2]|=(128|o>>6&63)<<d[3&i++],s[i>>2]|=(128|63&o)<<d[3&i++])
if(this.lastByteIndex=i,i>=u){for(this.start=i-u,this.block=s[h],i=0;i<h;++i)l[i]^=s[i]
H(l),this.reset=!0}else this.start=i}return this}},R.prototype.encode=function(t,e){var r=255&t,n=1,i=[r]
for(r=255&(t>>=8);r>0;)i.unshift(r),r=255&(t>>=8),++n
return e?i.push(n):i.unshift(n),this.update(i),i.length},R.prototype.encodeString=function(t){var e,r=typeof t
if("string"!==r){if("object"!==r)throw n
if(null===t)throw n
if(a&&t.constructor===ArrayBuffer)t=new Uint8Array(t)
else if(!(Array.isArray(t)||a&&ArrayBuffer.isView(t)))throw n
e=!0}var i=0,o=t.length
if(e)i=o
else for(var s=0;s<t.length;++s){var u=t.charCodeAt(s)
u<128?i+=1:u<2048?i+=2:u<55296||u>=57344?i+=3:(u=65536+((1023&u)<<10|1023&t.charCodeAt(++s)),i+=4)}return i+=this.encode(8*i),this.update(t),i},R.prototype.bytepad=function(t,e){for(var r=this.encode(e),n=0;n<t.length;++n)r+=this.encodeString(t[n])
var i=e-r%e,o=[]
return o.length=i,this.update(o),this},R.prototype.finalize=function(){if(!this.finalized){this.finalized=!0
var t=this.blocks,e=this.lastByteIndex,r=this.blockCount,n=this.s
if(t[e>>2]|=this.padding[3&e],this.lastByteIndex===this.byteCount)for(t[0]=t[r],e=1;e<r+1;++e)t[e]=0
for(t[r-1]|=2147483648,e=0;e<r;++e)n[e]^=t[e]
H(n)}},R.prototype.toString=R.prototype.hex=function(){this.finalize()
for(var t,e=this.blockCount,r=this.s,n=this.outputBlocks,i=this.extraBytes,o=0,s=0,a="";s<n;){for(o=0;o<e&&s<n;++o,++s)t=r[o],a+=u[t>>4&15]+u[15&t]+u[t>>12&15]+u[t>>8&15]+u[t>>20&15]+u[t>>16&15]+u[t>>28&15]+u[t>>24&15]
s%e==0&&(H(r),o=0)}return i&&(t=r[o],a+=u[t>>4&15]+u[15&t],i>1&&(a+=u[t>>12&15]+u[t>>8&15]),i>2&&(a+=u[t>>20&15]+u[t>>16&15])),a},R.prototype.arrayBuffer=function(){this.finalize()
var t,e=this.blockCount,r=this.s,n=this.outputBlocks,i=this.extraBytes,o=0,s=0,a=this.outputBits>>3
t=i?new ArrayBuffer(n+1<<2):new ArrayBuffer(a)
for(var u=new Uint32Array(t);s<n;){for(o=0;o<e&&s<n;++o,++s)u[s]=r[o]
s%e==0&&H(r)}return i&&(u[o]=r[o],t=t.slice(0,a)),t},R.prototype.buffer=R.prototype.arrayBuffer,R.prototype.digest=R.prototype.array=function(){this.finalize()
for(var t,e,r=this.blockCount,n=this.s,i=this.outputBlocks,o=this.extraBytes,s=0,a=0,u=[];a<i;){for(s=0;s<r&&a<i;++s,++a)t=a<<2,e=n[s],u[t]=255&e,u[t+1]=e>>8&255,u[t+2]=e>>16&255,u[t+3]=e>>24&255
a%r==0&&H(n)}return o&&(t=a<<2,e=n[s],u[t]=255&e,o>1&&(u[t+1]=e>>8&255),o>2&&(u[t+2]=e>>16&255)),u},N.prototype=new R,N.prototype.finalize=function(){return this.encode(this.outputBits,!0),R.prototype.finalize.call(this)}
var H=function(t){var e,r,n,i,o,s,a,u,c,h,f,l,d,y,v,g,m,b,w,_,A,x,E,k,S,C,I,M,j,B,T,U,L,O,R,N,H,P,F,z,V,D,K,$,Y,q,X,J,Z,G,W,Q,tt,et,rt,nt,it,ot,st,at,ut,ct,ht
for(n=0;n<48;n+=2){i=t[0]^t[10]^t[20]^t[30]^t[40],o=t[1]^t[11]^t[21]^t[31]^t[41],s=t[2]^t[12]^t[22]^t[32]^t[42],a=t[3]^t[13]^t[23]^t[33]^t[43],u=t[4]^t[14]^t[24]^t[34]^t[44],c=t[5]^t[15]^t[25]^t[35]^t[45],h=t[6]^t[16]^t[26]^t[36]^t[46],f=t[7]^t[17]^t[27]^t[37]^t[47],e=(l=t[8]^t[18]^t[28]^t[38]^t[48])^(s<<1|a>>>31),r=(d=t[9]^t[19]^t[29]^t[39]^t[49])^(a<<1|s>>>31),t[0]^=e,t[1]^=r,t[10]^=e,t[11]^=r,t[20]^=e,t[21]^=r,t[30]^=e,t[31]^=r,t[40]^=e,t[41]^=r,e=i^(u<<1|c>>>31),r=o^(c<<1|u>>>31),t[2]^=e,t[3]^=r,t[12]^=e,t[13]^=r,t[22]^=e,t[23]^=r,t[32]^=e,t[33]^=r,t[42]^=e,t[43]^=r,e=s^(h<<1|f>>>31),r=a^(f<<1|h>>>31),t[4]^=e,t[5]^=r,t[14]^=e,t[15]^=r,t[24]^=e,t[25]^=r,t[34]^=e,t[35]^=r,t[44]^=e,t[45]^=r,e=u^(l<<1|d>>>31),r=c^(d<<1|l>>>31),t[6]^=e,t[7]^=r,t[16]^=e,t[17]^=r,t[26]^=e,t[27]^=r,t[36]^=e,t[37]^=r,t[46]^=e,t[47]^=r,e=h^(i<<1|o>>>31),r=f^(o<<1|i>>>31)
t[8]^=e,t[9]^=r,t[18]^=e,t[19]^=r,t[28]^=e,t[29]^=r,t[38]^=e,t[39]^=r,t[48]^=e,t[49]^=r,y=t[0],v=t[1],q=t[11]<<4|t[10]>>>28,X=t[10]<<4|t[11]>>>28,M=t[20]<<3|t[21]>>>29,j=t[21]<<3|t[20]>>>29,at=t[31]<<9|t[30]>>>23,ut=t[30]<<9|t[31]>>>23,D=t[40]<<18|t[41]>>>14,K=t[41]<<18|t[40]>>>14,O=t[2]<<1|t[3]>>>31,R=t[3]<<1|t[2]>>>31,g=t[13]<<12|t[12]>>>20,m=t[12]<<12|t[13]>>>20,J=t[22]<<10|t[23]>>>22,Z=t[23]<<10|t[22]>>>22,B=t[33]<<13|t[32]>>>19,T=t[32]<<13|t[33]>>>19,ct=t[42]<<2|t[43]>>>30,ht=t[43]<<2|t[42]>>>30
et=t[5]<<30|t[4]>>>2,rt=t[4]<<30|t[5]>>>2,N=t[14]<<6|t[15]>>>26,H=t[15]<<6|t[14]>>>26,b=t[25]<<11|t[24]>>>21,w=t[24]<<11|t[25]>>>21,G=t[34]<<15|t[35]>>>17,W=t[35]<<15|t[34]>>>17,U=t[45]<<29|t[44]>>>3,L=t[44]<<29|t[45]>>>3,k=t[6]<<28|t[7]>>>4,S=t[7]<<28|t[6]>>>4,nt=t[17]<<23|t[16]>>>9,it=t[16]<<23|t[17]>>>9,P=t[26]<<25|t[27]>>>7,F=t[27]<<25|t[26]>>>7,_=t[36]<<21|t[37]>>>11,A=t[37]<<21|t[36]>>>11,Q=t[47]<<24|t[46]>>>8,tt=t[46]<<24|t[47]>>>8,$=t[8]<<27|t[9]>>>5,Y=t[9]<<27|t[8]>>>5,C=t[18]<<20|t[19]>>>12,I=t[19]<<20|t[18]>>>12,ot=t[29]<<7|t[28]>>>25,st=t[28]<<7|t[29]>>>25,z=t[38]<<8|t[39]>>>24,V=t[39]<<8|t[38]>>>24,x=t[48]<<14|t[49]>>>18,E=t[49]<<14|t[48]>>>18
t[0]=y^~g&b,t[1]=v^~m&w,t[10]=k^~C&M,t[11]=S^~I&j,t[20]=O^~N&P,t[21]=R^~H&F,t[30]=$^~q&J,t[31]=Y^~X&Z,t[40]=et^~nt&ot,t[41]=rt^~it&st,t[2]=g^~b&_,t[3]=m^~w&A,t[12]=C^~M&B,t[13]=I^~j&T,t[22]=N^~P&z,t[23]=H^~F&V,t[32]=q^~J&G,t[33]=X^~Z&W,t[42]=nt^~ot&at,t[43]=it^~st&ut,t[4]=b^~_&x,t[5]=w^~A&E,t[14]=M^~B&U,t[15]=j^~T&L,t[24]=P^~z&D,t[25]=F^~V&K,t[34]=J^~G&Q,t[35]=Z^~W&tt,t[44]=ot^~at&ct,t[45]=st^~ut&ht
t[6]=_^~x&y,t[7]=A^~E&v,t[16]=B^~U&k,t[17]=T^~L&S,t[26]=z^~D&O,t[27]=V^~K&R,t[36]=G^~Q&$,t[37]=W^~tt&Y,t[46]=at^~ct&et,t[47]=ut^~ht&rt,t[8]=x^~y&g,t[9]=E^~v&m,t[18]=U^~k&C,t[19]=L^~S&I,t[28]=D^~O&N,t[29]=K^~R&H,t[38]=Q^~$&q,t[39]=tt^~Y&X,t[48]=ct^~et&nt,t[49]=ht^~rt&it,t[0]^=p[n],t[1]^=p[n+1]}}
r.exports=M}).call(this)}).call(this,t("_process"),void 0!==e?e:"undefined"!=typeof self?self:"undefined"!=typeof window?window:{})},{_process:49}],66:[function(t,e,r){(function(r){(function(){var n=t("jssha"),i=t("js-sha512").sha512_256,o=t("./blake256"),s=t("./sha3").keccak256,a=t("./blake2b"),u=t("./base58"),c=t("./base32"),h=t("browserify-bignum")
function f(t,e){var r=t.toString(16)
return r.length%2==1&&(r="0"+r),r.padStart(e,"0")}function l(t){return t>="A"&&t<="F"||t>="a"&&t<="f"||t>="0"&&t<="9"?1:0}function d(t){var e=0
return t>="A"&&t<="F"?e=t.charCodeAt(0)-"A".charCodeAt(0)+10:t>="a"&&t<="f"?e=t.charCodeAt(0)-"a".charCodeAt(0)+10:t>="0"&&t<="9"&&(e=t.charCodeAt(0)-"0".charCodeAt(0)),e}function p(t){var e="0123456789ABCDEF",r=""
return r+=e.charAt(t>>4),r+=e.charAt(15&t)}function y(t){for(var e="",r=0;r<t.length-1;r++)e+=p(t[r])
return e+=p(t[r])}function v(t){var e=Array(),r=0,n=0,i=0,o=0
for(n=0;n<t.length;n++){var s=t.charAt(n)
l(s)&&(r<<=4,r+=d(s),0==++i%2&&(e[o++]=r,r=0))}return e}e.exports={numberToHex:f,toHex:function(t){for(var e="",r=0;r<t.length;r++)e+=f(t[r])
return e},sha256:function(t,e="HEX"){var r=new n("SHA-256",e)
return r.update(t),r.getHash(e)},sha256x2:function(t,e="HEX"){return this.sha256(this.sha256(t,e),e)},sha256Checksum:function(t){return this.sha256(this.sha256(t)).substr(0,8)},sha512_256:function(t,e="HEX"){const n=i.create()
return n.update(r.from(t,e)),n.hex().toUpperCase()},blake256:function(t){return(new o).update(t,"hex").digest("hex")},blake256Checksum:function(t){return this.blake256(this.blake256(t)).substr(0,8)},blake2b:function(t,e){return new a(e).update(r.from(t,"hex")).digest("hex")},keccak256:function(t){return s(t)},keccak256Checksum:function(t){return s(t).toString().substr(0,8)},blake2b256:function(t){return new a(32).update(r.from(t,"hex"),32).digest("hex")},base58:u.decode,byteArray2hexStr:y,hexStr2byteArray:v,bigNumberToBuffer:function(t,e){return new h(t).toBuffer({size:e,endian:"big"})},base32:c}}).call(this)}).call(this,t("buffer").Buffer)},{"./base32":57,"./base58":58,"./blake256":61,"./blake2b":62,"./sha3":65,"browserify-bignum":2,buffer:4,"js-sha512":46,jssha:47}],67:[function(t,e,r){var n=t("./ripple_validator"),i=t("./ethereum_validator"),o=t("./bitcoin_validator"),s=t("./ada_validator"),a=t("./monero_validator"),u=t("./nano_validator"),c=t("./siacoin_validator"),h=t("./tron_validator"),f=t("./nem_validator"),l=t("./bch_validator"),d=t("./stellar_validator"),p=t("./eos_validator"),y=t("./tezos_validator"),v=t("./usdt_validator"),g=t("./usdc_validator"),m=t("./algo_validator"),b=t("./dot_validator"),w=t("./bip173_validator"),_=t("./base58_validator"),A=[{name:"Bitcoin",symbol:"btc",addressTypes:{prod:["00","05"],testnet:["6f","c4","3c","26"]},bech32Hrp:{prod:["bc"],testnet:["tb"]},validator:o},{name:"BitcoinCash",symbol:"bch",regexp:"^[qQpP]{1}[0-9a-zA-Z]{41}$",addressTypes:{prod:["00","05"],testnet:["6f","c4"]},validator:l},{name:"Bitcoin SV",symbol:"bsv",regexp:"^[qQ]{1}[0-9a-zA-Z]{41}$",addressTypes:{prod:["00","05"],testnet:["6f","c4"]},validator:l},{name:"LiteCoin",symbol:"ltc",addressTypes:{prod:["30","32"],testnet:["6f","c4","3a"]},bech32Hrp:{prod:["ltc"],testnet:["tltc"]},validator:o},{name:"PeerCoin",symbol:"ppc",addressTypes:{prod:["37","75"],testnet:["6f","c4"]},validator:o},{name:"DogeCoin",symbol:"doge",addressTypes:{prod:["1e","16"],testnet:["71","c4"]},validator:o},{name:"BeaverCoin",symbol:"bvc",addressTypes:{prod:["19","05"],testnet:["6f","c4"]},validator:o},{name:"FreiCoin",symbol:"frc",addressTypes:{prod:["00","05"],testnet:["6f","c4"]},validator:o},{name:"ProtoShares",symbol:"pts",addressTypes:{prod:["38","05"],testnet:["6f","c4"]},validator:o},{name:"MegaCoin",symbol:"mec",addressTypes:{prod:["32","05"],testnet:["6f","c4"]},validator:o},{name:"PrimeCoin",symbol:"xpm",addressTypes:{prod:["17","53"],testnet:["6f","c4"]},validator:o},{name:"AuroraCoin",symbol:"aur",addressTypes:{prod:["17","05"],testnet:["6f","c4"]},validator:o},{name:"NameCoin",symbol:"nmc",addressTypes:{prod:["34"],testnet:[]},validator:o},{name:"BioCoin",symbol:"bio",addressTypes:{prod:["19","14"],testnet:["6f","c4"]},validator:o},{name:"GarliCoin",symbol:"grlc",addressTypes:{prod:["26","05"],testnet:["6f","c4"]},validator:o},{name:"VertCoin",symbol:"vtc",addressTypes:{prod:["0x","47","71","05"],testnet:["6f","c4"]},bech32Hrp:{prod:["vtc"],testnet:["tvtc"]},validator:o},{name:"BitcoinGold",symbol:"btg",addressTypes:{prod:["26","17"],testnet:["6f","c4"]},validator:o},{name:"Komodo",symbol:"kmd",addressTypes:{prod:["3c","55"],testnet:["0","5"]},validator:o},{name:"BitcoinZ",symbol:"btcz",expectedLength:26,addressTypes:{prod:["1cb8","1cbd"],testnet:["1d25","1cba"]},validator:o},{name:"BitcoinPrivate",symbol:"btcp",expectedLength:26,addressTypes:{prod:["1325","13af"],testnet:["1957","19e0"]},validator:o},{name:"Hush",symbol:"hush",expectedLength:26,addressTypes:{prod:["1cb8","1cbd"],testnet:["1d25","1cba"]},validator:o},{name:"SnowGem",symbol:"sng",expectedLength:26,addressTypes:{prod:["1c28","1c2d"],testnet:["1d25","1cba"]},validator:o},{name:"ZCash",symbol:"zec",expectedLength:26,addressTypes:{prod:["1cb8","1cbd"],testnet:["1d25","1cba"]},validator:o},{name:"ZClassic",symbol:"zcl",expectedLength:26,addressTypes:{prod:["1cb8","1cbd"],testnet:["1d25","1cba"]},validator:o},{name:"ZenCash",symbol:"zen",expectedLength:26,addressTypes:{prod:["2089","2096"],testnet:["2092","2098"]},validator:o},{name:"VoteCoin",symbol:"vot",expectedLength:26,addressTypes:{prod:["1cb8","1cbd"],testnet:["1d25","1cba"]},validator:o},{name:"Decred",symbol:"dcr",addressTypes:{prod:["073f","071a"],testnet:["0f21","0efc"]},hashFunction:"blake256",expectedLength:26,validator:o},{name:"GameCredits",symbol:"game",addressTypes:{prod:["26","05"],testnet:[]},validator:i},{name:"PIVX",symbol:"pivx",addressTypes:{prod:["1e","0d"],testnet:[]},validator:o},{name:"SolarCoin",symbol:"slr",addressTypes:{prod:["12","05"],testnet:[]},validator:o},{name:"DigiByte",symbol:"dgb",addressTypes:{prod:["1e","3f"],testnet:[]},bech32Hrp:{prod:["dgb","S"],testnet:[]},validator:o},{name:"Tether",symbol:"usdt",addressTypes:{prod:["00","05","65"],testnet:["6f","c4","65"]},validator:v},{name:"Ripple",symbol:"xrp",validator:n},{name:"Dash",symbol:"dash",addressTypes:{prod:["4c","10"],testnet:["8c","13"]},validator:o},{name:"Neo",symbol:"neo",addressTypes:{prod:["17"],testnet:[]},validator:o},{name:"NeoGas",symbol:"gas",addressTypes:{prod:["17"],testnet:[]},validator:o},{name:"Qtum",symbol:"qtum",addressTypes:{prod:["3a","32"],testnet:["78","6e"]},validator:o},{name:"Waves",symbol:"waves",addressTypes:{prod:["0157"],testnet:["0154"]},expectedLength:26,hashFunction:"blake256keccak256",regex:/^[a-zA-Z0-9]{35}$/,validator:o},{name:"Aptos",symbol:"apt",validator:t("./aptos_validator")},{name:"Ethereum",symbol:"eth",validator:i},{name:"EthereumPow",symbol:"ethw",validator:i},{name:"EtherZero",symbol:"etz",validator:i},{name:"EthereumClassic",symbol:"etc",validator:i},{name:"Celo",symbol:"celo",validator:i},{name:"Callisto",symbol:"clo",validator:i},{name:"Bankex",symbol:"bkx",validator:i},{name:"Cardano",symbol:"ada",bech32Hrp:{prod:["addr"],testnet:["addr_test"]},validator:s},{name:"Monero",symbol:"xmr",addressTypes:{prod:["18","42"],testnet:["53","63"],stagenet:["24"]},iAddressTypes:{prod:["19"],testnet:["54"],stagenet:["25"]},validator:a},{name:"Aragon",symbol:"ant",validator:i},{name:"Basic Attention Token",symbol:"bat",validator:i},{name:"Bancor",symbol:"bnt",validator:i},{name:"Civic",symbol:"cvc",validator:i},{name:"District0x",symbol:"dnt",validator:i},{name:"Gnosis",symbol:"gno",validator:i},{name:"Golem (GNT)",symbol:"gnt",validator:i},{name:"Golem",symbol:"glm",validator:i},{name:"Matchpool",symbol:"gup",validator:i},{name:"Melon",symbol:"mln",validator:i},{name:"Numeraire",symbol:"nmr",validator:i},{name:"OmiseGO",symbol:"omg",validator:i},{name:"TenX",symbol:"pay",validator:i},{name:"Ripio Credit Network",symbol:"rcn",validator:i},{name:"Augur",symbol:"rep",validator:i},{name:"iExec RLC",symbol:"rlc",validator:i},{name:"Salt",symbol:"salt",validator:i},{name:"Status",symbol:"snt",validator:i},{name:"Storj",symbol:"storj",validator:i},{name:"Swarm City",symbol:"swt",validator:i},{name:"TrueUSD",symbol:"tusd",validator:i},{name:"Wings",symbol:"wings",validator:i},{name:"0x",symbol:"zrx",validator:i},{name:"Expanse",symbol:"exp",validator:i},{name:"Viberate",symbol:"vib",validator:i},{name:"Odyssey",symbol:"ocn",validator:i},{name:"Polymath",symbol:"poly",validator:i},{name:"Storm",symbol:"storm",validator:i},{name:"Nano",symbol:"nano",validator:u},{name:"RaiBlocks",symbol:"xrb",validator:u},{name:"Siacoin",symbol:"sc",validator:c},{name:"HyperSpace",symbol:"xsc",validator:c},{name:"loki",symbol:"loki",addressTypes:{prod:["114","115","116"],testnet:[]},iAddressTypes:{prod:["115"],testnet:[]},validator:a},{name:"LBRY Credits",symbol:"lbc",addressTypes:{prod:["55"],testnet:[]},validator:o},{name:"Tron",symbol:"trx",validator:h},{name:"Nem",symbol:"xem",validator:f},{name:"Stellar",symbol:"xlm",validator:d},{name:"BTU Protocol",symbol:"btu",validator:i},{name:"Crypto.com Coin",symbol:"cro",bech32Hrp:{prod:["cro"],testnet:["tcro"]},validator:w},{name:"Multi-collateral DAI",symbol:"dai",validator:i},{name:"Enjin Coin",symbol:"enj",validator:i},{name:"HedgeTrade",symbol:"hedg",validator:i},{name:"Cred",symbol:"lba",validator:i},{name:"Chainlink",symbol:"link",validator:i},{name:"Loom Network",symbol:"loom",validator:i},{name:"Maker",symbol:"mkr",validator:i},{name:"Metal",symbol:"mtl",validator:i},{name:"Ocean Protocol",symbol:"ocean",validator:i},{name:"Quant",symbol:"qnt",validator:i},{name:"Synthetix Network",symbol:"snx",validator:i},{name:"SOLVE",symbol:"solve",validator:i},{name:"Spendcoin",symbol:"spnd",validator:i},{name:"TEMCO",symbol:"temco",validator:i},{name:"EOS",symbol:"eos",validator:p},{name:"Tezos",symbol:"xtz",validator:y},{name:"VeChain",symbol:"vet",validator:i},{name:"StormX",symbol:"stmx",validator:i},{name:"AugurV2",symbol:"repv2",validator:i},{name:"FirmaChain",symbol:"fct",validator:i},{name:"BlockTrade",symbol:"btt",validator:i},{name:"Quantum Resistant Ledger",symbol:"qrl",validator:i},{name:"Serve",symbol:"serv",validator:i},{name:"Tap",symbol:"xtp",validator:i},{name:"Compound",symbol:"comp",validator:i},{name:"Paxos",symbol:"pax",validator:i},{name:"USD Coin",symbol:"usdc",validator:g},{name:"CUSD",symbol:"cusd",validator:i},{name:"Algorand",symbol:"algo",validator:m},{name:"Polkadot",symbol:"dot",validator:b},{name:"Uniswap Coin",symbol:"uni",validator:i},{name:"Aave Coin",symbol:"aave",validator:i},{name:"Matic",symbol:"matic",validator:i},{name:"Decentraland",symbol:"mana",validator:i},{name:"Solana",symbol:"sol",validator:_,maxLength:44,minLength:43},{name:"Bonk",symbol:"bonk",validator:_,maxLength:44,minLength:43},{name:"Binance",symbol:"bnb",validator:i},{name:"BinanceSmartChain",symbol:"bnb",validator:i},{name:"Avalanche",symbol:"avax",validator:i},{name:"Arbitrum",symbol:"arb",validator:i},{name:"Flare",symbol:"flr",validator:i},{name:"Yearn.finance",symbol:"yfi",validator:i},{name:"Optimism",symbol:"op",validator:i},{name:"Lido DAO Token",symbol:"ldo",validator:i},{name:"Curve DAO",symbol:"crv",validator:i},{name:"Arbitrum",symbol:"arb",validator:i},{name:"Hashflow",symbol:"hft",validator:i},{name:"Apecoin",symbol:"ape",validator:i},{name:"Band Protocol",symbol:"band",validator:i},{name:"The Graph",symbol:"grt",validator:i},{name:"Magic",symbol:"magic",validator:i},{name:"Biconomy",symbol:"bico",validator:i},{name:"API3",symbol:"api3",validator:i},{name:"Axie Infinity",symbol:"axs",validator:i},{name:"Blur",symbol:"blur",validator:i},{name:"Chiliz",symbol:"chz",validator:i},{name:"Ethereum Name Service",symbol:"ens",validator:i},{name:"Fetch.ai",symbol:"fet",validator:i},{name:"Illuvium",symbol:"ilv",validator:i},{name:"Injective",symbol:"inj",validator:i},{name:"Immutable",symbol:"imx",validator:i},{name:"Mask Network",symbol:"mask",validator:i},{name:"Origin Protocol",symbol:"ogn",validator:i},{name:"Onyx Protocol",symbol:"xcn",validator:i},{name:"Unifi Protocol DAO",symbol:"unfi",validator:i},{name:"Tellor",symbol:"trb",validator:i},{name:"SuperVerse",symbol:"super",validator:i},{name:"Sonic",symbol:"s",validator:i},{name:"Skale",symbol:"skl",validator:i},{name:"The Sandbox",symbol:"sand",validator:i},{name:"Vulcan Forged PYR",symbol:"pyr",validator:i},{name:"Marlin",symbol:"pond",validator:i},{name:"PayPal USD",symbol:"pyusd",validator:i},{name:"Hedera",symbol:"hbar",validator:t("./hbar_validator")},{name:"Berachain",symbol:"bera",validator:i},{name:"Story",symbol:"ip",validator:i}]
const x={}
A.forEach((t=>{const{name:e,validator:r,addressTypes:n,iAddressTypes:i,bech32Hrp:o,maxLength:s,minLength:a,regexp:u,expectedLength:c,hashFunction:h}=t
x[e.toLowerCase()]={validator:r,addressTypes:n,bech32Hrp:o,maxLength:s,minLength:a,iAddressTypes:i,regexp:u,expectedLength:c,hashFunction:h}})),e.exports={getByNameOrSymbol:function(t){var e=t.toLowerCase()
return A.find((function(t){return t.name.toLowerCase()===e||t.symbol.toLowerCase()===e}))},getAll:function(){return A},chainTypeToValidator:x}},{"./ada_validator":50,"./algo_validator":51,"./aptos_validator":52,"./base58_validator":53,"./bch_validator":54,"./bip173_validator":55,"./bitcoin_validator":56,"./dot_validator":68,"./eos_validator":69,"./ethereum_validator":70,"./hbar_validator":71,"./monero_validator":72,"./nano_validator":73,"./nem_validator":74,"./ripple_validator":75,"./siacoin_validator":76,"./stellar_validator":77,"./tezos_validator":78,"./tron_validator":79,"./usdc_validator":80,"./usdt_validator":81}],68:[function(t,e,r){const n=t("./crypto/utils"),i=[{addressLength:3,accountIndexLength:1,checkSumLength:1},{addressLength:4,accountIndexLength:2,checkSumLength:1},{addressLength:5,accountIndexLength:2,checkSumLength:2},{addressLength:6,accountIndexLength:4,checkSumLength:1},{addressLength:7,accountIndexLength:4,checkSumLength:2},{addressLength:8,accountIndexLength:4,checkSumLength:3},{addressLength:9,accountIndexLength:4,checkSumLength:4},{addressLength:10,accountIndexLength:8,checkSumLength:1},{addressLength:11,accountIndexLength:8,checkSumLength:2},{addressLength:12,accountIndexLength:8,checkSumLength:3},{addressLength:13,accountIndexLength:8,checkSumLength:4},{addressLength:14,accountIndexLength:8,checkSumLength:5},{addressLength:15,accountIndexLength:8,checkSumLength:6},{addressLength:16,accountIndexLength:8,checkSumLength:7},{addressLength:17,accountIndexLength:8,checkSumLength:8},{addressLength:34,accountIndexLength:32,checkSumLength:2}]
e.exports={isValidAddress:function(t,e,r={}){return this.verifyChecksum(t)},verifyChecksum:function(t){try{const e="53533538505245",r=n.base58(t),o=n.byteArray2hexStr(r.slice(0,1)),s=r.slice(1),a=i.find((t=>t.addressLength===s.length))
if(!a)throw new Error("Invalid address length")
const u=n.byteArray2hexStr(s.slice(0,a.accountIndexLength)),c=n.byteArray2hexStr(s.slice(-a.checkSumLength))
return n.blake2b(e+o+u,64).substr(0,2*a.checkSumLength).toUpperCase()==c}catch(e){return!1}}}},{"./crypto/utils":66}],69:[function(t,e,r){function n(t,e,r){var n=/^[a-z0-9.]+$/g
return-1!==t.search(n)&&12===t.length}e.exports={isValidAddress:function(t,e,r){return n(t)}}},{}],70:[function(t,e,r){var n=t("./crypto/utils")
e.exports={isValidAddress:function(t){return!!/^0x[0-9a-fA-F]{40}$/.test(t)&&(!(!/^0x[0-9a-f]{40}$/.test(t)&&!/^0x?[0-9A-F]{40}$/.test(t))||this.verifyChecksum(t))},verifyChecksum:function(t){t=t.replace("0x","")
for(var e=n.keccak256(t.toLowerCase()),r=0;r<40;r++)if(parseInt(e[r],16)>7&&t[r].toUpperCase()!==t[r]||parseInt(e[r],16)<=7&&t[r].toLowerCase()!==t[r])return!1
return!0}}},{"./crypto/utils":66}],71:[function(t,e,r){t("./crypto/utils")
var n=function(t){if(!/^\d+\.\d+\.\d+$/.test(t))return!1
const[e,r,n]=t.split(".").map(Number)
return Number.isInteger(e)&&e>=0&&Number.isInteger(r)&&r>=0&&Number.isInteger(n)&&n>=0}
e.exports={isValidAddress:n}},{"./crypto/utils":66}],72:[function(t,e,r){var n=t("./crypto/utils"),i=t("./crypto/cnBase58"),o="prod",s=new RegExp("^[123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz]{95}$"),a=new RegExp("^[123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz]{106}$")
function u(t,e,r,n){var i=e.addressTypes
"integrated"==n&&(i=e.iAddressTypes)
var o=parseInt(t.substr(0,2),16).toString()
switch(r){case"prod":return i.prod.indexOf(o)>=0
case"testnet":return i.testnet.indexOf(o)>=0
case"stagenet":return i.stagenet.indexOf(o)>=0
case"both":return i.prod.indexOf(o)>=0||i.testnet.indexOf(o)>=0||i.stagenet.indexOf(o)>=0
default:return!1}}function c(t){if(t.length%2!=0)return null
for(var e=new Uint8Array(t.length/2),r=0;r<t.length/2;++r)e[r]=parseInt(t.slice(2*r,2*r+2),16)
return e}e.exports={isValidAddress:function(t,e,r={}){const{networkType:h=o}=r
var f="standard"
if(!s.test(t)){if(!a.test(t))return!1
f="integrated"}var l=i.decode(t)
return!!l&&!!u(l,e,h,f)&&l.slice(-8)===n.keccak256Checksum(c(l.slice(0,-8)))}}},{"./crypto/cnBase58":63,"./crypto/utils":66}],73:[function(t,e,r){var n=t("./crypto/utils"),i="13456789abcdefghijkmnopqrstuwxyz",o=t("base-x")(i),s=new RegExp("^(xrb|nano)_(["+i+"]{60})$")
e.exports={isValidAddress:function(t){return!!s.test(t)&&this.verifyChecksum(t)},verifyChecksum:function(t){var e=o.decode(s.exec(t)[2]).slice(-37)
return n.blake2b(n.toHex(e.slice(0,-5)),5)===n.toHex(e.slice(-5).reverse())}}},{"./crypto/utils":66,"base-x":1}],74:[function(t,e,r){(function(r){(function(){var n=t("./crypto/utils"),i=function(t){var e=t.toString().toUpperCase().replace(/-/g,"")
if(!e||40!==e.length)return!1
var i=n.toHex(n.base32.b32decode(e))
return n.keccak256Checksum(r.from(i.slice(0,42),"hex"))===i.slice(42)}
e.exports={isValidAddress:i}}).call(this)}).call(this,t("buffer").Buffer)},{"./crypto/utils":66,buffer:4}],75:[function(t,e,r){var n=t("./crypto/utils"),i="rpshnaf39wBUDNEGHJKLM4PQRST7VWXYZ2bcdeCg65jkm8oFqi1tuvAxyz",o=t("base-x")(i),s=new RegExp("^r["+i+"]{27,35}$")
e.exports={isValidAddress:function(t){return!!s.test(t)&&this.verifyChecksum(t)},verifyChecksum:function(t){var e=o.decode(t)
return n.sha256Checksum(n.toHex(e.slice(0,-4)))===n.toHex(e.slice(-4))}}},{"./crypto/utils":66,"base-x":1}],76:[function(t,e,r){var n=t("./crypto/utils"),i=t("lodash.isequal")
e.exports={isValidAddress:function(t){return 76===t.length&&this.verifyChecksum(t)},verifyChecksum:function(t){var e=t.slice(0,64),r=t.slice(64,76),o=n.blake2b(e,32).slice(0,12)
return!!i(o,r)}}},{"./crypto/utils":66,"lodash.isequal":48}],77:[function(t,e,r){var n=t("base-x"),i=t("crc"),o=t("./crypto/utils"),s="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567",a=n(s),u=new RegExp("^["+s+"]{56}$"),c=48
function h(t){return(255&t)<<8|t>>8&255}e.exports={isValidAddress:function(t){return!!u.test(t)&&this.verifyChecksum(t)},verifyChecksum:function(t){var e=a.decode(t)
return e[0]===c&&o.numberToHex(h(i.crc16xmodem(e.slice(0,-2))),4)===o.toHex(e.slice(-2))}}},{"./crypto/utils":66,"base-x":1,crc:19}],78:[function(t,e,r){const n=t("./crypto/base58"),i=t("./crypto/utils"),o=new Uint8Array([6,161,159])
function s(t){let e=t.slice(0,-4),r=t.slice(-4),n=i.hexStr2byteArray(i.sha256x2(i.byteArray2hexStr(e)))
if(!(r[0]^n[0]|r[1]^n[1]|r[2]^n[2]|r[3]^n[3]))return e}const a=function(t){try{let e=s(n.decode(t))
return!!e&&(e.slice(o.length),!0)}catch(e){return!1}}
e.exports={isValidAddress:a}},{"./crypto/base58":58,"./crypto/utils":66}],79:[function(t,e,r){var n=t("./crypto/utils")
function i(t){if("string"!=typeof t)return!1
if(34!==t.length)return!1
try{var e=n.base58(t)}catch(a){return!1}var r=e.length-4,i=e.slice(r)
e=e.slice(0,r)
var o=n.sha256(n.byteArray2hexStr(e)),s=n.hexStr2byteArray(n.sha256(o)).slice(0,4)
return i[0]===s[0]&&i[1]===s[1]&&i[2]===s[2]&&i[3]===s[3]&&e}e.exports={isValidAddress:function(t,e,r){var n=i(t)
if(!n)return!1
if(21!==n.length)return!1
const o=65
return n[0]===o}}},{"./crypto/utils":66}],80:[function(t,e,r){var n=t("./ethereum_validator"),i=t("./base58_validator")
const o=(t,e,r)=>i.isValidAddress(t,{...e,maxLength:44,minLength:43},r)
function s(t,e,r){return n.isValidAddress(t,e,r)||o(t,e,r)}e.exports={isValidAddress:function(t,e,r){if(r)switch(r.chainType){case"arbitrum":case"avalanche":case"erc20":case"ethereum":return n.isValidAddress(t,e,r.networkType)
case"solana":return o(t,e,r.networkType)}return s(t,e,r)}}},{"./base58_validator":53,"./ethereum_validator":70}],81:[function(t,e,r){var n=t("./bitcoin_validator"),i=t("./ethereum_validator"),o=t("./tron_validator"),s=t("./base58_validator")
const a=(t,e,r)=>s.isValidAddress(t,{...e,maxLength:44,minLength:43},r)
function u(t,e,r){return n.isValidAddress(t,e,r)||i.isValidAddress(t,e,r)||o.isValidAddress(t,e,r)||a(t,e,r)}e.exports={isValidAddress:function(t,e,r){if(r)switch(r.chainType?r.chainType.toLowerCase():""){case"erc20":case"ethereum":return i.isValidAddress(t,e,r.networkType)
case"omni":return n.isValidAddress(t,e,r.networkType)
case"tron":return o.isValidAddress(t,e,r.networkType)
case"solana":return a(t,e,r.networkType)}return u(t,e,r)}}},{"./base58_validator":53,"./bitcoin_validator":56,"./ethereum_validator":70,"./tron_validator":79}],82:[function(t,r,n){(function(e){(function(){e.Buffer||(e.Buffer=t("buffer").Buffer)
var n=t("./currencies"),i="bitcoin"
r.exports={validate:function(t,e,r){var o=n.getByNameOrSymbol(e||i)
if(r&&r.chainType){var s=r.chainType.toLowerCase(),a=n.chainTypeToValidator[s]
if(a)return a.validator.isValidAddress(t,{...r,...a},r)}if(o&&o.validator)return r&&"string"==typeof r?o.validator.isValidAddress(t,o,{networkType:r}):o.validator.isValidAddress(t,o,r)
throw new Error("Missing validator for currency: "+e)},getCurrencies:function(){return n.getAll()},findCurrency:function(t){return n.getByNameOrSymbol(t)||null},getChainTypeToValidators:function(){return n.chainTypeToValidator}}}).call(this)}).call(this,void 0!==e?e:"undefined"!=typeof self?self:"undefined"!=typeof window?window:{})},{"./currencies":67,buffer:4}]},{},[82])(82)},n(i={exports:{}},i.exports),i.exports),a=(o=s)&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o
t.default=a,Object.defineProperty(t,"__esModule",{value:!0})}))
