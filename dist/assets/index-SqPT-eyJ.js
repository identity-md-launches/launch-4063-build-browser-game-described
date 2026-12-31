(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var Xg={exports:{}},_c={},Yg={exports:{}},dt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cl=Symbol.for("react.element"),rM=Symbol.for("react.portal"),sM=Symbol.for("react.fragment"),oM=Symbol.for("react.strict_mode"),aM=Symbol.for("react.profiler"),lM=Symbol.for("react.provider"),uM=Symbol.for("react.context"),cM=Symbol.for("react.forward_ref"),fM=Symbol.for("react.suspense"),dM=Symbol.for("react.memo"),hM=Symbol.for("react.lazy"),Sm=Symbol.iterator;function pM(t){return t===null||typeof t!="object"?null:(t=Sm&&t[Sm]||t["@@iterator"],typeof t=="function"?t:null)}var qg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},$g=Object.assign,Kg={};function Vo(t,e,n){this.props=t,this.context=e,this.refs=Kg,this.updater=n||qg}Vo.prototype.isReactComponent={};Vo.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Vo.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Zg(){}Zg.prototype=Vo.prototype;function $h(t,e,n){this.props=t,this.context=e,this.refs=Kg,this.updater=n||qg}var Kh=$h.prototype=new Zg;Kh.constructor=$h;$g(Kh,Vo.prototype);Kh.isPureReactComponent=!0;var wm=Array.isArray,Qg=Object.prototype.hasOwnProperty,Zh={current:null},Jg={key:!0,ref:!0,__self:!0,__source:!0};function jg(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Qg.call(e,i)&&!Jg.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:cl,type:t,key:s,ref:o,props:r,_owner:Zh.current}}function mM(t,e){return{$$typeof:cl,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Qh(t){return typeof t=="object"&&t!==null&&t.$$typeof===cl}function gM(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Em=/\/+/g;function Vc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?gM(""+t.key):e.toString(36)}function vu(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case cl:case rM:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+Vc(o,0):i,wm(r)?(n="",t!=null&&(n=t.replace(Em,"$&/")+"/"),vu(r,e,n,"",function(u){return u})):r!=null&&(Qh(r)&&(r=mM(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Em,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",wm(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+Vc(s,a);o+=vu(s,e,n,l,r)}else if(l=pM(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+Vc(s,a++),o+=vu(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Sl(t,e,n){if(t==null)return t;var i=[],r=0;return vu(t,i,"","",function(s){return e.call(n,s,r++)}),i}function vM(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var zn={current:null},_u={transition:null},_M={ReactCurrentDispatcher:zn,ReactCurrentBatchConfig:_u,ReactCurrentOwner:Zh};function ev(){throw Error("act(...) is not supported in production builds of React.")}dt.Children={map:Sl,forEach:function(t,e,n){Sl(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Sl(t,function(){e++}),e},toArray:function(t){return Sl(t,function(e){return e})||[]},only:function(t){if(!Qh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};dt.Component=Vo;dt.Fragment=sM;dt.Profiler=aM;dt.PureComponent=$h;dt.StrictMode=oM;dt.Suspense=fM;dt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=_M;dt.act=ev;dt.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=$g({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Zh.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)Qg.call(e,l)&&!Jg.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:cl,type:t.type,key:r,ref:s,props:i,_owner:o}};dt.createContext=function(t){return t={$$typeof:uM,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:lM,_context:t},t.Consumer=t};dt.createElement=jg;dt.createFactory=function(t){var e=jg.bind(null,t);return e.type=t,e};dt.createRef=function(){return{current:null}};dt.forwardRef=function(t){return{$$typeof:cM,render:t}};dt.isValidElement=Qh;dt.lazy=function(t){return{$$typeof:hM,_payload:{_status:-1,_result:t},_init:vM}};dt.memo=function(t,e){return{$$typeof:dM,type:t,compare:e===void 0?null:e}};dt.startTransition=function(t){var e=_u.transition;_u.transition={};try{t()}finally{_u.transition=e}};dt.unstable_act=ev;dt.useCallback=function(t,e){return zn.current.useCallback(t,e)};dt.useContext=function(t){return zn.current.useContext(t)};dt.useDebugValue=function(){};dt.useDeferredValue=function(t){return zn.current.useDeferredValue(t)};dt.useEffect=function(t,e){return zn.current.useEffect(t,e)};dt.useId=function(){return zn.current.useId()};dt.useImperativeHandle=function(t,e,n){return zn.current.useImperativeHandle(t,e,n)};dt.useInsertionEffect=function(t,e){return zn.current.useInsertionEffect(t,e)};dt.useLayoutEffect=function(t,e){return zn.current.useLayoutEffect(t,e)};dt.useMemo=function(t,e){return zn.current.useMemo(t,e)};dt.useReducer=function(t,e,n){return zn.current.useReducer(t,e,n)};dt.useRef=function(t){return zn.current.useRef(t)};dt.useState=function(t){return zn.current.useState(t)};dt.useSyncExternalStore=function(t,e,n){return zn.current.useSyncExternalStore(t,e,n)};dt.useTransition=function(){return zn.current.useTransition()};dt.version="18.3.1";Yg.exports=dt;var Aa=Yg.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xM=Aa,MM=Symbol.for("react.element"),yM=Symbol.for("react.fragment"),SM=Object.prototype.hasOwnProperty,wM=xM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,EM={key:!0,ref:!0,__self:!0,__source:!0};function tv(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)SM.call(e,i)&&!EM.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:MM,type:t,key:s,ref:o,props:r,_owner:wM.current}}_c.Fragment=yM;_c.jsx=tv;_c.jsxs=tv;Xg.exports=_c;var nv=Xg.exports;const xu={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},TM="arcade-sdk",AM="arcade-host",iv=2,td=/^[a-z][a-z0-9-]{1,23}$/,rv=4096;let Mu={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:xu,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Tm=!1,nd=new Set,id="",rd=null,ba=!1,sd=null,va=!1,yu="",_a=null;function ms(t){window.parent!==window&&window.parent.postMessage({ns:TM,v:iv,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==AM||e.v!==iv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(nd=new Set(e.owned.filter(n=>typeof n=="string"&&td.test(n))),typeof e.saved=="string"&&e.saved.length<=rv&&(id=e.saved),va=e.store===!0,yu=typeof e.coin=="string"&&td.test(e.coin)?e.coin:"",_a==null||_a(),_a=null):e.type==="continue"&&ba&&rd?(ba=!1,rd()):e.type==="pause"&&sd&&sd())});function bM(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);_a=()=>{window.clearTimeout(n),e()},ms({type:"hello"})})}const gn={ready(){Tm||(Tm=!0,ms({type:"ready"}))},gameplayStart(){ba=!1,ms({type:"gameplayStart"})},gameOver(t,e){ba=!e,ms({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){Mu=t},owns(t){return nd.has(t)},setOwnedForPreview(t){nd=new Set(t.filter(e=>td.test(e)))},onContinue(t){rd=t},onPause(t){sd=t},hasStore(){return va},hasContinue(){return va&&yu!==""},openStore(){va&&ms({type:"store"})},offerContinue(){va&&yu&&ba&&ms({type:"store",item:yu})},loadSaved(){return id},save(t){t.length>rv||(id=t,ms({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Mu,stats:{...Mu.stats},camera:[...Mu.camera]}),writable:!1,configurable:!1});var sv={exports:{}},ui={},ov={exports:{}},av={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(X,H){var O=X.length;X.push(H);e:for(;0<O;){var Y=O-1>>>1,he=X[Y];if(0<r(he,H))X[Y]=H,X[O]=he,O=Y;else break e}}function n(X){return X.length===0?null:X[0]}function i(X){if(X.length===0)return null;var H=X[0],O=X.pop();if(O!==H){X[0]=O;e:for(var Y=0,he=X.length,ce=he>>>1;Y<ce;){var W=2*(Y+1)-1,ae=X[W],pe=W+1,ve=X[pe];if(0>r(ae,O))pe<he&&0>r(ve,ae)?(X[Y]=ve,X[pe]=O,Y=pe):(X[Y]=ae,X[W]=O,Y=W);else if(pe<he&&0>r(ve,O))X[Y]=ve,X[pe]=O,Y=pe;else break e}}return H}function r(X,H){var O=X.sortIndex-H.sortIndex;return O!==0?O:X.id-H.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,h=null,d=3,p=!1,g=!1,x=!1,v=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(X){for(var H=n(u);H!==null;){if(H.callback===null)i(u);else if(H.startTime<=X)i(u),H.sortIndex=H.expirationTime,e(l,H);else break;H=n(u)}}function M(X){if(x=!1,y(X),!g)if(n(l)!==null)g=!0,ee(E);else{var H=n(u);H!==null&&V(M,H.startTime-X)}}function E(X,H){g=!1,x&&(x=!1,f(S),S=-1),p=!0;var O=d;try{for(y(H),h=n(l);h!==null&&(!(h.expirationTime>H)||X&&!P());){var Y=h.callback;if(typeof Y=="function"){h.callback=null,d=h.priorityLevel;var he=Y(h.expirationTime<=H);H=t.unstable_now(),typeof he=="function"?h.callback=he:h===n(l)&&i(l),y(H)}else i(l);h=n(l)}if(h!==null)var ce=!0;else{var W=n(u);W!==null&&V(M,W.startTime-H),ce=!1}return ce}finally{h=null,d=O,p=!1}}var w=!1,_=null,S=-1,R=5,T=-1;function P(){return!(t.unstable_now()-T<R)}function I(){if(_!==null){var X=t.unstable_now();T=X;var H=!0;try{H=_(!0,X)}finally{H?B():(w=!1,_=null)}}else w=!1}var B;if(typeof m=="function")B=function(){m(I)};else if(typeof MessageChannel<"u"){var D=new MessageChannel,$=D.port2;D.port1.onmessage=I,B=function(){$.postMessage(null)}}else B=function(){v(I,0)};function ee(X){_=X,w||(w=!0,B())}function V(X,H){S=v(function(){X(t.unstable_now())},H)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(X){X.callback=null},t.unstable_continueExecution=function(){g||p||(g=!0,ee(E))},t.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<X?Math.floor(1e3/X):5},t.unstable_getCurrentPriorityLevel=function(){return d},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(X){switch(d){case 1:case 2:case 3:var H=3;break;default:H=d}var O=d;d=H;try{return X()}finally{d=O}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(X,H){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var O=d;d=X;try{return H()}finally{d=O}},t.unstable_scheduleCallback=function(X,H,O){var Y=t.unstable_now();switch(typeof O=="object"&&O!==null?(O=O.delay,O=typeof O=="number"&&0<O?Y+O:Y):O=Y,X){case 1:var he=-1;break;case 2:he=250;break;case 5:he=1073741823;break;case 4:he=1e4;break;default:he=5e3}return he=O+he,X={id:c++,callback:H,priorityLevel:X,startTime:O,expirationTime:he,sortIndex:-1},O>Y?(X.sortIndex=O,e(u,X),n(l)===null&&X===n(u)&&(x?(f(S),S=-1):x=!0,V(M,O-Y))):(X.sortIndex=he,e(l,X),g||p||(g=!0,ee(E))),X},t.unstable_shouldYield=P,t.unstable_wrapCallback=function(X){var H=d;return function(){var O=d;d=H;try{return X.apply(this,arguments)}finally{d=O}}}})(av);ov.exports=av;var RM=ov.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var CM=Aa,li=RM;function Re(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var lv=new Set,ka={};function Ls(t,e){Eo(t,e),Eo(t+"Capture",e)}function Eo(t,e){for(ka[t]=e,t=0;t<e.length;t++)lv.add(e[t])}var mr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),od=Object.prototype.hasOwnProperty,PM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Am={},bm={};function LM(t){return od.call(bm,t)?!0:od.call(Am,t)?!1:PM.test(t)?bm[t]=!0:(Am[t]=!0,!1)}function IM(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function DM(t,e,n,i){if(e===null||typeof e>"u"||IM(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function kn(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var pn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){pn[t]=new kn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];pn[e]=new kn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){pn[t]=new kn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){pn[t]=new kn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){pn[t]=new kn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){pn[t]=new kn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){pn[t]=new kn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){pn[t]=new kn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){pn[t]=new kn(t,5,!1,t.toLowerCase(),null,!1,!1)});var Jh=/[\-:]([a-z])/g;function jh(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Jh,jh);pn[e]=new kn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Jh,jh);pn[e]=new kn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Jh,jh);pn[e]=new kn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){pn[t]=new kn(t,1,!1,t.toLowerCase(),null,!1,!1)});pn.xlinkHref=new kn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){pn[t]=new kn(t,1,!1,t.toLowerCase(),null,!0,!0)});function ep(t,e,n,i){var r=pn.hasOwnProperty(e)?pn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(DM(e,n,r,i)&&(n=null),i||r===null?LM(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Mr=CM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,wl=Symbol.for("react.element"),io=Symbol.for("react.portal"),ro=Symbol.for("react.fragment"),tp=Symbol.for("react.strict_mode"),ad=Symbol.for("react.profiler"),uv=Symbol.for("react.provider"),cv=Symbol.for("react.context"),np=Symbol.for("react.forward_ref"),ld=Symbol.for("react.suspense"),ud=Symbol.for("react.suspense_list"),ip=Symbol.for("react.memo"),Ir=Symbol.for("react.lazy"),fv=Symbol.for("react.offscreen"),Rm=Symbol.iterator;function jo(t){return t===null||typeof t!="object"?null:(t=Rm&&t[Rm]||t["@@iterator"],typeof t=="function"?t:null)}var Ht=Object.assign,Wc;function xa(t){if(Wc===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Wc=e&&e[1]||""}return`
`+Wc+t}var Xc=!1;function Yc(t,e){if(!t||Xc)return"";Xc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{Xc=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?xa(t):""}function NM(t){switch(t.tag){case 5:return xa(t.type);case 16:return xa("Lazy");case 13:return xa("Suspense");case 19:return xa("SuspenseList");case 0:case 2:case 15:return t=Yc(t.type,!1),t;case 11:return t=Yc(t.type.render,!1),t;case 1:return t=Yc(t.type,!0),t;default:return""}}function cd(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ro:return"Fragment";case io:return"Portal";case ad:return"Profiler";case tp:return"StrictMode";case ld:return"Suspense";case ud:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case cv:return(t.displayName||"Context")+".Consumer";case uv:return(t._context.displayName||"Context")+".Provider";case np:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ip:return e=t.displayName||null,e!==null?e:cd(t.type)||"Memo";case Ir:e=t._payload,t=t._init;try{return cd(t(e))}catch{}}return null}function UM(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return cd(e);case 8:return e===tp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function es(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function dv(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function FM(t){var e=dv(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function El(t){t._valueTracker||(t._valueTracker=FM(t))}function hv(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=dv(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Hu(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function fd(t,e){var n=e.checked;return Ht({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Cm(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=es(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function pv(t,e){e=e.checked,e!=null&&ep(t,"checked",e,!1)}function dd(t,e){pv(t,e);var n=es(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?hd(t,e.type,n):e.hasOwnProperty("defaultValue")&&hd(t,e.type,es(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Pm(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function hd(t,e,n){(e!=="number"||Hu(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Ma=Array.isArray;function go(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+es(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function pd(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Re(91));return Ht({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Lm(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(Re(92));if(Ma(n)){if(1<n.length)throw Error(Re(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:es(n)}}function mv(t,e){var n=es(e.value),i=es(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Im(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function gv(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function md(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?gv(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Tl,vv=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Tl=Tl||document.createElement("div"),Tl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Tl.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Ba(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Ra={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},OM=["Webkit","ms","Moz","O"];Object.keys(Ra).forEach(function(t){OM.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Ra[e]=Ra[t]})});function _v(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Ra.hasOwnProperty(t)&&Ra[t]?(""+e).trim():e+"px"}function xv(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=_v(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var zM=Ht({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function gd(t,e){if(e){if(zM[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Re(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Re(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Re(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Re(62))}}function vd(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var _d=null;function rp(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var xd=null,vo=null,_o=null;function Dm(t){if(t=hl(t)){if(typeof xd!="function")throw Error(Re(280));var e=t.stateNode;e&&(e=wc(e),xd(t.stateNode,t.type,e))}}function Mv(t){vo?_o?_o.push(t):_o=[t]:vo=t}function yv(){if(vo){var t=vo,e=_o;if(_o=vo=null,Dm(t),e)for(t=0;t<e.length;t++)Dm(e[t])}}function Sv(t,e){return t(e)}function wv(){}var qc=!1;function Ev(t,e,n){if(qc)return t(e,n);qc=!0;try{return Sv(t,e,n)}finally{qc=!1,(vo!==null||_o!==null)&&(wv(),yv())}}function Ha(t,e){var n=t.stateNode;if(n===null)return null;var i=wc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(Re(231,e,typeof n));return n}var Md=!1;if(mr)try{var ea={};Object.defineProperty(ea,"passive",{get:function(){Md=!0}}),window.addEventListener("test",ea,ea),window.removeEventListener("test",ea,ea)}catch{Md=!1}function kM(t,e,n,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(c){this.onError(c)}}var Ca=!1,Gu=null,Vu=!1,yd=null,BM={onError:function(t){Ca=!0,Gu=t}};function HM(t,e,n,i,r,s,o,a,l){Ca=!1,Gu=null,kM.apply(BM,arguments)}function GM(t,e,n,i,r,s,o,a,l){if(HM.apply(this,arguments),Ca){if(Ca){var u=Gu;Ca=!1,Gu=null}else throw Error(Re(198));Vu||(Vu=!0,yd=u)}}function Is(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Tv(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Nm(t){if(Is(t)!==t)throw Error(Re(188))}function VM(t){var e=t.alternate;if(!e){if(e=Is(t),e===null)throw Error(Re(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Nm(r),t;if(s===i)return Nm(r),e;s=s.sibling}throw Error(Re(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(Re(189))}}if(n.alternate!==i)throw Error(Re(190))}if(n.tag!==3)throw Error(Re(188));return n.stateNode.current===n?t:e}function Av(t){return t=VM(t),t!==null?bv(t):null}function bv(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=bv(t);if(e!==null)return e;t=t.sibling}return null}var Rv=li.unstable_scheduleCallback,Um=li.unstable_cancelCallback,WM=li.unstable_shouldYield,XM=li.unstable_requestPaint,Xt=li.unstable_now,YM=li.unstable_getCurrentPriorityLevel,sp=li.unstable_ImmediatePriority,Cv=li.unstable_UserBlockingPriority,Wu=li.unstable_NormalPriority,qM=li.unstable_LowPriority,Pv=li.unstable_IdlePriority,xc=null,Zi=null;function $M(t){if(Zi&&typeof Zi.onCommitFiberRoot=="function")try{Zi.onCommitFiberRoot(xc,t,void 0,(t.current.flags&128)===128)}catch{}}var Fi=Math.clz32?Math.clz32:QM,KM=Math.log,ZM=Math.LN2;function QM(t){return t>>>=0,t===0?32:31-(KM(t)/ZM|0)|0}var Al=64,bl=4194304;function ya(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Xu(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=ya(a):(s&=o,s!==0&&(i=ya(s)))}else o=n&~r,o!==0?i=ya(o):s!==0&&(i=ya(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Fi(e),r=1<<n,i|=t[n],e&=~r;return i}function JM(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function jM(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-Fi(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=JM(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function Sd(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Lv(){var t=Al;return Al<<=1,!(Al&4194240)&&(Al=64),t}function $c(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function fl(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Fi(e),t[e]=n}function e1(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Fi(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function op(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Fi(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var Tt=0;function Iv(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Dv,ap,Nv,Uv,Fv,wd=!1,Rl=[],Wr=null,Xr=null,Yr=null,Ga=new Map,Va=new Map,Ur=[],t1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Fm(t,e){switch(t){case"focusin":case"focusout":Wr=null;break;case"dragenter":case"dragleave":Xr=null;break;case"mouseover":case"mouseout":Yr=null;break;case"pointerover":case"pointerout":Ga.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Va.delete(e.pointerId)}}function ta(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=hl(e),e!==null&&ap(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function n1(t,e,n,i,r){switch(e){case"focusin":return Wr=ta(Wr,t,e,n,i,r),!0;case"dragenter":return Xr=ta(Xr,t,e,n,i,r),!0;case"mouseover":return Yr=ta(Yr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return Ga.set(s,ta(Ga.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Va.set(s,ta(Va.get(s)||null,t,e,n,i,r)),!0}return!1}function Ov(t){var e=_s(t.target);if(e!==null){var n=Is(e);if(n!==null){if(e=n.tag,e===13){if(e=Tv(n),e!==null){t.blockedOn=e,Fv(t.priority,function(){Nv(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Su(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Ed(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);_d=i,n.target.dispatchEvent(i),_d=null}else return e=hl(n),e!==null&&ap(e),t.blockedOn=n,!1;e.shift()}return!0}function Om(t,e,n){Su(t)&&n.delete(e)}function i1(){wd=!1,Wr!==null&&Su(Wr)&&(Wr=null),Xr!==null&&Su(Xr)&&(Xr=null),Yr!==null&&Su(Yr)&&(Yr=null),Ga.forEach(Om),Va.forEach(Om)}function na(t,e){t.blockedOn===e&&(t.blockedOn=null,wd||(wd=!0,li.unstable_scheduleCallback(li.unstable_NormalPriority,i1)))}function Wa(t){function e(r){return na(r,t)}if(0<Rl.length){na(Rl[0],t);for(var n=1;n<Rl.length;n++){var i=Rl[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Wr!==null&&na(Wr,t),Xr!==null&&na(Xr,t),Yr!==null&&na(Yr,t),Ga.forEach(e),Va.forEach(e),n=0;n<Ur.length;n++)i=Ur[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Ur.length&&(n=Ur[0],n.blockedOn===null);)Ov(n),n.blockedOn===null&&Ur.shift()}var xo=Mr.ReactCurrentBatchConfig,Yu=!0;function r1(t,e,n,i){var r=Tt,s=xo.transition;xo.transition=null;try{Tt=1,lp(t,e,n,i)}finally{Tt=r,xo.transition=s}}function s1(t,e,n,i){var r=Tt,s=xo.transition;xo.transition=null;try{Tt=4,lp(t,e,n,i)}finally{Tt=r,xo.transition=s}}function lp(t,e,n,i){if(Yu){var r=Ed(t,e,n,i);if(r===null)sf(t,e,i,qu,n),Fm(t,i);else if(n1(r,t,e,n,i))i.stopPropagation();else if(Fm(t,i),e&4&&-1<t1.indexOf(t)){for(;r!==null;){var s=hl(r);if(s!==null&&Dv(s),s=Ed(t,e,n,i),s===null&&sf(t,e,i,qu,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else sf(t,e,i,null,n)}}var qu=null;function Ed(t,e,n,i){if(qu=null,t=rp(i),t=_s(t),t!==null)if(e=Is(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Tv(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return qu=t,null}function zv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(YM()){case sp:return 1;case Cv:return 4;case Wu:case qM:return 16;case Pv:return 536870912;default:return 16}default:return 16}}var Br=null,up=null,wu=null;function kv(){if(wu)return wu;var t,e=up,n=e.length,i,r="value"in Br?Br.value:Br.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return wu=r.slice(t,1<i?1-i:void 0)}function Eu(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Cl(){return!0}function zm(){return!1}function ci(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Cl:zm,this.isPropagationStopped=zm,this}return Ht(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Cl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Cl)},persist:function(){},isPersistent:Cl}),e}var Wo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},cp=ci(Wo),dl=Ht({},Wo,{view:0,detail:0}),o1=ci(dl),Kc,Zc,ia,Mc=Ht({},dl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:fp,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ia&&(ia&&t.type==="mousemove"?(Kc=t.screenX-ia.screenX,Zc=t.screenY-ia.screenY):Zc=Kc=0,ia=t),Kc)},movementY:function(t){return"movementY"in t?t.movementY:Zc}}),km=ci(Mc),a1=Ht({},Mc,{dataTransfer:0}),l1=ci(a1),u1=Ht({},dl,{relatedTarget:0}),Qc=ci(u1),c1=Ht({},Wo,{animationName:0,elapsedTime:0,pseudoElement:0}),f1=ci(c1),d1=Ht({},Wo,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),h1=ci(d1),p1=Ht({},Wo,{data:0}),Bm=ci(p1),m1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},g1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},v1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function _1(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=v1[t])?!!e[t]:!1}function fp(){return _1}var x1=Ht({},dl,{key:function(t){if(t.key){var e=m1[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Eu(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?g1[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:fp,charCode:function(t){return t.type==="keypress"?Eu(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Eu(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),M1=ci(x1),y1=Ht({},Mc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Hm=ci(y1),S1=Ht({},dl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:fp}),w1=ci(S1),E1=Ht({},Wo,{propertyName:0,elapsedTime:0,pseudoElement:0}),T1=ci(E1),A1=Ht({},Mc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),b1=ci(A1),R1=[9,13,27,32],dp=mr&&"CompositionEvent"in window,Pa=null;mr&&"documentMode"in document&&(Pa=document.documentMode);var C1=mr&&"TextEvent"in window&&!Pa,Bv=mr&&(!dp||Pa&&8<Pa&&11>=Pa),Gm=" ",Vm=!1;function Hv(t,e){switch(t){case"keyup":return R1.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Gv(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var so=!1;function P1(t,e){switch(t){case"compositionend":return Gv(e);case"keypress":return e.which!==32?null:(Vm=!0,Gm);case"textInput":return t=e.data,t===Gm&&Vm?null:t;default:return null}}function L1(t,e){if(so)return t==="compositionend"||!dp&&Hv(t,e)?(t=kv(),wu=up=Br=null,so=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Bv&&e.locale!=="ko"?null:e.data;default:return null}}var I1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Wm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!I1[t.type]:e==="textarea"}function Vv(t,e,n,i){Mv(i),e=$u(e,"onChange"),0<e.length&&(n=new cp("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var La=null,Xa=null;function D1(t){e_(t,0)}function yc(t){var e=lo(t);if(hv(e))return t}function N1(t,e){if(t==="change")return e}var Wv=!1;if(mr){var Jc;if(mr){var jc="oninput"in document;if(!jc){var Xm=document.createElement("div");Xm.setAttribute("oninput","return;"),jc=typeof Xm.oninput=="function"}Jc=jc}else Jc=!1;Wv=Jc&&(!document.documentMode||9<document.documentMode)}function Ym(){La&&(La.detachEvent("onpropertychange",Xv),Xa=La=null)}function Xv(t){if(t.propertyName==="value"&&yc(Xa)){var e=[];Vv(e,Xa,t,rp(t)),Ev(D1,e)}}function U1(t,e,n){t==="focusin"?(Ym(),La=e,Xa=n,La.attachEvent("onpropertychange",Xv)):t==="focusout"&&Ym()}function F1(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return yc(Xa)}function O1(t,e){if(t==="click")return yc(e)}function z1(t,e){if(t==="input"||t==="change")return yc(e)}function k1(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var ki=typeof Object.is=="function"?Object.is:k1;function Ya(t,e){if(ki(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!od.call(e,r)||!ki(t[r],e[r]))return!1}return!0}function qm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function $m(t,e){var n=qm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=qm(n)}}function Yv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Yv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function qv(){for(var t=window,e=Hu();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Hu(t.document)}return e}function hp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function B1(t){var e=qv(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Yv(n.ownerDocument.documentElement,n)){if(i!==null&&hp(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=$m(n,s);var o=$m(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var H1=mr&&"documentMode"in document&&11>=document.documentMode,oo=null,Td=null,Ia=null,Ad=!1;function Km(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ad||oo==null||oo!==Hu(i)||(i=oo,"selectionStart"in i&&hp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ia&&Ya(Ia,i)||(Ia=i,i=$u(Td,"onSelect"),0<i.length&&(e=new cp("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=oo)))}function Pl(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var ao={animationend:Pl("Animation","AnimationEnd"),animationiteration:Pl("Animation","AnimationIteration"),animationstart:Pl("Animation","AnimationStart"),transitionend:Pl("Transition","TransitionEnd")},ef={},$v={};mr&&($v=document.createElement("div").style,"AnimationEvent"in window||(delete ao.animationend.animation,delete ao.animationiteration.animation,delete ao.animationstart.animation),"TransitionEvent"in window||delete ao.transitionend.transition);function Sc(t){if(ef[t])return ef[t];if(!ao[t])return t;var e=ao[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in $v)return ef[t]=e[n];return t}var Kv=Sc("animationend"),Zv=Sc("animationiteration"),Qv=Sc("animationstart"),Jv=Sc("transitionend"),jv=new Map,Zm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ss(t,e){jv.set(t,e),Ls(e,[t])}for(var tf=0;tf<Zm.length;tf++){var nf=Zm[tf],G1=nf.toLowerCase(),V1=nf[0].toUpperCase()+nf.slice(1);ss(G1,"on"+V1)}ss(Kv,"onAnimationEnd");ss(Zv,"onAnimationIteration");ss(Qv,"onAnimationStart");ss("dblclick","onDoubleClick");ss("focusin","onFocus");ss("focusout","onBlur");ss(Jv,"onTransitionEnd");Eo("onMouseEnter",["mouseout","mouseover"]);Eo("onMouseLeave",["mouseout","mouseover"]);Eo("onPointerEnter",["pointerout","pointerover"]);Eo("onPointerLeave",["pointerout","pointerover"]);Ls("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ls("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ls("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ls("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ls("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ls("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Sa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),W1=new Set("cancel close invalid load scroll toggle".split(" ").concat(Sa));function Qm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,GM(i,e,void 0,t),t.currentTarget=null}function e_(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;Qm(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;Qm(r,a,u),s=l}}}if(Vu)throw t=yd,Vu=!1,yd=null,t}function Pt(t,e){var n=e[Ld];n===void 0&&(n=e[Ld]=new Set);var i=t+"__bubble";n.has(i)||(t_(e,t,2,!1),n.add(i))}function rf(t,e,n){var i=0;e&&(i|=4),t_(n,t,i,e)}var Ll="_reactListening"+Math.random().toString(36).slice(2);function qa(t){if(!t[Ll]){t[Ll]=!0,lv.forEach(function(n){n!=="selectionchange"&&(W1.has(n)||rf(n,!1,t),rf(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Ll]||(e[Ll]=!0,rf("selectionchange",!1,e))}}function t_(t,e,n,i){switch(zv(e)){case 1:var r=r1;break;case 4:r=s1;break;default:r=lp}n=r.bind(null,e,n,t),r=void 0,!Md||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function sf(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=_s(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Ev(function(){var u=s,c=rp(n),h=[];e:{var d=jv.get(t);if(d!==void 0){var p=cp,g=t;switch(t){case"keypress":if(Eu(n)===0)break e;case"keydown":case"keyup":p=M1;break;case"focusin":g="focus",p=Qc;break;case"focusout":g="blur",p=Qc;break;case"beforeblur":case"afterblur":p=Qc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=km;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=l1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=w1;break;case Kv:case Zv:case Qv:p=f1;break;case Jv:p=T1;break;case"scroll":p=o1;break;case"wheel":p=b1;break;case"copy":case"cut":case"paste":p=h1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Hm}var x=(e&4)!==0,v=!x&&t==="scroll",f=x?d!==null?d+"Capture":null:d;x=[];for(var m=u,y;m!==null;){y=m;var M=y.stateNode;if(y.tag===5&&M!==null&&(y=M,f!==null&&(M=Ha(m,f),M!=null&&x.push($a(m,M,y)))),v)break;m=m.return}0<x.length&&(d=new p(d,g,null,n,c),h.push({event:d,listeners:x}))}}if(!(e&7)){e:{if(d=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",d&&n!==_d&&(g=n.relatedTarget||n.fromElement)&&(_s(g)||g[gr]))break e;if((p||d)&&(d=c.window===c?c:(d=c.ownerDocument)?d.defaultView||d.parentWindow:window,p?(g=n.relatedTarget||n.toElement,p=u,g=g?_s(g):null,g!==null&&(v=Is(g),g!==v||g.tag!==5&&g.tag!==6)&&(g=null)):(p=null,g=u),p!==g)){if(x=km,M="onMouseLeave",f="onMouseEnter",m="mouse",(t==="pointerout"||t==="pointerover")&&(x=Hm,M="onPointerLeave",f="onPointerEnter",m="pointer"),v=p==null?d:lo(p),y=g==null?d:lo(g),d=new x(M,m+"leave",p,n,c),d.target=v,d.relatedTarget=y,M=null,_s(c)===u&&(x=new x(f,m+"enter",g,n,c),x.target=y,x.relatedTarget=v,M=x),v=M,p&&g)t:{for(x=p,f=g,m=0,y=x;y;y=Ns(y))m++;for(y=0,M=f;M;M=Ns(M))y++;for(;0<m-y;)x=Ns(x),m--;for(;0<y-m;)f=Ns(f),y--;for(;m--;){if(x===f||f!==null&&x===f.alternate)break t;x=Ns(x),f=Ns(f)}x=null}else x=null;p!==null&&Jm(h,d,p,x,!1),g!==null&&v!==null&&Jm(h,v,g,x,!0)}}e:{if(d=u?lo(u):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var E=N1;else if(Wm(d))if(Wv)E=z1;else{E=F1;var w=U1}else(p=d.nodeName)&&p.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(E=O1);if(E&&(E=E(t,u))){Vv(h,E,n,c);break e}w&&w(t,d,u),t==="focusout"&&(w=d._wrapperState)&&w.controlled&&d.type==="number"&&hd(d,"number",d.value)}switch(w=u?lo(u):window,t){case"focusin":(Wm(w)||w.contentEditable==="true")&&(oo=w,Td=u,Ia=null);break;case"focusout":Ia=Td=oo=null;break;case"mousedown":Ad=!0;break;case"contextmenu":case"mouseup":case"dragend":Ad=!1,Km(h,n,c);break;case"selectionchange":if(H1)break;case"keydown":case"keyup":Km(h,n,c)}var _;if(dp)e:{switch(t){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else so?Hv(t,n)&&(S="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(S="onCompositionStart");S&&(Bv&&n.locale!=="ko"&&(so||S!=="onCompositionStart"?S==="onCompositionEnd"&&so&&(_=kv()):(Br=c,up="value"in Br?Br.value:Br.textContent,so=!0)),w=$u(u,S),0<w.length&&(S=new Bm(S,t,null,n,c),h.push({event:S,listeners:w}),_?S.data=_:(_=Gv(n),_!==null&&(S.data=_)))),(_=C1?P1(t,n):L1(t,n))&&(u=$u(u,"onBeforeInput"),0<u.length&&(c=new Bm("onBeforeInput","beforeinput",null,n,c),h.push({event:c,listeners:u}),c.data=_))}e_(h,e)})}function $a(t,e,n){return{instance:t,listener:e,currentTarget:n}}function $u(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Ha(t,n),s!=null&&i.unshift($a(t,s,r)),s=Ha(t,e),s!=null&&i.push($a(t,s,r))),t=t.return}return i}function Ns(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Jm(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=Ha(n,s),l!=null&&o.unshift($a(n,l,a))):r||(l=Ha(n,s),l!=null&&o.push($a(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var X1=/\r\n?/g,Y1=/\u0000|\uFFFD/g;function jm(t){return(typeof t=="string"?t:""+t).replace(X1,`
`).replace(Y1,"")}function Il(t,e,n){if(e=jm(e),jm(t)!==e&&n)throw Error(Re(425))}function Ku(){}var bd=null,Rd=null;function Cd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Pd=typeof setTimeout=="function"?setTimeout:void 0,q1=typeof clearTimeout=="function"?clearTimeout:void 0,e0=typeof Promise=="function"?Promise:void 0,$1=typeof queueMicrotask=="function"?queueMicrotask:typeof e0<"u"?function(t){return e0.resolve(null).then(t).catch(K1)}:Pd;function K1(t){setTimeout(function(){throw t})}function of(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),Wa(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);Wa(e)}function qr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function t0(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Xo=Math.random().toString(36).slice(2),qi="__reactFiber$"+Xo,Ka="__reactProps$"+Xo,gr="__reactContainer$"+Xo,Ld="__reactEvents$"+Xo,Z1="__reactListeners$"+Xo,Q1="__reactHandles$"+Xo;function _s(t){var e=t[qi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[gr]||n[qi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=t0(t);t!==null;){if(n=t[qi])return n;t=t0(t)}return e}t=n,n=t.parentNode}return null}function hl(t){return t=t[qi]||t[gr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function lo(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(Re(33))}function wc(t){return t[Ka]||null}var Id=[],uo=-1;function os(t){return{current:t}}function Lt(t){0>uo||(t.current=Id[uo],Id[uo]=null,uo--)}function Ct(t,e){uo++,Id[uo]=t.current,t.current=e}var ts={},bn=os(ts),$n=os(!1),Es=ts;function To(t,e){var n=t.type.contextTypes;if(!n)return ts;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Kn(t){return t=t.childContextTypes,t!=null}function Zu(){Lt($n),Lt(bn)}function n0(t,e,n){if(bn.current!==ts)throw Error(Re(168));Ct(bn,e),Ct($n,n)}function n_(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Re(108,UM(t)||"Unknown",r));return Ht({},n,i)}function Qu(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||ts,Es=bn.current,Ct(bn,t),Ct($n,$n.current),!0}function i0(t,e,n){var i=t.stateNode;if(!i)throw Error(Re(169));n?(t=n_(t,e,Es),i.__reactInternalMemoizedMergedChildContext=t,Lt($n),Lt(bn),Ct(bn,t)):Lt($n),Ct($n,n)}var ar=null,Ec=!1,af=!1;function i_(t){ar===null?ar=[t]:ar.push(t)}function J1(t){Ec=!0,i_(t)}function as(){if(!af&&ar!==null){af=!0;var t=0,e=Tt;try{var n=ar;for(Tt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}ar=null,Ec=!1}catch(r){throw ar!==null&&(ar=ar.slice(t+1)),Rv(sp,as),r}finally{Tt=e,af=!1}}return null}var co=[],fo=0,Ju=null,ju=0,pi=[],mi=0,Ts=null,lr=1,ur="";function gs(t,e){co[fo++]=ju,co[fo++]=Ju,Ju=t,ju=e}function r_(t,e,n){pi[mi++]=lr,pi[mi++]=ur,pi[mi++]=Ts,Ts=t;var i=lr;t=ur;var r=32-Fi(i)-1;i&=~(1<<r),n+=1;var s=32-Fi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,lr=1<<32-Fi(e)+r|n<<r|i,ur=s+t}else lr=1<<s|n<<r|i,ur=t}function pp(t){t.return!==null&&(gs(t,1),r_(t,1,0))}function mp(t){for(;t===Ju;)Ju=co[--fo],co[fo]=null,ju=co[--fo],co[fo]=null;for(;t===Ts;)Ts=pi[--mi],pi[mi]=null,ur=pi[--mi],pi[mi]=null,lr=pi[--mi],pi[mi]=null}var oi=null,ri=null,Nt=!1,Ii=null;function s_(t,e){var n=gi(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function r0(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,oi=t,ri=qr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,oi=t,ri=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Ts!==null?{id:lr,overflow:ur}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=gi(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,oi=t,ri=null,!0):!1;default:return!1}}function Dd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Nd(t){if(Nt){var e=ri;if(e){var n=e;if(!r0(t,e)){if(Dd(t))throw Error(Re(418));e=qr(n.nextSibling);var i=oi;e&&r0(t,e)?s_(i,n):(t.flags=t.flags&-4097|2,Nt=!1,oi=t)}}else{if(Dd(t))throw Error(Re(418));t.flags=t.flags&-4097|2,Nt=!1,oi=t}}}function s0(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;oi=t}function Dl(t){if(t!==oi)return!1;if(!Nt)return s0(t),Nt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Cd(t.type,t.memoizedProps)),e&&(e=ri)){if(Dd(t))throw o_(),Error(Re(418));for(;e;)s_(t,e),e=qr(e.nextSibling)}if(s0(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Re(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){ri=qr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}ri=null}}else ri=oi?qr(t.stateNode.nextSibling):null;return!0}function o_(){for(var t=ri;t;)t=qr(t.nextSibling)}function Ao(){ri=oi=null,Nt=!1}function gp(t){Ii===null?Ii=[t]:Ii.push(t)}var j1=Mr.ReactCurrentBatchConfig;function ra(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(Re(309));var i=n.stateNode}if(!i)throw Error(Re(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(Re(284));if(!n._owner)throw Error(Re(290,t))}return t}function Nl(t,e){throw t=Object.prototype.toString.call(e),Error(Re(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function o0(t){var e=t._init;return e(t._payload)}function a_(t){function e(f,m){if(t){var y=f.deletions;y===null?(f.deletions=[m],f.flags|=16):y.push(m)}}function n(f,m){if(!t)return null;for(;m!==null;)e(f,m),m=m.sibling;return null}function i(f,m){for(f=new Map;m!==null;)m.key!==null?f.set(m.key,m):f.set(m.index,m),m=m.sibling;return f}function r(f,m){return f=Qr(f,m),f.index=0,f.sibling=null,f}function s(f,m,y){return f.index=y,t?(y=f.alternate,y!==null?(y=y.index,y<m?(f.flags|=2,m):y):(f.flags|=2,m)):(f.flags|=1048576,m)}function o(f){return t&&f.alternate===null&&(f.flags|=2),f}function a(f,m,y,M){return m===null||m.tag!==6?(m=pf(y,f.mode,M),m.return=f,m):(m=r(m,y),m.return=f,m)}function l(f,m,y,M){var E=y.type;return E===ro?c(f,m,y.props.children,M,y.key):m!==null&&(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Ir&&o0(E)===m.type)?(M=r(m,y.props),M.ref=ra(f,m,y),M.return=f,M):(M=Lu(y.type,y.key,y.props,null,f.mode,M),M.ref=ra(f,m,y),M.return=f,M)}function u(f,m,y,M){return m===null||m.tag!==4||m.stateNode.containerInfo!==y.containerInfo||m.stateNode.implementation!==y.implementation?(m=mf(y,f.mode,M),m.return=f,m):(m=r(m,y.children||[]),m.return=f,m)}function c(f,m,y,M,E){return m===null||m.tag!==7?(m=Ss(y,f.mode,M,E),m.return=f,m):(m=r(m,y),m.return=f,m)}function h(f,m,y){if(typeof m=="string"&&m!==""||typeof m=="number")return m=pf(""+m,f.mode,y),m.return=f,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case wl:return y=Lu(m.type,m.key,m.props,null,f.mode,y),y.ref=ra(f,null,m),y.return=f,y;case io:return m=mf(m,f.mode,y),m.return=f,m;case Ir:var M=m._init;return h(f,M(m._payload),y)}if(Ma(m)||jo(m))return m=Ss(m,f.mode,y,null),m.return=f,m;Nl(f,m)}return null}function d(f,m,y,M){var E=m!==null?m.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return E!==null?null:a(f,m,""+y,M);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case wl:return y.key===E?l(f,m,y,M):null;case io:return y.key===E?u(f,m,y,M):null;case Ir:return E=y._init,d(f,m,E(y._payload),M)}if(Ma(y)||jo(y))return E!==null?null:c(f,m,y,M,null);Nl(f,y)}return null}function p(f,m,y,M,E){if(typeof M=="string"&&M!==""||typeof M=="number")return f=f.get(y)||null,a(m,f,""+M,E);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case wl:return f=f.get(M.key===null?y:M.key)||null,l(m,f,M,E);case io:return f=f.get(M.key===null?y:M.key)||null,u(m,f,M,E);case Ir:var w=M._init;return p(f,m,y,w(M._payload),E)}if(Ma(M)||jo(M))return f=f.get(y)||null,c(m,f,M,E,null);Nl(m,M)}return null}function g(f,m,y,M){for(var E=null,w=null,_=m,S=m=0,R=null;_!==null&&S<y.length;S++){_.index>S?(R=_,_=null):R=_.sibling;var T=d(f,_,y[S],M);if(T===null){_===null&&(_=R);break}t&&_&&T.alternate===null&&e(f,_),m=s(T,m,S),w===null?E=T:w.sibling=T,w=T,_=R}if(S===y.length)return n(f,_),Nt&&gs(f,S),E;if(_===null){for(;S<y.length;S++)_=h(f,y[S],M),_!==null&&(m=s(_,m,S),w===null?E=_:w.sibling=_,w=_);return Nt&&gs(f,S),E}for(_=i(f,_);S<y.length;S++)R=p(_,f,S,y[S],M),R!==null&&(t&&R.alternate!==null&&_.delete(R.key===null?S:R.key),m=s(R,m,S),w===null?E=R:w.sibling=R,w=R);return t&&_.forEach(function(P){return e(f,P)}),Nt&&gs(f,S),E}function x(f,m,y,M){var E=jo(y);if(typeof E!="function")throw Error(Re(150));if(y=E.call(y),y==null)throw Error(Re(151));for(var w=E=null,_=m,S=m=0,R=null,T=y.next();_!==null&&!T.done;S++,T=y.next()){_.index>S?(R=_,_=null):R=_.sibling;var P=d(f,_,T.value,M);if(P===null){_===null&&(_=R);break}t&&_&&P.alternate===null&&e(f,_),m=s(P,m,S),w===null?E=P:w.sibling=P,w=P,_=R}if(T.done)return n(f,_),Nt&&gs(f,S),E;if(_===null){for(;!T.done;S++,T=y.next())T=h(f,T.value,M),T!==null&&(m=s(T,m,S),w===null?E=T:w.sibling=T,w=T);return Nt&&gs(f,S),E}for(_=i(f,_);!T.done;S++,T=y.next())T=p(_,f,S,T.value,M),T!==null&&(t&&T.alternate!==null&&_.delete(T.key===null?S:T.key),m=s(T,m,S),w===null?E=T:w.sibling=T,w=T);return t&&_.forEach(function(I){return e(f,I)}),Nt&&gs(f,S),E}function v(f,m,y,M){if(typeof y=="object"&&y!==null&&y.type===ro&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case wl:e:{for(var E=y.key,w=m;w!==null;){if(w.key===E){if(E=y.type,E===ro){if(w.tag===7){n(f,w.sibling),m=r(w,y.props.children),m.return=f,f=m;break e}}else if(w.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Ir&&o0(E)===w.type){n(f,w.sibling),m=r(w,y.props),m.ref=ra(f,w,y),m.return=f,f=m;break e}n(f,w);break}else e(f,w);w=w.sibling}y.type===ro?(m=Ss(y.props.children,f.mode,M,y.key),m.return=f,f=m):(M=Lu(y.type,y.key,y.props,null,f.mode,M),M.ref=ra(f,m,y),M.return=f,f=M)}return o(f);case io:e:{for(w=y.key;m!==null;){if(m.key===w)if(m.tag===4&&m.stateNode.containerInfo===y.containerInfo&&m.stateNode.implementation===y.implementation){n(f,m.sibling),m=r(m,y.children||[]),m.return=f,f=m;break e}else{n(f,m);break}else e(f,m);m=m.sibling}m=mf(y,f.mode,M),m.return=f,f=m}return o(f);case Ir:return w=y._init,v(f,m,w(y._payload),M)}if(Ma(y))return g(f,m,y,M);if(jo(y))return x(f,m,y,M);Nl(f,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,m!==null&&m.tag===6?(n(f,m.sibling),m=r(m,y),m.return=f,f=m):(n(f,m),m=pf(y,f.mode,M),m.return=f,f=m),o(f)):n(f,m)}return v}var bo=a_(!0),l_=a_(!1),ec=os(null),tc=null,ho=null,vp=null;function _p(){vp=ho=tc=null}function xp(t){var e=ec.current;Lt(ec),t._currentValue=e}function Ud(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Mo(t,e){tc=t,vp=ho=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Xn=!0),t.firstContext=null)}function Mi(t){var e=t._currentValue;if(vp!==t)if(t={context:t,memoizedValue:e,next:null},ho===null){if(tc===null)throw Error(Re(308));ho=t,tc.dependencies={lanes:0,firstContext:t}}else ho=ho.next=t;return e}var xs=null;function Mp(t){xs===null?xs=[t]:xs.push(t)}function u_(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Mp(e)):(n.next=r.next,r.next=n),e.interleaved=n,vr(t,i)}function vr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Dr=!1;function yp(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function c_(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function dr(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function $r(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,xt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,vr(t,n)}return r=i.interleaved,r===null?(e.next=e,Mp(i)):(e.next=r.next,r.next=e),i.interleaved=e,vr(t,n)}function Tu(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,op(t,n)}}function a0(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function nc(t,e,n,i){var r=t.updateQueue;Dr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=t.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,c=u=l=null,a=s;do{var d=a.lane,p=a.eventTime;if((i&d)===d){c!==null&&(c=c.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var g=t,x=a;switch(d=e,p=n,x.tag){case 1:if(g=x.payload,typeof g=="function"){h=g.call(p,h,d);break e}h=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=x.payload,d=typeof g=="function"?g.call(p,h,d):g,d==null)break e;h=Ht({},h,d);break e;case 2:Dr=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,d=r.effects,d===null?r.effects=[a]:d.push(a))}else p={eventTime:p,lane:d,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=p,l=h):c=c.next=p,o|=d;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;d=a,a=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(c===null&&(l=h),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);bs|=o,t.lanes=o,t.memoizedState=h}}function l0(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(Re(191,r));r.call(i)}}}var pl={},Qi=os(pl),Za=os(pl),Qa=os(pl);function Ms(t){if(t===pl)throw Error(Re(174));return t}function Sp(t,e){switch(Ct(Qa,e),Ct(Za,t),Ct(Qi,pl),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:md(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=md(e,t)}Lt(Qi),Ct(Qi,e)}function Ro(){Lt(Qi),Lt(Za),Lt(Qa)}function f_(t){Ms(Qa.current);var e=Ms(Qi.current),n=md(e,t.type);e!==n&&(Ct(Za,t),Ct(Qi,n))}function wp(t){Za.current===t&&(Lt(Qi),Lt(Za))}var zt=os(0);function ic(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var lf=[];function Ep(){for(var t=0;t<lf.length;t++)lf[t]._workInProgressVersionPrimary=null;lf.length=0}var Au=Mr.ReactCurrentDispatcher,uf=Mr.ReactCurrentBatchConfig,As=0,Bt=null,Kt=null,rn=null,rc=!1,Da=!1,Ja=0,ey=0;function vn(){throw Error(Re(321))}function Tp(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!ki(t[n],e[n]))return!1;return!0}function Ap(t,e,n,i,r,s){if(As=s,Bt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Au.current=t===null||t.memoizedState===null?ry:sy,t=n(i,r),Da){s=0;do{if(Da=!1,Ja=0,25<=s)throw Error(Re(301));s+=1,rn=Kt=null,e.updateQueue=null,Au.current=oy,t=n(i,r)}while(Da)}if(Au.current=sc,e=Kt!==null&&Kt.next!==null,As=0,rn=Kt=Bt=null,rc=!1,e)throw Error(Re(300));return t}function bp(){var t=Ja!==0;return Ja=0,t}function Wi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rn===null?Bt.memoizedState=rn=t:rn=rn.next=t,rn}function yi(){if(Kt===null){var t=Bt.alternate;t=t!==null?t.memoizedState:null}else t=Kt.next;var e=rn===null?Bt.memoizedState:rn.next;if(e!==null)rn=e,Kt=t;else{if(t===null)throw Error(Re(310));Kt=t,t={memoizedState:Kt.memoizedState,baseState:Kt.baseState,baseQueue:Kt.baseQueue,queue:Kt.queue,next:null},rn===null?Bt.memoizedState=rn=t:rn=rn.next=t}return rn}function ja(t,e){return typeof e=="function"?e(t):e}function cf(t){var e=yi(),n=e.queue;if(n===null)throw Error(Re(311));n.lastRenderedReducer=t;var i=Kt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((As&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var h={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Bt.lanes|=c,bs|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,ki(i,e.memoizedState)||(Xn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Bt.lanes|=s,bs|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function ff(t){var e=yi(),n=e.queue;if(n===null)throw Error(Re(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);ki(s,e.memoizedState)||(Xn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function d_(){}function h_(t,e){var n=Bt,i=yi(),r=e(),s=!ki(i.memoizedState,r);if(s&&(i.memoizedState=r,Xn=!0),i=i.queue,Rp(g_.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||rn!==null&&rn.memoizedState.tag&1){if(n.flags|=2048,el(9,m_.bind(null,n,i,r,e),void 0,null),sn===null)throw Error(Re(349));As&30||p_(n,e,r)}return r}function p_(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Bt.updateQueue,e===null?(e={lastEffect:null,stores:null},Bt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function m_(t,e,n,i){e.value=n,e.getSnapshot=i,v_(e)&&__(t)}function g_(t,e,n){return n(function(){v_(e)&&__(t)})}function v_(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!ki(t,n)}catch{return!0}}function __(t){var e=vr(t,1);e!==null&&Oi(e,t,1,-1)}function u0(t){var e=Wi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ja,lastRenderedState:t},e.queue=t,t=t.dispatch=iy.bind(null,Bt,t),[e.memoizedState,t]}function el(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Bt.updateQueue,e===null?(e={lastEffect:null,stores:null},Bt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function x_(){return yi().memoizedState}function bu(t,e,n,i){var r=Wi();Bt.flags|=t,r.memoizedState=el(1|e,n,void 0,i===void 0?null:i)}function Tc(t,e,n,i){var r=yi();i=i===void 0?null:i;var s=void 0;if(Kt!==null){var o=Kt.memoizedState;if(s=o.destroy,i!==null&&Tp(i,o.deps)){r.memoizedState=el(e,n,s,i);return}}Bt.flags|=t,r.memoizedState=el(1|e,n,s,i)}function c0(t,e){return bu(8390656,8,t,e)}function Rp(t,e){return Tc(2048,8,t,e)}function M_(t,e){return Tc(4,2,t,e)}function y_(t,e){return Tc(4,4,t,e)}function S_(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function w_(t,e,n){return n=n!=null?n.concat([t]):null,Tc(4,4,S_.bind(null,e,t),n)}function Cp(){}function E_(t,e){var n=yi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Tp(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function T_(t,e){var n=yi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Tp(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function A_(t,e,n){return As&21?(ki(n,e)||(n=Lv(),Bt.lanes|=n,bs|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Xn=!0),t.memoizedState=n)}function ty(t,e){var n=Tt;Tt=n!==0&&4>n?n:4,t(!0);var i=uf.transition;uf.transition={};try{t(!1),e()}finally{Tt=n,uf.transition=i}}function b_(){return yi().memoizedState}function ny(t,e,n){var i=Zr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},R_(t))C_(e,n);else if(n=u_(t,e,n,i),n!==null){var r=Nn();Oi(n,t,i,r),P_(n,e,i)}}function iy(t,e,n){var i=Zr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(R_(t))C_(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,ki(a,o)){var l=e.interleaved;l===null?(r.next=r,Mp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=u_(t,e,r,i),n!==null&&(r=Nn(),Oi(n,t,i,r),P_(n,e,i))}}function R_(t){var e=t.alternate;return t===Bt||e!==null&&e===Bt}function C_(t,e){Da=rc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function P_(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,op(t,n)}}var sc={readContext:Mi,useCallback:vn,useContext:vn,useEffect:vn,useImperativeHandle:vn,useInsertionEffect:vn,useLayoutEffect:vn,useMemo:vn,useReducer:vn,useRef:vn,useState:vn,useDebugValue:vn,useDeferredValue:vn,useTransition:vn,useMutableSource:vn,useSyncExternalStore:vn,useId:vn,unstable_isNewReconciler:!1},ry={readContext:Mi,useCallback:function(t,e){return Wi().memoizedState=[t,e===void 0?null:e],t},useContext:Mi,useEffect:c0,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,bu(4194308,4,S_.bind(null,e,t),n)},useLayoutEffect:function(t,e){return bu(4194308,4,t,e)},useInsertionEffect:function(t,e){return bu(4,2,t,e)},useMemo:function(t,e){var n=Wi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Wi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=ny.bind(null,Bt,t),[i.memoizedState,t]},useRef:function(t){var e=Wi();return t={current:t},e.memoizedState=t},useState:u0,useDebugValue:Cp,useDeferredValue:function(t){return Wi().memoizedState=t},useTransition:function(){var t=u0(!1),e=t[0];return t=ty.bind(null,t[1]),Wi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Bt,r=Wi();if(Nt){if(n===void 0)throw Error(Re(407));n=n()}else{if(n=e(),sn===null)throw Error(Re(349));As&30||p_(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,c0(g_.bind(null,i,s,t),[t]),i.flags|=2048,el(9,m_.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Wi(),e=sn.identifierPrefix;if(Nt){var n=ur,i=lr;n=(i&~(1<<32-Fi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Ja++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=ey++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},sy={readContext:Mi,useCallback:E_,useContext:Mi,useEffect:Rp,useImperativeHandle:w_,useInsertionEffect:M_,useLayoutEffect:y_,useMemo:T_,useReducer:cf,useRef:x_,useState:function(){return cf(ja)},useDebugValue:Cp,useDeferredValue:function(t){var e=yi();return A_(e,Kt.memoizedState,t)},useTransition:function(){var t=cf(ja)[0],e=yi().memoizedState;return[t,e]},useMutableSource:d_,useSyncExternalStore:h_,useId:b_,unstable_isNewReconciler:!1},oy={readContext:Mi,useCallback:E_,useContext:Mi,useEffect:Rp,useImperativeHandle:w_,useInsertionEffect:M_,useLayoutEffect:y_,useMemo:T_,useReducer:ff,useRef:x_,useState:function(){return ff(ja)},useDebugValue:Cp,useDeferredValue:function(t){var e=yi();return Kt===null?e.memoizedState=t:A_(e,Kt.memoizedState,t)},useTransition:function(){var t=ff(ja)[0],e=yi().memoizedState;return[t,e]},useMutableSource:d_,useSyncExternalStore:h_,useId:b_,unstable_isNewReconciler:!1};function Pi(t,e){if(t&&t.defaultProps){e=Ht({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Fd(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Ht({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Ac={isMounted:function(t){return(t=t._reactInternals)?Is(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Nn(),r=Zr(t),s=dr(i,r);s.payload=e,n!=null&&(s.callback=n),e=$r(t,s,r),e!==null&&(Oi(e,t,r,i),Tu(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Nn(),r=Zr(t),s=dr(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=$r(t,s,r),e!==null&&(Oi(e,t,r,i),Tu(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Nn(),i=Zr(t),r=dr(n,i);r.tag=2,e!=null&&(r.callback=e),e=$r(t,r,i),e!==null&&(Oi(e,t,i,n),Tu(e,t,i))}};function f0(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Ya(n,i)||!Ya(r,s):!0}function L_(t,e,n){var i=!1,r=ts,s=e.contextType;return typeof s=="object"&&s!==null?s=Mi(s):(r=Kn(e)?Es:bn.current,i=e.contextTypes,s=(i=i!=null)?To(t,r):ts),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Ac,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function d0(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Ac.enqueueReplaceState(e,e.state,null)}function Od(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},yp(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Mi(s):(s=Kn(e)?Es:bn.current,r.context=To(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Fd(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Ac.enqueueReplaceState(r,r.state,null),nc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function Co(t,e){try{var n="",i=e;do n+=NM(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function df(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function zd(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var ay=typeof WeakMap=="function"?WeakMap:Map;function I_(t,e,n){n=dr(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){ac||(ac=!0,$d=i),zd(t,e)},n}function D_(t,e,n){n=dr(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){zd(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){zd(t,e),typeof i!="function"&&(Kr===null?Kr=new Set([this]):Kr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function h0(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new ay;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=yy.bind(null,t,e,n),e.then(t,t))}function p0(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function m0(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=dr(-1,1),e.tag=2,$r(n,e,1))),n.lanes|=1),t)}var ly=Mr.ReactCurrentOwner,Xn=!1;function Dn(t,e,n,i){e.child=t===null?l_(e,null,n,i):bo(e,t.child,n,i)}function g0(t,e,n,i,r){n=n.render;var s=e.ref;return Mo(e,r),i=Ap(t,e,n,i,s,r),n=bp(),t!==null&&!Xn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,_r(t,e,r)):(Nt&&n&&pp(e),e.flags|=1,Dn(t,e,i,r),e.child)}function v0(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Op(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,N_(t,e,s,i,r)):(t=Lu(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:Ya,n(o,i)&&t.ref===e.ref)return _r(t,e,r)}return e.flags|=1,t=Qr(s,i),t.ref=e.ref,t.return=e,e.child=t}function N_(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(Ya(s,i)&&t.ref===e.ref)if(Xn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(Xn=!0);else return e.lanes=t.lanes,_r(t,e,r)}return kd(t,e,n,i,r)}function U_(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ct(mo,ti),ti|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Ct(mo,ti),ti|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,Ct(mo,ti),ti|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,Ct(mo,ti),ti|=i;return Dn(t,e,r,n),e.child}function F_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function kd(t,e,n,i,r){var s=Kn(n)?Es:bn.current;return s=To(e,s),Mo(e,r),n=Ap(t,e,n,i,s,r),i=bp(),t!==null&&!Xn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,_r(t,e,r)):(Nt&&i&&pp(e),e.flags|=1,Dn(t,e,n,r),e.child)}function _0(t,e,n,i,r){if(Kn(n)){var s=!0;Qu(e)}else s=!1;if(Mo(e,r),e.stateNode===null)Ru(t,e),L_(e,n,i),Od(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=n.contextType;typeof u=="object"&&u!==null?u=Mi(u):(u=Kn(n)?Es:bn.current,u=To(e,u));var c=n.getDerivedStateFromProps,h=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&d0(e,o,i,u),Dr=!1;var d=e.memoizedState;o.state=d,nc(e,i,o,r),l=e.memoizedState,a!==i||d!==l||$n.current||Dr?(typeof c=="function"&&(Fd(e,n,c,i),l=e.memoizedState),(a=Dr||f0(e,n,a,i,d,l,u))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,c_(t,e),a=e.memoizedProps,u=e.type===e.elementType?a:Pi(e.type,a),o.props=u,h=e.pendingProps,d=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=Mi(l):(l=Kn(n)?Es:bn.current,l=To(e,l));var p=n.getDerivedStateFromProps;(c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||d!==l)&&d0(e,o,i,l),Dr=!1,d=e.memoizedState,o.state=d,nc(e,i,o,r);var g=e.memoizedState;a!==h||d!==g||$n.current||Dr?(typeof p=="function"&&(Fd(e,n,p,i),g=e.memoizedState),(u=Dr||f0(e,n,u,i,d,g,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,g,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,g,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),o.props=i,o.state=g,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),i=!1)}return Bd(t,e,n,i,s,r)}function Bd(t,e,n,i,r,s){F_(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&i0(e,n,!1),_r(t,e,s);i=e.stateNode,ly.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=bo(e,t.child,null,s),e.child=bo(e,null,a,s)):Dn(t,e,a,s),e.memoizedState=i.state,r&&i0(e,n,!0),e.child}function O_(t){var e=t.stateNode;e.pendingContext?n0(t,e.pendingContext,e.pendingContext!==e.context):e.context&&n0(t,e.context,!1),Sp(t,e.containerInfo)}function x0(t,e,n,i,r){return Ao(),gp(r),e.flags|=256,Dn(t,e,n,i),e.child}var Hd={dehydrated:null,treeContext:null,retryLane:0};function Gd(t){return{baseLanes:t,cachePool:null,transitions:null}}function z_(t,e,n){var i=e.pendingProps,r=zt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),Ct(zt,r&1),t===null)return Nd(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Cc(o,i,0,null),t=Ss(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Gd(n),e.memoizedState=Hd,t):Pp(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return uy(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Qr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Qr(a,s):(s=Ss(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?Gd(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=Hd,i}return s=t.child,t=s.sibling,i=Qr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Pp(t,e){return e=Cc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Ul(t,e,n,i){return i!==null&&gp(i),bo(e,t.child,null,n),t=Pp(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function uy(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=df(Error(Re(422))),Ul(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Cc({mode:"visible",children:i.children},r,0,null),s=Ss(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&bo(e,t.child,null,o),e.child.memoizedState=Gd(o),e.memoizedState=Hd,s);if(!(e.mode&1))return Ul(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Re(419)),i=df(s,i,void 0),Ul(t,e,o,i)}if(a=(o&t.childLanes)!==0,Xn||a){if(i=sn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,vr(t,r),Oi(i,t,r,-1))}return Fp(),i=df(Error(Re(421))),Ul(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=Sy.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,ri=qr(r.nextSibling),oi=e,Nt=!0,Ii=null,t!==null&&(pi[mi++]=lr,pi[mi++]=ur,pi[mi++]=Ts,lr=t.id,ur=t.overflow,Ts=e),e=Pp(e,i.children),e.flags|=4096,e)}function M0(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Ud(t.return,e,n)}function hf(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function k_(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Dn(t,e,i.children,n),i=zt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&M0(t,n,e);else if(t.tag===19)M0(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(Ct(zt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&ic(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),hf(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&ic(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}hf(e,!0,n,null,s);break;case"together":hf(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Ru(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function _r(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),bs|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(Re(153));if(e.child!==null){for(t=e.child,n=Qr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Qr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function cy(t,e,n){switch(e.tag){case 3:O_(e),Ao();break;case 5:f_(e);break;case 1:Kn(e.type)&&Qu(e);break;case 4:Sp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Ct(ec,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Ct(zt,zt.current&1),e.flags|=128,null):n&e.child.childLanes?z_(t,e,n):(Ct(zt,zt.current&1),t=_r(t,e,n),t!==null?t.sibling:null);Ct(zt,zt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return k_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Ct(zt,zt.current),i)break;return null;case 22:case 23:return e.lanes=0,U_(t,e,n)}return _r(t,e,n)}var B_,Vd,H_,G_;B_=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Vd=function(){};H_=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,Ms(Qi.current);var s=null;switch(n){case"input":r=fd(t,r),i=fd(t,i),s=[];break;case"select":r=Ht({},r,{value:void 0}),i=Ht({},i,{value:void 0}),s=[];break;case"textarea":r=pd(t,r),i=pd(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Ku)}gd(n,i);var o;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(ka.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(ka.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Pt("scroll",t),s||a===l||(s=[])):(s=s||[]).push(u,l))}n&&(s=s||[]).push("style",n);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};G_=function(t,e,n,i){n!==i&&(e.flags|=4)};function sa(t,e){if(!Nt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function _n(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function fy(t,e,n){var i=e.pendingProps;switch(mp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return _n(e),null;case 1:return Kn(e.type)&&Zu(),_n(e),null;case 3:return i=e.stateNode,Ro(),Lt($n),Lt(bn),Ep(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Dl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Ii!==null&&(Qd(Ii),Ii=null))),Vd(t,e),_n(e),null;case 5:wp(e);var r=Ms(Qa.current);if(n=e.type,t!==null&&e.stateNode!=null)H_(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Re(166));return _n(e),null}if(t=Ms(Qi.current),Dl(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[qi]=e,i[Ka]=s,t=(e.mode&1)!==0,n){case"dialog":Pt("cancel",i),Pt("close",i);break;case"iframe":case"object":case"embed":Pt("load",i);break;case"video":case"audio":for(r=0;r<Sa.length;r++)Pt(Sa[r],i);break;case"source":Pt("error",i);break;case"img":case"image":case"link":Pt("error",i),Pt("load",i);break;case"details":Pt("toggle",i);break;case"input":Cm(i,s),Pt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Pt("invalid",i);break;case"textarea":Lm(i,s),Pt("invalid",i)}gd(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Il(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Il(i.textContent,a,t),r=["children",""+a]):ka.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Pt("scroll",i)}switch(n){case"input":El(i),Pm(i,s,!0);break;case"textarea":El(i),Im(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Ku)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=gv(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[qi]=e,t[Ka]=i,B_(t,e,!1,!1),e.stateNode=t;e:{switch(o=vd(n,i),n){case"dialog":Pt("cancel",t),Pt("close",t),r=i;break;case"iframe":case"object":case"embed":Pt("load",t),r=i;break;case"video":case"audio":for(r=0;r<Sa.length;r++)Pt(Sa[r],t);r=i;break;case"source":Pt("error",t),r=i;break;case"img":case"image":case"link":Pt("error",t),Pt("load",t),r=i;break;case"details":Pt("toggle",t),r=i;break;case"input":Cm(t,i),r=fd(t,i),Pt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Ht({},i,{value:void 0}),Pt("invalid",t);break;case"textarea":Lm(t,i),r=pd(t,i),Pt("invalid",t);break;default:r=i}gd(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?xv(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&vv(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Ba(t,l):typeof l=="number"&&Ba(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(ka.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Pt("scroll",t):l!=null&&ep(t,s,l,o))}switch(n){case"input":El(t),Pm(t,i,!1);break;case"textarea":El(t),Im(t);break;case"option":i.value!=null&&t.setAttribute("value",""+es(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?go(t,!!i.multiple,s,!1):i.defaultValue!=null&&go(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Ku)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return _n(e),null;case 6:if(t&&e.stateNode!=null)G_(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Re(166));if(n=Ms(Qa.current),Ms(Qi.current),Dl(e)){if(i=e.stateNode,n=e.memoizedProps,i[qi]=e,(s=i.nodeValue!==n)&&(t=oi,t!==null))switch(t.tag){case 3:Il(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Il(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[qi]=e,e.stateNode=i}return _n(e),null;case 13:if(Lt(zt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Nt&&ri!==null&&e.mode&1&&!(e.flags&128))o_(),Ao(),e.flags|=98560,s=!1;else if(s=Dl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(Re(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Re(317));s[qi]=e}else Ao(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;_n(e),s=!1}else Ii!==null&&(Qd(Ii),Ii=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||zt.current&1?Qt===0&&(Qt=3):Fp())),e.updateQueue!==null&&(e.flags|=4),_n(e),null);case 4:return Ro(),Vd(t,e),t===null&&qa(e.stateNode.containerInfo),_n(e),null;case 10:return xp(e.type._context),_n(e),null;case 17:return Kn(e.type)&&Zu(),_n(e),null;case 19:if(Lt(zt),s=e.memoizedState,s===null)return _n(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)sa(s,!1);else{if(Qt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=ic(t),o!==null){for(e.flags|=128,sa(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Ct(zt,zt.current&1|2),e.child}t=t.sibling}s.tail!==null&&Xt()>Po&&(e.flags|=128,i=!0,sa(s,!1),e.lanes=4194304)}else{if(!i)if(t=ic(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),sa(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Nt)return _n(e),null}else 2*Xt()-s.renderingStartTime>Po&&n!==1073741824&&(e.flags|=128,i=!0,sa(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Xt(),e.sibling=null,n=zt.current,Ct(zt,i?n&1|2:n&1),e):(_n(e),null);case 22:case 23:return Up(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?ti&1073741824&&(_n(e),e.subtreeFlags&6&&(e.flags|=8192)):_n(e),null;case 24:return null;case 25:return null}throw Error(Re(156,e.tag))}function dy(t,e){switch(mp(e),e.tag){case 1:return Kn(e.type)&&Zu(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Ro(),Lt($n),Lt(bn),Ep(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return wp(e),null;case 13:if(Lt(zt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(Re(340));Ao()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Lt(zt),null;case 4:return Ro(),null;case 10:return xp(e.type._context),null;case 22:case 23:return Up(),null;case 24:return null;default:return null}}var Fl=!1,wn=!1,hy=typeof WeakSet=="function"?WeakSet:Set,Ve=null;function po(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Vt(t,e,i)}else n.current=null}function Wd(t,e,n){try{n()}catch(i){Vt(t,e,i)}}var y0=!1;function py(t,e){if(bd=Yu,t=qv(),hp(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,u=0,c=0,h=t,d=null;t:for(;;){for(var p;h!==n||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(p=h.firstChild)!==null;)d=h,h=p;for(;;){if(h===t)break t;if(d===n&&++u===r&&(a=o),d===s&&++c===i&&(l=o),(p=h.nextSibling)!==null)break;h=d,d=h.parentNode}h=p}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Rd={focusedElem:t,selectionRange:n},Yu=!1,Ve=e;Ve!==null;)if(e=Ve,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Ve=t;else for(;Ve!==null;){e=Ve;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var x=g.memoizedProps,v=g.memoizedState,f=e.stateNode,m=f.getSnapshotBeforeUpdate(e.elementType===e.type?x:Pi(e.type,x),v);f.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Re(163))}}catch(M){Vt(e,e.return,M)}if(t=e.sibling,t!==null){t.return=e.return,Ve=t;break}Ve=e.return}return g=y0,y0=!1,g}function Na(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Wd(e,n,s)}r=r.next}while(r!==i)}}function bc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Xd(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function V_(t){var e=t.alternate;e!==null&&(t.alternate=null,V_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[qi],delete e[Ka],delete e[Ld],delete e[Z1],delete e[Q1])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function W_(t){return t.tag===5||t.tag===3||t.tag===4}function S0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||W_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Yd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Ku));else if(i!==4&&(t=t.child,t!==null))for(Yd(t,e,n),t=t.sibling;t!==null;)Yd(t,e,n),t=t.sibling}function qd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(qd(t,e,n),t=t.sibling;t!==null;)qd(t,e,n),t=t.sibling}var cn=null,Li=!1;function Tr(t,e,n){for(n=n.child;n!==null;)X_(t,e,n),n=n.sibling}function X_(t,e,n){if(Zi&&typeof Zi.onCommitFiberUnmount=="function")try{Zi.onCommitFiberUnmount(xc,n)}catch{}switch(n.tag){case 5:wn||po(n,e);case 6:var i=cn,r=Li;cn=null,Tr(t,e,n),cn=i,Li=r,cn!==null&&(Li?(t=cn,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):cn.removeChild(n.stateNode));break;case 18:cn!==null&&(Li?(t=cn,n=n.stateNode,t.nodeType===8?of(t.parentNode,n):t.nodeType===1&&of(t,n),Wa(t)):of(cn,n.stateNode));break;case 4:i=cn,r=Li,cn=n.stateNode.containerInfo,Li=!0,Tr(t,e,n),cn=i,Li=r;break;case 0:case 11:case 14:case 15:if(!wn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Wd(n,e,o),r=r.next}while(r!==i)}Tr(t,e,n);break;case 1:if(!wn&&(po(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){Vt(n,e,a)}Tr(t,e,n);break;case 21:Tr(t,e,n);break;case 22:n.mode&1?(wn=(i=wn)||n.memoizedState!==null,Tr(t,e,n),wn=i):Tr(t,e,n);break;default:Tr(t,e,n)}}function w0(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new hy),e.forEach(function(i){var r=wy.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function Ai(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:cn=a.stateNode,Li=!1;break e;case 3:cn=a.stateNode.containerInfo,Li=!0;break e;case 4:cn=a.stateNode.containerInfo,Li=!0;break e}a=a.return}if(cn===null)throw Error(Re(160));X_(s,o,r),cn=null,Li=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Vt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Y_(e,t),e=e.sibling}function Y_(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Ai(e,t),Hi(t),i&4){try{Na(3,t,t.return),bc(3,t)}catch(x){Vt(t,t.return,x)}try{Na(5,t,t.return)}catch(x){Vt(t,t.return,x)}}break;case 1:Ai(e,t),Hi(t),i&512&&n!==null&&po(n,n.return);break;case 5:if(Ai(e,t),Hi(t),i&512&&n!==null&&po(n,n.return),t.flags&32){var r=t.stateNode;try{Ba(r,"")}catch(x){Vt(t,t.return,x)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&pv(r,s),vd(a,o);var u=vd(a,s);for(o=0;o<l.length;o+=2){var c=l[o],h=l[o+1];c==="style"?xv(r,h):c==="dangerouslySetInnerHTML"?vv(r,h):c==="children"?Ba(r,h):ep(r,c,h,u)}switch(a){case"input":dd(r,s);break;case"textarea":mv(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?go(r,!!s.multiple,p,!1):d!==!!s.multiple&&(s.defaultValue!=null?go(r,!!s.multiple,s.defaultValue,!0):go(r,!!s.multiple,s.multiple?[]:"",!1))}r[Ka]=s}catch(x){Vt(t,t.return,x)}}break;case 6:if(Ai(e,t),Hi(t),i&4){if(t.stateNode===null)throw Error(Re(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(x){Vt(t,t.return,x)}}break;case 3:if(Ai(e,t),Hi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Wa(e.containerInfo)}catch(x){Vt(t,t.return,x)}break;case 4:Ai(e,t),Hi(t);break;case 13:Ai(e,t),Hi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Dp=Xt())),i&4&&w0(t);break;case 22:if(c=n!==null&&n.memoizedState!==null,t.mode&1?(wn=(u=wn)||c,Ai(e,t),wn=u):Ai(e,t),Hi(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!c&&t.mode&1)for(Ve=t,c=t.child;c!==null;){for(h=Ve=c;Ve!==null;){switch(d=Ve,p=d.child,d.tag){case 0:case 11:case 14:case 15:Na(4,d,d.return);break;case 1:po(d,d.return);var g=d.stateNode;if(typeof g.componentWillUnmount=="function"){i=d,n=d.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(x){Vt(i,n,x)}}break;case 5:po(d,d.return);break;case 22:if(d.memoizedState!==null){T0(h);continue}}p!==null?(p.return=d,Ve=p):T0(h)}c=c.sibling}e:for(c=null,h=t;;){if(h.tag===5){if(c===null){c=h;try{r=h.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=_v("display",o))}catch(x){Vt(t,t.return,x)}}}else if(h.tag===6){if(c===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(x){Vt(t,t.return,x)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===t)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===t)break e;for(;h.sibling===null;){if(h.return===null||h.return===t)break e;c===h&&(c=null),h=h.return}c===h&&(c=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Ai(e,t),Hi(t),i&4&&w0(t);break;case 21:break;default:Ai(e,t),Hi(t)}}function Hi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(W_(n)){var i=n;break e}n=n.return}throw Error(Re(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Ba(r,""),i.flags&=-33);var s=S0(t);qd(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=S0(t);Yd(t,a,o);break;default:throw Error(Re(161))}}catch(l){Vt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function my(t,e,n){Ve=t,q_(t)}function q_(t,e,n){for(var i=(t.mode&1)!==0;Ve!==null;){var r=Ve,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Fl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||wn;a=Fl;var u=wn;if(Fl=o,(wn=l)&&!u)for(Ve=r;Ve!==null;)o=Ve,l=o.child,o.tag===22&&o.memoizedState!==null?A0(r):l!==null?(l.return=o,Ve=l):A0(r);for(;s!==null;)Ve=s,q_(s),s=s.sibling;Ve=r,Fl=a,wn=u}E0(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ve=s):E0(t)}}function E0(t){for(;Ve!==null;){var e=Ve;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:wn||bc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!wn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:Pi(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&l0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}l0(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var h=c.dehydrated;h!==null&&Wa(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Re(163))}wn||e.flags&512&&Xd(e)}catch(d){Vt(e,e.return,d)}}if(e===t){Ve=null;break}if(n=e.sibling,n!==null){n.return=e.return,Ve=n;break}Ve=e.return}}function T0(t){for(;Ve!==null;){var e=Ve;if(e===t){Ve=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Ve=n;break}Ve=e.return}}function A0(t){for(;Ve!==null;){var e=Ve;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{bc(4,e)}catch(l){Vt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Vt(e,r,l)}}var s=e.return;try{Xd(e)}catch(l){Vt(e,s,l)}break;case 5:var o=e.return;try{Xd(e)}catch(l){Vt(e,o,l)}}}catch(l){Vt(e,e.return,l)}if(e===t){Ve=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Ve=a;break}Ve=e.return}}var gy=Math.ceil,oc=Mr.ReactCurrentDispatcher,Lp=Mr.ReactCurrentOwner,xi=Mr.ReactCurrentBatchConfig,xt=0,sn=null,$t=null,hn=0,ti=0,mo=os(0),Qt=0,tl=null,bs=0,Rc=0,Ip=0,Ua=null,Gn=null,Dp=0,Po=1/0,or=null,ac=!1,$d=null,Kr=null,Ol=!1,Hr=null,lc=0,Fa=0,Kd=null,Cu=-1,Pu=0;function Nn(){return xt&6?Xt():Cu!==-1?Cu:Cu=Xt()}function Zr(t){return t.mode&1?xt&2&&hn!==0?hn&-hn:j1.transition!==null?(Pu===0&&(Pu=Lv()),Pu):(t=Tt,t!==0||(t=window.event,t=t===void 0?16:zv(t.type)),t):1}function Oi(t,e,n,i){if(50<Fa)throw Fa=0,Kd=null,Error(Re(185));fl(t,n,i),(!(xt&2)||t!==sn)&&(t===sn&&(!(xt&2)&&(Rc|=n),Qt===4&&Fr(t,hn)),Zn(t,i),n===1&&xt===0&&!(e.mode&1)&&(Po=Xt()+500,Ec&&as()))}function Zn(t,e){var n=t.callbackNode;jM(t,e);var i=Xu(t,t===sn?hn:0);if(i===0)n!==null&&Um(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Um(n),e===1)t.tag===0?J1(b0.bind(null,t)):i_(b0.bind(null,t)),$1(function(){!(xt&6)&&as()}),n=null;else{switch(Iv(i)){case 1:n=sp;break;case 4:n=Cv;break;case 16:n=Wu;break;case 536870912:n=Pv;break;default:n=Wu}n=tx(n,$_.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function $_(t,e){if(Cu=-1,Pu=0,xt&6)throw Error(Re(327));var n=t.callbackNode;if(yo()&&t.callbackNode!==n)return null;var i=Xu(t,t===sn?hn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=uc(t,i);else{e=i;var r=xt;xt|=2;var s=Z_();(sn!==t||hn!==e)&&(or=null,Po=Xt()+500,ys(t,e));do try{xy();break}catch(a){K_(t,a)}while(!0);_p(),oc.current=s,xt=r,$t!==null?e=0:(sn=null,hn=0,e=Qt)}if(e!==0){if(e===2&&(r=Sd(t),r!==0&&(i=r,e=Zd(t,r))),e===1)throw n=tl,ys(t,0),Fr(t,i),Zn(t,Xt()),n;if(e===6)Fr(t,i);else{if(r=t.current.alternate,!(i&30)&&!vy(r)&&(e=uc(t,i),e===2&&(s=Sd(t),s!==0&&(i=s,e=Zd(t,s))),e===1))throw n=tl,ys(t,0),Fr(t,i),Zn(t,Xt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(Re(345));case 2:vs(t,Gn,or);break;case 3:if(Fr(t,i),(i&130023424)===i&&(e=Dp+500-Xt(),10<e)){if(Xu(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Nn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Pd(vs.bind(null,t,Gn,or),e);break}vs(t,Gn,or);break;case 4:if(Fr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-Fi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Xt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*gy(i/1960))-i,10<i){t.timeoutHandle=Pd(vs.bind(null,t,Gn,or),i);break}vs(t,Gn,or);break;case 5:vs(t,Gn,or);break;default:throw Error(Re(329))}}}return Zn(t,Xt()),t.callbackNode===n?$_.bind(null,t):null}function Zd(t,e){var n=Ua;return t.current.memoizedState.isDehydrated&&(ys(t,e).flags|=256),t=uc(t,e),t!==2&&(e=Gn,Gn=n,e!==null&&Qd(e)),t}function Qd(t){Gn===null?Gn=t:Gn.push.apply(Gn,t)}function vy(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!ki(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Fr(t,e){for(e&=~Ip,e&=~Rc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Fi(e),i=1<<n;t[n]=-1,e&=~i}}function b0(t){if(xt&6)throw Error(Re(327));yo();var e=Xu(t,0);if(!(e&1))return Zn(t,Xt()),null;var n=uc(t,e);if(t.tag!==0&&n===2){var i=Sd(t);i!==0&&(e=i,n=Zd(t,i))}if(n===1)throw n=tl,ys(t,0),Fr(t,e),Zn(t,Xt()),n;if(n===6)throw Error(Re(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,vs(t,Gn,or),Zn(t,Xt()),null}function Np(t,e){var n=xt;xt|=1;try{return t(e)}finally{xt=n,xt===0&&(Po=Xt()+500,Ec&&as())}}function Rs(t){Hr!==null&&Hr.tag===0&&!(xt&6)&&yo();var e=xt;xt|=1;var n=xi.transition,i=Tt;try{if(xi.transition=null,Tt=1,t)return t()}finally{Tt=i,xi.transition=n,xt=e,!(xt&6)&&as()}}function Up(){ti=mo.current,Lt(mo)}function ys(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,q1(n)),$t!==null)for(n=$t.return;n!==null;){var i=n;switch(mp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Zu();break;case 3:Ro(),Lt($n),Lt(bn),Ep();break;case 5:wp(i);break;case 4:Ro();break;case 13:Lt(zt);break;case 19:Lt(zt);break;case 10:xp(i.type._context);break;case 22:case 23:Up()}n=n.return}if(sn=t,$t=t=Qr(t.current,null),hn=ti=e,Qt=0,tl=null,Ip=Rc=bs=0,Gn=Ua=null,xs!==null){for(e=0;e<xs.length;e++)if(n=xs[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}xs=null}return t}function K_(t,e){do{var n=$t;try{if(_p(),Au.current=sc,rc){for(var i=Bt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}rc=!1}if(As=0,rn=Kt=Bt=null,Da=!1,Ja=0,Lp.current=null,n===null||n.return===null){Qt=1,tl=e,$t=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=hn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,h=c.tag;if(!(c.mode&1)&&(h===0||h===11||h===15)){var d=c.alternate;d?(c.updateQueue=d.updateQueue,c.memoizedState=d.memoizedState,c.lanes=d.lanes):(c.updateQueue=null,c.memoizedState=null)}var p=p0(o);if(p!==null){p.flags&=-257,m0(p,o,a,s,e),p.mode&1&&h0(s,u,e),e=p,l=u;var g=e.updateQueue;if(g===null){var x=new Set;x.add(l),e.updateQueue=x}else g.add(l);break e}else{if(!(e&1)){h0(s,u,e),Fp();break e}l=Error(Re(426))}}else if(Nt&&a.mode&1){var v=p0(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),m0(v,o,a,s,e),gp(Co(l,a));break e}}s=l=Co(l,a),Qt!==4&&(Qt=2),Ua===null?Ua=[s]:Ua.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var f=I_(s,l,e);a0(s,f);break e;case 1:a=l;var m=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(Kr===null||!Kr.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=D_(s,a,e);a0(s,M);break e}}s=s.return}while(s!==null)}J_(n)}catch(E){e=E,$t===n&&n!==null&&($t=n=n.return);continue}break}while(!0)}function Z_(){var t=oc.current;return oc.current=sc,t===null?sc:t}function Fp(){(Qt===0||Qt===3||Qt===2)&&(Qt=4),sn===null||!(bs&268435455)&&!(Rc&268435455)||Fr(sn,hn)}function uc(t,e){var n=xt;xt|=2;var i=Z_();(sn!==t||hn!==e)&&(or=null,ys(t,e));do try{_y();break}catch(r){K_(t,r)}while(!0);if(_p(),xt=n,oc.current=i,$t!==null)throw Error(Re(261));return sn=null,hn=0,Qt}function _y(){for(;$t!==null;)Q_($t)}function xy(){for(;$t!==null&&!WM();)Q_($t)}function Q_(t){var e=ex(t.alternate,t,ti);t.memoizedProps=t.pendingProps,e===null?J_(t):$t=e,Lp.current=null}function J_(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=dy(n,e),n!==null){n.flags&=32767,$t=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Qt=6,$t=null;return}}else if(n=fy(n,e,ti),n!==null){$t=n;return}if(e=e.sibling,e!==null){$t=e;return}$t=e=t}while(e!==null);Qt===0&&(Qt=5)}function vs(t,e,n){var i=Tt,r=xi.transition;try{xi.transition=null,Tt=1,My(t,e,n,i)}finally{xi.transition=r,Tt=i}return null}function My(t,e,n,i){do yo();while(Hr!==null);if(xt&6)throw Error(Re(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(Re(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(e1(t,s),t===sn&&($t=sn=null,hn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Ol||(Ol=!0,tx(Wu,function(){return yo(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=xi.transition,xi.transition=null;var o=Tt;Tt=1;var a=xt;xt|=4,Lp.current=null,py(t,n),Y_(n,t),B1(Rd),Yu=!!bd,Rd=bd=null,t.current=n,my(n),XM(),xt=a,Tt=o,xi.transition=s}else t.current=n;if(Ol&&(Ol=!1,Hr=t,lc=r),s=t.pendingLanes,s===0&&(Kr=null),$M(n.stateNode),Zn(t,Xt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(ac)throw ac=!1,t=$d,$d=null,t;return lc&1&&t.tag!==0&&yo(),s=t.pendingLanes,s&1?t===Kd?Fa++:(Fa=0,Kd=t):Fa=0,as(),null}function yo(){if(Hr!==null){var t=Iv(lc),e=xi.transition,n=Tt;try{if(xi.transition=null,Tt=16>t?16:t,Hr===null)var i=!1;else{if(t=Hr,Hr=null,lc=0,xt&6)throw Error(Re(331));var r=xt;for(xt|=4,Ve=t.current;Ve!==null;){var s=Ve,o=s.child;if(Ve.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(Ve=u;Ve!==null;){var c=Ve;switch(c.tag){case 0:case 11:case 15:Na(8,c,s)}var h=c.child;if(h!==null)h.return=c,Ve=h;else for(;Ve!==null;){c=Ve;var d=c.sibling,p=c.return;if(V_(c),c===u){Ve=null;break}if(d!==null){d.return=p,Ve=d;break}Ve=p}}}var g=s.alternate;if(g!==null){var x=g.child;if(x!==null){g.child=null;do{var v=x.sibling;x.sibling=null,x=v}while(x!==null)}}Ve=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Ve=o;else e:for(;Ve!==null;){if(s=Ve,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Na(9,s,s.return)}var f=s.sibling;if(f!==null){f.return=s.return,Ve=f;break e}Ve=s.return}}var m=t.current;for(Ve=m;Ve!==null;){o=Ve;var y=o.child;if(o.subtreeFlags&2064&&y!==null)y.return=o,Ve=y;else e:for(o=m;Ve!==null;){if(a=Ve,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:bc(9,a)}}catch(E){Vt(a,a.return,E)}if(a===o){Ve=null;break e}var M=a.sibling;if(M!==null){M.return=a.return,Ve=M;break e}Ve=a.return}}if(xt=r,as(),Zi&&typeof Zi.onPostCommitFiberRoot=="function")try{Zi.onPostCommitFiberRoot(xc,t)}catch{}i=!0}return i}finally{Tt=n,xi.transition=e}}return!1}function R0(t,e,n){e=Co(n,e),e=I_(t,e,1),t=$r(t,e,1),e=Nn(),t!==null&&(fl(t,1,e),Zn(t,e))}function Vt(t,e,n){if(t.tag===3)R0(t,t,n);else for(;e!==null;){if(e.tag===3){R0(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Kr===null||!Kr.has(i))){t=Co(n,t),t=D_(e,t,1),e=$r(e,t,1),t=Nn(),e!==null&&(fl(e,1,t),Zn(e,t));break}}e=e.return}}function yy(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Nn(),t.pingedLanes|=t.suspendedLanes&n,sn===t&&(hn&n)===n&&(Qt===4||Qt===3&&(hn&130023424)===hn&&500>Xt()-Dp?ys(t,0):Ip|=n),Zn(t,e)}function j_(t,e){e===0&&(t.mode&1?(e=bl,bl<<=1,!(bl&130023424)&&(bl=4194304)):e=1);var n=Nn();t=vr(t,e),t!==null&&(fl(t,e,n),Zn(t,n))}function Sy(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),j_(t,n)}function wy(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(Re(314))}i!==null&&i.delete(e),j_(t,n)}var ex;ex=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||$n.current)Xn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Xn=!1,cy(t,e,n);Xn=!!(t.flags&131072)}else Xn=!1,Nt&&e.flags&1048576&&r_(e,ju,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Ru(t,e),t=e.pendingProps;var r=To(e,bn.current);Mo(e,n),r=Ap(null,e,i,t,r,n);var s=bp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Kn(i)?(s=!0,Qu(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,yp(e),r.updater=Ac,e.stateNode=r,r._reactInternals=e,Od(e,i,t,n),e=Bd(null,e,i,!0,s,n)):(e.tag=0,Nt&&s&&pp(e),Dn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Ru(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=Ty(i),t=Pi(i,t),r){case 0:e=kd(null,e,i,t,n);break e;case 1:e=_0(null,e,i,t,n);break e;case 11:e=g0(null,e,i,t,n);break e;case 14:e=v0(null,e,i,Pi(i.type,t),n);break e}throw Error(Re(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Pi(i,r),kd(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Pi(i,r),_0(t,e,i,r,n);case 3:e:{if(O_(e),t===null)throw Error(Re(387));i=e.pendingProps,s=e.memoizedState,r=s.element,c_(t,e),nc(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Co(Error(Re(423)),e),e=x0(t,e,i,n,r);break e}else if(i!==r){r=Co(Error(Re(424)),e),e=x0(t,e,i,n,r);break e}else for(ri=qr(e.stateNode.containerInfo.firstChild),oi=e,Nt=!0,Ii=null,n=l_(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Ao(),i===r){e=_r(t,e,n);break e}Dn(t,e,i,n)}e=e.child}return e;case 5:return f_(e),t===null&&Nd(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Cd(i,r)?o=null:s!==null&&Cd(i,s)&&(e.flags|=32),F_(t,e),Dn(t,e,o,n),e.child;case 6:return t===null&&Nd(e),null;case 13:return z_(t,e,n);case 4:return Sp(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=bo(e,null,i,n):Dn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Pi(i,r),g0(t,e,i,r,n);case 7:return Dn(t,e,e.pendingProps,n),e.child;case 8:return Dn(t,e,e.pendingProps.children,n),e.child;case 12:return Dn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Ct(ec,i._currentValue),i._currentValue=o,s!==null)if(ki(s.value,o)){if(s.children===r.children&&!$n.current){e=_r(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=dr(-1,n&-n),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Ud(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Re(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Ud(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Dn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Mo(e,n),r=Mi(r),i=i(r),e.flags|=1,Dn(t,e,i,n),e.child;case 14:return i=e.type,r=Pi(i,e.pendingProps),r=Pi(i.type,r),v0(t,e,i,r,n);case 15:return N_(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Pi(i,r),Ru(t,e),e.tag=1,Kn(i)?(t=!0,Qu(e)):t=!1,Mo(e,n),L_(e,i,r),Od(e,i,r,n),Bd(null,e,i,!0,t,n);case 19:return k_(t,e,n);case 22:return U_(t,e,n)}throw Error(Re(156,e.tag))};function tx(t,e){return Rv(t,e)}function Ey(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function gi(t,e,n,i){return new Ey(t,e,n,i)}function Op(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ty(t){if(typeof t=="function")return Op(t)?1:0;if(t!=null){if(t=t.$$typeof,t===np)return 11;if(t===ip)return 14}return 2}function Qr(t,e){var n=t.alternate;return n===null?(n=gi(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Lu(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")Op(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case ro:return Ss(n.children,r,s,e);case tp:o=8,r|=8;break;case ad:return t=gi(12,n,e,r|2),t.elementType=ad,t.lanes=s,t;case ld:return t=gi(13,n,e,r),t.elementType=ld,t.lanes=s,t;case ud:return t=gi(19,n,e,r),t.elementType=ud,t.lanes=s,t;case fv:return Cc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case uv:o=10;break e;case cv:o=9;break e;case np:o=11;break e;case ip:o=14;break e;case Ir:o=16,i=null;break e}throw Error(Re(130,t==null?t:typeof t,""))}return e=gi(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function Ss(t,e,n,i){return t=gi(7,t,i,e),t.lanes=n,t}function Cc(t,e,n,i){return t=gi(22,t,i,e),t.elementType=fv,t.lanes=n,t.stateNode={isHidden:!1},t}function pf(t,e,n){return t=gi(6,t,null,e),t.lanes=n,t}function mf(t,e,n){return e=gi(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function Ay(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=$c(0),this.expirationTimes=$c(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=$c(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function zp(t,e,n,i,r,s,o,a,l){return t=new Ay(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=gi(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},yp(s),t}function by(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:io,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function nx(t){if(!t)return ts;t=t._reactInternals;e:{if(Is(t)!==t||t.tag!==1)throw Error(Re(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Kn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Re(171))}if(t.tag===1){var n=t.type;if(Kn(n))return n_(t,n,e)}return e}function ix(t,e,n,i,r,s,o,a,l){return t=zp(n,i,!0,t,r,s,o,a,l),t.context=nx(null),n=t.current,i=Nn(),r=Zr(n),s=dr(i,r),s.callback=e??null,$r(n,s,r),t.current.lanes=r,fl(t,r,i),Zn(t,i),t}function Pc(t,e,n,i){var r=e.current,s=Nn(),o=Zr(r);return n=nx(n),e.context===null?e.context=n:e.pendingContext=n,e=dr(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=$r(r,e,o),t!==null&&(Oi(t,r,o,s),Tu(t,r,o)),o}function cc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function C0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function kp(t,e){C0(t,e),(t=t.alternate)&&C0(t,e)}function Ry(){return null}var rx=typeof reportError=="function"?reportError:function(t){console.error(t)};function Bp(t){this._internalRoot=t}Lc.prototype.render=Bp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(Re(409));Pc(t,e,null,null)};Lc.prototype.unmount=Bp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Rs(function(){Pc(null,t,null,null)}),e[gr]=null}};function Lc(t){this._internalRoot=t}Lc.prototype.unstable_scheduleHydration=function(t){if(t){var e=Uv();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Ur.length&&e!==0&&e<Ur[n].priority;n++);Ur.splice(n,0,t),n===0&&Ov(t)}};function Hp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Ic(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function P0(){}function Cy(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=cc(o);s.call(u)}}var o=ix(e,i,t,0,null,!1,!1,"",P0);return t._reactRootContainer=o,t[gr]=o.current,qa(t.nodeType===8?t.parentNode:t),Rs(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=cc(l);a.call(u)}}var l=zp(t,0,!1,null,null,!1,!1,"",P0);return t._reactRootContainer=l,t[gr]=l.current,qa(t.nodeType===8?t.parentNode:t),Rs(function(){Pc(e,l,n,i)}),l}function Dc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=cc(o);a.call(l)}}Pc(e,o,t,r)}else o=Cy(n,e,t,r,i);return cc(o)}Dv=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=ya(e.pendingLanes);n!==0&&(op(e,n|1),Zn(e,Xt()),!(xt&6)&&(Po=Xt()+500,as()))}break;case 13:Rs(function(){var i=vr(t,1);if(i!==null){var r=Nn();Oi(i,t,1,r)}}),kp(t,1)}};ap=function(t){if(t.tag===13){var e=vr(t,134217728);if(e!==null){var n=Nn();Oi(e,t,134217728,n)}kp(t,134217728)}};Nv=function(t){if(t.tag===13){var e=Zr(t),n=vr(t,e);if(n!==null){var i=Nn();Oi(n,t,e,i)}kp(t,e)}};Uv=function(){return Tt};Fv=function(t,e){var n=Tt;try{return Tt=t,e()}finally{Tt=n}};xd=function(t,e,n){switch(e){case"input":if(dd(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=wc(i);if(!r)throw Error(Re(90));hv(i),dd(i,r)}}}break;case"textarea":mv(t,n);break;case"select":e=n.value,e!=null&&go(t,!!n.multiple,e,!1)}};Sv=Np;wv=Rs;var Py={usingClientEntryPoint:!1,Events:[hl,lo,wc,Mv,yv,Np]},oa={findFiberByHostInstance:_s,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Ly={bundleType:oa.bundleType,version:oa.version,rendererPackageName:oa.rendererPackageName,rendererConfig:oa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Mr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Av(t),t===null?null:t.stateNode},findFiberByHostInstance:oa.findFiberByHostInstance||Ry,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var zl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zl.isDisabled&&zl.supportsFiber)try{xc=zl.inject(Ly),Zi=zl}catch{}}ui.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Py;ui.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Hp(e))throw Error(Re(200));return by(t,e,null,n)};ui.createRoot=function(t,e){if(!Hp(t))throw Error(Re(299));var n=!1,i="",r=rx;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=zp(t,1,!1,null,null,n,!1,i,r),t[gr]=e.current,qa(t.nodeType===8?t.parentNode:t),new Bp(e)};ui.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(Re(188)):(t=Object.keys(t).join(","),Error(Re(268,t)));return t=Av(e),t=t===null?null:t.stateNode,t};ui.flushSync=function(t){return Rs(t)};ui.hydrate=function(t,e,n){if(!Ic(e))throw Error(Re(200));return Dc(null,t,e,!0,n)};ui.hydrateRoot=function(t,e,n){if(!Hp(t))throw Error(Re(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=rx;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=ix(e,null,t,1,n??null,r,!1,s,o),t[gr]=e.current,qa(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Lc(e)};ui.render=function(t,e,n){if(!Ic(e))throw Error(Re(200));return Dc(null,t,e,!1,n)};ui.unmountComponentAtNode=function(t){if(!Ic(t))throw Error(Re(40));return t._reactRootContainer?(Rs(function(){Dc(null,null,t,!1,function(){t._reactRootContainer=null,t[gr]=null})}),!0):!1};ui.unstable_batchedUpdates=Np;ui.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Ic(n))throw Error(Re(200));if(t==null||t._reactInternals===void 0)throw Error(Re(38));return Dc(t,e,n,!1,i)};ui.version="18.3.1-next-f1338f8080-20240426";function sx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(sx)}catch(t){console.error(t)}}sx(),sv.exports=ui;var Iy=sv.exports,ox,L0=Iy;ox=L0.createRoot,L0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Gp="187",Dy=0,I0=1,Ny=2,Iu=1,ax=2,wa=3,Cs=0,Tn=1,Vn=2,ws=0,Oa=1,Jd=2,D0=3,N0=4,Uy=5,to=100,Fy=101,Oy=102,zy=103,ky=104,By=200,Hy=201,Gy=202,Vy=203,lx=204,ux=205,Wy=206,Xy=207,Yy=208,qy=209,$y=210,Ky=211,Zy=212,Qy=213,Jy=214,jd=0,eh=1,th=2,nl=3,nh=4,ih=5,rh=6,sh=7,Nc=0,jy=1,eS=2,hr=0,Vp=1,Wp=2,Xp=3,Uc=4,Yp=5,qp=6,$p=7,cx=300,Lo=301,il=302,gf=303,vf=304,rl=1e3,cr=1001,oh=1002,fn=1003,tS=1004,kl=1005,Yn=1006,_f=1007,Gr=1008,ii=1009,fx=1010,dx=1011,sl=1012,Kp=1013,Ji=1014,Ni=1015,Un=1016,Zp=1017,Qp=1018,Io=1020,hx=35902,px=35899,mx=1021,gx=1022,$i=1023,ns=1026,Vr=1027,Jp=1028,jp=1029,Ps=1030,em=1031,tm=1033,Du=33776,Nu=33777,Uu=33778,Fu=33779,ah=35840,lh=35841,uh=35842,ch=35843,fh=36196,dh=37492,hh=37496,ph=37488,mh=37489,fc=37490,gh=37491,vh=37808,_h=37809,xh=37810,Mh=37811,yh=37812,Sh=37813,wh=37814,Eh=37815,Th=37816,Ah=37817,bh=37818,Rh=37819,Ch=37820,Ph=37821,Lh=36492,Ih=36494,Dh=36495,Nh=36283,Uh=36284,dc=36285,Fh=36286,nS=3200,Do=0,iS=1,Or="",Wt="srgb",hc="srgb-linear",pc="linear",wt="srgb",xf=7680,rS=519,sS=512,oS=513,aS=514,vx=515,lS=516,uS=517,_x=518,xx=519,cS=35044,U0="300 es",Ui=2e3,ol=2001;function fS(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function mc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function dS(){const t=mc("canvas");return t.style.display="block",t}const F0={};function O0(...t){const e="THREE."+t.shift();console.log(e,...t)}function Mx(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function nt(...t){t=Mx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function yt(...t){t=Mx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Ou(...t){const e=t.join(" ");e in F0||(F0[e]=!0,nt(...t))}function hS(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const pS={[jd]:jd,[th]:rh,[nh]:nh,[nl]:ih,[eh]:eh,[rh]:th,[sh]:sh,[ih]:nl};class Ds{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mf=Math.PI/180,Oh=180/Math.PI;function ml(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[t&255]+xn[t>>8&255]+xn[t>>16&255]+xn[t>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[n&63|128]+xn[n>>8&255]+"-"+xn[n>>16&255]+xn[n>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function mt(t,e,n){return Math.max(e,Math.min(n,t))}function mS(t,e){return(t%e+e)%e}function yf(t,e,n){return(1-n)*t+n*e}function gS(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function nm(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vS(t,e){if(e.constructor===Float32Array)return t;const n=nm(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function _S(t,e){if(e.constructor===Float32Array)return t;const n=nm(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const vm=class vm{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=mt(this.x,e.x,n.x),this.y=mt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=mt(this.x,e,n),this.y=mt(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vm.prototype.isVector2=!0;let Xe=vm;class Si{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],h=i[r+3],d=s[o+0],p=s[o+1],g=s[o+2],x=s[o+3];if(h!==x||l!==d||u!==p||c!==g){let v=l*d+u*p+c*g+h*x;v<0&&(d=-d,p=-p,g=-g,x=-x,v=-v);let f=1-a;if(v<.9995){const m=Math.acos(v),y=Math.sin(m);f=Math.sin(f*m)/y,a=Math.sin(a*m)/y,l=l*f+d*a,u=u*f+p*a,c=c*f+g*a,h=h*f+x*a}else{l=l*f+d*a,u=u*f+p*a,c=c*f+g*a,h=h*f+x*a;const m=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=m,u*=m,c*=m,h*=m}}e[n]=l,e[n+1]=u,e[n+2]=c,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],h=s[o],d=s[o+1],p=s[o+2],g=s[o+3];return e[n]=a*g+c*h+l*p-u*d,e[n+1]=l*g+c*d+u*h-a*p,e[n+2]=u*g+c*p+a*d-l*h,e[n+3]=c*g-a*h-l*d-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),h=a(s/2),d=l(i/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*c*h+u*p*g,this._y=u*p*h-d*c*g,this._z=u*c*g+d*p*h,this._w=u*c*h-d*p*g;break;case"YXZ":this._x=d*c*h+u*p*g,this._y=u*p*h-d*c*g,this._z=u*c*g-d*p*h,this._w=u*c*h+d*p*g;break;case"ZXY":this._x=d*c*h-u*p*g,this._y=u*p*h+d*c*g,this._z=u*c*g+d*p*h,this._w=u*c*h-d*p*g;break;case"ZYX":this._x=d*c*h-u*p*g,this._y=u*p*h+d*c*g,this._z=u*c*g-d*p*h,this._w=u*c*h+d*p*g;break;case"YZX":this._x=d*c*h+u*p*g,this._y=u*p*h+d*c*g,this._z=u*c*g-d*p*h,this._w=u*c*h-d*p*g;break;case"XZY":this._x=d*c*h-u*p*g,this._y=u*p*h-d*c*g,this._z=u*c*g+d*p*h,this._w=u*c*h+d*p*g;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],u=n[2],c=n[6],h=n[10],d=i+a+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(c-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+u)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,u=n._z,c=n._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-n;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,n=Math.sin(n*u)/c,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const _m=class _m{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(z0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(z0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*n-s*r),h=2*(s*i-o*n);return this.x=n+l*u+o*h-a*c,this.y=i+l*c+a*u-s*h,this.z=r+l*h+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=mt(this.x,e.x,n.x),this.y=mt(this.y,e.y,n.y),this.z=mt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=mt(this.x,e,n),this.y=mt(this.y,e,n),this.z=mt(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Sf.copy(this).projectOnVector(e),this.sub(Sf)}reflect(e){return this.sub(Sf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_m.prototype.isVector3=!0;let k=_m;const Sf=new k,z0=new Si,xm=class xm{constructor(e,n,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u)}set(e,n,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=n,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],h=i[7],d=i[2],p=i[5],g=i[8],x=r[0],v=r[3],f=r[6],m=r[1],y=r[4],M=r[7],E=r[2],w=r[5],_=r[8];return s[0]=o*x+a*m+l*E,s[3]=o*v+a*y+l*w,s[6]=o*f+a*M+l*_,s[1]=u*x+c*m+h*E,s[4]=u*v+c*y+h*w,s[7]=u*f+c*M+h*_,s[2]=d*x+p*m+g*E,s[5]=d*v+p*y+g*w,s[8]=d*f+p*M+g*_,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return n*o*c-n*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=c*o-a*u,d=a*l-c*s,p=u*s-o*l,g=n*h+i*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=h*x,e[1]=(r*u-c*i)*x,e[2]=(a*i-r*o)*x,e[3]=d*x,e[4]=(c*n-r*l)*x,e[5]=(r*s-a*n)*x,e[6]=p*x,e[7]=(i*l-u*n)*x,e[8]=(o*n-i*s)*x,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+n,0,0,1),this}scale(e,n){return Ou("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wf.makeScale(e,n)),this}rotate(e){return Ou("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wf.makeRotation(-e)),this}translate(e,n){return Ou("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wf.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};xm.prototype.isMatrix3=!0;let it=xm;const wf=new it,k0=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),B0=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xS(){const t={enabled:!0,workingColorSpace:hc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===wt&&(r.r=pr(r.r),r.g=pr(r.g),r.b=pr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(r.r=So(r.r),r.g=So(r.g),r.b=So(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Or?pc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[hc]:{primaries:e,whitePoint:i,transfer:pc,toXYZ:k0,fromXYZ:B0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:i,transfer:wt,toXYZ:k0,fromXYZ:B0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),t}const pt=xS();function pr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function So(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Us;class MS{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Us===void 0&&(Us=mc("canvas")),Us.width=e.width,Us.height=e.height;const r=Us.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Us}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=mc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=pr(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(pr(n[i]/255)*255):n[i]=pr(n[i]);return{data:n,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let yS=0;class im{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yS++}),this.uuid=ml(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ef(r[o].image)):s.push(Ef(r[o]))}else s=Ef(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Ef(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?MS.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}let SS=0;const Tf=new k;class An extends Ds{constructor(e=An.DEFAULT_IMAGE,n=An.DEFAULT_MAPPING,i=cr,r=cr,s=Yn,o=Gr,a=$i,l=ii,u=An.DEFAULT_ANISOTROPY,c=Or){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:SS++}),this.uuid=ml(),this.name="",this.source=new im(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tf).x}get height(){return this.source.getSize(Tf).y}get depth(){return this.source.getSize(Tf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){nt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){nt(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rl:e.x=e.x-Math.floor(e.x);break;case cr:e.x=e.x<0?0:1;break;case oh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rl:e.y=e.y-Math.floor(e.y);break;case cr:e.y=e.y<0?0:1;break;case oh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=cx;An.DEFAULT_ANISOTROPY=1;const Mm=class Mm{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,u=l[0],c=l[4],h=l[8],d=l[1],p=l[5],g=l[9],x=l[2],v=l[6],f=l[10];if(Math.abs(c-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-v)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+v)<.1&&Math.abs(u+p+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const y=(u+1)/2,M=(p+1)/2,E=(f+1)/2,w=(c+d)/4,_=(h+x)/4,S=(g+v)/4;return y>M&&y>E?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=w/i,s=_/i):M>E?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=w/r,s=S/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=_/s,r=S/s),this.set(i,r,s,n),this}let m=Math.sqrt((v-g)*(v-g)+(h-x)*(h-x)+(d-c)*(d-c));return Math.abs(m)<.001&&(m=1),this.x=(v-g)/m,this.y=(h-x)/m,this.z=(d-c)/m,this.w=Math.acos((u+p+f-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=mt(this.x,e.x,n.x),this.y=mt(this.y,e.y,n.y),this.z=mt(this.z,e.z,n.z),this.w=mt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=mt(this.x,e,n),this.y=mt(this.y,e,n),this.z=mt(this.z,e,n),this.w=mt(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Mm.prototype.isVector4=!0;let kt=Mm;class wS extends Ds{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new kt(0,0,e,n),this.scissorTest=!1,this.viewport=new kt(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new An({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new im(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fn extends wS{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class yx extends An{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ES extends An{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const vc=class vc{constructor(e,n,i,r,s,o,a,l,u,c,h,d,p,g,x,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u,c,h,d,p,g,x,v)}set(e,n,i,r,s,o,a,l,u,c,h,d,p,g,x,v){const f=this.elements;return f[0]=e,f[4]=n,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=u,f[6]=c,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vc().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Fs.setFromMatrixColumn(e,0).length(),s=1/Fs.setFromMatrixColumn(e,1).length(),o=1/Fs.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=o*c,p=o*h,g=a*c,x=a*h;n[0]=l*c,n[4]=-l*h,n[8]=u,n[1]=p+g*u,n[5]=d-x*u,n[9]=-a*l,n[2]=x-d*u,n[6]=g+p*u,n[10]=o*l}else if(e.order==="YXZ"){const d=l*c,p=l*h,g=u*c,x=u*h;n[0]=d+x*a,n[4]=g*a-p,n[8]=o*u,n[1]=o*h,n[5]=o*c,n[9]=-a,n[2]=p*a-g,n[6]=x+d*a,n[10]=o*l}else if(e.order==="ZXY"){const d=l*c,p=l*h,g=u*c,x=u*h;n[0]=d-x*a,n[4]=-o*h,n[8]=g+p*a,n[1]=p+g*a,n[5]=o*c,n[9]=x-d*a,n[2]=-o*u,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const d=o*c,p=o*h,g=a*c,x=a*h;n[0]=l*c,n[4]=g*u-p,n[8]=d*u+x,n[1]=l*h,n[5]=x*u+d,n[9]=p*u-g,n[2]=-u,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*u,g=a*l,x=a*u;n[0]=l*c,n[4]=x-d*h,n[8]=g*h+p,n[1]=h,n[5]=o*c,n[9]=-a*c,n[2]=-u*c,n[6]=p*h+g,n[10]=d-x*h}else if(e.order==="XZY"){const d=o*l,p=o*u,g=a*l,x=a*u;n[0]=l*c,n[4]=-h,n[8]=u*c,n[1]=d*h+x,n[5]=o*c,n[9]=p*h-g,n[2]=g*h-p,n[6]=a*c,n[10]=x*h+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(TS,e,AS)}lookAt(e,n,i){const r=this.elements;return jn.subVectors(e,n),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Ar.crossVectors(i,jn),Ar.lengthSq()===0&&(Math.abs(i.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Ar.crossVectors(i,jn)),Ar.normalize(),Bl.crossVectors(jn,Ar),r[0]=Ar.x,r[4]=Bl.x,r[8]=jn.x,r[1]=Ar.y,r[5]=Bl.y,r[9]=jn.y,r[2]=Ar.z,r[6]=Bl.z,r[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],h=i[5],d=i[9],p=i[13],g=i[2],x=i[6],v=i[10],f=i[14],m=i[3],y=i[7],M=i[11],E=i[15],w=r[0],_=r[4],S=r[8],R=r[12],T=r[1],P=r[5],I=r[9],B=r[13],D=r[2],$=r[6],ee=r[10],V=r[14],X=r[3],H=r[7],O=r[11],Y=r[15];return s[0]=o*w+a*T+l*D+u*X,s[4]=o*_+a*P+l*$+u*H,s[8]=o*S+a*I+l*ee+u*O,s[12]=o*R+a*B+l*V+u*Y,s[1]=c*w+h*T+d*D+p*X,s[5]=c*_+h*P+d*$+p*H,s[9]=c*S+h*I+d*ee+p*O,s[13]=c*R+h*B+d*V+p*Y,s[2]=g*w+x*T+v*D+f*X,s[6]=g*_+x*P+v*$+f*H,s[10]=g*S+x*I+v*ee+f*O,s[14]=g*R+x*B+v*V+f*Y,s[3]=m*w+y*T+M*D+E*X,s[7]=m*_+y*P+M*$+E*H,s[11]=m*S+y*I+M*ee+E*O,s[15]=m*R+y*B+M*V+E*Y,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],h=e[6],d=e[10],p=e[14],g=e[3],x=e[7],v=e[11],f=e[15],m=l*p-u*d,y=a*p-u*h,M=a*d-l*h,E=o*p-u*c,w=o*d-l*c,_=o*h-a*c;return n*(x*m-v*y+f*M)-i*(g*m-v*E+f*w)+r*(g*y-x*E+f*_)-s*(g*M-x*w+v*_)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return n*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=e[9],d=e[10],p=e[11],g=e[12],x=e[13],v=e[14],f=e[15],m=n*a-i*o,y=n*l-r*o,M=n*u-s*o,E=i*l-r*a,w=i*u-s*a,_=r*u-s*l,S=c*x-h*g,R=c*v-d*g,T=c*f-p*g,P=h*v-d*x,I=h*f-p*x,B=d*f-p*v,D=m*B-y*I+M*P+E*T-w*R+_*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const $=1/D;return e[0]=(a*B-l*I+u*P)*$,e[1]=(r*I-i*B-s*P)*$,e[2]=(x*_-v*w+f*E)*$,e[3]=(d*w-h*_-p*E)*$,e[4]=(l*T-o*B-u*R)*$,e[5]=(n*B-r*T+s*R)*$,e[6]=(v*M-g*_-f*y)*$,e[7]=(c*_-d*M+p*y)*$,e[8]=(o*I-a*T+u*S)*$,e[9]=(i*T-n*I-s*S)*$,e[10]=(g*w-x*M+f*m)*$,e[11]=(h*M-c*w-p*m)*$,e[12]=(a*R-o*P-l*S)*$,e[13]=(n*P-i*R+r*S)*$,e[14]=(x*y-g*E-v*m)*$,e[15]=(c*E-h*y+d*m)*$,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,u=s+s,c=o+o,h=a+a,d=s*u,p=s*c,g=s*h,x=o*c,v=o*h,f=a*h,m=l*u,y=l*c,M=l*h,E=i.x,w=i.y,_=i.z;return r[0]=(1-(x+f))*E,r[1]=(p+M)*E,r[2]=(g-y)*E,r[3]=0,r[4]=(p-M)*w,r[5]=(1-(d+f))*w,r[6]=(v+m)*w,r[7]=0,r[8]=(g+y)*_,r[9]=(v-m)*_,r[10]=(1-(d+x))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let o=Fs.set(r[0],r[1],r[2]).length();const a=Fs.set(r[4],r[5],r[6]).length(),l=Fs.set(r[8],r[9],r[10]).length();s<0&&(o=-o),bi.copy(this);const u=1/o,c=1/a,h=1/l;return bi.elements[0]*=u,bi.elements[1]*=u,bi.elements[2]*=u,bi.elements[4]*=c,bi.elements[5]*=c,bi.elements[6]*=c,bi.elements[8]*=h,bi.elements[9]*=h,bi.elements[10]*=h,n.setFromRotationMatrix(bi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,n,i,r,s,o,a=Ui,l=!1){const u=this.elements,c=2*s/(n-e),h=2*s/(i-r),d=(n+e)/(n-e),p=(i+r)/(i-r);let g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===Ui)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===ol)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Ui,l=!1){const u=this.elements,c=2/(n-e),h=2/(i-r),d=-(n+e)/(n-e),p=-(i+r)/(i-r);let g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===Ui)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===ol)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=g,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};vc.prototype.isMatrix4=!0;let At=vc;const Fs=new k,bi=new At,TS=new k(0,0,0),AS=new k(1,1,1),Ar=new k,Bl=new k,jn=new k,H0=new At,G0=new Si;class Bi{constructor(e=0,n=0,i=0,r=Bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],h=r[2],d=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return H0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(H0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return G0.setFromEuler(this),this.setFromQuaternion(G0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bi.DEFAULT_ORDER="XYZ";class Sx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let bS=0;const V0=new k,Os=new Si,er=new At,Hl=new k,aa=new k,RS=new k,CS=new Si,W0=new k(1,0,0),X0=new k(0,1,0),Y0=new k(0,0,1),q0={type:"added"},PS={type:"removed"},zs={type:"childadded",child:null},Af={type:"childremoved",child:null};class on extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bS++}),this.uuid=ml(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=on.DEFAULT_UP.clone();const e=new k,n=new Bi,i=new Si,r=new k(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new At},normalMatrix:{value:new it}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=on.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Os.setFromAxisAngle(e,n),this.quaternion.multiply(Os),this}rotateOnWorldAxis(e,n){return Os.setFromAxisAngle(e,n),this.quaternion.premultiply(Os),this}rotateX(e){return this.rotateOnAxis(W0,e)}rotateY(e){return this.rotateOnAxis(X0,e)}rotateZ(e){return this.rotateOnAxis(Y0,e)}translateOnAxis(e,n){return V0.copy(e).applyQuaternion(this.quaternion),this.position.add(V0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(W0,e)}translateY(e){return this.translateOnAxis(X0,e)}translateZ(e){return this.translateOnAxis(Y0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(er.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Hl.copy(e):Hl.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?er.lookAt(aa,Hl,this.up):er.lookAt(Hl,aa,this.up),this.quaternion.setFromRotationMatrix(er),r&&(er.extractRotation(r.matrixWorld),Os.setFromRotationMatrix(er),this.quaternion.premultiply(Os.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(yt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(q0),zs.child=e,this.dispatchEvent(zs),zs.child=null):yt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(PS),Af.child=e,this.dispatchEvent(Af),Af.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),er.multiply(e.parent.matrixWorld)),e.applyMatrix4(er),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(q0),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,e,RS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,CS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}on.DEFAULT_UP=new k(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class St extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}}const LS={type:"move"};class bf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const x of e.hand.values()){const v=n.getJointPose(x,i),f=this._getHandJoint(u,x);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=c.position.distanceTo(h.position),p=.02,g=.005;u.inputState.pinching&&d>p+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=p-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(LS)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new St;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const wx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},br={h:0,s:0,l:0},Gl={h:0,s:0,l:0};function Rf(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class ze{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=pt.workingColorSpace){return this.r=e,this.g=n,this.b=i,pt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=pt.workingColorSpace){if(e=mS(e,1),n=mt(n,0,1),i=mt(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=Rf(o,s,e+1/3),this.g=Rf(o,s,e),this.b=Rf(o,s,e-1/3)}return pt.colorSpaceToWorking(this,r),this}setStyle(e,n=Wt){function i(s){s!==void 0&&parseFloat(s)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:nt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Wt){const i=wx[e.toLowerCase()];return i!==void 0?this.setHex(i,n):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}copyLinearToSRGB(e){return this.r=So(e.r),this.g=So(e.g),this.b=So(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return pt.workingToColorSpace(Mn.copy(this),e),Math.round(mt(Mn.r*255,0,255))*65536+Math.round(mt(Mn.g*255,0,255))*256+Math.round(mt(Mn.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=pt.workingColorSpace){pt.workingToColorSpace(Mn.copy(this),n);const i=Mn.r,r=Mn.g,s=Mn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const h=o-a;switch(u=c<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,n=pt.workingColorSpace){return pt.workingToColorSpace(Mn.copy(this),n),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=Wt){pt.workingToColorSpace(Mn.copy(this),e);const n=Mn.r,i=Mn.g,r=Mn.b;return e!==Wt?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(br),this.setHSL(br.h+e,br.s+n,br.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(br),e.getHSL(Gl);const i=yf(br.h,Gl.h,n),r=yf(br.s,Gl.s,n),s=yf(br.l,Gl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Mn=new ze;ze.NAMES=wx;class rm{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new ze(e),this.density=n}clone(){return new rm(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class sm extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Ri=new k,tr=new k,Cf=new k,nr=new k,ks=new k,Bs=new k,$0=new k,Pf=new k,Lf=new k,If=new k,Df=new kt,Nf=new kt,Uf=new kt;class Di{constructor(e=new k,n=new k,i=new k){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Ri.subVectors(e,n),r.cross(Ri);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Ri.subVectors(r,n),tr.subVectors(i,n),Cf.subVectors(e,n);const o=Ri.dot(Ri),a=Ri.dot(tr),l=Ri.dot(Cf),u=tr.dot(tr),c=tr.dot(Cf),h=o*u-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,p=(u*l-a*c)*d,g=(o*c-a*l)*d;return s.set(1-p-g,g,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,nr)===null?!1:nr.x>=0&&nr.y>=0&&nr.x+nr.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,nr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,nr.x),l.addScaledVector(o,nr.y),l.addScaledVector(a,nr.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return Df.setScalar(0),Nf.setScalar(0),Uf.setScalar(0),Df.fromBufferAttribute(e,n),Nf.fromBufferAttribute(e,i),Uf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Df,s.x),o.addScaledVector(Nf,s.y),o.addScaledVector(Uf,s.z),o}static isFrontFacing(e,n,i,r){return Ri.subVectors(i,n),tr.subVectors(e,n),Ri.cross(tr).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ri.subVectors(this.c,this.b),tr.subVectors(this.a,this.b),Ri.cross(tr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Di.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Di.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return Di.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Di.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Di.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;ks.subVectors(r,i),Bs.subVectors(s,i),Pf.subVectors(e,i);const l=ks.dot(Pf),u=Bs.dot(Pf);if(l<=0&&u<=0)return n.copy(i);Lf.subVectors(e,r);const c=ks.dot(Lf),h=Bs.dot(Lf);if(c>=0&&h<=c)return n.copy(r);const d=l*h-c*u;if(d<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),n.copy(i).addScaledVector(ks,o);If.subVectors(e,s);const p=ks.dot(If),g=Bs.dot(If);if(g>=0&&p<=g)return n.copy(s);const x=p*u-l*g;if(x<=0&&u>=0&&g<=0)return a=u/(u-g),n.copy(i).addScaledVector(Bs,a);const v=c*g-p*h;if(v<=0&&h-c>=0&&p-g>=0)return $0.subVectors(s,r),a=(h-c)/(h-c+(p-g)),n.copy(r).addScaledVector($0,a);const f=1/(v+x+d);return o=x*f,a=d*f,n.copy(i).addScaledVector(ks,o).addScaledVector(Bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ls{constructor(e=new k(1/0,1/0,1/0),n=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Ci.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Ci.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Ci.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ci):Ci.fromBufferAttribute(s,o),Ci.applyMatrix4(e.matrixWorld),this.expandByPoint(Ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vl.copy(i.boundingBox)),Vl.applyMatrix4(e.matrixWorld),this.union(Vl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ci),Ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(la),Wl.subVectors(this.max,la),Hs.subVectors(e.a,la),Gs.subVectors(e.b,la),Vs.subVectors(e.c,la),Rr.subVectors(Gs,Hs),Cr.subVectors(Vs,Gs),cs.subVectors(Hs,Vs);let n=[0,-Rr.z,Rr.y,0,-Cr.z,Cr.y,0,-cs.z,cs.y,Rr.z,0,-Rr.x,Cr.z,0,-Cr.x,cs.z,0,-cs.x,-Rr.y,Rr.x,0,-Cr.y,Cr.x,0,-cs.y,cs.x,0];return!Ff(n,Hs,Gs,Vs,Wl)||(n=[1,0,0,0,1,0,0,0,1],!Ff(n,Hs,Gs,Vs,Wl))?!1:(Xl.crossVectors(Rr,Cr),n=[Xl.x,Xl.y,Xl.z],Ff(n,Hs,Gs,Vs,Wl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ir[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ir[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ir[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ir[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ir[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ir[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ir[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ir[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ir),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ir=[new k,new k,new k,new k,new k,new k,new k,new k],Ci=new k,Vl=new ls,Hs=new k,Gs=new k,Vs=new k,Rr=new k,Cr=new k,cs=new k,la=new k,Wl=new k,Xl=new k,fs=new k;function Ff(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){fs.fromArray(t,s);const a=r.x*Math.abs(fs.x)+r.y*Math.abs(fs.y)+r.z*Math.abs(fs.z),l=e.dot(fs),u=n.dot(fs),c=i.dot(fs);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const qt=new k,Yl=new Xe;let IS=0;class an extends Ds{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:IS++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=cS,this.updateRanges=[],this.gpuType=Ni,this.version=0,this._normalizationScale=e!==void 0?nm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Yl.fromBufferAttribute(this,n),Yl.applyMatrix3(e),this.setXY(n,Yl.x,Yl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.applyMatrix3(e),this.setXYZ(n,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.applyMatrix4(e),this.setXYZ(n,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.applyNormalMatrix(e),this.setXYZ(n,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.transformDirection(e),this.setXYZ(n,qt.x,qt.y,qt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):vS(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):_S(e,this.array)}}class Ex extends an{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Tx extends an{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Mt extends an{constructor(e,n,i){super(new Float32Array(e),n,i)}}const DS=new ls,ua=new k,Of=new k;class Yo{constructor(e=new k,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):DS.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ua.subVectors(e,this.center);const n=ua.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(ua,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Of.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ua.copy(e.center).add(Of)),this.expandByPoint(ua.copy(e.center).sub(Of))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let NS=0;const di=new At,zf=new on,Ws=new k,ei=new ls,ca=new ls,nn=new k;class en extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:NS++}),this.uuid=ml(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fS(e)?Tx:Ex)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new it().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,n,i){return di.makeTranslation(e,n,i),this.applyMatrix4(di),this}scale(e,n,i){return di.makeScale(e,n,i),this.applyMatrix4(di),this}lookAt(e){return zf.lookAt(e),zf.updateMatrix(),this.applyMatrix4(zf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Mt(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ls);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];ei.setFromBufferAttribute(s),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const i=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];ca.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(ei.min,ca.min),ei.expandByPoint(nn),nn.addVectors(ei.max,ca.max),ei.expandByPoint(nn)):(ei.expandByPoint(ca.min),ei.expandByPoint(ca.max))}ei.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)nn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(nn));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)nn.fromBufferAttribute(a,u),l&&(Ws.fromBufferAttribute(e,u),nn.add(Ws)),r=Math.max(r,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new an(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new k,l[R]=new k;const c=new k,h=new k,d=new k,p=new Xe,g=new Xe,x=new Xe,v=new k,f=new k;function m(R,T,P){u[R]=u[T]=u[P]=1,c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,T),d.fromBufferAttribute(i,P),p.fromBufferAttribute(s,R),g.fromBufferAttribute(s,T),x.fromBufferAttribute(s,P),h.sub(c),d.sub(c),g.sub(p),x.sub(p);const I=1/(g.x*x.y-x.x*g.y);isFinite(I)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(I),f.copy(d).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(I),a[R].add(v),a[T].add(v),a[P].add(v),l[R].add(f),l[T].add(f),l[P].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,T=y.length;R<T;++R){const P=y[R],I=P.start,B=P.count;for(let D=I,$=I+B;D<$;D+=3)m(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const M=new k,E=new k,w=new k,_=new k;function S(R){w.fromBufferAttribute(r,R),_.copy(w);const T=a[R];M.copy(T),M.sub(w.multiplyScalar(w.dot(T))).normalize(),E.crossVectors(_,T);const I=E.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,I)}for(let R=0,T=i.count;R<T;++R)u[R]&&S(R);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new an(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new k,s=new k,o=new k,a=new k,l=new k,u=new k,c=new k,h=new k;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),x=e.getX(d+1),v=e.getX(d+2);r.fromBufferAttribute(n,g),s.fromBufferAttribute(n,x),o.fromBufferAttribute(n,v),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),u.fromBufferAttribute(i,v),a.add(c),l.add(c),u.add(c),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(v,u.x,u.y,u.z)}else for(let d=0,p=n.count;d<p;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)nn.fromBufferAttribute(e,n),nn.normalize(),e.setXYZ(n,nn.x,nn.y,nn.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,h=a.normalized,d=new u.constructor(l.length*c);let p=0,g=0;for(let x=0,v=l.length;x<v;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*c;for(let f=0;f<c;f++)d[g++]=u[p++]}return new an(d,c,h)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new en,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);n.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,h=u.length;c<h;c++){const d=u[c],p=e(d,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,d=u.length;h<d;h++){const p=u[h];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(n))}const s=e.morphAttributes;for(const u in s){const c=[],h=s[u];for(let d=0,p=h.length;d<p;d++)c.push(h[d].clone(n));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const kf=new k,US=new k,FS=new it;class Nr{constructor(e=new k(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=kf.subVectors(i,n).cross(US.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(kf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||FS.getNormalMatrix(e),r=this.coplanarPoint(kf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let OS=0;class yr extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:OS++}),this.uuid=ml(),this.name="",this.type="Material",this.blending=Oa,this.side=Cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lx,this.blendDst=ux,this.blendEquation=to,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=nl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xf,this.stencilZFail=xf,this.stencilZPass=xf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){nt(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){nt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Nr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Xe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const rr=new k,Bf=new k,ql=new k,$l=new k;class Ax{constructor(e=new k,n=new k(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rr)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=rr.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(rr.copy(this.origin).addScaledVector(this.direction,n),rr.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Bf.copy(e).add(n).multiplyScalar(.5),ql.copy(n).sub(e).normalize(),$l.copy(this.origin).sub(Bf);const s=e.distanceTo(n)*.5,o=-this.direction.dot(ql),a=$l.dot(this.direction),l=-$l.dot(ql),u=$l.lengthSq(),c=Math.abs(1-o*o);let h,d,p,g;if(c>0)if(h=o*l-a,d=o*a-l,g=s*c,h>=0)if(d>=-g)if(d<=g){const x=1/c;h*=x,d*=x,p=h*(h+o*d+2*a)+d*(o*h+d+2*l)+u}else d=s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+u;else d=-s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+u;else d<=-g?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+u):d<=g?(h=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+u):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+u);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Bf).addScaledVector(ql,d),p}intersectSphere(e,n){if(e.radius<0)return null;rr.subVectors(e.center,this.origin);const i=rr.dot(this.direction),r=rr.dot(rr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,r=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,r=(e.min.x-d.x)*u),c>=0?(s=(e.min.y-d.y)*c,o=(e.max.y-d.y)*c):(s=(e.max.y-d.y)*c,o=(e.min.y-d.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,rr)!==null}intersectTriangle(e,n,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=e.x-o.x,d=e.y-o.y,p=e.z-o.z,g=n.x-o.x,x=n.y-o.y,v=n.z-o.z,f=i.x-o.x,m=i.y-o.y,y=i.z-o.z,M=Math.abs(l),E=Math.abs(u),w=Math.abs(c);let _,S,R,T,P,I,B,D,$,ee,V,X;if(M>=E&&M>=w?(R=l,I=h,$=g,X=f,l>=0?(_=u,S=c,T=d,P=p,B=x,D=v,ee=m,V=y):(_=c,S=u,T=p,P=d,B=v,D=x,ee=y,V=m)):E>=w?(R=u,I=d,$=x,X=m,u>=0?(_=c,S=l,T=p,P=h,B=v,D=g,ee=y,V=f):(_=l,S=c,T=h,P=p,B=g,D=v,ee=f,V=y)):(R=c,I=p,$=v,X=y,c>=0?(_=l,S=u,T=h,P=d,B=g,D=x,ee=f,V=m):(_=u,S=l,T=d,P=h,B=x,D=g,ee=m,V=f)),R===0)return null;const H=_/R,O=S/R,Y=1/R,he=T-H*I,ce=P-O*I,W=B-H*$,ae=D-O*$,pe=ee-H*X,ve=V-O*X,xe=pe*ae-ve*W,Le=he*ve-ce*pe,We=W*ce-ae*he;if(r){if(xe<0||Le<0||We<0)return null}else if((xe<0||Le<0||We<0)&&(xe>0||Le>0||We>0))return null;const fe=xe+Le+We;if(fe===0)return null;const we=Y*(xe*I+Le*$+We*X);return(fe>0?we<0:we>0)?null:this.at(we/fe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class No extends yr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const K0=new At,ds=new Ax,Kl=new Yo,Z0=new k,Zl=new k,Ql=new k,Jl=new k,Hf=new k,jl=new k,Q0=new k,eu=new k;class qe extends on{constructor(e=new en,n=new No){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){jl.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],h=s[l];c!==0&&(Hf.fromBufferAttribute(h,e),o?jl.addScaledVector(Hf,c):jl.addScaledVector(Hf.sub(n),c))}n.add(jl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Kl.copy(i.boundingSphere),Kl.applyMatrix4(s),ds.copy(e.ray).recast(e.near),!(Kl.containsPoint(ds.origin)===!1&&(ds.intersectSphere(Kl,Z0)===null||ds.origin.distanceToSquared(Z0)>(e.far-e.near)**2))&&(K0.copy(s).invert(),ds.copy(e.ray).applyMatrix4(K0),!(i.boundingBox!==null&&ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,ds)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const v=d[g],f=o[v.materialIndex],m=Math.max(v.start,p.start),y=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let M=m,E=y;M<E;M+=3){const w=a.getX(M),_=a.getX(M+1),S=a.getX(M+2);r=tu(this,f,e,i,u,c,h,w,_,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let v=g,f=x;v<f;v+=3){const m=a.getX(v),y=a.getX(v+1),M=a.getX(v+2);r=tu(this,o,e,i,u,c,h,m,y,M),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const v=d[g],f=o[v.materialIndex],m=Math.max(v.start,p.start),y=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let M=m,E=y;M<E;M+=3){const w=M,_=M+1,S=M+2;r=tu(this,f,e,i,u,c,h,w,_,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let v=g,f=x;v<f;v+=3){const m=v,y=v+1,M=v+2;r=tu(this,o,e,i,u,c,h,m,y,M),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}}}function zS(t,e,n,i,r,s,o,a){let l;if(e.side===Tn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Cs,a),l===null)return null;eu.copy(a),eu.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(eu);return u<n.near||u>n.far?null:{distance:u,point:eu.clone(),object:t}}function tu(t,e,n,i,r,s,o,a,l,u){t.getVertexPosition(a,Zl),t.getVertexPosition(l,Ql),t.getVertexPosition(u,Jl);const c=zS(t,e,n,i,Zl,Ql,Jl,Q0);if(c){const h=new k;Di.getBarycoord(Q0,Zl,Ql,Jl,h),r&&(c.uv=Di.getInterpolatedAttribute(r,a,l,u,h,new Xe)),s&&(c.uv1=Di.getInterpolatedAttribute(s,a,l,u,h,new Xe)),o&&(c.normal=Di.getInterpolatedAttribute(o,a,l,u,h,new k),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a,b:l,c:u,normal:new k,materialIndex:0};Di.getNormal(Zl,Ql,Jl,d.normal),c.face=d,c.barycoord=h}return c}class bx extends An{constructor(e=null,n=1,i=1,r,s,o,a,l,u=fn,c=fn,h,d){super(null,o,a,l,u,c,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class J0 extends an{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Xs=new At,j0=new At,nu=[],eg=new ls,kS=new At,fa=new qe,da=new Yo;class zr extends qe{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new J0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,kS)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new ls),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Xs),eg.copy(e.boundingBox).applyMatrix4(Xs),this.boundingBox.union(eg)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Xs),da.copy(e.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(da)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(fa.geometry=this.geometry,fa.material=this.material,fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),da.copy(this.boundingSphere),da.applyMatrix4(i),e.ray.intersectsSphere(da)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Xs),j0.multiplyMatrices(i,Xs),fa.matrixWorld=j0,fa.raycast(e,nu);for(let o=0,a=nu.length;o<a;o++){const l=nu[o];l.instanceId=s,l.object=this,n.push(l)}nu.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new J0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new bx(new Float32Array(r*this.count),r,this.count,Jp,Ni));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const hs=new Yo,BS=new Xe(.5,.5),iu=new k;class al{constructor(e=new Nr,n=new Nr,i=new Nr,r=new Nr,s=new Nr,o=new Nr){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ui,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],h=s[5],d=s[6],p=s[7],g=s[8],x=s[9],v=s[10],f=s[11],m=s[12],y=s[13],M=s[14],E=s[15];if(r[0].setComponents(u-o,p-c,f-g,E-m).normalize(),r[1].setComponents(u+o,p+c,f+g,E+m).normalize(),r[2].setComponents(u+a,p+h,f+x,E+y).normalize(),r[3].setComponents(u-a,p-h,f-x,E-y).normalize(),i)r[4].setComponents(l,d,v,M).normalize(),r[5].setComponents(u-l,p-d,f-v,E-M).normalize();else if(r[4].setComponents(u-l,p-d,f-v,E-M).normalize(),n===Ui)r[5].setComponents(u+l,p+d,f+v,E+M).normalize();else if(n===ol)r[5].setComponents(l,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),hs.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(e){hs.center.set(0,0,0);const n=BS.distanceTo(e.center);return hs.radius=.7071067811865476+n,hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(iu.x=r.normal.x>0?e.max.x:e.min.x,iu.y=r.normal.y>0?e.max.y:e.min.y,iu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(iu)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const tg=new At;class om{constructor(){this.coordinateSystem=Ui,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];tg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new al),i[r].setFromProjectionMatrix(tg,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new al),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new om().copy(this)}}class HS extends yr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ng=new At,zh=new Ax,ru=new Yo,su=new k;class GS extends on{constructor(e=new en,n=new HS){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ru.copy(i.boundingSphere),ru.applyMatrix4(r),ru.radius+=s,e.ray.intersectsSphere(ru)===!1)return;ng.copy(r).invert(),zh.copy(e.ray).applyMatrix4(ng);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,h=i.attributes.position;if(u!==null){const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,x=p;g<x;g++){const v=u.getX(g);su.fromBufferAttribute(h,v),ig(su,v,l,r,e,n,this)}}else{const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=d,x=p;g<x;g++)su.fromBufferAttribute(h,g),ig(su,g,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ig(t,e,n,i,r,s,o){const a=zh.distanceSqToPoint(t);if(a<n){const l=new k;zh.closestPointToPoint(t,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Rx extends An{constructor(e=[],n=Lo,i,r,s,o,a,l,u,c){super(e,n,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class am extends An{constructor(e,n,i,r,s,o,a,l,u){super(e,n,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Uo extends An{constructor(e,n,i=Ji,r,s,o,a=fn,l=fn,u,c=ns,h=1){if(c!==ns&&c!==Vr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:n,depth:h};super(d,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new im(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class Cx extends Uo{constructor(e,n=Ji,i=Lo,r,s,o=fn,a=fn,l,u=ns){const c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,n,i,r,s,o,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Px extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class zi extends en{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],h=[];let d=0,p=0;g("z","y","x",-1,-1,i,n,e,o,s,0),g("z","y","x",1,-1,i,n,-e,o,s,1),g("x","z","y",1,1,e,i,n,r,o,2),g("x","z","y",1,-1,e,i,-n,r,o,3),g("x","y","z",1,-1,e,n,i,r,s,4),g("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Mt(u,3)),this.setAttribute("normal",new Mt(c,3)),this.setAttribute("uv",new Mt(h,2));function g(x,v,f,m,y,M,E,w,_,S,R){const T=M/_,P=E/S,I=M/2,B=E/2,D=w/2,$=_+1,ee=S+1;let V=0,X=0;const H=new k;for(let O=0;O<ee;O++){const Y=O*P-B;for(let he=0;he<$;he++){const ce=he*T-I;H[x]=ce*m,H[v]=Y*y,H[f]=D,u.push(H.x,H.y,H.z),H[x]=0,H[v]=0,H[f]=w>0?1:-1,c.push(H.x,H.y,H.z),h.push(he/_),h.push(1-O/S),V+=1}}for(let O=0;O<S;O++)for(let Y=0;Y<_;Y++){const he=d+Y+$*O,ce=d+Y+$*(O+1),W=d+(Y+1)+$*(O+1),ae=d+(Y+1)+$*O;l.push(he,ce,ae),l.push(ce,W,ae),X+=6}a.addGroup(p,X,R),p+=X,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class fr extends en{constructor(e=1,n=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:n,capSegments:i,radialSegments:r,heightSegments:s},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],u=[],c=n/2,h=Math.PI/2*e,d=n,p=2*h+d,g=i*2+s,x=r+1,v=new k,f=new k;for(let m=0;m<=g;m++){let y=0,M=0,E=0,w=0;if(m<=i){const R=m/i,T=R*Math.PI/2;M=-c-e*Math.cos(T),E=e*Math.sin(T),w=-e*Math.cos(T),y=R*h}else if(m<=i+s){const R=(m-i)/s;M=-c+R*n,E=e,w=0,y=h+R*d}else{const R=(m-i-s)/i,T=R*Math.PI/2;M=c+e*Math.sin(T),E=e*Math.cos(T),w=e*Math.sin(T),y=h+d+R*h}const _=Math.max(0,Math.min(1,y/p));let S=0;m===0?S=.5/r:m===g&&(S=-.5/r);for(let R=0;R<=r;R++){const T=R/r,P=T*Math.PI*2,I=Math.sin(P),B=Math.cos(P);f.x=-E*B,f.y=M,f.z=E*I,a.push(f.x,f.y,f.z),v.set(-E*B,w,E*I),v.normalize(),l.push(v.x,v.y,v.z),u.push(T+S,_)}if(m>0){const R=(m-1)*x;for(let T=0;T<r;T++){const P=R+T,I=R+T+1,B=m*x+T,D=m*x+T+1;o.push(P,I,B),o.push(I,D,B)}}}this.setIndex(o),this.setAttribute("position",new Mt(a,3)),this.setAttribute("normal",new Mt(l,3)),this.setAttribute("uv",new Mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fr(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Fo extends en{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],o=[],a=[],l=[],u=new k,c=new Xe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=n;h++,d+=3){const p=i+h/n*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[d]/e+1)/2,c.y=(o[d+1]/e+1)/2,l.push(c.x,c.y)}for(let h=1;h<=n;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Mt(o,3)),this.setAttribute("normal",new Mt(a,3)),this.setAttribute("uv",new Mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ut extends en{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],h=[],d=[],p=[];let g=0;const x=[],v=i/2;let f=0;m(),o===!1&&(e>0&&y(!0),n>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new Mt(h,3)),this.setAttribute("normal",new Mt(d,3)),this.setAttribute("uv",new Mt(p,2));function m(){const M=new k,E=new k;let w=0;const _=(n-e)/i;for(let S=0;S<=s;S++){const R=[],T=S/s,P=T*(n-e)+e;for(let I=0;I<=r;I++){const B=I/r,D=B*l+a,$=Math.sin(D),ee=Math.cos(D);E.x=P*$,E.y=-T*i+v,E.z=P*ee,h.push(E.x,E.y,E.z),M.set($,_,ee).normalize(),d.push(M.x,M.y,M.z),p.push(B,1-T),R.push(g++)}x.push(R)}for(let S=0;S<r;S++)for(let R=0;R<s;R++){const T=x[R][S],P=x[R+1][S],I=x[R+1][S+1],B=x[R][S+1];(e>0||R!==0)&&(c.push(T,P,B),w+=3),(n>0||R!==s-1)&&(c.push(P,I,B),w+=3)}u.addGroup(f,w,0),f+=w}function y(M){const E=g,w=new Xe,_=new k;let S=0;const R=M===!0?e:n,T=M===!0?1:-1;for(let I=1;I<=r;I++)h.push(0,v*T,0),d.push(0,T,0),p.push(.5,.5),g++;const P=g;for(let I=0;I<=r;I++){const D=I/r*l+a,$=Math.cos(D),ee=Math.sin(D);_.x=R*ee,_.y=v*T,_.z=R*$,h.push(_.x,_.y,_.z),d.push(0,T,0),w.x=$*.5+.5,w.y=ee*.5*T+.5,p.push(w.x,w.y),g++}for(let I=0;I<r;I++){const B=E+I,D=P+I;M===!0?c.push(D,D+1,B):c.push(D+1,D,B),S+=3}u.addGroup(f,S,M===!0?1:2),f+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ut(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class is extends ut{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new is(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class lm extends en{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),u(i),c(),this.setAttribute("position",new Mt(s,3)),this.setAttribute("normal",new Mt(s.slice(),3)),this.setAttribute("uv",new Mt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(m){const y=new k,M=new k,E=new k;for(let w=0;w<n.length;w+=3)p(n[w+0],y),p(n[w+1],M),p(n[w+2],E),l(y,M,E,m)}function l(m,y,M,E){const w=E+1,_=[];for(let S=0;S<=w;S++){_[S]=[];const R=m.clone().lerp(M,S/w),T=y.clone().lerp(M,S/w),P=w-S;for(let I=0;I<=P;I++)I===0&&S===w?_[S][I]=R:_[S][I]=R.clone().lerp(T,I/P)}for(let S=0;S<w;S++)for(let R=0;R<2*(w-S)-1;R++){const T=Math.floor(R/2);R%2===0?(d(_[S][T+1]),d(_[S+1][T]),d(_[S][T])):(d(_[S][T+1]),d(_[S+1][T+1]),d(_[S+1][T]))}}function u(m){const y=new k;for(let M=0;M<s.length;M+=3)y.x=s[M+0],y.y=s[M+1],y.z=s[M+2],y.normalize().multiplyScalar(m),s[M+0]=y.x,s[M+1]=y.y,s[M+2]=y.z}function c(){const m=new k;for(let y=0;y<s.length;y+=3){m.x=s[y+0],m.y=s[y+1],m.z=s[y+2];const M=v(m)/2/Math.PI+.5,E=f(m)/Math.PI+.5;o.push(M,1-E)}g(),h()}function h(){for(let m=0;m<o.length;m+=6){const y=o[m+0],M=o[m+2],E=o[m+4],w=Math.max(y,M,E),_=Math.min(y,M,E);w>.9&&_<.1&&(y<.2&&(o[m+0]+=1),M<.2&&(o[m+2]+=1),E<.2&&(o[m+4]+=1))}}function d(m){s.push(m.x,m.y,m.z)}function p(m,y){const M=m*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function g(){const m=new k,y=new k,M=new k,E=new k,w=new Xe,_=new Xe,S=new Xe;for(let R=0,T=0;R<s.length;R+=9,T+=6){m.set(s[R+0],s[R+1],s[R+2]),y.set(s[R+3],s[R+4],s[R+5]),M.set(s[R+6],s[R+7],s[R+8]),w.set(o[T+0],o[T+1]),_.set(o[T+2],o[T+3]),S.set(o[T+4],o[T+5]),E.copy(m).add(y).add(M).divideScalar(3);const P=v(E);x(w,T+0,m,P),x(_,T+2,y,P),x(S,T+4,M,P)}}function x(m,y,M,E){E<0&&m.x===1&&(o[y]=m.x-1),M.x===0&&M.z===0&&(o[y]=E/2/Math.PI+.5)}function v(m){return Math.atan2(m.z,-m.x)}function f(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lm(e.vertices,e.indices,e.radius,e.detail)}}class qo extends lm{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new qo(e.radius,e.detail)}}class Oo extends en{constructor(e=[new Xe(0,-.5),new Xe(.5,0),new Xe(0,.5)],n=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=mt(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],u=[],c=1/n,h=new k,d=new Xe,p=new k,g=new k,x=new k;let v=0,f=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:v=e[m+1].x-e[m].x,f=e[m+1].y-e[m].y,p.x=f*1,p.y=-v,p.z=f*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:v=e[m+1].x-e[m].x,f=e[m+1].y-e[m].y,p.x=f*1,p.y=-v,p.z=f*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let m=0;m<=n;m++){const y=i+m*c*r,M=Math.sin(y),E=Math.cos(y);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*M,h.y=e[w].y,h.z=e[w].x*E,o.push(h.x,h.y,h.z),d.x=m/n,d.y=w/(e.length-1),a.push(d.x,d.y);const _=l[3*w+0]*M,S=l[3*w+1],R=l[3*w+0]*E;u.push(_,S,R)}}for(let m=0;m<n;m++)for(let y=0;y<e.length-1;y++){const M=y+m*e.length,E=M,w=M+e.length,_=M+e.length+1,S=M+1;s.push(E,w,S),s.push(_,S,w)}this.setIndex(s),this.setAttribute("position",new Mt(o,3)),this.setAttribute("uv",new Mt(a,2)),this.setAttribute("normal",new Mt(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oo(e.points,e.segments,e.phiStart,e.phiLength)}}class rs extends en{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,h=e/a,d=n/l,p=[],g=[],x=[],v=[];for(let f=0;f<c;f++){const m=f*d-o;for(let y=0;y<u;y++){const M=y*h-s;g.push(M,-m,0),x.push(0,0,1),v.push(y/a),v.push(1-f/l)}}for(let f=0;f<l;f++)for(let m=0;m<a;m++){const y=m+u*f,M=m+u*(f+1),E=m+1+u*(f+1),w=m+1+u*f;p.push(y,M,w),p.push(M,E,w)}this.setIndex(p),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(x,3)),this.setAttribute("uv",new Mt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rs(e.width,e.height,e.widthSegments,e.heightSegments)}}class rt extends en{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],h=new k,d=new k,p=[],g=[],x=[],v=[];for(let f=0;f<=i;f++){const m=[],y=f/i,M=o+y*a,E=e*Math.cos(M),w=Math.sqrt(e*e-E*E);let _=0;f===0&&o===0?_=.5/n:f===i&&l===Math.PI&&(_=-.5/n);for(let S=0;S<=n;S++){const R=S/n,T=r+R*s;h.x=-w*Math.cos(T),h.y=E,h.z=w*Math.sin(T),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),v.push(R+_,1-y),m.push(u++)}c.push(m)}for(let f=0;f<i;f++)for(let m=0;m<n;m++){const y=c[f][m+1],M=c[f][m],E=c[f+1][m],w=c[f+1][m+1];(f!==0||o>0)&&p.push(y,M,w),(f!==i-1||l<Math.PI)&&p.push(M,E,w)}this.setIndex(p),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(x,3)),this.setAttribute("uv",new Mt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class wo extends en{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],h=[],d=new k,p=new k,g=new k;for(let x=0;x<=i;x++){const v=o+x/i*a;for(let f=0;f<=r;f++){const m=f/r*s;p.x=(e+n*Math.cos(v))*Math.cos(m),p.y=(e+n*Math.cos(v))*Math.sin(m),p.z=n*Math.sin(v),u.push(p.x,p.y,p.z),d.x=e*Math.cos(m),d.y=e*Math.sin(m),g.subVectors(p,d).normalize(),c.push(g.x,g.y,g.z),h.push(f/r),h.push(x/i)}}for(let x=1;x<=i;x++)for(let v=1;v<=r;v++){const f=(r+1)*x+v-1,m=(r+1)*(x-1)+v-1,y=(r+1)*(x-1)+v,M=(r+1)*x+v;l.push(f,m,M),l.push(m,y,M)}this.setIndex(l),this.setAttribute("position",new Mt(u,3)),this.setAttribute("normal",new Mt(c,3)),this.setAttribute("uv",new Mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function zo(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(rg(r))r.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(rg(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function In(t){const e={};for(let n=0;n<t.length;n++){const i=zo(t[n]);for(const r in i)e[r]=i[r]}return e}function rg(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function VS(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Lx(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}const ll={clone:zo,merge:In};var WS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,XS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class En extends yr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=WS,this.fragmentShader=XS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zo(e.uniforms),this.uniformsGroups=VS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new ze().setHex(r.value);break;case"v2":this.uniforms[i].value=new Xe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new k().fromArray(r.value);break;case"v4":this.uniforms[i].value=new kt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new it().fromArray(r.value);break;case"m4":this.uniforms[i].value=new At().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Ix extends En{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class tt extends yr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class YS extends yr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ze(16777215),this.specular=new ze(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Nc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class sg extends yr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ze(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class qS extends yr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Nc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class $S extends yr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class KS extends yr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Fc extends on{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class Dx extends Fc{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const Gf=new At,og=new k,ag=new k;class Nx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new al,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;og.setFromMatrixPosition(e.matrixWorld),n.position.copy(og),ag.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(ag),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){Gf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Gf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===ol||e.reversedDepth?n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),n.multiply(Gf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ou=new k,au=new Si,Gi=new k;class Ux extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ou,au,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ou,au,Gi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(ou,au,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ou,au,Gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Pr=new k,lg=new Xe,ug=new Xe;class ni extends Ux{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Oh*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Mf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Oh*2*Math.atan(Math.tan(Mf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Pr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pr.x,Pr.y).multiplyScalar(-e/Pr.z),Pr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pr.x,Pr.y).multiplyScalar(-e/Pr.z)}getViewSize(e,n){return this.getViewBounds(e,lg,ug),n.subVectors(ug,lg)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Mf*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class ZS extends Nx{constructor(){super(new ni(90,1,.5,500)),this.isPointLightShadow=!0}}class Vf extends Fc{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new ZS}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class um extends Ux{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class QS extends Nx{constructor(){super(new um(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class kh extends Fc{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new QS}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Ys=-90,qs=1;class Bh extends on{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ni(Ys,qs,e,n);r.layers=this.layers,this.add(r);const s=new ni(Ys,qs,e,n);s.layers=this.layers,this.add(s);const o=new ni(Ys,qs,e,n);o.layers=this.layers,this.add(o);const a=new ni(Ys,qs,e,n);a.layers=this.layers,this.add(a);const l=new ni(Ys,qs,e,n);l.layers=this.layers,this.add(l);const u=new ni(Ys,qs,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const u of n)this.remove(u);if(e===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ol)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),e.setRenderTarget(h,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class JS extends ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class jS{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=ew.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function ew(){this._document.hidden===!1&&this.reset()}function cg(t,e,n,i){const r=tw(i);switch(n){case mx:return t*e;case Jp:return t*e/r.components*r.byteLength;case jp:return t*e/r.components*r.byteLength;case Ps:return t*e*2/r.components*r.byteLength;case em:return t*e*2/r.components*r.byteLength;case gx:return t*e*3/r.components*r.byteLength;case $i:return t*e*4/r.components*r.byteLength;case tm:return t*e*4/r.components*r.byteLength;case Du:case Nu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Uu:case Fu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case lh:case ch:return Math.max(t,16)*Math.max(e,8)/4;case ah:case uh:return Math.max(t,8)*Math.max(e,8)/2;case fh:case dh:case ph:case mh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case hh:case fc:case gh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case vh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case _h:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case xh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case yh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Sh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case wh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Eh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Th:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Ah:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case bh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Rh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Ch:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Ph:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Lh:case Ih:case Dh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Nh:case Uh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case dc:case Fh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function tw(t){switch(t){case ii:case fx:return{byteLength:1,components:1};case sl:case dx:case Un:return{byteLength:2,components:1};case Zp:case Qp:return{byteLength:2,components:4};case Ji:case Kp:case Ni:return{byteLength:4,components:1};case hx:case px:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gp}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Fx(){let t=null,e=!1,n=null,i=null;function r(s,o){i=t.requestAnimationFrame(r),n(s,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function nw(t){const e=new WeakMap;function n(a,l){const u=a.array,c=a.usage,h=u.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,u,c),a.onUploadCallback();let p;if(u instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=t.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=t.SHORT;else if(u instanceof Uint32Array)p=t.UNSIGNED_INT;else if(u instanceof Int32Array)p=t.INT;else if(u instanceof Int8Array)p=t.BYTE;else if(u instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const c=l.array,h=l.updateRanges;if(t.bindBuffer(u,a),h.length===0)t.bufferSubData(u,0,c);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){const g=h[d],x=h[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){const x=h[p];t.bufferSubData(u,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,n(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var iw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rw=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,sw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ow=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,aw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uw=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,cw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fw=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,dw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mw=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,gw=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,vw=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,_w=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,xw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ww=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ew=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Aw=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,bw=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Rw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Iw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Uw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fw=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ow=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,kw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vw=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ww=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yw=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qw=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,$w=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Kw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zw=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jw=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jw=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,eE=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,tE=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,nE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,iE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rE=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,sE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,oE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,dE=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gE=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_E=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,xE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ME=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,yE=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,SE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,EE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,TE=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,AE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,RE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,CE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,PE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,LE=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,IE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,DE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,NE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,UE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,FE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,OE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,kE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,BE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,HE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,GE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,VE=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,WE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,XE=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,YE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$E=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,KE=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ZE=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,QE=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,JE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,jE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,eT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,tT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const nT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iT=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sT=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,uT=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,cT=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,fT=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,dT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pT=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mT=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,vT=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_T=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xT=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,MT=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,yT=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ST=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,wT=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ET=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,TT=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,AT=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,bT=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,RT=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,CT=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,PT=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,LT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,IT=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,DT=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,NT=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,UT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,lt={alphahash_fragment:iw,alphahash_pars_fragment:rw,alphamap_fragment:sw,alphamap_pars_fragment:ow,alphatest_fragment:aw,alphatest_pars_fragment:lw,aomap_fragment:uw,aomap_pars_fragment:cw,batching_pars_vertex:fw,batching_vertex:dw,begin_vertex:hw,beginnormal_vertex:pw,bsdfs:mw,iridescence_fragment:gw,bumpmap_pars_fragment:vw,clipping_planes_fragment:_w,clipping_planes_pars_fragment:xw,clipping_planes_pars_vertex:Mw,clipping_planes_vertex:yw,color_fragment:Sw,color_pars_fragment:ww,color_pars_vertex:Ew,color_vertex:Tw,common:Aw,defaultnormal_vertex:bw,displacementmap_pars_vertex:Rw,displacementmap_vertex:Cw,emissivemap_fragment:Pw,emissivemap_pars_fragment:Lw,colorspace_fragment:Iw,colorspace_pars_fragment:Dw,envmap_fragment:Nw,envmap_common_pars_fragment:Uw,envmap_pars_fragment:Fw,envmap_pars_vertex:Ow,envmap_physical_pars_fragment:$w,envmap_vertex:zw,fog_vertex:kw,fog_pars_vertex:Bw,fog_fragment:Hw,fog_pars_fragment:Gw,gradientmap_pars_fragment:Vw,lightmap_pars_fragment:Ww,lights_lambert_fragment:Xw,lights_lambert_pars_fragment:Yw,lights_pars_begin:qw,lights_toon_fragment:Kw,lights_toon_pars_fragment:Zw,lights_phong_fragment:Qw,lights_phong_pars_fragment:Jw,lights_physical_fragment:jw,lights_physical_pars_fragment:eE,lights_fragment_begin:tE,lights_fragment_maps:nE,lights_fragment_end:iE,lightprobes_pars_fragment:rE,logdepthbuf_fragment:sE,logdepthbuf_pars_fragment:oE,logdepthbuf_pars_vertex:aE,logdepthbuf_vertex:lE,map_fragment:uE,map_pars_fragment:cE,map_particle_fragment:fE,map_particle_pars_fragment:dE,metalnessmap_fragment:hE,metalnessmap_pars_fragment:pE,morphinstance_vertex:mE,morphcolor_vertex:gE,morphnormal_vertex:vE,morphtarget_pars_vertex:_E,morphtarget_vertex:xE,normal_fragment_begin:ME,normal_fragment_maps:yE,normal_pars_fragment:SE,normal_pars_vertex:wE,normal_vertex:EE,normalmap_pars_fragment:TE,clearcoat_normal_fragment_begin:AE,clearcoat_normal_fragment_maps:bE,clearcoat_pars_fragment:RE,iridescence_pars_fragment:CE,opaque_fragment:PE,packing:LE,premultiplied_alpha_fragment:IE,project_vertex:DE,dithering_fragment:NE,dithering_pars_fragment:UE,roughnessmap_fragment:FE,roughnessmap_pars_fragment:OE,shadowmap_pars_fragment:zE,shadowmap_pars_vertex:kE,shadowmap_vertex:BE,shadowmask_pars_fragment:HE,skinbase_vertex:GE,skinning_pars_vertex:VE,skinning_vertex:WE,skinnormal_vertex:XE,specularmap_fragment:YE,specularmap_pars_fragment:qE,tonemapping_fragment:$E,tonemapping_pars_fragment:KE,transmission_fragment:ZE,transmission_pars_fragment:QE,uv_pars_fragment:JE,uv_pars_vertex:jE,uv_vertex:eT,worldpos_vertex:tT,background_vert:nT,background_frag:iT,backgroundCube_vert:rT,backgroundCube_frag:sT,cube_vert:oT,cube_frag:aT,depth_vert:lT,depth_frag:uT,distance_vert:cT,distance_frag:fT,equirect_vert:dT,equirect_frag:hT,linedashed_vert:pT,linedashed_frag:mT,meshbasic_vert:gT,meshbasic_frag:vT,meshlambert_vert:_T,meshlambert_frag:xT,meshmatcap_vert:MT,meshmatcap_frag:yT,meshnormal_vert:ST,meshnormal_frag:wT,meshphong_vert:ET,meshphong_frag:TT,meshphysical_vert:AT,meshphysical_frag:bT,meshtoon_vert:RT,meshtoon_frag:CT,points_vert:PT,points_frag:LT,shadow_vert:IT,shadow_frag:DT,sprite_vert:NT,sprite_frag:UT},Fe={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Yi={basic:{uniforms:In([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:In([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:In([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:In([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:In([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new ze(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:In([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:In([Fe.points,Fe.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:In([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:In([Fe.common,Fe.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:In([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:In([Fe.sprite,Fe.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:In([Fe.common,Fe.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:In([Fe.lights,Fe.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Yi.physical={uniforms:In([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};const lu={r:0,b:0,g:0},FT=new At,Ox=new it;Ox.set(-1,0,0,0,1,0,0,0,1);function OT(t,e,n,i,r,s){const o=new ze(0);let a=r===!0?0:1,l,u,c=null,h=0,d=null;function p(m){let y=m.isScene===!0?m.background:null;if(y&&y.isTexture){const M=m.backgroundBlurriness>0;y=e.get(y,M)}return y}function g(m){let y=!1;const M=p(m);M===null?v(o,a):M&&M.isColor&&(v(M,1),y=!0);const E=t.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function x(m,y){const M=p(y);M&&M.isCubeTexture?(u===void 0&&(u=new qe(new zi(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:zo(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(FT.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Ox),u.material.toneMapped=pt.getTransfer(M.colorSpace)!==wt,(c!==M||h!==M.version||d!==t.toneMapping)&&(u.material.needsUpdate=!0,c=M,h=M.version,d=t.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new qe(new rs(2,2),new En({name:"BackgroundMaterial",uniforms:zo(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=pt.getTransfer(M.colorSpace)!==wt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(c!==M||h!==M.version||d!==t.toneMapping)&&(l.material.needsUpdate=!0,c=M,h=M.version,d=t.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function v(m,y){m.getRGB(lu,Lx(t)),n.buffers.color.setClear(lu.r,lu.g,lu.b,y,s)}function f(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,y=1){o.set(m),a=y,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(m){a=m,v(o,a)},render:g,addToRenderList:x,dispose:f}}function zT(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(P,I,B,D,$){let ee=!1;const V=h(P,D,B,I);s!==V&&(s=V,u(s.object)),ee=p(P,D,B,$),ee&&g(P,D,B,$),$!==null&&e.update($,t.ELEMENT_ARRAY_BUFFER),(ee||o)&&(o=!1,M(P,I,B,D),$!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return t.createVertexArray()}function u(P){return t.bindVertexArray(P)}function c(P){return t.deleteVertexArray(P)}function h(P,I,B,D){const $=D.wireframe===!0;let ee=i[I.id];ee===void 0&&(ee={},i[I.id]=ee);const V=P.isInstancedMesh===!0?P.id:0;let X=ee[V];X===void 0&&(X={},ee[V]=X);let H=X[B.id];H===void 0&&(H={},X[B.id]=H);let O=H[$];return O===void 0&&(O=d(l()),H[$]=O),O}function d(P){const I=[],B=[],D=[];for(let $=0;$<n;$++)I[$]=0,B[$]=0,D[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:B,attributeDivisors:D,object:P,attributes:{},index:null}}function p(P,I,B,D){const $=s.attributes,ee=I.attributes;let V=0;const X=B.getAttributes();for(const H in X)if(X[H].location>=0){const Y=$[H];let he=ee[H];if(he===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(he=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(he=P.instanceColor)),Y===void 0||Y.attribute!==he||he&&Y.data!==he.data)return!0;V++}return s.attributesNum!==V||s.index!==D}function g(P,I,B,D){const $={},ee=I.attributes;let V=0;const X=B.getAttributes();for(const H in X)if(X[H].location>=0){let Y=ee[H];Y===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor));const he={};he.attribute=Y,Y&&Y.data&&(he.data=Y.data),$[H]=he,V++}s.attributes=$,s.attributesNum=V,s.index=D}function x(){const P=s.newAttributes;for(let I=0,B=P.length;I<B;I++)P[I]=0}function v(P){f(P,0)}function f(P,I){const B=s.newAttributes,D=s.enabledAttributes,$=s.attributeDivisors;B[P]=1,D[P]===0&&(t.enableVertexAttribArray(P),D[P]=1),$[P]!==I&&(t.vertexAttribDivisor(P,I),$[P]=I)}function m(){const P=s.newAttributes,I=s.enabledAttributes;for(let B=0,D=I.length;B<D;B++)I[B]!==P[B]&&(t.disableVertexAttribArray(B),I[B]=0)}function y(P,I,B,D,$,ee,V){V===!0?t.vertexAttribIPointer(P,I,B,$,ee):t.vertexAttribPointer(P,I,B,D,$,ee)}function M(P,I,B,D){x();const $=D.attributes,ee=B.getAttributes(),V=I.defaultAttributeValues;for(const X in ee){const H=ee[X];if(H.location>=0){let O=$[X];if(O===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(O=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(O=P.instanceColor)),O!==void 0){const Y=O.normalized,he=O.itemSize,ce=e.get(O);if(ce===void 0)continue;const W=ce.buffer,ae=ce.type,pe=ce.bytesPerElement,ve=ae===t.INT||ae===t.UNSIGNED_INT||O.gpuType===Kp;if(O.isInterleavedBufferAttribute){const xe=O.data,Le=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,We=O.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let fe=0;fe<H.locationSize;fe++)f(H.location+fe,xe.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let fe=0;fe<H.locationSize;fe++)v(H.location+fe);t.bindBuffer(t.ARRAY_BUFFER,W);for(let fe=0;fe<H.locationSize;fe++)y(H.location+fe,he/H.locationSize,ae,Y,Le*pe,(We+he/H.locationSize*fe)*pe,ve)}else{if(O.isInstancedBufferAttribute){for(let xe=0;xe<H.locationSize;xe++)f(H.location+xe,O.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let xe=0;xe<H.locationSize;xe++)v(H.location+xe);t.bindBuffer(t.ARRAY_BUFFER,W);for(let xe=0;xe<H.locationSize;xe++)y(H.location+xe,he/H.locationSize,ae,Y,he*pe,he/H.locationSize*xe*pe,ve)}}else if(V!==void 0){const Y=V[X];if(Y!==void 0)switch(Y.length){case 2:t.vertexAttrib2fv(H.location,Y);break;case 3:t.vertexAttrib3fv(H.location,Y);break;case 4:t.vertexAttrib4fv(H.location,Y);break;default:t.vertexAttrib1fv(H.location,Y)}}}}m()}function E(){R();for(const P in i){const I=i[P];for(const B in I){const D=I[B];for(const $ in D){const ee=D[$];for(const V in ee)c(ee[V].object),delete ee[V];delete D[$]}}delete i[P]}}function w(P){if(i[P.id]===void 0)return;const I=i[P.id];for(const B in I){const D=I[B];for(const $ in D){const ee=D[$];for(const V in ee)c(ee[V].object),delete ee[V];delete D[$]}}delete i[P.id]}function _(P){for(const I in i){const B=i[I];for(const D in B){const $=B[D];if($[P.id]===void 0)continue;const ee=$[P.id];for(const V in ee)c(ee[V].object),delete ee[V];delete $[P.id]}}}function S(P){for(const I in i){const B=i[I],D=P.isInstancedMesh===!0?P.id:0,$=B[D];if($!==void 0){for(const ee in $){const V=$[ee];for(const X in V)c(V[X].object),delete V[X];delete $[ee]}delete B[D],Object.keys(B).length===0&&delete i[I]}}}function R(){T(),o=!0,s!==r&&(s=r,u(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:v,disableUnusedAttributes:m}}function kT(t,e,n){let i;function r(l){i=l}function s(l,u){t.drawArrays(i,l,u),n.update(u,i,1)}function o(l,u,c){c!==0&&(t.drawArraysInstanced(i,l,u,c),n.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let d=0;for(let p=0;p<c;p++)d+=u[p];n.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function BT(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==$i&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const S=_===Un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==ii&&_!==Ni&&!S&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const c=l(u);c!==u&&(nt("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&h===!1;n.reversedDepthBuffer===!0&&h===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&h===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),v=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),y=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),E=t.getParameter(t.MAX_SAMPLES),w=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:v,maxAttributes:f,maxVertexUniforms:m,maxVaryings:y,maxFragmentUniforms:M,maxSamples:E,samples:w}}function HT(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new Nr,a=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||r;return r=d,i=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){n=c(h,d,0)},this.setState=function(h,d,p){const g=h.clippingPlanes,x=h.clipIntersection,v=h.clipShadows,f=t.get(h);if(!r||g===null||g.length===0||s&&!v)s?c(null):u();else{const m=s?0:i,y=m*4;let M=f.clippingState||null;l.value=M,M=c(g,d,y,p);for(let E=0;E!==y;++E)M[E]=n[E];f.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,d,p,g){const x=h!==null?h.length:0;let v=null;if(x!==0){if(v=l.value,g!==!0||v===null){const f=p+x*4,m=d.matrixWorldInverse;a.getNormalMatrix(m),(v===null||v.length<f)&&(v=new Float32Array(f));for(let y=0,M=p;y!==x;++y,M+=4)o.copy(h[y]).applyMatrix4(m,a),o.normal.toArray(v,M),v[M+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,v}}class cm extends Fn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Rx(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new zi(5,5,5),s=new En({name:"CubemapFromEquirect",uniforms:zo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:ws});s.uniforms.tEquirect.value=n;const o=new qe(r,s),a=n.minFilter;return n.minFilter===Gr&&(n.minFilter=Yn),new Bh(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const fg=256,GT=3,VT=20,zx=256,kx=16,WT=3,XT=new k,YT=new ze;class ul{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Bh(1,10,null),this._boxMesh=new qe(new zi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=XT}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);n>0&&(c.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(YT));const v=new Bh(i,r,c);return v.position.copy(a),v.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=g,e.background=x,n>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(fg,gS(e))}_fromTexture(e,n){e.mapping===Lo||e.mapping===il?this._setSize(e.image.length===0?fg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=dg(e,!1,!1),i=Math.log2(e)-GT;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=dg(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===Lo||e.mapping===il?(this._cubemapMaterial===null&&(this._cubemapMaterial=pg()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hg()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=qT(),this._integrationMaterial=$T());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/kx);for(let o=0;o<=i;o++){const a=ul.lodToRoughness(o,i);if(o>i-WT)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(n)+.5*Math.log2(6/(zx*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=KT());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function dg(t,e,n){return new cm(t,{minFilter:Gr,generateMipmaps:e,type:Un,colorSpace:hc,depthBuffer:n})}function gl(t,e,n){return new En({name:t,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:n,side:Tn,blending:ws,depthTest:!1,depthWrite:!1})}function qT(){return gl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zx}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $T(){return gl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kx}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function KT(){return gl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${VT}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function hg(){return gl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function pg(){return gl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ZT(t){let e=new WeakMap,n=new WeakMap,i=null;function r(d,p=!1){return d==null?null:p?o(d):s(d)}function s(d){if(d&&d.isTexture){const p=d.mapping;if(p===gf||p===vf)if(e.has(d)){const g=e.get(d).texture;return a(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const x=new cm(g.height);return x.fromEquirectangularTexture(t,d),e.set(d,x),d.addEventListener("dispose",u),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,g=p===gf||p===vf,x=p===Lo||p===il;if(g||x){let v=n.get(d);const f=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new ul(t)),v=g?i.fromEquirectangular(d,v):i.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,n.set(d,v),v.texture;if(v!==void 0)return v.texture;{const m=d.image;return g&&m&&m.height>0||x&&m&&l(m)?(i===null&&(i=new ul(t)),v=g?i.fromEquirectangular(d):i.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,n.set(d,v),d.addEventListener("dispose",c),v.texture):null}}}return d}function a(d,p){return p===gf?d.mapping=Lo:p===vf&&(d.mapping=il),d}function l(d){let p=0;const g=6;for(let x=0;x<g;x++)d[x]!==void 0&&p++;return p===g}function u(d){const p=d.target;p.removeEventListener("dispose",u);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function c(d){const p=d.target;p.removeEventListener("dispose",c);const g=n.get(p);g!==void 0&&(n.delete(p),g.dispose())}function h(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function QT(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Ou("WebGLRenderer: "+i+" extension not supported."),r}}}function JT(t,e,n,i){const r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const v in g.attributes)e.remove(g.attributes[v]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);const x=s.get(g);x&&(e.remove(x),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,n.memory.geometries--}function u(g,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),n.memory.geometries++),x}function c(g){const x=g.attributes;for(const v in x)e.update(x[v],t.ARRAY_BUFFER)}function h(g){const x=g.index,v=g.attributes.position;let f=0;if(v===void 0)return;const m=x!==null?x.array.length:v.array.length/3-1,y=v.count>=65535?Tx:Ex,M=new y(Math.ceil(m/3)*6,1),E=M.array;if(x!==null){const _=x.array;f=x.version;for(let S=0,R=0;S<m;S+=3){const T=_[S+0],P=_[S+1],I=_[S+2];E[R++]=T,E[R++]=P,E[R++]=P,E[R++]=I,E[R++]=I,E[R++]=T}}else{f=v.version;for(let _=0,S=0;_<m;_+=3){const R=_+0,T=_+1,P=_+2;E[S++]=R,E[S++]=T,E[S++]=T,E[S++]=P,E[S++]=P,E[S++]=R}}M.version=f;const w=s.get(g);w&&e.remove(w),s.set(g,M)}function d(g){const x=s.get(g);if(x){const v=g.index;v!==null&&x.version<v.version&&h(g)}else h(g);return s.get(g)}function p(){for(const g in r){const x=r[g].deref();x!==void 0&&l(x)}}return{get:u,update:c,getWireframeAttribute:d,dispose:p}}function jT(t,e,n){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,d){t.drawElements(i,d,s,h*o),n.update(d,i,1)}function u(h,d,p){p!==0&&(t.drawElementsInstanced(i,d,s,h*o,p),n.update(d,i,p))}function c(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,p);let x=0;for(let v=0;v<p;v++)x+=d[v];n.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function e2(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:yt("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function t2(t,e,n){const i=new WeakMap,r=new kt;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let T=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",T)};var p=T;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),x===!0&&(M=2),v===!0&&(M=3);let E=a.attributes.position.count*M,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const _=new Float32Array(E*w*4*h),S=new yx(_,E,w,h);S.type=Ni,S.needsUpdate=!0;const R=M*4;for(let P=0;P<h;P++){const I=f[P],B=m[P],D=y[P],$=E*w*4*P;for(let ee=0;ee<I.count;ee++){const V=ee*R;g===!0&&(r.fromBufferAttribute(I,ee),_[$+V+0]=r.x,_[$+V+1]=r.y,_[$+V+2]=r.z,_[$+V+3]=0),x===!0&&(r.fromBufferAttribute(B,ee),_[$+V+4]=r.x,_[$+V+5]=r.y,_[$+V+6]=r.z,_[$+V+7]=0),v===!0&&(r.fromBufferAttribute(D,ee),_[$+V+8]=r.x,_[$+V+9]=r.y,_[$+V+10]=r.z,_[$+V+11]=D.itemSize===4?r.w:1)}}d={count:h,texture:S,size:new Xe(E,w)},i.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let g=0;for(let v=0;v<u.length;v++)g+=u[v];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(t,"morphTargetBaseInfluence",x),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function n2(t,e,n,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,h=u.geometry,d=e.get(u,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,t.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return d}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:o,dispose:a}}const i2={[Vp]:"LINEAR_TONE_MAPPING",[Wp]:"REINHARD_TONE_MAPPING",[Xp]:"CINEON_TONE_MAPPING",[Uc]:"ACES_FILMIC_TONE_MAPPING",[qp]:"AGX_TONE_MAPPING",[$p]:"NEUTRAL_TONE_MAPPING",[Yp]:"CUSTOM_TONE_MAPPING"};function r2(t,e,n,i,r,s){const o=new Fn(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new en;c.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Mt([0,2,0,0,2,0],2));const h=new Ix({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new qe(c,h),p=new um(-1,1,1,-1,0,1);let g=null,x=null,v=!1,f,m=null,y=[],M=!1;this.setSize=function(E,w){o.setSize(E,w),a!==null&&a.setSize(E,w),l!==null&&l.setSize(E,w);for(let _=0;_<y.length;_++){const S=y[_];S.setSize&&S.setSize(E,w)}},this.setEffects=function(E){y=E,M=y.length>0&&y[0].isRenderPass===!0;const w=o.width,_=o.height;y.length>0&&a===null&&(a=new Fn(w,_,{type:Un,depthBuffer:!1,stencilBuffer:!1}),l=new Fn(w,_,{type:Un,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&y.some(R=>R.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&u===null&&(u=new Uo(w,_),s===!0&&(u.format=Vr,u.type=Io)),o.dispose(),o.depthTexture=S?u:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let R=0;R<y.length;R++){const T=y[R];T.setSize&&T.setSize(w,_),S&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(u)}},this.begin=function(E,w){if(v||E.toneMapping===hr&&y.length===0)return!1;if(m=w,w!==null){const _=w.width,S=w.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return M===!1&&E.setRenderTarget(o),f=E.toneMapping,E.toneMapping=hr,!0},this.hasRenderPass=function(){return M},this.end=function(E,w){E.toneMapping=f,v=!0;let _=o,S=a;for(let R=0;R<y.length;R++){const T=y[R];T.enabled!==!1&&(T.render(E,S,_,w),T.needsSwap!==!1&&(_=S,S=S===a?l:a))}if(g!==E.outputColorSpace||x!==E.toneMapping){g=E.outputColorSpace,x=E.toneMapping,h.defines={},pt.getTransfer(g)===wt&&(h.defines.SRGB_TRANSFER="");const R=i2[x];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(m),E.render(d,p),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}const Bx=new An,Hx=new Uo(1,1),Gx=new Cx(1),Vx=new yx,Wx=new ES,Xx=new Rx,mg=[],gg=[],vg=new Float32Array(16),_g=new Float32Array(9),xg=new Float32Array(4);function $o(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=mg[r];if(s===void 0&&(s=new Float32Array(r),mg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function Jt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function jt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Oc(t,e){let n=gg[e];n===void 0&&(n=new Int32Array(e),gg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function s2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function o2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Jt(n,e))return;t.uniform2fv(this.addr,e),jt(n,e)}}function a2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Jt(n,e))return;t.uniform3fv(this.addr,e),jt(n,e)}}function l2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Jt(n,e))return;t.uniform4fv(this.addr,e),jt(n,e)}}function u2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Jt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),jt(n,e)}else{if(Jt(n,i))return;xg.set(i),t.uniformMatrix2fv(this.addr,!1,xg),jt(n,i)}}function c2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Jt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),jt(n,e)}else{if(Jt(n,i))return;_g.set(i),t.uniformMatrix3fv(this.addr,!1,_g),jt(n,i)}}function f2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Jt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),jt(n,e)}else{if(Jt(n,i))return;vg.set(i),t.uniformMatrix4fv(this.addr,!1,vg),jt(n,i)}}function d2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function h2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Jt(n,e))return;t.uniform2iv(this.addr,e),jt(n,e)}}function p2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Jt(n,e))return;t.uniform3iv(this.addr,e),jt(n,e)}}function m2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Jt(n,e))return;t.uniform4iv(this.addr,e),jt(n,e)}}function g2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function v2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Jt(n,e))return;t.uniform2uiv(this.addr,e),jt(n,e)}}function _2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Jt(n,e))return;t.uniform3uiv(this.addr,e),jt(n,e)}}function x2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Jt(n,e))return;t.uniform4uiv(this.addr,e),jt(n,e)}}function zc(t){return t.version===0&&(t.compareFunction=xx,t.needsUpdate=!0),t}function M2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=zc(Hx):s=Bx,n.setTexture2D(e||s,r)}function y2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Wx,r)}function S2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=zc(Gx):s=Xx,n.setTextureCube(e||s,r)}function w2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Vx,r)}function E2(t){switch(t){case 5126:return s2;case 35664:return o2;case 35665:return a2;case 35666:return l2;case 35674:return u2;case 35675:return c2;case 35676:return f2;case 5124:case 35670:return d2;case 35667:case 35671:return h2;case 35668:case 35672:return p2;case 35669:case 35673:return m2;case 5125:return g2;case 36294:return v2;case 36295:return _2;case 36296:return x2;case 35678:case 36198:case 36298:case 36306:case 35682:return M2;case 35679:case 36299:case 36307:return y2;case 35680:case 36300:case 36308:case 36293:return S2;case 36289:case 36303:case 36311:case 36292:return w2}}function T2(t,e){t.uniform1fv(this.addr,e)}function A2(t,e){const n=$o(e,this.size,2);t.uniform2fv(this.addr,n)}function b2(t,e){const n=$o(e,this.size,3);t.uniform3fv(this.addr,n)}function R2(t,e){const n=$o(e,this.size,4);t.uniform4fv(this.addr,n)}function C2(t,e){const n=$o(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function P2(t,e){const n=$o(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function L2(t,e){const n=$o(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function I2(t,e){t.uniform1iv(this.addr,e)}function D2(t,e){t.uniform2iv(this.addr,e)}function N2(t,e){t.uniform3iv(this.addr,e)}function U2(t,e){t.uniform4iv(this.addr,e)}function F2(t,e){t.uniform1uiv(this.addr,e)}function O2(t,e){t.uniform2uiv(this.addr,e)}function z2(t,e){t.uniform3uiv(this.addr,e)}function k2(t,e){t.uniform4uiv(this.addr,e)}function B2(t,e,n){const i=this.cache,r=e.length,s=Oc(n,r);Jt(i,s)||(t.uniform1iv(this.addr,s),jt(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=zc(Hx):o=Bx;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||o,s[a])}function H2(t,e,n){const i=this.cache,r=e.length,s=Oc(n,r);Jt(i,s)||(t.uniform1iv(this.addr,s),jt(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||Wx,s[o])}function G2(t,e,n){const i=this.cache,r=e.length,s=Oc(n,r);Jt(i,s)||(t.uniform1iv(this.addr,s),jt(i,s));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=zc(Gx):o=Xx;for(let a=0;a!==r;++a)n.setTextureCube(e[a]||o,s[a])}function V2(t,e,n){const i=this.cache,r=e.length,s=Oc(n,r);Jt(i,s)||(t.uniform1iv(this.addr,s),jt(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||Vx,s[o])}function W2(t){switch(t){case 5126:return T2;case 35664:return A2;case 35665:return b2;case 35666:return R2;case 35674:return C2;case 35675:return P2;case 35676:return L2;case 5124:case 35670:return I2;case 35667:case 35671:return D2;case 35668:case 35672:return N2;case 35669:case 35673:return U2;case 5125:return F2;case 36294:return O2;case 36295:return z2;case 36296:return k2;case 35678:case 36198:case 36298:case 36306:case 35682:return B2;case 35679:case 36299:case 36307:return H2;case 35680:case 36300:case 36308:case 36293:return G2;case 36289:case 36303:case 36311:case 36292:return V2}}class X2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=E2(n.type)}}class Y2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=W2(n.type)}}class q2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const Wf=/(\w+)(\])?(\[|\.)?/g;function Mg(t,e){t.seq.push(e),t.map[e.id]=e}function $2(t,e,n){const i=t.name,r=i.length;for(Wf.lastIndex=0;;){const s=Wf.exec(i),o=Wf.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){Mg(n,u===void 0?new X2(a,t,e):new Y2(a,t,e));break}else{let h=n.map[a];h===void 0&&(h=new q2(a),Mg(n,h)),n=h}}}class zu{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(n,o),l=e.getUniformLocation(n,a.name);$2(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function yg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const K2=37297;let Z2=0;function Q2(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const Sg=new it;function J2(t){pt._getMatrix(Sg,pt.workingColorSpace,t);const e=`mat3( ${Sg.elements.map(n=>n.toFixed(4))} )`;switch(pt.getTransfer(t)){case pc:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function wg(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+Q2(t.getShaderSource(e),a)}else return s}function j2(t,e){const n=J2(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const eA={[Vp]:"Linear",[Wp]:"Reinhard",[Xp]:"Cineon",[Uc]:"ACESFilmic",[qp]:"AgX",[$p]:"Neutral",[Yp]:"Custom"};function tA(t,e){const n=eA[e];return n===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const uu=new k;function nA(){pt.getLuminanceCoefficients(uu);const t=uu.x.toFixed(4),e=uu.y.toFixed(4),n=uu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function rA(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function sA(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function Ea(t){return t!==""}function Eg(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Tg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const oA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(t){return t.replace(oA,aA)}function aA(t,e){const n=lt[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Hh(n)}const lA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ag(t){return t.replace(lA,uA)}function uA(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function bg(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const cA={[Iu]:"SHADOWMAP_TYPE_PCF",[wa]:"SHADOWMAP_TYPE_VSM"};function fA(t){return cA[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const dA={[il]:"ENVMAP_MODE_REFRACTION"};function hA(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":dA[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const pA={[Nc]:"ENVMAP_BLENDING_MULTIPLY",[jy]:"ENVMAP_BLENDING_MIX",[eS]:"ENVMAP_BLENDING_ADD"};function mA(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":pA[t.combine]||"ENVMAP_BLENDING_NONE"}function gA(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=fA(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=hA(n),h=mA(n),d=iA(n),p=rA(s),g=r.createProgram();let x,v,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Ea).join(`
`),x.length>0&&(x+=`
`),v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Ea).join(`
`),v.length>0&&(v+=`
`)):(x=[bg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),v=[bg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==hr?"#define TONE_MAPPING":"",n.toneMapping!==hr?lt.tonemapping_pars_fragment:"",n.toneMapping!==hr?tA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,j2("linearToOutputTexel",n.outputColorSpace),nA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ea).join(`
`)),o=Hh(o),o=Eg(o,n),o=Tg(o,n),a=Hh(a),a=Eg(a,n),a=Tg(a,n),o=Ag(o),a=Ag(a),n.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,v=["#define varying in",n.glslVersion===U0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===U0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const m=f+x+o,y=f+v+a,M=yg(r,r.VERTEX_SHADER,m),E=yg(r,r.FRAGMENT_SHADER,y);r.attachShader(g,M),r.attachShader(g,E),n.index0AttributeName!==void 0?r.bindAttribLocation(g,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function w(T){if(t.debug.checkShaderErrors){const P=r.getProgramInfoLog(g)||"",I=r.getShaderInfoLog(M)||"",B=r.getShaderInfoLog(E)||"",D=P.trim(),$=I.trim(),ee=B.trim();let V=!0,X=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(V=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,g,M,E);else{const H=wg(r,M,"vertex"),O=wg(r,E,"fragment");yt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+H+`
`+O)}else D!==""?nt("WebGLProgram: Program Info Log:",D):($===""||ee==="")&&(X=!1);X&&(T.diagnostics={runnable:V,programLog:D,vertexShader:{log:$,prefix:x},fragmentShader:{log:ee,prefix:v}})}r.deleteShader(M),r.deleteShader(E),_=new zu(r,g),S=sA(r,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(g,K2)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Z2++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=E,this}let vA=0;class _A{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new xA(e),n.set(e,i)),i}}class xA{constructor(e){this.id=vA++,this.code=e,this.usedTimes=0}}function MA(t){return t===Ps||t===fc||t===dc}function yA(t,e,n,i,r,s){const o=new Sx,a=new _A,l=new Set,u=[],c=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,S,R,T,P,I){const B=T.fog,D=P.geometry,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,ee=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=e.get(_.envMap||$,ee),X=d[_.type];let H=i.precision;_.precision!==null&&(H=i.getMaxPrecision(_.precision),H!==_.precision&&nt("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));const O=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Y=O!==void 0?O.length:0;let he=0;D.morphAttributes.position!==void 0&&(he=1),D.morphAttributes.normal!==void 0&&(he=2),D.morphAttributes.color!==void 0&&(he=3);let ce,W,ae,pe;if(X){const Ae=Yi[X];ce=Ae.vertexShader,W=Ae.fragmentShader}else{ce=_.vertexShader,W=_.fragmentShader;const Ae=a.getVertexShaderStage(_),at=a.getFragmentShaderStage(_);a.update(_,Ae,at),ae=Ae.id,pe=at.id}const ve=t.getRenderTarget(),xe=t.state.buffers.depth.getReversed(),Le=P.isInstancedMesh===!0,We=P.isBatchedMesh===!0,fe=!!_.map,we=!!_.matcap,Ne=!!V,Se=Ne&&V.isPMREMTexture===!0,Ue=!!_.aoMap,Ie=!!_.lightMap,me=!!_.bumpMap&&_.wireframe===!1,Be=!!_.normalMap,je=!!_.displacementMap,Ke=!!_.emissiveMap,Qe=!!_.metalnessMap,gt=!!_.roughnessMap,Et=_.anisotropy>0,G=_.clearcoat>0,It=_.diffuseRoughness>0,st=_.dispersion>0,vt=_.retroreflectivity>0,Pe=_.iridescence>0,ct=_.sheen>0,Oe=_.transmission>0,$e=Et&&!!_.anisotropyMap,C=G&&!!_.clearcoatMap,A=G&&!!_.clearcoatNormalMap,K=G&&!!_.clearcoatRoughnessMap,Me=It&&!!_.diffuseRoughnessMap,L=Pe&&!!_.iridescenceMap,J=Pe&&!!_.iridescenceThicknessMap,re=ct&&!!_.sheenColorMap,Z=ct&&!!_.sheenRoughnessMap,j=!!_.specularMap,_e=!!_.specularColorMap,N=!!_.specularIntensityMap,se=Oe&&!!_.transmissionMap,oe=Oe&&!!_.thicknessMap,Ee=!!_.gradientMap,Te=!!_.alphaMap,F=_.alphaTest>0,Q=!!_.alphaHash,ge=!!_.extensions;let q=hr;_.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(q=t.toneMapping);const ye=Se?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,ke={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:ce,fragmentShader:W,defines:_.defines,customVertexShaderID:ae,customFragmentShaderID:pe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:We,batchingColor:We&&P._colorsTexture!==null,instancing:Le,instancingColor:Le&&P.instanceColor!==null,instancingMorph:Le&&P.morphTexture!==null,outputColorSpace:ve===null?t.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:fe,matcap:we,envMap:Ne,envMapMode:Ne&&V.mapping,envMapPMREM:Se,envMapMaxLod:Se?ye.length-1:null,envMapSize:Se?ye[0].width:null,aoMap:Ue,lightMap:Ie,bumpMap:me,normalMap:Be,displacementMap:je,emissiveMap:Ke,normalMapObjectSpace:Be&&_.normalMapType===iS,normalMapTangentSpace:Be&&_.normalMapType===Do,packedNormalMap:Be&&_.normalMapType===Do&&MA(_.normalMap.format),metalnessMap:Qe,roughnessMap:gt,anisotropy:Et,anisotropyMap:$e,clearcoat:G,clearcoatMap:C,clearcoatNormalMap:A,clearcoatRoughnessMap:K,diffuseRoughness:It,diffuseRoughnessMap:Me,dispersion:st,retroreflection:vt,iridescence:Pe,iridescenceMap:L,iridescenceThicknessMap:J,sheen:ct,sheenColorMap:re,sheenRoughnessMap:Z,specularMap:j,specularColorMap:_e,specularIntensityMap:N,transmission:Oe,transmissionMap:se,thicknessMap:oe,gradientMap:Ee,opaque:_.transparent===!1&&_.blending===Oa&&_.alphaToCoverage===!1,alphaMap:Te,alphaTest:F,alphaHash:Q,combine:_.combine,mapUv:fe&&p(_.map.channel),aoMapUv:Ue&&p(_.aoMap.channel),lightMapUv:Ie&&p(_.lightMap.channel),bumpMapUv:me&&p(_.bumpMap.channel),normalMapUv:Be&&p(_.normalMap.channel),displacementMapUv:je&&p(_.displacementMap.channel),emissiveMapUv:Ke&&p(_.emissiveMap.channel),metalnessMapUv:Qe&&p(_.metalnessMap.channel),roughnessMapUv:gt&&p(_.roughnessMap.channel),anisotropyMapUv:$e&&p(_.anisotropyMap.channel),clearcoatMapUv:C&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:L&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:J&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:re&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(_.sheenRoughnessMap.channel),specularMapUv:j&&p(_.specularMap.channel),specularColorMapUv:_e&&p(_.specularColorMap.channel),specularIntensityMapUv:N&&p(_.specularIntensityMap.channel),transmissionMapUv:se&&p(_.transmissionMap.channel),thicknessMapUv:oe&&p(_.thicknessMap.channel),alphaMapUv:Te&&p(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Be||Et),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(fe||Te),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&Be===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:xe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:he,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:I.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:q,decodeVideoTexture:fe&&_.map.isVideoTexture===!0&&pt.getTransfer(_.map.colorSpace)===wt,decodeVideoTextureEmissive:Ke&&_.emissiveMap.isVideoTexture===!0&&pt.getTransfer(_.emissiveMap.colorSpace)===wt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Vn,flipSided:_.side===Tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ge&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&_.extensions.multiDraw===!0||We)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function x(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const R in _.defines)S.push(R),S.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(v(S,_),f(S,_),S.push(t.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function v(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function f(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function m(_){const S=d[_.type];let R;if(S){const T=Yi[S];R=ll.clone(T.uniforms)}else R=_.uniforms;return R}function y(_,S){let R=c.get(S);return R!==void 0?++R.usedTimes:(R=new gA(t,S,_,r),u.push(R),c.set(S,R)),R}function M(_){if(--_.usedTimes===0){const S=u.indexOf(_);u[S]=u[u.length-1],u.pop(),c.delete(_.cacheKey),_.destroy()}}function E(_){a.remove(_)}function w(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:m,acquireProgram:y,releaseProgram:M,releaseShaderCache:E,programs:u,dispose:w}}function SA(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function wA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Rg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Cg(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,g,x,v,f){let m=t[e];return m===void 0?(m={id:d.id,object:d,geometry:p,material:g,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:v,group:f},t[e]=m):(m.id=d.id,m.object=d,m.geometry=p,m.material=g,m.materialVariant=o(d),m.groupOrder=x,m.renderOrder=d.renderOrder,m.z=v,m.group=f),e++,m}function l(d,p,g,x,v,f,m){m.reversedDepth===!0&&(v=-v);const y=a(d,p,g,x,v,f);g.transmission>0?i.push(y):g.transparent===!0?r.push(y):n.push(y)}function u(d,p,g,x,v,f){const m=a(d,p,g,x,v,f);g.transmission>0?i.unshift(m):g.transparent===!0?r.unshift(m):n.unshift(m)}function c(d,p){n.length>1&&n.sort(d||wA),i.length>1&&i.sort(p||Rg),r.length>1&&r.sort(p||Rg)}function h(){for(let d=e,p=t.length;d<p;d++){const g=t[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:h,sort:c}}function EA(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new Cg,t.set(i,[o])):r>=s.length?(o=new Cg,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function TA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new k,color:new ze};break;case"SpotLight":n={position:new k,direction:new k,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new k,color:new ze,distance:0,decay:0};break;case"HemisphereLight":n={direction:new k,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":n={color:new ze,position:new k,halfWidth:new k,halfHeight:new k};break}return t[e.id]=n,n}}}function AA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let bA=0;function RA(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function CA(t){const e=new TA,n=AA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new k);const r=new k,s=new At,o=new At;function a(u){let c=0,h=0,d=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let p=0,g=0,x=0,v=0,f=0,m=0,y=0,M=0,E=0,w=0,_=0,S=0,R=0,T=0;u.sort(RA);for(let I=0,B=u.length;I<B;I++){const D=u[I],$=D.color,ee=D.intensity,V=D.distance;let X=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ps?X=D.shadow.map.texture:X=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)c+=$.r*ee,h+=$.g*ee,d+=$.b*ee;else if(D.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(D.sh.coefficients[H],ee);T++}else if(D.isSunLight){const H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const O=D.shadow,Y=n.get(D);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),i.sunShadow[g]=Y,i.sunShadowMap[g]=X;const he=O.getViewportCount();for(let ce=0;ce<he;ce++)i.sunShadowMatrix[x+ce]=O.getMatrix(ce),i.sunShadowCascade[x+ce]=O._cascadeData[ce];x+=he,g++}i.sun[p]=H,p++}else if(D.isDirectionalLight){const H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const O=D.shadow,Y=n.get(D);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,i.directionalShadow[v]=Y,i.directionalShadowMap[v]=X,i.directionalShadowMatrix[v]=D.shadow.matrix,E++}i.directional[v]=H,v++}else if(D.isSpotLight){const H=e.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy($).multiplyScalar(ee),H.distance=V,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,i.spot[m]=H;const O=D.shadow;if(D.map&&(i.spotLightMap[S]=D.map,S++,O.updateMatrices(D),D.castShadow&&R++),i.spotLightMatrix[m]=O.matrix,D.castShadow){const Y=n.get(D);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,i.spotShadow[m]=Y,i.spotShadowMap[m]=X,_++}m++}else if(D.isRectAreaLight){const H=e.get(D);H.color.copy($).multiplyScalar(ee),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),i.rectArea[y]=H,y++}else if(D.isPointLight){const H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){const O=D.shadow,Y=n.get(D);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,Y.shadowCameraNear=O.camera.near,Y.shadowCameraFar=O.camera.far,i.pointShadow[f]=Y,i.pointShadowMap[f]=X,i.pointShadowMatrix[f]=D.shadow.matrix,w++}i.point[f]=H,f++}else if(D.isHemisphereLight){const H=e.get(D);H.skyColor.copy(D.color).multiplyScalar(ee),H.groundColor.copy(D.groundColor).multiplyScalar(ee),i.hemi[M]=H,M++}}y>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=d;const P=i.hash;(P.sunLength!==p||P.directionalLength!==v||P.pointLength!==f||P.spotLength!==m||P.rectAreaLength!==y||P.hemiLength!==M||P.numSunShadows!==g||P.numDirectionalShadows!==E||P.numPointShadows!==w||P.numSpotShadows!==_||P.numSpotMaps!==S||P.numLightProbes!==T)&&(i.sun.length=p,i.directional.length=v,i.spot.length=m,i.rectArea.length=y,i.point.length=f,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-R,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=T,P.sunLength=p,P.directionalLength=v,P.pointLength=f,P.spotLength=m,P.rectAreaLength=y,P.hemiLength=M,P.numSunShadows=g,P.numDirectionalShadows=E,P.numPointShadows=w,P.numSpotShadows=_,P.numSpotMaps=S,P.numLightProbes=T,i.version=bA++)}function l(u,c){let h=0,d=0,p=0,g=0,x=0,v=0;const f=c.matrixWorldInverse;for(let m=0,y=u.length;m<y;m++){const M=u[m];if(M.isSunLight){const E=i.sun[h];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(f),h++}else if(M.isDirectionalLight){const E=i.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),d++}else if(M.isSpotLight){const E=i.spot[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),g++}else if(M.isRectAreaLight){const E=i.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),o.identity(),s.copy(M.matrixWorld),s.premultiply(f),o.extractRotation(s),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){const E=i.point[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){const E=i.hemi[v];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(f),v++}}}return{setup:a,setupView:l,state:i}}function Pg(t){const e=new CA(t),n=[],i=[],r=[];function s(h){c.camera=h,n.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):n.push(h)}function a(h){i.push(h)}function l(){e.setup(n),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function u(h){e.setupView(n,h)}const c={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function PA(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Pg(t),e.set(r,[a])):s>=o.length?(a=new Pg(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const LA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,IA=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,DA=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],NA=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Lg=new At,ha=new k,Xf=new k;function UA(t,e,n){let i=new al;const r=new Xe,s=new Xe,o=new kt,a=new $S,l=new KS,u={},c=n.maxTextureSize,h={[Cs]:Tn,[Tn]:Cs,[Vn]:Vn},d=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:LA,fragmentShader:IA}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new en;g.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new qe(g,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Iu;let f=this.type;this.render=function(w,_,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||w.length===0)return;this.type===ax&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Iu);const R=t.getRenderTarget(),T=t.getActiveCubeFace(),P=t.getActiveMipmapLevel(),I=t.state;I.setBlending(ws),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const B=f!==this.type;B&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach($=>$.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,$=w.length;D<$;D++){const ee=w[D],V=ee.shadow;if(V===void 0){nt("WebGLShadowMap:",ee,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);const X=V.getFrameExtents();r.multiply(X),s.copy(V.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/X.x),r.x=s.x*X.x,V.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/X.y),r.y=s.y*X.y,V.mapSize.y=s.y));const H=t.state.buffers.depth.getReversed();if(V.camera._reversedDepth=H,V.map===null||B===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===wa){if(ee.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Fn(r.x,r.y,{format:Ps,type:Un,minFilter:Yn,magFilter:Yn,generateMipmaps:!1}),V.map.texture.name=ee.name+".shadowMap",V.map.depthTexture=new Uo(r.x,r.y,Ni),V.map.depthTexture.name=ee.name+".shadowMapDepth",V.map.depthTexture.format=ns,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=fn,V.map.depthTexture.magFilter=fn}else ee.isPointLight?(V.map=new cm(r.x),V.map.depthTexture=new Cx(r.x,Ji)):(V.map=new Fn(r.x,r.y),V.map.depthTexture=new Uo(r.x,r.y,Ji)),V.map.depthTexture.name=ee.name+".shadowMap",V.map.depthTexture.format=ns,this.type===Iu?(V.map.depthTexture.compareFunction=H?_x:vx,V.map.depthTexture.minFilter=Yn,V.map.depthTexture.magFilter=Yn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=fn,V.map.depthTexture.magFilter=fn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==r.x||V.map.height!==r.y)&&V.map.setSize(r.x,r.y);const O=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();ee.isPointLight!==!0&&V.updateMatrices(ee,S);const Y=V.camera.layers.mask&4294967294?V.camera.layers:S.layers;for(let he=0;he<O;he++){const ce=V.getCamera(he);if(ee.isPointLight){const W=V.camera,ae=V.matrix,pe=ee.distance||W.far;pe!==W.far&&(W.far=pe,W.updateProjectionMatrix()),ha.setFromMatrixPosition(ee.matrixWorld),W.position.copy(ha),Xf.copy(W.position),Xf.add(DA[he]),W.up.copy(NA[he]),W.lookAt(Xf),W.updateMatrixWorld(),ae.makeTranslation(-ha.x,-ha.y,-ha.z),Lg.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Lg,W.coordinateSystem,W.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)t.setRenderTarget(V.map,he),t.clear();else{he===0&&(t.setRenderTarget(V.map),t.clear());const W=V.getViewport(he);o.set(s.x*W.x,s.y*W.y,s.x*W.z,s.y*W.w),I.viewport(o)}i=V.getFrustum(he),M(_,S,ce,ee,Y,this.type)}V.isPointLightShadow!==!0&&this.type===wa&&m(V,S),V.needsUpdate=!1}f=this.type,v.needsUpdate=!1,t.setRenderTarget(R,T,P)};function m(w,_){const S=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Fn(r.x,r.y,{format:Ps,type:Un}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(_,null,S,d,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(_,null,S,p,x,null)}function y(w,_,S,R){let T=null;const P=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)T=P;else if(T=S.isPointLight===!0?l:a,t.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const I=T.uuid,B=_.uuid;let D=u[I];D===void 0&&(D={},u[I]=D);let $=D[B];$===void 0&&($=T.clone(),D[B]=$,_.addEventListener("dispose",E)),T=$}if(T.visible=_.visible,T.wireframe=_.wireframe,R===wa?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:h[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const I=t.properties.get(T);I.light=S}return T}function M(w,_,S,R,T,P){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===wa)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const D=e.update(w),$=w.material;if(Array.isArray($)){const ee=D.groups;for(let V=0,X=ee.length;V<X;V++){const H=ee[V],O=$[H.materialIndex];if(O&&O.visible){const Y=y(w,O,R,P);w.onBeforeShadow(t,w,_,S,D,Y,H),t.renderBufferDirect(S,null,D,Y,w,H),w.onAfterShadow(t,w,_,S,D,Y,H)}}}else if($.visible){const ee=y(w,$,R,P);w.onBeforeShadow(t,w,_,S,D,ee,null),t.renderBufferDirect(S,null,D,ee,w,null),w.onAfterShadow(t,w,_,S,D,ee,null)}}const B=w.children;for(let D=0,$=B.length;D<$;D++)M(B[D],_,S,R,T,P)}function E(w){w.target.removeEventListener("dispose",E);for(const S in u){const R=u[S],T=w.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function FA(t,e){function n(){let N=!1;const se=new kt;let oe=null;const Ee=new kt(0,0,0,0);return{setMask:function(Te){oe!==Te&&!N&&(t.colorMask(Te,Te,Te,Te),oe=Te)},setLocked:function(Te){N=Te},setClear:function(Te,F,Q,ge,q){q===!0&&(Te*=ge,F*=ge,Q*=ge),se.set(Te,F,Q,ge),Ee.equals(se)===!1&&(t.clearColor(Te,F,Q,ge),Ee.copy(se))},reset:function(){N=!1,oe=null,Ee.set(-1,0,0,0)}}}function i(){let N=!1,se=!1,oe=null,Ee=null,Te=null;return{setReversed:function(F){if(se!==F){const Q=e.get("EXT_clip_control");F?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT),se=F;const ge=Te;Te=null,this.setClear(ge)}},getReversed:function(){return se},setTest:function(F){F?xe(t.DEPTH_TEST):Le(t.DEPTH_TEST)},setMask:function(F){oe!==F&&!N&&(t.depthMask(F),oe=F)},setFunc:function(F){if(se&&(F=pS[F]),Ee!==F){switch(F){case jd:t.depthFunc(t.NEVER);break;case eh:t.depthFunc(t.ALWAYS);break;case th:t.depthFunc(t.LESS);break;case nl:t.depthFunc(t.LEQUAL);break;case nh:t.depthFunc(t.EQUAL);break;case ih:t.depthFunc(t.GEQUAL);break;case rh:t.depthFunc(t.GREATER);break;case sh:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Ee=F}},setLocked:function(F){N=F},setClear:function(F){Te!==F&&(Te=F,se&&(F=1-F),t.clearDepth(F))},reset:function(){N=!1,oe=null,Ee=null,Te=null,se=!1}}}function r(){let N=!1,se=null,oe=null,Ee=null,Te=null,F=null,Q=null,ge=null,q=null;return{setTest:function(ye){N||(ye?xe(t.STENCIL_TEST):Le(t.STENCIL_TEST))},setMask:function(ye){se!==ye&&!N&&(t.stencilMask(ye),se=ye)},setFunc:function(ye,ke,Ae){(oe!==ye||Ee!==ke||Te!==Ae)&&(t.stencilFunc(ye,ke,Ae),oe=ye,Ee=ke,Te=Ae)},setOp:function(ye,ke,Ae){(F!==ye||Q!==ke||ge!==Ae)&&(t.stencilOp(ye,ke,Ae),F=ye,Q=ke,ge=Ae)},setLocked:function(ye){N=ye},setClear:function(ye){q!==ye&&(t.clearStencil(ye),q=ye)},reset:function(){N=!1,se=null,oe=null,Ee=null,Te=null,F=null,Q=null,ge=null,q=null}}}const s=new n,o=new i,a=new r;let l={};const u=new WeakMap;let c={},h={},d={},p=new WeakMap,g=[],x=null,v=!1,f=null,m=null,y=null,M=null,E=null,w=null,_=null,S=new ze(0,0,0),R=0,T=!1,P=null,I=null,B=null,D=null,$=null;const ee=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,X=0;const H=t.getParameter(t.VERSION);H.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=X>=1):H.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=X>=2);let O=null,Y={};const he=t.getParameter(t.SCISSOR_BOX),ce=t.getParameter(t.VIEWPORT),W=new kt().fromArray(he),ae=new kt().fromArray(ce);function pe(N,se,oe,Ee){const Te=new Uint8Array(4),F=t.createTexture();t.bindTexture(N,F),t.texParameteri(N,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(N,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Q=0;Q<oe;Q++)N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY?t.texImage3D(se,0,t.RGBA,1,1,Ee,0,t.RGBA,t.UNSIGNED_BYTE,Te):t.texImage2D(se+Q,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Te);return F}const ve={};ve[t.TEXTURE_2D]=pe(t.TEXTURE_2D,t.TEXTURE_2D,1),ve[t.TEXTURE_CUBE_MAP]=pe(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[t.TEXTURE_2D_ARRAY]=pe(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ve[t.TEXTURE_3D]=pe(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xe(t.DEPTH_TEST),o.setFunc(nl),me(!1),Be(I0),xe(t.CULL_FACE),Ue(ws);function xe(N){c[N]!==!0&&(t.enable(N),c[N]=!0)}function Le(N){c[N]!==!1&&(t.disable(N),c[N]=!1)}function We(N,se){return d[N]!==se?(t.bindFramebuffer(N,se),d[N]=se,N===t.DRAW_FRAMEBUFFER&&(d[t.FRAMEBUFFER]=se),N===t.FRAMEBUFFER&&(d[t.DRAW_FRAMEBUFFER]=se),!0):!1}function fe(N,se){let oe=g,Ee=!1;if(N){oe=p.get(se),oe===void 0&&(oe=[],p.set(se,oe));const Te=N.textures;if(oe.length!==Te.length||oe[0]!==t.COLOR_ATTACHMENT0){for(let F=0,Q=Te.length;F<Q;F++)oe[F]=t.COLOR_ATTACHMENT0+F;oe.length=Te.length,Ee=!0}}else oe[0]!==t.BACK&&(oe[0]=t.BACK,Ee=!0);Ee&&t.drawBuffers(oe)}function we(N){return x!==N?(t.useProgram(N),x=N,!0):!1}const Ne={[to]:t.FUNC_ADD,[Fy]:t.FUNC_SUBTRACT,[Oy]:t.FUNC_REVERSE_SUBTRACT};Ne[zy]=t.MIN,Ne[ky]=t.MAX;const Se={[By]:t.ZERO,[Hy]:t.ONE,[Gy]:t.SRC_COLOR,[lx]:t.SRC_ALPHA,[$y]:t.SRC_ALPHA_SATURATE,[Yy]:t.DST_COLOR,[Wy]:t.DST_ALPHA,[Vy]:t.ONE_MINUS_SRC_COLOR,[ux]:t.ONE_MINUS_SRC_ALPHA,[qy]:t.ONE_MINUS_DST_COLOR,[Xy]:t.ONE_MINUS_DST_ALPHA,[Ky]:t.CONSTANT_COLOR,[Zy]:t.ONE_MINUS_CONSTANT_COLOR,[Qy]:t.CONSTANT_ALPHA,[Jy]:t.ONE_MINUS_CONSTANT_ALPHA};function Ue(N,se,oe,Ee,Te,F,Q,ge,q,ye){if(N===ws){v===!0&&(Le(t.BLEND),v=!1);return}if(v===!1&&(xe(t.BLEND),v=!0),N!==Uy){if(N!==f||ye!==T){if((m!==to||E!==to)&&(t.blendEquation(t.FUNC_ADD),m=to,E=to),ye)switch(N){case Oa:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Jd:t.blendFunc(t.ONE,t.ONE);break;case D0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case N0:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:yt("WebGLState: Invalid blending: ",N);break}else switch(N){case Oa:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Jd:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case D0:yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case N0:yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:yt("WebGLState: Invalid blending: ",N);break}y=null,M=null,w=null,_=null,S.set(0,0,0),R=0,f=N,T=ye}return}Te=Te||se,F=F||oe,Q=Q||Ee,(se!==m||Te!==E)&&(t.blendEquationSeparate(Ne[se],Ne[Te]),m=se,E=Te),(oe!==y||Ee!==M||F!==w||Q!==_)&&(t.blendFuncSeparate(Se[oe],Se[Ee],Se[F],Se[Q]),y=oe,M=Ee,w=F,_=Q),(ge.equals(S)===!1||q!==R)&&(t.blendColor(ge.r,ge.g,ge.b,q),S.copy(ge),R=q),f=N,T=!1}function Ie(N,se){N.side===Vn?Le(t.CULL_FACE):xe(t.CULL_FACE);let oe=N.side===Tn;se&&(oe=!oe),me(oe),N.blending===Oa&&N.transparent===!1?Ue(ws):Ue(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const Ee=N.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ke(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?xe(t.SAMPLE_ALPHA_TO_COVERAGE):Le(t.SAMPLE_ALPHA_TO_COVERAGE)}function me(N){P!==N&&(N?t.frontFace(t.CW):t.frontFace(t.CCW),P=N)}function Be(N){N!==Dy?(xe(t.CULL_FACE),N!==I&&(N===I0?t.cullFace(t.BACK):N===Ny?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Le(t.CULL_FACE),I=N}function je(N){N!==B&&(V&&t.lineWidth(N),B=N)}function Ke(N,se,oe){N?(xe(t.POLYGON_OFFSET_FILL),(D!==se||$!==oe)&&(D=se,$=oe,o.getReversed()&&(se=-se,oe=-oe),t.polygonOffset(se,oe))):Le(t.POLYGON_OFFSET_FILL)}function Qe(N){N?xe(t.SCISSOR_TEST):Le(t.SCISSOR_TEST)}function gt(N){N===void 0&&(N=t.TEXTURE0+ee-1),O!==N&&(t.activeTexture(N),O=N)}function Et(N,se,oe){oe===void 0&&(O===null?oe=t.TEXTURE0+ee-1:oe=O);let Ee=Y[oe];Ee===void 0&&(Ee={type:void 0,texture:void 0},Y[oe]=Ee),(Ee.type!==N||Ee.texture!==se)&&(O!==oe&&(t.activeTexture(oe),O=oe),t.bindTexture(N,se||ve[N]),Ee.type=N,Ee.texture=se)}function G(){const N=Y[O];N!==void 0&&N.type!==void 0&&(t.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function It(){try{t.compressedTexImage2D(...arguments)}catch(N){yt("WebGLState:",N)}}function st(){try{t.compressedTexImage3D(...arguments)}catch(N){yt("WebGLState:",N)}}function vt(){try{t.texSubImage2D(...arguments)}catch(N){yt("WebGLState:",N)}}function Pe(){try{t.texSubImage3D(...arguments)}catch(N){yt("WebGLState:",N)}}function ct(){try{t.compressedTexSubImage2D(...arguments)}catch(N){yt("WebGLState:",N)}}function Oe(){try{t.compressedTexSubImage3D(...arguments)}catch(N){yt("WebGLState:",N)}}function $e(){try{t.texStorage2D(...arguments)}catch(N){yt("WebGLState:",N)}}function C(){try{t.texStorage3D(...arguments)}catch(N){yt("WebGLState:",N)}}function A(){try{t.texImage2D(...arguments)}catch(N){yt("WebGLState:",N)}}function K(){try{t.texImage3D(...arguments)}catch(N){yt("WebGLState:",N)}}function Me(N){return h[N]!==void 0?h[N]:t.getParameter(N)}function L(N,se){h[N]!==se&&(t.pixelStorei(N,se),h[N]=se)}function J(N){W.equals(N)===!1&&(t.scissor(N.x,N.y,N.z,N.w),W.copy(N))}function re(N){ae.equals(N)===!1&&(t.viewport(N.x,N.y,N.z,N.w),ae.copy(N))}function Z(N,se){let oe=u.get(se);oe===void 0&&(oe=new WeakMap,u.set(se,oe));let Ee=oe.get(N);Ee===void 0&&(Ee=t.getUniformBlockIndex(se,N.name),t.uniformBlockBinding(se,Ee,Ee),oe.set(N,Ee))}function j(N,se,oe){const Te=u.get(se).get(N);l[Te]!==oe&&(t.bindBufferBase(t.UNIFORM_BUFFER,Te,oe),l[Te]=oe)}function _e(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),c={},h={},O=null,Y={},d={},l={},p=new WeakMap,g=[],x=null,v=!1,f=null,m=null,y=null,M=null,E=null,w=null,_=null,S=new ze(0,0,0),R=0,T=!1,P=null,I=null,B=null,D=null,$=null,W.set(0,0,t.canvas.width,t.canvas.height),ae.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:xe,disable:Le,bindFramebuffer:We,drawBuffers:fe,useProgram:we,setBlending:Ue,setMaterial:Ie,setFlipSided:me,setCullFace:Be,setLineWidth:je,setPolygonOffset:Ke,setScissorTest:Qe,activeTexture:gt,bindTexture:Et,unbindTexture:G,compressedTexImage2D:It,compressedTexImage3D:st,texImage2D:A,texImage3D:K,pixelStorei:L,getParameter:Me,updateUBOMapping:Z,uniformBlockBinding:j,texStorage2D:$e,texStorage3D:C,texSubImage2D:vt,texSubImage3D:Pe,compressedTexSubImage2D:ct,compressedTexSubImage3D:Oe,scissor:J,viewport:re,reset:_e}}function OA(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Xe,c=new WeakMap,h=new Set;let d;const p=new WeakMap,g=new Set,x=new FinalizationRegistry(C=>g.delete(C));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(C,A){return v?new OffscreenCanvas(C,A):mc("canvas")}function m(C,A,K){let Me=1;const L=$e(C);if((L.width>K||L.height>K)&&(Me=K/Math.max(L.width,L.height)),Me<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const J=Math.floor(Me*L.width),re=Math.floor(Me*L.height);d===void 0&&(d=f(J,re));const Z=A?f(J,re):d;return Z.width=J,Z.height=re,Z.getContext("2d").drawImage(C,0,0,J,re),nt("WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+J+"x"+re+")."),Z}else return"data"in C&&nt("WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),C;return C}function y(C){return C.generateMipmaps}function M(C){t.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?t.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function w(C,A,K,Me,L,J=!1){if(C!==null){if(t[C]!==void 0)return t[C];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let re;Me&&(re=e.get("EXT_texture_norm16"),re||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=A;if(A===t.RED&&(K===t.FLOAT&&(Z=t.R32F),K===t.HALF_FLOAT&&(Z=t.R16F),K===t.UNSIGNED_BYTE&&(Z=t.R8),K===t.UNSIGNED_SHORT&&re&&(Z=re.R16_EXT),K===t.SHORT&&re&&(Z=re.R16_SNORM_EXT)),A===t.RED_INTEGER&&(K===t.UNSIGNED_BYTE&&(Z=t.R8UI),K===t.UNSIGNED_SHORT&&(Z=t.R16UI),K===t.UNSIGNED_INT&&(Z=t.R32UI),K===t.BYTE&&(Z=t.R8I),K===t.SHORT&&(Z=t.R16I),K===t.INT&&(Z=t.R32I)),A===t.RG&&(K===t.FLOAT&&(Z=t.RG32F),K===t.HALF_FLOAT&&(Z=t.RG16F),K===t.UNSIGNED_BYTE&&(Z=t.RG8),K===t.UNSIGNED_SHORT&&re&&(Z=re.RG16_EXT),K===t.SHORT&&re&&(Z=re.RG16_SNORM_EXT)),A===t.RG_INTEGER&&(K===t.UNSIGNED_BYTE&&(Z=t.RG8UI),K===t.UNSIGNED_SHORT&&(Z=t.RG16UI),K===t.UNSIGNED_INT&&(Z=t.RG32UI),K===t.BYTE&&(Z=t.RG8I),K===t.SHORT&&(Z=t.RG16I),K===t.INT&&(Z=t.RG32I)),A===t.RGB_INTEGER&&(K===t.UNSIGNED_BYTE&&(Z=t.RGB8UI),K===t.UNSIGNED_SHORT&&(Z=t.RGB16UI),K===t.UNSIGNED_INT&&(Z=t.RGB32UI),K===t.BYTE&&(Z=t.RGB8I),K===t.SHORT&&(Z=t.RGB16I),K===t.INT&&(Z=t.RGB32I)),A===t.RGBA_INTEGER&&(K===t.UNSIGNED_BYTE&&(Z=t.RGBA8UI),K===t.UNSIGNED_SHORT&&(Z=t.RGBA16UI),K===t.UNSIGNED_INT&&(Z=t.RGBA32UI),K===t.BYTE&&(Z=t.RGBA8I),K===t.SHORT&&(Z=t.RGBA16I),K===t.INT&&(Z=t.RGBA32I)),A===t.RGB&&(K===t.UNSIGNED_SHORT&&re&&(Z=re.RGB16_EXT),K===t.SHORT&&re&&(Z=re.RGB16_SNORM_EXT),K===t.UNSIGNED_INT_5_9_9_9_REV&&(Z=t.RGB9_E5),K===t.UNSIGNED_INT_10F_11F_11F_REV&&(Z=t.R11F_G11F_B10F)),A===t.RGBA){const j=J?pc:pt.getTransfer(L);K===t.FLOAT&&(Z=t.RGBA32F),K===t.HALF_FLOAT&&(Z=t.RGBA16F),K===t.UNSIGNED_BYTE&&(Z=j===wt?t.SRGB8_ALPHA8:t.RGBA8),K===t.UNSIGNED_SHORT&&re&&(Z=re.RGBA16_EXT),K===t.SHORT&&re&&(Z=re.RGBA16_SNORM_EXT),K===t.UNSIGNED_SHORT_4_4_4_4&&(Z=t.RGBA4),K===t.UNSIGNED_SHORT_5_5_5_1&&(Z=t.RGB5_A1)}return(Z===t.R16F||Z===t.R32F||Z===t.RG16F||Z===t.RG32F||Z===t.RGBA16F||Z===t.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(C,A){let K;return C?A===null||A===Ji||A===Io?K=t.DEPTH24_STENCIL8:A===Ni?K=t.DEPTH32F_STENCIL8:A===sl&&(K=t.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ji||A===Io?K=t.DEPTH_COMPONENT24:A===Ni?K=t.DEPTH_COMPONENT32F:A===sl&&(K=t.DEPTH_COMPONENT16),K}function S(C,A){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==fn&&C.minFilter!==Yn?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function R(C){const A=new WeakRef(C);i.get(C).__ref=A,g.add(A),x.register(C,A,A)}function T(C){const A=i.get(C).__ref;A!==void 0&&(g.delete(A),x.unregister(A))}function P(C){B(C.target)}function I(C){D(C.target)}function B(C){C.removeEventListener("dispose",P),T(C),ee(C),C.isVideoTexture&&c.delete(C),C.isHTMLTexture&&h.delete(C)}function D(C){C.removeEventListener("dispose",I),T(C),X(C)}function $(){for(const C of g){const A=C.deref();A!==void 0&&(A.isRenderTarget===!0?D(A):B(A))}g.clear(),h.clear()}function ee(C){const A=i.get(C);if(A.__webglInit===void 0)return;const K=C.source,Me=p.get(K);if(Me){const L=Me[A.__cacheKey];L.usedTimes--,L.usedTimes===0&&V(C),Object.keys(Me).length===0&&p.delete(K)}i.remove(C)}function V(C){const A=i.get(C);t.deleteTexture(A.__webglTexture);const K=C.source,Me=p.get(K);delete Me[A.__cacheKey],o.memory.textures--}function X(C){const A=i.get(C);A.__depthDisposeCallback&&A.__depthDisposeCallback();const K=C.depthTexture;if(K&&K.renderTarget===C&&B(K),C.isWebGLCubeRenderTarget)for(let L=0;L<6;L++){if(Array.isArray(A.__webglFramebuffer[L]))for(let J=0;J<A.__webglFramebuffer[L].length;J++)t.deleteFramebuffer(A.__webglFramebuffer[L][J]);else t.deleteFramebuffer(A.__webglFramebuffer[L]);A.__webglDepthbuffer&&t.deleteRenderbuffer(A.__webglDepthbuffer[L])}else{if(Array.isArray(A.__webglFramebuffer))for(let L=0;L<A.__webglFramebuffer.length;L++)t.deleteFramebuffer(A.__webglFramebuffer[L]);else t.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&t.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&t.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let L=0;L<A.__webglColorRenderbuffer.length;L++)A.__webglColorRenderbuffer[L]&&t.deleteRenderbuffer(A.__webglColorRenderbuffer[L]);A.__webglDepthRenderbuffer&&t.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const Me=C.textures;for(let L=0,J=Me.length;L<J;L++){const re=i.get(Me[L]);re.__webglTexture&&(t.deleteTexture(re.__webglTexture),o.memory.textures--),i.remove(Me[L])}i.remove(C)}let H=0;function O(){H=0}function Y(){return H}function he(C){H=C}function ce(){const C=H;return C>=r.maxTextures&&nt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),H+=1,C}function W(C){const A=[];return A.push(C.wrapS),A.push(C.wrapT),A.push(C.wrapR||0),A.push(C.magFilter),A.push(C.minFilter),A.push(C.anisotropy),A.push(C.internalFormat),A.push(C.format),A.push(C.type),A.push(C.generateMipmaps),A.push(C.mipmapsAutoUpdate),A.push(C.premultiplyAlpha),A.push(C.flipY),A.push(C.unpackAlignment),A.push(C.colorSpace),A.join()}function ae(C,A){const K=i.get(C);if(C.isVideoTexture&&ct(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&K.__version!==C.version){const Me=C.image;if(Me===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ie(K,C,A);return}}else C.isExternalTexture&&(K.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,K.__webglTexture,t.TEXTURE0+A)}function pe(C,A){const K=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&K.__version!==C.version){Ie(K,C,A);return}else C.isExternalTexture&&(K.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,K.__webglTexture,t.TEXTURE0+A)}function ve(C,A){const K=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&K.__version!==C.version){Ie(K,C,A);return}n.bindTexture(t.TEXTURE_3D,K.__webglTexture,t.TEXTURE0+A)}function xe(C,A){const K=i.get(C);if(C.version>0&&K.__version!==C.version){me(K,C,A);return}n.bindTexture(t.TEXTURE_CUBE_MAP,K.__webglTexture,t.TEXTURE0+A)}const Le={[rl]:t.REPEAT,[cr]:t.CLAMP_TO_EDGE,[oh]:t.MIRRORED_REPEAT},We={[fn]:t.NEAREST,[tS]:t.NEAREST_MIPMAP_NEAREST,[kl]:t.NEAREST_MIPMAP_LINEAR,[Yn]:t.LINEAR,[_f]:t.LINEAR_MIPMAP_NEAREST,[Gr]:t.LINEAR_MIPMAP_LINEAR},fe={[sS]:t.NEVER,[xx]:t.ALWAYS,[oS]:t.LESS,[vx]:t.LEQUAL,[aS]:t.EQUAL,[_x]:t.GEQUAL,[lS]:t.GREATER,[uS]:t.NOTEQUAL};function we(C,A){if(A.type===Ni&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Yn||A.magFilter===_f||A.magFilter===kl||A.magFilter===Gr||A.minFilter===Yn||A.minFilter===_f||A.minFilter===kl||A.minFilter===Gr)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(C,t.TEXTURE_WRAP_S,Le[A.wrapS]),t.texParameteri(C,t.TEXTURE_WRAP_T,Le[A.wrapT]),(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)&&t.texParameteri(C,t.TEXTURE_WRAP_R,Le[A.wrapR]),t.texParameteri(C,t.TEXTURE_MAG_FILTER,We[A.magFilter]),t.texParameteri(C,t.TEXTURE_MIN_FILTER,We[A.minFilter]),A.compareFunction&&(t.texParameteri(C,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(C,t.TEXTURE_COMPARE_FUNC,fe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===fn||A.minFilter!==kl&&A.minFilter!==Gr||A.type===Ni&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");t.texParameterf(C,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Ne(C,A){let K=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",P),R(A));const Me=A.source;let L=p.get(Me);L===void 0&&(L={},p.set(Me,L));const J=W(A);if(J!==C.__cacheKey){L[J]===void 0&&(L[J]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,K=!0),L[J].usedTimes++;const re=L[C.__cacheKey];re!==void 0&&(L[C.__cacheKey].usedTimes--,re.usedTimes===0&&V(A)),C.__cacheKey=J,C.__webglTexture=L[J].texture}return K}function Se(C,A,K){return Math.floor(Math.floor(C/K)/A)}function Ue(C,A,K,Me){const J=C.updateRanges;if(J.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,A.width,A.height,K,Me,A.data);else{J.sort((N,se)=>N.start-se.start);let re=0;for(let N=1;N<J.length;N++){const se=J[re],oe=J[N],Ee=se.start+se.count,Te=Se(oe.start,A.width,4),F=Se(se.start,A.width,4);oe.start<=Ee+1&&Te===F&&Se(oe.start+oe.count-1,A.width,4)===Te?se.count=Math.max(se.count,oe.start+oe.count-se.start):(++re,J[re]=oe)}J.length=re+1;const Z=n.getParameter(t.UNPACK_ROW_LENGTH),j=n.getParameter(t.UNPACK_SKIP_PIXELS),_e=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,A.width);for(let N=0,se=J.length;N<se;N++){const oe=J[N],Ee=Math.floor(oe.start/4),Te=Math.ceil(oe.count/4),F=Ee%A.width,Q=Math.floor(Ee/A.width),ge=Te,q=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,F),n.pixelStorei(t.UNPACK_SKIP_ROWS,Q),n.texSubImage2D(t.TEXTURE_2D,0,F,Q,ge,q,K,Me,A.data)}C.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,Z),n.pixelStorei(t.UNPACK_SKIP_PIXELS,j),n.pixelStorei(t.UNPACK_SKIP_ROWS,_e)}}function Ie(C,A,K){let Me=t.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Me=t.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Me=t.TEXTURE_3D);const L=Ne(C,A),J=A.source;n.bindTexture(Me,C.__webglTexture,t.TEXTURE0+K);const re=i.get(J);if(J.version!==re.__version||L===!0){if(n.activeTexture(t.TEXTURE0+K),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const q=pt.getPrimaries(pt.workingColorSpace),ye=A.colorSpace===Or?null:pt.getPrimaries(A.colorSpace),ke=A.colorSpace===Or||q===ye?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}n.pixelStorei(t.UNPACK_ALIGNMENT,A.unpackAlignment);let j=m(A.image,!1,r.maxTextureSize);j=Oe(A,j);const _e=s.convert(A.format,A.colorSpace),N=s.convert(A.type);let se=w(A.internalFormat,_e,N,A.normalized,A.colorSpace,A.isVideoTexture);we(Me,A);let oe;const Ee=A.mipmaps,Te=A.isVideoTexture!==!0,F=re.__version===void 0||L===!0,Q=J.dataReady,ge=S(A,j);if(A.isDepthTexture)se=_(A.format===Vr,A.type),F&&(Te?n.texStorage2D(t.TEXTURE_2D,1,se,j.width,j.height):n.texImage2D(t.TEXTURE_2D,0,se,j.width,j.height,0,_e,N,null));else if(A.isDataTexture)if(Ee.length>0){Te&&F&&n.texStorage2D(t.TEXTURE_2D,ge,se,Ee[0].width,Ee[0].height);for(let q=0,ye=Ee.length;q<ye;q++)oe=Ee[q],Te?Q&&n.texSubImage2D(t.TEXTURE_2D,q,0,0,oe.width,oe.height,_e,N,oe.data):n.texImage2D(t.TEXTURE_2D,q,se,oe.width,oe.height,0,_e,N,oe.data);A.generateMipmaps=!1}else Te?(F&&n.texStorage2D(t.TEXTURE_2D,ge,se,j.width,j.height),Q&&Ue(A,j,_e,N)):n.texImage2D(t.TEXTURE_2D,0,se,j.width,j.height,0,_e,N,j.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Te&&F&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ge,se,Ee[0].width,Ee[0].height,j.depth);for(let q=0,ye=Ee.length;q<ye;q++)if(oe=Ee[q],A.format!==$i)if(_e!==null)if(Te){if(Q)if(A.layerUpdates.size>0){const ke=cg(oe.width,oe.height,A.format,A.type);for(const Ae of A.layerUpdates){const at=oe.data.subarray(Ae*ke/oe.data.BYTES_PER_ELEMENT,(Ae+1)*ke/oe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,q,0,0,Ae,oe.width,oe.height,1,_e,at)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,q,0,0,0,oe.width,oe.height,j.depth,_e,oe.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,q,se,oe.width,oe.height,j.depth,0,oe.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Q&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,q,0,0,0,oe.width,oe.height,j.depth,_e,N,oe.data):n.texImage3D(t.TEXTURE_2D_ARRAY,q,se,oe.width,oe.height,j.depth,0,_e,N,oe.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Te&&F&&n.texStorage2D(t.TEXTURE_2D,ge,se,Ee[0].width,Ee[0].height);for(let q=0,ye=Ee.length;q<ye;q++)oe=Ee[q],A.format!==$i?_e!==null?Te?Q&&n.compressedTexSubImage2D(t.TEXTURE_2D,q,0,0,oe.width,oe.height,_e,oe.data):n.compressedTexImage2D(t.TEXTURE_2D,q,se,oe.width,oe.height,0,oe.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Q&&n.texSubImage2D(t.TEXTURE_2D,q,0,0,oe.width,oe.height,_e,N,oe.data):n.texImage2D(t.TEXTURE_2D,q,se,oe.width,oe.height,0,_e,N,oe.data)}else if(A.isDataArrayTexture)if(Te){if(F&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ge,se,j.width,j.height,j.depth),Q)if(A.layerUpdates.size>0){const q=cg(j.width,j.height,A.format,A.type);for(const ye of A.layerUpdates){const ke=j.data.subarray(ye*q/j.data.BYTES_PER_ELEMENT,(ye+1)*q/j.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ye,j.width,j.height,1,_e,N,ke)}A.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,_e,N,j.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,se,j.width,j.height,j.depth,0,_e,N,j.data);else if(A.isData3DTexture)Te?(F&&n.texStorage3D(t.TEXTURE_3D,ge,se,j.width,j.height,j.depth),Q&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,_e,N,j.data)):n.texImage3D(t.TEXTURE_3D,0,se,j.width,j.height,j.depth,0,_e,N,j.data);else if(A.isFramebufferTexture){if(F)if(Te)n.texStorage2D(t.TEXTURE_2D,ge,se,j.width,j.height);else{let q=j.width,ye=j.height;for(let ke=0;ke<ge;ke++)n.texImage2D(t.TEXTURE_2D,ke,se,q,ye,0,_e,N,null),q>>=1,ye>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in t){const q=t.canvas;if(q.hasAttribute("layoutsubtree")||q.setAttribute("layoutsubtree","true"),j.parentNode!==q){q.appendChild(j),h.add(A),q.onpaint=ye=>{const ke=ye.changedElements;for(const Ae of h)ke.includes(Ae.image)&&(Ae.needsUpdate=!0)},q.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,j);else{const ke=t.RGBA,Ae=t.RGBA,at=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,ke,Ae,at,j)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(Te&&F){const q=$e(Ee[0]);n.texStorage2D(t.TEXTURE_2D,ge,se,q.width,q.height)}for(let q=0,ye=Ee.length;q<ye;q++)oe=Ee[q],Te?Q&&n.texSubImage2D(t.TEXTURE_2D,q,0,0,_e,N,oe):n.texImage2D(t.TEXTURE_2D,q,se,_e,N,oe);A.generateMipmaps=!1}else if(Te){if(F){const q=$e(j);n.texStorage2D(t.TEXTURE_2D,ge,se,q.width,q.height)}Q&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,_e,N,j)}else n.texImage2D(t.TEXTURE_2D,0,se,_e,N,j);y(A)&&A.mipmapsAutoUpdate===!0&&M(Me),re.__version=J.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function me(C,A,K){if(A.image.length!==6)return;const Me=Ne(C,A),L=A.source;n.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture,t.TEXTURE0+K);const J=i.get(L);if(L.version!==J.__version||Me===!0){n.activeTexture(t.TEXTURE0+K);const re=pt.getPrimaries(pt.workingColorSpace),Z=A.colorSpace===Or?null:pt.getPrimaries(A.colorSpace),j=A.colorSpace===Or||re===Z?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const _e=A.isCompressedTexture||A.image[0].isCompressedTexture,N=A.image[0]&&A.image[0].isDataTexture,se=[];for(let Ae=0;Ae<6;Ae++)!_e&&!N?se[Ae]=m(A.image[Ae],!0,r.maxCubemapSize):se[Ae]=N?A.image[Ae].image:A.image[Ae],se[Ae]=Oe(A,se[Ae]);const oe=se[0],Ee=s.convert(A.format,A.colorSpace),Te=s.convert(A.type);let F=w(A.internalFormat,Ee,Te,A.normalized,A.colorSpace);const Q=A.isVideoTexture!==!0,ge=J.__version===void 0||Me===!0,q=L.dataReady;let ye=S(A,oe);we(t.TEXTURE_CUBE_MAP,A);let ke;if(A.isDepthTexture){if(F=_(A.format===Vr,A.type),ge)if(Q)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,F,oe.width,oe.height);else for(let Ae=0;Ae<6;Ae++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,F,oe.width,oe.height,0,Ee,Te,null)}else if(_e){Q&&ge&&n.texStorage2D(t.TEXTURE_CUBE_MAP,ye,F,oe.width,oe.height);for(let Ae=0;Ae<6;Ae++){ke=se[Ae].mipmaps;for(let at=0;at<ke.length;at++){const bt=ke[at];A.format!==$i?Ee!==null?Q?q&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at,0,0,bt.width,bt.height,Ee,bt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at,F,bt.width,bt.height,0,bt.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?q&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at,0,0,bt.width,bt.height,Ee,Te,bt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at,F,bt.width,bt.height,0,Ee,Te,bt.data)}}}else{if(ke=A.mipmaps,Q&&ge){ke.length>0&&ye++;const Ae=$e(se[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,ye,F,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(N){Q?q&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,se[Ae].width,se[Ae].height,Ee,Te,se[Ae].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,F,se[Ae].width,se[Ae].height,0,Ee,Te,se[Ae].data);for(let at=0;at<ke.length;at++){const Rt=ke[at].image[Ae].image;Q?q&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at+1,0,0,Rt.width,Rt.height,Ee,Te,Rt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at+1,F,Rt.width,Rt.height,0,Ee,Te,Rt.data)}}else{Q?q&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Ee,Te,se[Ae]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,F,Ee,Te,se[Ae]);for(let at=0;at<ke.length;at++){const bt=ke[at];Q?q&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at+1,0,0,Ee,Te,bt.image[Ae]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at+1,F,Ee,Te,bt.image[Ae])}}}y(A)&&A.mipmapsAutoUpdate===!0&&M(t.TEXTURE_CUBE_MAP),J.__version=L.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function Be(C,A,K,Me,L,J){const re=s.convert(K.format,K.colorSpace),Z=s.convert(K.type),j=w(K.internalFormat,re,Z,K.normalized,K.colorSpace),_e=i.get(A),N=i.get(K);if(N.__renderTarget=A,!_e.__hasExternalTextures){const se=Math.max(1,A.width>>J),oe=Math.max(1,A.height>>J);L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY?n.texImage3D(L,J,j,se,oe,A.depth,0,re,Z,null):n.texImage2D(L,J,j,se,oe,0,re,Z,null)}n.bindFramebuffer(t.FRAMEBUFFER,C),Pe(A)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Me,L,N.__webglTexture,0,vt(A)):(L===t.TEXTURE_2D||L>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&L<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,Me,L,N.__webglTexture,J),n.bindFramebuffer(t.FRAMEBUFFER,null)}function je(C,A,K){if(t.bindRenderbuffer(t.RENDERBUFFER,C),A.depthBuffer){const Me=A.depthTexture,L=Me&&Me.isDepthTexture?Me.type:null,J=_(A.stencilBuffer,L),re=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;Pe(A)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,vt(A),J,A.width,A.height):K?t.renderbufferStorageMultisample(t.RENDERBUFFER,vt(A),J,A.width,A.height):t.renderbufferStorage(t.RENDERBUFFER,J,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,re,t.RENDERBUFFER,C)}else{const Me=A.textures;for(let L=0;L<Me.length;L++){const J=Me[L],re=s.convert(J.format,J.colorSpace),Z=s.convert(J.type),j=w(J.internalFormat,re,Z,J.normalized,J.colorSpace);Pe(A)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,vt(A),j,A.width,A.height):K?t.renderbufferStorageMultisample(t.RENDERBUFFER,vt(A),j,A.width,A.height):t.renderbufferStorage(t.RENDERBUFFER,j,A.width,A.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Ke(C,A,K){const Me=A.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,C),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const L=i.get(A.depthTexture);L.__renderTarget=A;const J=Me?A.depthTexture.image[0]:A.depthTexture.image;(!L.__webglTexture||J.width!==A.width||J.height!==A.height)&&(J.width=A.width,J.height=A.height,A.depthTexture.needsUpdate=!0),Me?xe(A.depthTexture,0):ae(A.depthTexture,0);const re=L.__webglTexture,Z=vt(A),j=Me?t.TEXTURE_CUBE_MAP_POSITIVE_X+K:t.TEXTURE_2D,_e=A.depthTexture.format===Vr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(A.depthTexture.format===ns)Pe(A)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,_e,j,re,0,Z):t.framebufferTexture2D(t.FRAMEBUFFER,_e,j,re,0);else if(A.depthTexture.format===Vr)Pe(A)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,_e,j,re,0,Z):t.framebufferTexture2D(t.FRAMEBUFFER,_e,j,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(C){const A=i.get(C),K=C.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==C.depthTexture){const Me=C.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Me){const L=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Me.removeEventListener("dispose",L)};Me.addEventListener("dispose",L),A.__depthDisposeCallback=L}A.__boundDepthTexture=Me}if(C.depthTexture&&!A.__autoAllocateDepthBuffer)if(K)for(let Me=0;Me<6;Me++)Ke(A.__webglFramebuffer[Me],C,Me);else C.texture.mipmaps.length>0?Ke(A.__webglFramebuffer[0],C,0):Ke(A.__webglFramebuffer,C,0);else if(K){A.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(n.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer[Me]),A.__webglDepthbuffer[Me]===void 0)A.__webglDepthbuffer[Me]=t.createRenderbuffer(),je(A.__webglDepthbuffer[Me],C,!1);else{const L=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,J=A.__webglDepthbuffer[Me];t.bindRenderbuffer(t.RENDERBUFFER,J),t.framebufferRenderbuffer(t.FRAMEBUFFER,L,t.RENDERBUFFER,J)}}else if(C.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=t.createRenderbuffer(),je(A.__webglDepthbuffer,C,!1);else{const L=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,J=A.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,J),t.framebufferRenderbuffer(t.FRAMEBUFFER,L,t.RENDERBUFFER,J)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function gt(C,A,K){const Me=i.get(C);A!==void 0&&Be(Me.__webglFramebuffer,C,C.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),K!==void 0&&Qe(C)}function Et(C){const A=C.texture,K=i.get(C),Me=i.get(A);C.addEventListener("dispose",I),R(C);const L=C.textures,J=C.isWebGLCubeRenderTarget===!0,re=L.length>1;if(re||(Me.__webglTexture===void 0&&(Me.__webglTexture=t.createTexture()),Me.__version=A.version,o.memory.textures++),J){K.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(A.mipmaps.length>0){K.__webglFramebuffer[Z]=[];for(let j=0;j<A.mipmaps.length;j++)K.__webglFramebuffer[Z][j]=t.createFramebuffer()}else K.__webglFramebuffer[Z]=t.createFramebuffer()}else{if(A.mipmaps.length>0){K.__webglFramebuffer=[];for(let Z=0;Z<A.mipmaps.length;Z++)K.__webglFramebuffer[Z]=t.createFramebuffer()}else K.__webglFramebuffer=t.createFramebuffer();if(re)for(let Z=0,j=L.length;Z<j;Z++){const _e=i.get(L[Z]);_e.__webglTexture===void 0&&(_e.__webglTexture=t.createTexture(),o.memory.textures++)}if(C.samples>0&&Pe(C)===!1){K.__webglMultisampledFramebuffer=t.createFramebuffer(),K.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Z=0;Z<L.length;Z++){const j=L[Z];K.__webglColorRenderbuffer[Z]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,K.__webglColorRenderbuffer[Z]);const _e=s.convert(j.format,j.colorSpace),N=s.convert(j.type),se=w(j.internalFormat,_e,N,j.normalized,j.colorSpace,C.isXRRenderTarget===!0),oe=vt(C);t.renderbufferStorageMultisample(t.RENDERBUFFER,oe,se,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Z,t.RENDERBUFFER,K.__webglColorRenderbuffer[Z])}t.bindRenderbuffer(t.RENDERBUFFER,null),C.depthBuffer&&(K.__webglDepthRenderbuffer=t.createRenderbuffer(),je(K.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(J){n.bindTexture(t.TEXTURE_CUBE_MAP,Me.__webglTexture),we(t.TEXTURE_CUBE_MAP,A);for(let Z=0;Z<6;Z++)if(A.mipmaps.length>0)for(let j=0;j<A.mipmaps.length;j++)Be(K.__webglFramebuffer[Z][j],C,A,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j);else Be(K.__webglFramebuffer[Z],C,A,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);y(A)?M(t.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),n.unbindTexture()}else if(re){for(let Z=0,j=L.length;Z<j;Z++){const _e=L[Z],N=i.get(_e);let se=t.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(se=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(se,N.__webglTexture),we(se,_e),Be(K.__webglFramebuffer,C,_e,t.COLOR_ATTACHMENT0+Z,se,0),y(_e)&&M(se)}n.unbindTexture()}else{let Z=t.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(Z,Me.__webglTexture),we(Z,A),A.mipmaps.length>0)for(let j=0;j<A.mipmaps.length;j++)Be(K.__webglFramebuffer[j],C,A,t.COLOR_ATTACHMENT0,Z,j);else Be(K.__webglFramebuffer,C,A,t.COLOR_ATTACHMENT0,Z,0);y(A)?M(Z):A.mipmaps.length>0&&t.texParameteri(Z,t.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),n.unbindTexture()}C.depthBuffer&&Qe(C)}function G(C){const A=C.textures;for(let K=0,Me=A.length;K<Me;K++){const L=A[K];if(y(L)&&L.mipmapsAutoUpdate===!0){const J=E(C),re=i.get(L).__webglTexture;n.bindTexture(J,re),M(J),n.unbindTexture()}}}const It=[];function st(C){if(C.samples>0){if(Pe(C)===!1){const A=C.textures,K=C.width,Me=C.height;let L=t.COLOR_BUFFER_BIT;const J=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,re=i.get(C),Z=A.length>1;if(Z)for(let _e=0;_e<A.length;_e++)n.bindFramebuffer(t.FRAMEBUFFER,re.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,re.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let _e=0;_e<A.length;_e++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(L|=t.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(L|=t.STENCIL_BUFFER_BIT)),Z){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,re.__webglColorRenderbuffer[_e]);const N=i.get(A[_e]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,N,0)}t.blitFramebuffer(0,0,K,Me,0,0,K,Me,L,t.NEAREST),l===!0&&(It.length=0,It.push(t.COLOR_ATTACHMENT0+_e),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&It.push(J),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,It))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Z)for(let _e=0;_e<A.length;_e++){n.bindFramebuffer(t.FRAMEBUFFER,re.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.RENDERBUFFER,re.__webglColorRenderbuffer[_e]);const N=i.get(A[_e]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,re.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.TEXTURE_2D,N,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const A=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[A])}}}function vt(C){return Math.min(r.maxSamples,C.samples)}function Pe(C){const A=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ct(C){const A=o.render.frame;c.get(C)!==A&&(c.set(C,A),C.update())}function Oe(C,A){const K=C.colorSpace,Me=C.format,L=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||K!==hc&&K!==Or&&(pt.getTransfer(K)===wt?(Me!==$i||L!==ii)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):yt("WebGLTextures: Unsupported texture color space:",K)),A}function $e(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(u.width=C.naturalWidth||C.width,u.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(u.width=C.displayWidth,u.height=C.displayHeight):(u.width=C.width,u.height=C.height),u}this.allocateTextureUnit=ce,this.resetTextureUnits=O,this.getTextureUnits=Y,this.setTextureUnits=he,this.setTexture2D=ae,this.setTexture2DArray=pe,this.setTexture3D=ve,this.setTextureCube=xe,this.rebindTextures=gt,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=Pe,this.dispose=$}function zA(t,e){function n(i,r=Or){let s;const o=pt.getTransfer(r);if(i===ii)return t.UNSIGNED_BYTE;if(i===Zp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Qp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===hx)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===px)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===fx)return t.BYTE;if(i===dx)return t.SHORT;if(i===sl)return t.UNSIGNED_SHORT;if(i===Kp)return t.INT;if(i===Ji)return t.UNSIGNED_INT;if(i===Ni)return t.FLOAT;if(i===Un)return t.HALF_FLOAT;if(i===mx)return t.ALPHA;if(i===gx)return t.RGB;if(i===$i)return t.RGBA;if(i===ns)return t.DEPTH_COMPONENT;if(i===Vr)return t.DEPTH_STENCIL;if(i===Jp)return t.RED;if(i===jp)return t.RED_INTEGER;if(i===Ps)return t.RG;if(i===em)return t.RG_INTEGER;if(i===tm)return t.RGBA_INTEGER;if(i===Du||i===Nu||i===Uu||i===Fu)if(o===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Du)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Nu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Uu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Du)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Nu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Uu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ah||i===lh||i===uh||i===ch)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ah)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===lh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===uh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ch)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fh||i===dh||i===hh||i===ph||i===mh||i===fc||i===gh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===fh||i===dh)return o===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===hh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===ph)return s.COMPRESSED_R11_EAC;if(i===mh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===fc)return s.COMPRESSED_RG11_EAC;if(i===gh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===vh||i===_h||i===xh||i===Mh||i===yh||i===Sh||i===wh||i===Eh||i===Th||i===Ah||i===bh||i===Rh||i===Ch||i===Ph)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===vh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_h)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Mh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Eh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Th)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ah)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ch)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ph)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Lh||i===Ih||i===Dh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Lh)return o===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ih)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nh||i===Uh||i===dc||i===Fh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Nh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Uh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===dc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Io?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const kA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,BA=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class HA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Px(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new En({vertexShader:kA,fragmentShader:BA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new qe(new rs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class GA extends Ds{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,h=null,d=null,p=null,g=null;const x=typeof XRWebGLBinding<"u",v=new HA,f={},m=n.getContextAttributes();let y=null,M=null;const E=[],w=[],_=new Xe;let S=null,R=null;const T=new ni;T.viewport=new kt;const P=new ni;P.viewport=new kt;const I=[T,P],B=new JS;let D=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ae=E[W];return ae===void 0&&(ae=new bf,E[W]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(W){let ae=E[W];return ae===void 0&&(ae=new bf,E[W]=ae),ae.getGripSpace()},this.getHand=function(W){let ae=E[W];return ae===void 0&&(ae=new bf,E[W]=ae),ae.getHandSpace()};function ee(W){const ae=w.indexOf(W.inputSource);if(ae===-1)return;const pe=E[ae];pe!==void 0&&(pe.update(W.inputSource,W.frame,u||o),pe.dispatchEvent({type:W.type,data:W.inputSource}))}function V(){r.removeEventListener("select",ee),r.removeEventListener("selectstart",ee),r.removeEventListener("selectend",ee),r.removeEventListener("squeeze",ee),r.removeEventListener("squeezestart",ee),r.removeEventListener("squeezeend",ee),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",X);for(let W=0;W<E.length;W++){const ae=w[W];ae!==null&&(w[W]=null,E[W].disconnect(ae))}D=null,$=null,v.reset();for(const W in f)delete f[W];if(e.setRenderTarget(y),p=null,d=null,h=null,r=null,M=null,ce.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),R!==null){const W=R.camera;W.fov=R.fov,W.zoom=R.zoom,W.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,i.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(W){u=W},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,n)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",ee),r.addEventListener("selectstart",ee),r.addEventListener("selectend",ee),r.addEventListener("squeeze",ee),r.addEventListener("squeezestart",ee),r.addEventListener("squeezeend",ee),r.addEventListener("end",V),r.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await n.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,ve=null,xe=null;m.depth&&(xe=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,pe=m.stencil?Vr:ns,ve=m.stencil?Io:Ji);const Le={colorFormat:n.RGBA8,depthFormat:xe,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Le),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Fn(d.textureWidth,d.textureHeight,{format:$i,type:ii,depthTexture:new Uo(d.textureWidth,d.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const pe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,pe),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Fn(p.framebufferWidth,p.framebufferHeight,{format:$i,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),ce.setContext(r),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X(W){for(let ae=0;ae<W.removed.length;ae++){const pe=W.removed[ae],ve=w.indexOf(pe);ve>=0&&(w[ve]=null,E[ve].disconnect(pe))}for(let ae=0;ae<W.added.length;ae++){const pe=W.added[ae];let ve=w.indexOf(pe);if(ve===-1){for(let Le=0;Le<E.length;Le++)if(Le>=w.length){w.push(pe),ve=Le;break}else if(w[Le]===null){w[Le]=pe,ve=Le;break}if(ve===-1)break}const xe=E[ve];xe&&xe.connect(pe)}}function H(W,ae){ae===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ae.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let ae=W.near,pe=W.far;v.texture!==null&&(v.depthNear>0&&(ae=v.depthNear),v.depthFar>0&&(pe=v.depthFar)),B.near=P.near=T.near=ae,B.far=P.far=T.far=pe,(D!==B.near||$!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),D=B.near,$=B.far),B.layers.mask=W.layers.mask|6,T.layers.mask=B.layers.mask&-5,P.layers.mask=B.layers.mask&-3;const ve=W.parent,xe=B.cameras;H(B,ve);for(let Le=0;Le<xe.length;Le++)H(xe[Le],ve);B.projectionMatrix.copy(T.projectionMatrix),B.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&W.isPerspectiveCamera&&(R={camera:W,fov:W.fov,zoom:W.zoom}),O(W,B,ve)};function O(W,ae,pe){pe===null?W.matrix.copy(ae.matrixWorld):(W.matrix.copy(pe.matrixWorld),W.matrix.invert(),W.matrix.multiply(ae.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ae.projectionMatrix),W.projectionMatrixInverse.copy(ae.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Oh*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(B)},this.getCameraTexture=function(W){return f[W]};let Y=null;function he(W,ae){if(c=ae.getViewerPose(u||o),g=ae,c!==null){const pe=c.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let ve=!1;pe.length!==B.cameras.length&&(B.cameras.length=0,ve=!0);for(let fe=0;fe<pe.length;fe++){const we=pe[fe];let Ne=null;if(p!==null)Ne=p.getViewport(we);else{const Ue=h.getViewSubImage(d,we);Ne=Ue.viewport,fe===0&&(e.setRenderTargetTextures(M,Ue.colorTexture,Ue.depthStencilTexture),e.setRenderTarget(M))}let Se=I[fe];Se===void 0&&(Se=new ni,Se.layers.enable(fe),Se.viewport=new kt,I[fe]=Se),Se.matrix.fromArray(we.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(we.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),fe===0&&(B.matrix.copy(Se.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),ve===!0&&B.cameras.push(Se)}const xe=r.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();const fe=h.getDepthInformation(pe[0]);fe&&fe.isValid&&fe.texture&&v.init(fe,r.renderState)}if(xe&&xe.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let fe=0;fe<pe.length;fe++){const we=pe[fe].camera;if(we){let Ne=f[we];Ne||(Ne=new Px,f[we]=Ne);const Se=h.getCameraImage(we);Ne.sourceTexture=Se}}}}for(let pe=0;pe<E.length;pe++){const ve=w[pe],xe=E[pe];ve!==null&&xe!==void 0&&xe.update(ve,ae,u||o)}Y&&Y(W,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),g=null}const ce=new Fx;ce.setAnimationLoop(he),this.setAnimationLoop=function(W){Y=W},this.dispose=function(){}}}const VA=new At,Yx=new it;Yx.set(-1,0,0,0,1,0,0,0,1);function WA(t,e){function n(v,f){v.matrixAutoUpdate===!0&&v.updateMatrix(),f.value.copy(v.matrix)}function i(v,f){f.color.getRGB(v.fogColor.value,Lx(t)),f.isFog?(v.fogNear.value=f.near,v.fogFar.value=f.far):f.isFogExp2&&(v.fogDensity.value=f.density)}function r(v,f,m,y,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(v,f):f.isMeshLambertMaterial?(s(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(v,f),h(v,f)):f.isMeshPhongMaterial?(s(v,f),c(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(v,f),d(v,f),f.isMeshPhysicalMaterial&&p(v,f,M)):f.isMeshMatcapMaterial?(s(v,f),g(v,f)):f.isMeshDepthMaterial?s(v,f):f.isMeshDistanceMaterial?(s(v,f),x(v,f)):f.isMeshNormalMaterial?s(v,f):f.isLineBasicMaterial?(o(v,f),f.isLineDashedMaterial&&a(v,f)):f.isPointsMaterial?l(v,f,m,y):f.isSpriteMaterial?u(v,f):f.isShadowMaterial?(v.color.value.copy(f.color),v.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(v,f){v.opacity.value=f.opacity,f.color&&v.diffuse.value.copy(f.color),f.emissive&&v.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(v.map.value=f.map,n(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform)),f.bumpMap&&(v.bumpMap.value=f.bumpMap,n(f.bumpMap,v.bumpMapTransform),v.bumpScale.value=f.bumpScale,f.side===Tn&&(v.bumpScale.value*=-1)),f.normalMap&&(v.normalMap.value=f.normalMap,n(f.normalMap,v.normalMapTransform),v.normalScale.value.copy(f.normalScale),f.side===Tn&&v.normalScale.value.negate()),f.displacementMap&&(v.displacementMap.value=f.displacementMap,n(f.displacementMap,v.displacementMapTransform),v.displacementScale.value=f.displacementScale,v.displacementBias.value=f.displacementBias),f.emissiveMap&&(v.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,v.emissiveMapTransform)),f.specularMap&&(v.specularMap.value=f.specularMap,n(f.specularMap,v.specularMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest);const m=e.get(f),y=m.envMap,M=m.envMapRotation;y&&(v.envMap.value=y,v.envMapRotation.value.setFromMatrix4(VA.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Yx),v.reflectivity.value=f.reflectivity,v.ior.value=f.ior,v.refractionRatio.value=f.refractionRatio),f.lightMap&&(v.lightMap.value=f.lightMap,v.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,v.lightMapTransform)),f.aoMap&&(v.aoMap.value=f.aoMap,v.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,v.aoMapTransform))}function o(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,f.map&&(v.map.value=f.map,n(f.map,v.mapTransform))}function a(v,f){v.dashSize.value=f.dashSize,v.totalSize.value=f.dashSize+f.gapSize,v.scale.value=f.scale}function l(v,f,m,y){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.size.value=f.size*m,v.scale.value=y*.5,f.map&&(v.map.value=f.map,n(f.map,v.uvTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function u(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.rotation.value=f.rotation,f.map&&(v.map.value=f.map,n(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function c(v,f){v.specular.value.copy(f.specular),v.shininess.value=Math.max(f.shininess,1e-4)}function h(v,f){f.gradientMap&&(v.gradientMap.value=f.gradientMap)}function d(v,f){v.metalness.value=f.metalness,f.metalnessMap&&(v.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,v.metalnessMapTransform)),v.roughness.value=f.roughness,f.roughnessMap&&(v.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,v.roughnessMapTransform)),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)}function p(v,f,m){v.ior.value=f.ior,f.diffuseRoughness>0&&(v.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),f.sheen>0&&(v.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),v.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(v.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,v.sheenColorMapTransform)),f.sheenRoughnessMap&&(v.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,v.sheenRoughnessMapTransform))),f.clearcoat>0&&(v.clearcoat.value=f.clearcoat,v.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(v.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,v.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(v.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Tn&&v.clearcoatNormalScale.value.negate())),f.dispersion>0&&(v.dispersion.value=f.dispersion),f.retroreflectivity>0&&(v.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(v.iridescence.value=f.iridescence,v.iridescenceIOR.value=f.iridescenceIOR,v.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(v.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,v.iridescenceMapTransform)),f.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),f.transmission>0&&(v.transmission.value=f.transmission,v.transmissionSamplerMap.value=m.texture,v.transmissionSamplerSize.value.set(m.width,m.height),f.transmissionMap&&(v.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,v.transmissionMapTransform)),v.thickness.value=f.thickness,f.thicknessMap&&(v.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=f.attenuationDistance,v.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(v.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(v.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=f.specularIntensity,v.specularColor.value.copy(f.specularColor),f.specularColorMap&&(v.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,v.specularColorMapTransform)),f.specularIntensityMap&&(v.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,f){f.matcap&&(v.matcap.value=f.matcap)}function x(v,f){const m=e.get(f).light;v.referencePosition.value.setFromMatrixPosition(m.matrixWorld),v.nearDistance.value=m.shadow.camera.near,v.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function XA(t,e,n,i){let r={},s={};function o(m,y){const M=y.program;i.uniformBlockBinding(m,M,r[m.id])}function a(m,y){let M=r[m.id];M===void 0&&(g(m),M=l(m),r[m.id]=M,m.addEventListener("dispose",v));const E=y.program;i.updateUBOMapping(m,E);const w=e.render.frame;s[m.id]!==w&&(u(m),s[m.id]=w)}function l(m){const y=t.createBuffer(),M=m.__size,E=m.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,M,E),t.bindBuffer(t.UNIFORM_BUFFER,null),y}function u(m){const y=r[m.id],M=m.uniforms,E=m.__cache;t.bindBuffer(t.UNIFORM_BUFFER,y);for(let w=0,_=M.length;w<_;w++){const S=M[w];if(Array.isArray(S))for(let R=0,T=S.length;R<T;R++)c(S[R],w,R,E);else c(S,w,0,E)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function c(m,y,M,E){if(d(m,y,M,E)===!0){const w=m.__offset,_=m.value;if(Array.isArray(_)){let S=0;for(let R=0;R<_.length;R++){const T=_[R],P=x(T,!0);h(T,m.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,m.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,w,m.__data)}}function h(m,y,M){typeof m=="number"||typeof m=="boolean"?y[M]=m:m.isMatrix3?(y[M]=m.elements[0],y[M+1]=m.elements[1],y[M+2]=m.elements[2],y[M+3]=0,y[M+4]=m.elements[3],y[M+5]=m.elements[4],y[M+6]=m.elements[5],y[M+7]=0,y[M+8]=m.elements[6],y[M+9]=m.elements[7],y[M+10]=m.elements[8],y[M+11]=0):ArrayBuffer.isView(m)?y.set(m.subarray(0,y.length-M),M):m.toArray(y,M)}function d(m,y,M,E){const w=m.value,_=y+"_"+M;if(Array.isArray(w)){E[_]===void 0&&(E[_]=[]);const S=E[_];let R=!1;for(let T=0;T<w.length;T++)p(w[T],S,T)===!0&&(R=!0);return R}return p(w,E,_)}function p(m,y,M){if(y[M]===void 0)return typeof m=="number"||typeof m=="boolean"?y[M]=m:ArrayBuffer.isView(m)?y[M]=m.slice():y[M]=m.clone(),!0;{const E=y[M];if(typeof m=="number"||typeof m=="boolean"){if(E!==m)return y[M]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(E.equals(m)===!1)return E.copy(m),!0}}return!1}function g(m){const y=m.uniforms;let M=0;const E=16;for(let _=0,S=y.length;_<S;_++){const R=Array.isArray(y[_])?y[_]:[y[_]];for(let T=0,P=R.length;T<P;T++){const I=R[T],B=Array.isArray(I.value)?I.value:[I.value],D=Array.isArray(y[_])||Array.isArray(I.value);let $=M;for(let V=0,X=B.length;V<X;V++){const H=B[V],O=x(H,D),Y=M%E,he=Y%O.boundary,ce=Y+he;M+=he,ce!==0&&E-ce<O.storage&&(M+=E-ce),V===0&&($=M),M+=O.storage}const ee=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new ee((M-$)/Float32Array.BYTES_PER_ELEMENT),I.__offset=$}}const w=M%E;return w>0&&(M+=E-w),m.__size=M,m.__cache={},this}function x(m,y){const M={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(M.boundary=4,M.storage=4):m.isVector2?(M.boundary=8,M.storage=8):m.isVector3||m.isColor?(M.boundary=16,M.storage=12):m.isVector4?(M.boundary=16,M.storage=16):m.isMatrix3?(M.boundary=16,M.storage=48):m.isMatrix4?(M.boundary=16,M.storage=64):m.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(M.boundary=16,M.storage=m.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",m),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function v(m){const y=m.target;y.removeEventListener("dispose",v),t.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function f(){for(const m in r)t.deleteBuffer(r[m]);r={},s={}}return{bind:o,update:a,dispose:f}}const YA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Vi=null;function qA(){return Vi===null&&(Vi=new bx(YA,16,16,Ps,Un),Vi.name="DFG_LUT",Vi.minFilter=Yn,Vi.magFilter=Yn,Vi.wrapS=cr,Vi.wrapT=cr,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}class $A{constructor(e={}){const{canvas:n=dS(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=ii}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const x=p,v=new Set([tm,em,jp]),f=new Set([ii,Ji,sl,Io,Zp,Qp]),m=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let E=null,w=null;const _=[],S=[];let R=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let P=!1,I=null,B=null,D=null,$=null;this._outputColorSpace=Wt;let ee=0,V=0,X=null,H=-1,O=null;const Y=new kt,he=new kt;let ce=null;const W=new ze(0);let ae=0,pe=n.width,ve=n.height,xe=1,Le=null,We=null;const fe=new kt(0,0,pe,ve),we=new kt(0,0,pe,ve);let Ne=!1;const Se=new al,Ue=new om;let Ie=!1,me=!1;const Be=new At,je=new k,Ke=new kt,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gt=!1;function Et(){return X===null?xe:1}let G=i;function It(b,z){return n.getContext(b,z)}let st,vt,Pe,ct,Oe,$e,C,A,K,Me,L,J,re,Z,j,_e,N,se,oe,Ee,Te,F,Q;try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Gp}`),n.addEventListener("webglcontextlost",ye,!1),n.addEventListener("webglcontextrestored",ke,!1),n.addEventListener("webglcontextcreationerror",Ae,!1),G===null){const z="webgl2";if(G=It(z,b),G===null)throw It(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ge()}catch(b){throw n.removeEventListener("webglcontextlost",ye,!1),n.removeEventListener("webglcontextrestored",ke,!1),n.removeEventListener("webglcontextcreationerror",Ae,!1),yt("WebGLRenderer: "+b.message),b}function ge(){st=new QT(G),st.init(),Te=new zA(G,st),vt=new BT(G,st,e,Te),Pe=new FA(G,st),vt.reversedDepthBuffer&&d&&Pe.buffers.depth.setReversed(!0),B=G.createFramebuffer(),D=G.createFramebuffer(),$=G.createFramebuffer(),ct=new e2(G),Oe=new SA,$e=new OA(G,st,Pe,Oe,vt,Te,ct),C=new ZT(T),A=new nw(G),F=new zT(G,A),K=new JT(G,A,ct,F),Me=new n2(G,K,A,F,ct),se=new t2(G,vt,$e),j=new HT(Oe),L=new yA(T,C,st,vt,F,j),J=new WA(T,Oe),re=new EA,Z=new PA(st),N=new OT(T,C,Pe,Me,g,l),_e=new UA(T,Me,vt),Q=new XA(G,ct,vt,Pe),oe=new kT(G,st,ct),Ee=new jT(G,st,ct),ct.programs=L.programs,T.capabilities=vt,T.extensions=st,T.properties=Oe,T.renderLists=re,T.shadowMap=_e,T.state=Pe,T.info=ct}x!==ii&&(R=new r2(x,n.width,n.height,a,r,s));const q=new GA(T,G);this.xr=q,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const b=st.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=st.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(b){b!==void 0&&(xe=b,this.setSize(pe,ve,!1))},this.getSize=function(b){return b.set(pe,ve)},this.setSize=function(b,z,le=!0){if(q.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=b,ve=z,n.width=Math.floor(b*xe),n.height=Math.floor(z*xe),le===!0&&(n.style.width=b+"px",n.style.height=z+"px"),R!==null&&R.setSize(n.width,n.height),this.setViewport(0,0,b,z)},this.getDrawingBufferSize=function(b){return b.set(pe*xe,ve*xe).floor()},this.setDrawingBufferSize=function(b,z,le){pe=b,ve=z,xe=le,n.width=Math.floor(b*le),n.height=Math.floor(z*le),this.setViewport(0,0,b,z)},this.setEffects=function(b){if(x===ii){yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let z=0;z<b.length;z++)if(b[z].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Y)},this.getViewport=function(b){return b.copy(fe)},this.setViewport=function(b,z,le,te){b.isVector4?fe.set(b.x,b.y,b.z,b.w):fe.set(b,z,le,te),Pe.viewport(Y.copy(fe).multiplyScalar(Et()).round())},this.getScissor=function(b){return b.copy(we)},this.setScissor=function(b,z,le,te){b.isVector4?we.set(b.x,b.y,b.z,b.w):we.set(b,z,le,te),Pe.scissor(he.copy(we).multiplyScalar(Et()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(b){Pe.setScissorTest(Ne=b)},this.setOpaqueSort=function(b){Le=b},this.setTransparentSort=function(b){We=b},this.getClearColor=function(b){return b.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(b=!0,z=!0,le=!0){let te=0;if(b){let ne=!1;if(X!==null){const U=X.texture.format;ne=v.has(U)}if(ne){const U=X.texture.type,ie=f.has(U),ue=N.getClearColor(),de=N.getClearAlpha(),be=ue.r,He=ue.g,Ye=ue.b;ie?(m[0]=be,m[1]=He,m[2]=Ye,m[3]=de,G.clearBufferuiv(G.COLOR,0,m)):(y[0]=be,y[1]=He,y[2]=Ye,y[3]=de,G.clearBufferiv(G.COLOR,0,y))}else te|=G.COLOR_BUFFER_BIT}z&&(te|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(te|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&G.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),I=b},this.dispose=function(){n.removeEventListener("webglcontextlost",ye,!1),n.removeEventListener("webglcontextrestored",ke,!1),n.removeEventListener("webglcontextcreationerror",Ae,!1),N.dispose(),re.dispose(),Z.dispose(),$e.dispose(),Oe.dispose(),C.dispose(),Me.dispose(),K.dispose(),F.dispose(),Q.dispose(),L.dispose(),q.dispose(),q.removeEventListener("sessionstart",wi),q.removeEventListener("sessionend",fi),Gt.stop()};function ye(b){b.preventDefault(),O0("WebGLRenderer: Context Lost."),P=!0}function ke(){O0("WebGLRenderer: Context Restored."),P=!1;const b=ct.autoReset,z=_e.enabled,le=_e.autoUpdate,te=_e.needsUpdate,ne=_e.type;ge(),ct.autoReset=b,_e.enabled=z,_e.autoUpdate=le,_e.needsUpdate=te,_e.type=ne}function Ae(b){yt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function at(b){const z=b.target;z.removeEventListener("dispose",at),bt(z)}function bt(b){Rt(b),Oe.remove(b)}function Rt(b){const z=Oe.get(b).programs;z!==void 0&&(z.forEach(function(le){L.releaseProgram(le)}),b.isShaderMaterial&&L.releaseShaderCache(b))}this.renderBufferDirect=function(b,z,le,te,ne,U){z===null&&(z=Qe);const ie=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,ue=Hc(b,z,le,te,ne);Pe.setMaterial(te,ie);let de=le.index,be=1;if(te.wireframe===!0){if(de=K.getWireframeAttribute(le),de===void 0)return;be=2}const He=le.drawRange,Ye=le.attributes.position;let Ce=He.start*be,Je=(He.start+He.count)*be;U!==null&&(Ce=Math.max(Ce,U.start*be),Je=Math.min(Je,(U.start+U.count)*be)),de!==null?(Ce=Math.max(Ce,0),Je=Math.min(Je,de.count)):Ye!=null&&(Ce=Math.max(Ce,0),Je=Math.min(Je,Ye.count));const Ze=Je-Ce;if(Ze<0||Ze===1/0)return;F.setup(ne,te,ue,le,de);let ot,ft=oe;if(de!==null&&(ot=A.get(de),ft=Ee,ft.setIndex(ot)),ne.isMesh)te.wireframe===!0?(Pe.setLineWidth(te.wireframeLinewidth*Et()),ft.setMode(G.LINES)):ft.setMode(G.TRIANGLES);else if(ne.isLine){let Ft=te.linewidth;Ft===void 0&&(Ft=1),Pe.setLineWidth(Ft*Et()),ne.isLineSegments?ft.setMode(G.LINES):ne.isLineLoop?ft.setMode(G.LINE_LOOP):ft.setMode(G.LINE_STRIP)}else ne.isPoints?ft.setMode(G.POINTS):ne.isSprite&&ft.setMode(G.TRIANGLES);if(ne.isBatchedMesh)if(st.get("WEBGL_multi_draw"))ft.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{const Ft=ne._multiDrawStarts,Ge=ne._multiDrawCounts,Yt=ne._multiDrawCount,ht=de?A.get(de).bytesPerElement:1,Ei=Oe.get(te).currentProgram.getUniforms();for(let mn=0;mn<Yt;mn++)Ei.setValue(G,"_gl_DrawID",mn),ft.render(Ft[mn]/ht,Ge[mn])}else if(ne.isInstancedMesh)ft.renderInstances(Ce,Ze,ne.count);else if(le.isInstancedBufferGeometry){const Ft=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Ge=Math.min(le.instanceCount,Ft);ft.renderInstances(Ce,Ze,Ge)}else ft.render(Ce,Ze)};function Ut(b,z,le,te){I!==null&&b.isNodeMaterial&&I.setObject(te,b),Ie===!0&&j.setState(b,le,!1),b.transparent===!0&&b.side===Vn&&b.forceSinglePass===!1?(b.side=Tn,b.needsUpdate=!0,wr(b,z,te),b.side=Cs,b.needsUpdate=!0,wr(b,z,te),b.side=Vn):wr(b,z,te)}this.compile=function(b,z,le=null){le===null&&(le=b),I!==null&&I.renderStart(b,z,le),w=Z.get(le),w.init(z),S.push(w),le.traverseVisible(function(ne){ne.isLight&&ne.layers.test(z.layers)&&(w.pushLight(ne),ne.castShadow&&w.pushShadow(ne))}),b!==le&&b.traverseVisible(function(ne){ne.isLight&&ne.layers.test(z.layers)&&(w.pushLight(ne),ne.castShadow&&w.pushShadow(ne))}),w.setupLights(),I!==null&&I.updateLights(w.state.lightsArray),me=this.localClippingEnabled,Ie=j.init(this.clippingPlanes,me),Ie===!0&&j.setGlobalState(this.clippingPlanes,z),I!==null&&_e.render(w.state.shadowsArray,le,z);const te=new Set;return b.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;const U=ne.material;if(U)if(Array.isArray(U))for(let ie=0;ie<U.length;ie++){const ue=U[ie];Ut(ue,le,z,ne),te.add(ue)}else Ut(U,le,z,ne),te.add(U)}),w=S.pop(),I!==null&&I.renderEnd(),te},this.compileAsync=function(b,z,le=null){const te=this.compile(b,z,le);return new Promise(ne=>{function U(){if(te.forEach(function(ie){const de=Oe.get(ie).currentProgram;(de===void 0||de.isReady())&&te.delete(ie)}),te.size===0){ne(b);return}setTimeout(U,10)}st.get("KHR_parallel_shader_compile")!==null?U():setTimeout(U,10)})};let ln=null;function Rn(b){ln&&ln(b)}function wi(){Gt.stop()}function fi(){Gt.start()}const Gt=new Fx;Gt.setAnimationLoop(Rn),typeof self<"u"&&Gt.setContext(self),this.setAnimationLoop=function(b){ln=b,q.setAnimationLoop(b),b===null?Gt.stop():Gt.start()},q.addEventListener("sessionstart",wi),q.addEventListener("sessionend",fi),this.render=function(b,z){if(z!==void 0&&z.isCamera!==!0){yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;I!==null&&I.renderStart(b,z);const le=q.enabled===!0&&q.isPresenting===!0,te=R!==null&&(X===null||le)&&R.begin(T,X);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(q.cameraAutoUpdate===!0&&q.updateCamera(z),z=q.getCamera()),b.isScene===!0&&b.onBeforeRender(T,b,z,X),w=Z.get(b,S.length),w.init(z),w.state.textureUnits=$e.getTextureUnits(),S.push(w),Be.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Ue.setFromArrayCamera(z):Se.setFromProjectionMatrix(Be,Ui,z.reversedDepth),me=this.localClippingEnabled,Ie=j.init(this.clippingPlanes,me),E=re.get(b,_.length),E.init(),_.push(E),this.info.render.frame++,q.enabled===!0&&q.isPresenting===!0){const ie=T.xr.getDepthSensingMesh();ie!==null&&Cn(ie,z,-1/0,T.sortObjects)}Cn(b,z,0,T.sortObjects),E.finish(),I!==null&&I.updateLights(w.state.lightsArray),T.sortObjects===!0&&E.sort(Le,We),gt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,gt&&N.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),Ie===!0&&j.beginShadows();const ne=w.state.shadowsArray;if(_e.render(ne,b,z),Ie===!0&&j.endShadows(),(te&&R.hasRenderPass())===!1){const ie=E.opaque,ue=E.transmissive;if(w.setupLights(),z.isArrayCamera){const de=z.cameras;if(ue.length>0)for(let be=0,He=de.length;be<He;be++){const Ye=de[be];Hn(ie,ue,b,Ye)}gt&&N.render(b);for(let be=0,He=de.length;be<He;be++){const Ye=de[be];Qn(E,b,Ye,Ye.viewport)}}else ue.length>0&&Hn(ie,ue,b,z),gt&&N.render(b),Qn(E,b,z)}X!==null&&V===0&&($e.updateMultisampleRenderTarget(X),$e.updateRenderTargetMipmap(X)),te&&R.end(T),b.isScene===!0&&b.onAfterRender(T,b,z),F.resetDefaultState(),H=-1,O=null,S.pop(),S.length>0?(w=S[S.length-1],$e.setTextureUnits(w.state.textureUnits),Ie===!0&&j.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,I!==null&&I.renderEnd()};function Cn(b,z,le,te){if(b.visible===!1)return;if(b.layers.test(z.layers)){if(b.isGroup)le=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(z);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){const ie=z.isArrayCamera?Ue:Se;if(!b.frustumCulled||b.intersectsFrustum(ie)){te&&Ke.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Be);const ue=Me.update(b),de=b.material;de.visible&&E.push(b,ue,de,le,Ke.z,null,z)}}else if(b.isMesh||b.isLine||b.isPoints){const ie=z.isArrayCamera?Ue:Se;if(!b.frustumCulled||b.intersectsFrustum(ie)){const ue=Me.update(b),de=b.material;if(te&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ke.copy(b.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Ke.copy(ue.boundingSphere.center)),Ke.applyMatrix4(b.matrixWorld).applyMatrix4(Be)),Array.isArray(de)){const be=ue.groups;for(let He=0,Ye=be.length;He<Ye;He++){const Ce=be[He],Je=de[Ce.materialIndex];Je&&Je.visible&&E.push(b,ue,Je,le,Ke.z,Ce,z)}}else de.visible&&E.push(b,ue,de,le,Ke.z,null,z)}}}const U=b.children;for(let ie=0,ue=U.length;ie<ue;ie++)Cn(U[ie],z,le,te)}function Qn(b,z,le,te){const{opaque:ne,transmissive:U,transparent:ie}=b;w.setupLightsView(le),Ie===!0&&j.setGlobalState(T.clippingPlanes,le),te&&Pe.viewport(Y.copy(te)),ne.length>0&&Jn(ne,z,le),U.length>0&&Jn(U,z,le),ie.length>0&&Jn(ie,z,le),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function Hn(b,z,le,te){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[te.id]===void 0){const Ce=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[te.id]=new Fn(1,1,{generateMipmaps:!0,type:Ce?Un:ii,minFilter:Gr,samples:Math.max(4,vt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}const U=w.state.transmissionRenderTarget[te.id],ie=te.viewport||Y;U.setSize(ie.z*T.transmissionResolutionScale,ie.w*T.transmissionResolutionScale);const ue=T.getRenderTarget(),de=T.getActiveCubeFace(),be=T.getActiveMipmapLevel();T.setRenderTarget(U),T.getClearColor(W),ae=T.getClearAlpha(),ae<1&&T.setClearColor(16777215,.5),T.clear(),gt&&N.render(le);const He=T.toneMapping;T.toneMapping=hr;const Ye=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),w.setupLightsView(te),Ie===!0&&j.setGlobalState(T.clippingPlanes,te),Jn(b,le,te),$e.updateMultisampleRenderTarget(U),$e.updateRenderTargetMipmap(U),st.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let Je=0,Ze=z.length;Je<Ze;Je++){const ot=z[Je],{object:ft,geometry:Ft,material:Ge,group:Yt}=ot;if(Ge.side===Vn&&ft.layers.test(te.layers)){const ht=Ge.side;Ge.side=Tn,Ge.needsUpdate=!0,_l(ft,le,te,Ft,Ge,Yt),Ge.side=ht,Ge.needsUpdate=!0,Ce=!0}}Ce===!0&&($e.updateMultisampleRenderTarget(U),$e.updateRenderTargetMipmap(U))}T.setRenderTarget(ue,de,be),T.setClearColor(W,ae),Ye!==void 0&&(te.viewport=Ye),T.toneMapping=He}function Jn(b,z,le){const te=z.isScene===!0?z.overrideMaterial:null;for(let ne=0,U=b.length;ne<U;ne++){const ie=b[ne],{object:ue,geometry:de,group:be}=ie;let He=ie.material;He.allowOverride===!0&&te!==null&&(He=te),ue.layers.test(le.layers)&&_l(ue,z,le,de,He,be)}}function _l(b,z,le,te,ne,U){I!==null&&ne.isNodeMaterial&&I.setObject(b,ne),b.onBeforeRender(T,z,le,te,ne,U),b.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),ne.onBeforeRender(T,z,le,te,b,U),ne.transparent===!0&&ne.side===Vn&&ne.forceSinglePass===!1?(ne.side=Tn,ne.needsUpdate=!0,T.renderBufferDirect(le,z,te,ne,b,U),ne.side=Cs,ne.needsUpdate=!0,T.renderBufferDirect(le,z,te,ne,b,U),ne.side=Vn):T.renderBufferDirect(le,z,te,ne,b,U),b.onAfterRender(T,z,le,te,ne,U)}function xl(b){let z=0;for(const le of b)le.texture!==null&&z++;return z}function wr(b,z,le){z.isScene!==!0&&(z=Qe);const te=Oe.get(b),ne=w.state.lights,U=w.state.shadowsArray,ie=ne.state.version,ue=L.getParameters(b,ne.state,U,z,le,w.state.lightProbeGridArray),de=L.getProgramCacheKey(ue);let be=te.programs;te.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?z.environment:null,te.fog=z.fog;const He=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;te.envMap=C.get(b.envMap||te.environment,He),te.envMapRotation=te.environment!==null&&b.envMap===null?z.environmentRotation:b.envMapRotation,be===void 0&&(b.addEventListener("dispose",at),be=new Map,te.programs=be,te.programVariants=new Map);let Ye=be.get(de);if(Ye!==void 0){if(te.currentProgram===Ye&&te.lightsStateVersion===ie)return Qo(b,ue),Ye}else ue.uniforms=L.getUniforms(b),I!==null&&b.isNodeMaterial&&I.build(b,le,ue),b.onBeforeCompile(ue,T),Ye=L.acquireProgram(ue,de),be.set(de,Ye),te.uniforms=ue.uniforms;const Ce=te.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ce.clippingPlanes=j.uniform),Qo(b,ue),te.needsLights=Gc(b),te.lightsStateVersion=ie,te.needsLights&&(Ce.ambientLightColor.value=ne.state.ambient,Ce.lightProbe.value=ne.state.probe,Ce.sunLights.value=ne.state.sun,Ce.sunLightShadows.value=ne.state.sunShadow,Ce.directionalLights.value=ne.state.directional,Ce.directionalLightShadows.value=ne.state.directionalShadow,Ce.spotLights.value=ne.state.spot,Ce.spotLightShadows.value=ne.state.spotShadow,Ce.rectAreaLights.value=ne.state.rectArea,Ce.ltc_1.value=ne.state.rectAreaLTC1,Ce.ltc_2.value=ne.state.rectAreaLTC2,Ce.pointLights.value=ne.state.point,Ce.pointLightShadows.value=ne.state.pointShadow,Ce.hemisphereLights.value=ne.state.hemi,Ce.sunShadowMatrix.value=ne.state.sunShadowMatrix,Ce.sunShadowCascade.value=ne.state.sunShadowCascade,Ce.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Ce.spotLightMatrix.value=ne.state.spotLightMatrix,Ce.spotLightMap.value=ne.state.spotLightMap,Ce.pointShadowMatrix.value=ne.state.pointShadowMatrix),te.numLightProbeGrids=xl(w.state.lightProbeGridArray),te.currentProgram=Ye,te.uniformsList=null,Ye}function Bc(b,z,le,te,ne){const U=Oe.get(b),ie=U.currentProgram.id+","+te+","+ne;let ue=U.programVariants.get(ie);return ue===void 0?(ue=wr(b,z,le),U.programVariants.set(ie,ue)):(U.currentProgram=ue,U.uniformsList=null,U.outputColorSpace=te,U.toneMapping=ne),ue}function Zo(b){if(b.uniformsList===null){const z=b.currentProgram.getUniforms();b.uniformsList=zu.seqWithValue(z.seq,b.uniforms)}return b.uniformsList}function Qo(b,z){const le=Oe.get(b);le.outputColorSpace=z.outputColorSpace,le.batching=z.batching,le.batchingColor=z.batchingColor,le.instancing=z.instancing,le.instancingColor=z.instancingColor,le.instancingMorph=z.instancingMorph,le.skinning=z.skinning,le.morphTargets=z.morphTargets,le.morphNormals=z.morphNormals,le.morphColors=z.morphColors,le.morphTargetsCount=z.morphTargetsCount,le.numClippingPlanes=z.numClippingPlanes,le.numIntersection=z.numClipIntersection,le.vertexAlphas=z.vertexAlphas,le.vertexTangents=z.vertexTangents,le.toneMapping=z.toneMapping}function Hc(b,z,le,te,ne){z.isScene!==!0&&(z=Qe),$e.resetTextureUnits();const U=z.fog,ie=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?z.environment:null,ue=X===null?T.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:pt.workingColorSpace,de=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,be=C.get(te.envMap||ie,de),He=te.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,Ye=!!le.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Ce=!!le.morphAttributes.position,Je=!!le.morphAttributes.normal,Ze=!!le.morphAttributes.color;let ot=hr;te.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(ot=T.toneMapping);const ft=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Ft=ft!==void 0?ft.length:0,Ge=Oe.get(te),Yt=w.state.lights;if(Ie===!0&&(me===!0||b!==O)){const Ot=b===O&&te.id===H;j.setState(te,b,Ot)}let ht=!1,Ei=!1;te.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==Yt.state.version||ne.isBatchedMesh&&Ge.batching===!1||!ne.isBatchedMesh&&Ge.batching===!0||ne.isBatchedMesh&&Ge.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&Ge.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&Ge.instancing===!1||!ne.isInstancedMesh&&Ge.instancing===!0||ne.isSkinnedMesh&&Ge.skinning===!1||!ne.isSkinnedMesh&&Ge.skinning===!0||ne.isInstancedMesh&&Ge.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Ge.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Ge.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Ge.instancingMorph===!1&&ne.morphTexture!==null||Ge.envMap!==be||te.fog===!0&&Ge.fog!==U||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==j.numPlanes||Ge.numIntersection!==j.numIntersection)||Ge.vertexAlphas!==He||Ge.vertexTangents!==Ye||Ge.morphTargets!==Ce||Ge.morphNormals!==Je||Ge.morphColors!==Ze||Ge.morphTargetsCount!==Ft||Ge.numLightProbeGrids!==xl(w.state.lightProbeGridArray)?ht=!0:(Ge.outputColorSpace!==ue||Ge.toneMapping!==ot)&&(Ei=!0):(ht=!0,Ge.__version=te.version);let mn=Ge.currentProgram;(ht===!0||Ei===!0)&&(mn=Ei===!0?Bc(te,z,ne,ue,ot):wr(te,z,ne),I&&te.isNodeMaterial&&I.onUpdateProgram(te,mn,Ge));let yl=!1,Er=!1,us=!1;const _t=mn.getUniforms(),un=Ge.uniforms;if(Pe.useProgram(mn.program)&&(yl=!0,Er=!0,us=!0),te.id!==H&&(H=te.id,Er=!0),yl||O!==b){Pe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),_t.setValue(G,"projectionMatrix",b.projectionMatrix),_t.setValue(G,"viewMatrix",b.matrixWorldInverse);const tn=_t.map.cameraPosition;tn!==void 0&&tn.setValue(G,je.setFromMatrixPosition(b.matrixWorld)),vt.logarithmicDepthBuffer&&_t.setValue(G,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&_t.setValue(G,"isOrthographic",b.isOrthographicCamera===!0),O!==b&&(O=b,Er=!0,us=!0)}if(Ge.needsLights&&(Yt.state.sunShadowMap.length>0&&_t.setValue(G,"sunShadowMap",Yt.state.sunShadowMap,$e),Yt.state.directionalShadowMap.length>0&&_t.setValue(G,"directionalShadowMap",Yt.state.directionalShadowMap,$e),Yt.state.spotShadowMap.length>0&&_t.setValue(G,"spotShadowMap",Yt.state.spotShadowMap,$e),Yt.state.pointShadowMap.length>0&&_t.setValue(G,"pointShadowMap",Yt.state.pointShadowMap,$e)),ne.isSkinnedMesh){_t.setOptional(G,ne,"bindMatrix"),_t.setOptional(G,ne,"bindMatrixInverse");const Ot=ne.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),_t.setValue(G,"boneTexture",Ot.boneTexture,$e))}ne.isBatchedMesh&&(_t.setOptional(G,ne,"batchingTexture"),_t.setValue(G,"batchingTexture",ne._matricesTexture,$e),_t.setOptional(G,ne,"batchingIdTexture"),_t.setValue(G,"batchingIdTexture",ne._indirectTexture,$e),_t.setOptional(G,ne,"batchingColorTexture"),ne._colorsTexture!==null&&_t.setValue(G,"batchingColorTexture",ne._colorsTexture,$e));const Ti=le.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&se.update(ne,le,mn),(Er||Ge.receiveShadow!==ne.receiveShadow)&&(Ge.receiveShadow=ne.receiveShadow,_t.setValue(G,"receiveShadow",ne.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&z.environment!==null&&(un.envMapIntensity.value=z.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=qA()),Er){if(_t.setValue(G,"toneMappingExposure",T.toneMappingExposure),Ge.needsLights&&Ml(un,us),U&&te.fog===!0&&J.refreshFogUniforms(un,U),J.refreshMaterialUniforms(un,te,xe,ve,w.state.transmissionRenderTarget[b.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){const Ot=M;let tn=0;for(const ji of w.state.lightProbeGridArray)ji.texture!==null&&(Ot.textures[tn]=ji.texture,Ot.min[tn]=ji.boundingBox.min,Ot.max[tn]=ji.boundingBox.max,Ot.resolution[tn]=ji.resolution,tn++);for(const ji in Ot)Ot[ji].length=tn;un.probesSH.value=Ot.textures,un.probesMin.value=Ot.min,un.probesMax.value=Ot.max,un.probesResolution.value=Ot.resolution}zu.upload(G,Zo(Ge),un,$e)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(zu.upload(G,Zo(Ge),un,$e),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&_t.setValue(G,"center",ne.center),_t.setValue(G,"modelViewMatrix",ne.modelViewMatrix),_t.setValue(G,"normalMatrix",ne.normalMatrix),_t.setValue(G,"modelMatrix",ne.matrixWorld),te.uniformsGroups!==void 0){const Ot=te.uniformsGroups;for(let tn=0,ji=Ot.length;tn<ji;tn++){const ym=Ot[tn];Q.update(ym,mn),Q.bind(ym,mn)}}return mn}function Ml(b,z){b.ambientLightColor.needsUpdate=z,b.lightProbe.needsUpdate=z,b.sunLights.needsUpdate=z,b.sunLightShadows.needsUpdate=z,b.directionalLights.needsUpdate=z,b.directionalLightShadows.needsUpdate=z,b.pointLights.needsUpdate=z,b.pointLightShadows.needsUpdate=z,b.spotLights.needsUpdate=z,b.spotLightShadows.needsUpdate=z,b.rectAreaLights.needsUpdate=z,b.hemisphereLights.needsUpdate=z}function Gc(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(b,z,le){const te=Oe.get(b);te.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),Oe.get(b.texture).__webglTexture=z,Oe.get(b.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:le,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,z){const le=Oe.get(b);le.__webglFramebuffer=z,le.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(b,z=0,le=0){X=b,ee=z,V=le;let te=null,ne=!1,U=!1;if(b){const ue=Oe.get(b);if(ue.__useDefaultFramebuffer!==void 0){Pe.bindFramebuffer(G.FRAMEBUFFER,ue.__webglFramebuffer),Y.copy(b.viewport),he.copy(b.scissor),ce=b.scissorTest,Pe.viewport(Y),Pe.scissor(he),Pe.setScissorTest(ce),H=-1;return}else if(ue.__webglFramebuffer===void 0)$e.setupRenderTarget(b);else if(ue.__hasExternalTextures)$e.rebindTextures(b,Oe.get(b.texture).__webglTexture,Oe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const He=b.depthTexture;if(ue.__boundDepthTexture!==He){if(He!==null&&Oe.has(He)&&(b.width!==He.image.width||b.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(b)}}const de=b.texture;(de.isData3DTexture||de.isDataArrayTexture||de.isCompressedArrayTexture)&&(U=!0);const be=Oe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(be[z])?te=be[z][le]:te=be[z],ne=!0):b.samples>0&&$e.useMultisampledRTT(b)===!1?te=Oe.get(b).__webglMultisampledFramebuffer:Array.isArray(be)?te=be[le]:te=be,Y.copy(b.viewport),he.copy(b.scissor),ce=b.scissorTest}else Y.copy(fe).multiplyScalar(xe).floor(),he.copy(we).multiplyScalar(xe).floor(),ce=Ne;if(le!==0&&(te=B),Pe.bindFramebuffer(G.FRAMEBUFFER,te)&&Pe.drawBuffers(b,te),Pe.viewport(Y),Pe.scissor(he),Pe.setScissorTest(ce),ne){const ue=Oe.get(b.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+z,ue.__webglTexture,le)}else if(U){const ue=z;for(let de=0;de<b.textures.length;de++){const be=Oe.get(b.textures[de]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+de,be.__webglTexture,le,ue)}}else if(b!==null&&le!==0){const ue=Oe.get(b.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ue.__webglTexture,le)}H=-1};function Jo(b){const z=Oe.get(b);return(z.__readFormat!==b.format||z.__readType!==b.type)&&(z.__readFormat=b.format,z.__readType=b.type,z.__formatReadable=vt.textureFormatReadable(b.format),z.__typeReadable=vt.textureTypeReadable(b.type)),z}this.readRenderTargetPixels=function(b,z,le,te,ne,U,ie,ue=0){if(!(b&&b.isWebGLRenderTarget)){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let de=Oe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ie!==void 0&&(de=de[ie],Array.isArray(de)&&(de=de[0])),de){Pe.bindFramebuffer(G.FRAMEBUFFER,de);try{const be=b.textures[ue],He=be.format,Ye=be.type;b.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ue);const Ce=Jo(be);if(Ce.__formatReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=b.width-te&&le>=0&&le<=b.height-ne&&G.readPixels(z,le,te,ne,Te.convert(He),Te.convert(Ye),U)}finally{const be=X!==null?Oe.get(X).__webglFramebuffer:null;Pe.bindFramebuffer(G.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(b,z,le,te,ne,U,ie,ue=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let de=Oe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ie!==void 0&&(de=de[ie],Array.isArray(de)&&(de=de[0])),de)if(z>=0&&z<=b.width-te&&le>=0&&le<=b.height-ne){Pe.bindFramebuffer(G.FRAMEBUFFER,de);const be=b.textures[ue],He=be.format,Ye=be.type;b.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ue);const Ce=Jo(be);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Je=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Je),G.bufferData(G.PIXEL_PACK_BUFFER,U.byteLength,G.STREAM_READ),G.readPixels(z,le,te,ne,Te.convert(He),Te.convert(Ye),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);const Ze=X!==null?Oe.get(X).__webglFramebuffer:null;Pe.bindFramebuffer(G.FRAMEBUFFER,Ze);const ot=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await hS(G,ot,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Je),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,U),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Je),G.deleteSync(ot),U}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,z=null,le=0){const te=Math.pow(2,-le),ne=Math.floor(b.image.width*te),U=Math.floor(b.image.height*te),ie=z!==null?z.x:0,ue=z!==null?z.y:0;$e.setTexture2D(b,0),G.copyTexSubImage2D(G.TEXTURE_2D,le,0,0,ie,ue,ne,U),Pe.unbindTexture()},this.copyTextureToTexture=function(b,z,le=null,te=null,ne=0,U=0){let ie,ue,de,be,He,Ye,Ce,Je,Ze;const ot=b.isCompressedTexture?b.mipmaps[U]:b.image;if(le!==null)ie=le.max.x-le.min.x,ue=le.max.y-le.min.y,de=le.isBox3?le.max.z-le.min.z:1,be=le.min.x,He=le.min.y,Ye=le.isBox3?le.min.z:0;else{const _t=Math.pow(2,-ne);ie=Math.floor(ot.width*_t),ue=Math.floor(ot.height*_t),b.isDataArrayTexture?de=ot.depth:b.isData3DTexture?de=Math.floor(ot.depth*_t):de=1,be=0,He=0,Ye=0}te!==null?(Ce=te.x,Je=te.y,Ze=te.z):(Ce=0,Je=0,Ze=0);const ft=Te.convert(z.format),Ft=Te.convert(z.type);let Ge;z.isData3DTexture?($e.setTexture3D(z,0),Ge=G.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?($e.setTexture2DArray(z,0),Ge=G.TEXTURE_2D_ARRAY):($e.setTexture2D(z,0),Ge=G.TEXTURE_2D),Pe.activeTexture(G.TEXTURE0),Pe.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,z.flipY),Pe.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Pe.pixelStorei(G.UNPACK_ALIGNMENT,z.unpackAlignment);const Yt=Pe.getParameter(G.UNPACK_ROW_LENGTH),ht=Pe.getParameter(G.UNPACK_IMAGE_HEIGHT),Ei=Pe.getParameter(G.UNPACK_SKIP_PIXELS),mn=Pe.getParameter(G.UNPACK_SKIP_ROWS),yl=Pe.getParameter(G.UNPACK_SKIP_IMAGES);Pe.pixelStorei(G.UNPACK_ROW_LENGTH,ot.width),Pe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ot.height),Pe.pixelStorei(G.UNPACK_SKIP_PIXELS,be),Pe.pixelStorei(G.UNPACK_SKIP_ROWS,He),Pe.pixelStorei(G.UNPACK_SKIP_IMAGES,Ye);const Er=b.isDataArrayTexture||b.isData3DTexture,us=z.isDataArrayTexture||z.isData3DTexture;if(b.isDepthTexture){const _t=Oe.get(b),un=Oe.get(z),Ti=Oe.get(_t.__renderTarget),Ot=Oe.get(un.__renderTarget);Pe.bindFramebuffer(G.READ_FRAMEBUFFER,Ti.__webglFramebuffer),Pe.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let tn=0;tn<de;tn++)Er&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Oe.get(b).__webglTexture,ne,Ye+tn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Oe.get(z).__webglTexture,U,Ze+tn)),G.blitFramebuffer(be,He,be+ie,He+ue,Ce,Je,Ce+ie,Je+ue,G.DEPTH_BUFFER_BIT,G.NEAREST);Pe.bindFramebuffer(G.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(ne!==0||b.isRenderTargetTexture||Oe.has(b)){const _t=Oe.get(b),un=Oe.get(z);Pe.bindFramebuffer(G.READ_FRAMEBUFFER,D),Pe.bindFramebuffer(G.DRAW_FRAMEBUFFER,$);for(let Ti=0;Ti<de;Ti++)Er?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,_t.__webglTexture,ne,Ye+Ti):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,_t.__webglTexture,ne),us?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,un.__webglTexture,U,Ze+Ti):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,un.__webglTexture,U),ne!==0?G.blitFramebuffer(be,He,be+ie,He+ue,Ce,Je,Ce+ie,Je+ue,G.COLOR_BUFFER_BIT,G.NEAREST):us?G.copyTexSubImage3D(Ge,U,Ce,Je,Ze+Ti,be,He,ie,ue):G.copyTexSubImage2D(Ge,U,Ce,Je,be,He,ie,ue);Pe.bindFramebuffer(G.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else us?b.isDataTexture||b.isData3DTexture?G.texSubImage3D(Ge,U,Ce,Je,Ze,ie,ue,de,ft,Ft,ot.data):z.isCompressedArrayTexture?G.compressedTexSubImage3D(Ge,U,Ce,Je,Ze,ie,ue,de,ft,ot.data):G.texSubImage3D(Ge,U,Ce,Je,Ze,ie,ue,de,ft,Ft,ot):b.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,U,Ce,Je,ie,ue,ft,Ft,ot.data):b.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,U,Ce,Je,ot.width,ot.height,ft,ot.data):G.texSubImage2D(G.TEXTURE_2D,U,Ce,Je,ie,ue,ft,Ft,ot);Pe.pixelStorei(G.UNPACK_ROW_LENGTH,Yt),Pe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ht),Pe.pixelStorei(G.UNPACK_SKIP_PIXELS,Ei),Pe.pixelStorei(G.UNPACK_SKIP_ROWS,mn),Pe.pixelStorei(G.UNPACK_SKIP_IMAGES,yl),U===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&G.generateMipmap(Ge),Pe.unbindTexture()},this.initRenderTarget=function(b){Oe.get(b).__webglFramebuffer===void 0&&$e.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?$e.setTextureCube(b,0):b.isData3DTexture?$e.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?$e.setTexture2DArray(b,0):$e.setTexture2D(b,0),Pe.unbindTexture()},this.resetState=function(){ee=0,V=0,X=null,Pe.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),n.unpackColorSpace=pt._getUnpackColorSpace()}}const ku={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ko{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const KA=new um(-1,1,1,-1,0,1);class ZA extends en{constructor(){super(),this.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Mt([0,2,0,0,2,0],2))}}const QA=new ZA;class fm{constructor(e){this._mesh=new qe(QA,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,KA)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class qx extends Ko{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof En?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ll.clone(e.uniforms),this.material=new En({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new fm(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ig extends Ko{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class JA extends Ko{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class jA{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new Xe);this._width=i.width,this._height=i.height,n=new Fn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Un}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qx(ku),this.copyPass.material.blending=ws,this.timer=new jS}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ig!==void 0&&(o instanceof Ig?i=!0:o instanceof JA&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new Xe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class e3 extends Ko{constructor(e,n,i=null,r=null,s=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ze}render(e,n,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const t3={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ze(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ko extends Ko{constructor(e,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Xe(e.x,e.y):new Xe(256,256),this.clearColor=new ze(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Fn(s,o,{type:Un,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new Fn(s,o,{type:Un,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new Fn(s,o,{type:Un,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}const a=t3;this.highPassUniforms=ll.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new En({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Xe(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ll.clone(ku.uniforms),this.blendMaterial=new En({uniforms:this.copyUniforms,vertexShader:ku.vertexShader,fragmentShader:ku.fragmentShader,premultipliedAlpha:!0,blending:Jd,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ze,this._oldClearAlpha=1,this._basic=new No,this._fsQuad=new fm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Xe(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,n,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=ko.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ko.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const n=[],i=e/3;for(let o=0;o<e;o++)n.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=n[o],l=o+1<e?n[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new En({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Xe(.5,.5)},direction:{value:new Xe(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new En({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}ko.BlurDirectionX=new Xe(1,0);ko.BlurDirectionY=new Xe(0,1);const cu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class n3 extends Ko{constructor(){super(),this.isOutputPass=!0,this.uniforms=ll.clone(cu.uniforms),this.material=new Ix({name:cu.name,uniforms:this.uniforms,vertexShader:cu.vertexShader,fragmentShader:cu.fragmentShader}),this._fsQuad=new fm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},pt.getTransfer(this._outputColorSpace)===wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Vp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Wp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Xp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Uc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===qp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===$p?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Yp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Bo=[{name:"Titanium White",short:"white",r:.96,g:.95,b:.91,strength:1.1},{name:"Cadmium Yellow",short:"yellow",r:.96,g:.76,b:.11,strength:1},{name:"Yellow Ochre",short:"ochre",r:.79,g:.53,b:.18,strength:1},{name:"Alizarin Crimson",short:"crimson",r:.68,g:.13,b:.22,strength:1},{name:"Van Dyke Brown",short:"brown",r:.34,g:.21,b:.13,strength:.8},{name:"Sap Green",short:"green",r:.27,g:.46,b:.17,strength:1},{name:"Phthalo Blue",short:"blue",r:.11,g:.3,b:.6,strength:.9},{name:"Midnight Black",short:"black",r:.11,g:.12,b:.17,strength:.55}],i3=t=>Math.pow(t,2.2),r3=t=>Math.pow(Math.max(0,t),1/2.2);function s3(t){let e=0;const n=[0,0,0],i=[0,0,0];if(t.forEach((s,o)=>{if(s<=0)return;const a=Bo[o],l=s*a.strength;e+=l,[a.r,a.g,a.b].forEach((u,c)=>{const h=i3(u);n[c]+=h*l,i[c]+=Math.log(h+.012)*l})}),e<=0)return{...Gh};const r=[0,1,2].map(s=>r3(n[s]/e*.4+(Math.exp(i[s]/e)-.012)*.6));return{r:r[0],g:r[1],b:r[2]}}const Gh={r:.8,g:.84,b:.84};function $x(t){const e=Math.max(t.r,t.g,t.b),n=Math.min(t.r,t.g,t.b),i=(e+n)/2,r=e-n;if(r<1e-4)return{h:0,s:0,l:i};const s=r/(1-Math.abs(2*i-1));let o=0;return e===t.r?o=(t.g-t.b)/r%6:e===t.g?o=(t.b-t.r)/r+2:o=(t.r-t.g)/r+4,o*=60,{h:o<0?o+360:o,s,l:i}}function Dg(t){const{h:e,s:n,l:i}=$x(t);return i>.86?"Snow white":i<.15?"Deep midnight":n<.14?i>.6?"Morning mist":"Storm grey":e<14||e>=342?i>.62?"Dusk rose":i>.3?"Barn red":"Old mahogany":e<34?i>.62?"Peach":i>.32?"Autumn orange":"Warm bark":e<46?i>.62?"Soft wheat":i>.32?"Honey":"Umber":e<64?i>.68?"Butter":i>.3?"Sunny yellow":"Olive":e<105?i>.55?"Spring leaf":i>.27?"Meadow green":"Deep moss":e<165?i>.5?"Soft sage":"Evergreen":e<200?i>.5?"Lake mist":"Blue spruce":e<250?i>.55?"Summer sky":i>.25?"Mountain blue":"Night blue":e<300?i>.5?"Lilac":"Plum":i>.5?"Wild rose":"Berry"}const ai=(t,e=1,n=1)=>`rgba(${Math.round(Math.min(1,t.r*n)*255)}, ${Math.round(Math.min(1,t.g*n)*255)}, ${Math.round(Math.min(1,t.b*n)*255)}, ${e})`,dn=(t,e,n)=>({r:t.r+(e.r-t.r)*n,g:t.g+(e.g-t.g)*n,b:t.b+(e.b-t.b)*n}),Sn=(t,e,n)=>{const i=Math.min(1,Math.max(0,(n-t)/(e-t)));return i*i*(3-2*i)},Zt={x:-12,d:90,rx:38,rd:23,level:-8.45},Ho=(t,e)=>{const n=Math.atan2(-e-Zt.d,t-Zt.x),i=1+.09*Math.sin(n*3+1)+.05*Math.sin(n*5);return Math.hypot((t-Zt.x)/Zt.rx,(-e-Zt.d)/Zt.rd)/i},o3=(t,e)=>Math.sin(t*.061+e*.023)*Math.cos(e*.048-t*.019)+.45*Math.sin(t*.13-e*.09+1.7);function vi(t,e){const n=-e,i=Math.abs(t);let r=-.45-2.3*Sn(5,17,n)-4.1*Sn(14,58,n)-1.1*Sn(50,88,n);r+=o3(t,n)*(.45*Sn(9,24,n)+5*Sn(125,260,n)),r+=21*Sn(125,330,n)+9*Sn(38,150,i)*Sn(-10,60,n),r+=(Math.sin(t*.021+.6)+Math.sin(t*.047))*5*Sn(170,320,n),r+=3.5*Sn(9,40,-n);const s=Ho(t,e);if(s<1.5){const o=Zt.level+.35;r+=(o-r)*Sn(1.5,1.06,s),r-=1.8*Sn(1.06,.8,s)}return r}const Dt={x:-.2,y:1.6,z:-.7},qn={wide:1.2,low:-.3,tall:.8},Vh=["tree","cloud","mountain","cabin","flowers"];function a3(t){const{h:e,s:n,l:i}=$x(t);return i>.74||n<.16&&i>.5?"birch":e>66&&e<285||i<.2||n<.16?"spruce":"maple"}function l3(t,e){let n=-9,i=300,r=8;for(let s=8;s<335;s+=.35+s*.022){const o=(vi(Dt.x+t*s,Dt.z-s)-Dt.y)/s;if(o>=e){let a=r,l=s;for(let u=0;u<8;u+=1){const c=(a+l)/2;(vi(Dt.x+t*c,Dt.z-c)-Dt.y)/c>=e?l=c:a=c}return l}o>n&&(n=o,i=s),r=s}return i}function dm(t){const e=(t.u-.5)*qn.wide,n=qn.low+t.v*qn.tall,i=a3(t.colour);if(t.kind==="mountain"){const h=Math.min(.4,Math.max(.12,n)),d=390+h*260,p=h*d+Dt.y;return{x:Dt.x+e*d,y:0,z:Dt.z-d,d,tall:p,wide:p*(.95+t.size*.75),species:i,afloat:!1}}if(t.kind==="cloud"){const h=Math.max(.15,n),d=330+t.seed%7*6;return{x:Dt.x+e*d,y:Dt.y+h*d,z:Dt.z-d,d,tall:d*(.075+t.size*.11),wide:d*(.15+t.size*.22),species:i,afloat:!1}}const r=Math.max(13,l3(e,n)),s=Dt.x+e*r,o=Dt.z-r,a=Ho(s,o)<1.02,l=a?Zt.level+.12:vi(s,o),u=Math.min(2.6,Math.max(.72,Math.pow(r/36,.5)));if(t.kind==="cabin"){const h=(3.4+t.size*2.4)*u;return{x:s,y:l,z:o,d:r,tall:h,wide:h*1.35,species:i,afloat:a}}if(t.kind==="flowers"){const h=(1.8+t.size*2.6)*u;return{x:s,y:l,z:o,d:r,tall:.55*u*(.8+t.size*.5),wide:h,species:i,afloat:a}}const c=(4.6+t.size*6.2)*u*(i==="spruce"?1.12:.92);return{x:s,y:l,z:o,d:r,tall:c,wide:c*(i==="spruce"?.5:i==="maple"?.86:.56),species:i,afloat:a}}function Bn(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function On(t,e,n,i,r){const s=new Float32Array(t*t),o=Bn(r);let a=.5,l=0,u=e,c=n;for(let h=0;h<i;h+=1){const d=new Float32Array(u*c);for(let p=0;p<d.length;p+=1)d[p]=o();for(let p=0;p<t;p+=1){const g=p/t*c,x=Math.floor(g)%c,v=(x+1)%c;let f=g-Math.floor(g);f=f*f*(3-2*f);for(let m=0;m<t;m+=1){const y=m/t*u,M=Math.floor(y)%u,E=(M+1)%u;let w=y-Math.floor(y);w=w*w*(3-2*w);const _=d[x*u+M],S=d[x*u+E],R=d[v*u+M],T=d[v*u+E];s[p*t+m]+=a*(_+(S-_)*w+(R-_)*f+(_-S-R+T)*w*f)}}l+=a,a*=.5,u*=2,c*=2}for(let h=0;h<s.length;h+=1)s[h]/=l;return s}function Ki(t){return t.getContext("2d")}function hm(t,e,n=!0){const i=new am(t);return e&&(i.wrapS=rl,i.wrapT=rl),n&&(i.colorSpace=Wt),i.anisotropy=8,i}function Sr(t,e,n,i=!0){const r=t.canvas2d(e,e),s=Ki(r),o=s.createImageData(e,e);for(let a=0;a<e;a+=1)for(let l=0;l<e;l+=1){const u=a*e+l,c=n(l,a,u);o.data[u*4]=c[0],o.data[u*4+1]=c[1],o.data[u*4+2]=c[2],o.data[u*4+3]=255}return s.putImageData(o,0,0),hm(r,!0,i)}const kc=(t,e,n,i=1)=>[(t[0]+(e[0]-t[0])*n)*i,(t[1]+(e[1]-t[1])*n)*i,(t[2]+(e[2]-t[2])*n)*i];function Jr(t,e,n,i,r=9){const o=On(512,1,5,3,e),a=On(512,5,90,3,e+5),l=On(512,3,4,3,e+9);return Sr(t,512,(u,c,h)=>{const d=.5+.5*Math.sin(c/512*Math.PI*2*r+o[h]*7),p=Math.min(1,Math.pow(d,3)*.36+(1-a[h])*.62);return kc(n,i,p,.8+l[h]*.4)})}function u3(t,e,n,i,r=6){const o=On(512,4,80,3,e),a=On(512,1,6,3,e+3),l=Bn(e+7),u=Array.from({length:r},()=>.8+l()*.34),c=Array.from({length:r},()=>Math.floor(l()*512));return Sr(t,512,(h,d,p)=>{const g=Math.floor(d/512*r),x=d/512*r-g,v=x<.03||x>.975||Math.abs(h-c[g])<2,f=Math.pow(.5+.5*Math.sin(x*9+a[p]*8+g*2.4),3);return kc(n,i,Math.min(1,f*.3+(1-o[p])*.6),v?.3:u[g])})}function Kx(t,e){const r=Bn(e),s=Array.from({length:6*6},()=>[r(),r(),r()]),o=On(512,12,12,4,e+2);return Sr(t,512,(a,l,u)=>{const c=a/512*6,h=l/512*6;let d=9,p=9,g=0;for(let f=-1;f<=1;f+=1)for(let m=-1;m<=1;m+=1){const y=Math.floor(c)+m,M=Math.floor(h)+f,E=s[(M+6)%6*6+(y+6)%6],w=Math.hypot(y+.15+E[0]*.7-c,(M+.15+E[1]*.7-h)*1.25);w<d?(p=d,d=w,g=E[2]):w<p&&(p=w)}const x=Math.min(1,(p-d)/.16),v=g>.6?[150,140,128]:g>.3?[124,119,116]:[140,122,104];return kc([62,56,50],v,x*x*(3-2*x),.68+o[u]*.6)})}function za(t,e){const i=On(512,5,5,5,e),r=On(512,70,70,2,e+4);return Sr(t,512,(s,o,a)=>{const l=.62+i[a]*.24+(r[a]-.5)*.6;return[255*l,255*l*.99,240*l]})}function vl(t,e){const i=On(256,14,14,3,e),r=On(256,60,60,2,e+4);return Sr(t,256,(s,o,a)=>{const l=Math.min(1,.5+Math.pow(i[a],1.4)*.6+(r[a]-.4)*.55);return[255*l,255*l,248*l]})}function c3(t,e){const i=On(256,4,4,3,e),r=On(256,80,80,1,e+1);return Sr(t,256,(s,o,a)=>{const l=.95+(r[a]-.5)*.04,u=(i[a]-.5)*.12;return[255*Math.min(1,l+u*.3),255*(l-u),255*(l-u)]})}function Zx(t,e){const i=On(512,60,6,3,e),r=Bn(e),s=Array.from({length:80},()=>.7+r()*.5);return Sr(t,512,(o,a,l)=>{const u=Math.floor(a/512*8),c=a/512*8-u,h=o/512*10+u%2*.5,d=Math.floor(h)%10,p=h-Math.floor(h)<.05||c<.08;return kc([112,84,62],[66,50,40],1-i[l],(p?.4:s[u*10+d])*(.75+c*.35))})}function pm(t,e,n=64){const r=On(256,5,5,4,e);return Sr(t,256,(s,o,a)=>{const l=Math.sin(s/256*Math.PI*2*n),u=Math.sin(o/256*Math.PI*2*n),c=.72+.1*l*u+.06*l+(r[a]-.5)*.34;return[255*c,255*c,255*c]})}function f3(t,e){const i=On(256,6,18,4,e);return Sr(t,256,(r,s,o)=>{const a=i[s*256+(r+1)%256]-i[o],l=i[(s+1)%256*256+r]-i[o];return[128+a*900,128+l*900,235]},!1)}function d3(t){const n=t.canvas2d(512,512),i=Ki(n),r=["#5b2f2a","#8d3f33","#d9b46f","#35554f","#e3d2ac","#8d3f33","#35554f","#c98f4c","#5b2f2a","#e3d2ac","#8d3f33"];r.forEach((o,a)=>{i.fillStyle=o,i.beginPath(),i.arc(512/2,512/2,512/2*(1-a/r.length),0,Math.PI*2),i.fill()});const s=Bn(41);for(let o=0;o<5200;o+=1){const a=Math.sqrt(s())*512*.495,l=s()*Math.PI*2,u=512/2+Math.cos(l)*a,c=512/2+Math.sin(l)*a;i.strokeStyle=s()>.5?"rgba(255, 240, 210, 0.13)":"rgba(20, 10, 6, 0.2)",i.lineWidth=2,i.beginPath(),i.moveTo(u,c),i.lineTo(u+Math.cos(l+1.1)*9,c+Math.sin(l+1.1)*9),i.stroke()}return hm(n,!1)}function h3(t,e){const n=t.canvas2d(512,256),i=Ki(n),r=Bn(e),s=Array.from({length:6},(a,l)=>({x:105+l*60+r()*24,h:(40+r()*74)*(1-Math.abs(l-2.5)*.17)}));for(let a=0;a<420;a+=1){const l=s[Math.floor(r()*s.length)],u=r(),c=11+r()*25*(1-u*.4),h=l.x+(r()-.5)*82*(1-u*.6),d=184-u*l.h-r()*8,p=Math.floor(188+u*67),g=i.createRadialGradient(h-c*.2,d-c*.3,0,h,d,c);g.addColorStop(0,`rgba(${p}, ${p}, ${Math.min(255,p+8)}, 0.5)`),g.addColorStop(.55,`rgba(${p}, ${p}, ${Math.min(255,p+8)}, 0.24)`),g.addColorStop(1,`rgba(${p}, ${p}, ${Math.min(255,p+8)}, 0)`),i.fillStyle=g,i.fillRect(h-c,d-c,c*2,c*2)}i.globalCompositeOperation="destination-out";const o=i.createLinearGradient(0,172,0,212);return o.addColorStop(0,"rgba(0, 0, 0, 0)"),o.addColorStop(1,"rgba(0, 0, 0, 1)"),i.fillStyle=o,i.fillRect(0,172,512,84),hm(n,!1)}function p3(t){const e=new sm,n=new rt(20,24,12),i=new Float32Array(n.attributes.position.count*3);for(let l=0;l<n.attributes.position.count;l+=1){const u=Math.min(1,Math.max(0,n.attributes.position.getY(l)/40+.5)),c=u>.5;i[l*3]=c?.55-(u-.5)*.5:.2+u*.3,i[l*3+1]=c?.66-(u-.5)*.4:.15+u*.35,i[l*3+2]=c?.78:.08+u*.4}n.setAttribute("color",new an(i,3)),e.add(new qe(n,new No({side:Tn,vertexColors:!0})));const r=new No;r.color.setRGB(7,6,4.5);const s=new qe(new rt(2.4,12,8),r);s.position.set(7,11,-9),e.add(s);const o=new ul(t.renderer),a=o.fromScene(e,.04).texture;return o.dispose(),a}const _i=960,si=640;function m3(t){const i=[],r=[];for(let u=0;u<100;u+=1)for(let c=0;c<150;c+=1){const h=((c+.5)/150-.5)*qn.wide,d=qn.low+(1-(u+.5)/100)*qn.tall;let p=-1;if(d<.13){for(let g=8;g<335;g+=.8+g*.035)if((vi(Dt.x+h*g,Dt.z-g)-Dt.y)/g>=d){p=g;break}}if(r.push(p>0),p<0){const g=Math.min(1,Math.max(0,d/.5));i.push(dn({r:.97,g:.91,b:.8},{r:.62,g:.77,b:.88},Math.pow(g,.8)))}else Ho(Dt.x+h*p,Dt.z-p)<1?i.push({r:.62,g:.78,b:.86}):i.push(dn({r:.72,g:.76,b:.5},{r:.7,g:.78,b:.79},Math.pow(Math.min(1,p/300),.6)))}const s={sky:t.canvas2d(_i,si),land:t.canvas2d(_i,si)},o=Bn(77),a=Ki(s.sky);a.fillStyle="#e9e7da",a.fillRect(0,0,_i,si);const l=Ki(s.land);for(const u of[0,1]){const c=u===0?a:l;c.lineCap="round";for(const[h,d,p]of[[900,74,26],[1900,38,11],[3600,18,6]])for(let g=0;g<h;g+=1){const x=Math.floor(o()*150),v=Math.floor(o()*100),f=v*150+x;if(u===1&&!r[f]||u===0&&r[f]&&o()>.2||u===1&&p>7&&v>2&&!r[f-150*(p>12?3:1)])continue;const m=u===0?-.25+o()*.5:-.12+o()*.24,y=(x+o())/150*_i,M=(v+o())/100*si;c.strokeStyle=ai(i[f],u===0?.4:.8,.95+o()*.1),c.lineWidth=p*(.6+o()*.7),c.beginPath(),c.moveTo(y-Math.cos(m)*d*.5,M-Math.sin(m)*d*.5),c.lineTo(y+Math.cos(m)*d*.5,M+Math.sin(m)*d*.5),c.stroke()}}return s}const xr=_i/qn.wide,jr={r:1,g:.99,b:.95},Go={r:.12,g:.14,b:.24};function hi(t,e,n,i,r,s,o,a=0){t.strokeStyle=e,t.lineWidth=Math.max(.8,n),t.beginPath(),t.moveTo(i,r),t.quadraticCurveTo((i+s)/2,(r+o)/2+a,s,o),t.stroke()}function g3(t,e,n,i,r,s){const o=n.tall/n.d*xr,a=n.wide/n.d*xr/2,l=e.colour;if(n.species==="spruce"){hi(t,"rgba(66, 48, 36, 0.95)",o*.035,i,r,i,r-o*.9);const p=Math.round(Math.min(17,Math.max(6,o/9)));for(let g=0;g<=p;g+=1){const x=g/p,v=r-o*(1-x*.88),f=a*(.06+.94*Math.pow(x,.9));for(let m=0;m<9;m+=1){const y=m%2===0?1:-1,M=f*(.55+s()*.5),E=y>0?s()*.3:0,w=E>0?dn(l,jr,E):dn(l,Go,.12+s()*.38);hi(t,ai(w,.9),o*.022+.8,i+y*f*.06,v+s()*3,i+y*M,v+M*.34+s()*4,-M*.12)}}return}const u=n.species==="birch",c=u?"rgba(236, 232, 222, 0.98)":"rgba(92, 64, 46, 0.98)",h=(s()-.5)*a*.3;if(hi(t,c,o*(u?.045:.065),i,r,i+h,r-o*.62),hi(t,c,o*.026,i+h*.5,r-o*.36,i+a*.5,r-o*.68),hi(t,c,o*.026,i+h*.4,r-o*.3,i-a*.5,r-o*.62),u)for(let p=0;p<6;p+=1)hi(t,"rgba(50, 46, 44, 0.8)",1.2,i-o*.016,r-o*(.08+p*.08),i+o*.012,r-o*(.085+p*.08));const d=Math.round(Math.min(230,70+o*.8));for(let p=0;p<d;p+=1){const g=s()*Math.PI*2,x=Math.sqrt(s()),v=Math.cos(g)*x*a,f=Math.sin(g)*x*o*.34,m=v/a*.35-f/(o*.34)*.6,y=p/d,M=m*y>.05?dn(l,jr,Math.min(.45,m*y*.7)):dn(l,Go,Math.min(.5,(1-y)*.4+Math.max(0,-m)*.25)),E=o*.035+s()*3;hi(t,ai(M,.85),o*.03+1,i+h+v,r-o*.66+f,i+h+v+E*Math.cos(g),r-o*.66+f+E*.6)}}function v3(t,e,n,i,r,s){const o=n.wide/n.d*xr,a=n.tall/n.d*xr;for(let l=0;l<110;l+=1){const u=s(),c=(s()+s()-1)*o*.5*(1-u*.35),h=a*.32-u*a*.85*(1-Math.abs(c/o)*1.3),d=o*(.045+s()*.075),p=dn(dn(e.colour,{r:.6,g:.68,b:.78},(1-u)*.4),jr,u*.45),g=t.createRadialGradient(i+c,r+h,0,i+c,r+h,d);g.addColorStop(0,ai(p,.52)),g.addColorStop(.6,ai(p,.24)),g.addColorStop(1,ai(p,0)),t.fillStyle=g,t.fillRect(i+c-d,r+h-d,d*2,d*2)}}function _3(t,e,n,i,r){const s=si*(1-((n.tall-Dt.y)/n.d-qn.low)/qn.tall),o=si*(1-(.02-qn.low)/qn.tall),a=n.wide/n.d*xr,l=o-s,u=x=>{const v=[];for(let f=1;f<=9;f+=1){const m=f/9;v.push([i+x*a*Math.pow(m,1.12)+(r()-.5)*a*.05,s+l*m+(r()-.5)*l*.05])}return v},c=u(-1),h=u(1),d=[[i,s]];for(let x=1;x<=8;x+=1)d.push([i+Math.sin(x*1.9+e.seed)*a*.07+a*.03*x,s+l*x/8]);const p=(x,v)=>{t.fillStyle=v,t.beginPath(),t.moveTo(i,s);for(const[f,m]of x)t.lineTo(f,m);for(let f=d.length-1;f>=0;f-=1)t.lineTo(d[f][0],d[f][1]);t.closePath(),t.fill()};p(c,ai(dn(e.colour,Go,.36))),p(h,ai(dn(e.colour,jr,.12)));for(let x=0;x<130;x+=1){const v=Math.pow(r(),.8)*.96,f=r()>.42?1:-1,m=d[Math.min(8,Math.floor(v*8))][0]+f*r()*.83*a*Math.pow(v,1.12),y=s+l*v+2,M=l*(.05+r()*.11),E=v<.32+r()*.34,w=E?f>0?jr:{r:.72,g:.8,b:.92}:dn(e.colour,f>0?jr:Go,r()*.38);hi(t,ai(w,E?.88:.45),2+r()*l*.022,m,y,m+f*M*.62,y+M)}const g=t.createLinearGradient(0,o-l*.42,0,o);g.addColorStop(0,"rgba(236, 232, 220, 0)"),g.addColorStop(1,"rgba(236, 232, 220, 0.75)"),t.fillStyle=g,t.beginPath(),t.moveTo(i-a*.62,o-l*.42),t.lineTo(i+a*.62,o-l*.42),t.lineTo(i+a,o+12),t.lineTo(i-a,o+12),t.fill()}function x3(t,e,n,i,r,s){const o=n.tall/n.d*xr,a=n.wide/n.d*xr,l=o*.5,u=a*.38,c=i-a/2;for(let h=0;h<9;h+=1){const d=r-l*(h+.5)/9;hi(t,`rgba(${Math.round(118+s()*24)}, ${Math.round(82+s()*18)}, 54, 1)`,l/8,c,d,c+u,d),hi(t,`rgba(${Math.round(150+s()*26)}, ${Math.round(108+s()*20)}, 70, 1)`,l/8,c+u,d,c+a,d)}t.fillStyle="#6e4a33",t.beginPath(),t.moveTo(c,r-l),t.lineTo(c+u/2,r-o),t.lineTo(c+u,r-l),t.fill(),t.fillStyle="#8b8178",t.fillRect(c+a*.7,r-o*1.16,a*.09,o*.4),t.fillStyle=ai(e.colour),t.beginPath(),t.moveTo(c+u/2,r-o),t.lineTo(c+u+a*.03,r-l*.94),t.lineTo(c+a*1.05,r-l*.94),t.lineTo(c+a-u*.42,r-o),t.fill();for(let h=0;h<14;h+=1){const d=s(),p=c+u*.6+s()*a*.55+d*u*.3;hi(t,ai(dn(e.colour,s()>.5?jr:Go,.3),.7),Math.max(1,o*.02),p,r-o+d*o*.4,p+a*.05,r-o+d*o*.4+o*.08)}t.fillStyle="#3b2a20",t.fillRect(c+u*.34,r-l*.66,u*.3,l*.66),t.fillStyle="#ffd98a",t.fillRect(c+u+a*.18,r-l*.66,a*.12,l*.3),t.fillRect(c+u+a*.38,r-l*.66,a*.12,l*.3)}function M3(t,e,n,i,r,s){const o=n.wide/n.d*xr,a=n.tall/n.d*xr;for(let l=0;l<46;l+=1){const u=i+(s()+s()-1)*o*.5,c=r+(s()-.5)*o*.16,h=a*(.5+s()*.6);hi(t,"rgba(84, 118, 58, 0.75)",1.2,u,c,u+(s()-.5)*3,c-h),t.fillStyle=ai(dn(e.colour,s()>.35?jr:Go,s()*.32),.95),t.beginPath(),t.ellipse(u,c-h,1.5+o*.018,1.2+o*.014,s()*3,0,Math.PI*2),t.fill()}}const Ng=t=>t.kind==="cloud"||t.kind==="mountain";function Qx(t,e){const n=e.map(i=>({dab:i,place:dm(i)})).sort((i,r)=>r.place.d-i.place.d);return[{wash:t.sky},...n.filter(i=>Ng(i.dab)),{wash:t.land},...n.filter(i=>!Ng(i.dab))]}function Bu(t,e){t.save(),t.scale(t.canvas.width/_i,t.canvas.height/si),t.lineCap="round",t.lineJoin="round";for(const n of e){if("wash"in n){t.drawImage(n.wash,0,0,_i,si);continue}const{dab:i,place:r}=n,s=((r.x-Dt.x)/r.d/qn.wide+.5)*_i,o=si*(1-((r.y-Dt.y)/r.d-qn.low)/qn.tall),a=Bn(i.seed*131+7);i.kind==="tree"?g3(t,i,r,s,o,a):i.kind==="cloud"?v3(t,i,r,s,o,a):i.kind==="mountain"?_3(t,i,r,s,a):i.kind==="cabin"?x3(t,i,r,s,o,a):M3(t,i,r,s,o,a)}t.restore()}const y3=(t,e,n)=>Bu(Ki(t),Qx(e,n));function S3(t,e,n){const i=t.canvas2d(_i,si),r=t.canvas2d(_i,si);return{begin(s,o){const a=Qx(n,[...s,o]),l=a.findIndex(u=>"dab"in u&&u.dab===o);Bu(Ki(i),a.slice(0,l)),Ki(r).clearRect(0,0,_i,si),Bu(Ki(r),a.slice(l+1))},draw(s){const o=Ki(e);o.drawImage(i,0,0,e.width,e.height),Bu(o,[{dab:s,place:dm(s)}]),o.drawImage(r,0,0,e.width,e.height)}}}const Jx="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",$s=t=>Jx.charAt(Math.max(0,Math.min(63,Math.round(t)))),Yf=6,qf=20,w3=t=>t.map(e=>$s(Vh.indexOf(e.kind)*8+Math.round(e.size*7))+$s(e.u*63)+$s(e.v*63)+$s(e.colour.r*63)+$s(e.colour.g*63)+$s(e.colour.b*63)).join("");function E3(t){const e=[];for(let n=0;n+Yf<=t.length;n+=Yf){const i=[0,1,2,3,4,5].map(s=>Jx.indexOf(t.charAt(n+s))),r=Math.floor(i[0]/8);i.some(s=>s<0)||r>=Vh.length||e.push({kind:Vh[r],size:i[0]%8/7,u:i[1]/63,v:i[2]/63,colour:{r:i[3]/63,g:i[4]/63,b:i[5]/63},seed:n/Yf+1})}return e}const Wh=3,Xh=4;function mm(t){const e=t.store.get("days");return typeof e=="number"&&Number.isFinite(e)?Math.max(0,Math.floor(e)):0}function T3(t,e){const n=mm(t),i=n%Wh,r=e.slice(-qf*Xh);for(let s=0;s<Xh;s+=1)t.store.set(`wall${i}${s}`,w3(r.slice(s*qf,(s+1)*qf)));t.store.set("days",n+1)}function A3(t){const e=mm(t),n=[];for(let i=1;i<=Math.min(Wh,e);i+=1){const r=(e-i)%Wh,s=[];for(let o=0;o<Xh;o+=1){const a=t.store.get(`wall${r}${o}`);typeof a=="string"&&s.push(...E3(a))}n.push(s)}return n}const jx=t=>t.map(([e,n,i,r,s,o,a],l)=>({kind:e,u:n,v:i,size:r,colour:{r:s,g:o,b:a},seed:l*3+2})),b3=()=>jx([["mountain",.66,.8,.7,.4,.45,.58],["mountain",.42,.63,.5,.45,.46,.56],["cloud",.3,.86,.6,.97,.92,.88],["cloud",.86,.9,.3,.97,.88,.84],["tree",.16,.1,.8,.2,.38,.2],["tree",.27,.19,.5,.25,.44,.22],["tree",.07,.17,.5,.2,.36,.24],["tree",.86,.12,.7,.86,.5,.16],["tree",.76,.2,.4,.9,.62,.2],["tree",.95,.2,.6,.24,.4,.2],["tree",.6,.24,.3,.88,.86,.72],["cabin",.48,.17,.4,.6,.22,.2],["flowers",.36,.08,.6,.86,.4,.56],["flowers",.62,.07,.5,.95,.78,.25]]),R3=()=>jx([["cloud",.62,.84,.8,.96,.8,.76],["cloud",.24,.9,.4,.96,.86,.8],["mountain",.36,.76,.8,.46,.42,.55],["mountain",.7,.6,.6,.4,.42,.55],["tree",.82,.24,.5,.2,.34,.3],["tree",.9,.2,.7,.18,.32,.24],["tree",.7,.25,.3,.24,.4,.3],["cabin",.3,.2,.7,.42,.28,.2],["tree",.12,.12,.9,.18,.34,.18],["tree",.2,.17,.6,.22,.4,.2],["tree",.94,.08,1,.14,.28,.2],["flowers",.5,.08,.8,.9,.72,.3],["flowers",.7,.05,.6,.8,.3,.34]]),C3=146.83,Ks=t=>C3*Math.pow(2,t/12),$f=[[0,7,12,16,19],[-3,4,9,12,16],[-7,0,5,9,14],[-5,2,7,11,14]],fu=[12,14,16,19,21,24,26,28];function P3(t){const{ctx:e,out:n}=t.audio,i=e.createBuffer(2,Math.floor(e.sampleRate*2.4),e.sampleRate);for(let R=0;R<2;R+=1){const T=i.getChannelData(R);for(let P=0;P<T.length;P+=1)T[P]=(Math.random()*2-1)*Math.pow(1-P/T.length,3.4)}const r=e.createConvolver();r.buffer=i;const s=e.createGain();s.gain.value=.26,r.connect(s).connect(n);const o=e.createBuffer(1,e.sampleRate*3,e.sampleRate),a=o.getChannelData(0);for(let R=0;R<a.length;R+=1)a[R]=Math.random()*2-1;const l=(R,T,P)=>{const I=e.createBufferSource();I.buffer=o,I.loop=!0;const B=e.createBiquadFilter();B.type=R,B.frequency.value=T,B.Q.value=P;const D=e.createGain();return D.gain.value=0,I.connect(B).connect(D).connect(n),I.start(),{gain:D,filter:B}},u=l("lowpass",420,.4),c=l("bandpass",2400,.5),h=l("lowpass",240,.6),d=l("bandpass",3100,.8),p=(R,T,P,I,B="triangle",D=.6,$=1)=>{const ee=e.createOscillator();ee.type=B,ee.frequency.setValueAtTime(R,T),$!==1&&ee.frequency.exponentialRampToValueAtTime(R*$,T+P*.8);const V=e.createGain();if(V.gain.setValueAtTime(1e-4,T),V.gain.exponentialRampToValueAtTime(I,T+Math.min(.012,P*.2)),V.gain.exponentialRampToValueAtTime(1e-4,T+P),ee.connect(V),V.connect(n),D>0){const X=e.createGain();X.gain.value=D,V.connect(X).connect(r)}ee.start(T),ee.stop(T+P+.05)},g=(R,T,P)=>{p(Ks(R),T,2.6,P,"triangle",.8),p(Ks(R)*2.001,T,1.1,P*.32,"sine",.6),p(Ks(R)*3,T,.35,P*.13,"sine",.4)},x=(R,T,P,I,B,D="bandpass",$=1)=>{const ee=e.createBufferSource();ee.buffer=o;const V=e.createBiquadFilter();V.type=D,V.frequency.setValueAtTime(P,R),$!==1&&V.frequency.exponentialRampToValueAtTime(P*$,R+T),V.Q.value=I;const X=e.createGain();X.gain.setValueAtTime(1e-4,R),X.gain.exponentialRampToValueAtTime(B,R+T*.15),X.gain.exponentialRampToValueAtTime(1e-4,R+T),ee.connect(V).connect(X),X.connect(n),ee.start(R,Math.random()*2,T+.05)};let v=0,f=1.5,m=2,y=0,M=3,E=1,w=.4,_=0,S=0;return{update(R,T){_+=R;const P=e.currentTime,I=.6+.4*Math.sin(_*.23)*Math.sin(_*.071+1);u.gain.gain.setTargetAtTime((.02+T.outside*.07)*I,P,.4),c.gain.gain.setTargetAtTime((.002+T.outside*.012)*I,P,.5),h.gain.gain.setTargetAtTime(.012+T.fire*.075,P,.3),d.gain.gain.setTargetAtTime(T.brush*(.03+.02*Math.sin(_*21)),P,.04),w-=R,w<=0&&(w=.06+Math.random()*.5,T.fire>.05&&x(P,.03+Math.random()*.03,1600+Math.random()*2600,2,.05*T.fire*Math.random())),f-=R,f<=0&&(f=7.2,v=(v+1)%$f.length,$f[v].slice(0,3).forEach((D,$)=>{p(Ks(D),P+$*.05,7.6,.017,"sine",.5),g(D-0,P+$*.16,.034)}),y=0),m-=R,m<=0&&(m=[.6,.6,1.2,.6,1.8][y%5],y+=1,Math.random()<.72&&g($f[v][Math.floor(Math.random()*5)]+(Math.random()<.5?12:0),P,.026+Math.random()*.014));const B=Math.max(0,(T.day-.78)/.22);if(M-=R,M<=0&&(M=1.6+Math.random()*6,Math.random()>B)){const D=2300+Math.random()*1700,$=2+Math.floor(Math.random()*4);for(let ee=0;ee<$;ee+=1)p(D*(1+Math.random()*.12),P+ee*(.11+Math.random()*.05),.09,.007+T.outside*.012,"sine",.5,.8+Math.random()*.5)}if(E-=R,E<=0&&(E=.75+Math.random()*.4,B>.1))for(let D=0;D<3;D+=1)p(4350,P+D*.055,.04,.006*B*(.5+T.outside),"sine",.2)},play(R,T=0){const P=e.currentTime;if(R==="dip")x(P,.16,900,1.4,.12,"lowpass",.5),g(fu[T%fu.length],P,.05);else if(R==="pick")x(P,.05,2200,2,.1),p(620,P,.08,.05,"triangle",.3);else if(R==="rinse")for(let I=0;I<6;I+=1)x(P+I*.13,.16,700+I%2*500,1.5,.12,"bandpass",1.6),p(500+Math.random()*500,P+I*.13,.07,.025,"sine",.3,1.8);else if(R==="shake")for(let I=0;I<9;I+=1)x(P+I*.085,.05,1300,1.2,.17),p(170,P+I*.085,.05,.08,"triangle",.2,.7);else if(R==="set")[0,2,4].forEach((I,B)=>g(fu[(T+I)%fu.length],P+B*.085,.05));else if(R==="big")p(Ks(-12),P,2.6,.13,"sine",.8),x(P,1.8,180,.6,.12,"lowpass",.5),[0,7,12,16].forEach((I,B)=>g(I,P+.2+B*.12,.05));else if(R==="chirp")for(let I=0;I<3;I+=1)p(1500+I*130,P+I*.1,.07,.04,"triangle",.4,1.35);else if(R==="crunch")for(let I=0;I<16;I+=1)x(P+I*.26+Math.random()*.05,.04,2700,1.6,.075);else R==="nut"?(p(880,P,.05,.06,"triangle",.3),p(1180,P+.05,.05,.05,"triangle",.3)):R==="step"?(S=1-S,x(P,.09,210+S*45,1,.16,"lowpass",.6)):R==="grass"?x(P,.15,1500+Math.random()*700,.7,.028):R==="creak"?(p(150,P,.5,.02,"sawtooth",.4,1.3),p(96,P,.3,.06,"sine",.3)):R==="voice"?[0,1,2].forEach(I=>p(Ks(-9+[0,2,-1][(I+T)%3]),P+I*.17,.2,.028,"sine",.5,.94)):(x(P,.1,500,1,.2,"lowpass"),[0,4,7,12,16,19,24].forEach((I,B)=>g(I,P+.25+B*.16,.06)))}}}function Wn(t,e=!1){const n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),r=new Set(Object.keys(t[0].morphAttributes)),s={},o={},a=t[0].morphTargetsRelative,l=new en;l.morphTargetsRelative=a;let u=0;for(let c=0;c<t.length;++c){const h=t[c];let d=0,p=0;if(n!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in h.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(h.attributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in h.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==t[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(h.morphAttributes[g]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(n)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,g,c),u+=g}}if(n){let c=0;const h=[];for(let d=0;d<t.length;++d){const p=t[d].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+c);c+=t[d].attributes.position.count}l.setIndex(h)}for(const c in s){const h=Ug(s[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(const c in o){const h=o[c][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<h;++d){const p=[];for(let x=0;x<o[c].length;++x)p.push(o[c][x][d]);const g=Ug(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}}return l}function Ug(t){let e,n,i,r=-1,s=0;for(let u=0;u<t.length;++u){const c=t[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=c.itemSize),n!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*n}const o=new e(s),a=new an(o,n,i);let l=0;for(let u=0;u<t.length;++u){const c=t[u];if(c.isInterleavedBufferAttribute){const h=l/n;for(let d=0,p=c.count;d<p;d++)for(let g=0;g<n;g++){const x=c.getComponent(d,g);a.setComponent(d+h,g,x)}}else o.set(c.array,l);l+=c.count*n}return r!==void 0&&(a.gpuType=r),a}const Fg=3.08,pa=5.38,ma=.44,yn={x0:-2.7,x1:2.7,y0:.76,y1:2.96},Pn={x0:3.2,x1:4.35,y1:2.24},gc={wide:1.5,tall:1},Xi={x:3.4,z:.5,yaw:.647},kr={x:-3.62,z:-2.72,yaw:.92},Zs={x:2,y:.83,z:-3.7};function et(t,e,n,i=.6){const r=new zi(t,e,n),s=r.attributes.uv,o=[[n,e],[n,e],[t,n],[t,n],[t,e],[t,e]];for(let a=0;a<s.count;a+=1){const[l,u]=o[Math.floor(a/4)],c=s.getX(a)*l*i,h=s.getY(a)*u*i;l>=u?s.setXY(a,c,h):s.setXY(a,h,c)}return r}function ps(t,e,n){const i=new ut(e,e,t,12,1),r=i.attributes.uv;for(let s=0;s<r.count;s+=1)r.setXY(s,r.getY(s)*t*.32+n,r.getX(s)*.6+n*1.7);return i.rotateZ(Math.PI/2)}function L3(t,e,n){const i=Bn(303),r=Jr(t,1,[214,164,104],[138,90,52],5),s=u3(t,2,[176,126,82],[96,62,40],6),o=Jr(t,3,[136,92,60],[66,42,28],6),a=Jr(t,4,[226,192,142],[160,118,74],5),l=Kx(t,5),u=Zx(t,6),c=pm(t,7),h=vl(t,10),d=(L,J,re,Z=16777215)=>new tt({map:L,bumpMap:L,bumpScale:J,roughness:re,color:Z,envMapIntensity:.5}),p={log:d(r,2,.78),floor:d(s,2,.6),dark:d(o,1.5,.62),pale:d(a,1,.55),stone:d(l,5,.9),roof:d(u,3,.9),white:d(c,1,.85,15788248),red:d(c,1,.8,10242612),green:d(c,1,.75,4155996),ochre:d(c,1,.75,13210954),blue:d(c,1,.75,4483215),leaf:d(h,2,.8,6262597),clay:d(c,1,.9,11561290),soot:d(l,2,1,3814190),iron:d(c,.5,.5,3355706)},g=new Map,x=(L,J,re,Z,j,_e=0,N=0,se=0)=>{_e!==0&&J.rotateX(_e),se!==0&&J.rotateZ(se),N!==0&&J.rotateY(N),J.translate(re,Z,j);const oe=g.get(L);oe?oe.push(J):g.set(L,[J])},v=.28;for(let L=0;L<11;L+=1){const J=.14+L*v,re=.158;let Z=-5.35;const j=[];J>yn.y0&&J<yn.y1&&j.push([yn.x0,yn.x1]),J<Pn.y1&&j.push([Pn.x0,Pn.x1]);for(const[_e,N]of[...j,[5.35,0]])x("log",ps(_e-Z,re,i()),(_e+Z)/2,J,-4),Z=N;x("log",ps(10.7,re,i()),0,J,4);for(const _e of[-5,5])x("log",ps(8.7,re,i()),_e,J+.14,0,0,Math.PI/2)}for(const L of[-5,5])x("log",ps(8.7,.158,i()),L,0,0,0,Math.PI/2);for(let L=0;L<8;L+=1){const J=Fg+.14+L*v,re=(pa-.2-J)/ma;if(re<.3)break;for(const Z of[-4,4])x("log",ps(re*2,.158,i()),0,J,Z)}x("floor",et(10.1,.2,8.1,.45),0,-.1,0),x("floor",et(10.6,.16,1.9,.45),0,-.09,-4.9);for(const L of[-5,-2.5,0,2.5,5])x("dark",et(.2,.7,.2),L,-.45,-5.7);x("dark",et(10.4,.5,8.4),0,-.42,0);const f=Math.atan(ma);for(const L of[-1,1]){x("pale",et(6.46,.06,10.4,.4),L*2.95,pa-2.95*ma,-.6,0,0,-L*f),x("roof",et(6.6,.1,10.7,.4),L*2.95,pa-2.95*ma+.09,-.6,0,0,-L*f);for(let J=0;J<6;J+=1)x("dark",et(6.2,.14,.12),L*2.8,pa-2.8*ma-.1,-3.2+J*1.3,0,0,-L*f)}x("dark",et(.2,.24,10.2),0,pa-.2,-.6);for(const L of[-1.9,1.6])x("dark",et(9.7,.2,.2),0,Fg-.02,L);const m=(yn.x0+yn.x1)/2,y=yn.x1-yn.x0,M=yn.y1-yn.y0;for(const L of[yn.x0+.04,yn.x1-.04])x("pale",et(.12,M,.36),L,yn.y0+M/2,-4);x("pale",et(y+.2,.12,.36),m,yn.y1,-4),x("pale",et(y+.3,.07,.62),m,yn.y0+.03,-3.86);for(const L of[-.98,.98])x("pale",et(.045,M,.06),L,yn.y0+M/2,-4.02);for(const L of[Pn.x0+.03,Pn.x1-.03])x("pale",et(.1,Pn.y1,.36),L,Pn.y1/2,-4);x("pale",et(Pn.x1-Pn.x0+.1,.12,.36),(Pn.x0+Pn.x1)/2,Pn.y1+.02,-4),x("red",et(.95,2.1,.06),Pn.x1+.42,1.08,-4.42,0,-.35);for(const L of[-.82,.82])x("stone",et(.62,1.2,.86),L,.6,3.6);x("stone",et(2.26,4.7,.8),0,3.5,3.64),x("stone",et(2.6,.12,1.5),0,.06,3.1),x("stone",et(1.5,1.7,.9),0,6,3.7),x("soot",et(1.04,1.2,.1),0,.7,3.8);for(const L of[-.5,.5])x("soot",et(.03,1.1,.66),L,.62,3.5);x("dark",et(2.5,.13,.4),0,1.34,3.12);for(let L=0;L<4;L+=1)x("dark",ps(.7,.055,i()),(L-1.5)*.04,.17+L%2*.09,3.5+L*.08,0,.3-L*.2);for(let L=0;L<11;L+=1)x("dark",ps(.5,.065,i()),1.65+L%4*.14+(L>3?.07:0),.08+Math.floor(L/4)*.125,3.45,0,Math.PI/2);for(const[L,J,re]of[[-1,"clay",.22],[1.02,"green",.18]])x(J,new ut(.07,.055,re,14),L,1.4+re/2,3.12);const E=new tt({color:3149832,map:l,emissive:16734744,emissiveIntensity:1.6,roughness:1}),w=new qe(new rt(.34,14,6).scale(1,.22,.5),E);w.position.set(0,.14,3.55),e.add(w);const _=new tt({color:2756612,map:h,emissive:16742940,emissiveIntensity:1.5,transparent:!0,opacity:.6,roughness:1}),S=Array.from({length:6},(L,J)=>{const re=new qe(new Oo([[1e-4,0],[.045,.015],[.066,.055],[.058,.11],[.034,.165],[.012,.205],[1e-4,.225]].map(([Z,j])=>new Xe(Z,j)),10),_);return re.position.set((J-2.5)*.085,.16,3.55+J%2*.07),e.add(re),re}),R=(L,J,re)=>{x("dark",et(re,.05,.72,1),L,.775,J);for(const Z of[-1,1])for(const j of[-1,1])x("dark",et(.06,.76,.06),L+Z*(re/2-.08),.38,J+j*.29);x("dark",et(re-.1,.04,.6),L,.24,J)};R(.34,-1.82,1.06),R(1.46,-1.82,.98);for(let L=0;L<6;L+=1){const J=["red","blue","ochre","white","green","iron"][L];x(J,new ut(.05,.05,.13,14),-.02+L*.13,.325,-1.8+L%2*.1)}x("white",et(.34,.012,.26),1.02+.12,.807,-1.56,0,.3);const T=new St;T.position.set(.34,.92,-1.78),T.rotation.x=.42;const P=new qe(new ut(.5,.5,.018,48).scale(1,1,.64),p.pale);P.castShadow=!0,P.receiveShadow=!0,T.add(P),e.add(T),T.updateMatrixWorld(!0);const I=new rt(.052,20,12),B=I.attributes.position;for(let L=0;L<B.count;L+=1){const J=B.getX(L),re=B.getY(L),Z=B.getZ(L),j=Math.atan2(Z,J),_e=1+.16*Math.sin(j*3+re*60)+.06*Math.sin(j*7);B.setXYZ(L,J*_e,Math.max(0,re)*.62+(re>.044?.014:0),Z*_e)}I.computeVertexNormals();const D=Bo.map((L,J)=>{const re=Math.PI*(.97-J/(Bo.length-1)*.94),Z=new tt({map:c,roughness:.28,envMapIntensity:.8});Z.color.setRGB(L.r,L.g,L.b,Wt);const j=new qe(I,Z);return j.position.set(Math.cos(re)*.41,.008,.06-Math.sin(re)*.27),j.rotation.y=J*1.3,T.add(j),T.localToWorld(j.position.clone())}),$=new tt({map:c,roughness:.25,envMapIntensity:.8,color:14206884}),ee=new qe(I.clone().scale(2.3,.35,1.5),$);ee.position.set(0,.008,.12),T.add(ee),x("pale",et(.82,.07,.12,1),1.46,.835,-2.02);const V=n().map((L,J)=>(L.group.position.set(1.46+(J-2)*.16,1.17,-2.02),L.group.rotation.set(Math.PI+.06,J*.9,(J-2)*.04),L.group.scale.setScalar(1.05),e.add(L.group),{model:L,at:new k(1.46+(J-2)*.16,1.08,-2.02)})),X=new k(1.24,.88,-1.66),H=new qe(new ut(.085,.078,.18,24,1,!0),new tt({color:14675696,map:c,transparent:!0,opacity:.3,roughness:.08,side:Vn}));H.position.set(X.x,.89,X.z);const O=new tt({color:12573924,map:c,transparent:!0,opacity:.86,roughness:.08}),Y=new qe(new ut(.078,.074,.12,24),O);Y.position.set(X.x,.862,X.z),e.add(Y,H);const he=new k(1.72,.86,-1.64);x("clay",new Oo([[1e-4,0],[.07,.004],[.115,.05],[.125,.075],[.112,.072],[.06,.022],[1e-4,.02]].map(([L,J])=>new Xe(L,J)),24),he.x,.8,he.z);for(let L=0;L<13;L+=1){const J=L*2.4,re=.022*Math.sqrt(L);x("ochre",new rt(.021,10,8).scale(1,1.3,1),he.x+Math.cos(J)*re,.845+(.03-re*.25),he.z+Math.sin(J)*re,J,0,.8),x("dark",new rt(.0225,10,5,0,Math.PI*2,0,1.4),he.x+Math.cos(J)*re,.853+(.03-re*.25),he.z+Math.sin(J)*re,J*.4,0,.5)}const ce=(L,J,re,Z,j)=>{const _e=Math.sin(re),N=Math.cos(re),se=(q,ye)=>[L+q*N+ye*_e,J-q*_e+ye*N];for(const q of[-1,1]){const[ye,ke]=se(q*.3,-.06);x("pale",et(.05,j,.035),ye,j/2,ke,-.05,re,-q*.09)}const[oe,Ee]=se(0,-.42);x("pale",et(.05,j*.93,.035),oe,j*.45,Ee,.34,re);const[Te,F]=se(0,.03);x("pale",et(1,.045,.1),Te,Z,F,0,re);const[Q,ge]=se(0,-.05);x("pale",et(.6,.05,.03),Q,j*.8,ge,0,re)},W=new k(-1.32,1.42,-2.2),ae=.24;ce(W.x-.012,W.z-.05,ae,.89,2.05);const pe=new k(-4.22,1.42,-1.86),ve=1.32;ce(pe.x-.05,pe.z,ve,1.08,1.95);const xe=(L,J,re)=>{const Z=new St,j=new tt({roughness:.62,bumpMap:c,bumpScale:.6,envMapIntensity:.4}),_e=new qe(new rs(L,J),j);_e.position.z=.021,_e.receiveShadow=!0;const N=new qe(et(L,J,.04),p.white);N.castShadow=!0;const se=new St,oe=Wn([et(L+.16,.08,.07).translate(0,J/2+.035,0),et(L+.16,.08,.07).translate(0,-J/2-.035,0),et(.08,J,.07).translate(L/2+.035,0,0),et(.08,J,.07).translate(-L/2-.035,0,0)]),Ee=new qe(oe,p.dark);return Ee.castShadow=!0,se.add(Ee),se.visible=re,Z.add(_e,N,se),e.add(Z),{group:Z,material:j,frame:se}},Le=xe(gc.wide,gc.tall,!1),We=new Si().setFromEuler(new Bi(-.05,ae,0,"YXZ")),fe=xe(.84,.56,!1);fe.group.position.copy(pe),fe.group.rotation.set(-.05,ve,0,"YXZ");const we=[2.75,1.45,.15].map(L=>{const J=xe(.93,.62,!0);return J.group.position.set(-4.79,1.78,L),J.group.rotation.y=Math.PI/2,J.group.visible=!1,J}),Ne=new qe(new Fo(1.75,56).rotateX(-Math.PI/2),new tt({map:d3(t),bumpMap:c,bumpScale:2,roughness:.97,envMapIntensity:.2}));Ne.position.set(.1,.012,.75),Ne.receiveShadow=!0,e.add(Ne);for(const L of[1.15,1.65])x("dark",et(.28,.045,1.9),4.7,L,2.3);for(let L=0;L<11;L+=1){const J=["red","green","ochre","blue","white"][L%5],re=.2+i()*.1;x(J,et(.17,re,.045),4.68,1.18+re/2,1.5+L*.058,L===10?.18:0)}for(let L=0;L<4;L+=1)x(["ochre","blue","clay","green"][L],new ut(.055,.055,.14,14),4.68,1.745,1.6+L*.16);const Se=(L,J,re,Z)=>{x("clay",new ut(.11*Z,.08*Z,.17*Z,16),L,J+.085*Z,re);for(let j=0;j<12;j+=1){const _e=new rt(.05*Z,8,6).scale(.75,3.4,.22).translate(0,.15*Z,0);x("leaf",_e,L,J+.16*Z,re,.35+j%3*.28,j*2.4)}};Se(4.68,1.19,2.85,.95),Se(-2.35,.83,-3.72,.8),Se(-4.5,0,3.5,2.1),x("dark",et(.5,.45,.5),2.45,.225,1.05),x("white",new ut(.045,.038,.1,16),2.42,.5,1.02),x("white",new wo(.028,.007,6,14),2.47,.5,1.02);for(const[L,J]of g){const re=Wn(J.map(j=>(j.index,j))),Z=new qe(re,p[L]);Z.castShadow=!0,Z.receiveShadow=!0,e.add(Z)}const Ue=new St,Ie=[et(.56,.045,.54).translate(0,.42,0)];for(const L of[-.25,.25])Ie.push(et(.045,.72,.045).rotateX(-.16).translate(L,.8,.31),et(.045,.4,.045).translate(L,.24,-.22),et(.045,.4,.045).translate(L,.24,.22),et(.05,.035,.52).translate(L,.66,.02),et(.04,.26,.04).translate(L,.54,-.2)),Ie.push(new wo(1.1,.024,6,20,.86).rotateZ(-Math.PI/2-.43).rotateY(Math.PI/2).translate(L,1.125,0));for(let L=0;L<5;L+=1)Ie.push(et(.035,.6,.02).rotateX(-.16).translate(-.17+L*.085,.8,.315));Ie.push(et(.56,.1,.035).rotateX(-.16).translate(0,1.13,.37));const me=new qe(Wn(Ie),p.dark),Be=new qe(new rt(.27,20,10).scale(1,.2,.95).translate(0,.47,0),p.red);for(const L of[me,Be])L.castShadow=!0,L.receiveShadow=!0,Ue.add(L);Ue.position.set(Xi.x,0,Xi.z),Ue.rotation.order="YXZ",Ue.rotation.y=Xi.yaw,e.add(Ue);const je=t.canvas2d(256,256),Ke=je.getContext("2d");if(Ke){Ke.fillStyle="#f3ead6",Ke.fillRect(0,0,256,256),Ke.translate(128,128);for(let L=0;L<12;L+=1)Ke.rotate(Math.PI/6),Ke.fillStyle="#3a2b20",Ke.fillRect(-4,-108,8,L%3===2?26:14)}const Qe=new am(je);Qe.colorSpace=Wt;const gt=new St,Et=new qe(new Fo(.15,32),new tt({map:Qe,roughness:.6}));Et.position.z=.03;const G=new qe(new wo(.155,.02,10,32),p.dark);G.position.z=.025;const It=(L,J)=>{const re=new qe(et(J,L,.006).translate(0,L/2-.012,0),p.iron);return re.position.z=.038,gt.add(re),re},st=It(.08,.014),vt=It(.12,.009);gt.add(Et,G),gt.position.set(2.95,1.98,-3.83),e.add(gt);const Pe=new qe(new ut(.07,.24,.2,24,1,!0),new tt({color:3495247,map:c,side:Vn,roughness:.5}));Pe.position.set(.4,2.5,-.6);const ct=new tt({color:16773328,map:c,emissive:16763e3,emissiveIntensity:.4}),Oe=new qe(new rt(.06,14,10),ct);Oe.position.set(.4,2.42,-.6);const $e=new qe(new ut(.006,.006,2.4,6),p.iron);$e.position.set(.4,3.8,-.6);const C=new Vf(16760696,0,9,1.7);C.position.set(.4,2.3,-.6);const A=new Vf(16747068,6,8,1.8);A.position.set(0,.75,2.85);const K=new Vf(16777215,4,9,1.6);return K.position.set(-.3,1.9,-2.7),e.add(Pe,Oe,$e,C,A,K),{solids:[{x0:-5.4,x1:Pn.x0,z0:-4.2,z1:-3.6},{x0:Pn.x1,x1:5.4,z0:-4.2,z1:-3.8},{x0:-5.4,x1:-4.8,z0:-4.2,z1:4.3},{x0:4.8,x1:5.4,z0:-4.2,z1:4.3},{x0:-5.4,x1:5.4,z0:3.8,z1:4.3},{x0:-1.3,x1:1.3,z0:2.5,z1:4},{x0:1.4,x1:2.4,z0:3.1,z1:4},{x0:-.2,x1:1.96,z0:-2.18,z1:-1.46},{x0:-1.85,x1:-.75,z0:-2.75,z1:-2.1},{x0:-4.6,x1:-3.95,z0:-2.3,z1:-1.4},{x0:-4.05,x1:-3.2,z0:-3.1,z1:-2.35},{x0:3.05,x1:3.75,z0:.15,z1:.9},{x0:4.5,x1:5,z0:1.3,z1:3.3},{x0:2.2,x1:2.7,z0:.8,z1:1.3},{x0:-5,x1:-4.2,z0:3.1,z1:4}],gallery:we,pigments:D,puddle:$,rack:V,chair:Ue,canvas:{group:Le.group,material:Le.material,frame:Le.frame,easel:{position:W,turn:We},wall:{position:new k(0,2.13,3.2),turn:new Si().setFromAxisAngle(new k(0,1,0),Math.PI)}},bobCanvas:fe.material,water:{at:X,material:O},bowl:he,fire:new k(0,.6,3.1),update(L,J,re,Z){const j=.84+.1*Math.sin(L*9.3)+.06*Math.sin(L*23+1);S.forEach((N,se)=>{N.scale.set(1+.2*Math.sin(L*6+se),.72+.34*Math.sin(L*(7+se*.7)+se*2)+(se===2||se===3?.35:0),1),N.rotation.z=Math.sin(L*5+se*1.7)*.16}),E.emissiveIntensity=1.2+j*.7,A.intensity=(5+re*8)*j,C.intensity=re*15,ct.emissiveIntensity=.3+re*4,K.intensity=11*(1-re*.74);const _e=7+J*12.5;st.rotation.z=-(_e/12)*Math.PI*2,vt.rotation.z=-(_e%1)*Math.PI*2,Ue.rotation.x=Math.sin(L*1.5)*.055*Z}}}function I3(t,e){const n=pm(t,70,60);n.repeat.set(3,3);const i=c3(t,71),r=vl(t,72),s=(O,Y=.9)=>new tt({color:O,map:n,bumpMap:n,bumpScale:1,roughness:Y,envMapIntensity:.4}),o=s(11126493),a=s(4151420),l=s(16052196),u=s(6111019,.6),c=new tt({color:15775632,map:i,roughness:.58,envMapIntensity:.4}),h=new tt({color:10907463,map:r,bumpMap:r,bumpScale:2,roughness:.95,envMapIntensity:.3}),d=new tt({color:11566165,map:r,bumpMap:r,bumpScale:2,roughness:.95,envMapIntensity:.3}),p=new tt({color:16184042,map:i,roughness:.3}),g=new tt({color:3033694,map:i,roughness:.2}),x=new tt({color:11888463,map:i,roughness:.6}),v=new St;v.position.set(kr.x,0,kr.z),v.rotation.y=kr.yaw;const f=(O,Y,he,ce=0,W=0,ae=0)=>{const pe=new qe(O,Y);return pe.position.set(ce,W,ae),pe.castShadow=!0,pe.receiveShadow=!0,he.add(pe),pe};for(const O of[-1,1])f(new ut(.105,.085,.86,16),a,v,O*.105,.5,0).rotation.z=O*.03,f(new rt(.1,14,8,0,Math.PI*2,0,Math.PI/2).scale(.85,.95,1.6),u,v,O*.125,0,.05);const m=new St;m.position.y=.92,v.add(m),f(new Oo([[1e-4,-.06],[.185,-.05],[.198,.02],[.186,.16],[.21,.36],[.215,.46],[.17,.56],[.07,.61],[1e-4,.615]].map(([O,Y])=>new Xe(O,Y)),28).scale(1,1,.68),o,m),f(new ut(.193,.193,.045,28).scale(1,1,.69),u,m,0,.015,0),f(new rt(.02,10,8).scale(1.3,1,.5),p,m,0,.015,.135),f(new is(.066,.17,3).rotateX(Math.PI).scale(1,1,.3),l,m,0,.49,.128).rotation.x=-.32;for(const O of[-1,1])f(new zi(.1,.055,.016),o,m,O*.062,.565,.103).rotation.set(-.5,O*.35,O*.75),f(new zi(.1,.1,.012),o,m,O*.1,.34,.141).rotation.set(-.04,O*.3,0);for(let O=0;O<4;O+=1)f(new rt(.0085,8,6),p,m,0,.09+O*.09,.133+O*.004);const y=new St;y.position.set(0,.6,0),m.add(y),f(new ut(.056,.062,.12,16),c,y,0,.03,0);const M=new St;M.position.y=.19,y.add(M),f(new rt(.124,36,28).scale(.86,1.14,.98),c,M),f(new fr(.0125,.048,6,14).rotateX(-.3),c,M,0,.01,.1235),f(new rt(.02,18,12).scale(1,.82,1),c,M,0,-.022,.133);for(const O of[-1,1])f(new rt(.0115,12,8).scale(1,.8,1),c,M,O*.0155,-.0245,.1265),f(new rt(.034,18,12).scale(1,.72,.5),c,M,O*.052,-.02,.0955);const E=[],w=[];for(const O of[-1,1]){const Y=new St;Y.position.set(O*.042,.03,.1),Y.rotation.y=O*.24,M.add(Y),f(new rt(.0195,20,14).scale(1.12,.86,.8),p,Y),w.push(f(new rt(.0105,16,10).scale(1,1,.4),g,Y,-O*.0015,-.001,.0134)),f(new rt(.0032,8,6),p,Y,.0035,.0035,.0172),E.push(f(new rt(.0208,20,12,0,Math.PI*2,0,Math.PI*.42).scale(1.13,.9,.84),c,Y)),f(new fr(.0062,.036,4,10).rotateZ(Math.PI/2-O*.2),h,M,O*.045,.068,.1085).rotation.y=O*.35}const _=Bn(8),S=(O,Y)=>Wn(Array.from({length:O},(he,ce)=>{const[W,ae,pe,ve]=Y(ce),xe=new qo(ve,1),Le=xe.attributes.position;for(let We=0;We<Le.count;We+=1){const fe=1+.1*Math.sin(Le.getX(We)*160+ce)*Math.sin(Le.getY(We)*160+ce*2);Le.setXYZ(We,Le.getX(We)*fe,Le.getY(We)*fe,Le.getZ(We)*fe)}return xe.computeVertexNormals(),xe.translate(W,ae,pe)}));f(S(300,O=>{const Y=1-O/299*1.72,he=O*2.39996,ce=Math.sqrt(Math.max(0,1-Y*Y)),W=Math.cos(he)*ce,ae=Math.sin(he)*ce,pe=ae>.2&&Y<.42&&Math.abs(W)<.74,ve=pe?.05:.187+_()*.02;return[W*ve*1.02,.075+Y*ve,-.036+ae*ve*(pe?.2:.95),pe?.03:.034+_()*.012]}),h,M),f(new rt(.18,20,16).scale(1,1,.72),h,M,0,.09,-.075);const R=new St;M.add(R),f(S(96,O=>{const he=(O/95-.5)*2.9,ce=O%4,W=Math.cos(he)*.052;return[Math.sin(he)*(.1-ce*.005),-.034-W-ce*.017*Math.cos(he),Math.cos(he)*(.114-ce*.012)-.002,.0165+_()*.006]}),d,R);for(const O of[-1,1])f(new fr(.012,.042,4,10).rotateZ(Math.PI/2+O*.42),d,M,O*.025,-.046,.123);f(new wo(.03,.0062,8,16,2.1).rotateZ(-Math.PI/2-1.05),x,R,0,-.037,.123);const T=O=>{const Y=new St;Y.position.set(O*.2,.5,0),Y.rotation.order="ZXY",m.add(Y),f(new rt(.075,14,10),o,Y),f(new ut(.066,.055,.29,14),o,Y,0,-.14,0);const he=new St;he.position.y=-.28,Y.add(he),f(new rt(.056,12,8),o,he),f(new ut(.06,.06,.055,14),o,he,0,-.05,0),f(new ut(.043,.03,.23,12),c,he,0,-.14,0);const ce=new St;ce.position.y=-.275,he.add(ce),f(new rt(.043,14,10).scale(.8,1.05,.6),c,ce);for(let W=0;W<4;W+=1)f(new fr(.0095,.04,3,8),c,ce,-.024+W*.016,-.052,.012).rotation.x=-.5;return{shoulder:Y,elbow:he,hand:ce}},P=T(-1),I=T(1);e.group.rotation.set(.5,0,0),e.group.position.set(-.05,-.2,.03),e.tip.color.set(4156218),P.hand.add(e.group);const B=new St;f(new ut(.19,.19,.01,28).scale(1.25,1,.85),new tt({map:Jr(t,73,[206,160,108],[130,90,56],4),roughness:.5}),B),Bo.forEach((O,Y)=>{const he=new tt({map:i,roughness:.3});he.color.setRGB(O.r,O.g,O.b,Wt);const ce=.3+Y*.52;f(new rt(.021,10,8).scale(1.2,.5,1),he,B,Math.cos(ce)*.18,.008,Math.sin(ce)*.115)}),B.position.set(.05,-.05,.12),I.hand.add(B);const D=new k;let $=0,ee=0,V=0,X=2,H=0;return{group:v,update(O,{clock:Y,talking:he,waving:ce,guest:W}){const ae=1-Math.exp(-O*3.2);V+=((he||ce?1:0)-V)*ae,H+=((ce?1:0)-H)*ae,m.rotation.z=Math.sin(Y*.7)*.012,m.scale.y=1+Math.sin(Y*1.7)*.004,D.copy(W),v.worldToLocal(D);const pe=Math.max(-1.25,Math.min(1.25,Math.atan2(D.x,D.z))),ve=-.72*(1-V)+pe*V;$+=(ve-$)*ae,ee+=((he?Math.sin(Y*3.1)*.05:.1)-.02-ee)*ae,y.rotation.y=$*.55,M.rotation.y=$*.5,M.rotation.x=ee,M.rotation.z=Math.sin(Y*.5)*.03+V*.05,m.rotation.y=-.22*(1-V)+.05*V,R.position.y=he?-Math.max(0,Math.sin(Y*11)*Math.sin(Y*4.3))*.011:0,X-=O,X<-.13&&(X=1.8+Math.random()*3.6);const xe=X<0;for(const we of E)we.rotation.x=xe?1.15:.3;for(const we of w)we.visible=!xe;const Le=1-V*.75,We=Math.sin(Y*5.2)*.045*Math.max(0,Math.sin(Y*.55+.4))*Le,fe=Math.sin(Y*.9)*.16*Le;P.shoulder.rotation.set(-.5+We,0,-.78+fe*.5),P.elbow.rotation.set(-.72+We*2,0,-.34+fe),I.shoulder.rotation.set(-.42*(1-H)-.3*H,0,.14*(1-H)+2.35*H),I.elbow.rotation.set(-1.12*(1-H),0,H*(.35+Math.sin(Y*6)*.3)),I.hand.rotation.set(1.5*(1-H),0,0),B.visible=H<.3}}}const sr=[{kind:"tree",name:"Fan brush",paints:"trees",short:"Trees"},{kind:"cloud",name:"Big round brush",paints:"clouds",short:"Clouds"},{kind:"mountain",name:"Palette knife",paints:"mountains",short:"Mountain"},{kind:"cabin",name:"Liner brush",paints:"a little cabin",short:"Cabin"},{kind:"flowers",name:"Filbert brush",paints:"flowers",short:"Flowers"}];function D3(t){const e=Jr(t,15,[214,170,112],[130,88,52],4),n=pm(t,19,48),i=new tt({color:13225168,map:n,metalness:.85,roughness:.32}),r=[10242612,14266986,4010280,3495247,6965894].map(a=>new tt({color:a,map:e,roughness:.42})),s=(a,l)=>new Oo([[a*.8,0],[a*1.35,.03],[a*1.1,.08],[a*.62,.17],[a*.4,.24],[1e-4,.245]].map(([u,c])=>new Xe(u,c+l)),12),o=(a,l)=>{if(a===0){const u=new ut(.012,.047,.055,22,3).scale(1,1,.2),c=u.attributes.position;for(let h=0;h<c.count;h+=1){const d=c.getX(h);c.getY(h)<-.02&&c.setY(h,c.getY(h)+d*d*9+.004*Math.sin(d*900))}return u.computeVertexNormals(),[new qe(u.translate(0,.0275,0),l),new qe(new ut(.008,.012,.045,12).translate(0,.077,0),i)]}if(a===1)return[new qe(new rt(.026,16,12).scale(1,1.35,1).translate(0,.034,0),l),new qe(new ut(.014,.021,.05,14).translate(0,.082,0),i)];if(a===2){const u=new ut(.02,.002,.085,4,1).scale(1,1,.09).translate(0,.0425,0),c=new ut(.013,.003,.05,4,1).scale(1,1,.2).translate(0,.028,0);return[new qe(u,i),new qe(c,l),new qe(new ut(.004,.004,.03,8).translate(0,.095,0),i)]}return a===3?[new qe(new ut(.0055,8e-4,.05,10).translate(0,.025,0),l),new qe(new ut(.005,.006,.05,10).translate(0,.075,0),i)]:[new qe(new rt(.018,14,10).scale(1,1.75,.42).translate(0,.031,0),l),new qe(new ut(.009,.014,.05,12).scale(1,1,.7).translate(0,.08,0),i)]};return()=>sr.map((a,l)=>{const u=new tt({color:14206884,map:n,bumpMap:n,roughness:.7}),c=new St;for(const h of o(l,u))c.add(h);c.add(new qe(s(l===1?.013:l===3?.006:.009,.1),r[l]));for(const h of c.children)h.castShadow=!0;return{group:c,tip:u}})}const eM={welcome:["Hello, friend. Come on in. The light is lovely this morning, and that canvas is all yours."],back:["Good to see you again. Same window, brand new day. What shall we put out there?","There you are. I hung your last one up. Shall we make it some company?"],dip:["A little paint goes a long way. Add another colour if you feel like it.","That is a fine colour to start with. Now find a spot on the canvas that wants it."],mixed:["Look at that. You made a colour nobody has used before.","Two colours sat down together and got along. That is all mixing is.","I would hang a whole wall in that colour."],spruce:["There he is. An evergreen, standing up straight in your valley.","A tree gets lonely. Give him a neighbour whenever you like.","Hold the brush there a little longer and he grows up tall."],maple:["Oh, that one has autumn in it already. Warm paint makes a round, leafy tree.","I can almost hear the leaves on that one."],birch:["A pale birch. Those are the trees that catch the light first.","Soft and silvery. He looks shy. I like him."],cloud:["Clouds have the easiest job in the world. They just float along.","Let that one drift. It knows where it is going.","Big, soft and in no hurry. Just like the afternoon."],mountain:["Now that is a mountain. He has been waiting out there all night for you.","Every valley likes something big to lean on."],cabin:["Somebody lives there now. Look, they have lit the stove.","A small house and a warm window. That is plenty."],flowers:["Flowers do not need a reason. Put them anywhere.","The meadow is wearing its good clothes today."],afloat:["Out on the water? Then it gets an island. There are no mistakes here."],misty:["No paint on the brush, so you made mist. I call that a discovery.","Pale as morning. Leave it. It is lovely."],wash:["Swish it round, shake it off. A clean brush is a new idea.","Best part of the job, that.","All clean. Now it can be any colour in the world."],squirrel:["We have company on the sill. There are acorns in the bowl, if you have a minute.","Look who is back at the window."],fed:["You have made a friend for life.","Listen to that. Happiest sound in the cabin.","He will tell all the others about you."],deer:["Hush a moment. A deer has come out to see your trees."],sit:["Good idea. Put your feet up and let the day go by."],hello:["It is good to have somebody to paint with.","You are doing fine. Better than fine.","If your arm gets tired, that chair by the window is a good one.","I start in one corner and see where it wants to go. No plan at all.","Yellow in the blue makes green. White in anything makes morning."],quiet:["Take all the time you like. The valley is not going anywhere.","Sometimes I just stand here and look. That counts as painting.","There is no wrong place to put a tree.","If it surprises you, keep it.","You can walk out among them, you know. The door is open.","Try a bit of white in that. See how soft it goes.","Your painting is your own country. You decide who lives there."],outside:["Go on, have a walk. You made all this."],noon:["Half the day still to come. No rush at all."],late:["The light is going gold. Good time for one more thing."],sunset:["There goes the sun. Let us find a place on the wall for that painting."],hang:["Look at that. Somebody ought to be proud, and I think it is both of us."],blank:["A quiet sky and an empty meadow. That is a painting too."]},Og=new Map;function N3(t,e=0){const n=Og.get(t)??e;Og.set(t,n+1);const i=eM[t];return i[n%i.length]}const U3=t=>eM[t].length;class F3{constructor(e){this.most=e,this.live=[],this.geometry=new en,this.uniforms={uScale:{value:500}},this.position=new an(new Float32Array(e*3),3),this.tint=new an(new Float32Array(e*4),4),this.size=new an(new Float32Array(e),1),this.geometry.setAttribute("position",this.position),this.geometry.setAttribute("tint",this.tint),this.geometry.setAttribute("size",this.size);const n=new En({uniforms:this.uniforms,transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 tint; attribute float size; uniform float uScale; varying vec4 vTint; void main() { vTint = tint; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_PointSize = min(220.0, size * uScale / max(0.1, -p.z)); gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec4 vTint; void main() { float d = length(gl_PointCoord - 0.5) * 2.0; float a = smoothstep(1.0, 0.1, d) * vTint.a; if (a < 0.004) discard; gl_FragColor = vec4(vTint.rgb, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});this.points=new GS(this.geometry,n),this.points.frustumCulled=!1,this.points.renderOrder=5}add(e){this.live.length>=this.most&&this.live.shift(),this.live.push({vx:0,vy:0,vz:0,grow:0,alpha:1,fall:0,wander:0,...e,age:0})}clear(){this.live.length=0}update(e,n,i){this.uniforms.uScale.value=n/(2*Math.tan(i*Math.PI/360));let r=0;for(let s=0;s<this.live.length;s+=1){const o=this.live[s];if(o.age+=e,o.age>=o.life)continue;o.vy-=o.fall*e,o.wander>0&&(o.vx+=(Math.random()-.5)*o.wander*e,o.vy+=(Math.random()-.5)*o.wander*e,o.vz+=(Math.random()-.5)*o.wander*e),o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e;const a=o.age/o.life,l=Math.min(1,a*6)*Math.min(1,(1-a)*2.5);this.position.setXYZ(r,o.x,o.y,o.z),this.tint.setXYZW(r,o.r,o.g,o.b,o.alpha*l),this.size.setX(r,o.size+o.grow*o.age),this.live[r]=o,r+=1}this.live.length=r,this.geometry.setDrawRange(0,r),this.position.needsUpdate=!0,this.tint.needsUpdate=!0,this.size.needsUpdate=!0}}const Qs='ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',ga="#fbf3e2",zg="rgba(30, 21, 14, 0.74)",tM=Math.PI*2;function Kf(t,e,n,i,r,s){t.beginPath(),t.roundRect(e,n,i,r,s),t.fill()}function du(t,e,n,i,r){t.beginPath(),t.arc(e,n,i,-Math.PI/2,-Math.PI/2+tM*r),t.stroke()}function Zf(t,e,n){if(t.measureText(e).width<=n)return e;let i=e;for(;i.length>3&&t.measureText(`${i}...`).width>n;)i=i.slice(0,-1);return`${i.trimEnd()}...`}function O3(t){var e;(e=t.getContext("2d"))==null||e.clearRect(0,0,t.width,t.height)}function z3(t,e,n){const i=t.getContext("2d");if(!i)return;const{width:r,height:s,free:o,shape:a}=e;if(i.clearRect(0,0,r,s),n.dim>0&&(i.fillStyle=`rgba(16, 11, 8, ${n.dim.toFixed(3)})`,i.fillRect(0,0,r,s),n.dim>.6))return;const l=a==="wide"?20:12,u=o.right-o.left-l*2,c=o.bottom-o.top,h=Math.min(214,u),d=52;let p=o.top;if(n.brush&&c>d+70&&u>150){const g=a==="wide"?o.right-l-h:o.left+l,x=o.top+(a==="wide"?l:8);p=x+d,i.fillStyle=zg,Kf(i,g,x,h,d,14);const v=g+27,f=x+d/2;i.fillStyle=ai(n.brush.colour),i.beginPath(),i.arc(v,f,14,0,tM),i.fill(),i.lineWidth=3,i.strokeStyle="rgba(251, 243, 226, 0.24)",du(i,v,f,18.5,1),n.brush.load>.01&&(i.strokeStyle=ga,du(i,v,f,18.5,Math.min(1,n.brush.load))),i.textAlign="left",i.textBaseline="middle",i.fillStyle=ga,i.font=`600 15px ${Qs}`,i.fillText(Zf(i,n.brush.name,h-66),g+54,f-9),i.font=`400 13px ${Qs}`,i.fillText(Zf(i,n.brush.paint,h-66),g+54,f+10)}if(n.growing!==null&&(i.lineWidth=4,i.lineCap="round",i.strokeStyle="rgba(30, 21, 14, 0.5)",du(i,r/2,s/2,26,1),i.strokeStyle=ga,du(i,r/2,s/2,26,Math.max(.03,n.growing))),n.prompt){i.font=`600 13px ${Qs}`;const g=Math.max(26,i.measureText(n.prompt.key).width+14);i.font=`500 15px ${Qs}`;const x=Zf(i,n.prompt.text,Math.max(60,u-g-34)),v=g+i.measureText(x).width+28,f=36,m=Math.min(o.right-l-v/2,Math.max(o.left+l+v/2,r/2)),y=Math.min(o.bottom-f-6,n.low?o.bottom:Math.max(p+8,s/2+42));if(y>p&&y+f<=o.bottom){const M=m-v/2;i.fillStyle=zg,Kf(i,M,y,v,f,18),i.fillStyle=ga,Kf(i,M+6,y+6,g,f-12,12),i.fillStyle="#2a1d13",i.font=`600 13px ${Qs}`,i.textAlign="center",i.textBaseline="middle",i.fillText(n.prompt.key,M+6+g/2,y+f/2+.5),i.fillStyle=ga,i.font=`500 15px ${Qs}`,i.textAlign="left",i.fillText(x,M+g+14,y+f/2+.5)}}}const Js=(t,e,n,i,r,s,o,a)=>({t,zenith:new ze(e),middle:new ze(n),horizon:new ze(i),sun:new ze(r),bright:s,ambient:o,lamp:a}),hu=[Js(0,3111636,9225454,16507839,16768168,2.9,1.05,.25),Js(.16,2060242,7649518,13625846,16772299,3.5,1.2,0),Js(.5,1532872,6466794,12772600,16774368,3.7,1.25,0),Js(.72,2385596,9419744,16769192,16766092,3.6,1.15,.1),Js(.88,3166372,15769988,16757586,16752714,3.2,1.05,.55),Js(1,2830206,14178428,16747068,16741428,2.4,.95,1)];function k3(t,e){const n={uZenith:{value:new ze},uMiddle:{value:new ze},uHorizon:{value:new ze},uSun:{value:new ze},uDirection:{value:new k(0,1,0)},uTime:{value:0},uLate:{value:0}},i=new En({uniforms:n,side:Tn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform vec3 uZenith; uniform vec3 uMiddle; uniform vec3 uHorizon; uniform vec3 uSun; uniform vec3 uDirection; uniform float uTime; uniform float uLate;
      varying vec3 vDir;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) { vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }
      float fbm(vec2 p) { float v = 0.0; float a = 0.5; for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.1 + 3.7; a *= 0.5; } return v; }
      void main() {
        vec3 d = normalize(vDir);
        float up = clamp(d.y, 0.0, 1.0);
        vec3 c = mix(mix(uHorizon, uMiddle, smoothstep(0.0, 0.2, up)), uZenith, smoothstep(0.12, 0.8, up)) * 1.3;
        float toSun = max(0.0, dot(d, uDirection));
        c += uSun * (pow(toSun, 6.0) * 0.16 + pow(toSun, 48.0) * 0.3);
        // High thin streaks that take the colour of the sun late in the day.
        vec2 p = d.xz / (d.y + 0.22);
        float streak = smoothstep(0.5, 0.85, fbm(vec2(p.x * 0.9 + uTime * 0.004, p.y * 3.2)));
        c = mix(c, mix(vec3(1.0), uSun * 1.25, 0.25 + uLate * 0.75), streak * smoothstep(0.02, 0.2, d.y) * (0.22 + uLate * 0.42));
        c += uSun * smoothstep(0.99915, 0.9995, toSun) * 5.0;
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),r=new qe(new rt(1e3,40,24),i);r.frustumCulled=!1,r.renderOrder=-10,e.add(r);const s=new rm(16777215,.00165);e.fog=s;const o=new kh(16777215,3);o.castShadow=!0;const a=t.quality==="high"?4096:2048;o.shadow.mapSize.set(a,a),o.shadow.camera.left=-34,o.shadow.camera.right=34,o.shadow.camera.top=34,o.shadow.camera.bottom=-34,o.shadow.camera.near=1,o.shadow.camera.far=170,o.shadow.bias=-4e-4,o.shadow.normalBias=.035,e.add(o,o.target);const l=new Dx(16777215,7168064,1);e.add(l);const u={zenith:new ze,horizon:new ze,sun:new ze,bright:1,ambient:1,lamp:0},c=new k,h=new k;return{light:u,sunDirection:c,set(d,p,g){let x=0;for(;x<hu.length-2&&d>hu[x+1].t;)x+=1;const v=hu[x],f=hu[x+1],m=Math.min(1,Math.max(0,(d-v.t)/(f.t-v.t)));u.zenith.copy(v.zenith).lerp(f.zenith,m),u.horizon.copy(v.horizon).lerp(f.horizon,m),u.sun.copy(v.sun).lerp(f.sun,m),u.bright=v.bright+(f.bright-v.bright)*m,u.ambient=v.ambient+(f.ambient-v.ambient)*m,u.lamp=v.lamp+(f.lamp-v.lamp)*m;const y=(38+d*136.5)*Math.PI/180;c.set(.5-d*.34,Math.sin(y),Math.cos(y)).normalize(),n.uZenith.value.copy(u.zenith),n.uMiddle.value.copy(v.middle).lerp(f.middle,m),n.uHorizon.value.copy(u.horizon),n.uSun.value.copy(u.sun),n.uDirection.value.copy(c),n.uTime.value=p,n.uLate.value=Math.max(0,(d-.68)/.32),r.position.copy(g),s.color.copy(u.horizon).lerp(n.uMiddle.value,.45),o.color.copy(u.sun),o.intensity=u.bright,l.color.copy(u.zenith).lerp(u.horizon,.5),l.intensity=u.ambient,h.set(Math.round(g.x/8)*8,-1,Math.min(-10,Math.round((g.z-12)/8)*8)),o.target.position.copy(h),o.position.copy(h).addScaledVector(c,90)}}}const js=[.1,.32,.54,.74,.9],B3=42;function H3(t,e){const n=vl(t,120),i=new tt({color:11887919,map:n,bumpMap:n,bumpScale:1.5,roughness:.95}),r=new tt({color:15916996,map:n,roughness:.95}),s=new tt({color:1511694,map:n,roughness:.2}),o=new tt({color:12618309,map:n,roughness:.6}),a=new St,l=(M,E,w,_,S,R)=>{const T=new qe(M,E);return T.position.set(_,S,R),T.castShadow=!0,w.add(T),T},u=new St;a.add(u),l(new rt(.055,18,14).scale(.9,1.25,1),i,u,0,.066,0),l(new rt(.042,14,12).scale(.85,1.3,.7),r,u,0,.066,.026);for(const M of[-1,1])l(new rt(.03,12,8).scale(.7,1.1,1.2),i,u,M*.042,.034,.014),l(new rt(.014,10,6).scale(1,.6,2),i,u,M*.034,.008,.042);const c=new St;c.position.set(0,.148,.026),u.add(c),l(new rt(.038,18,14).scale(.92,.92,1.1),i,c,0,0,0),l(new rt(.02,12,8).scale(1,.8,1.1),r,c,0,-.012,.03),l(new rt(.0055,8,6),s,c,0,-.004,.052);for(const M of[-1,1])l(new rt(.0078,10,8),s,c,M*.025,.009,.026),l(new is(.011,.036,8),i,c,M*.02,.043,-.006).rotation.z=-M*.22;const h=new St;h.position.set(0,.092,.05),u.add(h);for(const M of[-1,1])l(new fr(.0085,.034,4,8).rotateX(1.1),i,h,M*.018,0,0);const d=l(new rt(.015,10,8).scale(1,1.3,1),o,h,0,.006,.024),p=new St;p.position.set(0,.03,-.045),u.add(p);const g=[[0,0,0,.018],[0,.03,-.038,.027],[0,.08,-.052,.035],[0,.135,-.046,.039],[0,.185,-.042,.036],[0,.222,-.062,.026],[0,.236,-.088,.013]];for(let M=0;M<24;M+=1){const E=M/23*(g.length-1),w=Math.min(g.length-2,Math.floor(E)),_=E-w,S=[0,1,2,3].map(R=>g[w][R]+(g[w+1][R]-g[w][R])*_);l(new rt(S[3],12,9).scale(.82,1,1),i,p,S[0],S[1],S[2])}a.scale.setScalar(1.35),a.visible=!1,e.add(a);const x=new k(Zs.x,Zs.y+.12,Zs.z);let v="away",f=0,m=0,y=!1;return{get mood(){return v},at:x,reset(){v="away",f=0,m=0,y=!1,a.visible=!1},feed(){v="eating",f=0,y=!0},update(M,E,w){if(f+=M,v==="away"&&m<js.length&&w>=js[m]&&(m+=1,v="coming",f=0,y=!1),v==="coming"&&f>2.2&&(v="waiting",f=0),v==="eating"&&f>5&&(v=m>=js.length?"asleep":"leaving",f=0),v==="waiting"&&(f>B3||m<js.length&&w>js[m]-.04)&&(v="leaving",f=0),v==="waiting"&&m>=js.length&&f>14&&(v="asleep",f=0),v==="leaving"&&f>2.2&&(v="away",f=0),a.visible=v!=="away",!a.visible)return v;const _=v==="coming"?1-f/2.2:v==="leaving"?f/2.2:0,S=_>0?Math.abs(Math.sin(f*7.2))*.07:0;a.position.set(Zs.x+_*.5,Zs.y+S-Math.max(0,_-.6)*.9,Zs.z-_*1.5),a.rotation.y=v==="coming"?.1:v==="leaving"?Math.PI-.3:-.35+Math.sin(E*.4)*.25;const R=v==="asleep";return u.scale.y+=((R?.62:1+Math.sin(E*5)*.012)-u.scale.y)*Math.min(1,M*3),c.rotation.set(R?.8:v==="eating"?.25+Math.sin(E*22)*.05:Math.sin(E*1.3)*.12,R?.5:Math.sin(E*.9)*Math.sin(E*.37)*.7,0),h.position.y=v==="eating"?.112:.092,d.visible=v==="eating",d.scale.setScalar(v==="eating"?Math.max(.2,1-f/5.5):1),p.rotation.x=R?.9:(y?.12:.05)*Math.sin(E*3.4)+Math.sin(E*.8)*.06,v}}}function nM(t,e){const n=t.index?t.toNonIndexed():t,i=n.attributes.position,r=new Float32Array(i.count*3);for(let s=0;s<i.count;s+=1)r.fill(e(i.getX(s),i.getY(s),i.getZ(s)),s*3,s*3+3);return n.setAttribute("color",new an(r,3)),n}function Yh(t,e,n){const i=Bn(9),r=[];for(let s=0;s<t;s+=1){const o=s/(t-1),a=.26*Math.pow(1-o,.82)+.022,l=1.8/t*(1-o*.35),u=new is(a,l,e,n,!0),c=u.attributes.position,h=i()*3;for(let d=0;d<c.count;d+=1){const p=c.getX(d),g=c.getY(d),x=c.getZ(d),v=.5-g/l,f=Math.atan2(x,p),m=1+v*(.24*Math.sin(f*9+h)+.12*Math.sin(f*5+h*2));c.setXYZ(d,p*m,g-v*v*.045*(1+.6*Math.sin(f*9+h)),x*m)}u.translate(0,.14+o*.78+l*.5,0),u.computeVertexNormals(),r.push(nM(u,(d,p,g)=>.42+.62*Math.min(1,Math.hypot(d,g)/a)+p*.12))}return Wn(r)}const iM={value:0};function Ta(t,e){return t.onBeforeCompile=n=>{n.uniforms.uBreeze=iM,n.vertexShader=`uniform float uBreeze;
${n.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
        float swayPhase = instanceMatrix[3].x * 0.35 + instanceMatrix[3].z * 0.22;
        float swayUp = position.y * position.y * ${e.toFixed(4)};
        transformed.x += (sin(uBreeze * 1.3 + swayPhase) + 0.4 * sin(uBreeze * 3.1 + swayPhase * 2.0)) * swayUp;
        transformed.z += cos(uBreeze * 1.1 + swayPhase) * swayUp * 0.5;
      #endif`)},t}function G3(t,e){const n=t.quality,i=Bn(2024),r=n==="low"?90:150,s=n==="low"?110:180,o=new rs(1,1,r,s),a=o.attributes.position,l=o.attributes.uv,u=new Float32Array(a.count*3),c=new ze(8825662),h=new ze(11773526),d=new ze(5210688),p=new ze(5601626),g=new ze(12166524),x=new ze;for(let ce=0;ce<a.count;ce+=1){const W=a.getX(ce)*2,ae=.5+a.getY(ce),pe=W*60+W*W*W*330,ve=32-ae*118-ae*ae*ae*400;a.setXYZ(ce,pe,vi(pe,ve),ve),l.setXY(ce,pe/13+ve*.012,ve/13-pe*.009);const xe=.5+.28*Math.sin(pe*.09+ve*.05)+.25*Math.sin(ve*.13-pe*.06+2);x.copy(c).lerp(h,Sn(.45,1,xe)*.6).lerp(d,Sn(.45,0,xe)*.6),x.lerp(p,Sn(90,260,-ve)*.75),x.lerp(g,Sn(1.16,1,Ho(pe,ve))*.8),u[ce*3]=x.r,u[ce*3+1]=x.g,u[ce*3+2]=x.b}o.setAttribute("color",new an(u,3)),o.computeVertexNormals();const v=za(t,12),f=new qe(o,new tt({map:v,bumpMap:v,bumpScale:.6,vertexColors:!0,roughness:.96,envMapIntensity:.35}));f.receiveShadow=!0,e.add(f);const m=f3(t,5);m.repeat.set(7,5);const y=new tt({color:2062509,roughness:.16,metalness:.1,normalMap:m,envMapIntensity:1});y.normalScale.set(.35,.35);const M=new qe(new Fo(1,64).rotateX(-Math.PI/2),y);M.scale.set(Zt.rx*1.2,1,Zt.rd*1.2),M.position.set(Zt.x,Zt.level,-90),M.receiveShadow=!0,e.add(M);const E=[];for(let ce=0;ce<7;ce+=1){const W=new rs(.075,1,1,1).translate(0,.5,0),ae=W.attributes.position;for(let pe=0;pe<ae.count;pe+=1){const ve=ae.getY(pe);ae.setX(pe,ae.getX(pe)*(1-ve*.85)),ae.setZ(pe,ve*ve*.35)}W.scale(1,.6+i()*.5,1).rotateY(ce/7*Math.PI*2).translate(Math.cos(ce*2.4)*.16,0,Math.sin(ce*2.4)*.16),E.push(W)}const w=Wn(E),_=Array.from(w.index?w.index.array:[]),S=[];for(let ce=0;ce<_.length;ce+=3)S.push(_[ce],_[ce+2],_[ce+1]);w.setIndex([..._,...S]);const R=w.attributes.normal;for(let ce=0;ce<R.count;ce+=1)R.setXYZ(ce,0,1,0);const T=vl(t,8),P=n==="high"?6500:n==="medium"?3600:1100,I=new zr(w,Ta(new tt({map:T,roughness:.9,envMapIntensity:.3}),.09),P),B=new At,D=new Si,$=new k(0,1,0);let ee=0;for(let ce=0;ce<P*3&&ee<P;ce+=1){const W=6.6+Math.pow(i(),1.6)*62,ae=(i()-.5)*(26+W*1.35);if(Ho(ae,-W)<1.08)continue;const pe=(.24+i()*.3)*(1+W*.012);B.compose(new k(ae,vi(ae,-W)-.03,-W),D.setFromAxisAngle($,i()*6.28),new k(1,pe,1)),I.setMatrixAt(ee,B),x.copy(c).lerp(i()>.5?h:d,i()*.7).multiplyScalar(1.35),I.setColorAt(ee,x),ee+=1}I.count=ee,I.receiveShadow=!0,I.frustumCulled=!1,e.add(I);const V=new qo(1,3),X=V.attributes.position;for(let ce=0;ce<X.count;ce+=1){const W=X.getX(ce),ae=X.getY(ce),pe=X.getZ(ce),ve=1+.16*Math.sin(W*4+1)*Math.cos(pe*3.4)+.12*Math.sin(ae*5+W*3);X.setXYZ(ce,W*ve,ae*ve*.66,pe*ve)}V.computeVertexNormals();const H=Kx(t,77),O=new zr(V,new tt({map:za(t,60),bumpMap:H,bumpScale:.6,color:10327690,roughness:.9}),46);for(let ce=0;ce<46;ce+=1){let W=0,ae=0;if(ce<26){const ve=ce/26*Math.PI*2;W=Zt.x+Math.cos(ve)*Zt.rx*(1.05+i()*.16),ae=-90+Math.sin(ve)*Zt.rd*(1.05+i()*.2)}else W=(i()>.5?1:-1)*(6+i()*26),ae=-10-i()*50;const pe=.35+i()*1;B.compose(new k(W,vi(W,ae)+pe*.1,ae),D.setFromAxisAngle($,i()*6.28),new k(pe,pe*(.7+i()*.5),pe)),O.setMatrixAt(ce,B)}O.castShadow=!0,O.receiveShadow=!0,e.add(O);const Y=(ce,W)=>{const ae=new zr(ce?Yh(8,13,2):Yh(5,9,1),new tt({map:T,color:ce?5208648:5535834,vertexColors:!0,side:Vn,roughness:1,envMapIntensity:.3}),W);for(let pe=0;pe<W;pe+=1){const ve=ce?-14-i()*18:150+i()*180,xe=(i()>.5?1:-1)*(ce?i()*62:40+ve*.16+Math.pow(i(),.8)*ve*.75),Le=ce?8+i()*6:9+i()*9;B.compose(new k(xe,vi(xe,-ve)-.4,-ve),D.setFromAxisAngle($,i()*6.28),new k(Le*.9,Le*(.95+i()*.4),Le*.9)),ae.setMatrixAt(pe,B)}ae.frustumCulled=!1,e.add(ae)};Y(!0,n==="low"?40:90),Y(!1,n==="low"?200:430);const he=new ze(2062509);return{update(ce,W){iM.value=ce,m.offset.set(ce*.006,ce*.011),y.color.copy(he).lerp(W.horizon,.16)}}}const no={tree:90,cloud:18,mountain:8,cabin:8,flowers:40},V3=new k(0,1,0),eo=1.7;function kg(t,e){const n=Bn(t),i=[],r=e?9:12;for(let s=0;s<r;s+=1){const o=s/(r-1),a=s*2.4,l=(e?.13:.24)*Math.sin(Math.min(1,o*1.15+.12)*Math.PI)+.02,u=(e?.115:.17)*(.8+n()*.45),c=new qo(u,3),h=c.attributes.position,d=n()*6;for(let g=0;g<h.count;g+=1){const x=h.getX(g)/u,v=h.getY(g)/u,f=h.getZ(g)/u,m=1+.13*Math.sin(x*6+d)*Math.sin(v*7+d)+.1*Math.sin(f*11+d*2);h.setXYZ(g,x*u*m,v*u*m*.88,f*u*m)}const p=c.attributes.normal;for(let g=0;g<h.count;g+=1){const x=Math.hypot(h.getX(g),h.getY(g),h.getZ(g))||1;p.setXYZ(g,h.getX(g)/x,h.getY(g)/x,h.getZ(g)/x)}c.translate(Math.cos(a)*l,(e?.4:.44)+o*(e?.5:.42),Math.sin(a)*l),i.push(nM(c,(g,x,v)=>.62+Math.max(0,x-.36)*.75+Math.hypot(g,v)*.4))}return Wn(i)}function Qf(t,e,n,i){const r=[new ut(e,t,n,8).translate(0,n/2-.02,0)];if(i)for(let s=0;s<4;s+=1)r.push(new ut(e*.35,e*.6,.32,5).translate(0,.16,0).rotateZ(.75).rotateY(s*1.7).translate(0,n*.55+s*.03,0));return Wn(r)}function W3(t){const i=new ut(1e-4,1,1,84,26,!0),r=i.attributes.position,s=i.attributes.uv;for(let u=0;u<s.count;u+=1)s.setXY(u,s.getX(u)*5,s.getY(u)*1.4+s.getX(u));const o=new Float32Array(r.count*3),a=t.seed*1.7,l=(u,c)=>.5*Math.sin(u*3+a+c*2)+.32*Math.sin(u*7+a*2-c*5)+.2*Math.sin(u*13+a*3+c*9)+.12*Math.sin(u*29+c*23+a);for(let u=0;u<r.count;u+=1){const c=r.getX(u),h=r.getZ(u),d=r.getY(u)+.5,p=1-d,g=Math.atan2(h,c),x=l(g,p),v=Math.pow(p,1.18)*(1+x*.2*Math.min(1,p*4)),f=Math.max(0,d+x*.075*Math.min(1,p*3)*(1-p*.6));r.setXYZ(u,Math.cos(g)*v,f,Math.sin(g)*v);const m=f>.52+x*.17+.06*Math.sin(g*17+a),y=m?{r:.96,g:.97,b:1}:dn(t.colour,{r:.32,g:.36,b:.42},.22),M=m?1:.72+x*.24,E=new ze().setRGB(y.r*M,y.g*M,y.b*M,Wt);o[u*3]=E.r,o[u*3+1]=E.g,o[u*3+2]=E.b}return i.setAttribute("color",new an(o,3)),i.computeVertexNormals(),i}function X3(){const t=[new fr(.22,.62,5,12).rotateX(Math.PI/2).translate(0,.98,0),new fr(.09,.42,4,8).rotateX(.6).translate(0,1.32,.52),new rt(.12,10,8).scale(.8,.85,1.5).translate(0,1.6,.74),new is(.05,.2,6).rotateZ(.9).translate(-.14,1.7,.62),new is(.05,.2,6).rotateZ(-.9).translate(.14,1.7,.62),new rt(.08,8,6).translate(0,1.08,-.55)];for(const[e,n]of[[-.13,.36],[.13,.36],[-.13,-.34],[.13,-.34]])t.push(new ut(.055,.03,.86,6).translate(e,.43,n));return Wn(t.map(e=>e.index?e.toNonIndexed():e))}function Y3(t,e,n){const i=[],r=vl(t,21),s=Jr(t,33,[150,118,88],[70,50,38],14),o=Jr(t,35,[240,236,226],[96,90,84],3),a=(fe,we,Ne,Se)=>{const Ue=new zr(fe,Ta(new tt({map:r,bumpMap:r,bumpScale:.7,vertexColors:!0,roughness:.88,side:Vn,envMapIntensity:.4}),Se),no.tree),Ie=new zr(we,Ta(new tt({map:Ne,bumpMap:Ne,bumpScale:1,roughness:.92,envMapIntensity:.4}),Se),no.tree);for(const me of[Ue,Ie])me.castShadow=!0,me.receiveShadow=!0,me.frustumCulled=!1,me.count=0,e.add(me);return Ue.setColorAt(0,new ze(1,1,1)),{crown:Ue,stem:Ie,used:0}},l={spruce:a(Yh(9,18,3),Qf(.026,.008,.9,!1),s,.018),maple:a(kg(4,!1),Qf(.042,.02,.58,!0),s,.014),birch:a(kg(6,!0),Qf(.022,.011,.7,!0),o,.026)},u=Bn(55),c=[],h=[];for(let fe=0;fe<34;fe+=1){const we=u()*6.28,Ne=Math.sqrt(u())*.5,Se=.55+u()*.45;c.push(new qo(.024+u()*.016,1).scale(1,.62,1).translate(Math.cos(we)*Ne,Se,Math.sin(we)*Ne)),h.push(new is(.008,Se,4).translate(Math.cos(we)*Ne,Se/2,Math.sin(we)*Ne))}const d=new zr(Wn(c),Ta(new tt({map:r,roughness:.75}),.03),no.flowers),p=new zr(Wn(h),Ta(new tt({map:r,color:6261308,roughness:.9}),.03),no.flowers);d.setColorAt(0,new ze(1,1,1));const g=new zr(new rt(1,20,8,0,Math.PI*2,0,Math.PI/2),new tt({map:za(t,90),color:8820556,roughness:.95}),40);for(const fe of[d,p,g])fe.frustumCulled=!1,fe.receiveShadow=!0,fe.castShadow=!0,fe.count=0,e.add(fe);const x=[3,8,14].map(fe=>h3(t,fe)),v=new rs(1,1),f=[],m=za(t,44),y=new tt({map:m,bumpMap:m,bumpScale:2.5,vertexColors:!0,roughness:.92,envMapIntensity:.4}),M=[],E=Jr(t,61,[176,128,84],[86,56,38],9),w=Zx(t,62),_=new tt({map:E,bumpMap:E,bumpScale:3,roughness:.85}),S=new tt({color:4864550,map:r,emissive:16757850,emissiveIntensity:.3,roughness:.4}),R=Wn([...Array.from({length:7},(fe,we)=>new ut(.042,.042,1.06,8).rotateZ(Math.PI/2).translate(0,.04+we*.076,.36)),...Array.from({length:7},(fe,we)=>new ut(.042,.042,1.06,8).rotateZ(Math.PI/2).translate(0,.04+we*.076,-.36)),...Array.from({length:7},(fe,we)=>new ut(.042,.042,.82,8).rotateX(Math.PI/2).translate(.47,.078+we*.076,0)),...Array.from({length:7},(fe,we)=>new ut(.042,.042,.82,8).rotateX(Math.PI/2).translate(-.47,.078+we*.076,0)),new ut(1e-4,.51,.42,4,1).rotateY(Math.PI/4).scale(1.3,1,1).translate(0,.76,0),new zi(.14,.5,.14).translate(.27,.92,-.08)]),T=Wn([1,-1].map(fe=>new zi(1.24,.05,.66).rotateX(fe*.78).translate(0,.78,fe*.235))),P=Wn([[-.28,.41],[.28,.41],[-.28,-.41],[.28,-.41]].map(([fe,we])=>new zi(.17,.17,.02).translate(fe,.32,we))),I=[],B=new en;B.setAttribute("position",new an(new Float32Array([0,0,.16,0,0,-.12,.62,0,-.1,0,0,.16,.62,0,-.1,.44,0,.1]),3)),B.setAttribute("uv",new an(new Float32Array(12),2)),B.computeVertexNormals();const D=new tt({color:3752010,map:r,side:Vn,roughness:.9}),$=Array.from({length:7},(fe,we)=>{const Ne=new St,Se=new qe(B,D),Ue=new qe(B,D);return Ue.scale.x=-1,Ne.add(Se,Ue),Ne.scale.setScalar(1.5),Ne.visible=!1,e.add(Ne),{group:Ne,right:Se,left:Ue,phase:we*.9}}),ee=za(t,91),V=new tt({map:ee,color:11105868,roughness:.95}),X=X3(),H=[[9,27,.6],[11.5,29,-.9],[7.6,31,2.2]].map(([fe,we,Ne],Se)=>{const Ue=new qe(X,V);return Ue.castShadow=!0,Ue.scale.setScalar(Se===2?.62:.95),Ue.position.set(fe,vi(fe,-we),-we),Ue.visible=!1,e.add(Ue),{mesh:Ue,x:fe,d:we,face:Ne,here:0}}),O=new At,Y=new Si,he=new k,ce=new k,W=new ze,ae=new ze;let pe=0;const ve=fe=>{const we=Math.min(1,fe/eo);return we>=1?1:1-Math.pow(1-we,3)*Math.cos(we*5.5)},xe=fe=>{const{place:we,dab:Ne}=fe,Se=Math.max(.02,ve(fe.age));if(Y.setFromAxisAngle(V3,Ne.seed*2.4),he.set(we.x,we.y-.05,we.z),Ne.kind==="tree"){const Ue=we.species==="spruce"?we.wide/we.tall/.5:1;ce.set(we.tall*Se*Ue,we.tall*Se,we.tall*Se*Ue),O.compose(he,Y,ce);const Ie=l[we.species];Ie.crown.setMatrixAt(fe.slot,O),Ie.stem.setMatrixAt(fe.slot,O),Ie.crown.instanceMatrix.needsUpdate=!0,Ie.stem.instanceMatrix.needsUpdate=!0}else ce.set(we.wide*Se,we.tall*Se,we.wide*Se*.8),O.compose(he,Y,ce),d.setMatrixAt(fe.slot,O),p.setMatrixAt(fe.slot,O),d.instanceMatrix.needsUpdate=!0,p.instanceMatrix.needsUpdate=!0},Le=()=>{i.length=0;for(const fe of[l.spruce,l.maple,l.birch])fe.used=0,fe.crown.count=0,fe.stem.count=0;d.count=0,p.count=0,g.count=0;for(const fe of f)e.remove(fe.mesh),fe.material.dispose();for(const fe of M)e.remove(fe.mesh),fe.mesh.geometry.dispose();for(const fe of I)e.remove(fe.group),fe.roof.dispose();f.length=0,M.length=0,I.length=0},We=(fe,we=!1)=>{const Ne=i.filter(Ie=>Ie.dab.kind===fe.kind);if(Ne.length>=no[fe.kind]){const Ie=i.filter(me=>me!==Ne[0]);Le();for(const me of Ie)We(me.dab,!0)}const Se=dm(fe),Ue={dab:fe,place:Se,age:we?eo:0,slot:0};if(i.push(Ue),W.setRGB(fe.colour.r,fe.colour.g,fe.colour.b,Wt),fe.kind==="tree"){const Ie=l[Se.species];Ue.slot=Ie.used,Ie.used+=1,Ie.crown.count=Ie.used,Ie.stem.count=Ie.used,Ie.crown.setColorAt(Ue.slot,W.clone().multiplyScalar(Se.species==="spruce"?2:1.6)),Ie.crown.instanceColor&&(Ie.crown.instanceColor.needsUpdate=!0),xe(Ue)}else if(fe.kind==="flowers")Ue.slot=d.count,d.count+=1,p.count+=1,d.setColorAt(Ue.slot,W.clone().multiplyScalar(1.5)),d.instanceColor&&(d.instanceColor.needsUpdate=!0),xe(Ue);else if(fe.kind==="cloud"){const Ie=new No({map:x[fe.seed%x.length],transparent:!0,depthWrite:!1,fog:!1}),me=new qe(v,Ie);me.position.set(Se.x,Se.y,Se.z),me.scale.set(Se.wide*1.25,Se.tall*1.25,1),me.renderOrder=1,e.add(me),f.push({item:Ue,mesh:me,material:Ie,base:W.clone()})}else if(fe.kind==="mountain"){const Ie=new qe(W3(fe),y);Ie.position.set(Se.x,0,Se.z),e.add(Ie),M.push({item:Ue,mesh:Ie})}else{const Ie=new St,me=new tt({map:w,bumpMap:w,bumpScale:2,roughness:.85});me.color.copy(W).multiplyScalar(2.1);for(const[je,Ke]of[[R,_],[P,S]]){const Qe=new qe(je,Ke);Qe.castShadow=!0,Qe.receiveShadow=!0,Ie.add(Qe)}const Be=new qe(T,me);Be.castShadow=!0,Ie.add(Be),Ie.position.set(Se.x,Se.y,Se.z),Ie.rotation.y=Math.atan2(Dt.x-Se.x,Dt.z-Se.z)+(fe.seed%2===0?.45:-.45),e.add(Ie),I.push({item:Ue,group:Ie,roof:me})}return Se.afloat&&g.count<40&&(O.compose(he.set(Se.x,Zt.level-.25,Se.z),Y.identity(),ce.set(Se.wide*.75,.55,Se.wide*.6)),g.setMatrixAt(g.count,O),g.count+=1,g.instanceMatrix.needsUpdate=!0),Se};return{add:We,clear(){Le();for(const fe of H)fe.here=0},get deer(){return pe},blocks(fe,we){const Ne=[];for(const{dab:Se,place:Ue,age:Ie}of i)Se.kind!=="tree"&&Se.kind!=="cabin"||Math.abs(Ue.x-fe)>9||Math.abs(Ue.z-we)>9||Ie<.4||Ne.push({x:Ue.x,z:Ue.z,r:Se.kind==="tree"?Ue.tall*.035+.12:Ue.wide*.62});return Ne},update(fe,we,Ne,Se){let Ue=0;for(const me of i)me.dab.kind==="tree"&&(Ue+=1),!(me.age>=eo)&&(me.age+=fe,(me.dab.kind==="tree"||me.dab.kind==="flowers")&&xe(me));const Ie=Math.max(0,(Ne-.68)/.32);ae.setRGB(1.18,1.18,1.18).lerp(Se.sun,.12+Ie*.75).multiplyScalar(1-Ie*.12);for(const me of f){const Be=Math.min(1,me.item.age/eo);me.material.opacity=Be,me.material.color.copy(me.base).lerp(W.setRGB(1,1,1),.3).multiply(ae),me.mesh.position.x=me.item.place.x+Math.sin(we*.012+me.item.dab.seed)*9-Math.sin(me.item.dab.seed)*9,me.mesh.scale.set(me.item.place.wide*1.25*(.6+.4*Be),me.item.place.tall*1.25*(.6+.4*Be),1)}for(const me of M){const Be=1-Math.pow(1-Math.min(1,me.item.age/eo),3);me.mesh.scale.set(me.item.place.wide,me.item.place.tall*Math.max(.01,Be),me.item.place.wide*.55)}S.emissiveIntensity=.25+Ie*2.6;for(const me of I){const Be=Math.max(.02,ve(me.item.age)),je=me.item.place.tall/1.15;if(me.group.scale.setScalar(je*Be),me.item.age>=eo&&Math.random()<fe*2.4){const Ke=me.group.rotation.y;n.add({x:me.item.place.x+Math.cos(Ke)*.27*je,y:me.item.place.y+1.2*je,z:me.item.place.z-Math.sin(Ke)*.27*je,vx:.13*je,vy:.17*je,vz:0,life:7,size:.2*je,grow:.13*je,r:.16+Se.horizon.r*.5*Se.ambient,g:.16+Se.horizon.g*.5*Se.ambient,b:.17+Se.horizon.b*.5*Se.ambient,alpha:.17,wander:.5})}}$.forEach((me,Be)=>{if(me.group.visible=Ue>=3&&Be<Math.min($.length,Ue-1)&&Ne<.97,!me.group.visible)return;const je=we*.085+me.phase*.16+Be%2*.1,Ke=34+Math.sin(we*.06+me.phase)*9,Qe=Math.cos(je)*Ke*1.35,gt=-62+Math.sin(je)*Ke;me.group.position.set(Qe,7+Math.sin(we*.21+me.phase)*2.6,gt),me.group.rotation.y=Math.atan2(-Math.sin(je)*1.35,Math.cos(je));const Et=Math.sin(we*7+me.phase*3)*(.35+.3*Math.sin(we*.6+me.phase));me.right.rotation.z=Et,me.left.rotation.z=-Et}),pe=0,H.forEach((me,Be)=>{const je=Ue>=6+Be*2;if(me.here=Math.min(1,Math.max(0,me.here+(je?fe:-fe)*.12)),me.mesh.visible=me.here>.01,!me.mesh.visible)return;pe+=1;const Ke=me.here<1,Qe=(1-me.here)*26,gt=me.x+Qe;me.mesh.position.set(gt,vi(gt,-me.d)+(Ke?Math.abs(Math.sin(we*5+Be))*.06:0),-me.d),me.mesh.rotation.y=Ke?-Math.PI/2:me.face+Math.sin(we*.13+Be*2)*.7,me.mesh.rotation.x=Ke?0:Math.max(0,Math.sin(we*.19+Be*2.1))*.2})}}}const q3=300,$3=12,pu=1.62,Lr={x:-.42,z:.2,yaw:.02,pitch:-.15},K3=9,Bg=6,Jf={r:.86,g:.79,b:.66};function Z3(t){const e=new sm,n=new ni(62,16/9,.05,1300);t.renderer.toneMappingExposure=.92,e.environment=p3(t),e.environmentIntensity=.7;const i=k3(t,e),r=G3(t,e),s=new F3(t.quality==="low"?160:420);e.add(s.points);const o=Y3(t,e,s),a=D3(t),l=L3(t,e,a),u=I3(t,a()[0]);e.add(u.group);const c=H3(t,e),h=P3(t),d=m3(t),p=(U,ie)=>{const ue=t.canvas2d(_i*ie,si*ie),de=new am(ue);de.colorSpace=Wt,de.anisotropy=8,U.map=de,U.emissive.set(16777215),U.emissiveMap=de,U.emissiveIntensity=.36;let be=null;return{draw(He){y3(ue,d,He),de.needsUpdate=!0},begin(He,Ye){be=be??S3(t,ue,d),be.begin(He,Ye)},live(He){be==null||be.draw(He),de.needsUpdate=!0}}},g=p(l.canvas.material,1),x=p(l.bobCanvas,.6),v=l.gallery.map(U=>p(U.material,.5)),f=R3();let m=-1;const y=()=>{const U=A3(t);l.gallery.forEach((ie,ue)=>{ie.group.visible=ue<U.length,ie.group.visible&&v[ue].draw(U[ue])})},M=a(),E=new St;for(const U of M)E.add(U.group);e.add(E);const w=new St,_=new qe(new rt(.016,14,10).scale(1,1.3,1),new tt({color:12158019,roughness:.45,bumpMap:l.puddle.map,bumpScale:.2})),S=new qe(new rt(.0175,14,6,0,Math.PI*2,0,1.4),new tt({color:6242342,roughness:.95,bumpMap:l.puddle.map,bumpScale:1}));S.position.y=.005,w.add(_,S),e.add(w);const R=new k(0,1,0),T=new k(Lr.x,0,Lr.z),P=new k,I=new k,B=new k,D=new k,$=new k,ee=new k,V=new k,X=new k,H=new k,O=new k,Y=new Si,he=new Si,ce=new k,W=new Xe,ae=Bn(Math.floor(performance.now())+11),pe=[...l.pigments.map((U,ie)=>({kind:"pigment",index:ie,at:U,radius:.07,reach:3.5})),...l.rack.map(({at:U},ie)=>({kind:"brush",index:ie,at:U,radius:.085,reach:3.5})),{kind:"water",at:l.water.at,radius:.11,reach:3.5},{kind:"bowl",at:l.bowl,radius:.13,reach:3.5},{kind:"squirrel",at:c.at,radius:.26,reach:3.2},{kind:"chair",at:new k(Xi.x,.75,Xi.z),radius:.5,reach:2.8},{kind:"bob",at:new k(kr.x,1.6,kr.z),radius:.36,reach:3.6}],ve=()=>sr.map(()=>({parts:Bo.map(()=>0),load:0}));let xe=[],Le=ve(),We=0,fe=Lr.yaw,we=Lr.pitch,Ne=pu,Se=0,Ue=0,Ie=0,me=0,Be=0,je=!1,Ke=!1,Qe=-1,gt=!1,Et=0,G=0,It=0,st=0,vt=0,Pe=0,ct=new Set,Oe=new Set,$e=new Set,C=0,A=20,K=-1,Me=0,L={u:0,v:0,seed:1},J=0,re=0,Z=0,j=0,_e=0,N=0,se="away",oe={r:.75,g:.86,b:.89};const Ee=U=>s3(U.parts),Te=U=>U.load<=0?Gh:dn(Gh,Ee(U),Math.min(1,.35+U.load*2.2)),F=U=>xe.reduce((ie,ue)=>ie+(ue.kind===U?1:0),0),Q=(U,ie=!1)=>{if(!ie&&C>.6)return;const ue=N3(U,Math.floor(ae()*U3(U))),de=2.4+ue.length*.055;t.hud.say(`Bob: ${ue}`,de),C=de-.8,A=22+ae()*12,h.play("voice",Math.floor(ae()*3)),$e.add(U)},ge=U=>{$e.has(U)||Q(U,!0)},q=()=>{M.forEach((ue,de)=>{const be=Le[de],He=be.load>0?dn(Jf,Ee(be),Math.min(1,.4+be.load)):Jf;ue.tip.color.setRGB(He.r,He.g,He.b,Wt),l.rack[de].model.tip.color.copy(ue.tip.color),ue.group.visible=de===We,l.rack[de].model.group.visible=de!==We});const U=Le[We],ie=U.load>0?Ee(U):{r:.8,g:.68,b:.5};l.puddle.color.setRGB(ie.r,ie.g,ie.b,Wt)},ye=U=>{oe=U,l.water.material.color.setRGB(U.r,U.g,U.b,Wt)},ke=(U,ie)=>{X.copy(U),Z=ie},Ae=U=>{We=U,h.play("pick"),q()},at=U=>{const ie=Le[We];ie.load<=0&&ie.parts.fill(0),ie.parts[U]+=1;const ue=ie.parts.reduce((de,be)=>de+be,0);if(ue>Bg&&(ie.parts=ie.parts.map(de=>de*Bg/ue)),ie.load=1,vt+=1,ke(l.pigments[U],.34),h.play("dip",U),q(),ie.parts.filter(de=>de>.2).length>1){const de=Dg(Ee(ie));ct.has(de)||(ct.add(de),Et+=15,ct.size===1?ge("mixed"):ae()<.3&&Q("mixed"))}else vt===1&&ge("dip")},bt=()=>{const U=Le[We];U.load>0&&(ye(dn(oe,Ee(U),.3)),st+=1,st<=10&&(Et+=5),(st===1||ae()<.4)&&Q("wash",st===1)),U.parts.fill(0),U.load=0,_e=.85,j=0,ke(l.water.at,.85),h.play("rinse"),q()},Rt=U=>({kind:sr[We].kind,u:L.u,v:L.v,size:Me,colour:U,seed:L.seed}),Ut=()=>{const U=Le[We],ie=sr[We].kind,ue=Te(U),de=Ze=>Math.min(1,Math.max(0,Ze+(ae()-.5)*.05)),be=Rt({r:de(ue.r),g:de(ue.g),b:de(ue.b)}),He=F(ie)>=no[ie];He&&xe.splice(xe.findIndex(Ze=>Ze.kind===ie),1),xe.push(be);const Ye=o.add(be);He?g.draw(xe):g.live(be);const Ce=U.load<=0;U.load=Math.max(0,U.load-1/K3),U.load<.01&&(U.load=0),q(),Et+=10+(Oe.has(ie)?0:40),Oe.add(ie),h.play(ie==="mountain"?"big":"set",xe.length*2+We);for(let Ze=0;Ze<16;Ze+=1)s.add({x:V.x+(ae()-.5)*.1,y:V.y+(ae()-.5)*.1,z:V.z+.03,vx:(ae()-.5)*.3,vy:ae()*.25,vz:ae()*.2,life:.9,size:.012,r:ue.r*1.3,g:ue.g*1.3,b:ue.b*1.3,fall:.3}),Ye.d<200&&s.add({x:Ye.x+(ae()-.5)*Ye.wide,y:Ye.y+ae()*Ye.tall,z:Ye.z+.5,vy:.5,life:1.6+ae(),size:Ye.d*.006,r:1.5,g:1.35,b:.9,alpha:.7,wander:3});const Je=Ce?"misty":Ye.afloat?"afloat":ie==="tree"?Ye.species:ie;$e.has(Je)?ae()<.16&&Q(Je):Q(Je,!0)},ln=()=>{je=!0,P.set(0,0,0),fe=Xi.yaw,we=-.02,h.play("creak"),Q("sit",!0)},Rn=()=>{je=!1,T.set(Xi.x-.75,0,Xi.z-.2),h.play("creak")},wi=U=>{if(U.kind==="pigment")at(U.index);else if(U.kind==="brush")Ae(U.index);else if(U.kind==="water")bt();else if(U.kind==="bowl")Ke=!Ke,h.play("nut");else if(U.kind==="chair")ln();else if(U.kind==="bob")Q("hello",!0);else if(c.mood==="waiting"){if(h.play("chirp"),!Ke)return;Ke=!1,It+=1,Et+=30,c.feed(),h.play("crunch"),Q("fed",!0)}},fi=U=>{if(U.kind==="pigment"){const ie=Le[We];return`${ie.load>0&&ie.parts.some((ue,de)=>ue>0&&de!==U.index)?"Mix in":"Dip in"} ${Bo[U.index].name}`}return U.kind==="brush"?`${sr[U.index].name}: ${sr[U.index].paints}`:U.kind==="water"?Le[We].load>0?"Wash the brush":"Swish a clean brush":U.kind==="bowl"?Ke?"Put the acorn back":"Take an acorn":U.kind==="chair"?"Sit and watch the day go by":U.kind==="bob"?"Chat with Bob":Ke?"Give the acorn":"Say hello. It would like an acorn"},Gt=()=>{const U=l.canvas.group;if(U.worldToLocal(ee.copy(n.position)),U.worldToLocal($.copy(n.position).add(I)).sub(ee),ee.z<.03||$.z>-.05)return null;const ie=(.022-ee.z)/$.z,ue=(ee.x+$.x*ie)/gc.wide+.5,de=(ee.y+$.y*ie)/gc.tall+.5;return ie>3.8||ue<.01||ue>.99||de<.01||de>.99?null:{u:ue,v:de,d:ie}},Cn=U=>{let ie=null,ue=1;for(const de of pe){if(de.kind==="brush"&&de.index===We||de.kind==="squirrel"&&c.mood!=="waiting")continue;$.copy(de.at).sub(n.position);const be=$.length();if(be>de.reach||be>U)continue;const He=Math.acos(Math.min(1,$.dot(I)/be))/(Math.atan(de.radius/be)+.022);He<ue&&(ue=He,ie=de)}return ie},Qn=(U,ie)=>Math.abs(U)<5.35&&ie>-5.86&&ie<4.3?0:vi(U,ie),Hn=(U,ie)=>{const ue=T.z<-4.2||Math.abs(T.x)>5.3||T.z>4.3,de=ue?4.3:2.5,be=1-Math.exp(-U*9);P.x+=((-Math.sin(fe)*ie.move.y+Math.cos(fe)*ie.move.x)*de-P.x)*be,P.z+=((-Math.cos(fe)*ie.move.y-Math.sin(fe)*ie.move.x)*de-P.z)*be;const He=T.x,Ye=T.z;T.x+=P.x*U,T.z+=P.z*U;const Ce=.27;for(const Ze of l.solids){const ot=Math.max(Ze.x0,Math.min(Ze.x1,T.x)),ft=Math.max(Ze.z0,Math.min(Ze.z1,T.z)),Ft=T.x-ot,Ge=T.z-ft,Yt=Math.hypot(Ft,Ge);if(Yt>=Ce)continue;if(Yt>1e-4){T.x=ot+Ft/Yt*Ce,T.z=ft+Ge/Yt*Ce;continue}const ht=[T.x-Ze.x0,Ze.x1-T.x,T.z-Ze.z0,Ze.z1-T.z],Ei=Math.min(...ht);Ei===ht[0]?T.x=Ze.x0-Ce:Ei===ht[1]?T.x=Ze.x1+Ce:Ei===ht[2]?T.z=Ze.z0-Ce:T.z=Ze.z1+Ce}if(ue){for(const ot of o.blocks(T.x,T.z)){const ft=Math.hypot(T.x-ot.x,T.z-ot.z)||.01;ft<ot.r+Ce&&(T.x=ot.x+(T.x-ot.x)/ft*(ot.r+Ce),T.z=ot.z+(T.z-ot.z)/ft*(ot.r+Ce))}const Ze=Ho(T.x,T.z);Ze<1.12&&(T.x=Zt.x+(T.x-Zt.x)*1.12/Ze,T.z=-90+(T.z+Zt.d)*1.12/Ze),T.x=Math.max(-36,Math.min(36,T.x)),T.z=Math.max(-66,Math.min(9,T.z))}const Je=Math.hypot(T.x-He,T.z-Ye);Pe+=Je,Se+=Je,Ue+=Je*4.4,Se>(ue?1.15:.82)&&(Se=0,h.play(ue&&T.z<-5.86?"grass":"step")),T.z<-12&&ge("outside")},Jn=()=>{if(Qe>=0)return"The day is done";if(je)return"Watch the valley";if(Ke&&c.mood==="waiting")return"Offer the squirrel its acorn";const U=F("tree");return vt===0&&xe.length===0?"Dip your brush in a colour":U===0?We===0?"Dab a tree on your canvas":"Fan brush: dab a tree":U<3?`Give that tree a friend: ${U} of 3`:F("cloud")===0?"Round brush: float a cloud":c.mood==="waiting"&&It===0?"Take the squirrel an acorn":F("mountain")===0?"Palette knife: raise a mountain":ct.size===0?"Mix two colours on one brush":F("cabin")===0?"Liner brush: build a cabin":st===0?"Wash your brush in the jar":Be>.86?"Enjoy the last of the light":"Paint whatever makes you smile"},_l=()=>{const U=Math.floor((7+Be*12.5)*6+.001)*10,ie=Math.floor(U/60);return`${(ie+11)%12+1}:${String(U%60).padStart(2,"0")} ${ie<12?"am":"pm"}`},xl=(U,ie)=>{const ue=Qe<0&&!gt&&!je;if(E.visible=ue,w.visible=ue&&Ke,!ue)return;B.crossVectors(I,R).normalize(),D.crossVectors(B,I);const de=n.aspect<.8?.55:1,be=t.reducedMotion?0:.006,He=Math.sin(Ue*.5)*be,Ye=Math.abs(Math.cos(Ue*.5))*be,Ce=j>0&&!t.reducedMotion?Math.sin(Ie*74)*.018:0;H.copy(n.position).addScaledVector(I,.52).addScaledVector(B,.2*de+He+Ce).addScaledVector(D,-.105-Ye);const Je=Z>0||ie;if(re+=((Je?1:0)-re)*(1-Math.exp(-U*(Je?15:11))),Z>0&&(V.copy(X),V.y+=.02),E.position.copy(H).lerp(V,re),K>=0){const Ze=.012+Me*.02;E.position.addScaledVector(B,Math.sin(Ie*15)*Ze).addScaledVector(D,Math.cos(Ie*19)*Ze)}else _e>0?(E.position.x+=Math.sin(Ie*15)*.03*re,E.position.z+=Math.cos(Ie*15)*.03*re):ie&&Z<=0&&E.position.addScaledVector(I,-.05*re);O.set(0,0,0).addScaledVector(I,-.55).addScaledVector(B,.32).addScaledVector(D,-.76).normalize(),Y.setFromUnitVectors(R,O),O.set(0,0,0).addScaledVector(I,-.62).addScaledVector(B,.52).addScaledVector(D,Z>0?.5:-.46).normalize(),he.setFromUnitVectors(R,O),E.quaternion.copy(Y).slerp(he,re),E.scale.setScalar(1+re*.5),w.visible&&w.position.copy(n.position).addScaledVector(I,.42).addScaledVector(B,-.17*de-He).addScaledVector(D,-.12-Ye)},wr=U=>{Ie+=U,i.set(Be,Ie,n.position),r.update(Ie,i.light),o.update(U,Ie,Be,i.light),l.update(Ie,Be,i.light.lamp,je?1:.1),C=Math.max(0,C-U),u.update(U,{clock:Ie,talking:C>0,waving:Qe>=0||gt,guest:n.position});const ie=Math.floor(Be*15);if(ie!==m&&(m=ie,x.draw(f.slice(0,ie))),n.position.z>-5&&Math.random()<U*34&&s.add({x:(Math.random()-.5)*.5,y:.2+Math.random()*.08,z:3.42+Math.random()*.12,vx:(Math.random()-.5)*.12,vy:.55+Math.random()*.5,life:.45+Math.random()*.35,size:.17,grow:-.12,r:1.7,g:.42+Math.random()*.4,b:.06,alpha:.6}),Math.random()<U*5&&s.add({x:(Math.random()-.5)*5,y:.5+Math.random()*2,z:-3.4+Math.random()*4,vx:.02,vy:-.01,life:7,size:.009,r:1.1,g:1,b:.8,alpha:.4*i.light.bright/3,wander:.05}),Be>.84&&Math.random()<U*14){const ue=9+Math.random()*26,de=(Math.random()-.5)*(12+ue*1.2);s.add({x:de,y:vi(de,-ue)+.4+Math.random()*1.6,z:-ue,life:4,size:.1,r:3,g:2.6,b:.8,alpha:.9,wander:2.4})}t.renderer.getDrawingBufferSize(W),s.update(U,W.y,n.fov)},Bc=()=>n.position.z<-4?1:Math.max(.12,.5-Math.hypot(n.position.x,n.position.z+3.6)*.09),Zo=()=>Math.max(0,1-Math.hypot(n.position.x,n.position.z-3.2)/7)*(n.position.z<-4?.1:1),Qo=()=>{const{group:U,easel:ie,frame:ue}=l.canvas;U.position.copy(ie.position),U.quaternion.copy(ie.turn),U.updateMatrixWorld(!0),ue.visible=!1},Hc=()=>{gt=!0,G=1,T3(t,xe);const U=xe.length;t.end({won:!0,title:U>0?"Your painting is on the wall":"A quiet day by the window",reason:U===0?"You kept Bob company, and the valley kept its morning mist. It will be here tomorrow.":`The sun is down, the fire is warm, and ${U===1?"the thing you painted is":U===2?"both things you painted are":`all ${U} things you painted are`} still out there in the valley.`,results:[{label:"Happy little trees",value:String(F("tree"))},{label:"Clouds and mountains",value:`${F("cloud")} and ${F("mountain")}`},{label:"Cabins and flowers",value:`${F("cabin")} and ${F("flowers")}`},{label:"Colours mixed",value:String(ct.size)},{label:"Brushes washed",value:String(st)},{label:"Squirrel snacks",value:String(It)}]})},Ml=()=>{const U=n.aspect<.9;n.position.set(-.3,1.68,U?-1.2:-.9),ce.set(N*(U?0:1.65),1.86-N*(U?1.1:.05),3.2),n.lookAt(ce)},Gc=U=>{const ie=Qe;Qe+=U;const{group:ue,easel:de,wall:be,frame:He}=l.canvas;if(ie<3.2&&Qe>=3.2&&(je=!1,u.group.position.set(-1.8,0,2.3),u.group.rotation.y=2.7,Q(xe.length>0?"hang":"blank",!0),He.visible=!0),Qe>=3.2){const Ye=t.reducedMotion?1:Math.min(1,Math.max(0,(Qe-3.6)/3)),Ce=Ye*Ye*(3-2*Ye);ue.position.lerpVectors(de.position,be.position,Ce),ue.position.x+=Math.sin(Ce*Math.PI)*.5,ue.position.y+=Math.sin(Ce*Math.PI)*.35,ue.quaternion.slerpQuaternions(de.turn,be.turn,Ce),ie<6.4&&Qe>=6.4&&h.play("hang"),N=0,Ml()}G=Math.max(G,.96+Math.min(.039,Qe*.0044)),Qe>=9&&Hc()},Jo=U=>{je?(n.position.set(Xi.x-.02,1.16+(t.reducedMotion?0:Math.sin(Ie*1.5)*.012),Xi.z),Ne=pu):(Ne+=(Qn(T.x,T.z)+pu-Ne)*(1-Math.exp(-U*9)),n.position.set(T.x,Ne+(t.reducedMotion?0:Math.sin(Ue)*.013),T.z)),n.rotation.set(we,fe,0,"YXZ"),n.updateMatrixWorld(!0),n.getWorldDirection(I)},b=()=>{const U=t.reducedMotion?0:Math.sin(Ie*.09)*.18;n.aspect<.9?(n.position.set(-.3+U,1.75,2.1),ce.set(-1.5+U,.85,-4)):(n.position.set(1.7+U,1.62,1.75),ce.set(-3.3+U,1.42,-3.2)),n.lookAt(ce)};let z=null,le="";const ne={scene:e,camera:n,render:U=>{if(t.quality==="low"){U.render(e,n);return}if(U.getDrawingBufferSize(W),!z){const ue=new Fn(W.x,W.y,{type:Un,samples:t.quality==="high"?4:0});z=new jA(U,ue),z.addPass(new e3(e,n)),z.addPass(new qx(new En({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D tDiffuse; varying vec2 vUv; float hold(float c) { return c > 0.0 ? min(c, 6.0) : 0.0; } void main() { vec4 c = texture2D(tDiffuse, vUv); gl_FragColor = vec4(hold(c.r), hold(c.g), hold(c.b), 1.0); }"}))),z.addPass(new ko(new Xe(W.x/2,W.y/2),.32,.6,1.15)),z.addPass(new n3)}const ie=`${W.x}x${W.y}`;ie!==le&&(le=ie,z.setSize(W.x,W.y)),z.render()},start(){xe=[],Le=ve(),ct=new Set,Oe=new Set,$e=new Set,We=0,fe=Lr.yaw,we=Lr.pitch,Ne=pu,Se=0,me=0,Be=0,je=!1,Ke=!1,Qe=-1,gt=!1,Et=0,G=0,It=0,st=0,vt=0,Pe=0,K=-1,re=0,Z=0,j=0,_e=0,N=0,m=-1,T.set(Lr.x,0,Lr.z),P.set(0,0,0),ye({r:.75,g:.86,b:.89}),u.group.position.set(kr.x,0,kr.z),u.group.rotation.y=kr.yaw,o.clear(),s.clear(),c.reset(),se="away",Qo(),y(),g.draw(xe),q(),t.hud.crosshair(!0),Jo(1),Q(mm(t)>0?"back":"welcome",!0)},update(U,ie){me+=U,Qe<0&&(Be=Math.min(1,Be+U/q3*(je?$3:1))),G=Math.max(G,Be*.96);let ue=null,de=!1;const be=ie.device==="touch"?"Use":ie.device==="gamepad"?"X":"E",He=ie.device==="touch"?"Paint":ie.device==="gamepad"?"RT":"Click";if(Qe<3.2&&(me>.25&&(fe-=ie.look.x,we=Math.max(-1.35,Math.min(1.35,we+ie.look.y))),je?(Math.hypot(ie.move.x,ie.move.y)>.3||ie.pressed("use"))&&Rn():Hn(U,ie),Jo(U)),Qe<0&&Be>=1)K>=0&&(K=-1,Ut()),Qe=0,Ke=!1,Q("sunset",!0),t.hud.crosshair(!1);else if(Qe>=0){if(Gc(U),gt)return}else if(je)ue={key:be,text:"Get up"};else if(K>=0)K+=U,Me=Math.min(1,Math.max(0,(K-.14)/1.5)),de=!0,J-=U,J<=0&&(J=.09,g.live(Rt(Te(Le[We])))),!ie.held("primary")&&!ie.held("use")&&(K=-1,Ut());else{const Ze=Gt(),ot=Cn(Ze?Ze.d:99),ft=ie.pressed("primary")||ie.pressed("use");if(ot)ue={key:be,text:fi(ot)},ft&&wi(ot);else if(Ze){const Ft=sr[We];de=!0,V.copy(n.position).addScaledVector(I,Ze.d),ue={key:He,text:xe.length<3?`Hold to grow ${Ft.kind==="tree"?"a tree":Ft.paints}`:`Paint ${Ft.paints}`},ft&&(K=0,Me=0,J=0,L={u:Ze.u,v:Ze.v,seed:Math.floor(ae()*900)+1},g.begin(xe,Rt(Te(Le[We]))))}K<0&&ie.pressed("secondary")&&Ae((We+1)%sr.length)}Z=Math.max(0,Z-U),_e>0&&(_e-=U,_e<=0&&(j=.75,h.play("shake"))),j>0&&(j-=U,Math.random()<U*60&&s.add({x:H.x,y:H.y,z:H.z,vx:(Math.random()-.5)*1.6,vy:Math.random(),vz:(Math.random()-.5)*1.6,life:.6,size:.008,r:oe.r,g:oe.g,b:oe.b,fall:5})),xl(U,de),wr(U);const Ye=c.update(U,Ie,Be);Ye==="waiting"&&se!=="waiting"&&Qe<0&&(h.play("chirp"),je||Q("squirrel")),se=Ye,Qe<0&&(o.deer>0&&ge("deer"),Be>.5&&ge("noon"),Be>.84&&ge("late"),A-=U,A<=0&&Q("quiet")),h.update(U,{day:Be,outside:Bc(),fire:Zo(),brush:K>=0?1:0});const Ce=t.hud;Ce.objective(Jn()),Ce.counter("time","Time",_l()),Ce.counter("painted","Painted",String(xe.length));const Je=Le[We];z3(Ce.canvas,Ce.layout(),{prompt:ue,low:je,growing:K>=0?Me:null,brush:je||Qe>=0?null:{name:sr[We].name,colour:Je.load>0?Te(Je):Jf,paint:Je.load>0?Dg(Ee(Je)):"Clean, no paint",load:Je.load},dim:Qe<0?0:Qe<3.2?Math.max(0,Math.min(1,(Qe-2)/1.1)):Math.max(0,1-(Qe-3.3)/1.1)})},idle(U){gt?(N=t.reducedMotion?1:N+(1-N)*(1-Math.exp(-U*1.6)),Ml()):b(),E.visible=!1,w.visible=!1,wr(U),c.update(U,Ie,Be),h.update(U,{day:Be,outside:.3,fire:Zo(),brush:0}),O3(t.hud.canvas)},snapshot(){return{score:Math.max(0,Math.floor(Et)),progress:G,health:1,stats:{painted:xe.length,trees:F("tree"),clouds:F("cloud"),mountains:F("mountain"),cabins:F("cabin"),flowers:F("flowers"),coloursMixed:ct.size,brushesWashed:st,squirrelFed:It,acornsCarried:Ke?1:0,paintOnBrush:Math.round(Le[We].load*100),metresWalked:Math.round(Pe),daySeconds:Math.round(me)}}},resize(U,ie){const ue=U/Math.max(1,ie);n.fov=ue<.8?76:ue>1.95?54:62,n.updateProjectionMatrix()}};for(const U of b3())xe.push(U),o.add(U,!0);return g.draw(xe),Qo(),y(),q(),Be=.66,b(),ne}const Q3={title:"Happy Little Trees",tagline:"Paint it, and it grows outside.",briefing:"Spend a day painting beside Bob Ross. Pick a brush, mix a colour and dab your canvas: each tree, cloud and cabin appears in the valley. There are no mistakes.",theme:{accent:"#e0913f",ink:"#fbf3e2",surface:"#2a1d13"},actions:{primary:"Paint",use:"Use",secondary:"Brush"},setup:Z3},J3=["primary","secondary","jump","dash","use"],Hg=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],Gg={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},mu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},j3={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},jf=56,eb=.16;class tb{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,jf);this.stickVector={x:s/a*(l/jf),y:-o/a*(l/jf)};const u=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var d,p;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const g of n)mu[g]&&a.add(mu[g]);for(const g of this.tapped)mu[g]&&a.add(mu[g]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const g of l){if(!g||!g.connected)continue;const x=E=>Math.abs(g.axes[E]??0)>eb?g.axes[E]:0,v=x(0),f=x(1),m=x(2),y=x(3);let M=v!==0||f!==0||m!==0||y!==0;i+=v,r-=f,s+=m*2.6*e,o-=y*1.8*e;for(const[E,w]of Object.entries(j3))(d=g.buttons[Number(E)])!=null&&d.pressed&&(a.add(w),M=!0);(p=g.buttons[9])!=null&&p.pressed&&(u=!0),M&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const nb=[],ed={items:nb},Vg=ed==null?void 0:ed.items,gm=(Array.isArray(Vg)?Vg:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),ib=new Set(gm.map(t=>t.id)),Wg=gm.some(t=>t.kind==="coin"),gu={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},rb={low:1,medium:1.5,high:2},sb={low:1e6,medium:16e5,high:16e5},qh=new Set,Ln=t=>(t&&qh.size<4e3&&qh.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...qh],writable:!1,configurable:!1});function De(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function ob(t,e){var Te;await bM();let n={...gu},i={},r=0;try{const F=JSON.parse(gn.loadSaved()||"{}");if(F&&typeof F=="object"){const Q=F.settings||{};n={volume:typeof Q.volume=="number"?Math.min(1,Math.max(0,Q.volume)):gu.volume,sensitivity:typeof Q.sensitivity=="number"?Math.min(3,Math.max(.2,Q.sensitivity)):gu.sensitivity,invertY:Q.invertY===!0,quality:["low","medium","high"].includes(Q.quality)?Q.quality:gu.quality,reducedMotion:typeof Q.reducedMotion=="boolean"?Q.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},F.store&&typeof F.store=="object"&&(i=F.store),typeof F.best=="number"&&Number.isFinite(F.best)&&(r=Math.max(0,Math.floor(F.best)))}}catch{}const s=()=>gn.save(JSON.stringify({settings:n,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=De("canvas",{id:"toki-view",tabindex:0}),c=De("canvas",{id:"toki-hud-canvas"}),h=De("div",{class:"toki-objective"}),d=De("div",{class:"toki-meters"}),p=De("div",{class:"toki-counters"}),g=De("div",{class:"toki-say",role:"status"}),x=De("div",{class:"toki-crosshair",hidden:!0}),v=De("div",{class:"toki-say-room"},[g]),f=De("div",{id:"toki-hud"},[h,d,p,v,x]),m=De("div",{class:"toki-safe"}),y=De("div",{class:"toki-stick",hidden:!0},[De("div",{class:"toki-knob"})]),M=De("div",{class:"toki-touch-buttons",hidden:!0}),E=De("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>gt()}),w=De("div",{id:"toki-screen",hidden:!0}),_=De("div",{id:"toki-shell"},[u,c,f,y,M,E,w,m]);_.style.setProperty("--accent",t.theme.accent),_.style.setProperty("--ink",t.theme.ink),_.style.setProperty("--surface",t.theme.surface),e.replaceChildren(_),document.title=t.title;const S=new $A({canvas:u,antialias:n.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=n.quality!=="low",S.shadowMap.type=ax,S.toneMapping=Uc,S.info.autoReset=!1;let R=1,T=0,P=!1;const I=()=>{const F=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),Q=Math.sqrt(sb[n.quality]/F),ge=Math.min(window.devicePixelRatio||1,rb[n.quality],Q)*R;Math.abs(ge-S.getPixelRatio())>.01&&S.setPixelRatio(ge)};I();const B=new AudioContext,D=B.createGain(),$=B.createAnalyser();$.fftSize=512,D.gain.value=n.volume,D.connect($),$.connect(B.destination);const ee=new Float32Array($.fftSize);let V=0;const X=new Map,H=new Map;let O=0,Y=null,he=!1;const ce=[],W=()=>{const F=_.getBoundingClientRect(),Q=e.clientWidth||1,ge=e.clientHeight||1,q=Hn=>{const Jn=Hn.getBoundingClientRect();return Jn.width<1||Jn.height<1?null:Object.freeze({left:Math.floor(Jn.left-F.left),top:Math.floor(Jn.top-F.top),right:Math.ceil(Jn.right-F.left),bottom:Math.ceil(Jn.bottom-F.top)})},ye=window.getComputedStyle(m),ke=Hn=>Math.max(0,Math.round(parseFloat(Hn)||0)),Ae=Object.freeze({top:ke(ye.paddingTop),right:ke(ye.paddingRight),bottom:ke(ye.paddingBottom),left:ke(ye.paddingLeft)}),at=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),bt=q(h),Rt=q(d),Ut=q(p),ln=q(v),Rn=q(M),wi=q(E);let fi=Ae.left,Gt=Ae.top,Cn=Q-Ae.right,Qn=ge-Ae.bottom;for(const Hn of[bt,wi,Ut,Rt,ln])Hn&&(Hn.top+Hn.bottom<ge?Gt=Math.max(Gt,Hn.bottom):Qn=Math.min(Qn,Hn.top));return Rn&&Rn.top<Qn&&Rn.bottom>Gt&&((Rn.left-fi)*(Qn-Gt)>=(Cn-fi)*(Rn.top-Gt)?Cn=Math.min(Cn,Rn.left):Qn=Rn.top),Cn=Math.max(fi,Cn),Qn=Math.max(Gt,Qn),Object.freeze({width:Q,height:ge,shape:at==="upright"||at==="short"?at:"wide",touch:!E.hidden,inset:Ae,objective:bt,meters:Rt,counters:Ut,say:ln,actions:Rn,pause:wi,free:Object.freeze({left:fi,top:Gt,right:Cn,bottom:Qn})})},ae={layout(){return Y??(Y=W())},onLayout(F){typeof F=="function"&&ce.length<8&&ce.push(F)},objective(F){h.textContent!==F&&(Y=null),h.textContent=Ln(F),h.hidden=!F},meter(F,Q,ge){let q=X.get(F);if(ge===null){q==null||q.row.remove(),X.delete(F),Y=null;return}if(!q){Y=null;const ye=De("div",{class:"toki-meter-fill"}),ke=De("div",{class:"toki-meter"},[De("span",{text:Ln(Q)}),De("div",{class:"toki-meter-track"},[ye])]);d.append(ke),q={row:ke,fill:ye},X.set(F,q)}q.fill.style.width=`${Math.round(Math.min(1,Math.max(0,ge))*100)}%`},counter(F,Q,ge){let q=H.get(F);if(ge===null){q==null||q.row.remove(),H.delete(F),Y=null;return}if(!q){Y=null;const ye=De("strong"),ke=De("div",{class:"toki-counter"},[De("span",{text:Ln(Q)}),ye]);p.append(ke),q={row:ke,value:ye},H.set(F,q)}q.value.textContent!==ge&&((q.value.textContent||"").length!==ge.length&&(Y=null),q.value.textContent=Ln(ge))},say(F,Q=4){g.textContent=Ln(F),g.hidden=!F,Y=null,window.clearTimeout(O),F&&(O=window.setTimeout(()=>{g.hidden=!0,Y=null},Q*1e3))},crosshair(F){x.hidden=!F},canvas:c},pe=()=>{var F;ae.objective("");for(const Q of[...X.keys()])ae.meter(Q,"",null);for(const Q of[...H.keys()])ae.counter(Q,"",null);ae.say(""),ae.crosshair(!1),(F=c.getContext("2d"))==null||F.clearRect(0,0,c.width,c.height)};let ve=a?"preview":"title",xe=!1,Le={title:"",reason:"",results:[],newBest:!1};const We=(F,Q)=>typeof F=="string"||typeof F=="number"?String(F).replace(/\s+/g," ").trim().slice(0,Q):"",fe={renderer:S,audio:{ctx:B,out:D},hud:ae,owns:F=>ib.has(F)&&gn.owns(F),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(F,Q){const ge=document.createElement("canvas");return ge.width=Math.max(1,Math.min(4096,Math.floor(F))),ge.height=Math.max(1,Math.min(4096,Math.floor(Q))),ge},end(F){if(ve!=="playing")return;ve="ended",xe=!!(F!=null&&F.won),Ne.releaseAll(),Ie();const Q=Math.max(0,Math.floor(me.snapshot().score||0)),ge=(Array.isArray(F==null?void 0:F.results)?F.results:[]).slice(0,6).map(ye=>({label:We(ye==null?void 0:ye.label,24),value:We(ye==null?void 0:ye.value,24)})).filter(ye=>ye.label&&ye.value),q=Q>r;q&&(r=Q,s()),Le={title:We(F==null?void 0:F.title,40),reason:We(F==null?void 0:F.reason,160),results:ge,newBest:q},gn.gameOver(Q,xe),Me("ended")},store:{get:F=>i[F],set(F,Q){F.length>32||Object.keys(i).length>=16&&!(F in i)||(i[F]=typeof Q=="string"?Q.slice(0,120):Q,s())}}};if(a){const F=(o.get("preview")||"").split(",").filter(Boolean);gn.setOwnedForPreview(F),f.hidden=!0;const Q=new sm;Q.background=new ze(1645345),Q.add(new Dx(14673663,2105898,1.1));const ge=new kh(16777215,2.4);ge.position.set(3,5,4),ge.castShadow=!0,Q.add(ge);const q=new kh(10467327,1.2);q.position.set(-4,2,-3),Q.add(q);const ye=new qe(new Fo(1.6,48),new tt({color:2369070,roughness:.9}));ye.rotation.x=-Math.PI/2,ye.receiveShadow=!0,Q.add(ye);const ke=t.preview?t.preview(fe,F):new St,Ae=new ls().setFromObject(ke),at=Ae.getSize(new k),bt=Ae.getCenter(new k),Rt=1.5/Math.max(at.x,at.y,at.z,.001),Ut=new St;ke.position.sub(bt),Ut.add(ke),Ut.scale.setScalar(Rt),Ut.position.y=at.y*Rt/2+.02,Q.add(Ut);const ln=new ni(38,1,.1,50);ln.position.set(2.1,1.5,2.6),ln.lookAt(0,.7,0);const Rn=()=>{const Gt=e.clientWidth||1,Cn=e.clientHeight||1;S.setSize(Gt,Cn,!1),ln.aspect=Gt/Cn,ln.updateProjectionMatrix()};new ResizeObserver(Rn).observe(e),Rn();let wi=0;const fi=Gt=>{l||(Ut.rotation.y=Gt*6e-4),S.info.reset(),S.render(Q,ln),wi+=1,gn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:wi,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:xu,audioPeak:0,camera:[ln.position.x,ln.position.y,ln.position.z],yaw:0,pitch:0,device:"keyboard"}),wi===3&&gn.ready(),window.requestAnimationFrame(fi)};window.requestAnimationFrame(fi);return}const we=J3.filter(F=>typeof t.actions[F]=="string"),Ne=new tb({surface:u,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{ve==="playing"?gt():ve==="paused"&&st==="pause"&&Et()},onTouch:()=>{vt=!0,Pe()},onStick:F=>{y.hidden=!F,F&&(y.style.left=`${F.x}px`,y.style.top=`${F.y}px`,y.firstElementChild.style.transform=`translate(${F.dx}px, ${F.dy}px)`)}});for(const F of we){const Q=De("button",{type:"button",class:`toki-touch toki-touch-${F}`,text:Ln(t.actions[F])}),ge=q=>ye=>{ye.preventDefault(),Ne.setTouchAction(F,q)};Q.addEventListener("pointerdown",ge(!0));for(const q of["pointerup","pointercancel","pointerleave"])Q.addEventListener(q,ge(!1));M.append(Q)}let Se=!1;const Ue=()=>{var F;if(Ne.device==="keyboard")try{const Q=u.requestPointerLock();(F=Q==null?void 0:Q.catch)==null||F.call(Q,()=>{})}catch{}},Ie=()=>{document.pointerLockElement&&document.exitPointerLock(),Se=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?Se=!0:Se&&ve==="playing"&&(Se=!1,gt())}),document.addEventListener("visibilitychange",()=>{document.hidden&&ve==="playing"&&gt()}),u.addEventListener("pointerdown",F=>{window.focus(),ve==="playing"&&F.pointerType==="mouse"&&Ue()});const me=t.setup(fe),Be={};for(const F of t.options||[])Be[F.id]=((Te=F.choices[0])==null?void 0:Te.id)??"";let je=0,Ke=0;const Qe=()=>{pe(),Ne.releaseAll(),me.start({...Be}),je=0,Ke=0,V=0,ve="playing",Me(null),B.resume(),gn.gameplayStart(),Ue(),P=!1,T=0},gt=()=>{ve==="playing"&&(ve="paused",Ne.releaseAll(),Ie(),B.suspend(),Me("pause"))},Et=()=>{ve==="paused"&&(ve="playing",Me(null),B.resume(),Ue())},G=()=>{pe(),ve="title",B.resume(),Me("title")};gn.onPause(()=>gt()),gn.onContinue(()=>{ve!=="ended"||xe||!Wg||!me.resume||(Ne.releaseAll(),me.resume(),ve="playing",Me(null),B.resume())}),window.addEventListener("keydown",F=>{F.code!=="Enter"||F.repeat||st!=="title"&&st!=="ended"&&st!=="pause"||(F.preventDefault(),st==="pause"?Et():Qe())});const It=F=>{var Q;F&&(window.parent===window||(Q=navigator.userActivation)!=null&&Q.hasBeenActive)&&F.focus({preventScroll:!0})};let st=null,vt=!1;function Pe(){const F=vt&&st===null;M.hidden===F&&(Y=null,he=!0),M.hidden=!F,E.hidden=!F}let ct="title";const Oe=(F,Q,ge,q=!1)=>De("button",{id:F,type:"button",class:q?"toki-button toki-primary":"toki-button",text:Q,onclick:ge}),$e=(F,Q,ge,q)=>De("div",{class:"toki-field"},[De("span",{class:"toki-label",text:F}),De("div",{class:"toki-segmented",role:"group","aria-label":F},Q.map(ye=>De("button",{type:"button",class:"toki-segment","aria-pressed":String(ge()===ye.id),text:ye.label,onclick:()=>{q(ye.id),Me(st)}})))]),C=(F,Q,ge,q,ye,ke)=>{const Ae=De("input",{type:"range",min:Q,max:ge,step:q,value:ye,"aria-label":F,oninput:()=>{ke(Number(Ae.value)),s()}});return De("label",{class:"toki-field"},[De("span",{class:"toki-label",text:F}),Ae])},A=(F,Q,ge)=>{const q=De("input",{type:"checkbox","aria-label":F,oninput:()=>{ge(q.checked),s()}});return q.checked=Q,De("label",{class:"toki-field toki-toggle"},[De("span",{class:"toki-label",text:F}),q])},K=()=>gm.length>0&&gn.hasStore()?Oe("toki-store","Store",()=>gn.openStore()):null;function Me(F){if(st=F,Pe(),w.hidden=F===null,w.dataset.screen=F??"",f.hidden=ve!=="playing"&&ve!=="paused",Y=null,F===null){w.replaceChildren(),It(u);return}let Q;if(F==="title")Q=De("div",{class:"toki-panel toki-title"},[De("h1",{text:Ln(t.title)}),De("p",{class:"toki-tagline",text:Ln(t.tagline)}),De("p",{class:"toki-briefing",text:Ln(t.briefing)}),...(t.options||[]).map(ge=>$e(Ln(ge.label),ge.choices.map(q=>({id:q.id,label:Ln(q.label)})),()=>Be[ge.id],q=>{Be[ge.id]=q})),De("div",{class:"toki-row"},[Oe("toki-play","Play",Qe,!0),K(),Oe("toki-settings","Settings",()=>{ct="title",Me("settings")}),Oe("toki-controls","Controls",()=>{ct="title",Me("controls")})])]);else if(F==="pause")Q=De("div",{class:"toki-panel"},[De("h2",{text:"Paused"}),De("div",{class:"toki-column"},[Oe("toki-resume","Resume",Et,!0),K(),Oe("toki-settings","Settings",()=>{ct="pause",Me("settings")}),Oe("toki-controls","Controls",()=>{ct="pause",Me("controls")}),Oe("toki-restart","Restart",Qe),Oe("toki-title","Quit to title",G)])]);else if(F==="ended"){const ge=Math.max(0,Math.floor(me.snapshot().score||0)),q=ye=>ye.toLocaleString("en-US");Q=De("div",{class:`toki-panel toki-ended ${xe?"toki-won":"toki-lost"}`},[De("p",{class:"toki-tagline",text:xe?"Run complete":"Run over"}),De("h2",{text:Ln(Le.title)||(xe?"You made it":"Not this time")}),Le.reason?De("p",{class:"toki-briefing",text:Ln(Le.reason)}):null,De("div",{class:"toki-scoreline"},[De("div",{class:"toki-score"},[De("span",{class:"toki-label",text:"Score"}),De("strong",{text:q(ge)})]),De("div",{class:"toki-score toki-best"},[De("span",{class:"toki-label",text:Le.newBest?"New best":"Best"}),De("strong",{text:q(Math.max(r,ge))})])]),Le.results.length?De("dl",{class:"toki-results"},Le.results.flatMap(ye=>[De("dt",{text:Ln(ye.label)}),De("dd",{text:Ln(ye.value)})])):null,De("div",{class:"toki-row"},[Oe("toki-again","Play again",Qe,!0),!xe&&Wg&&me.resume&&gn.hasContinue()?Oe("toki-continue","Continue",()=>gn.offerContinue()):null,K(),Oe("toki-title","Title",G)])])}else if(F==="settings")Q=De("div",{class:"toki-panel"},[De("h2",{text:"Settings"}),C("Volume",0,1,.05,n.volume,ge=>{n.volume=ge,D.gain.value=ge}),C("Look sensitivity",.2,3,.1,n.sensitivity,ge=>{n.sensitivity=ge}),A("Invert look up and down",n.invertY,ge=>{n.invertY=ge}),$e("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,ge=>{n.quality=ge,S.shadowMap.enabled=ge!=="low",R=1,P=!1,T=0,I(),s()}),A("Reduce motion",n.reducedMotion,ge=>{n.reducedMotion=ge}),De("div",{class:"toki-row"},[Oe("toki-back","Back",()=>Me(ct),!0)])]);else{const ge=[["Move",Hg[0][1],"Left stick"],["Look",Hg[1][1],"Right stick"],...we.map(q=>[t.actions[q],Gg[q].keyboard,Gg[q].controller]),["Pause","Esc or P","Start"]];Q=De("div",{class:"toki-panel"},[De("h2",{text:"Controls"}),De("table",{class:"toki-table"},[De("thead",{},[De("tr",{},[De("th",{text:""}),De("th",{text:"Keyboard and mouse"}),De("th",{text:"Controller"})])]),De("tbody",{},ge.map(([q,ye,ke])=>De("tr",{},[De("th",{text:q}),De("td",{text:ye}),De("td",{text:ke})])))]),De("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),De("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),De("div",{class:"toki-row"},[Oe("toki-back","Back",()=>Me(ct),!0)])])}w.replaceChildren(Q),w.scrollTop=0,It(Q.querySelector(".toki-primary"))}const L=()=>{var ge;const F=e.clientWidth||1,Q=e.clientHeight||1;I(),S.setSize(F,Q,!1),me.camera.aspect=F/Q,me.camera.updateProjectionMatrix(),c.width=F,c.height=Q,Y=null,he=!0,(ge=me.resize)==null||ge.call(me,F,Q)};new ResizeObserver(L).observe(e),L();const J=new k,re=new k;let Z=xu;const j=()=>{const F=me.scene,Q={...xu,environment:F.environment!==null,fog:F.fog!==null,post:typeof me.render=="function"};return F.traverseVisible(ge=>{if(ge instanceof Fc){Q.lights+=1,ge.castShadow&&(Q.shadowLights+=1);return}if(!(ge instanceof qe))return;Q.meshes+=1,ge.castShadow&&(Q.casters+=1);const q=Array.isArray(ge.material)?ge.material[0]:ge.material;q&&(q instanceof tt?(Q.lit+=1,(q.map||q.bumpMap||q.normalMap||q.roughnessMap)&&(Q.textured+=1),(q.bumpMap||q.normalMap)&&(Q.relief+=1),(Q.environment||q.envMap)&&(Q.reflecting+=1)):q instanceof qS||q instanceof YS||q instanceof sg?(Q.lit+=1,(q.map||q.bumpMap||q.normalMap)&&(Q.textured+=1),(q.bumpMap||q.normalMap)&&(Q.relief+=1),!(q instanceof sg)&&q.envMap&&(Q.reflecting+=1)):q instanceof No?Q.unlit+=1:Q.custom+=1)}),Q},_e=[];let N=performance.now(),se=0,oe=0;const Ee=F=>{var bt;const Q=(F-N)/1e3;N=F;const ge=Math.min(Math.max(Q,0),1/20);if(oe+=1,he){he=!1;const Rt=ae.layout();for(const Ut of ce)Ut(Rt)}ve==="playing"?(Ne.beginFrame(ge),me.update(ge,Ne),je+=1,Ke+=ge):(ve==="title"||ve==="ended")&&((bt=me.idle)==null||bt.call(me,ge)),S.info.reset(),me.render?me.render(S):S.render(me.scene,me.camera);const q=Q>.25;ve!=="paused"&&!q&&(_e.push(Q),_e.length>90&&_e.shift());const ye=_e.reduce((Rt,Ut)=>Rt+Ut,0)/Math.max(1,_e.length),ke=ye>0?1/ye:0;if(oe%6===0&&B.state==="running"){$.getFloatTimeDomainData(ee);let Rt=0;for(let Ut=0;Ut<ee.length;Ut+=1)Rt+=ee[Ut]*ee[Ut];V=Math.max(V,Math.sqrt(Rt/ee.length))}if(q)se=0;else if(ve!=="paused"&&_e.length>=45&&!P){if(T>0)ke<T*1.1&&(P=!0,R=1,I(),_e.length=0),T=0,se=0;else if(se=ke<50?se+Q:0,se>1.5&&R>.5){const Rt=R===1;Rt&&(T=ke),R=Math.max(.5,R*(Rt?.7:.85)),I(),se=0,_e.length=0}}(oe===2||oe%60===0)&&(Z=j());const Ae=me.snapshot();me.camera.getWorldPosition(re),me.camera.getWorldDirection(J);const at={phase:ve,score:Math.max(0,Math.floor(Ae.score||0)),progress:Math.min(1,Math.max(0,Ae.progress||0)),health:Math.min(1,Math.max(0,Ae.health??1)),stats:Ae.stats||{},tick:je,runSeconds:Ke,fps:ke,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:Z,audioPeak:V,camera:[re.x,re.y,re.z],yaw:Math.atan2(J.x,J.z),pitch:Math.asin(Math.max(-1,Math.min(1,J.y))),device:Ne.device};gn.report(at),oe===2&&gn.ready(),window.requestAnimationFrame(Ee)};Me("title"),window.requestAnimationFrame(Ee)}function ab(){const t=Aa.useRef(null),e=Aa.useRef(!1);return Aa.useEffect(()=>{e.current||!t.current||(e.current=!0,ob(Q3,t.current))},[]),nv.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}ox(document.getElementById("root")).render(nv.jsx(ab,{}));
