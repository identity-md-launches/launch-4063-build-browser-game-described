(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var Rv={exports:{}},Wu={},Cv={exports:{}},Tt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bl=Symbol.for("react.element"),Hx=Symbol.for("react.portal"),Vx=Symbol.for("react.fragment"),Wx=Symbol.for("react.strict_mode"),Xx=Symbol.for("react.profiler"),Yx=Symbol.for("react.provider"),qx=Symbol.for("react.context"),$x=Symbol.for("react.forward_ref"),Kx=Symbol.for("react.suspense"),Zx=Symbol.for("react.memo"),Qx=Symbol.for("react.lazy"),K0=Symbol.iterator;function Jx(t){return t===null||typeof t!="object"?null:(t=K0&&t[K0]||t["@@iterator"],typeof t=="function"?t:null)}var Pv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Lv=Object.assign,Iv={};function ia(t,e,n){this.props=t,this.context=e,this.refs=Iv,this.updater=n||Pv}ia.prototype.isReactComponent={};ia.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};ia.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Dv(){}Dv.prototype=ia.prototype;function yp(t,e,n){this.props=t,this.context=e,this.refs=Iv,this.updater=n||Pv}var Sp=yp.prototype=new Dv;Sp.constructor=yp;Lv(Sp,ia.prototype);Sp.isPureReactComponent=!0;var Z0=Array.isArray,Nv=Object.prototype.hasOwnProperty,wp={current:null},Uv={key:!0,ref:!0,__self:!0,__source:!0};function Fv(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Nv.call(e,i)&&!Uv.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:bl,type:t,key:s,ref:o,props:r,_owner:wp.current}}function jx(t,e){return{$$typeof:bl,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Ep(t){return typeof t=="object"&&t!==null&&t.$$typeof===bl}function eM(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Q0=/\/+/g;function vf(t,e){return typeof t=="object"&&t!==null&&t.key!=null?eM(""+t.key):e.toString(36)}function kc(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case bl:case Hx:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+vf(o,0):i,Z0(r)?(n="",t!=null&&(n=t.replace(Q0,"$&/")+"/"),kc(r,e,n,"",function(c){return c})):r!=null&&(Ep(r)&&(r=jx(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Q0,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Z0(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+vf(s,a);o+=kc(s,e,n,l,r)}else if(l=Jx(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+vf(s,a++),o+=kc(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Bl(t,e,n){if(t==null)return t;var i=[],r=0;return kc(t,i,"","",function(s){return e.call(n,s,r++)}),i}function tM(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Kn={current:null},Bc={transition:null},nM={ReactCurrentDispatcher:Kn,ReactCurrentBatchConfig:Bc,ReactCurrentOwner:wp};function Ov(){throw Error("act(...) is not supported in production builds of React.")}Tt.Children={map:Bl,forEach:function(t,e,n){Bl(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Bl(t,function(){e++}),e},toArray:function(t){return Bl(t,function(e){return e})||[]},only:function(t){if(!Ep(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Tt.Component=ia;Tt.Fragment=Vx;Tt.Profiler=Xx;Tt.PureComponent=yp;Tt.StrictMode=Wx;Tt.Suspense=Kx;Tt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=nM;Tt.act=Ov;Tt.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=Lv({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=wp.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)Nv.call(e,l)&&!Uv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:bl,type:t.type,key:r,ref:s,props:i,_owner:o}};Tt.createContext=function(t){return t={$$typeof:qx,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Yx,_context:t},t.Consumer=t};Tt.createElement=Fv;Tt.createFactory=function(t){var e=Fv.bind(null,t);return e.type=t,e};Tt.createRef=function(){return{current:null}};Tt.forwardRef=function(t){return{$$typeof:$x,render:t}};Tt.isValidElement=Ep;Tt.lazy=function(t){return{$$typeof:Qx,_payload:{_status:-1,_result:t},_init:tM}};Tt.memo=function(t,e){return{$$typeof:Zx,type:t,compare:e===void 0?null:e}};Tt.startTransition=function(t){var e=Bc.transition;Bc.transition={};try{t()}finally{Bc.transition=e}};Tt.unstable_act=Ov;Tt.useCallback=function(t,e){return Kn.current.useCallback(t,e)};Tt.useContext=function(t){return Kn.current.useContext(t)};Tt.useDebugValue=function(){};Tt.useDeferredValue=function(t){return Kn.current.useDeferredValue(t)};Tt.useEffect=function(t,e){return Kn.current.useEffect(t,e)};Tt.useId=function(){return Kn.current.useId()};Tt.useImperativeHandle=function(t,e,n){return Kn.current.useImperativeHandle(t,e,n)};Tt.useInsertionEffect=function(t,e){return Kn.current.useInsertionEffect(t,e)};Tt.useLayoutEffect=function(t,e){return Kn.current.useLayoutEffect(t,e)};Tt.useMemo=function(t,e){return Kn.current.useMemo(t,e)};Tt.useReducer=function(t,e,n){return Kn.current.useReducer(t,e,n)};Tt.useRef=function(t){return Kn.current.useRef(t)};Tt.useState=function(t){return Kn.current.useState(t)};Tt.useSyncExternalStore=function(t,e,n){return Kn.current.useSyncExternalStore(t,e,n)};Tt.useTransition=function(){return Kn.current.useTransition()};Tt.version="18.3.1";Cv.exports=Tt;var Ga=Cv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var iM=Ga,rM=Symbol.for("react.element"),sM=Symbol.for("react.fragment"),oM=Object.prototype.hasOwnProperty,aM=iM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,lM={key:!0,ref:!0,__self:!0,__source:!0};function zv(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)oM.call(e,i)&&!lM.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:rM,type:t,key:s,ref:o,props:r,_owner:aM.current}}Wu.Fragment=sM;Wu.jsx=zv;Wu.jsxs=zv;Rv.exports=Wu;var kv=Rv.exports;const Gc={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},cM="arcade-sdk",uM="arcade-host",Bv=2,Cd=/^[a-z][a-z0-9-]{1,23}$/,Gv=4096;let Hc={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:Gc,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},J0=!1,Pd=new Set,Ld="",Id=null,Ha=!1,Dd=null,La=!1,Vc="",Ia=null;function Cs(t){window.parent!==window&&window.parent.postMessage({ns:cM,v:Bv,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==uM||e.v!==Bv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Pd=new Set(e.owned.filter(n=>typeof n=="string"&&Cd.test(n))),typeof e.saved=="string"&&e.saved.length<=Gv&&(Ld=e.saved),La=e.store===!0,Vc=typeof e.coin=="string"&&Cd.test(e.coin)?e.coin:"",Ia==null||Ia(),Ia=null):e.type==="continue"&&Ha&&Id?(Ha=!1,Id()):e.type==="pause"&&Dd&&Dd())});function fM(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);Ia=()=>{window.clearTimeout(n),e()},Cs({type:"hello"})})}const Ln={ready(){J0||(J0=!0,Cs({type:"ready"}))},gameplayStart(){Ha=!1,Cs({type:"gameplayStart"})},gameOver(t,e){Ha=!e,Cs({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){Hc=t},owns(t){return Pd.has(t)},setOwnedForPreview(t){Pd=new Set(t.filter(e=>Cd.test(e)))},onContinue(t){Id=t},onPause(t){Dd=t},hasStore(){return La},hasContinue(){return La&&Vc!==""},openStore(){La&&Cs({type:"store"})},offerContinue(){La&&Vc&&Ha&&Cs({type:"store",item:Vc})},loadSaved(){return Ld},save(t){t.length>Gv||(Ld=t,Cs({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Hc,stats:{...Hc.stats},camera:[...Hc.camera]}),writable:!1,configurable:!1});var Hv={exports:{}},Mi={},Vv={exports:{}},Wv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e($,B){var G=$.length;$.push(B);e:for(;0<G;){var Y=G-1>>>1,ie=$[Y];if(0<r(ie,B))$[Y]=B,$[G]=ie,G=Y;else break e}}function n($){return $.length===0?null:$[0]}function i($){if($.length===0)return null;var B=$[0],G=$.pop();if(G!==B){$[0]=G;e:for(var Y=0,ie=$.length,xe=ie>>>1;Y<xe;){var k=2*(Y+1)-1,ee=$[k],de=k+1,me=$[de];if(0>r(ee,G))de<ie&&0>r(me,ee)?($[Y]=me,$[de]=G,Y=de):($[Y]=ee,$[k]=G,Y=k);else if(de<ie&&0>r(me,G))$[Y]=me,$[de]=G,Y=de;else break e}}return B}function r($,B){var G=$.sortIndex-B.sortIndex;return G!==0?G:$.id-B.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],c=[],u=1,h=null,d=3,m=!1,v=!1,_=!1,g=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,p=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function M($){for(var B=n(c);B!==null;){if(B.callback===null)i(c);else if(B.startTime<=$)i(c),B.sortIndex=B.expirationTime,e(l,B);else break;B=n(c)}}function x($){if(_=!1,M($),!v)if(n(l)!==null)v=!0,X(w);else{var B=n(c);B!==null&&z(x,B.startTime-$)}}function w($,B){v=!1,_&&(_=!1,f(S),S=-1),m=!0;var G=d;try{for(M(B),h=n(l);h!==null&&(!(h.expirationTime>B)||$&&!D());){var Y=h.callback;if(typeof Y=="function"){h.callback=null,d=h.priorityLevel;var ie=Y(h.expirationTime<=B);B=t.unstable_now(),typeof ie=="function"?h.callback=ie:h===n(l)&&i(l),M(B)}else i(l);h=n(l)}if(h!==null)var xe=!0;else{var k=n(c);k!==null&&z(x,k.startTime-B),xe=!1}return xe}finally{h=null,d=G,m=!1}}var E=!1,y=null,S=-1,L=5,A=-1;function D(){return!(t.unstable_now()-A<L)}function H(){if(y!==null){var $=t.unstable_now();A=$;var B=!0;try{B=y(!0,$)}finally{B?F():(E=!1,y=null)}}else E=!1}var F;if(typeof p=="function")F=function(){p(H)};else if(typeof MessageChannel<"u"){var C=new MessageChannel,N=C.port2;C.port1.onmessage=H,F=function(){N.postMessage(null)}}else F=function(){g(H,0)};function X($){y=$,E||(E=!0,F())}function z($,B){S=g(function(){$(t.unstable_now())},B)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function($){$.callback=null},t.unstable_continueExecution=function(){v||m||(v=!0,X(w))},t.unstable_forceFrameRate=function($){0>$||125<$?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):L=0<$?Math.floor(1e3/$):5},t.unstable_getCurrentPriorityLevel=function(){return d},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function($){switch(d){case 1:case 2:case 3:var B=3;break;default:B=d}var G=d;d=B;try{return $()}finally{d=G}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function($,B){switch($){case 1:case 2:case 3:case 4:case 5:break;default:$=3}var G=d;d=$;try{return B()}finally{d=G}},t.unstable_scheduleCallback=function($,B,G){var Y=t.unstable_now();switch(typeof G=="object"&&G!==null?(G=G.delay,G=typeof G=="number"&&0<G?Y+G:Y):G=Y,$){case 1:var ie=-1;break;case 2:ie=250;break;case 5:ie=1073741823;break;case 4:ie=1e4;break;default:ie=5e3}return ie=G+ie,$={id:u++,callback:B,priorityLevel:$,startTime:G,expirationTime:ie,sortIndex:-1},G>Y?($.sortIndex=G,e(c,$),n(l)===null&&$===n(c)&&(_?(f(S),S=-1):_=!0,z(x,G-Y))):($.sortIndex=ie,e(l,$),v||m||(v=!0,X(w))),$},t.unstable_shouldYield=D,t.unstable_wrapCallback=function($){var B=d;return function(){var G=d;d=B;try{return $.apply(this,arguments)}finally{d=G}}}})(Wv);Vv.exports=Wv;var dM=Vv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hM=Ga,_i=dM;function Ae(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Xv=new Set,tl={};function qs(t,e){Bo(t,e),Bo(t+"Capture",e)}function Bo(t,e){for(tl[t]=e,t=0;t<e.length;t++)Xv.add(e[t])}var br=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Nd=Object.prototype.hasOwnProperty,pM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,j0={},em={};function mM(t){return Nd.call(em,t)?!0:Nd.call(j0,t)?!1:pM.test(t)?em[t]=!0:(j0[t]=!0,!1)}function gM(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function vM(t,e,n,i){if(e===null||typeof e>"u"||gM(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Zn(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var Pn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Pn[t]=new Zn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Pn[e]=new Zn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Pn[t]=new Zn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Pn[t]=new Zn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Pn[t]=new Zn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Pn[t]=new Zn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Pn[t]=new Zn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Pn[t]=new Zn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Pn[t]=new Zn(t,5,!1,t.toLowerCase(),null,!1,!1)});var Tp=/[\-:]([a-z])/g;function Ap(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Tp,Ap);Pn[e]=new Zn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Tp,Ap);Pn[e]=new Zn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Tp,Ap);Pn[e]=new Zn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Pn[t]=new Zn(t,1,!1,t.toLowerCase(),null,!1,!1)});Pn.xlinkHref=new Zn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Pn[t]=new Zn(t,1,!1,t.toLowerCase(),null,!0,!0)});function bp(t,e,n,i){var r=Pn.hasOwnProperty(e)?Pn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(vM(e,n,r,i)&&(n=null),i||r===null?mM(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Dr=hM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Gl=Symbol.for("react.element"),yo=Symbol.for("react.portal"),So=Symbol.for("react.fragment"),Rp=Symbol.for("react.strict_mode"),Ud=Symbol.for("react.profiler"),Yv=Symbol.for("react.provider"),qv=Symbol.for("react.context"),Cp=Symbol.for("react.forward_ref"),Fd=Symbol.for("react.suspense"),Od=Symbol.for("react.suspense_list"),Pp=Symbol.for("react.memo"),Wr=Symbol.for("react.lazy"),$v=Symbol.for("react.offscreen"),tm=Symbol.iterator;function fa(t){return t===null||typeof t!="object"?null:(t=tm&&t[tm]||t["@@iterator"],typeof t=="function"?t:null)}var Jt=Object.assign,_f;function Da(t){if(_f===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);_f=e&&e[1]||""}return`
`+_f+t}var xf=!1;function Mf(t,e){if(!t||xf)return"";xf=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{xf=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Da(t):""}function _M(t){switch(t.tag){case 5:return Da(t.type);case 16:return Da("Lazy");case 13:return Da("Suspense");case 19:return Da("SuspenseList");case 0:case 2:case 15:return t=Mf(t.type,!1),t;case 11:return t=Mf(t.type.render,!1),t;case 1:return t=Mf(t.type,!0),t;default:return""}}function zd(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case So:return"Fragment";case yo:return"Portal";case Ud:return"Profiler";case Rp:return"StrictMode";case Fd:return"Suspense";case Od:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case qv:return(t.displayName||"Context")+".Consumer";case Yv:return(t._context.displayName||"Context")+".Provider";case Cp:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Pp:return e=t.displayName||null,e!==null?e:zd(t.type)||"Memo";case Wr:e=t._payload,t=t._init;try{return zd(t(e))}catch{}}return null}function xM(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return zd(e);case 8:return e===Rp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function fs(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Kv(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function MM(t){var e=Kv(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Hl(t){t._valueTracker||(t._valueTracker=MM(t))}function Zv(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=Kv(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function cu(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function kd(t,e){var n=e.checked;return Jt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function nm(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=fs(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Qv(t,e){e=e.checked,e!=null&&bp(t,"checked",e,!1)}function Bd(t,e){Qv(t,e);var n=fs(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Gd(t,e.type,n):e.hasOwnProperty("defaultValue")&&Gd(t,e.type,fs(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function im(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Gd(t,e,n){(e!=="number"||cu(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Na=Array.isArray;function Do(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+fs(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Hd(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Ae(91));return Jt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function rm(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(Ae(92));if(Na(n)){if(1<n.length)throw Error(Ae(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:fs(n)}}function Jv(t,e){var n=fs(e.value),i=fs(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function sm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function jv(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Vd(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?jv(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Vl,e_=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Vl=Vl||document.createElement("div"),Vl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Vl.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function nl(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Va={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},yM=["Webkit","ms","Moz","O"];Object.keys(Va).forEach(function(t){yM.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Va[e]=Va[t]})});function t_(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Va.hasOwnProperty(t)&&Va[t]?(""+e).trim():e+"px"}function n_(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=t_(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var SM=Jt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Wd(t,e){if(e){if(SM[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Ae(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Ae(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Ae(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Ae(62))}}function Xd(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Yd=null;function Lp(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var qd=null,No=null,Uo=null;function om(t){if(t=Pl(t)){if(typeof qd!="function")throw Error(Ae(280));var e=t.stateNode;e&&(e=Ku(e),qd(t.stateNode,t.type,e))}}function i_(t){No?Uo?Uo.push(t):Uo=[t]:No=t}function r_(){if(No){var t=No,e=Uo;if(Uo=No=null,om(t),e)for(t=0;t<e.length;t++)om(e[t])}}function s_(t,e){return t(e)}function o_(){}var yf=!1;function a_(t,e,n){if(yf)return t(e,n);yf=!0;try{return s_(t,e,n)}finally{yf=!1,(No!==null||Uo!==null)&&(o_(),r_())}}function il(t,e){var n=t.stateNode;if(n===null)return null;var i=Ku(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(Ae(231,e,typeof n));return n}var $d=!1;if(br)try{var da={};Object.defineProperty(da,"passive",{get:function(){$d=!0}}),window.addEventListener("test",da,da),window.removeEventListener("test",da,da)}catch{$d=!1}function wM(t,e,n,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(u){this.onError(u)}}var Wa=!1,uu=null,fu=!1,Kd=null,EM={onError:function(t){Wa=!0,uu=t}};function TM(t,e,n,i,r,s,o,a,l){Wa=!1,uu=null,wM.apply(EM,arguments)}function AM(t,e,n,i,r,s,o,a,l){if(TM.apply(this,arguments),Wa){if(Wa){var c=uu;Wa=!1,uu=null}else throw Error(Ae(198));fu||(fu=!0,Kd=c)}}function $s(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function l_(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function am(t){if($s(t)!==t)throw Error(Ae(188))}function bM(t){var e=t.alternate;if(!e){if(e=$s(t),e===null)throw Error(Ae(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return am(r),t;if(s===i)return am(r),e;s=s.sibling}throw Error(Ae(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(Ae(189))}}if(n.alternate!==i)throw Error(Ae(190))}if(n.tag!==3)throw Error(Ae(188));return n.stateNode.current===n?t:e}function c_(t){return t=bM(t),t!==null?u_(t):null}function u_(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=u_(t);if(e!==null)return e;t=t.sibling}return null}var f_=_i.unstable_scheduleCallback,lm=_i.unstable_cancelCallback,RM=_i.unstable_shouldYield,CM=_i.unstable_requestPaint,rn=_i.unstable_now,PM=_i.unstable_getCurrentPriorityLevel,Ip=_i.unstable_ImmediatePriority,d_=_i.unstable_UserBlockingPriority,du=_i.unstable_NormalPriority,LM=_i.unstable_LowPriority,h_=_i.unstable_IdlePriority,Xu=null,sr=null;function IM(t){if(sr&&typeof sr.onCommitFiberRoot=="function")try{sr.onCommitFiberRoot(Xu,t,void 0,(t.current.flags&128)===128)}catch{}}var Xi=Math.clz32?Math.clz32:UM,DM=Math.log,NM=Math.LN2;function UM(t){return t>>>=0,t===0?32:31-(DM(t)/NM|0)|0}var Wl=64,Xl=4194304;function Ua(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function hu(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=Ua(a):(s&=o,s!==0&&(i=Ua(s)))}else o=n&~r,o!==0?i=Ua(o):s!==0&&(i=Ua(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Xi(e),r=1<<n,i|=t[n],e&=~r;return i}function FM(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function OM(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-Xi(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=FM(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function Zd(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function p_(){var t=Wl;return Wl<<=1,!(Wl&4194240)&&(Wl=64),t}function Sf(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Rl(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Xi(e),t[e]=n}function zM(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Xi(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Dp(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Xi(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var zt=0;function m_(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var g_,Np,v_,__,x_,Qd=!1,Yl=[],ts=null,ns=null,is=null,rl=new Map,sl=new Map,qr=[],kM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function cm(t,e){switch(t){case"focusin":case"focusout":ts=null;break;case"dragenter":case"dragleave":ns=null;break;case"mouseover":case"mouseout":is=null;break;case"pointerover":case"pointerout":rl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":sl.delete(e.pointerId)}}function ha(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Pl(e),e!==null&&Np(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function BM(t,e,n,i,r){switch(e){case"focusin":return ts=ha(ts,t,e,n,i,r),!0;case"dragenter":return ns=ha(ns,t,e,n,i,r),!0;case"mouseover":return is=ha(is,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return rl.set(s,ha(rl.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,sl.set(s,ha(sl.get(s)||null,t,e,n,i,r)),!0}return!1}function M_(t){var e=Is(t.target);if(e!==null){var n=$s(e);if(n!==null){if(e=n.tag,e===13){if(e=l_(n),e!==null){t.blockedOn=e,x_(t.priority,function(){v_(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Wc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Jd(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Yd=i,n.target.dispatchEvent(i),Yd=null}else return e=Pl(n),e!==null&&Np(e),t.blockedOn=n,!1;e.shift()}return!0}function um(t,e,n){Wc(t)&&n.delete(e)}function GM(){Qd=!1,ts!==null&&Wc(ts)&&(ts=null),ns!==null&&Wc(ns)&&(ns=null),is!==null&&Wc(is)&&(is=null),rl.forEach(um),sl.forEach(um)}function pa(t,e){t.blockedOn===e&&(t.blockedOn=null,Qd||(Qd=!0,_i.unstable_scheduleCallback(_i.unstable_NormalPriority,GM)))}function ol(t){function e(r){return pa(r,t)}if(0<Yl.length){pa(Yl[0],t);for(var n=1;n<Yl.length;n++){var i=Yl[n];i.blockedOn===t&&(i.blockedOn=null)}}for(ts!==null&&pa(ts,t),ns!==null&&pa(ns,t),is!==null&&pa(is,t),rl.forEach(e),sl.forEach(e),n=0;n<qr.length;n++)i=qr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<qr.length&&(n=qr[0],n.blockedOn===null);)M_(n),n.blockedOn===null&&qr.shift()}var Fo=Dr.ReactCurrentBatchConfig,pu=!0;function HM(t,e,n,i){var r=zt,s=Fo.transition;Fo.transition=null;try{zt=1,Up(t,e,n,i)}finally{zt=r,Fo.transition=s}}function VM(t,e,n,i){var r=zt,s=Fo.transition;Fo.transition=null;try{zt=4,Up(t,e,n,i)}finally{zt=r,Fo.transition=s}}function Up(t,e,n,i){if(pu){var r=Jd(t,e,n,i);if(r===null)If(t,e,i,mu,n),cm(t,i);else if(BM(r,t,e,n,i))i.stopPropagation();else if(cm(t,i),e&4&&-1<kM.indexOf(t)){for(;r!==null;){var s=Pl(r);if(s!==null&&g_(s),s=Jd(t,e,n,i),s===null&&If(t,e,i,mu,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else If(t,e,i,null,n)}}var mu=null;function Jd(t,e,n,i){if(mu=null,t=Lp(i),t=Is(t),t!==null)if(e=$s(t),e===null)t=null;else if(n=e.tag,n===13){if(t=l_(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return mu=t,null}function y_(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(PM()){case Ip:return 1;case d_:return 4;case du:case LM:return 16;case h_:return 536870912;default:return 16}default:return 16}}var Qr=null,Fp=null,Xc=null;function S_(){if(Xc)return Xc;var t,e=Fp,n=e.length,i,r="value"in Qr?Qr.value:Qr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return Xc=r.slice(t,1<i?1-i:void 0)}function Yc(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function ql(){return!0}function fm(){return!1}function yi(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?ql:fm,this.isPropagationStopped=fm,this}return Jt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ql)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ql)},persist:function(){},isPersistent:ql}),e}var ra={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Op=yi(ra),Cl=Jt({},ra,{view:0,detail:0}),WM=yi(Cl),wf,Ef,ma,Yu=Jt({},Cl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:zp,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ma&&(ma&&t.type==="mousemove"?(wf=t.screenX-ma.screenX,Ef=t.screenY-ma.screenY):Ef=wf=0,ma=t),wf)},movementY:function(t){return"movementY"in t?t.movementY:Ef}}),dm=yi(Yu),XM=Jt({},Yu,{dataTransfer:0}),YM=yi(XM),qM=Jt({},Cl,{relatedTarget:0}),Tf=yi(qM),$M=Jt({},ra,{animationName:0,elapsedTime:0,pseudoElement:0}),KM=yi($M),ZM=Jt({},ra,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),QM=yi(ZM),JM=Jt({},ra,{data:0}),hm=yi(JM),jM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ey={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ty={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ny(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=ty[t])?!!e[t]:!1}function zp(){return ny}var iy=Jt({},Cl,{key:function(t){if(t.key){var e=jM[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Yc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?ey[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:zp,charCode:function(t){return t.type==="keypress"?Yc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Yc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),ry=yi(iy),sy=Jt({},Yu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),pm=yi(sy),oy=Jt({},Cl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:zp}),ay=yi(oy),ly=Jt({},ra,{propertyName:0,elapsedTime:0,pseudoElement:0}),cy=yi(ly),uy=Jt({},Yu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),fy=yi(uy),dy=[9,13,27,32],kp=br&&"CompositionEvent"in window,Xa=null;br&&"documentMode"in document&&(Xa=document.documentMode);var hy=br&&"TextEvent"in window&&!Xa,w_=br&&(!kp||Xa&&8<Xa&&11>=Xa),mm=" ",gm=!1;function E_(t,e){switch(t){case"keyup":return dy.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function T_(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var wo=!1;function py(t,e){switch(t){case"compositionend":return T_(e);case"keypress":return e.which!==32?null:(gm=!0,mm);case"textInput":return t=e.data,t===mm&&gm?null:t;default:return null}}function my(t,e){if(wo)return t==="compositionend"||!kp&&E_(t,e)?(t=S_(),Xc=Fp=Qr=null,wo=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return w_&&e.locale!=="ko"?null:e.data;default:return null}}var gy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function vm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!gy[t.type]:e==="textarea"}function A_(t,e,n,i){i_(i),e=gu(e,"onChange"),0<e.length&&(n=new Op("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Ya=null,al=null;function vy(t){O_(t,0)}function qu(t){var e=Ao(t);if(Zv(e))return t}function _y(t,e){if(t==="change")return e}var b_=!1;if(br){var Af;if(br){var bf="oninput"in document;if(!bf){var _m=document.createElement("div");_m.setAttribute("oninput","return;"),bf=typeof _m.oninput=="function"}Af=bf}else Af=!1;b_=Af&&(!document.documentMode||9<document.documentMode)}function xm(){Ya&&(Ya.detachEvent("onpropertychange",R_),al=Ya=null)}function R_(t){if(t.propertyName==="value"&&qu(al)){var e=[];A_(e,al,t,Lp(t)),a_(vy,e)}}function xy(t,e,n){t==="focusin"?(xm(),Ya=e,al=n,Ya.attachEvent("onpropertychange",R_)):t==="focusout"&&xm()}function My(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return qu(al)}function yy(t,e){if(t==="click")return qu(e)}function Sy(t,e){if(t==="input"||t==="change")return qu(e)}function wy(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var $i=typeof Object.is=="function"?Object.is:wy;function ll(t,e){if($i(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Nd.call(e,r)||!$i(t[r],e[r]))return!1}return!0}function Mm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function ym(t,e){var n=Mm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Mm(n)}}function C_(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?C_(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function P_(){for(var t=window,e=cu();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=cu(t.document)}return e}function Bp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function Ey(t){var e=P_(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&C_(n.ownerDocument.documentElement,n)){if(i!==null&&Bp(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=ym(n,s);var o=ym(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Ty=br&&"documentMode"in document&&11>=document.documentMode,Eo=null,jd=null,qa=null,eh=!1;function Sm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;eh||Eo==null||Eo!==cu(i)||(i=Eo,"selectionStart"in i&&Bp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),qa&&ll(qa,i)||(qa=i,i=gu(jd,"onSelect"),0<i.length&&(e=new Op("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Eo)))}function $l(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var To={animationend:$l("Animation","AnimationEnd"),animationiteration:$l("Animation","AnimationIteration"),animationstart:$l("Animation","AnimationStart"),transitionend:$l("Transition","TransitionEnd")},Rf={},L_={};br&&(L_=document.createElement("div").style,"AnimationEvent"in window||(delete To.animationend.animation,delete To.animationiteration.animation,delete To.animationstart.animation),"TransitionEvent"in window||delete To.transitionend.transition);function $u(t){if(Rf[t])return Rf[t];if(!To[t])return t;var e=To[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in L_)return Rf[t]=e[n];return t}var I_=$u("animationend"),D_=$u("animationiteration"),N_=$u("animationstart"),U_=$u("transitionend"),F_=new Map,wm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ms(t,e){F_.set(t,e),qs(e,[t])}for(var Cf=0;Cf<wm.length;Cf++){var Pf=wm[Cf],Ay=Pf.toLowerCase(),by=Pf[0].toUpperCase()+Pf.slice(1);ms(Ay,"on"+by)}ms(I_,"onAnimationEnd");ms(D_,"onAnimationIteration");ms(N_,"onAnimationStart");ms("dblclick","onDoubleClick");ms("focusin","onFocus");ms("focusout","onBlur");ms(U_,"onTransitionEnd");Bo("onMouseEnter",["mouseout","mouseover"]);Bo("onMouseLeave",["mouseout","mouseover"]);Bo("onPointerEnter",["pointerout","pointerover"]);Bo("onPointerLeave",["pointerout","pointerover"]);qs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));qs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));qs("onBeforeInput",["compositionend","keypress","textInput","paste"]);qs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));qs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));qs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Fa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ry=new Set("cancel close invalid load scroll toggle".split(" ").concat(Fa));function Em(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,AM(i,e,void 0,t),t.currentTarget=null}function O_(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;Em(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;Em(r,a,c),s=l}}}if(fu)throw t=Kd,fu=!1,Kd=null,t}function Gt(t,e){var n=e[sh];n===void 0&&(n=e[sh]=new Set);var i=t+"__bubble";n.has(i)||(z_(e,t,2,!1),n.add(i))}function Lf(t,e,n){var i=0;e&&(i|=4),z_(n,t,i,e)}var Kl="_reactListening"+Math.random().toString(36).slice(2);function cl(t){if(!t[Kl]){t[Kl]=!0,Xv.forEach(function(n){n!=="selectionchange"&&(Ry.has(n)||Lf(n,!1,t),Lf(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Kl]||(e[Kl]=!0,Lf("selectionchange",!1,e))}}function z_(t,e,n,i){switch(y_(e)){case 1:var r=HM;break;case 4:r=VM;break;default:r=Up}n=r.bind(null,e,n,t),r=void 0,!$d||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function If(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Is(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}a_(function(){var c=s,u=Lp(n),h=[];e:{var d=F_.get(t);if(d!==void 0){var m=Op,v=t;switch(t){case"keypress":if(Yc(n)===0)break e;case"keydown":case"keyup":m=ry;break;case"focusin":v="focus",m=Tf;break;case"focusout":v="blur",m=Tf;break;case"beforeblur":case"afterblur":m=Tf;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=dm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=YM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=ay;break;case I_:case D_:case N_:m=KM;break;case U_:m=cy;break;case"scroll":m=WM;break;case"wheel":m=fy;break;case"copy":case"cut":case"paste":m=QM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=pm}var _=(e&4)!==0,g=!_&&t==="scroll",f=_?d!==null?d+"Capture":null:d;_=[];for(var p=c,M;p!==null;){M=p;var x=M.stateNode;if(M.tag===5&&x!==null&&(M=x,f!==null&&(x=il(p,f),x!=null&&_.push(ul(p,x,M)))),g)break;p=p.return}0<_.length&&(d=new m(d,v,null,n,u),h.push({event:d,listeners:_}))}}if(!(e&7)){e:{if(d=t==="mouseover"||t==="pointerover",m=t==="mouseout"||t==="pointerout",d&&n!==Yd&&(v=n.relatedTarget||n.fromElement)&&(Is(v)||v[Rr]))break e;if((m||d)&&(d=u.window===u?u:(d=u.ownerDocument)?d.defaultView||d.parentWindow:window,m?(v=n.relatedTarget||n.toElement,m=c,v=v?Is(v):null,v!==null&&(g=$s(v),v!==g||v.tag!==5&&v.tag!==6)&&(v=null)):(m=null,v=c),m!==v)){if(_=dm,x="onMouseLeave",f="onMouseEnter",p="mouse",(t==="pointerout"||t==="pointerover")&&(_=pm,x="onPointerLeave",f="onPointerEnter",p="pointer"),g=m==null?d:Ao(m),M=v==null?d:Ao(v),d=new _(x,p+"leave",m,n,u),d.target=g,d.relatedTarget=M,x=null,Is(u)===c&&(_=new _(f,p+"enter",v,n,u),_.target=M,_.relatedTarget=g,x=_),g=x,m&&v)t:{for(_=m,f=v,p=0,M=_;M;M=Js(M))p++;for(M=0,x=f;x;x=Js(x))M++;for(;0<p-M;)_=Js(_),p--;for(;0<M-p;)f=Js(f),M--;for(;p--;){if(_===f||f!==null&&_===f.alternate)break t;_=Js(_),f=Js(f)}_=null}else _=null;m!==null&&Tm(h,d,m,_,!1),v!==null&&g!==null&&Tm(h,g,v,_,!0)}}e:{if(d=c?Ao(c):window,m=d.nodeName&&d.nodeName.toLowerCase(),m==="select"||m==="input"&&d.type==="file")var w=_y;else if(vm(d))if(b_)w=Sy;else{w=My;var E=xy}else(m=d.nodeName)&&m.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(w=yy);if(w&&(w=w(t,c))){A_(h,w,n,u);break e}E&&E(t,d,c),t==="focusout"&&(E=d._wrapperState)&&E.controlled&&d.type==="number"&&Gd(d,"number",d.value)}switch(E=c?Ao(c):window,t){case"focusin":(vm(E)||E.contentEditable==="true")&&(Eo=E,jd=c,qa=null);break;case"focusout":qa=jd=Eo=null;break;case"mousedown":eh=!0;break;case"contextmenu":case"mouseup":case"dragend":eh=!1,Sm(h,n,u);break;case"selectionchange":if(Ty)break;case"keydown":case"keyup":Sm(h,n,u)}var y;if(kp)e:{switch(t){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else wo?E_(t,n)&&(S="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(S="onCompositionStart");S&&(w_&&n.locale!=="ko"&&(wo||S!=="onCompositionStart"?S==="onCompositionEnd"&&wo&&(y=S_()):(Qr=u,Fp="value"in Qr?Qr.value:Qr.textContent,wo=!0)),E=gu(c,S),0<E.length&&(S=new hm(S,t,null,n,u),h.push({event:S,listeners:E}),y?S.data=y:(y=T_(n),y!==null&&(S.data=y)))),(y=hy?py(t,n):my(t,n))&&(c=gu(c,"onBeforeInput"),0<c.length&&(u=new hm("onBeforeInput","beforeinput",null,n,u),h.push({event:u,listeners:c}),u.data=y))}O_(h,e)})}function ul(t,e,n){return{instance:t,listener:e,currentTarget:n}}function gu(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=il(t,n),s!=null&&i.unshift(ul(t,s,r)),s=il(t,e),s!=null&&i.push(ul(t,s,r))),t=t.return}return i}function Js(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Tm(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=il(n,s),l!=null&&o.unshift(ul(n,l,a))):r||(l=il(n,s),l!=null&&o.push(ul(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var Cy=/\r\n?/g,Py=/\u0000|\uFFFD/g;function Am(t){return(typeof t=="string"?t:""+t).replace(Cy,`
`).replace(Py,"")}function Zl(t,e,n){if(e=Am(e),Am(t)!==e&&n)throw Error(Ae(425))}function vu(){}var th=null,nh=null;function ih(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var rh=typeof setTimeout=="function"?setTimeout:void 0,Ly=typeof clearTimeout=="function"?clearTimeout:void 0,bm=typeof Promise=="function"?Promise:void 0,Iy=typeof queueMicrotask=="function"?queueMicrotask:typeof bm<"u"?function(t){return bm.resolve(null).then(t).catch(Dy)}:rh;function Dy(t){setTimeout(function(){throw t})}function Df(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),ol(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);ol(e)}function rs(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Rm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var sa=Math.random().toString(36).slice(2),ir="__reactFiber$"+sa,fl="__reactProps$"+sa,Rr="__reactContainer$"+sa,sh="__reactEvents$"+sa,Ny="__reactListeners$"+sa,Uy="__reactHandles$"+sa;function Is(t){var e=t[ir];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Rr]||n[ir]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Rm(t);t!==null;){if(n=t[ir])return n;t=Rm(t)}return e}t=n,n=t.parentNode}return null}function Pl(t){return t=t[ir]||t[Rr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Ao(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(Ae(33))}function Ku(t){return t[fl]||null}var oh=[],bo=-1;function gs(t){return{current:t}}function Ht(t){0>bo||(t.current=oh[bo],oh[bo]=null,bo--)}function Bt(t,e){bo++,oh[bo]=t.current,t.current=e}var ds={},Bn=gs(ds),si=gs(!1),ks=ds;function Go(t,e){var n=t.type.contextTypes;if(!n)return ds;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function oi(t){return t=t.childContextTypes,t!=null}function _u(){Ht(si),Ht(Bn)}function Cm(t,e,n){if(Bn.current!==ds)throw Error(Ae(168));Bt(Bn,e),Bt(si,n)}function k_(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Ae(108,xM(t)||"Unknown",r));return Jt({},n,i)}function xu(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||ds,ks=Bn.current,Bt(Bn,t),Bt(si,si.current),!0}function Pm(t,e,n){var i=t.stateNode;if(!i)throw Error(Ae(169));n?(t=k_(t,e,ks),i.__reactInternalMemoizedMergedChildContext=t,Ht(si),Ht(Bn),Bt(Bn,t)):Ht(si),Bt(si,n)}var _r=null,Zu=!1,Nf=!1;function B_(t){_r===null?_r=[t]:_r.push(t)}function Fy(t){Zu=!0,B_(t)}function vs(){if(!Nf&&_r!==null){Nf=!0;var t=0,e=zt;try{var n=_r;for(zt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}_r=null,Zu=!1}catch(r){throw _r!==null&&(_r=_r.slice(t+1)),f_(Ip,vs),r}finally{zt=e,Nf=!1}}return null}var Ro=[],Co=0,Mu=null,yu=0,bi=[],Ri=0,Bs=null,yr=1,Sr="";function Ps(t,e){Ro[Co++]=yu,Ro[Co++]=Mu,Mu=t,yu=e}function G_(t,e,n){bi[Ri++]=yr,bi[Ri++]=Sr,bi[Ri++]=Bs,Bs=t;var i=yr;t=Sr;var r=32-Xi(i)-1;i&=~(1<<r),n+=1;var s=32-Xi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,yr=1<<32-Xi(e)+r|n<<r|i,Sr=s+t}else yr=1<<s|n<<r|i,Sr=t}function Gp(t){t.return!==null&&(Ps(t,1),G_(t,1,0))}function Hp(t){for(;t===Mu;)Mu=Ro[--Co],Ro[Co]=null,yu=Ro[--Co],Ro[Co]=null;for(;t===Bs;)Bs=bi[--Ri],bi[Ri]=null,Sr=bi[--Ri],bi[Ri]=null,yr=bi[--Ri],bi[Ri]=null}var gi=null,pi=null,Yt=!1,Gi=null;function H_(t,e){var n=Ci(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Lm(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,gi=t,pi=rs(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,gi=t,pi=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Bs!==null?{id:yr,overflow:Sr}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Ci(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,gi=t,pi=null,!0):!1;default:return!1}}function ah(t){return(t.mode&1)!==0&&(t.flags&128)===0}function lh(t){if(Yt){var e=pi;if(e){var n=e;if(!Lm(t,e)){if(ah(t))throw Error(Ae(418));e=rs(n.nextSibling);var i=gi;e&&Lm(t,e)?H_(i,n):(t.flags=t.flags&-4097|2,Yt=!1,gi=t)}}else{if(ah(t))throw Error(Ae(418));t.flags=t.flags&-4097|2,Yt=!1,gi=t}}}function Im(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;gi=t}function Ql(t){if(t!==gi)return!1;if(!Yt)return Im(t),Yt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!ih(t.type,t.memoizedProps)),e&&(e=pi)){if(ah(t))throw V_(),Error(Ae(418));for(;e;)H_(t,e),e=rs(e.nextSibling)}if(Im(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Ae(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){pi=rs(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}pi=null}}else pi=gi?rs(t.stateNode.nextSibling):null;return!0}function V_(){for(var t=pi;t;)t=rs(t.nextSibling)}function Ho(){pi=gi=null,Yt=!1}function Vp(t){Gi===null?Gi=[t]:Gi.push(t)}var Oy=Dr.ReactCurrentBatchConfig;function ga(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(Ae(309));var i=n.stateNode}if(!i)throw Error(Ae(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(Ae(284));if(!n._owner)throw Error(Ae(290,t))}return t}function Jl(t,e){throw t=Object.prototype.toString.call(e),Error(Ae(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Dm(t){var e=t._init;return e(t._payload)}function W_(t){function e(f,p){if(t){var M=f.deletions;M===null?(f.deletions=[p],f.flags|=16):M.push(p)}}function n(f,p){if(!t)return null;for(;p!==null;)e(f,p),p=p.sibling;return null}function i(f,p){for(f=new Map;p!==null;)p.key!==null?f.set(p.key,p):f.set(p.index,p),p=p.sibling;return f}function r(f,p){return f=ls(f,p),f.index=0,f.sibling=null,f}function s(f,p,M){return f.index=M,t?(M=f.alternate,M!==null?(M=M.index,M<p?(f.flags|=2,p):M):(f.flags|=2,p)):(f.flags|=1048576,p)}function o(f){return t&&f.alternate===null&&(f.flags|=2),f}function a(f,p,M,x){return p===null||p.tag!==6?(p=Gf(M,f.mode,x),p.return=f,p):(p=r(p,M),p.return=f,p)}function l(f,p,M,x){var w=M.type;return w===So?u(f,p,M.props.children,x,M.key):p!==null&&(p.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Wr&&Dm(w)===p.type)?(x=r(p,M.props),x.ref=ga(f,p,M),x.return=f,x):(x=jc(M.type,M.key,M.props,null,f.mode,x),x.ref=ga(f,p,M),x.return=f,x)}function c(f,p,M,x){return p===null||p.tag!==4||p.stateNode.containerInfo!==M.containerInfo||p.stateNode.implementation!==M.implementation?(p=Hf(M,f.mode,x),p.return=f,p):(p=r(p,M.children||[]),p.return=f,p)}function u(f,p,M,x,w){return p===null||p.tag!==7?(p=Os(M,f.mode,x,w),p.return=f,p):(p=r(p,M),p.return=f,p)}function h(f,p,M){if(typeof p=="string"&&p!==""||typeof p=="number")return p=Gf(""+p,f.mode,M),p.return=f,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Gl:return M=jc(p.type,p.key,p.props,null,f.mode,M),M.ref=ga(f,null,p),M.return=f,M;case yo:return p=Hf(p,f.mode,M),p.return=f,p;case Wr:var x=p._init;return h(f,x(p._payload),M)}if(Na(p)||fa(p))return p=Os(p,f.mode,M,null),p.return=f,p;Jl(f,p)}return null}function d(f,p,M,x){var w=p!==null?p.key:null;if(typeof M=="string"&&M!==""||typeof M=="number")return w!==null?null:a(f,p,""+M,x);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Gl:return M.key===w?l(f,p,M,x):null;case yo:return M.key===w?c(f,p,M,x):null;case Wr:return w=M._init,d(f,p,w(M._payload),x)}if(Na(M)||fa(M))return w!==null?null:u(f,p,M,x,null);Jl(f,M)}return null}function m(f,p,M,x,w){if(typeof x=="string"&&x!==""||typeof x=="number")return f=f.get(M)||null,a(p,f,""+x,w);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Gl:return f=f.get(x.key===null?M:x.key)||null,l(p,f,x,w);case yo:return f=f.get(x.key===null?M:x.key)||null,c(p,f,x,w);case Wr:var E=x._init;return m(f,p,M,E(x._payload),w)}if(Na(x)||fa(x))return f=f.get(M)||null,u(p,f,x,w,null);Jl(p,x)}return null}function v(f,p,M,x){for(var w=null,E=null,y=p,S=p=0,L=null;y!==null&&S<M.length;S++){y.index>S?(L=y,y=null):L=y.sibling;var A=d(f,y,M[S],x);if(A===null){y===null&&(y=L);break}t&&y&&A.alternate===null&&e(f,y),p=s(A,p,S),E===null?w=A:E.sibling=A,E=A,y=L}if(S===M.length)return n(f,y),Yt&&Ps(f,S),w;if(y===null){for(;S<M.length;S++)y=h(f,M[S],x),y!==null&&(p=s(y,p,S),E===null?w=y:E.sibling=y,E=y);return Yt&&Ps(f,S),w}for(y=i(f,y);S<M.length;S++)L=m(y,f,S,M[S],x),L!==null&&(t&&L.alternate!==null&&y.delete(L.key===null?S:L.key),p=s(L,p,S),E===null?w=L:E.sibling=L,E=L);return t&&y.forEach(function(D){return e(f,D)}),Yt&&Ps(f,S),w}function _(f,p,M,x){var w=fa(M);if(typeof w!="function")throw Error(Ae(150));if(M=w.call(M),M==null)throw Error(Ae(151));for(var E=w=null,y=p,S=p=0,L=null,A=M.next();y!==null&&!A.done;S++,A=M.next()){y.index>S?(L=y,y=null):L=y.sibling;var D=d(f,y,A.value,x);if(D===null){y===null&&(y=L);break}t&&y&&D.alternate===null&&e(f,y),p=s(D,p,S),E===null?w=D:E.sibling=D,E=D,y=L}if(A.done)return n(f,y),Yt&&Ps(f,S),w;if(y===null){for(;!A.done;S++,A=M.next())A=h(f,A.value,x),A!==null&&(p=s(A,p,S),E===null?w=A:E.sibling=A,E=A);return Yt&&Ps(f,S),w}for(y=i(f,y);!A.done;S++,A=M.next())A=m(y,f,S,A.value,x),A!==null&&(t&&A.alternate!==null&&y.delete(A.key===null?S:A.key),p=s(A,p,S),E===null?w=A:E.sibling=A,E=A);return t&&y.forEach(function(H){return e(f,H)}),Yt&&Ps(f,S),w}function g(f,p,M,x){if(typeof M=="object"&&M!==null&&M.type===So&&M.key===null&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case Gl:e:{for(var w=M.key,E=p;E!==null;){if(E.key===w){if(w=M.type,w===So){if(E.tag===7){n(f,E.sibling),p=r(E,M.props.children),p.return=f,f=p;break e}}else if(E.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Wr&&Dm(w)===E.type){n(f,E.sibling),p=r(E,M.props),p.ref=ga(f,E,M),p.return=f,f=p;break e}n(f,E);break}else e(f,E);E=E.sibling}M.type===So?(p=Os(M.props.children,f.mode,x,M.key),p.return=f,f=p):(x=jc(M.type,M.key,M.props,null,f.mode,x),x.ref=ga(f,p,M),x.return=f,f=x)}return o(f);case yo:e:{for(E=M.key;p!==null;){if(p.key===E)if(p.tag===4&&p.stateNode.containerInfo===M.containerInfo&&p.stateNode.implementation===M.implementation){n(f,p.sibling),p=r(p,M.children||[]),p.return=f,f=p;break e}else{n(f,p);break}else e(f,p);p=p.sibling}p=Hf(M,f.mode,x),p.return=f,f=p}return o(f);case Wr:return E=M._init,g(f,p,E(M._payload),x)}if(Na(M))return v(f,p,M,x);if(fa(M))return _(f,p,M,x);Jl(f,M)}return typeof M=="string"&&M!==""||typeof M=="number"?(M=""+M,p!==null&&p.tag===6?(n(f,p.sibling),p=r(p,M),p.return=f,f=p):(n(f,p),p=Gf(M,f.mode,x),p.return=f,f=p),o(f)):n(f,p)}return g}var Vo=W_(!0),X_=W_(!1),Su=gs(null),wu=null,Po=null,Wp=null;function Xp(){Wp=Po=wu=null}function Yp(t){var e=Su.current;Ht(Su),t._currentValue=e}function ch(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Oo(t,e){wu=t,Wp=Po=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(ni=!0),t.firstContext=null)}function Di(t){var e=t._currentValue;if(Wp!==t)if(t={context:t,memoizedValue:e,next:null},Po===null){if(wu===null)throw Error(Ae(308));Po=t,wu.dependencies={lanes:0,firstContext:t}}else Po=Po.next=t;return e}var Ds=null;function qp(t){Ds===null?Ds=[t]:Ds.push(t)}function Y_(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,qp(e)):(n.next=r.next,r.next=n),e.interleaved=n,Cr(t,i)}function Cr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Xr=!1;function $p(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function q_(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Er(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function ss(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,Pt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Cr(t,n)}return r=i.interleaved,r===null?(e.next=e,qp(i)):(e.next=r.next,r.next=e),i.interleaved=e,Cr(t,n)}function qc(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Dp(t,n)}}function Nm(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Eu(t,e,n,i){var r=t.updateQueue;Xr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var u=t.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==o&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,u=c=l=null,a=s;do{var d=a.lane,m=a.eventTime;if((i&d)===d){u!==null&&(u=u.next={eventTime:m,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var v=t,_=a;switch(d=e,m=n,_.tag){case 1:if(v=_.payload,typeof v=="function"){h=v.call(m,h,d);break e}h=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=_.payload,d=typeof v=="function"?v.call(m,h,d):v,d==null)break e;h=Jt({},h,d);break e;case 2:Xr=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,d=r.effects,d===null?r.effects=[a]:d.push(a))}else m={eventTime:m,lane:d,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(c=u=m,l=h):u=u.next=m,o|=d;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;d=a,a=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(u===null&&(l=h),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Hs|=o,t.lanes=o,t.memoizedState=h}}function Um(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(Ae(191,r));r.call(i)}}}var Ll={},or=gs(Ll),dl=gs(Ll),hl=gs(Ll);function Ns(t){if(t===Ll)throw Error(Ae(174));return t}function Kp(t,e){switch(Bt(hl,e),Bt(dl,t),Bt(or,Ll),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Vd(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Vd(e,t)}Ht(or),Bt(or,e)}function Wo(){Ht(or),Ht(dl),Ht(hl)}function $_(t){Ns(hl.current);var e=Ns(or.current),n=Vd(e,t.type);e!==n&&(Bt(dl,t),Bt(or,n))}function Zp(t){dl.current===t&&(Ht(or),Ht(dl))}var $t=gs(0);function Tu(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Uf=[];function Qp(){for(var t=0;t<Uf.length;t++)Uf[t]._workInProgressVersionPrimary=null;Uf.length=0}var $c=Dr.ReactCurrentDispatcher,Ff=Dr.ReactCurrentBatchConfig,Gs=0,Qt=null,fn=null,xn=null,Au=!1,$a=!1,pl=0,zy=0;function In(){throw Error(Ae(321))}function Jp(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!$i(t[n],e[n]))return!1;return!0}function jp(t,e,n,i,r,s){if(Gs=s,Qt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,$c.current=t===null||t.memoizedState===null?Hy:Vy,t=n(i,r),$a){s=0;do{if($a=!1,pl=0,25<=s)throw Error(Ae(301));s+=1,xn=fn=null,e.updateQueue=null,$c.current=Wy,t=n(i,r)}while($a)}if($c.current=bu,e=fn!==null&&fn.next!==null,Gs=0,xn=fn=Qt=null,Au=!1,e)throw Error(Ae(300));return t}function e0(){var t=pl!==0;return pl=0,t}function tr(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return xn===null?Qt.memoizedState=xn=t:xn=xn.next=t,xn}function Ni(){if(fn===null){var t=Qt.alternate;t=t!==null?t.memoizedState:null}else t=fn.next;var e=xn===null?Qt.memoizedState:xn.next;if(e!==null)xn=e,fn=t;else{if(t===null)throw Error(Ae(310));fn=t,t={memoizedState:fn.memoizedState,baseState:fn.baseState,baseQueue:fn.baseQueue,queue:fn.queue,next:null},xn===null?Qt.memoizedState=xn=t:xn=xn.next=t}return xn}function ml(t,e){return typeof e=="function"?e(t):e}function Of(t){var e=Ni(),n=e.queue;if(n===null)throw Error(Ae(311));n.lastRenderedReducer=t;var i=fn,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var u=c.lane;if((Gs&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var h={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Qt.lanes|=u,Hs|=u}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,$i(i,e.memoizedState)||(ni=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Qt.lanes|=s,Hs|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function zf(t){var e=Ni(),n=e.queue;if(n===null)throw Error(Ae(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);$i(s,e.memoizedState)||(ni=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function K_(){}function Z_(t,e){var n=Qt,i=Ni(),r=e(),s=!$i(i.memoizedState,r);if(s&&(i.memoizedState=r,ni=!0),i=i.queue,t0(j_.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||xn!==null&&xn.memoizedState.tag&1){if(n.flags|=2048,gl(9,J_.bind(null,n,i,r,e),void 0,null),yn===null)throw Error(Ae(349));Gs&30||Q_(n,e,r)}return r}function Q_(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Qt.updateQueue,e===null?(e={lastEffect:null,stores:null},Qt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function J_(t,e,n,i){e.value=n,e.getSnapshot=i,e1(e)&&t1(t)}function j_(t,e,n){return n(function(){e1(e)&&t1(t)})}function e1(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!$i(t,n)}catch{return!0}}function t1(t){var e=Cr(t,1);e!==null&&Yi(e,t,1,-1)}function Fm(t){var e=tr();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ml,lastRenderedState:t},e.queue=t,t=t.dispatch=Gy.bind(null,Qt,t),[e.memoizedState,t]}function gl(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Qt.updateQueue,e===null?(e={lastEffect:null,stores:null},Qt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function n1(){return Ni().memoizedState}function Kc(t,e,n,i){var r=tr();Qt.flags|=t,r.memoizedState=gl(1|e,n,void 0,i===void 0?null:i)}function Qu(t,e,n,i){var r=Ni();i=i===void 0?null:i;var s=void 0;if(fn!==null){var o=fn.memoizedState;if(s=o.destroy,i!==null&&Jp(i,o.deps)){r.memoizedState=gl(e,n,s,i);return}}Qt.flags|=t,r.memoizedState=gl(1|e,n,s,i)}function Om(t,e){return Kc(8390656,8,t,e)}function t0(t,e){return Qu(2048,8,t,e)}function i1(t,e){return Qu(4,2,t,e)}function r1(t,e){return Qu(4,4,t,e)}function s1(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function o1(t,e,n){return n=n!=null?n.concat([t]):null,Qu(4,4,s1.bind(null,e,t),n)}function n0(){}function a1(t,e){var n=Ni();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Jp(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function l1(t,e){var n=Ni();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Jp(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function c1(t,e,n){return Gs&21?($i(n,e)||(n=p_(),Qt.lanes|=n,Hs|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,ni=!0),t.memoizedState=n)}function ky(t,e){var n=zt;zt=n!==0&&4>n?n:4,t(!0);var i=Ff.transition;Ff.transition={};try{t(!1),e()}finally{zt=n,Ff.transition=i}}function u1(){return Ni().memoizedState}function By(t,e,n){var i=as(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},f1(t))d1(e,n);else if(n=Y_(t,e,n,i),n!==null){var r=Xn();Yi(n,t,i,r),h1(n,e,i)}}function Gy(t,e,n){var i=as(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(f1(t))d1(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,$i(a,o)){var l=e.interleaved;l===null?(r.next=r,qp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=Y_(t,e,r,i),n!==null&&(r=Xn(),Yi(n,t,i,r),h1(n,e,i))}}function f1(t){var e=t.alternate;return t===Qt||e!==null&&e===Qt}function d1(t,e){$a=Au=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function h1(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Dp(t,n)}}var bu={readContext:Di,useCallback:In,useContext:In,useEffect:In,useImperativeHandle:In,useInsertionEffect:In,useLayoutEffect:In,useMemo:In,useReducer:In,useRef:In,useState:In,useDebugValue:In,useDeferredValue:In,useTransition:In,useMutableSource:In,useSyncExternalStore:In,useId:In,unstable_isNewReconciler:!1},Hy={readContext:Di,useCallback:function(t,e){return tr().memoizedState=[t,e===void 0?null:e],t},useContext:Di,useEffect:Om,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Kc(4194308,4,s1.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Kc(4194308,4,t,e)},useInsertionEffect:function(t,e){return Kc(4,2,t,e)},useMemo:function(t,e){var n=tr();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=tr();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=By.bind(null,Qt,t),[i.memoizedState,t]},useRef:function(t){var e=tr();return t={current:t},e.memoizedState=t},useState:Fm,useDebugValue:n0,useDeferredValue:function(t){return tr().memoizedState=t},useTransition:function(){var t=Fm(!1),e=t[0];return t=ky.bind(null,t[1]),tr().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Qt,r=tr();if(Yt){if(n===void 0)throw Error(Ae(407));n=n()}else{if(n=e(),yn===null)throw Error(Ae(349));Gs&30||Q_(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Om(j_.bind(null,i,s,t),[t]),i.flags|=2048,gl(9,J_.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=tr(),e=yn.identifierPrefix;if(Yt){var n=Sr,i=yr;n=(i&~(1<<32-Xi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=pl++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=zy++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},Vy={readContext:Di,useCallback:a1,useContext:Di,useEffect:t0,useImperativeHandle:o1,useInsertionEffect:i1,useLayoutEffect:r1,useMemo:l1,useReducer:Of,useRef:n1,useState:function(){return Of(ml)},useDebugValue:n0,useDeferredValue:function(t){var e=Ni();return c1(e,fn.memoizedState,t)},useTransition:function(){var t=Of(ml)[0],e=Ni().memoizedState;return[t,e]},useMutableSource:K_,useSyncExternalStore:Z_,useId:u1,unstable_isNewReconciler:!1},Wy={readContext:Di,useCallback:a1,useContext:Di,useEffect:t0,useImperativeHandle:o1,useInsertionEffect:i1,useLayoutEffect:r1,useMemo:l1,useReducer:zf,useRef:n1,useState:function(){return zf(ml)},useDebugValue:n0,useDeferredValue:function(t){var e=Ni();return fn===null?e.memoizedState=t:c1(e,fn.memoizedState,t)},useTransition:function(){var t=zf(ml)[0],e=Ni().memoizedState;return[t,e]},useMutableSource:K_,useSyncExternalStore:Z_,useId:u1,unstable_isNewReconciler:!1};function ki(t,e){if(t&&t.defaultProps){e=Jt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function uh(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Jt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Ju={isMounted:function(t){return(t=t._reactInternals)?$s(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Xn(),r=as(t),s=Er(i,r);s.payload=e,n!=null&&(s.callback=n),e=ss(t,s,r),e!==null&&(Yi(e,t,r,i),qc(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Xn(),r=as(t),s=Er(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=ss(t,s,r),e!==null&&(Yi(e,t,r,i),qc(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Xn(),i=as(t),r=Er(n,i);r.tag=2,e!=null&&(r.callback=e),e=ss(t,r,i),e!==null&&(Yi(e,t,i,n),qc(e,t,i))}};function zm(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!ll(n,i)||!ll(r,s):!0}function p1(t,e,n){var i=!1,r=ds,s=e.contextType;return typeof s=="object"&&s!==null?s=Di(s):(r=oi(e)?ks:Bn.current,i=e.contextTypes,s=(i=i!=null)?Go(t,r):ds),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Ju,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function km(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Ju.enqueueReplaceState(e,e.state,null)}function fh(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},$p(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Di(s):(s=oi(e)?ks:Bn.current,r.context=Go(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(uh(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Ju.enqueueReplaceState(r,r.state,null),Eu(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function Xo(t,e){try{var n="",i=e;do n+=_M(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function kf(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function dh(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var Xy=typeof WeakMap=="function"?WeakMap:Map;function m1(t,e,n){n=Er(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Cu||(Cu=!0,Sh=i),dh(t,e)},n}function g1(t,e,n){n=Er(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){dh(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){dh(t,e),typeof i!="function"&&(os===null?os=new Set([this]):os.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function Bm(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new Xy;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=sS.bind(null,t,e,n),e.then(t,t))}function Gm(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Hm(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Er(-1,1),e.tag=2,ss(n,e,1))),n.lanes|=1),t)}var Yy=Dr.ReactCurrentOwner,ni=!1;function Vn(t,e,n,i){e.child=t===null?X_(e,null,n,i):Vo(e,t.child,n,i)}function Vm(t,e,n,i,r){n=n.render;var s=e.ref;return Oo(e,r),i=jp(t,e,n,i,s,r),n=e0(),t!==null&&!ni?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Pr(t,e,r)):(Yt&&n&&Gp(e),e.flags|=1,Vn(t,e,i,r),e.child)}function Wm(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!u0(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,v1(t,e,s,i,r)):(t=jc(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:ll,n(o,i)&&t.ref===e.ref)return Pr(t,e,r)}return e.flags|=1,t=ls(s,i),t.ref=e.ref,t.return=e,e.child=t}function v1(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(ll(s,i)&&t.ref===e.ref)if(ni=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(ni=!0);else return e.lanes=t.lanes,Pr(t,e,r)}return hh(t,e,n,i,r)}function _1(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Bt(Io,fi),fi|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Bt(Io,fi),fi|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,Bt(Io,fi),fi|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,Bt(Io,fi),fi|=i;return Vn(t,e,r,n),e.child}function x1(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function hh(t,e,n,i,r){var s=oi(n)?ks:Bn.current;return s=Go(e,s),Oo(e,r),n=jp(t,e,n,i,s,r),i=e0(),t!==null&&!ni?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Pr(t,e,r)):(Yt&&i&&Gp(e),e.flags|=1,Vn(t,e,n,r),e.child)}function Xm(t,e,n,i,r){if(oi(n)){var s=!0;xu(e)}else s=!1;if(Oo(e,r),e.stateNode===null)Zc(t,e),p1(e,n,i),fh(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=n.contextType;typeof c=="object"&&c!==null?c=Di(c):(c=oi(n)?ks:Bn.current,c=Go(e,c));var u=n.getDerivedStateFromProps,h=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&km(e,o,i,c),Xr=!1;var d=e.memoizedState;o.state=d,Eu(e,i,o,r),l=e.memoizedState,a!==i||d!==l||si.current||Xr?(typeof u=="function"&&(uh(e,n,u,i),l=e.memoizedState),(a=Xr||zm(e,n,a,i,d,l,c))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,q_(t,e),a=e.memoizedProps,c=e.type===e.elementType?a:ki(e.type,a),o.props=c,h=e.pendingProps,d=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=Di(l):(l=oi(n)?ks:Bn.current,l=Go(e,l));var m=n.getDerivedStateFromProps;(u=typeof m=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||d!==l)&&km(e,o,i,l),Xr=!1,d=e.memoizedState,o.state=d,Eu(e,i,o,r);var v=e.memoizedState;a!==h||d!==v||si.current||Xr?(typeof m=="function"&&(uh(e,n,m,i),v=e.memoizedState),(c=Xr||zm(e,n,c,i,d,v,l)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,v,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,v,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=v),o.props=i,o.state=v,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),i=!1)}return ph(t,e,n,i,s,r)}function ph(t,e,n,i,r,s){x1(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&Pm(e,n,!1),Pr(t,e,s);i=e.stateNode,Yy.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=Vo(e,t.child,null,s),e.child=Vo(e,null,a,s)):Vn(t,e,a,s),e.memoizedState=i.state,r&&Pm(e,n,!0),e.child}function M1(t){var e=t.stateNode;e.pendingContext?Cm(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Cm(t,e.context,!1),Kp(t,e.containerInfo)}function Ym(t,e,n,i,r){return Ho(),Vp(r),e.flags|=256,Vn(t,e,n,i),e.child}var mh={dehydrated:null,treeContext:null,retryLane:0};function gh(t){return{baseLanes:t,cachePool:null,transitions:null}}function y1(t,e,n){var i=e.pendingProps,r=$t.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),Bt($t,r&1),t===null)return lh(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=tf(o,i,0,null),t=Os(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=gh(n),e.memoizedState=mh,t):i0(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return qy(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=ls(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=ls(a,s):(s=Os(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?gh(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=mh,i}return s=t.child,t=s.sibling,i=ls(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function i0(t,e){return e=tf({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function jl(t,e,n,i){return i!==null&&Vp(i),Vo(e,t.child,null,n),t=i0(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function qy(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=kf(Error(Ae(422))),jl(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=tf({mode:"visible",children:i.children},r,0,null),s=Os(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Vo(e,t.child,null,o),e.child.memoizedState=gh(o),e.memoizedState=mh,s);if(!(e.mode&1))return jl(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Ae(419)),i=kf(s,i,void 0),jl(t,e,o,i)}if(a=(o&t.childLanes)!==0,ni||a){if(i=yn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Cr(t,r),Yi(i,t,r,-1))}return c0(),i=kf(Error(Ae(421))),jl(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=oS.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,pi=rs(r.nextSibling),gi=e,Yt=!0,Gi=null,t!==null&&(bi[Ri++]=yr,bi[Ri++]=Sr,bi[Ri++]=Bs,yr=t.id,Sr=t.overflow,Bs=e),e=i0(e,i.children),e.flags|=4096,e)}function qm(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),ch(t.return,e,n)}function Bf(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function S1(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Vn(t,e,i.children,n),i=$t.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&qm(t,n,e);else if(t.tag===19)qm(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(Bt($t,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Tu(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Bf(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Tu(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Bf(e,!0,n,null,s);break;case"together":Bf(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Zc(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Pr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Hs|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(Ae(153));if(e.child!==null){for(t=e.child,n=ls(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=ls(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function $y(t,e,n){switch(e.tag){case 3:M1(e),Ho();break;case 5:$_(e);break;case 1:oi(e.type)&&xu(e);break;case 4:Kp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Bt(Su,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Bt($t,$t.current&1),e.flags|=128,null):n&e.child.childLanes?y1(t,e,n):(Bt($t,$t.current&1),t=Pr(t,e,n),t!==null?t.sibling:null);Bt($t,$t.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return S1(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Bt($t,$t.current),i)break;return null;case 22:case 23:return e.lanes=0,_1(t,e,n)}return Pr(t,e,n)}var w1,vh,E1,T1;w1=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};vh=function(){};E1=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,Ns(or.current);var s=null;switch(n){case"input":r=kd(t,r),i=kd(t,i),s=[];break;case"select":r=Jt({},r,{value:void 0}),i=Jt({},i,{value:void 0}),s=[];break;case"textarea":r=Hd(t,r),i=Hd(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=vu)}Wd(n,i);var o;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(tl.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(tl.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Gt("scroll",t),s||a===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};T1=function(t,e,n,i){n!==i&&(e.flags|=4)};function va(t,e){if(!Yt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Dn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function Ky(t,e,n){var i=e.pendingProps;switch(Hp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Dn(e),null;case 1:return oi(e.type)&&_u(),Dn(e),null;case 3:return i=e.stateNode,Wo(),Ht(si),Ht(Bn),Qp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Ql(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Gi!==null&&(Th(Gi),Gi=null))),vh(t,e),Dn(e),null;case 5:Zp(e);var r=Ns(hl.current);if(n=e.type,t!==null&&e.stateNode!=null)E1(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Ae(166));return Dn(e),null}if(t=Ns(or.current),Ql(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[ir]=e,i[fl]=s,t=(e.mode&1)!==0,n){case"dialog":Gt("cancel",i),Gt("close",i);break;case"iframe":case"object":case"embed":Gt("load",i);break;case"video":case"audio":for(r=0;r<Fa.length;r++)Gt(Fa[r],i);break;case"source":Gt("error",i);break;case"img":case"image":case"link":Gt("error",i),Gt("load",i);break;case"details":Gt("toggle",i);break;case"input":nm(i,s),Gt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Gt("invalid",i);break;case"textarea":rm(i,s),Gt("invalid",i)}Wd(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Zl(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Zl(i.textContent,a,t),r=["children",""+a]):tl.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Gt("scroll",i)}switch(n){case"input":Hl(i),im(i,s,!0);break;case"textarea":Hl(i),sm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=vu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=jv(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[ir]=e,t[fl]=i,w1(t,e,!1,!1),e.stateNode=t;e:{switch(o=Xd(n,i),n){case"dialog":Gt("cancel",t),Gt("close",t),r=i;break;case"iframe":case"object":case"embed":Gt("load",t),r=i;break;case"video":case"audio":for(r=0;r<Fa.length;r++)Gt(Fa[r],t);r=i;break;case"source":Gt("error",t),r=i;break;case"img":case"image":case"link":Gt("error",t),Gt("load",t),r=i;break;case"details":Gt("toggle",t),r=i;break;case"input":nm(t,i),r=kd(t,i),Gt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Jt({},i,{value:void 0}),Gt("invalid",t);break;case"textarea":rm(t,i),r=Hd(t,i),Gt("invalid",t);break;default:r=i}Wd(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?n_(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&e_(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&nl(t,l):typeof l=="number"&&nl(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(tl.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Gt("scroll",t):l!=null&&bp(t,s,l,o))}switch(n){case"input":Hl(t),im(t,i,!1);break;case"textarea":Hl(t),sm(t);break;case"option":i.value!=null&&t.setAttribute("value",""+fs(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Do(t,!!i.multiple,s,!1):i.defaultValue!=null&&Do(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=vu)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Dn(e),null;case 6:if(t&&e.stateNode!=null)T1(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Ae(166));if(n=Ns(hl.current),Ns(or.current),Ql(e)){if(i=e.stateNode,n=e.memoizedProps,i[ir]=e,(s=i.nodeValue!==n)&&(t=gi,t!==null))switch(t.tag){case 3:Zl(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Zl(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[ir]=e,e.stateNode=i}return Dn(e),null;case 13:if(Ht($t),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Yt&&pi!==null&&e.mode&1&&!(e.flags&128))V_(),Ho(),e.flags|=98560,s=!1;else if(s=Ql(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(Ae(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Ae(317));s[ir]=e}else Ho(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Dn(e),s=!1}else Gi!==null&&(Th(Gi),Gi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||$t.current&1?pn===0&&(pn=3):c0())),e.updateQueue!==null&&(e.flags|=4),Dn(e),null);case 4:return Wo(),vh(t,e),t===null&&cl(e.stateNode.containerInfo),Dn(e),null;case 10:return Yp(e.type._context),Dn(e),null;case 17:return oi(e.type)&&_u(),Dn(e),null;case 19:if(Ht($t),s=e.memoizedState,s===null)return Dn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)va(s,!1);else{if(pn!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=Tu(t),o!==null){for(e.flags|=128,va(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Bt($t,$t.current&1|2),e.child}t=t.sibling}s.tail!==null&&rn()>Yo&&(e.flags|=128,i=!0,va(s,!1),e.lanes=4194304)}else{if(!i)if(t=Tu(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),va(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Yt)return Dn(e),null}else 2*rn()-s.renderingStartTime>Yo&&n!==1073741824&&(e.flags|=128,i=!0,va(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=rn(),e.sibling=null,n=$t.current,Bt($t,i?n&1|2:n&1),e):(Dn(e),null);case 22:case 23:return l0(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?fi&1073741824&&(Dn(e),e.subtreeFlags&6&&(e.flags|=8192)):Dn(e),null;case 24:return null;case 25:return null}throw Error(Ae(156,e.tag))}function Zy(t,e){switch(Hp(e),e.tag){case 1:return oi(e.type)&&_u(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Wo(),Ht(si),Ht(Bn),Qp(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Zp(e),null;case 13:if(Ht($t),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(Ae(340));Ho()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Ht($t),null;case 4:return Wo(),null;case 10:return Yp(e.type._context),null;case 22:case 23:return l0(),null;case 24:return null;default:return null}}var ec=!1,On=!1,Qy=typeof WeakSet=="function"?WeakSet:Set,Ye=null;function Lo(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){en(t,e,i)}else n.current=null}function _h(t,e,n){try{n()}catch(i){en(t,e,i)}}var $m=!1;function Jy(t,e){if(th=pu,t=P_(),Bp(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,c=0,u=0,h=t,d=null;t:for(;;){for(var m;h!==n||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(m=h.firstChild)!==null;)d=h,h=m;for(;;){if(h===t)break t;if(d===n&&++c===r&&(a=o),d===s&&++u===i&&(l=o),(m=h.nextSibling)!==null)break;h=d,d=h.parentNode}h=m}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(nh={focusedElem:t,selectionRange:n},pu=!1,Ye=e;Ye!==null;)if(e=Ye,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Ye=t;else for(;Ye!==null;){e=Ye;try{var v=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var _=v.memoizedProps,g=v.memoizedState,f=e.stateNode,p=f.getSnapshotBeforeUpdate(e.elementType===e.type?_:ki(e.type,_),g);f.__reactInternalSnapshotBeforeUpdate=p}break;case 3:var M=e.stateNode.containerInfo;M.nodeType===1?M.textContent="":M.nodeType===9&&M.documentElement&&M.removeChild(M.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Ae(163))}}catch(x){en(e,e.return,x)}if(t=e.sibling,t!==null){t.return=e.return,Ye=t;break}Ye=e.return}return v=$m,$m=!1,v}function Ka(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&_h(e,n,s)}r=r.next}while(r!==i)}}function ju(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function xh(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function A1(t){var e=t.alternate;e!==null&&(t.alternate=null,A1(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[ir],delete e[fl],delete e[sh],delete e[Ny],delete e[Uy])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function b1(t){return t.tag===5||t.tag===3||t.tag===4}function Km(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||b1(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Mh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=vu));else if(i!==4&&(t=t.child,t!==null))for(Mh(t,e,n),t=t.sibling;t!==null;)Mh(t,e,n),t=t.sibling}function yh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(yh(t,e,n),t=t.sibling;t!==null;)yh(t,e,n),t=t.sibling}var An=null,Bi=!1;function Fr(t,e,n){for(n=n.child;n!==null;)R1(t,e,n),n=n.sibling}function R1(t,e,n){if(sr&&typeof sr.onCommitFiberUnmount=="function")try{sr.onCommitFiberUnmount(Xu,n)}catch{}switch(n.tag){case 5:On||Lo(n,e);case 6:var i=An,r=Bi;An=null,Fr(t,e,n),An=i,Bi=r,An!==null&&(Bi?(t=An,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):An.removeChild(n.stateNode));break;case 18:An!==null&&(Bi?(t=An,n=n.stateNode,t.nodeType===8?Df(t.parentNode,n):t.nodeType===1&&Df(t,n),ol(t)):Df(An,n.stateNode));break;case 4:i=An,r=Bi,An=n.stateNode.containerInfo,Bi=!0,Fr(t,e,n),An=i,Bi=r;break;case 0:case 11:case 14:case 15:if(!On&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&_h(n,e,o),r=r.next}while(r!==i)}Fr(t,e,n);break;case 1:if(!On&&(Lo(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){en(n,e,a)}Fr(t,e,n);break;case 21:Fr(t,e,n);break;case 22:n.mode&1?(On=(i=On)||n.memoizedState!==null,Fr(t,e,n),On=i):Fr(t,e,n);break;default:Fr(t,e,n)}}function Zm(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new Qy),e.forEach(function(i){var r=aS.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function Ui(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:An=a.stateNode,Bi=!1;break e;case 3:An=a.stateNode.containerInfo,Bi=!0;break e;case 4:An=a.stateNode.containerInfo,Bi=!0;break e}a=a.return}if(An===null)throw Error(Ae(160));R1(s,o,r),An=null,Bi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){en(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)C1(e,t),e=e.sibling}function C1(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Ui(e,t),Qi(t),i&4){try{Ka(3,t,t.return),ju(3,t)}catch(_){en(t,t.return,_)}try{Ka(5,t,t.return)}catch(_){en(t,t.return,_)}}break;case 1:Ui(e,t),Qi(t),i&512&&n!==null&&Lo(n,n.return);break;case 5:if(Ui(e,t),Qi(t),i&512&&n!==null&&Lo(n,n.return),t.flags&32){var r=t.stateNode;try{nl(r,"")}catch(_){en(t,t.return,_)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Qv(r,s),Xd(a,o);var c=Xd(a,s);for(o=0;o<l.length;o+=2){var u=l[o],h=l[o+1];u==="style"?n_(r,h):u==="dangerouslySetInnerHTML"?e_(r,h):u==="children"?nl(r,h):bp(r,u,h,c)}switch(a){case"input":Bd(r,s);break;case"textarea":Jv(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var m=s.value;m!=null?Do(r,!!s.multiple,m,!1):d!==!!s.multiple&&(s.defaultValue!=null?Do(r,!!s.multiple,s.defaultValue,!0):Do(r,!!s.multiple,s.multiple?[]:"",!1))}r[fl]=s}catch(_){en(t,t.return,_)}}break;case 6:if(Ui(e,t),Qi(t),i&4){if(t.stateNode===null)throw Error(Ae(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(_){en(t,t.return,_)}}break;case 3:if(Ui(e,t),Qi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{ol(e.containerInfo)}catch(_){en(t,t.return,_)}break;case 4:Ui(e,t),Qi(t);break;case 13:Ui(e,t),Qi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(o0=rn())),i&4&&Zm(t);break;case 22:if(u=n!==null&&n.memoizedState!==null,t.mode&1?(On=(c=On)||u,Ui(e,t),On=c):Ui(e,t),Qi(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!u&&t.mode&1)for(Ye=t,u=t.child;u!==null;){for(h=Ye=u;Ye!==null;){switch(d=Ye,m=d.child,d.tag){case 0:case 11:case 14:case 15:Ka(4,d,d.return);break;case 1:Lo(d,d.return);var v=d.stateNode;if(typeof v.componentWillUnmount=="function"){i=d,n=d.return;try{e=i,v.props=e.memoizedProps,v.state=e.memoizedState,v.componentWillUnmount()}catch(_){en(i,n,_)}}break;case 5:Lo(d,d.return);break;case 22:if(d.memoizedState!==null){Jm(h);continue}}m!==null?(m.return=d,Ye=m):Jm(h)}u=u.sibling}e:for(u=null,h=t;;){if(h.tag===5){if(u===null){u=h;try{r=h.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=t_("display",o))}catch(_){en(t,t.return,_)}}}else if(h.tag===6){if(u===null)try{h.stateNode.nodeValue=c?"":h.memoizedProps}catch(_){en(t,t.return,_)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===t)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===t)break e;for(;h.sibling===null;){if(h.return===null||h.return===t)break e;u===h&&(u=null),h=h.return}u===h&&(u=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Ui(e,t),Qi(t),i&4&&Zm(t);break;case 21:break;default:Ui(e,t),Qi(t)}}function Qi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(b1(n)){var i=n;break e}n=n.return}throw Error(Ae(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(nl(r,""),i.flags&=-33);var s=Km(t);yh(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=Km(t);Mh(t,a,o);break;default:throw Error(Ae(161))}}catch(l){en(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function jy(t,e,n){Ye=t,P1(t)}function P1(t,e,n){for(var i=(t.mode&1)!==0;Ye!==null;){var r=Ye,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||ec;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||On;a=ec;var c=On;if(ec=o,(On=l)&&!c)for(Ye=r;Ye!==null;)o=Ye,l=o.child,o.tag===22&&o.memoizedState!==null?jm(r):l!==null?(l.return=o,Ye=l):jm(r);for(;s!==null;)Ye=s,P1(s),s=s.sibling;Ye=r,ec=a,On=c}Qm(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ye=s):Qm(t)}}function Qm(t){for(;Ye!==null;){var e=Ye;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:On||ju(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!On)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:ki(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Um(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Um(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var h=u.dehydrated;h!==null&&ol(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Ae(163))}On||e.flags&512&&xh(e)}catch(d){en(e,e.return,d)}}if(e===t){Ye=null;break}if(n=e.sibling,n!==null){n.return=e.return,Ye=n;break}Ye=e.return}}function Jm(t){for(;Ye!==null;){var e=Ye;if(e===t){Ye=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Ye=n;break}Ye=e.return}}function jm(t){for(;Ye!==null;){var e=Ye;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{ju(4,e)}catch(l){en(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){en(e,r,l)}}var s=e.return;try{xh(e)}catch(l){en(e,s,l)}break;case 5:var o=e.return;try{xh(e)}catch(l){en(e,o,l)}}}catch(l){en(e,e.return,l)}if(e===t){Ye=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Ye=a;break}Ye=e.return}}var eS=Math.ceil,Ru=Dr.ReactCurrentDispatcher,r0=Dr.ReactCurrentOwner,Ii=Dr.ReactCurrentBatchConfig,Pt=0,yn=null,an=null,Cn=0,fi=0,Io=gs(0),pn=0,vl=null,Hs=0,ef=0,s0=0,Za=null,ei=null,o0=0,Yo=1/0,vr=null,Cu=!1,Sh=null,os=null,tc=!1,Jr=null,Pu=0,Qa=0,wh=null,Qc=-1,Jc=0;function Xn(){return Pt&6?rn():Qc!==-1?Qc:Qc=rn()}function as(t){return t.mode&1?Pt&2&&Cn!==0?Cn&-Cn:Oy.transition!==null?(Jc===0&&(Jc=p_()),Jc):(t=zt,t!==0||(t=window.event,t=t===void 0?16:y_(t.type)),t):1}function Yi(t,e,n,i){if(50<Qa)throw Qa=0,wh=null,Error(Ae(185));Rl(t,n,i),(!(Pt&2)||t!==yn)&&(t===yn&&(!(Pt&2)&&(ef|=n),pn===4&&$r(t,Cn)),ai(t,i),n===1&&Pt===0&&!(e.mode&1)&&(Yo=rn()+500,Zu&&vs()))}function ai(t,e){var n=t.callbackNode;OM(t,e);var i=hu(t,t===yn?Cn:0);if(i===0)n!==null&&lm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&lm(n),e===1)t.tag===0?Fy(eg.bind(null,t)):B_(eg.bind(null,t)),Iy(function(){!(Pt&6)&&vs()}),n=null;else{switch(m_(i)){case 1:n=Ip;break;case 4:n=d_;break;case 16:n=du;break;case 536870912:n=h_;break;default:n=du}n=z1(n,L1.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function L1(t,e){if(Qc=-1,Jc=0,Pt&6)throw Error(Ae(327));var n=t.callbackNode;if(zo()&&t.callbackNode!==n)return null;var i=hu(t,t===yn?Cn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Lu(t,i);else{e=i;var r=Pt;Pt|=2;var s=D1();(yn!==t||Cn!==e)&&(vr=null,Yo=rn()+500,Fs(t,e));do try{iS();break}catch(a){I1(t,a)}while(!0);Xp(),Ru.current=s,Pt=r,an!==null?e=0:(yn=null,Cn=0,e=pn)}if(e!==0){if(e===2&&(r=Zd(t),r!==0&&(i=r,e=Eh(t,r))),e===1)throw n=vl,Fs(t,0),$r(t,i),ai(t,rn()),n;if(e===6)$r(t,i);else{if(r=t.current.alternate,!(i&30)&&!tS(r)&&(e=Lu(t,i),e===2&&(s=Zd(t),s!==0&&(i=s,e=Eh(t,s))),e===1))throw n=vl,Fs(t,0),$r(t,i),ai(t,rn()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(Ae(345));case 2:Ls(t,ei,vr);break;case 3:if($r(t,i),(i&130023424)===i&&(e=o0+500-rn(),10<e)){if(hu(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Xn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=rh(Ls.bind(null,t,ei,vr),e);break}Ls(t,ei,vr);break;case 4:if($r(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-Xi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=rn()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*eS(i/1960))-i,10<i){t.timeoutHandle=rh(Ls.bind(null,t,ei,vr),i);break}Ls(t,ei,vr);break;case 5:Ls(t,ei,vr);break;default:throw Error(Ae(329))}}}return ai(t,rn()),t.callbackNode===n?L1.bind(null,t):null}function Eh(t,e){var n=Za;return t.current.memoizedState.isDehydrated&&(Fs(t,e).flags|=256),t=Lu(t,e),t!==2&&(e=ei,ei=n,e!==null&&Th(e)),t}function Th(t){ei===null?ei=t:ei.push.apply(ei,t)}function tS(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!$i(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function $r(t,e){for(e&=~s0,e&=~ef,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Xi(e),i=1<<n;t[n]=-1,e&=~i}}function eg(t){if(Pt&6)throw Error(Ae(327));zo();var e=hu(t,0);if(!(e&1))return ai(t,rn()),null;var n=Lu(t,e);if(t.tag!==0&&n===2){var i=Zd(t);i!==0&&(e=i,n=Eh(t,i))}if(n===1)throw n=vl,Fs(t,0),$r(t,e),ai(t,rn()),n;if(n===6)throw Error(Ae(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Ls(t,ei,vr),ai(t,rn()),null}function a0(t,e){var n=Pt;Pt|=1;try{return t(e)}finally{Pt=n,Pt===0&&(Yo=rn()+500,Zu&&vs())}}function Vs(t){Jr!==null&&Jr.tag===0&&!(Pt&6)&&zo();var e=Pt;Pt|=1;var n=Ii.transition,i=zt;try{if(Ii.transition=null,zt=1,t)return t()}finally{zt=i,Ii.transition=n,Pt=e,!(Pt&6)&&vs()}}function l0(){fi=Io.current,Ht(Io)}function Fs(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,Ly(n)),an!==null)for(n=an.return;n!==null;){var i=n;switch(Hp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&_u();break;case 3:Wo(),Ht(si),Ht(Bn),Qp();break;case 5:Zp(i);break;case 4:Wo();break;case 13:Ht($t);break;case 19:Ht($t);break;case 10:Yp(i.type._context);break;case 22:case 23:l0()}n=n.return}if(yn=t,an=t=ls(t.current,null),Cn=fi=e,pn=0,vl=null,s0=ef=Hs=0,ei=Za=null,Ds!==null){for(e=0;e<Ds.length;e++)if(n=Ds[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}Ds=null}return t}function I1(t,e){do{var n=an;try{if(Xp(),$c.current=bu,Au){for(var i=Qt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Au=!1}if(Gs=0,xn=fn=Qt=null,$a=!1,pl=0,r0.current=null,n===null||n.return===null){pn=1,vl=e,an=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=Cn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=a,h=u.tag;if(!(u.mode&1)&&(h===0||h===11||h===15)){var d=u.alternate;d?(u.updateQueue=d.updateQueue,u.memoizedState=d.memoizedState,u.lanes=d.lanes):(u.updateQueue=null,u.memoizedState=null)}var m=Gm(o);if(m!==null){m.flags&=-257,Hm(m,o,a,s,e),m.mode&1&&Bm(s,c,e),e=m,l=c;var v=e.updateQueue;if(v===null){var _=new Set;_.add(l),e.updateQueue=_}else v.add(l);break e}else{if(!(e&1)){Bm(s,c,e),c0();break e}l=Error(Ae(426))}}else if(Yt&&a.mode&1){var g=Gm(o);if(g!==null){!(g.flags&65536)&&(g.flags|=256),Hm(g,o,a,s,e),Vp(Xo(l,a));break e}}s=l=Xo(l,a),pn!==4&&(pn=2),Za===null?Za=[s]:Za.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var f=m1(s,l,e);Nm(s,f);break e;case 1:a=l;var p=s.type,M=s.stateNode;if(!(s.flags&128)&&(typeof p.getDerivedStateFromError=="function"||M!==null&&typeof M.componentDidCatch=="function"&&(os===null||!os.has(M)))){s.flags|=65536,e&=-e,s.lanes|=e;var x=g1(s,a,e);Nm(s,x);break e}}s=s.return}while(s!==null)}U1(n)}catch(w){e=w,an===n&&n!==null&&(an=n=n.return);continue}break}while(!0)}function D1(){var t=Ru.current;return Ru.current=bu,t===null?bu:t}function c0(){(pn===0||pn===3||pn===2)&&(pn=4),yn===null||!(Hs&268435455)&&!(ef&268435455)||$r(yn,Cn)}function Lu(t,e){var n=Pt;Pt|=2;var i=D1();(yn!==t||Cn!==e)&&(vr=null,Fs(t,e));do try{nS();break}catch(r){I1(t,r)}while(!0);if(Xp(),Pt=n,Ru.current=i,an!==null)throw Error(Ae(261));return yn=null,Cn=0,pn}function nS(){for(;an!==null;)N1(an)}function iS(){for(;an!==null&&!RM();)N1(an)}function N1(t){var e=O1(t.alternate,t,fi);t.memoizedProps=t.pendingProps,e===null?U1(t):an=e,r0.current=null}function U1(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=Zy(n,e),n!==null){n.flags&=32767,an=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{pn=6,an=null;return}}else if(n=Ky(n,e,fi),n!==null){an=n;return}if(e=e.sibling,e!==null){an=e;return}an=e=t}while(e!==null);pn===0&&(pn=5)}function Ls(t,e,n){var i=zt,r=Ii.transition;try{Ii.transition=null,zt=1,rS(t,e,n,i)}finally{Ii.transition=r,zt=i}return null}function rS(t,e,n,i){do zo();while(Jr!==null);if(Pt&6)throw Error(Ae(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(Ae(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(zM(t,s),t===yn&&(an=yn=null,Cn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||tc||(tc=!0,z1(du,function(){return zo(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=Ii.transition,Ii.transition=null;var o=zt;zt=1;var a=Pt;Pt|=4,r0.current=null,Jy(t,n),C1(n,t),Ey(nh),pu=!!th,nh=th=null,t.current=n,jy(n),CM(),Pt=a,zt=o,Ii.transition=s}else t.current=n;if(tc&&(tc=!1,Jr=t,Pu=r),s=t.pendingLanes,s===0&&(os=null),IM(n.stateNode),ai(t,rn()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Cu)throw Cu=!1,t=Sh,Sh=null,t;return Pu&1&&t.tag!==0&&zo(),s=t.pendingLanes,s&1?t===wh?Qa++:(Qa=0,wh=t):Qa=0,vs(),null}function zo(){if(Jr!==null){var t=m_(Pu),e=Ii.transition,n=zt;try{if(Ii.transition=null,zt=16>t?16:t,Jr===null)var i=!1;else{if(t=Jr,Jr=null,Pu=0,Pt&6)throw Error(Ae(331));var r=Pt;for(Pt|=4,Ye=t.current;Ye!==null;){var s=Ye,o=s.child;if(Ye.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(Ye=c;Ye!==null;){var u=Ye;switch(u.tag){case 0:case 11:case 15:Ka(8,u,s)}var h=u.child;if(h!==null)h.return=u,Ye=h;else for(;Ye!==null;){u=Ye;var d=u.sibling,m=u.return;if(A1(u),u===c){Ye=null;break}if(d!==null){d.return=m,Ye=d;break}Ye=m}}}var v=s.alternate;if(v!==null){var _=v.child;if(_!==null){v.child=null;do{var g=_.sibling;_.sibling=null,_=g}while(_!==null)}}Ye=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Ye=o;else e:for(;Ye!==null;){if(s=Ye,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Ka(9,s,s.return)}var f=s.sibling;if(f!==null){f.return=s.return,Ye=f;break e}Ye=s.return}}var p=t.current;for(Ye=p;Ye!==null;){o=Ye;var M=o.child;if(o.subtreeFlags&2064&&M!==null)M.return=o,Ye=M;else e:for(o=p;Ye!==null;){if(a=Ye,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:ju(9,a)}}catch(w){en(a,a.return,w)}if(a===o){Ye=null;break e}var x=a.sibling;if(x!==null){x.return=a.return,Ye=x;break e}Ye=a.return}}if(Pt=r,vs(),sr&&typeof sr.onPostCommitFiberRoot=="function")try{sr.onPostCommitFiberRoot(Xu,t)}catch{}i=!0}return i}finally{zt=n,Ii.transition=e}}return!1}function tg(t,e,n){e=Xo(n,e),e=m1(t,e,1),t=ss(t,e,1),e=Xn(),t!==null&&(Rl(t,1,e),ai(t,e))}function en(t,e,n){if(t.tag===3)tg(t,t,n);else for(;e!==null;){if(e.tag===3){tg(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(os===null||!os.has(i))){t=Xo(n,t),t=g1(e,t,1),e=ss(e,t,1),t=Xn(),e!==null&&(Rl(e,1,t),ai(e,t));break}}e=e.return}}function sS(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Xn(),t.pingedLanes|=t.suspendedLanes&n,yn===t&&(Cn&n)===n&&(pn===4||pn===3&&(Cn&130023424)===Cn&&500>rn()-o0?Fs(t,0):s0|=n),ai(t,e)}function F1(t,e){e===0&&(t.mode&1?(e=Xl,Xl<<=1,!(Xl&130023424)&&(Xl=4194304)):e=1);var n=Xn();t=Cr(t,e),t!==null&&(Rl(t,e,n),ai(t,n))}function oS(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),F1(t,n)}function aS(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(Ae(314))}i!==null&&i.delete(e),F1(t,n)}var O1;O1=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||si.current)ni=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return ni=!1,$y(t,e,n);ni=!!(t.flags&131072)}else ni=!1,Yt&&e.flags&1048576&&G_(e,yu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Zc(t,e),t=e.pendingProps;var r=Go(e,Bn.current);Oo(e,n),r=jp(null,e,i,t,r,n);var s=e0();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,oi(i)?(s=!0,xu(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,$p(e),r.updater=Ju,e.stateNode=r,r._reactInternals=e,fh(e,i,t,n),e=ph(null,e,i,!0,s,n)):(e.tag=0,Yt&&s&&Gp(e),Vn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Zc(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=cS(i),t=ki(i,t),r){case 0:e=hh(null,e,i,t,n);break e;case 1:e=Xm(null,e,i,t,n);break e;case 11:e=Vm(null,e,i,t,n);break e;case 14:e=Wm(null,e,i,ki(i.type,t),n);break e}throw Error(Ae(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ki(i,r),hh(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ki(i,r),Xm(t,e,i,r,n);case 3:e:{if(M1(e),t===null)throw Error(Ae(387));i=e.pendingProps,s=e.memoizedState,r=s.element,q_(t,e),Eu(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Xo(Error(Ae(423)),e),e=Ym(t,e,i,n,r);break e}else if(i!==r){r=Xo(Error(Ae(424)),e),e=Ym(t,e,i,n,r);break e}else for(pi=rs(e.stateNode.containerInfo.firstChild),gi=e,Yt=!0,Gi=null,n=X_(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Ho(),i===r){e=Pr(t,e,n);break e}Vn(t,e,i,n)}e=e.child}return e;case 5:return $_(e),t===null&&lh(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,ih(i,r)?o=null:s!==null&&ih(i,s)&&(e.flags|=32),x1(t,e),Vn(t,e,o,n),e.child;case 6:return t===null&&lh(e),null;case 13:return y1(t,e,n);case 4:return Kp(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Vo(e,null,i,n):Vn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ki(i,r),Vm(t,e,i,r,n);case 7:return Vn(t,e,e.pendingProps,n),e.child;case 8:return Vn(t,e,e.pendingProps.children,n),e.child;case 12:return Vn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Bt(Su,i._currentValue),i._currentValue=o,s!==null)if($i(s.value,o)){if(s.children===r.children&&!si.current){e=Pr(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Er(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),ch(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Ae(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),ch(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Vn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Oo(e,n),r=Di(r),i=i(r),e.flags|=1,Vn(t,e,i,n),e.child;case 14:return i=e.type,r=ki(i,e.pendingProps),r=ki(i.type,r),Wm(t,e,i,r,n);case 15:return v1(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ki(i,r),Zc(t,e),e.tag=1,oi(i)?(t=!0,xu(e)):t=!1,Oo(e,n),p1(e,i,r),fh(e,i,r,n),ph(null,e,i,!0,t,n);case 19:return S1(t,e,n);case 22:return _1(t,e,n)}throw Error(Ae(156,e.tag))};function z1(t,e){return f_(t,e)}function lS(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ci(t,e,n,i){return new lS(t,e,n,i)}function u0(t){return t=t.prototype,!(!t||!t.isReactComponent)}function cS(t){if(typeof t=="function")return u0(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Cp)return 11;if(t===Pp)return 14}return 2}function ls(t,e){var n=t.alternate;return n===null?(n=Ci(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function jc(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")u0(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case So:return Os(n.children,r,s,e);case Rp:o=8,r|=8;break;case Ud:return t=Ci(12,n,e,r|2),t.elementType=Ud,t.lanes=s,t;case Fd:return t=Ci(13,n,e,r),t.elementType=Fd,t.lanes=s,t;case Od:return t=Ci(19,n,e,r),t.elementType=Od,t.lanes=s,t;case $v:return tf(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Yv:o=10;break e;case qv:o=9;break e;case Cp:o=11;break e;case Pp:o=14;break e;case Wr:o=16,i=null;break e}throw Error(Ae(130,t==null?t:typeof t,""))}return e=Ci(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function Os(t,e,n,i){return t=Ci(7,t,i,e),t.lanes=n,t}function tf(t,e,n,i){return t=Ci(22,t,i,e),t.elementType=$v,t.lanes=n,t.stateNode={isHidden:!1},t}function Gf(t,e,n){return t=Ci(6,t,null,e),t.lanes=n,t}function Hf(t,e,n){return e=Ci(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function uS(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Sf(0),this.expirationTimes=Sf(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Sf(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function f0(t,e,n,i,r,s,o,a,l){return t=new uS(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Ci(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},$p(s),t}function fS(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:yo,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function k1(t){if(!t)return ds;t=t._reactInternals;e:{if($s(t)!==t||t.tag!==1)throw Error(Ae(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(oi(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Ae(171))}if(t.tag===1){var n=t.type;if(oi(n))return k_(t,n,e)}return e}function B1(t,e,n,i,r,s,o,a,l){return t=f0(n,i,!0,t,r,s,o,a,l),t.context=k1(null),n=t.current,i=Xn(),r=as(n),s=Er(i,r),s.callback=e??null,ss(n,s,r),t.current.lanes=r,Rl(t,r,i),ai(t,i),t}function nf(t,e,n,i){var r=e.current,s=Xn(),o=as(r);return n=k1(n),e.context===null?e.context=n:e.pendingContext=n,e=Er(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=ss(r,e,o),t!==null&&(Yi(t,r,o,s),qc(t,r,o)),o}function Iu(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function ng(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function d0(t,e){ng(t,e),(t=t.alternate)&&ng(t,e)}function dS(){return null}var G1=typeof reportError=="function"?reportError:function(t){console.error(t)};function h0(t){this._internalRoot=t}rf.prototype.render=h0.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(Ae(409));nf(t,e,null,null)};rf.prototype.unmount=h0.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Vs(function(){nf(null,t,null,null)}),e[Rr]=null}};function rf(t){this._internalRoot=t}rf.prototype.unstable_scheduleHydration=function(t){if(t){var e=__();t={blockedOn:null,target:t,priority:e};for(var n=0;n<qr.length&&e!==0&&e<qr[n].priority;n++);qr.splice(n,0,t),n===0&&M_(t)}};function p0(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function sf(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function ig(){}function hS(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=Iu(o);s.call(c)}}var o=B1(e,i,t,0,null,!1,!1,"",ig);return t._reactRootContainer=o,t[Rr]=o.current,cl(t.nodeType===8?t.parentNode:t),Vs(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=Iu(l);a.call(c)}}var l=f0(t,0,!1,null,null,!1,!1,"",ig);return t._reactRootContainer=l,t[Rr]=l.current,cl(t.nodeType===8?t.parentNode:t),Vs(function(){nf(e,l,n,i)}),l}function of(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Iu(o);a.call(l)}}nf(e,o,t,r)}else o=hS(n,e,t,r,i);return Iu(o)}g_=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Ua(e.pendingLanes);n!==0&&(Dp(e,n|1),ai(e,rn()),!(Pt&6)&&(Yo=rn()+500,vs()))}break;case 13:Vs(function(){var i=Cr(t,1);if(i!==null){var r=Xn();Yi(i,t,1,r)}}),d0(t,1)}};Np=function(t){if(t.tag===13){var e=Cr(t,134217728);if(e!==null){var n=Xn();Yi(e,t,134217728,n)}d0(t,134217728)}};v_=function(t){if(t.tag===13){var e=as(t),n=Cr(t,e);if(n!==null){var i=Xn();Yi(n,t,e,i)}d0(t,e)}};__=function(){return zt};x_=function(t,e){var n=zt;try{return zt=t,e()}finally{zt=n}};qd=function(t,e,n){switch(e){case"input":if(Bd(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Ku(i);if(!r)throw Error(Ae(90));Zv(i),Bd(i,r)}}}break;case"textarea":Jv(t,n);break;case"select":e=n.value,e!=null&&Do(t,!!n.multiple,e,!1)}};s_=a0;o_=Vs;var pS={usingClientEntryPoint:!1,Events:[Pl,Ao,Ku,i_,r_,a0]},_a={findFiberByHostInstance:Is,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},mS={bundleType:_a.bundleType,version:_a.version,rendererPackageName:_a.rendererPackageName,rendererConfig:_a.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Dr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=c_(t),t===null?null:t.stateNode},findFiberByHostInstance:_a.findFiberByHostInstance||dS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var nc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!nc.isDisabled&&nc.supportsFiber)try{Xu=nc.inject(mS),sr=nc}catch{}}Mi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=pS;Mi.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p0(e))throw Error(Ae(200));return fS(t,e,null,n)};Mi.createRoot=function(t,e){if(!p0(t))throw Error(Ae(299));var n=!1,i="",r=G1;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=f0(t,1,!1,null,null,n,!1,i,r),t[Rr]=e.current,cl(t.nodeType===8?t.parentNode:t),new h0(e)};Mi.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(Ae(188)):(t=Object.keys(t).join(","),Error(Ae(268,t)));return t=c_(e),t=t===null?null:t.stateNode,t};Mi.flushSync=function(t){return Vs(t)};Mi.hydrate=function(t,e,n){if(!sf(e))throw Error(Ae(200));return of(null,t,e,!0,n)};Mi.hydrateRoot=function(t,e,n){if(!p0(t))throw Error(Ae(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=G1;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=B1(e,null,t,1,n??null,r,!1,s,o),t[Rr]=e.current,cl(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new rf(e)};Mi.render=function(t,e,n){if(!sf(e))throw Error(Ae(200));return of(null,t,e,!1,n)};Mi.unmountComponentAtNode=function(t){if(!sf(t))throw Error(Ae(40));return t._reactRootContainer?(Vs(function(){of(null,null,t,!1,function(){t._reactRootContainer=null,t[Rr]=null})}),!0):!1};Mi.unstable_batchedUpdates=a0;Mi.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!sf(n))throw Error(Ae(200));if(t==null||t._reactInternals===void 0)throw Error(Ae(38));return of(t,e,n,!1,i)};Mi.version="18.3.1-next-f1338f8080-20240426";function H1(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(H1)}catch(t){console.error(t)}}H1(),Hv.exports=Mi;var gS=Hv.exports,V1,rg=gS;V1=rg.createRoot,rg.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const m0="187",vS=0,sg=1,_S=2,eu=1,W1=2,Oa=3,Ws=0,zn=1,hn=2,zs=0,Ja=1,qo=2,og=3,ag=4,xS=5,xo=100,MS=101,yS=102,SS=103,wS=104,ES=200,TS=201,AS=202,bS=203,X1=204,Y1=205,RS=206,CS=207,PS=208,LS=209,IS=210,DS=211,NS=212,US=213,FS=214,Ah=0,bh=1,Rh=2,_l=3,Ch=4,Ph=5,Lh=6,Ih=7,af=0,OS=1,zS=2,Tr=0,g0=1,v0=2,_0=3,lf=4,x0=5,M0=6,y0=7,q1=300,$o=301,xl=302,Vf=303,Wf=304,Ml=1e3,wr=1001,Dh=1002,bn=1003,kS=1004,ic=1005,ii=1006,Xf=1007,jr=1008,hi=1009,$1=1010,K1=1011,yl=1012,S0=1013,ar=1014,Vi=1015,Yn=1016,w0=1017,E0=1018,Ko=1020,Z1=35902,Q1=35899,J1=1021,j1=1022,rr=1023,hs=1026,es=1027,T0=1028,A0=1029,Xs=1030,b0=1031,R0=1033,tu=33776,nu=33777,iu=33778,ru=33779,Nh=35840,Uh=35841,Fh=35842,Oh=35843,zh=36196,kh=37492,Bh=37496,Gh=37488,Hh=37489,Du=37490,Vh=37491,Wh=37808,Xh=37809,Yh=37810,qh=37811,$h=37812,Kh=37813,Zh=37814,Qh=37815,Jh=37816,jh=37817,ep=37818,tp=37819,np=37820,ip=37821,rp=36492,sp=36494,op=36495,ap=36283,lp=36284,Nu=36285,cp=36286,BS=3200,Zo=0,GS=1,Kr="",Kt="srgb",Uu="srgb-linear",Fu="linear",Ut="srgb",Yf=7680,HS=519,VS=512,WS=513,XS=514,ex=515,YS=516,qS=517,tx=518,nx=519,$S=35044,ix=35048,lg="300 es",Wi=2e3,Sl=2001;function KS(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Ou(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function ZS(){const t=Ou("canvas");return t.style.display="block",t}const cg={};function ug(...t){const e="THREE."+t.shift();console.log(e,...t)}function rx(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function ft(...t){t=rx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function It(...t){t=rx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function su(...t){const e=t.join(" ");e in cg||(cg[e]=!0,ft(...t))}function QS(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const JS={[Ah]:Ah,[Rh]:Lh,[Ch]:Ch,[_l]:Ph,[bh]:bh,[Lh]:Rh,[Ih]:Ih,[Ph]:_l};class Ks{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qf=Math.PI/180,zu=180/Math.PI;function Il(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nn[t&255]+Nn[t>>8&255]+Nn[t>>16&255]+Nn[t>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[n&63|128]+Nn[n>>8&255]+"-"+Nn[n>>16&255]+Nn[n>>24&255]+Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]).toLowerCase()}function Rt(t,e,n){return Math.max(e,Math.min(n,t))}function jS(t,e){return(t%e+e)%e}function $f(t,e,n){return(1-n)*t+n*e}function ew(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function C0(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tw(t,e){if(e.constructor===Float32Array)return t;const n=C0(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function nw(t,e){if(e.constructor===Float32Array)return t;const n=C0(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const X0=class X0{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Rt(this.x,e.x,n.x),this.y=Rt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Rt(this.x,e,n),this.y=Rt(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Rt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};X0.prototype.isVector2=!0;let Ze=X0;class xi{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],d=s[o+0],m=s[o+1],v=s[o+2],_=s[o+3];if(h!==_||l!==d||c!==m||u!==v){let g=l*d+c*m+u*v+h*_;g<0&&(d=-d,m=-m,v=-v,_=-_,g=-g);let f=1-a;if(g<.9995){const p=Math.acos(g),M=Math.sin(p);f=Math.sin(f*p)/M,a=Math.sin(a*p)/M,l=l*f+d*a,c=c*f+m*a,u=u*f+v*a,h=h*f+_*a}else{l=l*f+d*a,c=c*f+m*a,u=u*f+v*a,h=h*f+_*a;const p=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=p,c*=p,u*=p,h*=p}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],d=s[o+1],m=s[o+2],v=s[o+3];return e[n]=a*v+u*h+l*m-c*d,e[n+1]=l*v+u*d+c*h-a*m,e[n+2]=c*v+u*m+a*d-l*h,e[n+3]=u*v-a*h-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),d=l(i/2),m=l(r/2),v=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*m*v,this._y=c*m*h-d*u*v,this._z=c*u*v+d*m*h,this._w=c*u*h-d*m*v;break;case"YXZ":this._x=d*u*h+c*m*v,this._y=c*m*h-d*u*v,this._z=c*u*v-d*m*h,this._w=c*u*h+d*m*v;break;case"ZXY":this._x=d*u*h-c*m*v,this._y=c*m*h+d*u*v,this._z=c*u*v+d*m*h,this._w=c*u*h-d*m*v;break;case"ZYX":this._x=d*u*h-c*m*v,this._y=c*m*h+d*u*v,this._z=c*u*v-d*m*h,this._w=c*u*h+d*m*v;break;case"YZX":this._x=d*u*h+c*m*v,this._y=c*m*h+d*u*v,this._z=c*u*v-d*m*h,this._w=c*u*h-d*m*v;break;case"XZY":this._x=d*u*h-c*m*v,this._y=c*m*h-d*u*v,this._z=c*u*v+d*m*h,this._w=c*u*h+d*m*v;break;default:ft("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],u=n[6],h=n[10],d=i+a+h;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(i>a&&i>h){const m=2*Math.sqrt(1+i-a-h);this._w=(u-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>h){const m=2*Math.sqrt(1+a-i-h);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+h-i-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-n;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,n=Math.sin(n*c)/u,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Y0=class Y0{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(fg.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(fg.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*n-s*r),h=2*(s*i-o*n);return this.x=n+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Rt(this.x,e.x,n.x),this.y=Rt(this.y,e.y,n.y),this.z=Rt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Rt(this.x,e,n),this.y=Rt(this.y,e,n),this.z=Rt(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Rt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Kf.copy(this).projectOnVector(e),this.sub(Kf)}reflect(e){return this.sub(Kf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Y0.prototype.isVector3=!0;let O=Y0;const Kf=new O,fg=new xi,q0=class q0{constructor(e,n,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c)}set(e,n,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=n,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],m=i[5],v=i[8],_=r[0],g=r[3],f=r[6],p=r[1],M=r[4],x=r[7],w=r[2],E=r[5],y=r[8];return s[0]=o*_+a*p+l*w,s[3]=o*g+a*M+l*E,s[6]=o*f+a*x+l*y,s[1]=c*_+u*p+h*w,s[4]=c*g+u*M+h*E,s[7]=c*f+u*x+h*y,s[2]=d*_+m*p+v*w,s[5]=d*g+m*M+v*E,s[8]=d*f+m*x+v*y,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return n*o*u-n*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*s,m=c*s-o*l,v=n*h+i*d+r*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/v;return e[0]=h*_,e[1]=(r*c-u*i)*_,e[2]=(a*i-r*o)*_,e[3]=d*_,e[4]=(u*n-r*l)*_,e[5]=(r*s-a*n)*_,e[6]=m*_,e[7]=(i*l-c*n)*_,e[8]=(o*n-i*s)*_,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return su("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zf.makeScale(e,n)),this}rotate(e){return su("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zf.makeRotation(-e)),this}translate(e,n){return su("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zf.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};q0.prototype.isMatrix3=!0;let mt=q0;const Zf=new mt,dg=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hg=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function iw(){const t={enabled:!0,workingColorSpace:Uu,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ut&&(r.r=Ar(r.r),r.g=Ar(r.g),r.b=Ar(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ut&&(r.r=ko(r.r),r.g=ko(r.g),r.b=ko(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Kr?Fu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Uu]:{primaries:e,whitePoint:i,transfer:Fu,toXYZ:dg,fromXYZ:hg,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:i,transfer:Ut,toXYZ:dg,fromXYZ:hg,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),t}const bt=iw();function Ar(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function ko(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let js;class rw{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{js===void 0&&(js=Ou("canvas")),js.width=e.width,js.height=e.height;const r=js.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=js}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Ou("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ar(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ar(n[i]/255)*255):n[i]=Ar(n[i]);return{data:n,width:e.width,height:e.height}}else return ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let sw=0;class P0{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sw++}),this.uuid=Il(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Qf(r[o].image)):s.push(Qf(r[o]))}else s=Qf(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Qf(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?rw.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(ft("Texture: Unable to serialize Texture."),{})}let ow=0;const Jf=new O;class kn extends Ks{constructor(e=kn.DEFAULT_IMAGE,n=kn.DEFAULT_MAPPING,i=wr,r=wr,s=ii,o=jr,a=rr,l=hi,c=kn.DEFAULT_ANISOTROPY,u=Kr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ow++}),this.uuid=Il(),this.name="",this.source=new P0(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jf).x}get height(){return this.source.getSize(Jf).y}get depth(){return this.source.getSize(Jf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){ft(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){ft(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==q1)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ml:e.x=e.x-Math.floor(e.x);break;case wr:e.x=e.x<0?0:1;break;case Dh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ml:e.y=e.y-Math.floor(e.y);break;case wr:e.y=e.y<0?0:1;break;case Dh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=q1;kn.DEFAULT_ANISOTROPY=1;const $0=class $0{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],m=l[5],v=l[9],_=l[2],g=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(v+g)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const M=(c+1)/2,x=(m+1)/2,w=(f+1)/2,E=(u+d)/4,y=(h+_)/4,S=(v+g)/4;return M>x&&M>w?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=E/i,s=y/i):x>w?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=E/r,s=S/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=y/s,r=S/s),this.set(i,r,s,n),this}let p=Math.sqrt((g-v)*(g-v)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(p)<.001&&(p=1),this.x=(g-v)/p,this.y=(h-_)/p,this.z=(d-u)/p,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Rt(this.x,e.x,n.x),this.y=Rt(this.y,e.y,n.y),this.z=Rt(this.z,e.z,n.z),this.w=Rt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Rt(this.x,e,n),this.y=Rt(this.y,e,n),this.z=Rt(this.z,e,n),this.w=Rt(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Rt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$0.prototype.isVector4=!0;let Zt=$0;class aw extends Ks{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Zt(0,0,e,n),this.scissorTest=!1,this.viewport=new Zt(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new kn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:ii,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new P0(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qn extends aw{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class sx extends kn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class lw extends kn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Vu=class Vu{constructor(e,n,i,r,s,o,a,l,c,u,h,d,m,v,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c,u,h,d,m,v,_,g)}set(e,n,i,r,s,o,a,l,c,u,h,d,m,v,_,g){const f=this.elements;return f[0]=e,f[4]=n,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=m,f[7]=v,f[11]=_,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vu().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/eo.setFromMatrixColumn(e,0).length(),s=1/eo.setFromMatrixColumn(e,1).length(),o=1/eo.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=o*u,m=o*h,v=a*u,_=a*h;n[0]=l*u,n[4]=-l*h,n[8]=c,n[1]=m+v*c,n[5]=d-_*c,n[9]=-a*l,n[2]=_-d*c,n[6]=v+m*c,n[10]=o*l}else if(e.order==="YXZ"){const d=l*u,m=l*h,v=c*u,_=c*h;n[0]=d+_*a,n[4]=v*a-m,n[8]=o*c,n[1]=o*h,n[5]=o*u,n[9]=-a,n[2]=m*a-v,n[6]=_+d*a,n[10]=o*l}else if(e.order==="ZXY"){const d=l*u,m=l*h,v=c*u,_=c*h;n[0]=d-_*a,n[4]=-o*h,n[8]=v+m*a,n[1]=m+v*a,n[5]=o*u,n[9]=_-d*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const d=o*u,m=o*h,v=a*u,_=a*h;n[0]=l*u,n[4]=v*c-m,n[8]=d*c+_,n[1]=l*h,n[5]=_*c+d,n[9]=m*c-v,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const d=o*l,m=o*c,v=a*l,_=a*c;n[0]=l*u,n[4]=_-d*h,n[8]=v*h+m,n[1]=h,n[5]=o*u,n[9]=-a*u,n[2]=-c*u,n[6]=m*h+v,n[10]=d-_*h}else if(e.order==="XZY"){const d=o*l,m=o*c,v=a*l,_=a*c;n[0]=l*u,n[4]=-h,n[8]=c*u,n[1]=d*h+_,n[5]=o*u,n[9]=m*h-v,n[2]=v*h-m,n[6]=a*u,n[10]=_*h+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cw,e,uw)}lookAt(e,n,i){const r=this.elements;return ci.subVectors(e,n),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),Or.crossVectors(i,ci),Or.lengthSq()===0&&(Math.abs(i.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),Or.crossVectors(i,ci)),Or.normalize(),rc.crossVectors(ci,Or),r[0]=Or.x,r[4]=rc.x,r[8]=ci.x,r[1]=Or.y,r[5]=rc.y,r[9]=ci.y,r[2]=Or.z,r[6]=rc.z,r[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],m=i[13],v=i[2],_=i[6],g=i[10],f=i[14],p=i[3],M=i[7],x=i[11],w=i[15],E=r[0],y=r[4],S=r[8],L=r[12],A=r[1],D=r[5],H=r[9],F=r[13],C=r[2],N=r[6],X=r[10],z=r[14],$=r[3],B=r[7],G=r[11],Y=r[15];return s[0]=o*E+a*A+l*C+c*$,s[4]=o*y+a*D+l*N+c*B,s[8]=o*S+a*H+l*X+c*G,s[12]=o*L+a*F+l*z+c*Y,s[1]=u*E+h*A+d*C+m*$,s[5]=u*y+h*D+d*N+m*B,s[9]=u*S+h*H+d*X+m*G,s[13]=u*L+h*F+d*z+m*Y,s[2]=v*E+_*A+g*C+f*$,s[6]=v*y+_*D+g*N+f*B,s[10]=v*S+_*H+g*X+f*G,s[14]=v*L+_*F+g*z+f*Y,s[3]=p*E+M*A+x*C+w*$,s[7]=p*y+M*D+x*N+w*B,s[11]=p*S+M*H+x*X+w*G,s[15]=p*L+M*F+x*z+w*Y,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],m=e[14],v=e[3],_=e[7],g=e[11],f=e[15],p=l*m-c*d,M=a*m-c*h,x=a*d-l*h,w=o*m-c*u,E=o*d-l*u,y=o*h-a*u;return n*(_*p-g*M+f*x)-i*(v*p-g*w+f*E)+r*(v*M-_*w+f*y)-s*(v*x-_*E+g*y)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return n*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],m=e[11],v=e[12],_=e[13],g=e[14],f=e[15],p=n*a-i*o,M=n*l-r*o,x=n*c-s*o,w=i*l-r*a,E=i*c-s*a,y=r*c-s*l,S=u*_-h*v,L=u*g-d*v,A=u*f-m*v,D=h*g-d*_,H=h*f-m*_,F=d*f-m*g,C=p*F-M*H+x*D+w*A-E*L+y*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/C;return e[0]=(a*F-l*H+c*D)*N,e[1]=(r*H-i*F-s*D)*N,e[2]=(_*y-g*E+f*w)*N,e[3]=(d*E-h*y-m*w)*N,e[4]=(l*A-o*F-c*L)*N,e[5]=(n*F-r*A+s*L)*N,e[6]=(g*x-v*y-f*M)*N,e[7]=(u*y-d*x+m*M)*N,e[8]=(o*H-a*A+c*S)*N,e[9]=(i*A-n*H-s*S)*N,e[10]=(v*E-_*x+f*p)*N,e[11]=(h*x-u*E-m*p)*N,e[12]=(a*L-o*D-l*S)*N,e[13]=(n*D-i*L+r*S)*N,e[14]=(_*M-v*w-g*p)*N,e[15]=(u*w-h*M+d*p)*N,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,u=o+o,h=a+a,d=s*c,m=s*u,v=s*h,_=o*u,g=o*h,f=a*h,p=l*c,M=l*u,x=l*h,w=i.x,E=i.y,y=i.z;return r[0]=(1-(_+f))*w,r[1]=(m+x)*w,r[2]=(v-M)*w,r[3]=0,r[4]=(m-x)*E,r[5]=(1-(d+f))*E,r[6]=(g+p)*E,r[7]=0,r[8]=(v+M)*y,r[9]=(g-p)*y,r[10]=(1-(d+_))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let o=eo.set(r[0],r[1],r[2]).length();const a=eo.set(r[4],r[5],r[6]).length(),l=eo.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Fi.copy(this);const c=1/o,u=1/a,h=1/l;return Fi.elements[0]*=c,Fi.elements[1]*=c,Fi.elements[2]*=c,Fi.elements[4]*=u,Fi.elements[5]*=u,Fi.elements[6]*=u,Fi.elements[8]*=h,Fi.elements[9]*=h,Fi.elements[10]*=h,n.setFromRotationMatrix(Fi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,n,i,r,s,o,a=Wi,l=!1){const c=this.elements,u=2*s/(n-e),h=2*s/(i-r),d=(n+e)/(n-e),m=(i+r)/(i-r);let v,_;if(l)v=s/(o-s),_=o*s/(o-s);else if(a===Wi)v=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Sl)v=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Wi,l=!1){const c=this.elements,u=2/(n-e),h=2/(i-r),d=-(n+e)/(n-e),m=-(i+r)/(i-r);let v,_;if(l)v=1/(o-s),_=o/(o-s);else if(a===Wi)v=-2/(o-s),_=-(o+s)/(o-s);else if(a===Sl)v=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Vu.prototype.isMatrix4=!0;let Nt=Vu;const eo=new O,Fi=new Nt,cw=new O(0,0,0),uw=new O(1,1,1),Or=new O,rc=new O,ci=new O,pg=new Nt,mg=new xi;class Ki{constructor(e=0,n=0,i=0,r=Ki.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],m=r[10];switch(n){case"XYZ":this._y=Math.asin(Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return pg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pg,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return mg.setFromEuler(this),this.setFromQuaternion(mg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ki.DEFAULT_ORDER="XYZ";class ox{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let fw=0;const gg=new O,to=new xi,ur=new Nt,sc=new O,xa=new O,dw=new O,hw=new xi,vg=new O(1,0,0),_g=new O(0,1,0),xg=new O(0,0,1),Mg={type:"added"},pw={type:"removed"},no={type:"childadded",child:null},jf={type:"childremoved",child:null};class sn extends Ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fw++}),this.uuid=Il(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=sn.DEFAULT_UP.clone();const e=new O,n=new Ki,i=new xi,r=new O(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Nt},normalMatrix:{value:new mt}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=sn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ox,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return to.setFromAxisAngle(e,n),this.quaternion.multiply(to),this}rotateOnWorldAxis(e,n){return to.setFromAxisAngle(e,n),this.quaternion.premultiply(to),this}rotateX(e){return this.rotateOnAxis(vg,e)}rotateY(e){return this.rotateOnAxis(_g,e)}rotateZ(e){return this.rotateOnAxis(xg,e)}translateOnAxis(e,n){return gg.copy(e).applyQuaternion(this.quaternion),this.position.add(gg.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(vg,e)}translateY(e){return this.translateOnAxis(_g,e)}translateZ(e){return this.translateOnAxis(xg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ur.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?sc.copy(e):sc.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ur.lookAt(xa,sc,this.up):ur.lookAt(sc,xa,this.up),this.quaternion.setFromRotationMatrix(ur),r&&(ur.extractRotation(r.matrixWorld),to.setFromRotationMatrix(ur),this.quaternion.premultiply(to.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(It("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mg),no.child=e,this.dispatchEvent(no),no.child=null):It("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(pw),jf.child=e,this.dispatchEvent(jf),jf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ur.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ur.multiply(e.parent.matrixWorld)),e.applyMatrix4(ur),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mg),no.child=e,this.dispatchEvent(no),no.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,e,dw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,hw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),m=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),v.length>0&&(i.nodes=v)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}sn.DEFAULT_UP=new O(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Lt extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const mw={type:"move"};class ed{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const g=n.getJointPose(_,i),f=this._getHandJoint(c,_);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),m=.02,v=.005;c.inputState.pinching&&d>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mw)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Lt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const ax={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zr={h:0,s:0,l:0},oc={h:0,s:0,l:0};function td(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Oe{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=bt.workingColorSpace){return this.r=e,this.g=n,this.b=i,bt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=bt.workingColorSpace){if(e=jS(e,1),n=Rt(n,0,1),i=Rt(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=td(o,s,e+1/3),this.g=td(o,s,e),this.b=td(o,s,e-1/3)}return bt.colorSpaceToWorking(this,r),this}setStyle(e,n=Kt){function i(s){s!==void 0&&parseFloat(s)<1&&ft("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:ft("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);ft("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Kt){const i=ax[e.toLowerCase()];return i!==void 0?this.setHex(i,n):ft("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}copyLinearToSRGB(e){return this.r=ko(e.r),this.g=ko(e.g),this.b=ko(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return bt.workingToColorSpace(Un.copy(this),e),Math.round(Rt(Un.r*255,0,255))*65536+Math.round(Rt(Un.g*255,0,255))*256+Math.round(Rt(Un.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=bt.workingColorSpace){bt.workingToColorSpace(Un.copy(this),n);const i=Un.r,r=Un.g,s=Un.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=bt.workingColorSpace){return bt.workingToColorSpace(Un.copy(this),n),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=Kt){bt.workingToColorSpace(Un.copy(this),e);const n=Un.r,i=Un.g,r=Un.b;return e!==Kt?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(zr),this.setHSL(zr.h+e,zr.s+n,zr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(zr),e.getHSL(oc);const i=$f(zr.h,oc.h,n),r=$f(zr.s,oc.s,n),s=$f(zr.l,oc.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Un=new Oe;Oe.NAMES=ax;class L0{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Oe(e),this.density=n}clone(){return new L0(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class I0 extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Oi=new O,fr=new O,nd=new O,dr=new O,io=new O,ro=new O,yg=new O,id=new O,rd=new O,sd=new O,od=new Zt,ad=new Zt,ld=new Zt;class Hi{constructor(e=new O,n=new O,i=new O){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Oi.subVectors(e,n),r.cross(Oi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Oi.subVectors(r,n),fr.subVectors(i,n),nd.subVectors(e,n);const o=Oi.dot(Oi),a=Oi.dot(fr),l=Oi.dot(nd),c=fr.dot(fr),u=fr.dot(nd),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,m=(c*l-a*u)*d,v=(o*u-a*l)*d;return s.set(1-m-v,v,m)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,dr)===null?!1:dr.x>=0&&dr.y>=0&&dr.x+dr.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,dr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,dr.x),l.addScaledVector(o,dr.y),l.addScaledVector(a,dr.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return od.setScalar(0),ad.setScalar(0),ld.setScalar(0),od.fromBufferAttribute(e,n),ad.fromBufferAttribute(e,i),ld.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(od,s.x),o.addScaledVector(ad,s.y),o.addScaledVector(ld,s.z),o}static isFrontFacing(e,n,i,r){return Oi.subVectors(i,n),fr.subVectors(e,n),Oi.cross(fr).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),fr.subVectors(this.a,this.b),Oi.cross(fr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Hi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Hi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return Hi.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Hi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Hi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;io.subVectors(r,i),ro.subVectors(s,i),id.subVectors(e,i);const l=io.dot(id),c=ro.dot(id);if(l<=0&&c<=0)return n.copy(i);rd.subVectors(e,r);const u=io.dot(rd),h=ro.dot(rd);if(u>=0&&h<=u)return n.copy(r);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),n.copy(i).addScaledVector(io,o);sd.subVectors(e,s);const m=io.dot(sd),v=ro.dot(sd);if(v>=0&&m<=v)return n.copy(s);const _=m*c-l*v;if(_<=0&&c>=0&&v<=0)return a=c/(c-v),n.copy(i).addScaledVector(ro,a);const g=u*v-m*h;if(g<=0&&h-u>=0&&m-v>=0)return yg.subVectors(s,r),a=(h-u)/(h-u+(m-v)),n.copy(r).addScaledVector(yg,a);const f=1/(g+_+d);return o=_*f,a=d*f,n.copy(i).addScaledVector(io,o).addScaledVector(ro,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class _s{constructor(e=new O(1/0,1/0,1/0),n=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(zi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(zi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=zi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zi):zi.fromBufferAttribute(s,o),zi.applyMatrix4(e.matrixWorld),this.expandByPoint(zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ac.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ac.copy(i.boundingBox)),ac.applyMatrix4(e.matrixWorld),this.union(ac)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zi),zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ma),lc.subVectors(this.max,Ma),so.subVectors(e.a,Ma),oo.subVectors(e.b,Ma),ao.subVectors(e.c,Ma),kr.subVectors(oo,so),Br.subVectors(ao,oo),Ss.subVectors(so,ao);let n=[0,-kr.z,kr.y,0,-Br.z,Br.y,0,-Ss.z,Ss.y,kr.z,0,-kr.x,Br.z,0,-Br.x,Ss.z,0,-Ss.x,-kr.y,kr.x,0,-Br.y,Br.x,0,-Ss.y,Ss.x,0];return!cd(n,so,oo,ao,lc)||(n=[1,0,0,0,1,0,0,0,1],!cd(n,so,oo,ao,lc))?!1:(cc.crossVectors(kr,Br),n=[cc.x,cc.y,cc.z],cd(n,so,oo,ao,lc))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const hr=[new O,new O,new O,new O,new O,new O,new O,new O],zi=new O,ac=new _s,so=new O,oo=new O,ao=new O,kr=new O,Br=new O,Ss=new O,Ma=new O,lc=new O,cc=new O,ws=new O;function cd(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){ws.fromArray(t,s);const a=r.x*Math.abs(ws.x)+r.y*Math.abs(ws.y)+r.z*Math.abs(ws.z),l=e.dot(ws),c=n.dot(ws),u=i.dot(ws);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const on=new O,uc=new Ze;let gw=0;class Dt extends Ks{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gw++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=$S,this.updateRanges=[],this.gpuType=Vi,this.version=0,this._normalizationScale=e!==void 0?C0(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)uc.fromBufferAttribute(this,n),uc.applyMatrix3(e),this.setXY(n,uc.x,uc.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)on.fromBufferAttribute(this,n),on.applyMatrix3(e),this.setXYZ(n,on.x,on.y,on.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)on.fromBufferAttribute(this,n),on.applyMatrix4(e),this.setXYZ(n,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)on.fromBufferAttribute(this,n),on.applyNormalMatrix(e),this.setXYZ(n,on.x,on.y,on.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)on.fromBufferAttribute(this,n),on.transformDirection(e),this.setXYZ(n,on.x,on.y,on.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):tw(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):nw(e,this.array)}}class lx extends Dt{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class cx extends Dt{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Ct extends Dt{constructor(e,n,i){super(new Float32Array(e),n,i)}}const vw=new _s,ya=new O,ud=new O;class Zs{constructor(e=new O,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):vw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ya.subVectors(e,this.center);const n=ya.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(ya,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ud.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ya.copy(e.center).add(ud)),this.expandByPoint(ya.copy(e.center).sub(ud))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let _w=0;const Ti=new Nt,fd=new sn,lo=new O,ui=new _s,Sa=new _s,_n=new O;class Vt extends Ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_w++}),this.uuid=Il(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(KS(e)?cx:lx)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new mt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ti.makeRotationFromQuaternion(e),this.applyMatrix4(Ti),this}rotateX(e){return Ti.makeRotationX(e),this.applyMatrix4(Ti),this}rotateY(e){return Ti.makeRotationY(e),this.applyMatrix4(Ti),this}rotateZ(e){return Ti.makeRotationZ(e),this.applyMatrix4(Ti),this}translate(e,n,i){return Ti.makeTranslation(e,n,i),this.applyMatrix4(Ti),this}scale(e,n,i){return Ti.makeScale(e,n,i),this.applyMatrix4(Ti),this}lookAt(e){return fd.lookAt(e),fd.updateMatrix(),this.applyMatrix4(fd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ct(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _s);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){It("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];ui.setFromBufferAttribute(s),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&It('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zs);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){It("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const i=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];Sa.setFromBufferAttribute(a),this.morphTargetsRelative?(_n.addVectors(ui.min,Sa.min),ui.expandByPoint(_n),_n.addVectors(ui.max,Sa.max),ui.expandByPoint(_n)):(ui.expandByPoint(Sa.min),ui.expandByPoint(Sa.max))}ui.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)_n.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(_n));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)_n.fromBufferAttribute(a,c),l&&(lo.fromBufferAttribute(e,c),_n.add(lo)),r=Math.max(r,i.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&It('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){It("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Dt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new O,l[L]=new O;const u=new O,h=new O,d=new O,m=new Ze,v=new Ze,_=new Ze,g=new O,f=new O;function p(L,A,D){c[L]=c[A]=c[D]=1,u.fromBufferAttribute(i,L),h.fromBufferAttribute(i,A),d.fromBufferAttribute(i,D),m.fromBufferAttribute(s,L),v.fromBufferAttribute(s,A),_.fromBufferAttribute(s,D),h.sub(u),d.sub(u),v.sub(m),_.sub(m);const H=1/(v.x*_.y-_.x*v.y);isFinite(H)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(d,-v.y).multiplyScalar(H),f.copy(d).multiplyScalar(v.x).addScaledVector(h,-_.x).multiplyScalar(H),a[L].add(g),a[A].add(g),a[D].add(g),l[L].add(f),l[A].add(f),l[D].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let L=0,A=M.length;L<A;++L){const D=M[L],H=D.start,F=D.count;for(let C=H,N=H+F;C<N;C+=3)p(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const x=new O,w=new O,E=new O,y=new O;function S(L){E.fromBufferAttribute(r,L),y.copy(E);const A=a[L];x.copy(A),x.sub(E.multiplyScalar(E.dot(A))).normalize(),w.crossVectors(y,A);const H=w.dot(l[L])<0?-1:1;o.setXYZW(L,x.x,x.y,x.z,H)}for(let L=0,A=i.count;L<A;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Dt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);const r=new O,s=new O,o=new O,a=new O,l=new O,c=new O,u=new O,h=new O;if(e)for(let d=0,m=e.count;d<m;d+=3){const v=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(n,v),s.fromBufferAttribute(n,_),o.fromBufferAttribute(n,g),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,m=n.count;d<m;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)_n.fromBufferAttribute(e,n),_n.normalize(),e.setXYZ(n,_n.x,_n.y,_n.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let m=0,v=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?m=l[_]*a.data.stride+a.offset:m=l[_]*u;for(let f=0;f<u;f++)d[v++]=c[m++]}return new Dt(d,u,h)}if(this.index===null)return ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Vt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);n.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],m=e(d,i);l.push(m)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const m=c[h];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(n))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let d=0,m=h.length;d<m;d++)u.push(h[d].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const dd=new O,xw=new O,Mw=new mt;class Yr{constructor(e=new O(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=dd.subVectors(i,n).cross(xw.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(dd),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||Mw.getNormalMatrix(e),r=this.coplanarPoint(dd).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let yw=0;class lr extends Ks{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yw++}),this.uuid=Il(),this.name="",this.type="Material",this.blending=Ja,this.side=Ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=X1,this.blendDst=Y1,this.blendEquation=xo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=_l,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=HS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yf,this.stencilZFail=Yf,this.stencilZPass=Yf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){ft(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){ft(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Yr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ze().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const pr=new O,hd=new O,fc=new O,dc=new O;class D0{constructor(e=new O,n=new O(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pr)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=pr.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(pr.copy(this.origin).addScaledVector(this.direction,n),pr.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){hd.copy(e).add(n).multiplyScalar(.5),fc.copy(n).sub(e).normalize(),dc.copy(this.origin).sub(hd);const s=e.distanceTo(n)*.5,o=-this.direction.dot(fc),a=dc.dot(this.direction),l=-dc.dot(fc),c=dc.lengthSq(),u=Math.abs(1-o*o);let h,d,m,v;if(u>0)if(h=o*l-a,d=o*a-l,v=s*u,h>=0)if(d>=-v)if(d<=v){const _=1/u;h*=_,d*=_,m=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;else d<=-v?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),m=-h*h+d*(d+2*l)+c):d<=v?(h=0,d=Math.min(Math.max(-s,-l),s),m=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),m=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(hd).addScaledVector(fc,d),m}intersectSphere(e,n){if(e.radius<0)return null;pr.subVectors(e.center,this.origin);const i=pr.dot(this.direction),r=pr.dot(pr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,pr)!==null}intersectTriangle(e,n,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,m=e.z-o.z,v=n.x-o.x,_=n.y-o.y,g=n.z-o.z,f=i.x-o.x,p=i.y-o.y,M=i.z-o.z,x=Math.abs(l),w=Math.abs(c),E=Math.abs(u);let y,S,L,A,D,H,F,C,N,X,z,$;if(x>=w&&x>=E?(L=l,H=h,N=v,$=f,l>=0?(y=c,S=u,A=d,D=m,F=_,C=g,X=p,z=M):(y=u,S=c,A=m,D=d,F=g,C=_,X=M,z=p)):w>=E?(L=c,H=d,N=_,$=p,c>=0?(y=u,S=l,A=m,D=h,F=g,C=v,X=M,z=f):(y=l,S=u,A=h,D=m,F=v,C=g,X=f,z=M)):(L=u,H=m,N=g,$=M,u>=0?(y=l,S=c,A=h,D=d,F=v,C=_,X=f,z=p):(y=c,S=l,A=d,D=h,F=_,C=v,X=p,z=f)),L===0)return null;const B=y/L,G=S/L,Y=1/L,ie=A-B*H,xe=D-G*H,k=F-B*N,ee=C-G*N,de=X-B*$,me=z-G*$,oe=de*ee-me*k,be=ie*me-xe*de,He=k*xe-ee*ie;if(r){if(oe<0||be<0||He<0)return null}else if((oe<0||be<0||He<0)&&(oe>0||be>0||He>0))return null;const Fe=oe+be+He;if(Fe===0)return null;const ht=Y*(oe*H+be*N+He*$);return(Fe>0?ht<0:ht>0)?null:this.at(ht/Fe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ps extends lr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=af,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Sg=new Nt,Es=new D0,hc=new Zs,wg=new O,pc=new O,mc=new O,gc=new O,pd=new O,vc=new O,Eg=new O,_c=new O;class Ve extends sn{constructor(e=new Vt,n=new ps){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){vc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&(pd.fromBufferAttribute(h,e),o?vc.addScaledVector(pd,u):vc.addScaledVector(pd.sub(n),u))}n.add(vc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),hc.copy(i.boundingSphere),hc.applyMatrix4(s),Es.copy(e.ray).recast(e.near),!(hc.containsPoint(Es.origin)===!1&&(Es.intersectSphere(hc,wg)===null||Es.origin.distanceToSquared(wg)>(e.far-e.near)**2))&&(Sg.copy(s).invert(),Es.copy(e.ray).applyMatrix4(Sg),!(i.boundingBox!==null&&Es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Es)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,_=d.length;v<_;v++){const g=d[v],f=o[g.materialIndex],p=Math.max(g.start,m.start),M=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let x=p,w=M;x<w;x+=3){const E=a.getX(x),y=a.getX(x+1),S=a.getX(x+2);r=xc(this,f,e,i,c,u,h,E,y,S),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const v=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let g=v,f=_;g<f;g+=3){const p=a.getX(g),M=a.getX(g+1),x=a.getX(g+2);r=xc(this,o,e,i,c,u,h,p,M,x),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,_=d.length;v<_;v++){const g=d[v],f=o[g.materialIndex],p=Math.max(g.start,m.start),M=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let x=p,w=M;x<w;x+=3){const E=x,y=x+1,S=x+2;r=xc(this,f,e,i,c,u,h,E,y,S),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const v=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let g=v,f=_;g<f;g+=3){const p=g,M=g+1,x=g+2;r=xc(this,o,e,i,c,u,h,p,M,x),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}}function Sw(t,e,n,i,r,s,o,a){let l;if(e.side===zn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Ws,a),l===null)return null;_c.copy(a),_c.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(_c);return c<n.near||c>n.far?null:{distance:c,point:_c.clone(),object:t}}function xc(t,e,n,i,r,s,o,a,l,c){t.getVertexPosition(a,pc),t.getVertexPosition(l,mc),t.getVertexPosition(c,gc);const u=Sw(t,e,n,i,pc,mc,gc,Eg);if(u){const h=new O;Hi.getBarycoord(Eg,pc,mc,gc,h),r&&(u.uv=Hi.getInterpolatedAttribute(r,a,l,c,h,new Ze)),s&&(u.uv1=Hi.getInterpolatedAttribute(s,a,l,c,h,new Ze)),o&&(u.normal=Hi.getInterpolatedAttribute(o,a,l,c,h,new O),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new O,materialIndex:0};Hi.getNormal(pc,mc,gc,d.normal),u.face=d,u.barycoord=h}return u}class ux extends kn{constructor(e=null,n=1,i=1,r,s,o,a,l,c=bn,u=bn,h,d){super(null,o,a,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Tg extends Dt{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const co=new Nt,Ag=new Nt,Mc=[],bg=new _s,ww=new Nt,wa=new Ve,Ea=new Zs;class Mr extends Ve{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Tg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,ww)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new _s),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,co),bg.copy(e.boundingBox).applyMatrix4(co),this.boundingBox.union(bg)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,co),Ea.copy(e.boundingSphere).applyMatrix4(co),this.boundingSphere.union(Ea)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(wa.geometry=this.geometry,wa.material=this.material,wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ea.copy(this.boundingSphere),Ea.applyMatrix4(i),e.ray.intersectsSphere(Ea)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,co),Ag.multiplyMatrices(i,co),wa.matrixWorld=Ag,wa.raycast(e,Mc);for(let o=0,a=Mc.length;o<a;o++){const l=Mc[o];l.instanceId=s,l.object=this,n.push(l)}Mc.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new Tg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ux(new Float32Array(r*this.count),r,this.count,T0,Vi));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ts=new Zs,Ew=new Ze(.5,.5),yc=new O;class wl{constructor(e=new Yr,n=new Yr,i=new Yr,r=new Yr,s=new Yr,o=new Yr){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Wi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],m=s[7],v=s[8],_=s[9],g=s[10],f=s[11],p=s[12],M=s[13],x=s[14],w=s[15];if(r[0].setComponents(c-o,m-u,f-v,w-p).normalize(),r[1].setComponents(c+o,m+u,f+v,w+p).normalize(),r[2].setComponents(c+a,m+h,f+_,w+M).normalize(),r[3].setComponents(c-a,m-h,f-_,w-M).normalize(),i)r[4].setComponents(l,d,g,x).normalize(),r[5].setComponents(c-l,m-d,f-g,w-x).normalize();else if(r[4].setComponents(c-l,m-d,f-g,w-x).normalize(),n===Wi)r[5].setComponents(c+l,m+d,f+g,w+x).normalize();else if(n===Sl)r[5].setComponents(l,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ts.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(e){Ts.center.set(0,0,0);const n=Ew.distanceTo(e.center);return Ts.radius=.7071067811865476+n,Ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(yc.x=r.normal.x>0?e.max.x:e.min.x,yc.y=r.normal.y>0?e.max.y:e.min.y,yc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(yc)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Rg=new Nt;class N0{constructor(){this.coordinateSystem=Wi,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];Rg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new wl),i[r].setFromProjectionMatrix(Rg,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new wl),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new N0().copy(this)}}class fx extends lr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ku=new O,Bu=new O,Cg=new Nt,Ta=new D0,Sc=new Zs,md=new O,Pg=new O;class Tw extends sn{constructor(e=new Vt,n=new fx){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)ku.fromBufferAttribute(n,r-1),Bu.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=ku.distanceTo(Bu);e.setAttribute("lineDistance",new Ct(i,1))}else ft("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sc.copy(i.boundingSphere),Sc.applyMatrix4(r),Sc.radius+=s,e.ray.intersectsSphere(Sc)===!1)return;Cg.copy(r).invert(),Ta.copy(e.ray).applyMatrix4(Cg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const m=Math.max(0,o.start),v=Math.min(u.count,o.start+o.count);for(let _=m,g=v-1;_<g;_+=c){const f=u.getX(_),p=u.getX(_+1),M=wc(this,e,Ta,l,f,p,_);M&&n.push(M)}if(this.isLineLoop){const _=u.getX(v-1),g=u.getX(m),f=wc(this,e,Ta,l,_,g,v-1);f&&n.push(f)}}else{const m=Math.max(0,o.start),v=Math.min(d.count,o.start+o.count);for(let _=m,g=v-1;_<g;_+=c){const f=wc(this,e,Ta,l,_,_+1,_);f&&n.push(f)}if(this.isLineLoop){const _=wc(this,e,Ta,l,v-1,m,v-1);_&&n.push(_)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function wc(t,e,n,i,r,s,o){const a=t.geometry.attributes.position;if(ku.fromBufferAttribute(a,r),Bu.fromBufferAttribute(a,s),n.distanceSqToSegment(ku,Bu,md,Pg)>i)return;md.applyMatrix4(t.matrixWorld);const c=e.ray.origin.distanceTo(md);if(!(c<e.near||c>e.far))return{distance:c,point:Pg.clone().applyMatrix4(t.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:t}}const Lg=new O,Ig=new O;class Aw extends Tw{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let r=0,s=n.count;r<s;r+=2)Lg.fromBufferAttribute(n,r),Ig.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Lg.distanceTo(Ig);e.setAttribute("lineDistance",new Ct(i,1))}else ft("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class bw extends lr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Dg=new Nt,up=new D0,Ec=new Zs,Tc=new O;class Rw extends sn{constructor(e=new Vt,n=new bw){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ec.copy(i.boundingSphere),Ec.applyMatrix4(r),Ec.radius+=s,e.ray.intersectsSphere(Ec)===!1)return;Dg.copy(r).invert(),up.copy(e.ray).applyMatrix4(Dg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let v=d,_=m;v<_;v++){const g=c.getX(v);Tc.fromBufferAttribute(h,g),Ng(Tc,g,l,r,e,n,this)}}else{const d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=d,_=m;v<_;v++)Tc.fromBufferAttribute(h,v),Ng(Tc,v,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ng(t,e,n,i,r,s,o){const a=up.distanceSqToPoint(t);if(a<n){const l=new O;up.closestPointToPoint(t,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class dx extends kn{constructor(e=[],n=$o,i,r,s,o,a,l,c,u){super(e,n,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Dl extends kn{constructor(e,n,i,r,s,o,a,l,c){super(e,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qo extends kn{constructor(e,n,i=ar,r,s,o,a=bn,l=bn,c,u=hs,h=1){if(u!==hs&&u!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:n,depth:h};super(d,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new P0(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class hx extends Qo{constructor(e,n=ar,i=$o,r,s,o=bn,a=bn,l,c=hs){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,n,i,r,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class px extends kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class qi extends Vt{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,m=0;v("z","y","x",-1,-1,i,n,e,o,s,0),v("z","y","x",1,-1,i,n,-e,o,s,1),v("x","z","y",1,1,e,i,n,r,o,2),v("x","z","y",1,-1,e,i,-n,r,o,3),v("x","y","z",1,-1,e,n,i,r,s,4),v("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(h,2));function v(_,g,f,p,M,x,w,E,y,S,L){const A=x/y,D=w/S,H=x/2,F=w/2,C=E/2,N=y+1,X=S+1;let z=0,$=0;const B=new O;for(let G=0;G<X;G++){const Y=G*D-F;for(let ie=0;ie<N;ie++){const xe=ie*A-H;B[_]=xe*p,B[g]=Y*M,B[f]=C,c.push(B.x,B.y,B.z),B[_]=0,B[g]=0,B[f]=E>0?1:-1,u.push(B.x,B.y,B.z),h.push(ie/y),h.push(1-G/S),z+=1}}for(let G=0;G<S;G++)for(let Y=0;Y<y;Y++){const ie=d+Y+N*G,xe=d+Y+N*(G+1),k=d+(Y+1)+N*(G+1),ee=d+(Y+1)+N*G;l.push(ie,xe,ee),l.push(xe,k,ee),$+=6}a.addGroup(m,$,L),m+=$,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Us extends Vt{constructor(e=1,n=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:n,capSegments:i,radialSegments:r,heightSegments:s},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],c=[],u=n/2,h=Math.PI/2*e,d=n,m=2*h+d,v=i*2+s,_=r+1,g=new O,f=new O;for(let p=0;p<=v;p++){let M=0,x=0,w=0,E=0;if(p<=i){const L=p/i,A=L*Math.PI/2;x=-u-e*Math.cos(A),w=e*Math.sin(A),E=-e*Math.cos(A),M=L*h}else if(p<=i+s){const L=(p-i)/s;x=-u+L*n,w=e,E=0,M=h+L*d}else{const L=(p-i-s)/i,A=L*Math.PI/2;x=u+e*Math.sin(A),w=e*Math.cos(A),E=e*Math.sin(A),M=h+d+L*h}const y=Math.max(0,Math.min(1,M/m));let S=0;p===0?S=.5/r:p===v&&(S=-.5/r);for(let L=0;L<=r;L++){const A=L/r,D=A*Math.PI*2,H=Math.sin(D),F=Math.cos(D);f.x=-w*F,f.y=x,f.z=w*H,a.push(f.x,f.y,f.z),g.set(-w*F,E,w*H),g.normalize(),l.push(g.x,g.y,g.z),c.push(A+S,y)}if(p>0){const L=(p-1)*_;for(let A=0;A<r;A++){const D=L+A,H=L+A+1,F=p*_+A,C=p*_+A+1;o.push(D,H,F),o.push(H,C,F)}}}this.setIndex(o),this.setAttribute("position",new Ct(a,3)),this.setAttribute("normal",new Ct(l,3)),this.setAttribute("uv",new Ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Us(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Jo extends Vt{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],o=[],a=[],l=[],c=new O,u=new Ze;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=n;h++,d+=3){const m=i+h/n*r;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=n;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Ct(o,3)),this.setAttribute("normal",new Ct(a,3)),this.setAttribute("uv",new Ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class at extends Vt{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],d=[],m=[];let v=0;const _=[],g=i/2;let f=0;p(),o===!1&&(e>0&&M(!0),n>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Ct(h,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(m,2));function p(){const x=new O,w=new O;let E=0;const y=(n-e)/i;for(let S=0;S<=s;S++){const L=[],A=S/s,D=A*(n-e)+e;for(let H=0;H<=r;H++){const F=H/r,C=F*l+a,N=Math.sin(C),X=Math.cos(C);w.x=D*N,w.y=-A*i+g,w.z=D*X,h.push(w.x,w.y,w.z),x.set(N,y,X).normalize(),d.push(x.x,x.y,x.z),m.push(F,1-A),L.push(v++)}_.push(L)}for(let S=0;S<r;S++)for(let L=0;L<s;L++){const A=_[L][S],D=_[L+1][S],H=_[L+1][S+1],F=_[L][S+1];(e>0||L!==0)&&(u.push(A,D,F),E+=3),(n>0||L!==s-1)&&(u.push(D,H,F),E+=3)}c.addGroup(f,E,0),f+=E}function M(x){const w=v,E=new Ze,y=new O;let S=0;const L=x===!0?e:n,A=x===!0?1:-1;for(let H=1;H<=r;H++)h.push(0,g*A,0),d.push(0,A,0),m.push(.5,.5),v++;const D=v;for(let H=0;H<=r;H++){const C=H/r*l+a,N=Math.cos(C),X=Math.sin(C);y.x=L*X,y.y=g*A,y.z=L*N,h.push(y.x,y.y,y.z),d.push(0,A,0),E.x=N*.5+.5,E.y=X*.5*A+.5,m.push(E.x,E.y),v++}for(let H=0;H<r;H++){const F=w+H,C=D+H;x===!0?u.push(C,C+1,F):u.push(C+1,C,F),S+=3}c.addGroup(f,S,x===!0?1:2),f+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new at(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Lr extends at{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Lr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class U0 extends Vt{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new Ct(s,3)),this.setAttribute("normal",new Ct(s.slice(),3)),this.setAttribute("uv",new Ct(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(p){const M=new O,x=new O,w=new O;for(let E=0;E<n.length;E+=3)m(n[E+0],M),m(n[E+1],x),m(n[E+2],w),l(M,x,w,p)}function l(p,M,x,w){const E=w+1,y=[];for(let S=0;S<=E;S++){y[S]=[];const L=p.clone().lerp(x,S/E),A=M.clone().lerp(x,S/E),D=E-S;for(let H=0;H<=D;H++)H===0&&S===E?y[S][H]=L:y[S][H]=L.clone().lerp(A,H/D)}for(let S=0;S<E;S++)for(let L=0;L<2*(E-S)-1;L++){const A=Math.floor(L/2);L%2===0?(d(y[S][A+1]),d(y[S+1][A]),d(y[S][A])):(d(y[S][A+1]),d(y[S+1][A+1]),d(y[S+1][A]))}}function c(p){const M=new O;for(let x=0;x<s.length;x+=3)M.x=s[x+0],M.y=s[x+1],M.z=s[x+2],M.normalize().multiplyScalar(p),s[x+0]=M.x,s[x+1]=M.y,s[x+2]=M.z}function u(){const p=new O;for(let M=0;M<s.length;M+=3){p.x=s[M+0],p.y=s[M+1],p.z=s[M+2];const x=g(p)/2/Math.PI+.5,w=f(p)/Math.PI+.5;o.push(x,1-w)}v(),h()}function h(){for(let p=0;p<o.length;p+=6){const M=o[p+0],x=o[p+2],w=o[p+4],E=Math.max(M,x,w),y=Math.min(M,x,w);E>.9&&y<.1&&(M<.2&&(o[p+0]+=1),x<.2&&(o[p+2]+=1),w<.2&&(o[p+4]+=1))}}function d(p){s.push(p.x,p.y,p.z)}function m(p,M){const x=p*3;M.x=e[x+0],M.y=e[x+1],M.z=e[x+2]}function v(){const p=new O,M=new O,x=new O,w=new O,E=new Ze,y=new Ze,S=new Ze;for(let L=0,A=0;L<s.length;L+=9,A+=6){p.set(s[L+0],s[L+1],s[L+2]),M.set(s[L+3],s[L+4],s[L+5]),x.set(s[L+6],s[L+7],s[L+8]),E.set(o[A+0],o[A+1]),y.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),w.copy(p).add(M).add(x).divideScalar(3);const D=g(w);_(E,A+0,p,D),_(y,A+2,M,D),_(S,A+4,x,D)}}function _(p,M,x,w){w<0&&p.x===1&&(o[M]=p.x-1),x.x===0&&x.z===0&&(o[M]=w/2/Math.PI+.5)}function g(p){return Math.atan2(p.z,-p.x)}function f(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new U0(e.vertices,e.indices,e.radius,e.detail)}}class Nl extends U0{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Nl(e.radius,e.detail)}}class Ul extends Vt{constructor(e=[new Ze(0,-.5),new Ze(.5,0),new Ze(0,.5)],n=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=Rt(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],u=1/n,h=new O,d=new Ze,m=new O,v=new O,_=new O;let g=0,f=0;for(let p=0;p<=e.length-1;p++)switch(p){case 0:g=e[p+1].x-e[p].x,f=e[p+1].y-e[p].y,m.x=f*1,m.y=-g,m.z=f*0,_.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=e[p+1].x-e[p].x,f=e[p+1].y-e[p].y,m.x=f*1,m.y=-g,m.z=f*0,v.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),l.push(m.x,m.y,m.z),_.copy(v)}for(let p=0;p<=n;p++){const M=i+p*u*r,x=Math.sin(M),w=Math.cos(M);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*x,h.y=e[E].y,h.z=e[E].x*w,o.push(h.x,h.y,h.z),d.x=p/n,d.y=E/(e.length-1),a.push(d.x,d.y);const y=l[3*E+0]*x,S=l[3*E+1],L=l[3*E+0]*w;c.push(y,S,L)}}for(let p=0;p<n;p++)for(let M=0;M<e.length-1;M++){const x=M+p*e.length,w=x,E=x+e.length,y=x+e.length+1,S=x+1;s.push(w,E,S),s.push(y,S,E)}this.setIndex(s),this.setAttribute("position",new Ct(o,3)),this.setAttribute("uv",new Ct(a,2)),this.setAttribute("normal",new Ct(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ul(e.points,e.segments,e.phiStart,e.phiLength)}}class Zi extends Vt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=e/a,d=n/l,m=[],v=[],_=[],g=[];for(let f=0;f<u;f++){const p=f*d-o;for(let M=0;M<c;M++){const x=M*h-s;v.push(x,-p,0),_.push(0,0,1),g.push(M/a),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let p=0;p<a;p++){const M=p+c*f,x=p+c*(f+1),w=p+1+c*(f+1),E=p+1+c*f;m.push(M,x,E),m.push(x,w,E)}this.setIndex(m),this.setAttribute("position",new Ct(v,3)),this.setAttribute("normal",new Ct(_,3)),this.setAttribute("uv",new Ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zi(e.width,e.height,e.widthSegments,e.heightSegments)}}class ut extends Vt{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new O,d=new O,m=[],v=[],_=[],g=[];for(let f=0;f<=i;f++){const p=[],M=f/i,x=o+M*a,w=e*Math.cos(x),E=Math.sqrt(e*e-w*w);let y=0;f===0&&o===0?y=.5/n:f===i&&l===Math.PI&&(y=-.5/n);for(let S=0;S<=n;S++){const L=S/n,A=r+L*s;h.x=-E*Math.cos(A),h.y=w,h.z=E*Math.sin(A),v.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),g.push(L+y,1-M),p.push(c++)}u.push(p)}for(let f=0;f<i;f++)for(let p=0;p<n;p++){const M=u[f][p+1],x=u[f][p],w=u[f+1][p],E=u[f+1][p+1];(f!==0||o>0)&&m.push(M,x,E),(f!==i-1||l<Math.PI)&&m.push(x,w,E)}this.setIndex(m),this.setAttribute("position",new Ct(v,3)),this.setAttribute("normal",new Ct(_,3)),this.setAttribute("uv",new Ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ut(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class xr extends Vt{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],u=[],h=[],d=new O,m=new O,v=new O;for(let _=0;_<=i;_++){const g=o+_/i*a;for(let f=0;f<=r;f++){const p=f/r*s;m.x=(e+n*Math.cos(g))*Math.cos(p),m.y=(e+n*Math.cos(g))*Math.sin(p),m.z=n*Math.sin(g),c.push(m.x,m.y,m.z),d.x=e*Math.cos(p),d.y=e*Math.sin(p),v.subVectors(m,d).normalize(),u.push(v.x,v.y,v.z),h.push(f/r),h.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=r;g++){const f=(r+1)*_+g-1,p=(r+1)*(_-1)+g-1,M=(r+1)*(_-1)+g,x=(r+1)*_+g;l.push(f,p,x),l.push(p,M,x)}this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function jo(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(Ug(r))r.isRenderTargetTexture?(ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(Ug(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function Hn(t){const e={};for(let n=0;n<t.length;n++){const i=jo(t[n]);for(const r in i)e[r]=i[r]}return e}function Ug(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Cw(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function mx(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}const El={clone:jo,merge:Hn};var Pw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mn extends lr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pw,this.fragmentShader=Lw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=jo(e.uniforms),this.uniformsGroups=Cw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Oe().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ze().fromArray(r.value);break;case"v3":this.uniforms[i].value=new O().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Zt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new mt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Nt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class gx extends Mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class dt extends lr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Iw extends lr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Oe(16777215),this.specular=new Oe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=af,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Fg extends lr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Oe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Dw extends lr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=af,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Nw extends lr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=BS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Uw extends lr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Fl extends sn{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class vx extends Fl{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const gd=new Nt,Og=new O,zg=new O;class F0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wl,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;Og.setFromMatrixPosition(e.matrixWorld),n.position.copy(Og),zg.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(zg),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){gd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(gd,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Sl||e.reversedDepth?n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),n.multiply(gd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ac=new O,bc=new xi,Ji=new O;class _x extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ac,bc,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ac,bc,Ji.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Ac,bc,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ac,bc,Ji.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Gr=new O,kg=new Ze,Bg=new Ze;class ti extends _x{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=zu*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(qf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zu*2*Math.atan(Math.tan(qf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gr.x,Gr.y).multiplyScalar(-e/Gr.z),Gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gr.x,Gr.y).multiplyScalar(-e/Gr.z)}getViewSize(e,n){return this.getViewBounds(e,kg,Bg),n.subVectors(Bg,kg)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(qf*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class Fw extends F0{constructor(){super(new ti(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const n=this.camera,i=zu*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||n.far;(i!==n.fov||r!==n.aspect||s!==n.far)&&(n.fov=i,n.aspect=r,n.far=s,n.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Ow extends Fl{constructor(e,n,i=0,r=Math.PI/3,s=0,o=2){super(e,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Fw}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.angle=this.angle,n.object.decay=this.decay,n.object.penumbra=this.penumbra,n.object.target=this.target.uuid,this.map&&this.map.isTexture&&(n.object.map=this.map.toJSON(e).uuid),n.object.shadow=this.shadow.toJSON(),n}}class zw extends F0{constructor(){super(new ti(90,1,.5,500)),this.isPointLightShadow=!0}}class vd extends Fl{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new zw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class O0 extends _x{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class kw extends F0{constructor(){super(new O0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fp extends Fl{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new kw}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const uo=-90,fo=1;class dp extends sn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ti(uo,fo,e,n);r.layers=this.layers,this.add(r);const s=new ti(uo,fo,e,n);s.layers=this.layers,this.add(s);const o=new ti(uo,fo,e,n);o.layers=this.layers,this.add(o);const a=new ti(uo,fo,e,n);a.layers=this.layers,this.add(a);const l=new ti(uo,fo,e,n);l.layers=this.layers,this.add(l);const c=new ti(uo,fo,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const c of n)this.remove(c);if(e===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),e.setRenderTarget(h,d,m),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class Bw extends ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Gw{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Hw.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Hw(){this._document.hidden===!1&&this.reset()}function Gg(t,e,n,i){const r=Vw(i);switch(n){case J1:return t*e;case T0:return t*e/r.components*r.byteLength;case A0:return t*e/r.components*r.byteLength;case Xs:return t*e*2/r.components*r.byteLength;case b0:return t*e*2/r.components*r.byteLength;case j1:return t*e*3/r.components*r.byteLength;case rr:return t*e*4/r.components*r.byteLength;case R0:return t*e*4/r.components*r.byteLength;case tu:case nu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case iu:case ru:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Uh:case Oh:return Math.max(t,16)*Math.max(e,8)/4;case Nh:case Fh:return Math.max(t,8)*Math.max(e,8)/2;case zh:case kh:case Gh:case Hh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Bh:case Du:case Vh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Wh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Xh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Yh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case qh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case $h:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Kh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Zh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Qh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Jh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case jh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case ep:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case tp:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case np:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case ip:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case rp:case sp:case op:return Math.ceil(t/4)*Math.ceil(e/4)*16;case ap:case lp:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Nu:case cp:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Vw(t){switch(t){case hi:case $1:return{byteLength:1,components:1};case yl:case K1:case Yn:return{byteLength:2,components:1};case w0:case E0:return{byteLength:2,components:4};case ar:case S0:case Vi:return{byteLength:4,components:1};case Z1:case Q1:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:m0}}));typeof window<"u"&&(window.__THREE__?ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=m0);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function xx(){let t=null,e=!1,n=null,i=null;function r(s,o){i=t.requestAnimationFrame(r),n(s,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function Ww(t){const e=new WeakMap;function n(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=t.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=t.HALF_FLOAT:m=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=t.SHORT;else if(c instanceof Uint32Array)m=t.UNSIGNED_INT;else if(c instanceof Int32Array)m=t.INT;else if(c instanceof Int8Array)m=t.BYTE;else if(c instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(t.bindBuffer(c,a),h.length===0)t.bufferSubData(c,0,u);else{h.sort((m,v)=>m.start-v.start);let d=0;for(let m=1;m<h.length;m++){const v=h[d],_=h[m];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++d,h[d]=_)}h.length=d+1;for(let m=0,v=h.length;m<v;m++){const _=h[m];t.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Xw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yw=`#ifdef USE_ALPHAHASH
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
#endif`,qw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$w=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qw=`#ifdef USE_AOMAP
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
#endif`,Jw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jw=`#ifdef USE_BATCHING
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
#endif`,e2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,t2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,r2=`#ifdef USE_IRIDESCENCE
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
#endif`,s2=`#ifdef USE_BUMPMAP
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
#endif`,o2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,a2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,f2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,d2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,h2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,p2=`#define PI 3.141592653589793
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
} // validated`,m2=`vec3 transformedNormal = objectNormal;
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
#endif`,g2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,v2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M2="gl_FragColor = linearToOutputTexel( gl_FragColor );",y2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,S2=`#ifdef USE_ENVMAP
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
#endif`,w2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,E2=`#ifdef USE_ENVMAP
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
#endif`,T2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A2=`#ifdef USE_ENVMAP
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
#endif`,b2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L2=`#ifdef USE_GRADIENTMAP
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
}`,I2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,N2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,U2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,F2=`#ifdef USE_ENVMAP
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
#endif`,O2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,k2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,B2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G2=`PhysicalMaterial material;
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
#endif`,H2=`uniform sampler2D dfgLUT;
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
}`,V2=`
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
#endif`,W2=`#if defined( RE_IndirectDiffuse )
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
#endif`,X2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,q2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Q2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,J2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,j2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eE=`#if defined( USE_POINTS_UV )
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
#endif`,tE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rE=`#if defined( USE_MORPHCOLORS )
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
#endif`,sE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oE=`#ifdef USE_MORPHTARGETS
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
#endif`,aE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,uE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hE=`#ifdef USE_NORMALMAP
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
#endif`,pE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_E=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ME=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,SE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,EE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,TE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,AE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,CE=`float getShadowMask() {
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
}`,PE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,LE=`#ifdef USE_SKINNING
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
#endif`,IE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,DE=`#ifdef USE_SKINNING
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
#endif`,NE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,UE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,FE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,OE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zE=`#ifdef USE_TRANSMISSION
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
#endif`,kE=`#ifdef USE_TRANSMISSION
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
#endif`,BE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,GE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,HE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const WE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,XE=`uniform sampler2D t2D;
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
}`,YE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qE=`uniform float backgroundBlurriness;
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
}`,$E=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZE=`#include <common>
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
}`,QE=`#if DEPTH_PACKING == 3200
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
}`,JE=`#define DISTANCE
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
}`,jE=`#define DISTANCE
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
}`,eT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nT=`uniform float scale;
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
}`,iT=`uniform vec3 diffuse;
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
}`,rT=`#include <common>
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
}`,sT=`uniform vec3 diffuse;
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
}`,oT=`#define LAMBERT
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
}`,aT=`#define LAMBERT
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
}`,lT=`#define MATCAP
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
}`,cT=`#define MATCAP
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
}`,uT=`#define NORMAL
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
}`,fT=`#define NORMAL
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
}`,dT=`#define PHONG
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
}`,hT=`#define PHONG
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
}`,pT=`#define STANDARD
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
}`,mT=`#define STANDARD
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
}`,gT=`#define TOON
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
}`,vT=`#define TOON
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
}`,_T=`uniform float size;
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
}`,xT=`uniform vec3 diffuse;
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
}`,MT=`#include <common>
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
}`,yT=`uniform vec3 color;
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
}`,ST=`uniform float rotation;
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
}`,wT=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:Xw,alphahash_pars_fragment:Yw,alphamap_fragment:qw,alphamap_pars_fragment:$w,alphatest_fragment:Kw,alphatest_pars_fragment:Zw,aomap_fragment:Qw,aomap_pars_fragment:Jw,batching_pars_vertex:jw,batching_vertex:e2,begin_vertex:t2,beginnormal_vertex:n2,bsdfs:i2,iridescence_fragment:r2,bumpmap_pars_fragment:s2,clipping_planes_fragment:o2,clipping_planes_pars_fragment:a2,clipping_planes_pars_vertex:l2,clipping_planes_vertex:c2,color_fragment:u2,color_pars_fragment:f2,color_pars_vertex:d2,color_vertex:h2,common:p2,defaultnormal_vertex:m2,displacementmap_pars_vertex:g2,displacementmap_vertex:v2,emissivemap_fragment:_2,emissivemap_pars_fragment:x2,colorspace_fragment:M2,colorspace_pars_fragment:y2,envmap_fragment:S2,envmap_common_pars_fragment:w2,envmap_pars_fragment:E2,envmap_pars_vertex:T2,envmap_physical_pars_fragment:F2,envmap_vertex:A2,fog_vertex:b2,fog_pars_vertex:R2,fog_fragment:C2,fog_pars_fragment:P2,gradientmap_pars_fragment:L2,lightmap_pars_fragment:I2,lights_lambert_fragment:D2,lights_lambert_pars_fragment:N2,lights_pars_begin:U2,lights_toon_fragment:O2,lights_toon_pars_fragment:z2,lights_phong_fragment:k2,lights_phong_pars_fragment:B2,lights_physical_fragment:G2,lights_physical_pars_fragment:H2,lights_fragment_begin:V2,lights_fragment_maps:W2,lights_fragment_end:X2,lightprobes_pars_fragment:Y2,logdepthbuf_fragment:q2,logdepthbuf_pars_fragment:$2,logdepthbuf_pars_vertex:K2,logdepthbuf_vertex:Z2,map_fragment:Q2,map_pars_fragment:J2,map_particle_fragment:j2,map_particle_pars_fragment:eE,metalnessmap_fragment:tE,metalnessmap_pars_fragment:nE,morphinstance_vertex:iE,morphcolor_vertex:rE,morphnormal_vertex:sE,morphtarget_pars_vertex:oE,morphtarget_vertex:aE,normal_fragment_begin:lE,normal_fragment_maps:cE,normal_pars_fragment:uE,normal_pars_vertex:fE,normal_vertex:dE,normalmap_pars_fragment:hE,clearcoat_normal_fragment_begin:pE,clearcoat_normal_fragment_maps:mE,clearcoat_pars_fragment:gE,iridescence_pars_fragment:vE,opaque_fragment:_E,packing:xE,premultiplied_alpha_fragment:ME,project_vertex:yE,dithering_fragment:SE,dithering_pars_fragment:wE,roughnessmap_fragment:EE,roughnessmap_pars_fragment:TE,shadowmap_pars_fragment:AE,shadowmap_pars_vertex:bE,shadowmap_vertex:RE,shadowmask_pars_fragment:CE,skinbase_vertex:PE,skinning_pars_vertex:LE,skinning_vertex:IE,skinnormal_vertex:DE,specularmap_fragment:NE,specularmap_pars_fragment:UE,tonemapping_fragment:FE,tonemapping_pars_fragment:OE,transmission_fragment:zE,transmission_pars_fragment:kE,uv_pars_fragment:BE,uv_pars_vertex:GE,uv_vertex:HE,worldpos_vertex:VE,background_vert:WE,background_frag:XE,backgroundCube_vert:YE,backgroundCube_frag:qE,cube_vert:$E,cube_frag:KE,depth_vert:ZE,depth_frag:QE,distance_vert:JE,distance_frag:jE,equirect_vert:eT,equirect_frag:tT,linedashed_vert:nT,linedashed_frag:iT,meshbasic_vert:rT,meshbasic_frag:sT,meshlambert_vert:oT,meshlambert_frag:aT,meshmatcap_vert:lT,meshmatcap_frag:cT,meshnormal_vert:uT,meshnormal_frag:fT,meshphong_vert:dT,meshphong_frag:hT,meshphysical_vert:pT,meshphysical_frag:mT,meshtoon_vert:gT,meshtoon_frag:vT,points_vert:_T,points_frag:xT,shadow_vert:MT,shadow_frag:yT,sprite_vert:ST,sprite_frag:wT},ke={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},nr={basic:{uniforms:Hn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Hn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Hn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Hn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Hn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Oe(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Hn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Hn([ke.points,ke.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Hn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Hn([ke.common,ke.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Hn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Hn([ke.sprite,ke.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:Hn([ke.common,ke.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:Hn([ke.lights,ke.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};nr.physical={uniforms:Hn([nr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};const Rc={r:0,b:0,g:0},ET=new Nt,Mx=new mt;Mx.set(-1,0,0,0,1,0,0,0,1);function TT(t,e,n,i,r,s){const o=new Oe(0);let a=r===!0?0:1,l,c,u=null,h=0,d=null;function m(p){let M=p.isScene===!0?p.background:null;if(M&&M.isTexture){const x=p.backgroundBlurriness>0;M=e.get(M,x)}return M}function v(p){let M=!1;const x=m(p);x===null?g(o,a):x&&x.isColor&&(g(x,1),M=!0);const w=t.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function _(p,M){const x=m(M);x&&x.isCubeTexture?(c===void 0&&(c=new Ve(new qi(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:jo(nr.backgroundCube.uniforms),vertexShader:nr.backgroundCube.vertexShader,fragmentShader:nr.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ET.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mx),c.material.toneMapped=bt.getTransfer(x.colorSpace)!==Ut,(u!==x||h!==x.version||d!==t.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,d=t.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ve(new Zi(2,2),new Mn({name:"BackgroundMaterial",uniforms:jo(nr.background.uniforms),vertexShader:nr.background.vertexShader,fragmentShader:nr.background.fragmentShader,side:Ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=bt.getTransfer(x.colorSpace)!==Ut,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||d!==t.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,d=t.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function g(p,M){p.getRGB(Rc,mx(t)),n.buffers.color.setClear(Rc.r,Rc.g,Rc.b,M,s)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(p,M=1){o.set(p),a=M,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(p){a=p,g(o,a)},render:v,addToRenderList:_,dispose:f}}function AT(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(D,H,F,C,N){let X=!1;const z=h(D,C,F,H);s!==z&&(s=z,c(s.object)),X=m(D,C,F,N),X&&v(D,C,F,N),N!==null&&e.update(N,t.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,x(D,H,F,C),N!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return t.createVertexArray()}function c(D){return t.bindVertexArray(D)}function u(D){return t.deleteVertexArray(D)}function h(D,H,F,C){const N=C.wireframe===!0;let X=i[H.id];X===void 0&&(X={},i[H.id]=X);const z=D.isInstancedMesh===!0?D.id:0;let $=X[z];$===void 0&&($={},X[z]=$);let B=$[F.id];B===void 0&&(B={},$[F.id]=B);let G=B[N];return G===void 0&&(G=d(l()),B[N]=G),G}function d(D){const H=[],F=[],C=[];for(let N=0;N<n;N++)H[N]=0,F[N]=0,C[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:F,attributeDivisors:C,object:D,attributes:{},index:null}}function m(D,H,F,C){const N=s.attributes,X=H.attributes;let z=0;const $=F.getAttributes();for(const B in $)if($[B].location>=0){const Y=N[B];let ie=X[B];if(ie===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(ie=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(ie=D.instanceColor)),Y===void 0||Y.attribute!==ie||ie&&Y.data!==ie.data)return!0;z++}return s.attributesNum!==z||s.index!==C}function v(D,H,F,C){const N={},X=H.attributes;let z=0;const $=F.getAttributes();for(const B in $)if($[B].location>=0){let Y=X[B];Y===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor));const ie={};ie.attribute=Y,Y&&Y.data&&(ie.data=Y.data),N[B]=ie,z++}s.attributes=N,s.attributesNum=z,s.index=C}function _(){const D=s.newAttributes;for(let H=0,F=D.length;H<F;H++)D[H]=0}function g(D){f(D,0)}function f(D,H){const F=s.newAttributes,C=s.enabledAttributes,N=s.attributeDivisors;F[D]=1,C[D]===0&&(t.enableVertexAttribArray(D),C[D]=1),N[D]!==H&&(t.vertexAttribDivisor(D,H),N[D]=H)}function p(){const D=s.newAttributes,H=s.enabledAttributes;for(let F=0,C=H.length;F<C;F++)H[F]!==D[F]&&(t.disableVertexAttribArray(F),H[F]=0)}function M(D,H,F,C,N,X,z){z===!0?t.vertexAttribIPointer(D,H,F,N,X):t.vertexAttribPointer(D,H,F,C,N,X)}function x(D,H,F,C){_();const N=C.attributes,X=F.getAttributes(),z=H.defaultAttributeValues;for(const $ in X){const B=X[$];if(B.location>=0){let G=N[$];if(G===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(G=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(G=D.instanceColor)),G!==void 0){const Y=G.normalized,ie=G.itemSize,xe=e.get(G);if(xe===void 0)continue;const k=xe.buffer,ee=xe.type,de=xe.bytesPerElement,me=ee===t.INT||ee===t.UNSIGNED_INT||G.gpuType===S0;if(G.isInterleavedBufferAttribute){const oe=G.data,be=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,He=G.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Fe=0;Fe<B.locationSize;Fe++)f(B.location+Fe,oe.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Fe=0;Fe<B.locationSize;Fe++)g(B.location+Fe);t.bindBuffer(t.ARRAY_BUFFER,k);for(let Fe=0;Fe<B.locationSize;Fe++)M(B.location+Fe,ie/B.locationSize,ee,Y,be*de,(He+ie/B.locationSize*Fe)*de,me)}else{if(G.isInstancedBufferAttribute){for(let oe=0;oe<B.locationSize;oe++)f(B.location+oe,G.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let oe=0;oe<B.locationSize;oe++)g(B.location+oe);t.bindBuffer(t.ARRAY_BUFFER,k);for(let oe=0;oe<B.locationSize;oe++)M(B.location+oe,ie/B.locationSize,ee,Y,ie*de,ie/B.locationSize*oe*de,me)}}else if(z!==void 0){const Y=z[$];if(Y!==void 0)switch(Y.length){case 2:t.vertexAttrib2fv(B.location,Y);break;case 3:t.vertexAttrib3fv(B.location,Y);break;case 4:t.vertexAttrib4fv(B.location,Y);break;default:t.vertexAttrib1fv(B.location,Y)}}}}p()}function w(){L();for(const D in i){const H=i[D];for(const F in H){const C=H[F];for(const N in C){const X=C[N];for(const z in X)u(X[z].object),delete X[z];delete C[N]}}delete i[D]}}function E(D){if(i[D.id]===void 0)return;const H=i[D.id];for(const F in H){const C=H[F];for(const N in C){const X=C[N];for(const z in X)u(X[z].object),delete X[z];delete C[N]}}delete i[D.id]}function y(D){for(const H in i){const F=i[H];for(const C in F){const N=F[C];if(N[D.id]===void 0)continue;const X=N[D.id];for(const z in X)u(X[z].object),delete X[z];delete N[D.id]}}}function S(D){for(const H in i){const F=i[H],C=D.isInstancedMesh===!0?D.id:0,N=F[C];if(N!==void 0){for(const X in N){const z=N[X];for(const $ in z)u(z[$].object),delete z[$];delete N[X]}delete F[C],Object.keys(F).length===0&&delete i[H]}}}function L(){A(),o=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:L,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:g,disableUnusedAttributes:p}}function bT(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,u){u!==0&&(t.drawArraysInstanced(i,l,c,u),n.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let m=0;m<u;m++)d+=c[m];n.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function RT(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(y){return!(y!==rr&&i.convert(y)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){const S=y===Yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==hi&&y!==Vi&&!S&&i.convert(y)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const u=l(c);u!==c&&(ft("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&h===!1;n.reversedDepthBuffer===!0&&h===!1&&ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&h===!0&&ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),p=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),M=t.getParameter(t.MAX_VARYING_VECTORS),x=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),w=t.getParameter(t.MAX_SAMPLES),E=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:p,maxVaryings:M,maxFragmentUniforms:x,maxSamples:w,samples:E}}function CT(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new Yr,a=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const m=h.length!==0||d||i!==0||r;return r=d,i=h.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){n=u(h,d,0)},this.setState=function(h,d,m){const v=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,f=t.get(h);if(!r||v===null||v.length===0||s&&!g)s?u(null):c();else{const p=s?0:i,M=p*4;let x=f.clippingState||null;l.value=x,x=u(v,d,M,m);for(let w=0;w!==M;++w)x[w]=n[w];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=p}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,m,v){const _=h!==null?h.length:0;let g=null;if(_!==0){if(g=l.value,v!==!0||g===null){const f=m+_*4,p=d.matrixWorldInverse;a.getNormalMatrix(p),(g===null||g.length<f)&&(g=new Float32Array(f));for(let M=0,x=m;M!==_;++M,x+=4)o.copy(h[M]).applyMatrix4(p,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}class z0 extends qn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new dx(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new qi(5,5,5),s=new Mn({name:"CubemapFromEquirect",uniforms:jo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:zn,blending:zs});s.uniforms.tEquirect.value=n;const o=new Ve(r,s),a=n.minFilter;return n.minFilter===jr&&(n.minFilter=ii),new dp(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const Hg=256,PT=3,LT=20,yx=256,Sx=16,IT=3,DT=new O,NT=new Oe;class Tl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new dp(1,10,null),this._boxMesh=new Ve(new qi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=DT}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);n>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,v=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(NT));const g=new dp(i,r,u);return g.position.copy(a),g.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=v,e.background=_,n>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(Hg,ew(e))}_fromTexture(e,n){e.mapping===$o||e.mapping===xl?this._setSize(e.image.length===0?Hg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=Vg(e,!1,!1),i=Math.log2(e)-PT;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Vg(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===$o||e.mapping===xl?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xg()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wg()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=UT(),this._integrationMaterial=FT());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/Sx);for(let o=0;o<=i;o++){const a=Tl.lodToRoughness(o,i);if(o>i-IT)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(n)+.5*Math.log2(6/(yx*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=OT());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Vg(t,e,n){return new z0(t,{minFilter:jr,generateMipmaps:e,type:Yn,colorSpace:Uu,depthBuffer:n})}function Ol(t,e,n){return new Mn({name:t,uniforms:e,vertexShader:gt.cube_vert,fragmentShader:n,side:zn,blending:zs,depthTest:!1,depthWrite:!1})}function UT(){return Ol("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yx}u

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
	`)}function FT(){return Ol("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sx}},`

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
	`)}function OT(){return Ol("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${LT}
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
	`)}function Wg(){return Ol("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xg(){return Ol("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function zT(t){let e=new WeakMap,n=new WeakMap,i=null;function r(d,m=!1){return d==null?null:m?o(d):s(d)}function s(d){if(d&&d.isTexture){const m=d.mapping;if(m===Vf||m===Wf)if(e.has(d)){const v=e.get(d).texture;return a(v,d.mapping)}else{const v=d.image;if(v&&v.height>0){const _=new z0(v.height);return _.fromEquirectangularTexture(t,d),e.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const m=d.mapping,v=m===Vf||m===Wf,_=m===$o||m===xl;if(v||_){let g=n.get(d);const f=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new Tl(t)),g=v?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),g.texture;if(g!==void 0)return g.texture;{const p=d.image;return v&&p&&p.height>0||_&&p&&l(p)?(i===null&&(i=new Tl(t)),g=v?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function a(d,m){return m===Vf?d.mapping=$o:m===Wf&&(d.mapping=xl),d}function l(d){let m=0;const v=6;for(let _=0;_<v;_++)d[_]!==void 0&&m++;return m===v}function c(d){const m=d.target;m.removeEventListener("dispose",c);const v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function u(d){const m=d.target;m.removeEventListener("dispose",u);const v=n.get(m);v!==void 0&&(n.delete(m),v.dispose())}function h(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function kT(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&su("WebGLRenderer: "+i+" extension not supported."),r}}}function BT(t,e,n,i){const r={},s=new WeakMap,o=new FinalizationRegistry(v=>delete r[v]);function a(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(const g in v.attributes)e.remove(v.attributes[g]);v.removeEventListener("dispose",a),delete r[v.id],o.unregister(v);const _=s.get(v);_&&(e.remove(_),s.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,n.memory.geometries--}function c(v,_){return r[_.id]!==void 0||(_.addEventListener("dispose",a),r[_.id]=new WeakRef(_),o.register(_,_.id,_),n.memory.geometries++),_}function u(v){const _=v.attributes;for(const g in _)e.update(_[g],t.ARRAY_BUFFER)}function h(v){const _=v.index,g=v.attributes.position;let f=0;if(g===void 0)return;const p=_!==null?_.array.length:g.array.length/3-1,M=g.count>=65535?cx:lx,x=new M(Math.ceil(p/3)*6,1),w=x.array;if(_!==null){const y=_.array;f=_.version;for(let S=0,L=0;S<p;S+=3){const A=y[S+0],D=y[S+1],H=y[S+2];w[L++]=A,w[L++]=D,w[L++]=D,w[L++]=H,w[L++]=H,w[L++]=A}}else{f=g.version;for(let y=0,S=0;y<p;y+=3){const L=y+0,A=y+1,D=y+2;w[S++]=L,w[S++]=A,w[S++]=A,w[S++]=D,w[S++]=D,w[S++]=L}}x.version=f;const E=s.get(v);E&&e.remove(E),s.set(v,x)}function d(v){const _=s.get(v);if(_){const g=v.index;g!==null&&_.version<g.version&&h(v)}else h(v);return s.get(v)}function m(){for(const v in r){const _=r[v].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:m}}function GT(t,e,n){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,d){t.drawElements(i,d,s,h*o),n.update(d,i,1)}function c(h,d,m){m!==0&&(t.drawElementsInstanced(i,d,s,h*o,m),n.update(d,i,m))}function u(h,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,m);let _=0;for(let g=0;g<m;g++)_+=d[g];n.update(_,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function HT(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:It("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function VT(t,e,n){const i=new WeakMap,r=new Zt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let A=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",A)};var m=A;d!==void 0&&d.texture.dispose();const v=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let x=0;v===!0&&(x=1),_===!0&&(x=2),g===!0&&(x=3);let w=a.attributes.position.count*x,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const y=new Float32Array(w*E*4*h),S=new sx(y,w,E,h);S.type=Vi,S.needsUpdate=!0;const L=x*4;for(let D=0;D<h;D++){const H=f[D],F=p[D],C=M[D],N=w*E*4*D;for(let X=0;X<H.count;X++){const z=X*L;v===!0&&(r.fromBufferAttribute(H,X),y[N+z+0]=r.x,y[N+z+1]=r.y,y[N+z+2]=r.z,y[N+z+3]=0),_===!0&&(r.fromBufferAttribute(F,X),y[N+z+4]=r.x,y[N+z+5]=r.y,y[N+z+6]=r.z,y[N+z+7]=0),g===!0&&(r.fromBufferAttribute(C,X),y[N+z+8]=r.x,y[N+z+9]=r.y,y[N+z+10]=r.z,y[N+z+11]=C.itemSize===4?r.w:1)}}d={count:h,texture:S,size:new Ze(w,E)},i.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let v=0;for(let g=0;g<c.length;g++)v+=c[g];const _=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(t,"morphTargetBaseInfluence",_),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function WT(t,e,n,i,r){let s=new WeakMap;function o(c){const u=r.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const m=c.skeleton;s.get(m)!==u&&(m.update(),s.set(m,u))}return d}function a(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:o,dispose:a}}const XT={[g0]:"LINEAR_TONE_MAPPING",[v0]:"REINHARD_TONE_MAPPING",[_0]:"CINEON_TONE_MAPPING",[lf]:"ACES_FILMIC_TONE_MAPPING",[M0]:"AGX_TONE_MAPPING",[y0]:"NEUTRAL_TONE_MAPPING",[x0]:"CUSTOM_TONE_MAPPING"};function YT(t,e,n,i,r,s){const o=new qn(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new Vt;u.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ct([0,2,0,0,2,0],2));const h=new gx({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ve(u,h),m=new O0(-1,1,1,-1,0,1);let v=null,_=null,g=!1,f,p=null,M=[],x=!1;this.setSize=function(w,E){o.setSize(w,E),a!==null&&a.setSize(w,E),l!==null&&l.setSize(w,E);for(let y=0;y<M.length;y++){const S=M[y];S.setSize&&S.setSize(w,E)}},this.setEffects=function(w){M=w,x=M.length>0&&M[0].isRenderPass===!0;const E=o.width,y=o.height;M.length>0&&a===null&&(a=new qn(E,y,{type:Yn,depthBuffer:!1,stencilBuffer:!1}),l=new qn(E,y,{type:Yn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&M.some(L=>L.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Qo(E,y),s===!0&&(c.format=es,c.type=Ko)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let L=0;L<M.length;L++){const A=M[L];A.setSize&&A.setSize(E,y),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,E){if(g||w.toneMapping===Tr&&M.length===0)return!1;if(p=E,E!==null){const y=E.width,S=E.height;(o.width!==y||o.height!==S)&&this.setSize(y,S)}return x===!1&&w.setRenderTarget(o),f=w.toneMapping,w.toneMapping=Tr,!0},this.hasRenderPass=function(){return x},this.end=function(w,E){w.toneMapping=f,g=!0;let y=o,S=a;for(let L=0;L<M.length;L++){const A=M[L];A.enabled!==!1&&(A.render(w,S,y,E),A.needsSwap!==!1&&(y=S,S=S===a?l:a))}if(v!==w.outputColorSpace||_!==w.toneMapping){v=w.outputColorSpace,_=w.toneMapping,h.defines={},bt.getTransfer(v)===Ut&&(h.defines.SRGB_TRANSFER="");const L=XT[_];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,w.setRenderTarget(p),w.render(d,m),p=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const wx=new kn,Ex=new Qo(1,1),Tx=new hx(1),Ax=new sx,bx=new lw,Rx=new dx,Yg=[],qg=[],$g=new Float32Array(16),Kg=new Float32Array(9),Zg=new Float32Array(4);function oa(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Yg[r];if(s===void 0&&(s=new Float32Array(r),Yg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function mn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function gn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function cf(t,e){let n=qg[e];n===void 0&&(n=new Int32Array(e),qg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function qT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function $T(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(mn(n,e))return;t.uniform2fv(this.addr,e),gn(n,e)}}function KT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(mn(n,e))return;t.uniform3fv(this.addr,e),gn(n,e)}}function ZT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(mn(n,e))return;t.uniform4fv(this.addr,e),gn(n,e)}}function QT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(mn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),gn(n,e)}else{if(mn(n,i))return;Zg.set(i),t.uniformMatrix2fv(this.addr,!1,Zg),gn(n,i)}}function JT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(mn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),gn(n,e)}else{if(mn(n,i))return;Kg.set(i),t.uniformMatrix3fv(this.addr,!1,Kg),gn(n,i)}}function jT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(mn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),gn(n,e)}else{if(mn(n,i))return;$g.set(i),t.uniformMatrix4fv(this.addr,!1,$g),gn(n,i)}}function e3(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function t3(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(mn(n,e))return;t.uniform2iv(this.addr,e),gn(n,e)}}function n3(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(mn(n,e))return;t.uniform3iv(this.addr,e),gn(n,e)}}function i3(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(mn(n,e))return;t.uniform4iv(this.addr,e),gn(n,e)}}function r3(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function s3(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(mn(n,e))return;t.uniform2uiv(this.addr,e),gn(n,e)}}function o3(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(mn(n,e))return;t.uniform3uiv(this.addr,e),gn(n,e)}}function a3(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(mn(n,e))return;t.uniform4uiv(this.addr,e),gn(n,e)}}function uf(t){return t.version===0&&(t.compareFunction=nx,t.needsUpdate=!0),t}function l3(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=uf(Ex):s=wx,n.setTexture2D(e||s,r)}function c3(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||bx,r)}function u3(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=uf(Tx):s=Rx,n.setTextureCube(e||s,r)}function f3(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Ax,r)}function d3(t){switch(t){case 5126:return qT;case 35664:return $T;case 35665:return KT;case 35666:return ZT;case 35674:return QT;case 35675:return JT;case 35676:return jT;case 5124:case 35670:return e3;case 35667:case 35671:return t3;case 35668:case 35672:return n3;case 35669:case 35673:return i3;case 5125:return r3;case 36294:return s3;case 36295:return o3;case 36296:return a3;case 35678:case 36198:case 36298:case 36306:case 35682:return l3;case 35679:case 36299:case 36307:return c3;case 35680:case 36300:case 36308:case 36293:return u3;case 36289:case 36303:case 36311:case 36292:return f3}}function h3(t,e){t.uniform1fv(this.addr,e)}function p3(t,e){const n=oa(e,this.size,2);t.uniform2fv(this.addr,n)}function m3(t,e){const n=oa(e,this.size,3);t.uniform3fv(this.addr,n)}function g3(t,e){const n=oa(e,this.size,4);t.uniform4fv(this.addr,n)}function v3(t,e){const n=oa(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function _3(t,e){const n=oa(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function x3(t,e){const n=oa(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function M3(t,e){t.uniform1iv(this.addr,e)}function y3(t,e){t.uniform2iv(this.addr,e)}function S3(t,e){t.uniform3iv(this.addr,e)}function w3(t,e){t.uniform4iv(this.addr,e)}function E3(t,e){t.uniform1uiv(this.addr,e)}function T3(t,e){t.uniform2uiv(this.addr,e)}function A3(t,e){t.uniform3uiv(this.addr,e)}function b3(t,e){t.uniform4uiv(this.addr,e)}function R3(t,e,n){const i=this.cache,r=e.length,s=cf(n,r);mn(i,s)||(t.uniform1iv(this.addr,s),gn(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=uf(Ex):o=wx;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||o,s[a])}function C3(t,e,n){const i=this.cache,r=e.length,s=cf(n,r);mn(i,s)||(t.uniform1iv(this.addr,s),gn(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||bx,s[o])}function P3(t,e,n){const i=this.cache,r=e.length,s=cf(n,r);mn(i,s)||(t.uniform1iv(this.addr,s),gn(i,s));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=uf(Tx):o=Rx;for(let a=0;a!==r;++a)n.setTextureCube(e[a]||o,s[a])}function L3(t,e,n){const i=this.cache,r=e.length,s=cf(n,r);mn(i,s)||(t.uniform1iv(this.addr,s),gn(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||Ax,s[o])}function I3(t){switch(t){case 5126:return h3;case 35664:return p3;case 35665:return m3;case 35666:return g3;case 35674:return v3;case 35675:return _3;case 35676:return x3;case 5124:case 35670:return M3;case 35667:case 35671:return y3;case 35668:case 35672:return S3;case 35669:case 35673:return w3;case 5125:return E3;case 36294:return T3;case 36295:return A3;case 36296:return b3;case 35678:case 36198:case 36298:case 36306:case 35682:return R3;case 35679:case 36299:case 36307:return C3;case 35680:case 36300:case 36308:case 36293:return P3;case 36289:case 36303:case 36311:case 36292:return L3}}class D3{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=d3(n.type)}}class N3{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=I3(n.type)}}class U3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const _d=/(\w+)(\])?(\[|\.)?/g;function Qg(t,e){t.seq.push(e),t.map[e.id]=e}function F3(t,e,n){const i=t.name,r=i.length;for(_d.lastIndex=0;;){const s=_d.exec(i),o=_d.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Qg(n,c===void 0?new D3(a,t,e):new N3(a,t,e));break}else{let h=n.map[a];h===void 0&&(h=new U3(a),Qg(n,h)),n=h}}}class ou{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(n,o),l=e.getUniformLocation(n,a.name);F3(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function Jg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const O3=37297;let z3=0;function k3(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const jg=new mt;function B3(t){bt._getMatrix(jg,bt.workingColorSpace,t);const e=`mat3( ${jg.elements.map(n=>n.toFixed(4))} )`;switch(bt.getTransfer(t)){case Fu:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return ft("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function ev(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+k3(t.getShaderSource(e),a)}else return s}function G3(t,e){const n=B3(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const H3={[g0]:"Linear",[v0]:"Reinhard",[_0]:"Cineon",[lf]:"ACESFilmic",[M0]:"AgX",[y0]:"Neutral",[x0]:"Custom"};function V3(t,e){const n=H3[e];return n===void 0?(ft("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Cc=new O;function W3(){bt.getLuminanceCoefficients(Cc);const t=Cc.x.toFixed(4),e=Cc.y.toFixed(4),n=Cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X3(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(za).join(`
`)}function Y3(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function q3(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function za(t){return t!==""}function tv(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function nv(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const $3=/^[ \t]*#include +<([\w\d./]+)>/gm;function hp(t){return t.replace($3,K3)}function K3(t,e){const n=gt[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hp(n)}const Z3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function iv(t){return t.replace(Z3,Q3)}function Q3(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function rv(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const J3={[eu]:"SHADOWMAP_TYPE_PCF",[Oa]:"SHADOWMAP_TYPE_VSM"};function j3(t){return J3[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const eA={[xl]:"ENVMAP_MODE_REFRACTION"};function tA(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":eA[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const nA={[af]:"ENVMAP_BLENDING_MULTIPLY",[OS]:"ENVMAP_BLENDING_MIX",[zS]:"ENVMAP_BLENDING_ADD"};function iA(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":nA[t.combine]||"ENVMAP_BLENDING_NONE"}function rA(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=j3(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=tA(n),h=iA(n),d=X3(n),m=Y3(s),v=r.createProgram();let _,g,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(za).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(za).join(`
`),g.length>0&&(g+=`
`)):(_=[rv(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(za).join(`
`),g=[rv(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Tr?"#define TONE_MAPPING":"",n.toneMapping!==Tr?gt.tonemapping_pars_fragment:"",n.toneMapping!==Tr?V3("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,G3("linearToOutputTexel",n.outputColorSpace),W3(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(za).join(`
`)),o=hp(o),o=tv(o,n),o=nv(o,n),a=hp(a),a=tv(a,n),a=nv(a,n),o=iv(o),a=iv(a),n.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",n.glslVersion===lg?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===lg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const p=f+_+o,M=f+g+a,x=Jg(r,r.VERTEX_SHADER,p),w=Jg(r,r.FRAGMENT_SHADER,M);r.attachShader(v,x),r.attachShader(v,w),n.index0AttributeName!==void 0?r.bindAttribLocation(v,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function E(A){if(t.debug.checkShaderErrors){const D=r.getProgramInfoLog(v)||"",H=r.getShaderInfoLog(x)||"",F=r.getShaderInfoLog(w)||"",C=D.trim(),N=H.trim(),X=F.trim();let z=!0,$=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(z=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,v,x,w);else{const B=ev(r,x,"vertex"),G=ev(r,w,"fragment");It("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+C+`
`+B+`
`+G)}else C!==""?ft("WebGLProgram: Program Info Log:",C):(N===""||X==="")&&($=!1);$&&(A.diagnostics={runnable:z,programLog:C,vertexShader:{log:N,prefix:_},fragmentShader:{log:X,prefix:g}})}r.deleteShader(x),r.deleteShader(w),y=new ou(r,v),S=q3(r,v)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let L=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(v,O3)),L},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=z3++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=x,this.fragmentShader=w,this}let sA=0;class oA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new aA(e),n.set(e,i)),i}}class aA{constructor(e){this.id=sA++,this.code=e,this.usedTimes=0}}function lA(t){return t===Xs||t===Du||t===Nu}function cA(t,e,n,i,r,s){const o=new ox,a=new oA,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return l.add(y),y===0?"uv":`uv${y}`}function v(y,S,L,A,D,H){const F=A.fog,C=D.geometry,N=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,z=e.get(y.envMap||N,X),$=d[y.type];let B=i.precision;y.precision!==null&&(B=i.getMaxPrecision(y.precision),B!==y.precision&&ft("WebGLProgram.getParameters:",y.precision,"not supported, using",B,"instead."));const G=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,Y=G!==void 0?G.length:0;let ie=0;C.morphAttributes.position!==void 0&&(ie=1),C.morphAttributes.normal!==void 0&&(ie=2),C.morphAttributes.color!==void 0&&(ie=3);let xe,k,ee,de;if($){const Se=nr[$];xe=Se.vertexShader,k=Se.fragmentShader}else{xe=y.vertexShader,k=y.fragmentShader;const Se=a.getVertexShaderStage(y),Qe=a.getFragmentShaderStage(y);a.update(y,Se,Qe),ee=Se.id,de=Qe.id}const me=t.getRenderTarget(),oe=t.state.buffers.depth.getReversed(),be=D.isInstancedMesh===!0,He=D.isBatchedMesh===!0,Fe=!!y.map,ht=!!y.matcap,st=!!z,fe=st&&z.isPMREMTexture===!0,Re=!!y.aoMap,Ne=!!y.lightMap,_e=!!y.bumpMap&&y.wireframe===!1,ye=!!y.normalMap,De=!!y.displacementMap,Ke=!!y.emissiveMap,ve=!!y.metalnessMap,lt=!!y.roughnessMap,it=y.anisotropy>0,W=y.clearcoat>0,kt=y.diffuseRoughness>0,ct=y.dispersion>0,wt=y.retroreflectivity>0,Ce=y.iridescence>0,xt=y.sheen>0,Be=y.transmission>0,Je=it&&!!y.anisotropyMap,P=W&&!!y.clearcoatMap,T=W&&!!y.clearcoatNormalMap,J=W&&!!y.clearcoatRoughnessMap,le=kt&&!!y.diffuseRoughnessMap,ue=Ce&&!!y.iridescenceMap,Ee=Ce&&!!y.iridescenceThicknessMap,we=xt&&!!y.sheenColorMap,se=xt&&!!y.sheenRoughnessMap,ae=!!y.specularMap,I=!!y.specularColorMap,R=!!y.specularIntensityMap,Q=Be&&!!y.transmissionMap,K=Be&&!!y.thicknessMap,he=!!y.gradientMap,ge=!!y.alphaMap,U=y.alphaTest>0,j=!!y.alphaHash,ce=!!y.extensions;let Z=Tr;y.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(Z=t.toneMapping);const Me=fe?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ge={shaderID:$,shaderType:y.type,shaderName:y.name,vertexShader:xe,fragmentShader:k,defines:y.defines,customVertexShaderID:ee,customFragmentShaderID:de,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:B,batching:He,batchingColor:He&&D._colorsTexture!==null,instancing:be,instancingColor:be&&D.instanceColor!==null,instancingMorph:be&&D.morphTexture!==null,outputColorSpace:me===null?t.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Fe,matcap:ht,envMap:st,envMapMode:st&&z.mapping,envMapPMREM:fe,envMapMaxLod:fe?Me.length-1:null,envMapSize:fe?Me[0].width:null,aoMap:Re,lightMap:Ne,bumpMap:_e,normalMap:ye,displacementMap:De,emissiveMap:Ke,normalMapObjectSpace:ye&&y.normalMapType===GS,normalMapTangentSpace:ye&&y.normalMapType===Zo,packedNormalMap:ye&&y.normalMapType===Zo&&lA(y.normalMap.format),metalnessMap:ve,roughnessMap:lt,anisotropy:it,anisotropyMap:Je,clearcoat:W,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:J,diffuseRoughness:kt,diffuseRoughnessMap:le,dispersion:ct,retroreflection:wt,iridescence:Ce,iridescenceMap:ue,iridescenceThicknessMap:Ee,sheen:xt,sheenColorMap:we,sheenRoughnessMap:se,specularMap:ae,specularColorMap:I,specularIntensityMap:R,transmission:Be,transmissionMap:Q,thicknessMap:K,gradientMap:he,opaque:y.transparent===!1&&y.blending===Ja&&y.alphaToCoverage===!1,alphaMap:ge,alphaTest:U,alphaHash:j,combine:y.combine,mapUv:Fe&&m(y.map.channel),aoMapUv:Re&&m(y.aoMap.channel),lightMapUv:Ne&&m(y.lightMap.channel),bumpMapUv:_e&&m(y.bumpMap.channel),normalMapUv:ye&&m(y.normalMap.channel),displacementMapUv:De&&m(y.displacementMap.channel),emissiveMapUv:Ke&&m(y.emissiveMap.channel),metalnessMapUv:ve&&m(y.metalnessMap.channel),roughnessMapUv:lt&&m(y.roughnessMap.channel),anisotropyMapUv:Je&&m(y.anisotropyMap.channel),clearcoatMapUv:P&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&m(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&m(y.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:we&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:se&&m(y.sheenRoughnessMap.channel),specularMapUv:ae&&m(y.specularMap.channel),specularColorMapUv:I&&m(y.specularColorMap.channel),specularIntensityMapUv:R&&m(y.specularIntensityMap.channel),transmissionMapUv:Q&&m(y.transmissionMap.channel),thicknessMapUv:K&&m(y.thicknessMap.channel),alphaMapUv:ge&&m(y.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(ye||it),vertexNormals:!!C.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(Fe||ge),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||C.attributes.normal===void 0&&ye===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:oe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:ie,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:H.filter(Se=>Se.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:t.shadowMap.enabled&&L.length>0,shadowMapType:t.shadowMap.type,toneMapping:Z,decodeVideoTexture:Fe&&y.map.isVideoTexture===!0&&bt.getTransfer(y.map.colorSpace)===Ut,decodeVideoTextureEmissive:Ke&&y.emissiveMap.isVideoTexture===!0&&bt.getTransfer(y.emissiveMap.colorSpace)===Ut,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===hn,flipSided:y.side===zn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ce&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&y.extensions.multiDraw===!0||He)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function _(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const L in y.defines)S.push(L),S.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(g(S,y),f(S,y),S.push(t.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function g(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function f(y,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function p(y){const S=d[y.type];let L;if(S){const A=nr[S];L=El.clone(A.uniforms)}else L=y.uniforms;return L}function M(y,S){let L=u.get(S);return L!==void 0?++L.usedTimes:(L=new rA(t,S,y,r),c.push(L),u.set(S,L)),L}function x(y){if(--y.usedTimes===0){const S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function w(y){a.remove(y)}function E(){a.dispose()}return{getParameters:v,getProgramCacheKey:_,getUniforms:p,acquireProgram:M,releaseProgram:x,releaseShaderCache:w,programs:c,dispose:E}}function uA(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function fA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function sv(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function ov(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function a(d,m,v,_,g,f){let p=t[e];return p===void 0?(p={id:d.id,object:d,geometry:m,material:v,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:f},t[e]=p):(p.id=d.id,p.object=d,p.geometry=m,p.material=v,p.materialVariant=o(d),p.groupOrder=_,p.renderOrder=d.renderOrder,p.z=g,p.group=f),e++,p}function l(d,m,v,_,g,f,p){p.reversedDepth===!0&&(g=-g);const M=a(d,m,v,_,g,f);v.transmission>0?i.push(M):v.transparent===!0?r.push(M):n.push(M)}function c(d,m,v,_,g,f){const p=a(d,m,v,_,g,f);v.transmission>0?i.unshift(p):v.transparent===!0?r.unshift(p):n.unshift(p)}function u(d,m){n.length>1&&n.sort(d||fA),i.length>1&&i.sort(m||sv),r.length>1&&r.sort(m||sv)}function h(){for(let d=e,m=t.length;d<m;d++){const v=t[d];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function dA(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new ov,t.set(i,[o])):r>=s.length?(o=new ov,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function hA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new O,color:new Oe};break;case"SpotLight":n={position:new O,direction:new O,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new O,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new O,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":n={color:new Oe,position:new O,halfWidth:new O,halfHeight:new O};break}return t[e.id]=n,n}}}function pA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let mA=0;function gA(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function vA(t){const e=new hA,n=pA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);const r=new O,s=new Nt,o=new Nt;function a(c){let u=0,h=0,d=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let m=0,v=0,_=0,g=0,f=0,p=0,M=0,x=0,w=0,E=0,y=0,S=0,L=0,A=0;c.sort(gA);for(let H=0,F=c.length;H<F;H++){const C=c[H],N=C.color,X=C.intensity,z=C.distance;let $=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Xs?$=C.shadow.map.texture:$=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=N.r*X,h+=N.g*X,d+=N.b*X;else if(C.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(C.sh.coefficients[B],X);A++}else if(C.isSunLight){const B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const G=C.shadow,Y=n.get(C);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[v]=Y,i.sunShadowMap[v]=$;const ie=G.getViewportCount();for(let xe=0;xe<ie;xe++)i.sunShadowMatrix[_+xe]=G.getMatrix(xe),i.sunShadowCascade[_+xe]=G._cascadeData[xe];_+=ie,v++}i.sun[m]=B,m++}else if(C.isDirectionalLight){const B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const G=C.shadow,Y=n.get(C);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,i.directionalShadow[g]=Y,i.directionalShadowMap[g]=$,i.directionalShadowMatrix[g]=C.shadow.matrix,w++}i.directional[g]=B,g++}else if(C.isSpotLight){const B=e.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(N).multiplyScalar(X),B.distance=z,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,i.spot[p]=B;const G=C.shadow;if(C.map&&(i.spotLightMap[S]=C.map,S++,G.updateMatrices(C),C.castShadow&&L++),i.spotLightMatrix[p]=G.matrix,C.castShadow){const Y=n.get(C);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,i.spotShadow[p]=Y,i.spotShadowMap[p]=$,y++}p++}else if(C.isRectAreaLight){const B=e.get(C);B.color.copy(N).multiplyScalar(X),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),i.rectArea[M]=B,M++}else if(C.isPointLight){const B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){const G=C.shadow,Y=n.get(C);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,Y.shadowCameraNear=G.camera.near,Y.shadowCameraFar=G.camera.far,i.pointShadow[f]=Y,i.pointShadowMap[f]=$,i.pointShadowMatrix[f]=C.shadow.matrix,E++}i.point[f]=B,f++}else if(C.isHemisphereLight){const B=e.get(C);B.skyColor.copy(C.color).multiplyScalar(X),B.groundColor.copy(C.groundColor).multiplyScalar(X),i.hemi[x]=B,x++}}M>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ke.LTC_FLOAT_1,i.rectAreaLTC2=ke.LTC_FLOAT_2):(i.rectAreaLTC1=ke.LTC_HALF_1,i.rectAreaLTC2=ke.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const D=i.hash;(D.sunLength!==m||D.directionalLength!==g||D.pointLength!==f||D.spotLength!==p||D.rectAreaLength!==M||D.hemiLength!==x||D.numSunShadows!==v||D.numDirectionalShadows!==w||D.numPointShadows!==E||D.numSpotShadows!==y||D.numSpotMaps!==S||D.numLightProbes!==A)&&(i.sun.length=m,i.directional.length=g,i.spot.length=p,i.rectArea.length=M,i.point.length=f,i.hemi.length=x,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=A,D.sunLength=m,D.directionalLength=g,D.pointLength=f,D.spotLength=p,D.rectAreaLength=M,D.hemiLength=x,D.numSunShadows=v,D.numDirectionalShadows=w,D.numPointShadows=E,D.numSpotShadows=y,D.numSpotMaps=S,D.numLightProbes=A,i.version=mA++)}function l(c,u){let h=0,d=0,m=0,v=0,_=0,g=0;const f=u.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const x=c[p];if(x.isSunLight){const w=i.sun[h];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(f),h++}else if(x.isDirectionalLight){const w=i.directional[d];w.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(f),d++}else if(x.isSpotLight){const w=i.spot[v];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(f),v++}else if(x.isRectAreaLight){const w=i.rectArea[_];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(f),o.identity(),s.copy(x.matrixWorld),s.premultiply(f),o.extractRotation(s),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(x.isPointLight){const w=i.point[m];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(f),m++}else if(x.isHemisphereLight){const w=i.hemi[g];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(f),g++}}}return{setup:a,setupView:l,state:i}}function av(t){const e=new vA(t),n=[],i=[],r=[];function s(h){u.camera=h,n.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):n.push(h)}function a(h){i.push(h)}function l(){e.setup(n),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(n,h)}const u={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function _A(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new av(t),e.set(r,[a])):s>=o.length?(a=new av(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const xA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,MA=`uniform sampler2D shadow_pass;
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
}`,yA=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],SA=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],lv=new Nt,Aa=new O,xd=new O;function wA(t,e,n){let i=new wl;const r=new Ze,s=new Ze,o=new Zt,a=new Nw,l=new Uw,c={},u=n.maxTextureSize,h={[Ws]:zn,[zn]:Ws,[hn]:hn},d=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:xA,fragmentShader:MA}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const v=new Vt;v.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ve(v,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eu;let f=this.type;this.render=function(E,y,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===W1&&(ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=eu);const L=t.getRenderTarget(),A=t.getActiveCubeFace(),D=t.getActiveMipmapLevel(),H=t.state;H.setBlending(zs),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const F=f!==this.type;F&&y.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(N=>N.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,N=E.length;C<N;C++){const X=E[C],z=X.shadow;if(z===void 0){ft("WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const $=z.getFrameExtents();r.multiply($),s.copy(z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/$.x),r.x=s.x*$.x,z.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/$.y),r.y=s.y*$.y,z.mapSize.y=s.y));const B=t.state.buffers.depth.getReversed();if(z.camera._reversedDepth=B,z.map===null||F===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Oa){if(X.isPointLight){ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new qn(r.x,r.y,{format:Xs,type:Yn,minFilter:ii,magFilter:ii,generateMipmaps:!1}),z.map.texture.name=X.name+".shadowMap",z.map.depthTexture=new Qo(r.x,r.y,Vi),z.map.depthTexture.name=X.name+".shadowMapDepth",z.map.depthTexture.format=hs,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=bn,z.map.depthTexture.magFilter=bn}else X.isPointLight?(z.map=new z0(r.x),z.map.depthTexture=new hx(r.x,ar)):(z.map=new qn(r.x,r.y),z.map.depthTexture=new Qo(r.x,r.y,ar)),z.map.depthTexture.name=X.name+".shadowMap",z.map.depthTexture.format=hs,this.type===eu?(z.map.depthTexture.compareFunction=B?tx:ex,z.map.depthTexture.minFilter=ii,z.map.depthTexture.magFilter=ii):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=bn,z.map.depthTexture.magFilter=bn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==r.x||z.map.height!==r.y)&&z.map.setSize(r.x,r.y);const G=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();X.isPointLight!==!0&&z.updateMatrices(X,S);const Y=z.camera.layers.mask&4294967294?z.camera.layers:S.layers;for(let ie=0;ie<G;ie++){const xe=z.getCamera(ie);if(X.isPointLight){const k=z.camera,ee=z.matrix,de=X.distance||k.far;de!==k.far&&(k.far=de,k.updateProjectionMatrix()),Aa.setFromMatrixPosition(X.matrixWorld),k.position.copy(Aa),xd.copy(k.position),xd.add(yA[ie]),k.up.copy(SA[ie]),k.lookAt(xd),k.updateMatrixWorld(),ee.makeTranslation(-Aa.x,-Aa.y,-Aa.z),lv.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),z._frustum.setFromProjectionMatrix(lv,k.coordinateSystem,k.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)t.setRenderTarget(z.map,ie),t.clear();else{ie===0&&(t.setRenderTarget(z.map),t.clear());const k=z.getViewport(ie);o.set(s.x*k.x,s.y*k.y,s.x*k.z,s.y*k.w),H.viewport(o)}i=z.getFrustum(ie),x(y,S,xe,X,Y,this.type)}z.isPointLightShadow!==!0&&this.type===Oa&&p(z,S),z.needsUpdate=!1}f=this.type,g.needsUpdate=!1,t.setRenderTarget(L,A,D)};function p(E,y){const S=e.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null?E.mapPass=new qn(r.x,r.y,{format:Xs,type:Yn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(y,null,S,d,_,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(y,null,S,m,_,null)}function M(E,y,S,L){let A=null;const D=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)A=D;else if(A=S.isPointLight===!0?l:a,t.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const H=A.uuid,F=y.uuid;let C=c[H];C===void 0&&(C={},c[H]=C);let N=C[F];N===void 0&&(N=A.clone(),C[F]=N,y.addEventListener("dispose",w)),A=N}if(A.visible=y.visible,A.wireframe=y.wireframe,L===Oa?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:h[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const H=t.properties.get(A);H.light=S}return A}function x(E,y,S,L,A,D){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===Oa)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const C=e.update(E),N=E.material;if(Array.isArray(N)){const X=C.groups;for(let z=0,$=X.length;z<$;z++){const B=X[z],G=N[B.materialIndex];if(G&&G.visible){const Y=M(E,G,L,D);E.onBeforeShadow(t,E,y,S,C,Y,B),t.renderBufferDirect(S,null,C,Y,E,B),E.onAfterShadow(t,E,y,S,C,Y,B)}}}else if(N.visible){const X=M(E,N,L,D);E.onBeforeShadow(t,E,y,S,C,X,null),t.renderBufferDirect(S,null,C,X,E,null),E.onAfterShadow(t,E,y,S,C,X,null)}}const F=E.children;for(let C=0,N=F.length;C<N;C++)x(F[C],y,S,L,A,D)}function w(E){E.target.removeEventListener("dispose",w);for(const S in c){const L=c[S],A=E.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}}function EA(t,e){function n(){let R=!1;const Q=new Zt;let K=null;const he=new Zt(0,0,0,0);return{setMask:function(ge){K!==ge&&!R&&(t.colorMask(ge,ge,ge,ge),K=ge)},setLocked:function(ge){R=ge},setClear:function(ge,U,j,ce,Z){Z===!0&&(ge*=ce,U*=ce,j*=ce),Q.set(ge,U,j,ce),he.equals(Q)===!1&&(t.clearColor(ge,U,j,ce),he.copy(Q))},reset:function(){R=!1,K=null,he.set(-1,0,0,0)}}}function i(){let R=!1,Q=!1,K=null,he=null,ge=null;return{setReversed:function(U){if(Q!==U){const j=e.get("EXT_clip_control");U?j.clipControlEXT(j.LOWER_LEFT_EXT,j.ZERO_TO_ONE_EXT):j.clipControlEXT(j.LOWER_LEFT_EXT,j.NEGATIVE_ONE_TO_ONE_EXT),Q=U;const ce=ge;ge=null,this.setClear(ce)}},getReversed:function(){return Q},setTest:function(U){U?oe(t.DEPTH_TEST):be(t.DEPTH_TEST)},setMask:function(U){K!==U&&!R&&(t.depthMask(U),K=U)},setFunc:function(U){if(Q&&(U=JS[U]),he!==U){switch(U){case Ah:t.depthFunc(t.NEVER);break;case bh:t.depthFunc(t.ALWAYS);break;case Rh:t.depthFunc(t.LESS);break;case _l:t.depthFunc(t.LEQUAL);break;case Ch:t.depthFunc(t.EQUAL);break;case Ph:t.depthFunc(t.GEQUAL);break;case Lh:t.depthFunc(t.GREATER);break;case Ih:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}he=U}},setLocked:function(U){R=U},setClear:function(U){ge!==U&&(ge=U,Q&&(U=1-U),t.clearDepth(U))},reset:function(){R=!1,K=null,he=null,ge=null,Q=!1}}}function r(){let R=!1,Q=null,K=null,he=null,ge=null,U=null,j=null,ce=null,Z=null;return{setTest:function(Me){R||(Me?oe(t.STENCIL_TEST):be(t.STENCIL_TEST))},setMask:function(Me){Q!==Me&&!R&&(t.stencilMask(Me),Q=Me)},setFunc:function(Me,Ge,Se){(K!==Me||he!==Ge||ge!==Se)&&(t.stencilFunc(Me,Ge,Se),K=Me,he=Ge,ge=Se)},setOp:function(Me,Ge,Se){(U!==Me||j!==Ge||ce!==Se)&&(t.stencilOp(Me,Ge,Se),U=Me,j=Ge,ce=Se)},setLocked:function(Me){R=Me},setClear:function(Me){Z!==Me&&(t.clearStencil(Me),Z=Me)},reset:function(){R=!1,Q=null,K=null,he=null,ge=null,U=null,j=null,ce=null,Z=null}}}const s=new n,o=new i,a=new r;let l={};const c=new WeakMap;let u={},h={},d={},m=new WeakMap,v=[],_=null,g=!1,f=null,p=null,M=null,x=null,w=null,E=null,y=null,S=new Oe(0,0,0),L=0,A=!1,D=null,H=null,F=null,C=null,N=null;const X=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,$=0;const B=t.getParameter(t.VERSION);B.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(B)[1]),z=$>=1):B.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),z=$>=2);let G=null,Y={};const ie=t.getParameter(t.SCISSOR_BOX),xe=t.getParameter(t.VIEWPORT),k=new Zt().fromArray(ie),ee=new Zt().fromArray(xe);function de(R,Q,K,he){const ge=new Uint8Array(4),U=t.createTexture();t.bindTexture(R,U),t.texParameteri(R,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(R,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let j=0;j<K;j++)R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY?t.texImage3D(Q,0,t.RGBA,1,1,he,0,t.RGBA,t.UNSIGNED_BYTE,ge):t.texImage2D(Q+j,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ge);return U}const me={};me[t.TEXTURE_2D]=de(t.TEXTURE_2D,t.TEXTURE_2D,1),me[t.TEXTURE_CUBE_MAP]=de(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[t.TEXTURE_2D_ARRAY]=de(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),me[t.TEXTURE_3D]=de(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(t.DEPTH_TEST),o.setFunc(_l),_e(!1),ye(sg),oe(t.CULL_FACE),Re(zs);function oe(R){u[R]!==!0&&(t.enable(R),u[R]=!0)}function be(R){u[R]!==!1&&(t.disable(R),u[R]=!1)}function He(R,Q){return d[R]!==Q?(t.bindFramebuffer(R,Q),d[R]=Q,R===t.DRAW_FRAMEBUFFER&&(d[t.FRAMEBUFFER]=Q),R===t.FRAMEBUFFER&&(d[t.DRAW_FRAMEBUFFER]=Q),!0):!1}function Fe(R,Q){let K=v,he=!1;if(R){K=m.get(Q),K===void 0&&(K=[],m.set(Q,K));const ge=R.textures;if(K.length!==ge.length||K[0]!==t.COLOR_ATTACHMENT0){for(let U=0,j=ge.length;U<j;U++)K[U]=t.COLOR_ATTACHMENT0+U;K.length=ge.length,he=!0}}else K[0]!==t.BACK&&(K[0]=t.BACK,he=!0);he&&t.drawBuffers(K)}function ht(R){return _!==R?(t.useProgram(R),_=R,!0):!1}const st={[xo]:t.FUNC_ADD,[MS]:t.FUNC_SUBTRACT,[yS]:t.FUNC_REVERSE_SUBTRACT};st[SS]=t.MIN,st[wS]=t.MAX;const fe={[ES]:t.ZERO,[TS]:t.ONE,[AS]:t.SRC_COLOR,[X1]:t.SRC_ALPHA,[IS]:t.SRC_ALPHA_SATURATE,[PS]:t.DST_COLOR,[RS]:t.DST_ALPHA,[bS]:t.ONE_MINUS_SRC_COLOR,[Y1]:t.ONE_MINUS_SRC_ALPHA,[LS]:t.ONE_MINUS_DST_COLOR,[CS]:t.ONE_MINUS_DST_ALPHA,[DS]:t.CONSTANT_COLOR,[NS]:t.ONE_MINUS_CONSTANT_COLOR,[US]:t.CONSTANT_ALPHA,[FS]:t.ONE_MINUS_CONSTANT_ALPHA};function Re(R,Q,K,he,ge,U,j,ce,Z,Me){if(R===zs){g===!0&&(be(t.BLEND),g=!1);return}if(g===!1&&(oe(t.BLEND),g=!0),R!==xS){if(R!==f||Me!==A){if((p!==xo||w!==xo)&&(t.blendEquation(t.FUNC_ADD),p=xo,w=xo),Me)switch(R){case Ja:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case qo:t.blendFunc(t.ONE,t.ONE);break;case og:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case ag:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:It("WebGLState: Invalid blending: ",R);break}else switch(R){case Ja:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case qo:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case og:It("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ag:It("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:It("WebGLState: Invalid blending: ",R);break}M=null,x=null,E=null,y=null,S.set(0,0,0),L=0,f=R,A=Me}return}ge=ge||Q,U=U||K,j=j||he,(Q!==p||ge!==w)&&(t.blendEquationSeparate(st[Q],st[ge]),p=Q,w=ge),(K!==M||he!==x||U!==E||j!==y)&&(t.blendFuncSeparate(fe[K],fe[he],fe[U],fe[j]),M=K,x=he,E=U,y=j),(ce.equals(S)===!1||Z!==L)&&(t.blendColor(ce.r,ce.g,ce.b,Z),S.copy(ce),L=Z),f=R,A=!1}function Ne(R,Q){R.side===hn?be(t.CULL_FACE):oe(t.CULL_FACE);let K=R.side===zn;Q&&(K=!K),_e(K),R.blending===Ja&&R.transparent===!1?Re(zs):Re(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),s.setMask(R.colorWrite);const he=R.stencilWrite;a.setTest(he),he&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Ke(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?oe(t.SAMPLE_ALPHA_TO_COVERAGE):be(t.SAMPLE_ALPHA_TO_COVERAGE)}function _e(R){D!==R&&(R?t.frontFace(t.CW):t.frontFace(t.CCW),D=R)}function ye(R){R!==vS?(oe(t.CULL_FACE),R!==H&&(R===sg?t.cullFace(t.BACK):R===_S?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):be(t.CULL_FACE),H=R}function De(R){R!==F&&(z&&t.lineWidth(R),F=R)}function Ke(R,Q,K){R?(oe(t.POLYGON_OFFSET_FILL),(C!==Q||N!==K)&&(C=Q,N=K,o.getReversed()&&(Q=-Q,K=-K),t.polygonOffset(Q,K))):be(t.POLYGON_OFFSET_FILL)}function ve(R){R?oe(t.SCISSOR_TEST):be(t.SCISSOR_TEST)}function lt(R){R===void 0&&(R=t.TEXTURE0+X-1),G!==R&&(t.activeTexture(R),G=R)}function it(R,Q,K){K===void 0&&(G===null?K=t.TEXTURE0+X-1:K=G);let he=Y[K];he===void 0&&(he={type:void 0,texture:void 0},Y[K]=he),(he.type!==R||he.texture!==Q)&&(G!==K&&(t.activeTexture(K),G=K),t.bindTexture(R,Q||me[R]),he.type=R,he.texture=Q)}function W(){const R=Y[G];R!==void 0&&R.type!==void 0&&(t.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function kt(){try{t.compressedTexImage2D(...arguments)}catch(R){It("WebGLState:",R)}}function ct(){try{t.compressedTexImage3D(...arguments)}catch(R){It("WebGLState:",R)}}function wt(){try{t.texSubImage2D(...arguments)}catch(R){It("WebGLState:",R)}}function Ce(){try{t.texSubImage3D(...arguments)}catch(R){It("WebGLState:",R)}}function xt(){try{t.compressedTexSubImage2D(...arguments)}catch(R){It("WebGLState:",R)}}function Be(){try{t.compressedTexSubImage3D(...arguments)}catch(R){It("WebGLState:",R)}}function Je(){try{t.texStorage2D(...arguments)}catch(R){It("WebGLState:",R)}}function P(){try{t.texStorage3D(...arguments)}catch(R){It("WebGLState:",R)}}function T(){try{t.texImage2D(...arguments)}catch(R){It("WebGLState:",R)}}function J(){try{t.texImage3D(...arguments)}catch(R){It("WebGLState:",R)}}function le(R){return h[R]!==void 0?h[R]:t.getParameter(R)}function ue(R,Q){h[R]!==Q&&(t.pixelStorei(R,Q),h[R]=Q)}function Ee(R){k.equals(R)===!1&&(t.scissor(R.x,R.y,R.z,R.w),k.copy(R))}function we(R){ee.equals(R)===!1&&(t.viewport(R.x,R.y,R.z,R.w),ee.copy(R))}function se(R,Q){let K=c.get(Q);K===void 0&&(K=new WeakMap,c.set(Q,K));let he=K.get(R);he===void 0&&(he=t.getUniformBlockIndex(Q,R.name),t.uniformBlockBinding(Q,he,he),K.set(R,he))}function ae(R,Q,K){const ge=c.get(Q).get(R);l[ge]!==K&&(t.bindBufferBase(t.UNIFORM_BUFFER,ge,K),l[ge]=K)}function I(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),u={},h={},G=null,Y={},d={},l={},m=new WeakMap,v=[],_=null,g=!1,f=null,p=null,M=null,x=null,w=null,E=null,y=null,S=new Oe(0,0,0),L=0,A=!1,D=null,H=null,F=null,C=null,N=null,k.set(0,0,t.canvas.width,t.canvas.height),ee.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:oe,disable:be,bindFramebuffer:He,drawBuffers:Fe,useProgram:ht,setBlending:Re,setMaterial:Ne,setFlipSided:_e,setCullFace:ye,setLineWidth:De,setPolygonOffset:Ke,setScissorTest:ve,activeTexture:lt,bindTexture:it,unbindTexture:W,compressedTexImage2D:kt,compressedTexImage3D:ct,texImage2D:T,texImage3D:J,pixelStorei:ue,getParameter:le,updateUBOMapping:se,uniformBlockBinding:ae,texStorage2D:Je,texStorage3D:P,texSubImage2D:wt,texSubImage3D:Ce,compressedTexSubImage2D:xt,compressedTexSubImage3D:Be,scissor:Ee,viewport:we,reset:I}}function TA(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,u=new WeakMap,h=new Set;let d;const m=new WeakMap,v=new Set,_=new FinalizationRegistry(P=>v.delete(P));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(P,T){return g?new OffscreenCanvas(P,T):Ou("canvas")}function p(P,T,J){let le=1;const ue=Je(P);if((ue.width>J||ue.height>J)&&(le=J/Math.max(ue.width,ue.height)),le<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Ee=Math.floor(le*ue.width),we=Math.floor(le*ue.height);d===void 0&&(d=f(Ee,we));const se=T?f(Ee,we):d;return se.width=Ee,se.height=we,se.getContext("2d").drawImage(P,0,0,Ee,we),ft("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Ee+"x"+we+")."),se}else return"data"in P&&ft("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),P;return P}function M(P){return P.generateMipmaps}function x(P){t.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?t.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function E(P,T,J,le,ue,Ee=!1){if(P!==null){if(t[P]!==void 0)return t[P];ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let we;le&&(we=e.get("EXT_texture_norm16"),we||ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=T;if(T===t.RED&&(J===t.FLOAT&&(se=t.R32F),J===t.HALF_FLOAT&&(se=t.R16F),J===t.UNSIGNED_BYTE&&(se=t.R8),J===t.UNSIGNED_SHORT&&we&&(se=we.R16_EXT),J===t.SHORT&&we&&(se=we.R16_SNORM_EXT)),T===t.RED_INTEGER&&(J===t.UNSIGNED_BYTE&&(se=t.R8UI),J===t.UNSIGNED_SHORT&&(se=t.R16UI),J===t.UNSIGNED_INT&&(se=t.R32UI),J===t.BYTE&&(se=t.R8I),J===t.SHORT&&(se=t.R16I),J===t.INT&&(se=t.R32I)),T===t.RG&&(J===t.FLOAT&&(se=t.RG32F),J===t.HALF_FLOAT&&(se=t.RG16F),J===t.UNSIGNED_BYTE&&(se=t.RG8),J===t.UNSIGNED_SHORT&&we&&(se=we.RG16_EXT),J===t.SHORT&&we&&(se=we.RG16_SNORM_EXT)),T===t.RG_INTEGER&&(J===t.UNSIGNED_BYTE&&(se=t.RG8UI),J===t.UNSIGNED_SHORT&&(se=t.RG16UI),J===t.UNSIGNED_INT&&(se=t.RG32UI),J===t.BYTE&&(se=t.RG8I),J===t.SHORT&&(se=t.RG16I),J===t.INT&&(se=t.RG32I)),T===t.RGB_INTEGER&&(J===t.UNSIGNED_BYTE&&(se=t.RGB8UI),J===t.UNSIGNED_SHORT&&(se=t.RGB16UI),J===t.UNSIGNED_INT&&(se=t.RGB32UI),J===t.BYTE&&(se=t.RGB8I),J===t.SHORT&&(se=t.RGB16I),J===t.INT&&(se=t.RGB32I)),T===t.RGBA_INTEGER&&(J===t.UNSIGNED_BYTE&&(se=t.RGBA8UI),J===t.UNSIGNED_SHORT&&(se=t.RGBA16UI),J===t.UNSIGNED_INT&&(se=t.RGBA32UI),J===t.BYTE&&(se=t.RGBA8I),J===t.SHORT&&(se=t.RGBA16I),J===t.INT&&(se=t.RGBA32I)),T===t.RGB&&(J===t.UNSIGNED_SHORT&&we&&(se=we.RGB16_EXT),J===t.SHORT&&we&&(se=we.RGB16_SNORM_EXT),J===t.UNSIGNED_INT_5_9_9_9_REV&&(se=t.RGB9_E5),J===t.UNSIGNED_INT_10F_11F_11F_REV&&(se=t.R11F_G11F_B10F)),T===t.RGBA){const ae=Ee?Fu:bt.getTransfer(ue);J===t.FLOAT&&(se=t.RGBA32F),J===t.HALF_FLOAT&&(se=t.RGBA16F),J===t.UNSIGNED_BYTE&&(se=ae===Ut?t.SRGB8_ALPHA8:t.RGBA8),J===t.UNSIGNED_SHORT&&we&&(se=we.RGBA16_EXT),J===t.SHORT&&we&&(se=we.RGBA16_SNORM_EXT),J===t.UNSIGNED_SHORT_4_4_4_4&&(se=t.RGBA4),J===t.UNSIGNED_SHORT_5_5_5_1&&(se=t.RGB5_A1)}return(se===t.R16F||se===t.R32F||se===t.RG16F||se===t.RG32F||se===t.RGBA16F||se===t.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function y(P,T){let J;return P?T===null||T===ar||T===Ko?J=t.DEPTH24_STENCIL8:T===Vi?J=t.DEPTH32F_STENCIL8:T===yl&&(J=t.DEPTH24_STENCIL8,ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ar||T===Ko?J=t.DEPTH_COMPONENT24:T===Vi?J=t.DEPTH_COMPONENT32F:T===yl&&(J=t.DEPTH_COMPONENT16),J}function S(P,T){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==bn&&P.minFilter!==ii?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function L(P){const T=new WeakRef(P);i.get(P).__ref=T,v.add(T),_.register(P,T,T)}function A(P){const T=i.get(P).__ref;T!==void 0&&(v.delete(T),_.unregister(T))}function D(P){F(P.target)}function H(P){C(P.target)}function F(P){P.removeEventListener("dispose",D),A(P),X(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function C(P){P.removeEventListener("dispose",H),A(P),$(P)}function N(){for(const P of v){const T=P.deref();T!==void 0&&(T.isRenderTarget===!0?C(T):F(T))}v.clear(),h.clear()}function X(P){const T=i.get(P);if(T.__webglInit===void 0)return;const J=P.source,le=m.get(J);if(le){const ue=le[T.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&z(P),Object.keys(le).length===0&&m.delete(J)}i.remove(P)}function z(P){const T=i.get(P);t.deleteTexture(T.__webglTexture);const J=P.source,le=m.get(J);delete le[T.__cacheKey],o.memory.textures--}function $(P){const T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();const J=P.depthTexture;if(J&&J.renderTarget===P&&F(J),P.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(T.__webglFramebuffer[ue]))for(let Ee=0;Ee<T.__webglFramebuffer[ue].length;Ee++)t.deleteFramebuffer(T.__webglFramebuffer[ue][Ee]);else t.deleteFramebuffer(T.__webglFramebuffer[ue]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[ue])}else{if(Array.isArray(T.__webglFramebuffer))for(let ue=0;ue<T.__webglFramebuffer.length;ue++)t.deleteFramebuffer(T.__webglFramebuffer[ue]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ue=0;ue<T.__webglColorRenderbuffer.length;ue++)T.__webglColorRenderbuffer[ue]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[ue]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const le=P.textures;for(let ue=0,Ee=le.length;ue<Ee;ue++){const we=i.get(le[ue]);we.__webglTexture&&(t.deleteTexture(we.__webglTexture),o.memory.textures--),i.remove(le[ue])}i.remove(P)}let B=0;function G(){B=0}function Y(){return B}function ie(P){B=P}function xe(){const P=B;return P>=r.maxTextures&&ft("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,P}function k(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function ee(P,T){const J=i.get(P);if(P.isVideoTexture&&xt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&J.__version!==P.version){const le=P.image;if(le===null)ft("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)ft("WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(J,P,T);return}}else P.isExternalTexture&&(J.__webglTexture=P.sourceTexture?P.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,J.__webglTexture,t.TEXTURE0+T)}function de(P,T){const J=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){Ne(J,P,T);return}else P.isExternalTexture&&(J.__webglTexture=P.sourceTexture?P.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,J.__webglTexture,t.TEXTURE0+T)}function me(P,T){const J=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){Ne(J,P,T);return}n.bindTexture(t.TEXTURE_3D,J.__webglTexture,t.TEXTURE0+T)}function oe(P,T){const J=i.get(P);if(P.version>0&&J.__version!==P.version){_e(J,P,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,J.__webglTexture,t.TEXTURE0+T)}const be={[Ml]:t.REPEAT,[wr]:t.CLAMP_TO_EDGE,[Dh]:t.MIRRORED_REPEAT},He={[bn]:t.NEAREST,[kS]:t.NEAREST_MIPMAP_NEAREST,[ic]:t.NEAREST_MIPMAP_LINEAR,[ii]:t.LINEAR,[Xf]:t.LINEAR_MIPMAP_NEAREST,[jr]:t.LINEAR_MIPMAP_LINEAR},Fe={[VS]:t.NEVER,[nx]:t.ALWAYS,[WS]:t.LESS,[ex]:t.LEQUAL,[XS]:t.EQUAL,[tx]:t.GEQUAL,[YS]:t.GREATER,[qS]:t.NOTEQUAL};function ht(P,T){if(T.type===Vi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===ii||T.magFilter===Xf||T.magFilter===ic||T.magFilter===jr||T.minFilter===ii||T.minFilter===Xf||T.minFilter===ic||T.minFilter===jr)&&ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(P,t.TEXTURE_WRAP_S,be[T.wrapS]),t.texParameteri(P,t.TEXTURE_WRAP_T,be[T.wrapT]),(P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY)&&t.texParameteri(P,t.TEXTURE_WRAP_R,be[T.wrapR]),t.texParameteri(P,t.TEXTURE_MAG_FILTER,He[T.magFilter]),t.texParameteri(P,t.TEXTURE_MIN_FILTER,He[T.minFilter]),T.compareFunction&&(t.texParameteri(P,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(P,t.TEXTURE_COMPARE_FUNC,Fe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===bn||T.minFilter!==ic&&T.minFilter!==jr||T.type===Vi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");t.texParameterf(P,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function st(P,T){let J=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",D),L(T));const le=T.source;let ue=m.get(le);ue===void 0&&(ue={},m.set(le,ue));const Ee=k(T);if(Ee!==P.__cacheKey){ue[Ee]===void 0&&(ue[Ee]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ue[Ee].usedTimes++;const we=ue[P.__cacheKey];we!==void 0&&(ue[P.__cacheKey].usedTimes--,we.usedTimes===0&&z(T)),P.__cacheKey=Ee,P.__webglTexture=ue[Ee].texture}return J}function fe(P,T,J){return Math.floor(Math.floor(P/J)/T)}function Re(P,T,J,le){const Ee=P.updateRanges;if(Ee.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,J,le,T.data);else{Ee.sort((R,Q)=>R.start-Q.start);let we=0;for(let R=1;R<Ee.length;R++){const Q=Ee[we],K=Ee[R],he=Q.start+Q.count,ge=fe(K.start,T.width,4),U=fe(Q.start,T.width,4);K.start<=he+1&&ge===U&&fe(K.start+K.count-1,T.width,4)===ge?Q.count=Math.max(Q.count,K.start+K.count-Q.start):(++we,Ee[we]=K)}Ee.length=we+1;const se=n.getParameter(t.UNPACK_ROW_LENGTH),ae=n.getParameter(t.UNPACK_SKIP_PIXELS),I=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let R=0,Q=Ee.length;R<Q;R++){const K=Ee[R],he=Math.floor(K.start/4),ge=Math.ceil(K.count/4),U=he%T.width,j=Math.floor(he/T.width),ce=ge,Z=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,U),n.pixelStorei(t.UNPACK_SKIP_ROWS,j),n.texSubImage2D(t.TEXTURE_2D,0,U,j,ce,Z,J,le,T.data)}P.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,se),n.pixelStorei(t.UNPACK_SKIP_PIXELS,ae),n.pixelStorei(t.UNPACK_SKIP_ROWS,I)}}function Ne(P,T,J){let le=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(le=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(le=t.TEXTURE_3D);const ue=st(P,T),Ee=T.source;n.bindTexture(le,P.__webglTexture,t.TEXTURE0+J);const we=i.get(Ee);if(Ee.version!==we.__version||ue===!0){if(n.activeTexture(t.TEXTURE0+J),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Z=bt.getPrimaries(bt.workingColorSpace),Me=T.colorSpace===Kr?null:bt.getPrimaries(T.colorSpace),Ge=T.colorSpace===Kr||Z===Me?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment);let ae=p(T.image,!1,r.maxTextureSize);ae=Be(T,ae);const I=s.convert(T.format,T.colorSpace),R=s.convert(T.type);let Q=E(T.internalFormat,I,R,T.normalized,T.colorSpace,T.isVideoTexture);ht(le,T);let K;const he=T.mipmaps,ge=T.isVideoTexture!==!0,U=we.__version===void 0||ue===!0,j=Ee.dataReady,ce=S(T,ae);if(T.isDepthTexture)Q=y(T.format===es,T.type),U&&(ge?n.texStorage2D(t.TEXTURE_2D,1,Q,ae.width,ae.height):n.texImage2D(t.TEXTURE_2D,0,Q,ae.width,ae.height,0,I,R,null));else if(T.isDataTexture)if(he.length>0){ge&&U&&n.texStorage2D(t.TEXTURE_2D,ce,Q,he[0].width,he[0].height);for(let Z=0,Me=he.length;Z<Me;Z++)K=he[Z],ge?j&&n.texSubImage2D(t.TEXTURE_2D,Z,0,0,K.width,K.height,I,R,K.data):n.texImage2D(t.TEXTURE_2D,Z,Q,K.width,K.height,0,I,R,K.data);T.generateMipmaps=!1}else ge?(U&&n.texStorage2D(t.TEXTURE_2D,ce,Q,ae.width,ae.height),j&&Re(T,ae,I,R)):n.texImage2D(t.TEXTURE_2D,0,Q,ae.width,ae.height,0,I,R,ae.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ge&&U&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ce,Q,he[0].width,he[0].height,ae.depth);for(let Z=0,Me=he.length;Z<Me;Z++)if(K=he[Z],T.format!==rr)if(I!==null)if(ge){if(j)if(T.layerUpdates.size>0){const Ge=Gg(K.width,K.height,T.format,T.type);for(const Se of T.layerUpdates){const Qe=K.data.subarray(Se*Ge/K.data.BYTES_PER_ELEMENT,(Se+1)*Ge/K.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Z,0,0,Se,K.width,K.height,1,I,Qe)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Z,0,0,0,K.width,K.height,ae.depth,I,K.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,Z,Q,K.width,K.height,ae.depth,0,K.data,0,0);else ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?j&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,Z,0,0,0,K.width,K.height,ae.depth,I,R,K.data):n.texImage3D(t.TEXTURE_2D_ARRAY,Z,Q,K.width,K.height,ae.depth,0,I,R,K.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ge&&U&&n.texStorage2D(t.TEXTURE_2D,ce,Q,he[0].width,he[0].height);for(let Z=0,Me=he.length;Z<Me;Z++)K=he[Z],T.format!==rr?I!==null?ge?j&&n.compressedTexSubImage2D(t.TEXTURE_2D,Z,0,0,K.width,K.height,I,K.data):n.compressedTexImage2D(t.TEXTURE_2D,Z,Q,K.width,K.height,0,K.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?j&&n.texSubImage2D(t.TEXTURE_2D,Z,0,0,K.width,K.height,I,R,K.data):n.texImage2D(t.TEXTURE_2D,Z,Q,K.width,K.height,0,I,R,K.data)}else if(T.isDataArrayTexture)if(ge){if(U&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ce,Q,ae.width,ae.height,ae.depth),j)if(T.layerUpdates.size>0){const Z=Gg(ae.width,ae.height,T.format,T.type);for(const Me of T.layerUpdates){const Ge=ae.data.subarray(Me*Z/ae.data.BYTES_PER_ELEMENT,(Me+1)*Z/ae.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Me,ae.width,ae.height,1,I,R,Ge)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,I,R,ae.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Q,ae.width,ae.height,ae.depth,0,I,R,ae.data);else if(T.isData3DTexture)ge?(U&&n.texStorage3D(t.TEXTURE_3D,ce,Q,ae.width,ae.height,ae.depth),j&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,I,R,ae.data)):n.texImage3D(t.TEXTURE_3D,0,Q,ae.width,ae.height,ae.depth,0,I,R,ae.data);else if(T.isFramebufferTexture){if(U)if(ge)n.texStorage2D(t.TEXTURE_2D,ce,Q,ae.width,ae.height);else{let Z=ae.width,Me=ae.height;for(let Ge=0;Ge<ce;Ge++)n.texImage2D(t.TEXTURE_2D,Ge,Q,Z,Me,0,I,R,null),Z>>=1,Me>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in t){const Z=t.canvas;if(Z.hasAttribute("layoutsubtree")||Z.setAttribute("layoutsubtree","true"),ae.parentNode!==Z){Z.appendChild(ae),h.add(T),Z.onpaint=Me=>{const Ge=Me.changedElements;for(const Se of h)Ge.includes(Se.image)&&(Se.needsUpdate=!0)},Z.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,ae);else{const Ge=t.RGBA,Se=t.RGBA,Qe=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Ge,Se,Qe,ae)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(he.length>0){if(ge&&U){const Z=Je(he[0]);n.texStorage2D(t.TEXTURE_2D,ce,Q,Z.width,Z.height)}for(let Z=0,Me=he.length;Z<Me;Z++)K=he[Z],ge?j&&n.texSubImage2D(t.TEXTURE_2D,Z,0,0,I,R,K):n.texImage2D(t.TEXTURE_2D,Z,Q,I,R,K);T.generateMipmaps=!1}else if(ge){if(U){const Z=Je(ae);n.texStorage2D(t.TEXTURE_2D,ce,Q,Z.width,Z.height)}j&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,I,R,ae)}else n.texImage2D(t.TEXTURE_2D,0,Q,I,R,ae);M(T)&&T.mipmapsAutoUpdate===!0&&x(le),we.__version=Ee.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function _e(P,T,J){if(T.image.length!==6)return;const le=st(P,T),ue=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,P.__webglTexture,t.TEXTURE0+J);const Ee=i.get(ue);if(ue.version!==Ee.__version||le===!0){n.activeTexture(t.TEXTURE0+J);const we=bt.getPrimaries(bt.workingColorSpace),se=T.colorSpace===Kr?null:bt.getPrimaries(T.colorSpace),ae=T.colorSpace===Kr||we===se?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);const I=T.isCompressedTexture||T.image[0].isCompressedTexture,R=T.image[0]&&T.image[0].isDataTexture,Q=[];for(let Se=0;Se<6;Se++)!I&&!R?Q[Se]=p(T.image[Se],!0,r.maxCubemapSize):Q[Se]=R?T.image[Se].image:T.image[Se],Q[Se]=Be(T,Q[Se]);const K=Q[0],he=s.convert(T.format,T.colorSpace),ge=s.convert(T.type);let U=E(T.internalFormat,he,ge,T.normalized,T.colorSpace);const j=T.isVideoTexture!==!0,ce=Ee.__version===void 0||le===!0,Z=ue.dataReady;let Me=S(T,K);ht(t.TEXTURE_CUBE_MAP,T);let Ge;if(T.isDepthTexture){if(U=y(T.format===es,T.type),ce)if(j)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,U,K.width,K.height);else for(let Se=0;Se<6;Se++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,U,K.width,K.height,0,he,ge,null)}else if(I){j&&ce&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Me,U,K.width,K.height);for(let Se=0;Se<6;Se++){Ge=Q[Se].mipmaps;for(let Qe=0;Qe<Ge.length;Qe++){const rt=Ge[Qe];T.format!==rr?he!==null?j?Z&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Qe,0,0,rt.width,rt.height,he,rt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Qe,U,rt.width,rt.height,0,rt.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?Z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Qe,0,0,rt.width,rt.height,he,ge,rt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Qe,U,rt.width,rt.height,0,he,ge,rt.data)}}}else{if(Ge=T.mipmaps,j&&ce){Ge.length>0&&Me++;const Se=Je(Q[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Me,U,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(R){j?Z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,Q[Se].width,Q[Se].height,he,ge,Q[Se].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,U,Q[Se].width,Q[Se].height,0,he,ge,Q[Se].data);for(let Qe=0;Qe<Ge.length;Qe++){const Mt=Ge[Qe].image[Se].image;j?Z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Qe+1,0,0,Mt.width,Mt.height,he,ge,Mt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Qe+1,U,Mt.width,Mt.height,0,he,ge,Mt.data)}}else{j?Z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,he,ge,Q[Se]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,U,he,ge,Q[Se]);for(let Qe=0;Qe<Ge.length;Qe++){const rt=Ge[Qe];j?Z&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Qe+1,0,0,he,ge,rt.image[Se]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Qe+1,U,he,ge,rt.image[Se])}}}M(T)&&T.mipmapsAutoUpdate===!0&&x(t.TEXTURE_CUBE_MAP),Ee.__version=ue.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ye(P,T,J,le,ue,Ee){const we=s.convert(J.format,J.colorSpace),se=s.convert(J.type),ae=E(J.internalFormat,we,se,J.normalized,J.colorSpace),I=i.get(T),R=i.get(J);if(R.__renderTarget=T,!I.__hasExternalTextures){const Q=Math.max(1,T.width>>Ee),K=Math.max(1,T.height>>Ee);ue===t.TEXTURE_3D||ue===t.TEXTURE_2D_ARRAY?n.texImage3D(ue,Ee,ae,Q,K,T.depth,0,we,se,null):n.texImage2D(ue,Ee,ae,Q,K,0,we,se,null)}n.bindFramebuffer(t.FRAMEBUFFER,P),Ce(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,le,ue,R.__webglTexture,0,wt(T)):(ue===t.TEXTURE_2D||ue>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,le,ue,R.__webglTexture,Ee),n.bindFramebuffer(t.FRAMEBUFFER,null)}function De(P,T,J){if(t.bindRenderbuffer(t.RENDERBUFFER,P),T.depthBuffer){const le=T.depthTexture,ue=le&&le.isDepthTexture?le.type:null,Ee=y(T.stencilBuffer,ue),we=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;Ce(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,wt(T),Ee,T.width,T.height):J?t.renderbufferStorageMultisample(t.RENDERBUFFER,wt(T),Ee,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,Ee,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,we,t.RENDERBUFFER,P)}else{const le=T.textures;for(let ue=0;ue<le.length;ue++){const Ee=le[ue],we=s.convert(Ee.format,Ee.colorSpace),se=s.convert(Ee.type),ae=E(Ee.internalFormat,we,se,Ee.normalized,Ee.colorSpace);Ce(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,wt(T),ae,T.width,T.height):J?t.renderbufferStorageMultisample(t.RENDERBUFFER,wt(T),ae,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,ae,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Ke(P,T,J){const le=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ue=i.get(T.depthTexture);ue.__renderTarget=T;const Ee=le?T.depthTexture.image[0]:T.depthTexture.image;(!ue.__webglTexture||Ee.width!==T.width||Ee.height!==T.height)&&(Ee.width=T.width,Ee.height=T.height,T.depthTexture.needsUpdate=!0),le?oe(T.depthTexture,0):ee(T.depthTexture,0);const we=ue.__webglTexture,se=wt(T),ae=le?t.TEXTURE_CUBE_MAP_POSITIVE_X+J:t.TEXTURE_2D,I=T.depthTexture.format===es?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(T.depthTexture.format===hs)Ce(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,I,ae,we,0,se):t.framebufferTexture2D(t.FRAMEBUFFER,I,ae,we,0);else if(T.depthTexture.format===es)Ce(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,I,ae,we,0,se):t.framebufferTexture2D(t.FRAMEBUFFER,I,ae,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ve(P){const T=i.get(P),J=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const le=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),le){const ue=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,le.removeEventListener("dispose",ue)};le.addEventListener("dispose",ue),T.__depthDisposeCallback=ue}T.__boundDepthTexture=le}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(J)for(let le=0;le<6;le++)Ke(T.__webglFramebuffer[le],P,le);else P.texture.mipmaps.length>0?Ke(T.__webglFramebuffer[0],P,0):Ke(T.__webglFramebuffer,P,0);else if(J){T.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[le]),T.__webglDepthbuffer[le]===void 0)T.__webglDepthbuffer[le]=t.createRenderbuffer(),De(T.__webglDepthbuffer[le],P,!1);else{const ue=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ee=T.__webglDepthbuffer[le];t.bindRenderbuffer(t.RENDERBUFFER,Ee),t.framebufferRenderbuffer(t.FRAMEBUFFER,ue,t.RENDERBUFFER,Ee)}}else if(P.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),De(T.__webglDepthbuffer,P,!1);else{const ue=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ee=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,Ee),t.framebufferRenderbuffer(t.FRAMEBUFFER,ue,t.RENDERBUFFER,Ee)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function lt(P,T,J){const le=i.get(P);T!==void 0&&ye(le.__webglFramebuffer,P,P.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),J!==void 0&&ve(P)}function it(P){const T=P.texture,J=i.get(P),le=i.get(T);P.addEventListener("dispose",H),L(P);const ue=P.textures,Ee=P.isWebGLCubeRenderTarget===!0,we=ue.length>1;if(we||(le.__webglTexture===void 0&&(le.__webglTexture=t.createTexture()),le.__version=T.version,o.memory.textures++),Ee){J.__webglFramebuffer=[];for(let se=0;se<6;se++)if(T.mipmaps.length>0){J.__webglFramebuffer[se]=[];for(let ae=0;ae<T.mipmaps.length;ae++)J.__webglFramebuffer[se][ae]=t.createFramebuffer()}else J.__webglFramebuffer[se]=t.createFramebuffer()}else{if(T.mipmaps.length>0){J.__webglFramebuffer=[];for(let se=0;se<T.mipmaps.length;se++)J.__webglFramebuffer[se]=t.createFramebuffer()}else J.__webglFramebuffer=t.createFramebuffer();if(we)for(let se=0,ae=ue.length;se<ae;se++){const I=i.get(ue[se]);I.__webglTexture===void 0&&(I.__webglTexture=t.createTexture(),o.memory.textures++)}if(P.samples>0&&Ce(P)===!1){J.__webglMultisampledFramebuffer=t.createFramebuffer(),J.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let se=0;se<ue.length;se++){const ae=ue[se];J.__webglColorRenderbuffer[se]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,J.__webglColorRenderbuffer[se]);const I=s.convert(ae.format,ae.colorSpace),R=s.convert(ae.type),Q=E(ae.internalFormat,I,R,ae.normalized,ae.colorSpace,P.isXRRenderTarget===!0),K=wt(P);t.renderbufferStorageMultisample(t.RENDERBUFFER,K,Q,P.width,P.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+se,t.RENDERBUFFER,J.__webglColorRenderbuffer[se])}t.bindRenderbuffer(t.RENDERBUFFER,null),P.depthBuffer&&(J.__webglDepthRenderbuffer=t.createRenderbuffer(),De(J.__webglDepthRenderbuffer,P,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(Ee){n.bindTexture(t.TEXTURE_CUBE_MAP,le.__webglTexture),ht(t.TEXTURE_CUBE_MAP,T);for(let se=0;se<6;se++)if(T.mipmaps.length>0)for(let ae=0;ae<T.mipmaps.length;ae++)ye(J.__webglFramebuffer[se][ae],P,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+se,ae);else ye(J.__webglFramebuffer[se],P,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);M(T)?x(t.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}else if(we){for(let se=0,ae=ue.length;se<ae;se++){const I=ue[se],R=i.get(I);let Q=t.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(Q,R.__webglTexture),ht(Q,I),ye(J.__webglFramebuffer,P,I,t.COLOR_ATTACHMENT0+se,Q,0),M(I)&&x(Q)}n.unbindTexture()}else{let se=t.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(se=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(se,le.__webglTexture),ht(se,T),T.mipmaps.length>0)for(let ae=0;ae<T.mipmaps.length;ae++)ye(J.__webglFramebuffer[ae],P,T,t.COLOR_ATTACHMENT0,se,ae);else ye(J.__webglFramebuffer,P,T,t.COLOR_ATTACHMENT0,se,0);M(T)?x(se):T.mipmaps.length>0&&t.texParameteri(se,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}P.depthBuffer&&ve(P)}function W(P){const T=P.textures;for(let J=0,le=T.length;J<le;J++){const ue=T[J];if(M(ue)&&ue.mipmapsAutoUpdate===!0){const Ee=w(P),we=i.get(ue).__webglTexture;n.bindTexture(Ee,we),x(Ee),n.unbindTexture()}}}const kt=[];function ct(P){if(P.samples>0){if(Ce(P)===!1){const T=P.textures,J=P.width,le=P.height;let ue=t.COLOR_BUFFER_BIT;const Ee=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,we=i.get(P),se=T.length>1;if(se)for(let I=0;I<T.length;I++)n.bindFramebuffer(t.FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+I,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,we.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+I,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let I=0;I<T.length;I++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ue|=t.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ue|=t.STENCIL_BUFFER_BIT)),se){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,we.__webglColorRenderbuffer[I]);const R=i.get(T[I]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,R,0)}t.blitFramebuffer(0,0,J,le,0,0,J,le,ue,t.NEAREST),l===!0&&(kt.length=0,kt.push(t.COLOR_ATTACHMENT0+I),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&kt.push(Ee),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,kt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),se)for(let I=0;I<T.length;I++){n.bindFramebuffer(t.FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+I,t.RENDERBUFFER,we.__webglColorRenderbuffer[I]);const R=i.get(T[I]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,we.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+I,t.TEXTURE_2D,R,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const T=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function wt(P){return Math.min(r.maxSamples,P.samples)}function Ce(P){const T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function xt(P){const T=o.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function Be(P,T){const J=P.colorSpace,le=P.format,ue=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||J!==Uu&&J!==Kr&&(bt.getTransfer(J)===Ut?(le!==rr||ue!==hi)&&ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):It("WebGLTextures: Unsupported texture color space:",J)),T}function Je(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=xe,this.resetTextureUnits=G,this.getTextureUnits=Y,this.setTextureUnits=ie,this.setTexture2D=ee,this.setTexture2DArray=de,this.setTexture3D=me,this.setTextureCube=oe,this.rebindTextures=lt,this.setupRenderTarget=it,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Ce,this.dispose=N}function AA(t,e){function n(i,r=Kr){let s;const o=bt.getTransfer(r);if(i===hi)return t.UNSIGNED_BYTE;if(i===w0)return t.UNSIGNED_SHORT_4_4_4_4;if(i===E0)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Z1)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Q1)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===$1)return t.BYTE;if(i===K1)return t.SHORT;if(i===yl)return t.UNSIGNED_SHORT;if(i===S0)return t.INT;if(i===ar)return t.UNSIGNED_INT;if(i===Vi)return t.FLOAT;if(i===Yn)return t.HALF_FLOAT;if(i===J1)return t.ALPHA;if(i===j1)return t.RGB;if(i===rr)return t.RGBA;if(i===hs)return t.DEPTH_COMPONENT;if(i===es)return t.DEPTH_STENCIL;if(i===T0)return t.RED;if(i===A0)return t.RED_INTEGER;if(i===Xs)return t.RG;if(i===b0)return t.RG_INTEGER;if(i===R0)return t.RGBA_INTEGER;if(i===tu||i===nu||i===iu||i===ru)if(o===Ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===tu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===nu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===iu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ru)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===tu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===nu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===iu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ru)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nh||i===Uh||i===Fh||i===Oh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Nh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Uh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zh||i===kh||i===Bh||i===Gh||i===Hh||i===Du||i===Vh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===zh||i===kh)return o===Ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Bh)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Gh)return s.COMPRESSED_R11_EAC;if(i===Hh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Du)return s.COMPRESSED_RG11_EAC;if(i===Vh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Wh||i===Xh||i===Yh||i===qh||i===$h||i===Kh||i===Zh||i===Qh||i===Jh||i===jh||i===ep||i===tp||i===np||i===ip)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Wh)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xh)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yh)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qh)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$h)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Kh)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zh)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qh)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jh)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jh)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ep)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tp)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===np)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ip)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===rp||i===sp||i===op)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===rp)return o===Ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sp)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===op)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ap||i===lp||i===Nu||i===cp)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ap)return s.COMPRESSED_RED_RGTC1_EXT;if(i===lp)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ko?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const bA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,RA=`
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

}`;class CA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new px(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Mn({vertexShader:bA,fragmentShader:RA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ve(new Zi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class PA extends Ks{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,m=null,v=null;const _=typeof XRWebGLBinding<"u",g=new CA,f={},p=n.getContextAttributes();let M=null,x=null;const w=[],E=[],y=new Ze;let S=null,L=null;const A=new ti;A.viewport=new Zt;const D=new ti;D.viewport=new Zt;const H=[A,D],F=new Bw;let C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let ee=w[k];return ee===void 0&&(ee=new ed,w[k]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(k){let ee=w[k];return ee===void 0&&(ee=new ed,w[k]=ee),ee.getGripSpace()},this.getHand=function(k){let ee=w[k];return ee===void 0&&(ee=new ed,w[k]=ee),ee.getHandSpace()};function X(k){const ee=E.indexOf(k.inputSource);if(ee===-1)return;const de=w[ee];de!==void 0&&(de.update(k.inputSource,k.frame,c||o),de.dispatchEvent({type:k.type,data:k.inputSource}))}function z(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",$);for(let k=0;k<w.length;k++){const ee=E[k];ee!==null&&(E[k]=null,w[k].disconnect(ee))}C=null,N=null,g.reset();for(const k in f)delete f[k];if(e.setRenderTarget(M),m=null,d=null,h=null,r=null,x=null,xe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),L!==null){const k=L.camera;k.fov=L.fov,k.zoom=L.zoom,k.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){s=k,i.isPresenting===!0&&ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,i.isPresenting===!0&&ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(r,n)),h},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(k){if(r=k,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",z),r.addEventListener("inputsourceschange",$),p.xrCompatible!==!0&&await n.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,me=null,oe=null;p.depth&&(oe=p.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,de=p.stencil?es:hs,me=p.stencil?Ko:ar);const be={colorFormat:n.RGBA8,depthFormat:oe,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(be),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new qn(d.textureWidth,d.textureHeight,{format:rr,type:hi,depthTexture:new Qo(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const de={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,n,de),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new qn(m.framebufferWidth,m.framebufferHeight,{format:rr,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),xe.setContext(r),xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(k){for(let ee=0;ee<k.removed.length;ee++){const de=k.removed[ee],me=E.indexOf(de);me>=0&&(E[me]=null,w[me].disconnect(de))}for(let ee=0;ee<k.added.length;ee++){const de=k.added[ee];let me=E.indexOf(de);if(me===-1){for(let be=0;be<w.length;be++)if(be>=E.length){E.push(de),me=be;break}else if(E[be]===null){E[be]=de,me=be;break}if(me===-1)break}const oe=w[me];oe&&oe.connect(de)}}function B(k,ee){ee===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(ee.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(r===null)return;let ee=k.near,de=k.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(de=g.depthFar)),F.near=D.near=A.near=ee,F.far=D.far=A.far=de,(C!==F.near||N!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),C=F.near,N=F.far),F.layers.mask=k.layers.mask|6,A.layers.mask=F.layers.mask&-5,D.layers.mask=F.layers.mask&-3;const me=k.parent,oe=F.cameras;B(F,me);for(let be=0;be<oe.length;be++)B(oe[be],me);F.projectionMatrix.copy(A.projectionMatrix),F.projectionMatrixInverse.copy(A.projectionMatrixInverse),L===null&&k.isPerspectiveCamera&&(L={camera:k,fov:k.fov,zoom:k.zoom}),G(k,F,me)};function G(k,ee,de){de===null?k.matrix.copy(ee.matrixWorld):(k.matrix.copy(de.matrixWorld),k.matrix.invert(),k.matrix.multiply(ee.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(ee.projectionMatrix),k.projectionMatrixInverse.copy(ee.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=zu*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(k){l=k,d!==null&&(d.fixedFoveation=k),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=k)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(k){return f[k]};let Y=null;function ie(k,ee){if(u=ee.getViewerPose(c||o),v=ee,u!==null){const de=u.views;m!==null&&(e.setRenderTargetFramebuffer(x,m.framebuffer),e.setRenderTarget(x));let me=!1;de.length!==F.cameras.length&&(F.cameras.length=0,me=!0);for(let Fe=0;Fe<de.length;Fe++){const ht=de[Fe];let st=null;if(m!==null)st=m.getViewport(ht);else{const Re=h.getViewSubImage(d,ht);st=Re.viewport,Fe===0&&(e.setRenderTargetTextures(x,Re.colorTexture,Re.depthStencilTexture),e.setRenderTarget(x))}let fe=H[Fe];fe===void 0&&(fe=new ti,fe.layers.enable(Fe),fe.viewport=new Zt,H[Fe]=fe),fe.matrix.fromArray(ht.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(ht.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(st.x,st.y,st.width,st.height),Fe===0&&(F.matrix.copy(fe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),me===!0&&F.cameras.push(fe)}const oe=r.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const Fe=h.getDepthInformation(de[0]);Fe&&Fe.isValid&&Fe.texture&&g.init(Fe,r.renderState)}if(oe&&oe.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let Fe=0;Fe<de.length;Fe++){const ht=de[Fe].camera;if(ht){let st=f[ht];st||(st=new px,f[ht]=st);const fe=h.getCameraImage(ht);st.sourceTexture=fe}}}}for(let de=0;de<w.length;de++){const me=E[de],oe=w[de];me!==null&&oe!==void 0&&oe.update(me,ee,c||o)}Y&&Y(k,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),v=null}const xe=new xx;xe.setAnimationLoop(ie),this.setAnimationLoop=function(k){Y=k},this.dispose=function(){}}}const LA=new Nt,Cx=new mt;Cx.set(-1,0,0,0,1,0,0,0,1);function IA(t,e){function n(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,mx(t)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function r(g,f,p,M,x){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(g,f):f.isMeshLambertMaterial?(s(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(g,f),h(g,f)):f.isMeshPhongMaterial?(s(g,f),u(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(g,f),d(g,f),f.isMeshPhysicalMaterial&&m(g,f,x)):f.isMeshMatcapMaterial?(s(g,f),v(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),_(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?l(g,f,p,M):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,n(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,n(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===zn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,n(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===zn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,n(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,n(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const p=e.get(f),M=p.envMap,x=p.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(LA.makeRotationFromEuler(x)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Cx),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,n(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,p,M){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*p,g.scale.value=M*.5,f.map&&(g.map.value=f.map,n(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,n(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function h(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function m(g,f,p){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===zn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=p.texture,g.transmissionSamplerSize.value.set(p.width,p.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,f){f.matcap&&(g.matcap.value=f.matcap)}function _(g,f){const p=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(p.matrixWorld),g.nearDistance.value=p.shadow.camera.near,g.farDistance.value=p.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function DA(t,e,n,i){let r={},s={};function o(p,M){const x=M.program;i.uniformBlockBinding(p,x,r[p.id])}function a(p,M){let x=r[p.id];x===void 0&&(v(p),x=l(p),r[p.id]=x,p.addEventListener("dispose",g));const w=M.program;i.updateUBOMapping(p,w);const E=e.render.frame;s[p.id]!==E&&(c(p),s[p.id]=E)}function l(p){const M=t.createBuffer(),x=p.__size,w=p.usage;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,x,w),t.bindBuffer(t.UNIFORM_BUFFER,null),M}function c(p){const M=r[p.id],x=p.uniforms,w=p.__cache;t.bindBuffer(t.UNIFORM_BUFFER,M);for(let E=0,y=x.length;E<y;E++){const S=x[E];if(Array.isArray(S))for(let L=0,A=S.length;L<A;L++)u(S[L],E,L,w);else u(S,E,0,w)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function u(p,M,x,w){if(d(p,M,x,w)===!0){const E=p.__offset,y=p.value;if(Array.isArray(y)){let S=0;for(let L=0;L<y.length;L++){const A=y[L],D=_(A,!0);h(A,p.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,p.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,E,p.__data)}}function h(p,M,x){typeof p=="number"||typeof p=="boolean"?M[x]=p:p.isMatrix3?(M[x]=p.elements[0],M[x+1]=p.elements[1],M[x+2]=p.elements[2],M[x+3]=0,M[x+4]=p.elements[3],M[x+5]=p.elements[4],M[x+6]=p.elements[5],M[x+7]=0,M[x+8]=p.elements[6],M[x+9]=p.elements[7],M[x+10]=p.elements[8],M[x+11]=0):ArrayBuffer.isView(p)?M.set(p.subarray(0,M.length-x),x):p.toArray(M,x)}function d(p,M,x,w){const E=p.value,y=M+"_"+x;if(Array.isArray(E)){w[y]===void 0&&(w[y]=[]);const S=w[y];let L=!1;for(let A=0;A<E.length;A++)m(E[A],S,A)===!0&&(L=!0);return L}return m(E,w,y)}function m(p,M,x){if(M[x]===void 0)return typeof p=="number"||typeof p=="boolean"?M[x]=p:ArrayBuffer.isView(p)?M[x]=p.slice():M[x]=p.clone(),!0;{const w=M[x];if(typeof p=="number"||typeof p=="boolean"){if(w!==p)return M[x]=p,!0}else{if(ArrayBuffer.isView(p))return!0;if(w.equals(p)===!1)return w.copy(p),!0}}return!1}function v(p){const M=p.uniforms;let x=0;const w=16;for(let y=0,S=M.length;y<S;y++){const L=Array.isArray(M[y])?M[y]:[M[y]];for(let A=0,D=L.length;A<D;A++){const H=L[A],F=Array.isArray(H.value)?H.value:[H.value],C=Array.isArray(M[y])||Array.isArray(H.value);let N=x;for(let z=0,$=F.length;z<$;z++){const B=F[z],G=_(B,C),Y=x%w,ie=Y%G.boundary,xe=Y+ie;x+=ie,xe!==0&&w-xe<G.storage&&(x+=w-xe),z===0&&(N=x),x+=G.storage}const X=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new X((x-N)/Float32Array.BYTES_PER_ELEMENT),H.__offset=N}}const E=x%w;return E>0&&(x+=w-E),p.__size=x,p.__cache={},this}function _(p,M){const x={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(x.boundary=4,x.storage=4):p.isVector2?(x.boundary=8,x.storage=8):p.isVector3||p.isColor?(x.boundary=16,x.storage=12):p.isVector4?(x.boundary=16,x.storage=16):p.isMatrix3?(x.boundary=16,x.storage=48):p.isMatrix4?(x.boundary=16,x.storage=64):p.isTexture?ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(p)?(x.boundary=16,x.storage=p.byteLength):ft("WebGLRenderer: Unsupported uniform value type.",p),M===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(p){const M=p.target;M.removeEventListener("dispose",g),t.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function f(){for(const p in r)t.deleteBuffer(r[p]);r={},s={}}return{bind:o,update:a,dispose:f}}const NA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ji=null;function UA(){return ji===null&&(ji=new ux(NA,16,16,Xs,Yn),ji.name="DFG_LUT",ji.minFilter=ii,ji.magFilter=ii,ji.wrapS=wr,ji.wrapT=wr,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}class FA{constructor(e={}){const{canvas:n=ZS(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:m=hi}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=o;const _=m,g=new Set([R0,b0,A0]),f=new Set([hi,ar,yl,Ko,w0,E0]),p=new Uint32Array(4),M=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const y=[],S=[];let L=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Tr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let D=!1,H=null,F=null,C=null,N=null;this._outputColorSpace=Kt;let X=0,z=0,$=null,B=-1,G=null;const Y=new Zt,ie=new Zt;let xe=null;const k=new Oe(0);let ee=0,de=n.width,me=n.height,oe=1,be=null,He=null;const Fe=new Zt(0,0,de,me),ht=new Zt(0,0,de,me);let st=!1;const fe=new wl,Re=new N0;let Ne=!1,_e=!1;const ye=new Nt,De=new O,Ke=new Zt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let lt=!1;function it(){return $===null?oe:1}let W=i;function kt(b,q){return n.getContext(b,q)}let ct,wt,Ce,xt,Be,Je,P,T,J,le,ue,Ee,we,se,ae,I,R,Q,K,he,ge,U,j;try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${m0}`),n.addEventListener("webglcontextlost",Me,!1),n.addEventListener("webglcontextrestored",Ge,!1),n.addEventListener("webglcontextcreationerror",Se,!1),W===null){const q="webgl2";if(W=kt(q,b),W===null)throw kt(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(b){throw n.removeEventListener("webglcontextlost",Me,!1),n.removeEventListener("webglcontextrestored",Ge,!1),n.removeEventListener("webglcontextcreationerror",Se,!1),It("WebGLRenderer: "+b.message),b}function ce(){ct=new kT(W),ct.init(),ge=new AA(W,ct),wt=new RT(W,ct,e,ge),Ce=new EA(W,ct),wt.reversedDepthBuffer&&d&&Ce.buffers.depth.setReversed(!0),F=W.createFramebuffer(),C=W.createFramebuffer(),N=W.createFramebuffer(),xt=new HT(W),Be=new uA,Je=new TA(W,ct,Ce,Be,wt,ge,xt),P=new zT(A),T=new Ww(W),U=new AT(W,T),J=new BT(W,T,xt,U),le=new WT(W,J,T,U,xt),Q=new VT(W,wt,Je),ae=new CT(Be),ue=new cA(A,P,ct,wt,U,ae),Ee=new IA(A,Be),we=new dA,se=new _A(ct),R=new TT(A,P,Ce,le,v,l),I=new wA(A,le,wt),j=new DA(W,xt,wt,Ce),K=new bT(W,ct,xt),he=new GT(W,ct,xt),xt.programs=ue.programs,A.capabilities=wt,A.extensions=ct,A.properties=Be,A.renderLists=we,A.shadowMap=I,A.state=Ce,A.info=xt}_!==hi&&(L=new YT(_,n.width,n.height,a,r,s));const Z=new PA(A,W);this.xr=Z,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const b=ct.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=ct.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(b){b!==void 0&&(oe=b,this.setSize(de,me,!1))},this.getSize=function(b){return b.set(de,me)},this.setSize=function(b,q,re=!0){if(Z.isPresenting){ft("WebGLRenderer: Can't change size while VR device is presenting.");return}de=b,me=q,n.width=Math.floor(b*oe),n.height=Math.floor(q*oe),re===!0&&(n.style.width=b+"px",n.style.height=q+"px"),L!==null&&L.setSize(n.width,n.height),this.setViewport(0,0,b,q)},this.getDrawingBufferSize=function(b){return b.set(de*oe,me*oe).floor()},this.setDrawingBufferSize=function(b,q,re){de=b,me=q,oe=re,n.width=Math.floor(b*re),n.height=Math.floor(q*re),this.setViewport(0,0,b,q)},this.setEffects=function(b){if(_===hi){It("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let q=0;q<b.length;q++)if(b[q].isOutputPass===!0){ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Y)},this.getViewport=function(b){return b.copy(Fe)},this.setViewport=function(b,q,re,te){b.isVector4?Fe.set(b.x,b.y,b.z,b.w):Fe.set(b,q,re,te),Ce.viewport(Y.copy(Fe).multiplyScalar(it()).round())},this.getScissor=function(b){return b.copy(ht)},this.setScissor=function(b,q,re,te){b.isVector4?ht.set(b.x,b.y,b.z,b.w):ht.set(b,q,re,te),Ce.scissor(ie.copy(ht).multiplyScalar(it()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(b){Ce.setScissorTest(st=b)},this.setOpaqueSort=function(b){be=b},this.setTransparentSort=function(b){He=b},this.getClearColor=function(b){return b.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(b=!0,q=!0,re=!0){let te=0;if(b){let ne=!1;if($!==null){const Ie=$.texture.format;ne=g.has(Ie)}if(ne){const Ie=$.texture.type,We=f.has(Ie),Le=R.getClearColor(),ze=R.getClearAlpha(),$e=Le.r,pt=Le.g,yt=Le.b;We?(p[0]=$e,p[1]=pt,p[2]=yt,p[3]=ze,W.clearBufferuiv(W.COLOR,0,p)):(M[0]=$e,M[1]=pt,M[2]=yt,M[3]=ze,W.clearBufferiv(W.COLOR,0,M))}else te|=W.COLOR_BUFFER_BIT}q&&(te|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(te|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&W.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),H=b},this.dispose=function(){n.removeEventListener("webglcontextlost",Me,!1),n.removeEventListener("webglcontextrestored",Ge,!1),n.removeEventListener("webglcontextcreationerror",Se,!1),R.dispose(),we.dispose(),se.dispose(),Je.dispose(),Be.dispose(),P.dispose(),le.dispose(),J.dispose(),U.dispose(),j.dispose(),ue.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Si),Z.removeEventListener("sessionend",wi),jt.stop()};function Me(b){b.preventDefault(),ug("WebGLRenderer: Context Lost."),D=!0}function Ge(){ug("WebGLRenderer: Context Restored."),D=!1;const b=xt.autoReset,q=I.enabled,re=I.autoUpdate,te=I.needsUpdate,ne=I.type;ce(),xt.autoReset=b,I.enabled=q,I.autoUpdate=re,I.needsUpdate=te,I.type=ne}function Se(b){It("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Qe(b){const q=b.target;q.removeEventListener("dispose",Qe),rt(q)}function rt(b){Mt(b),Be.remove(b)}function Mt(b){const q=Be.get(b).programs;q!==void 0&&(q.forEach(function(re){ue.releaseProgram(re)}),b.isShaderMaterial&&ue.releaseShaderCache(b))}this.renderBufferDirect=function(b,q,re,te,ne,Ie){q===null&&(q=ve);const We=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Le=ua(b,q,re,te,ne);Ce.setMaterial(te,We);let ze=re.index,$e=1;if(te.wireframe===!0){if(ze=J.getWireframeAttribute(re),ze===void 0)return;$e=2}const pt=re.drawRange,yt=re.attributes.position;let Xe=pt.start*$e,St=(pt.start+pt.count)*$e;Ie!==null&&(Xe=Math.max(Xe,Ie.start*$e),St=Math.min(St,(Ie.start+Ie.count)*$e)),ze!==null?(Xe=Math.max(Xe,0),St=Math.min(St,ze.count)):yt!=null&&(Xe=Math.max(Xe,0),St=Math.min(St,yt.count));const qt=St-Xe;if(qt<0||qt===1/0)return;U.setup(ne,te,Le,re,ze);let Ot,At=K;if(ze!==null&&(Ot=T.get(ze),At=he,At.setIndex(Ot)),ne.isMesh)te.wireframe===!0?(Ce.setLineWidth(te.wireframeLinewidth*it()),At.setMode(W.LINES)):At.setMode(W.TRIANGLES);else if(ne.isLine){let cn=te.linewidth;cn===void 0&&(cn=1),Ce.setLineWidth(cn*it()),ne.isLineSegments?At.setMode(W.LINES):ne.isLineLoop?At.setMode(W.LINE_LOOP):At.setMode(W.LINE_STRIP)}else ne.isPoints?At.setMode(W.POINTS):ne.isSprite&&At.setMode(W.TRIANGLES);if(ne.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))At.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{const cn=ne._multiDrawStarts,qe=ne._multiDrawCounts,En=ne._multiDrawCount,V=ze?T.get(ze).bytesPerElement:1,pe=Be.get(te).currentProgram.getUniforms();for(let Te=0;Te<En;Te++)pe.setValue(W,"_gl_DrawID",Te),At.render(cn[Te]/V,qe[Te])}else if(ne.isInstancedMesh)At.renderInstances(Xe,qt,ne.count);else if(re.isInstancedBufferGeometry){const cn=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,qe=Math.min(re.instanceCount,cn);At.renderInstances(Xe,qt,qe)}else At.render(Xe,qt)};function Ft(b,q,re,te){H!==null&&b.isNodeMaterial&&H.setObject(te,b),Ne===!0&&ae.setState(b,re,!1),b.transparent===!0&&b.side===hn&&b.forceSinglePass===!1?(b.side=zn,b.needsUpdate=!0,Ur(b,q,te),b.side=Ws,b.needsUpdate=!0,Ur(b,q,te),b.side=hn):Ur(b,q,te)}this.compile=function(b,q,re=null){re===null&&(re=b),H!==null&&H.renderStart(b,q,re),E=se.get(re),E.init(q),S.push(E),re.traverseVisible(function(ne){ne.isLight&&ne.layers.test(q.layers)&&(E.pushLight(ne),ne.castShadow&&E.pushShadow(ne))}),b!==re&&b.traverseVisible(function(ne){ne.isLight&&ne.layers.test(q.layers)&&(E.pushLight(ne),ne.castShadow&&E.pushShadow(ne))}),E.setupLights(),H!==null&&H.updateLights(E.state.lightsArray),_e=this.localClippingEnabled,Ne=ae.init(this.clippingPlanes,_e),Ne===!0&&ae.setGlobalState(this.clippingPlanes,q),H!==null&&I.render(E.state.shadowsArray,re,q);const te=new Set;return b.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;const Ie=ne.material;if(Ie)if(Array.isArray(Ie))for(let We=0;We<Ie.length;We++){const Le=Ie[We];Ft(Le,re,q,ne),te.add(Le)}else Ft(Ie,re,q,ne),te.add(Ie)}),E=S.pop(),H!==null&&H.renderEnd(),te},this.compileAsync=function(b,q,re=null){const te=this.compile(b,q,re);return new Promise(ne=>{function Ie(){if(te.forEach(function(We){const ze=Be.get(We).currentProgram;(ze===void 0||ze.isReady())&&te.delete(We)}),te.size===0){ne(b);return}setTimeout(Ie,10)}ct.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let vn=null;function Sn(b){vn&&vn(b)}function Si(){jt.stop()}function wi(){jt.start()}const jt=new xx;jt.setAnimationLoop(Sn),typeof self<"u"&&jt.setContext(self),this.setAnimationLoop=function(b){vn=b,Z.setAnimationLoop(b),b===null?jt.stop():jt.start()},Z.addEventListener("sessionstart",Si),Z.addEventListener("sessionend",wi),this.render=function(b,q){if(q!==void 0&&q.isCamera!==!0){It("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;H!==null&&H.renderStart(b,q);const re=Z.enabled===!0&&Z.isPresenting===!0,te=L!==null&&($===null||re)&&L.begin(A,$);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(q),q=Z.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,q,$),E=se.get(b,S.length),E.init(q),E.state.textureUnits=Je.getTextureUnits(),S.push(E),ye.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Re.setFromArrayCamera(q):fe.setFromProjectionMatrix(ye,Wi,q.reversedDepth),_e=this.localClippingEnabled,Ne=ae.init(this.clippingPlanes,_e),w=we.get(b,y.length),w.init(),y.push(w),this.info.render.frame++,Z.enabled===!0&&Z.isPresenting===!0){const We=A.xr.getDepthSensingMesh();We!==null&&wn(We,q,-1/0,A.sortObjects)}wn(b,q,0,A.sortObjects),w.finish(),H!==null&&H.updateLights(E.state.lightsArray),A.sortObjects===!0&&w.sort(be,He),lt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,lt&&R.addToRenderList(w,b),this.info.autoReset===!0&&this.info.reset(),Ne===!0&&ae.beginShadows();const ne=E.state.shadowsArray;if(I.render(ne,b,q),Ne===!0&&ae.endShadows(),(te&&L.hasRenderPass())===!1){const We=w.opaque,Le=w.transmissive;if(E.setupLights(),q.isArrayCamera){const ze=q.cameras;if(Le.length>0)for(let $e=0,pt=ze.length;$e<pt;$e++){const yt=ze[$e];jn(We,Le,b,yt)}lt&&R.render(b);for(let $e=0,pt=ze.length;$e<pt;$e++){const yt=ze[$e];Jn(w,b,yt,yt.viewport)}}else Le.length>0&&jn(We,Le,b,q),lt&&R.render(b),Jn(w,b,q)}$!==null&&z===0&&(Je.updateMultisampleRenderTarget($),Je.updateRenderTargetMipmap($)),te&&L.end(A),b.isScene===!0&&b.onAfterRender(A,b,q),U.resetDefaultState(),B=-1,G=null,S.pop(),S.length>0?(E=S[S.length-1],Je.setTextureUnits(E.state.textureUnits),Ne===!0&&ae.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,H!==null&&H.renderEnd()};function wn(b,q,re,te){if(b.visible===!1)return;if(b.layers.test(q.layers)){if(b.isGroup)re=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(q);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){const We=q.isArrayCamera?Re:fe;if(!b.frustumCulled||b.intersectsFrustum(We)){te&&Ke.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ye);const Le=le.update(b),ze=b.material;ze.visible&&w.push(b,Le,ze,re,Ke.z,null,q)}}else if(b.isMesh||b.isLine||b.isPoints){const We=q.isArrayCamera?Re:fe;if(!b.frustumCulled||b.intersectsFrustum(We)){const Le=le.update(b),ze=b.material;if(te&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ke.copy(b.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Ke.copy(Le.boundingSphere.center)),Ke.applyMatrix4(b.matrixWorld).applyMatrix4(ye)),Array.isArray(ze)){const $e=Le.groups;for(let pt=0,yt=$e.length;pt<yt;pt++){const Xe=$e[pt],St=ze[Xe.materialIndex];St&&St.visible&&w.push(b,Le,St,re,Ke.z,Xe,q)}}else ze.visible&&w.push(b,Le,ze,re,Ke.z,null,q)}}}const Ie=b.children;for(let We=0,Le=Ie.length;We<Le;We++)wn(Ie[We],q,re,te)}function Jn(b,q,re,te){const{opaque:ne,transmissive:Ie,transparent:We}=b;E.setupLightsView(re),Ne===!0&&ae.setGlobalState(A.clippingPlanes,re),te&&Ce.viewport(Y.copy(te)),ne.length>0&&li(ne,q,re),Ie.length>0&&li(Ie,q,re),We.length>0&&li(We,q,re),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function jn(b,q,re,te){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[te.id]===void 0){const Xe=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[te.id]=new qn(1,1,{generateMipmaps:!0,type:Xe?Yn:hi,minFilter:jr,samples:Math.max(4,wt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}const Ie=E.state.transmissionRenderTarget[te.id],We=te.viewport||Y;Ie.setSize(We.z*A.transmissionResolutionScale,We.w*A.transmissionResolutionScale);const Le=A.getRenderTarget(),ze=A.getActiveCubeFace(),$e=A.getActiveMipmapLevel();A.setRenderTarget(Ie),A.getClearColor(k),ee=A.getClearAlpha(),ee<1&&A.setClearColor(16777215,.5),A.clear(),lt&&R.render(re);const pt=A.toneMapping;A.toneMapping=Tr;const yt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),E.setupLightsView(te),Ne===!0&&ae.setGlobalState(A.clippingPlanes,te),li(b,re,te),Je.updateMultisampleRenderTarget(Ie),Je.updateRenderTargetMipmap(Ie),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let St=0,qt=q.length;St<qt;St++){const Ot=q[St],{object:At,geometry:cn,material:qe,group:En}=Ot;if(qe.side===hn&&At.layers.test(te.layers)){const V=qe.side;qe.side=zn,qe.needsUpdate=!0,cr(At,re,te,cn,qe,En),qe.side=V,qe.needsUpdate=!0,Xe=!0}}Xe===!0&&(Je.updateMultisampleRenderTarget(Ie),Je.updateRenderTargetMipmap(Ie))}A.setRenderTarget(Le,ze,$e),A.setClearColor(k,ee),yt!==void 0&&(te.viewport=yt),A.toneMapping=pt}function li(b,q,re){const te=q.isScene===!0?q.overrideMaterial:null;for(let ne=0,Ie=b.length;ne<Ie;ne++){const We=b[ne],{object:Le,geometry:ze,group:$e}=We;let pt=We.material;pt.allowOverride===!0&&te!==null&&(pt=te),Le.layers.test(re.layers)&&cr(Le,q,re,ze,pt,$e)}}function cr(b,q,re,te,ne,Ie){H!==null&&ne.isNodeMaterial&&H.setObject(b,ne),b.onBeforeRender(A,q,re,te,ne,Ie),b.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),ne.onBeforeRender(A,q,re,te,b,Ie),ne.transparent===!0&&ne.side===hn&&ne.forceSinglePass===!1?(ne.side=zn,ne.needsUpdate=!0,A.renderBufferDirect(re,q,te,ne,b,Ie),ne.side=Ws,ne.needsUpdate=!0,A.renderBufferDirect(re,q,te,ne,b,Ie),ne.side=hn):A.renderBufferDirect(re,q,te,ne,b,Ie),b.onAfterRender(A,q,re,te,ne,Ie)}function Qs(b){let q=0;for(const re of b)re.texture!==null&&q++;return q}function Ur(b,q,re){q.isScene!==!0&&(q=ve);const te=Be.get(b),ne=E.state.lights,Ie=E.state.shadowsArray,We=ne.state.version,Le=ue.getParameters(b,ne.state,Ie,q,re,E.state.lightProbeGridArray),ze=ue.getProgramCacheKey(Le);let $e=te.programs;te.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?q.environment:null,te.fog=q.fog;const pt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;te.envMap=P.get(b.envMap||te.environment,pt),te.envMapRotation=te.environment!==null&&b.envMap===null?q.environmentRotation:b.envMapRotation,$e===void 0&&(b.addEventListener("dispose",Qe),$e=new Map,te.programs=$e,te.programVariants=new Map);let yt=$e.get(ze);if(yt!==void 0){if(te.currentProgram===yt&&te.lightsStateVersion===We)return ca(b,Le),yt}else Le.uniforms=ue.getUniforms(b),H!==null&&b.isNodeMaterial&&H.build(b,re,Le),b.onBeforeCompile(Le,A),yt=ue.acquireProgram(Le,ze),$e.set(ze,yt),te.uniforms=Le.uniforms;const Xe=te.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Xe.clippingPlanes=ae.uniform),ca(b,Le),te.needsLights=gf(b),te.lightsStateVersion=We,te.needsLights&&(Xe.ambientLightColor.value=ne.state.ambient,Xe.lightProbe.value=ne.state.probe,Xe.sunLights.value=ne.state.sun,Xe.sunLightShadows.value=ne.state.sunShadow,Xe.directionalLights.value=ne.state.directional,Xe.directionalLightShadows.value=ne.state.directionalShadow,Xe.spotLights.value=ne.state.spot,Xe.spotLightShadows.value=ne.state.spotShadow,Xe.rectAreaLights.value=ne.state.rectArea,Xe.ltc_1.value=ne.state.rectAreaLTC1,Xe.ltc_2.value=ne.state.rectAreaLTC2,Xe.pointLights.value=ne.state.point,Xe.pointLightShadows.value=ne.state.pointShadow,Xe.hemisphereLights.value=ne.state.hemi,Xe.sunShadowMatrix.value=ne.state.sunShadowMatrix,Xe.sunShadowCascade.value=ne.state.sunShadowCascade,Xe.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Xe.spotLightMatrix.value=ne.state.spotLightMatrix,Xe.spotLightMap.value=ne.state.spotLightMap,Xe.pointShadowMatrix.value=ne.state.pointShadowMatrix),te.numLightProbeGrids=Qs(E.state.lightProbeGridArray),te.currentProgram=yt,te.uniformsList=null,yt}function pf(b,q,re,te,ne){const Ie=Be.get(b),We=Ie.currentProgram.id+","+te+","+ne;let Le=Ie.programVariants.get(We);return Le===void 0?(Le=Ur(b,q,re),Ie.programVariants.set(We,Le)):(Ie.currentProgram=Le,Ie.uniformsList=null,Ie.outputColorSpace=te,Ie.toneMapping=ne),Le}function zl(b){if(b.uniformsList===null){const q=b.currentProgram.getUniforms();b.uniformsList=ou.seqWithValue(q.seq,b.uniforms)}return b.uniformsList}function ca(b,q){const re=Be.get(b);re.outputColorSpace=q.outputColorSpace,re.batching=q.batching,re.batchingColor=q.batchingColor,re.instancing=q.instancing,re.instancingColor=q.instancingColor,re.instancingMorph=q.instancingMorph,re.skinning=q.skinning,re.morphTargets=q.morphTargets,re.morphNormals=q.morphNormals,re.morphColors=q.morphColors,re.morphTargetsCount=q.morphTargetsCount,re.numClippingPlanes=q.numClippingPlanes,re.numIntersection=q.numClipIntersection,re.vertexAlphas=q.vertexAlphas,re.vertexTangents=q.vertexTangents,re.toneMapping=q.toneMapping}function ua(b,q,re,te,ne){q.isScene!==!0&&(q=ve),Je.resetTextureUnits();const Ie=q.fog,We=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?q.environment:null,Le=$===null?A.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:bt.workingColorSpace,ze=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,$e=P.get(te.envMap||We,ze),pt=te.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,yt=!!re.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Xe=!!re.morphAttributes.position,St=!!re.morphAttributes.normal,qt=!!re.morphAttributes.color;let Ot=Tr;te.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ot=A.toneMapping);const At=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,cn=At!==void 0?At.length:0,qe=Be.get(te),En=E.state.lights;if(Ne===!0&&(_e===!0||b!==G)){const tt=b===G&&te.id===B;ae.setState(te,b,tt)}let V=!1,pe=!1;te.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==En.state.version||ne.isBatchedMesh&&qe.batching===!1||!ne.isBatchedMesh&&qe.batching===!0||ne.isBatchedMesh&&qe.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&qe.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&qe.instancing===!1||!ne.isInstancedMesh&&qe.instancing===!0||ne.isSkinnedMesh&&qe.skinning===!1||!ne.isSkinnedMesh&&qe.skinning===!0||ne.isInstancedMesh&&qe.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&qe.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&qe.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&qe.instancingMorph===!1&&ne.morphTexture!==null||qe.envMap!==$e||te.fog===!0&&qe.fog!==Ie||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==ae.numPlanes||qe.numIntersection!==ae.numIntersection)||qe.vertexAlphas!==pt||qe.vertexTangents!==yt||qe.morphTargets!==Xe||qe.morphNormals!==St||qe.morphColors!==qt||qe.morphTargetsCount!==cn||qe.numLightProbeGrids!==Qs(E.state.lightProbeGridArray)?V=!0:(qe.outputColorSpace!==Le||qe.toneMapping!==Ot)&&(pe=!0):(V=!0,qe.__version=te.version);let Te=qe.currentProgram;(V===!0||pe===!0)&&(Te=pe===!0?pf(te,q,ne,Le,Ot):Ur(te,q,ne),H&&te.isNodeMaterial&&H.onUpdateProgram(te,Te,qe));let Pe=!1,et=!1,vt=!1;const je=Te.getUniforms(),_t=qe.uniforms;if(Ce.useProgram(Te.program)&&(Pe=!0,et=!0,vt=!0),te.id!==B&&(B=te.id,et=!0),Pe||G!==b){Ce.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),je.setValue(W,"projectionMatrix",b.projectionMatrix),je.setValue(W,"viewMatrix",b.matrixWorldInverse);const Et=je.map.cameraPosition;Et!==void 0&&Et.setValue(W,De.setFromMatrixPosition(b.matrixWorld)),wt.logarithmicDepthBuffer&&je.setValue(W,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&je.setValue(W,"isOrthographic",b.isOrthographicCamera===!0),G!==b&&(G=b,et=!0,vt=!0)}if(qe.needsLights&&(En.state.sunShadowMap.length>0&&je.setValue(W,"sunShadowMap",En.state.sunShadowMap,Je),En.state.directionalShadowMap.length>0&&je.setValue(W,"directionalShadowMap",En.state.directionalShadowMap,Je),En.state.spotShadowMap.length>0&&je.setValue(W,"spotShadowMap",En.state.spotShadowMap,Je),En.state.pointShadowMap.length>0&&je.setValue(W,"pointShadowMap",En.state.pointShadowMap,Je)),ne.isSkinnedMesh){je.setOptional(W,ne,"bindMatrix"),je.setOptional(W,ne,"bindMatrixInverse");const tt=ne.skeleton;tt&&(tt.boneTexture===null&&tt.computeBoneTexture(),je.setValue(W,"boneTexture",tt.boneTexture,Je))}ne.isBatchedMesh&&(je.setOptional(W,ne,"batchingTexture"),je.setValue(W,"batchingTexture",ne._matricesTexture,Je),je.setOptional(W,ne,"batchingIdTexture"),je.setValue(W,"batchingIdTexture",ne._indirectTexture,Je),je.setOptional(W,ne,"batchingColorTexture"),ne._colorsTexture!==null&&je.setValue(W,"batchingColorTexture",ne._colorsTexture,Je));const Wt=re.morphAttributes;if((Wt.position!==void 0||Wt.normal!==void 0||Wt.color!==void 0)&&Q.update(ne,re,Te),(et||qe.receiveShadow!==ne.receiveShadow)&&(qe.receiveShadow=ne.receiveShadow,je.setValue(W,"receiveShadow",ne.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&q.environment!==null&&(_t.envMapIntensity.value=q.environmentIntensity),_t.dfgLUT!==void 0&&(_t.dfgLUT.value=UA()),et){if(je.setValue(W,"toneMappingExposure",A.toneMappingExposure),qe.needsLights&&mf(_t,vt),Ie&&te.fog===!0&&Ee.refreshFogUniforms(_t,Ie),Ee.refreshMaterialUniforms(_t,te,oe,me,E.state.transmissionRenderTarget[b.id]),qe.needsLights&&qe.numLightProbeGrids>0){const tt=x;let Et=0;for(const un of E.state.lightProbeGridArray)un.texture!==null&&(tt.textures[Et]=un.texture,tt.min[Et]=un.boundingBox.min,tt.max[Et]=un.boundingBox.max,tt.resolution[Et]=un.resolution,Et++);for(const un in tt)tt[un].length=Et;_t.probesSH.value=tt.textures,_t.probesMin.value=tt.min,_t.probesMax.value=tt.max,_t.probesResolution.value=tt.resolution}ou.upload(W,zl(qe),_t,Je)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(ou.upload(W,zl(qe),_t,Je),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&je.setValue(W,"center",ne.center),je.setValue(W,"modelViewMatrix",ne.modelViewMatrix),je.setValue(W,"normalMatrix",ne.normalMatrix),je.setValue(W,"modelMatrix",ne.matrixWorld),te.uniformsGroups!==void 0){const tt=te.uniformsGroups;for(let Et=0,un=tt.length;Et<un;Et++){const xs=tt[Et];j.update(xs,Te),j.bind(xs,Te)}}return Te}function mf(b,q){b.ambientLightColor.needsUpdate=q,b.lightProbe.needsUpdate=q,b.sunLights.needsUpdate=q,b.sunLightShadows.needsUpdate=q,b.directionalLights.needsUpdate=q,b.directionalLightShadows.needsUpdate=q,b.pointLights.needsUpdate=q,b.pointLightShadows.needsUpdate=q,b.spotLights.needsUpdate=q,b.spotLightShadows.needsUpdate=q,b.rectAreaLights.needsUpdate=q,b.hemisphereLights.needsUpdate=q}function gf(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(b,q,re){const te=Be.get(b);te.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),Be.get(b.texture).__webglTexture=q,Be.get(b.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:re,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,q){const re=Be.get(b);re.__webglFramebuffer=q,re.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(b,q=0,re=0){$=b,X=q,z=re;let te=null,ne=!1,Ie=!1;if(b){const Le=Be.get(b);if(Le.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer(W.FRAMEBUFFER,Le.__webglFramebuffer),Y.copy(b.viewport),ie.copy(b.scissor),xe=b.scissorTest,Ce.viewport(Y),Ce.scissor(ie),Ce.setScissorTest(xe),B=-1;return}else if(Le.__webglFramebuffer===void 0)Je.setupRenderTarget(b);else if(Le.__hasExternalTextures)Je.rebindTextures(b,Be.get(b.texture).__webglTexture,Be.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const pt=b.depthTexture;if(Le.__boundDepthTexture!==pt){if(pt!==null&&Be.has(pt)&&(b.width!==pt.image.width||b.height!==pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(b)}}const ze=b.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ie=!0);const $e=Be.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray($e[q])?te=$e[q][re]:te=$e[q],ne=!0):b.samples>0&&Je.useMultisampledRTT(b)===!1?te=Be.get(b).__webglMultisampledFramebuffer:Array.isArray($e)?te=$e[re]:te=$e,Y.copy(b.viewport),ie.copy(b.scissor),xe=b.scissorTest}else Y.copy(Fe).multiplyScalar(oe).floor(),ie.copy(ht).multiplyScalar(oe).floor(),xe=st;if(re!==0&&(te=F),Ce.bindFramebuffer(W.FRAMEBUFFER,te)&&Ce.drawBuffers(b,te),Ce.viewport(Y),Ce.scissor(ie),Ce.setScissorTest(xe),ne){const Le=Be.get(b.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+q,Le.__webglTexture,re)}else if(Ie){const Le=q;for(let ze=0;ze<b.textures.length;ze++){const $e=Be.get(b.textures[ze]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+ze,$e.__webglTexture,re,Le)}}else if(b!==null&&re!==0){const Le=Be.get(b.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Le.__webglTexture,re)}B=-1};function kl(b){const q=Be.get(b);return(q.__readFormat!==b.format||q.__readType!==b.type)&&(q.__readFormat=b.format,q.__readType=b.type,q.__formatReadable=wt.textureFormatReadable(b.format),q.__typeReadable=wt.textureTypeReadable(b.type)),q}this.readRenderTargetPixels=function(b,q,re,te,ne,Ie,We,Le=0){if(!(b&&b.isWebGLRenderTarget)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Be.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&We!==void 0&&(ze=ze[We],Array.isArray(ze)&&(ze=ze[0])),ze){Ce.bindFramebuffer(W.FRAMEBUFFER,ze);try{const $e=b.textures[Le],pt=$e.format,yt=$e.type;b.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Le);const Xe=kl($e);if(Xe.__formatReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=b.width-te&&re>=0&&re<=b.height-ne&&W.readPixels(q,re,te,ne,ge.convert(pt),ge.convert(yt),Ie)}finally{const $e=$!==null?Be.get($).__webglFramebuffer:null;Ce.bindFramebuffer(W.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(b,q,re,te,ne,Ie,We,Le=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Be.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&We!==void 0&&(ze=ze[We],Array.isArray(ze)&&(ze=ze[0])),ze)if(q>=0&&q<=b.width-te&&re>=0&&re<=b.height-ne){Ce.bindFramebuffer(W.FRAMEBUFFER,ze);const $e=b.textures[Le],pt=$e.format,yt=$e.type;b.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Le);const Xe=kl($e);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const St=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,St),W.bufferData(W.PIXEL_PACK_BUFFER,Ie.byteLength,W.STREAM_READ),W.readPixels(q,re,te,ne,ge.convert(pt),ge.convert(yt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);const qt=$!==null?Be.get($).__webglFramebuffer:null;Ce.bindFramebuffer(W.FRAMEBUFFER,qt);const Ot=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await QS(W,Ot,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,St),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ie),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(St),W.deleteSync(Ot),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,q=null,re=0){const te=Math.pow(2,-re),ne=Math.floor(b.image.width*te),Ie=Math.floor(b.image.height*te),We=q!==null?q.x:0,Le=q!==null?q.y:0;Je.setTexture2D(b,0),W.copyTexSubImage2D(W.TEXTURE_2D,re,0,0,We,Le,ne,Ie),Ce.unbindTexture()},this.copyTextureToTexture=function(b,q,re=null,te=null,ne=0,Ie=0){let We,Le,ze,$e,pt,yt,Xe,St,qt;const Ot=b.isCompressedTexture?b.mipmaps[Ie]:b.image;if(re!==null)We=re.max.x-re.min.x,Le=re.max.y-re.min.y,ze=re.isBox3?re.max.z-re.min.z:1,$e=re.min.x,pt=re.min.y,yt=re.isBox3?re.min.z:0;else{const je=Math.pow(2,-ne);We=Math.floor(Ot.width*je),Le=Math.floor(Ot.height*je),b.isDataArrayTexture?ze=Ot.depth:b.isData3DTexture?ze=Math.floor(Ot.depth*je):ze=1,$e=0,pt=0,yt=0}te!==null?(Xe=te.x,St=te.y,qt=te.z):(Xe=0,St=0,qt=0);const At=ge.convert(q.format),cn=ge.convert(q.type);let qe;q.isData3DTexture?(Je.setTexture3D(q,0),qe=W.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Je.setTexture2DArray(q,0),qe=W.TEXTURE_2D_ARRAY):(Je.setTexture2D(q,0),qe=W.TEXTURE_2D),Ce.activeTexture(W.TEXTURE0),Ce.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,q.flipY),Ce.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Ce.pixelStorei(W.UNPACK_ALIGNMENT,q.unpackAlignment);const En=Ce.getParameter(W.UNPACK_ROW_LENGTH),V=Ce.getParameter(W.UNPACK_IMAGE_HEIGHT),pe=Ce.getParameter(W.UNPACK_SKIP_PIXELS),Te=Ce.getParameter(W.UNPACK_SKIP_ROWS),Pe=Ce.getParameter(W.UNPACK_SKIP_IMAGES);Ce.pixelStorei(W.UNPACK_ROW_LENGTH,Ot.width),Ce.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ot.height),Ce.pixelStorei(W.UNPACK_SKIP_PIXELS,$e),Ce.pixelStorei(W.UNPACK_SKIP_ROWS,pt),Ce.pixelStorei(W.UNPACK_SKIP_IMAGES,yt);const et=b.isDataArrayTexture||b.isData3DTexture,vt=q.isDataArrayTexture||q.isData3DTexture;if(b.isDepthTexture){const je=Be.get(b),_t=Be.get(q),Wt=Be.get(je.__renderTarget),tt=Be.get(_t.__renderTarget);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,Wt.__webglFramebuffer),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let Et=0;Et<ze;Et++)et&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Be.get(b).__webglTexture,ne,yt+Et),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Be.get(q).__webglTexture,Ie,qt+Et)),W.blitFramebuffer($e,pt,$e+We,pt+Le,Xe,St,Xe+We,St+Le,W.DEPTH_BUFFER_BIT,W.NEAREST);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(ne!==0||b.isRenderTargetTexture||Be.has(b)){const je=Be.get(b),_t=Be.get(q);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,C),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,N);for(let Wt=0;Wt<ze;Wt++)et?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,je.__webglTexture,ne,yt+Wt):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,je.__webglTexture,ne),vt?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,_t.__webglTexture,Ie,qt+Wt):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,_t.__webglTexture,Ie),ne!==0?W.blitFramebuffer($e,pt,$e+We,pt+Le,Xe,St,Xe+We,St+Le,W.COLOR_BUFFER_BIT,W.NEAREST):vt?W.copyTexSubImage3D(qe,Ie,Xe,St,qt+Wt,$e,pt,We,Le):W.copyTexSubImage2D(qe,Ie,Xe,St,$e,pt,We,Le);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else vt?b.isDataTexture||b.isData3DTexture?W.texSubImage3D(qe,Ie,Xe,St,qt,We,Le,ze,At,cn,Ot.data):q.isCompressedArrayTexture?W.compressedTexSubImage3D(qe,Ie,Xe,St,qt,We,Le,ze,At,Ot.data):W.texSubImage3D(qe,Ie,Xe,St,qt,We,Le,ze,At,cn,Ot):b.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Ie,Xe,St,We,Le,At,cn,Ot.data):b.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Ie,Xe,St,Ot.width,Ot.height,At,Ot.data):W.texSubImage2D(W.TEXTURE_2D,Ie,Xe,St,We,Le,At,cn,Ot);Ce.pixelStorei(W.UNPACK_ROW_LENGTH,En),Ce.pixelStorei(W.UNPACK_IMAGE_HEIGHT,V),Ce.pixelStorei(W.UNPACK_SKIP_PIXELS,pe),Ce.pixelStorei(W.UNPACK_SKIP_ROWS,Te),Ce.pixelStorei(W.UNPACK_SKIP_IMAGES,Pe),Ie===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&W.generateMipmap(qe),Ce.unbindTexture()},this.initRenderTarget=function(b){Be.get(b).__webglFramebuffer===void 0&&Je.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Je.setTextureCube(b,0):b.isData3DTexture?Je.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Je.setTexture2DArray(b,0):Je.setTexture2D(b,0),Ce.unbindTexture()},this.resetState=function(){X=0,z=0,$=null,Ce.reset(),U.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),n.unpackColorSpace=bt._getUnpackColorSpace()}}const au={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class aa{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const OA=new O0(-1,1,1,-1,0,1);class zA extends Vt{constructor(){super(),this.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ct([0,2,0,0,2,0],2))}}const kA=new zA;class k0{constructor(e){this._mesh=new Ve(kA,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,OA)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Px extends aa{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof Mn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=El.clone(e.uniforms),this.material=new Mn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new k0(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class cv extends aa{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class BA extends aa{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class GA{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new Ze);this._width=i.width,this._height=i.height,n=new qn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Yn}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Px(au),this.copyPass.material.blending=zs,this.timer=new Gw}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}cv!==void 0&&(o instanceof cv?i=!0:o instanceof BA&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new Ze);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class HA extends aa{constructor(e,n,i=null,r=null,s=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Oe}render(e,n,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const VA={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Oe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ea extends aa{constructor(e,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Ze(e.x,e.y):new Ze(256,256),this.clearColor=new Oe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new qn(s,o,{type:Yn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new qn(s,o,{type:Yn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new qn(s,o,{type:Yn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}const a=VA;this.highPassUniforms=El.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Mn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ze(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=El.clone(au.uniforms),this.blendMaterial=new Mn({uniforms:this.copyUniforms,vertexShader:au.vertexShader,fragmentShader:au.fragmentShader,premultipliedAlpha:!0,blending:qo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Oe,this._oldClearAlpha=1,this._basic=new ps,this._fsQuad=new k0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Ze(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,n,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=ea.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ea.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const n=[],i=e/3;for(let o=0;o<e;o++)n.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=n[o],l=o+1<e?n[o+1]:0,c=a+l;r.push((o*a+(o+1)*l)/c),s.push(c)}return new Mn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ze(.5,.5)},direction:{value:new Ze(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Mn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}ea.BlurDirectionX=new Ze(1,0);ea.BlurDirectionY=new Ze(0,1);const Pc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class WA extends aa{constructor(){super(),this.isOutputPass=!0,this.uniforms=El.clone(Pc.uniforms),this.material=new gx({name:Pc.name,uniforms:this.uniforms,vertexShader:Pc.vertexShader,fragmentShader:Pc.fragmentShader}),this._fsQuad=new k0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},bt.getTransfer(this._outputColorSpace)===Ut&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===g0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===v0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===_0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===lf?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===M0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===y0?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===x0&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const ta=[{name:"Titanium White",short:"white",r:.96,g:.95,b:.91,strength:1.1},{name:"Cadmium Yellow",short:"yellow",r:.96,g:.76,b:.11,strength:1},{name:"Yellow Ochre",short:"ochre",r:.79,g:.53,b:.18,strength:1},{name:"Alizarin Crimson",short:"crimson",r:.68,g:.13,b:.22,strength:1},{name:"Van Dyke Brown",short:"brown",r:.34,g:.21,b:.13,strength:.8},{name:"Sap Green",short:"green",r:.27,g:.46,b:.17,strength:1},{name:"Phthalo Blue",short:"blue",r:.11,g:.3,b:.6,strength:.9},{name:"Midnight Black",short:"black",r:.11,g:.12,b:.17,strength:.55}],XA=t=>Math.pow(t,2.2),YA=t=>Math.pow(Math.max(0,t),1/2.2);function qA(t){let e=0;const n=[0,0,0],i=[0,0,0];if(t.forEach((s,o)=>{if(s<=0)return;const a=ta[o],l=s*a.strength;e+=l,[a.r,a.g,a.b].forEach((c,u)=>{const h=XA(c);n[u]+=h*l,i[u]+=Math.log(h+.012)*l})}),e<=0)return{...pp};const r=[0,1,2].map(s=>YA(n[s]/e*.4+(Math.exp(i[s]/e)-.012)*.6));return{r:r[0],g:r[1],b:r[2]}}const pp={r:.8,g:.84,b:.84};function Lx(t){const e=Math.max(t.r,t.g,t.b),n=Math.min(t.r,t.g,t.b),i=(e+n)/2,r=e-n;if(r<1e-4)return{h:0,s:0,l:i};const s=r/(1-Math.abs(2*i-1));let o=0;return e===t.r?o=(t.g-t.b)/r%6:e===t.g?o=(t.b-t.r)/r+2:o=(t.r-t.g)/r+4,o*=60,{h:o<0?o+360:o,s,l:i}}function uv(t){const{h:e,s:n,l:i}=Lx(t);return i>.86?"Snow white":i<.15?"Deep midnight":n<.14?i>.6?"Morning mist":"Storm grey":e<14||e>=342?i>.62?"Dusk rose":i>.3?"Barn red":"Old mahogany":e<34?i>.62?"Peach":i>.32?"Autumn orange":"Warm bark":e<46?i>.62?"Soft wheat":i>.32?"Honey":"Umber":e<64?i>.68?"Butter":i>.3?"Sunny yellow":"Olive":e<105?i>.55?"Spring leaf":i>.27?"Meadow green":"Deep moss":e<165?i>.5?"Soft sage":"Evergreen":e<200?i>.5?"Lake mist":"Blue spruce":e<250?i>.55?"Summer sky":i>.25?"Mountain blue":"Night blue":e<300?i>.5?"Lilac":"Plum":i>.5?"Wild rose":"Berry"}const vi=(t,e=1,n=1)=>`rgba(${Math.round(Math.min(1,t.r*n)*255)}, ${Math.round(Math.min(1,t.g*n)*255)}, ${Math.round(Math.min(1,t.b*n)*255)}, ${e})`,Rn=(t,e,n)=>({r:t.r+(e.r-t.r)*n,g:t.g+(e.g-t.g)*n,b:t.b+(e.b-t.b)*n}),nn=(t,e,n)=>{const i=Math.min(1,Math.max(0,(n-t)/(e-t)));return i*i*(3-2*i)},dn={x:-12,d:90,rx:38,rd:23,level:-8.45},Ys=(t,e)=>{const n=Math.atan2(-e-dn.d,t-dn.x),i=1+.09*Math.sin(n*3+1)+.05*Math.sin(n*5);return Math.hypot((t-dn.x)/dn.rx,(-e-dn.d)/dn.rd)/i},$A=(t,e)=>Math.sin(t*.061+e*.023)*Math.cos(e*.048-t*.019)+.45*Math.sin(t*.13-e*.09+1.7);function ln(t,e){const n=-e,i=Math.abs(t);let r=-.45-2.3*nn(5,17,n)-4.1*nn(14,58,n)-1.1*nn(50,88,n);r+=$A(t,n)*(.45*nn(9,24,n)+5*nn(125,260,n)),r+=21*nn(125,330,n)+9*nn(38,150,i)*nn(-10,60,n),r+=(Math.sin(t*.021+.6)+Math.sin(t*.047))*5*nn(170,320,n),r+=3.5*nn(9,40,-n);const s=Ys(t,e);if(s<1.5){const o=dn.level+.35;r+=(o-r)*nn(1.5,1.06,s),r-=1.8*nn(1.06,.8,s)}return r}const Xt={x:-.2,y:1.6,z:-.7},ri={wide:1.2,low:-.3,tall:.8},mp=["tree","cloud","mountain","cabin","flowers"];function KA(t){const{h:e,s:n,l:i}=Lx(t);return i>.74||n<.16&&i>.5?"birch":e>66&&e<285||i<.2||n<.16?"spruce":"maple"}function ZA(t,e){let n=-9,i=300,r=8;for(let s=8;s<335;s+=.35+s*.022){const o=(ln(Xt.x+t*s,Xt.z-s)-Xt.y)/s;if(o>=e){let a=r,l=s;for(let c=0;c<8;c+=1){const u=(a+l)/2;(ln(Xt.x+t*u,Xt.z-u)-Xt.y)/u>=e?l=u:a=u}return l}o>n&&(n=o,i=s),r=s}return i}function ff(t){const e=(t.u-.5)*ri.wide,n=ri.low+t.v*ri.tall,i=KA(t.colour);if(t.kind==="mountain"){const h=Math.min(.4,Math.max(.12,n)),d=390+h*260,m=h*d+Xt.y;return{x:Xt.x+e*d,y:0,z:Xt.z-d,d,tall:m,wide:m*(.95+t.size*.75),species:i,afloat:!1}}if(t.kind==="cloud"){const h=Math.max(.15,n),d=330+t.seed%7*6;return{x:Xt.x+e*d,y:Xt.y+h*d,z:Xt.z-d,d,tall:d*(.075+t.size*.11),wide:d*(.15+t.size*.22),species:i,afloat:!1}}const r=Math.max(13,ZA(e,n)),s=Xt.x+e*r,o=Xt.z-r,a=Ys(s,o)<1.02,l=a?dn.level+.12:ln(s,o),c=Math.min(2.6,Math.max(.72,Math.pow(r/36,.5)));if(t.kind==="cabin"){const h=(3.4+t.size*2.4)*c;return{x:s,y:l,z:o,d:r,tall:h,wide:h*1.35,species:i,afloat:a}}if(t.kind==="flowers"){const h=(1.8+t.size*2.6)*c;return{x:s,y:l,z:o,d:r,tall:.55*c*(.8+t.size*.5),wide:h,species:i,afloat:a}}const u=(4.6+t.size*6.2)*c*(i==="spruce"?1.12:.92);return{x:s,y:l,z:o,d:r,tall:u,wide:u*(i==="spruce"?.5:i==="maple"?.86:.56),species:i,afloat:a}}function Qn(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function $n(t,e,n,i,r){const s=new Float32Array(t*t),o=Qn(r);let a=.5,l=0,c=e,u=n;for(let h=0;h<i;h+=1){const d=new Float32Array(c*u);for(let m=0;m<d.length;m+=1)d[m]=o();for(let m=0;m<t;m+=1){const v=m/t*u,_=Math.floor(v)%u,g=(_+1)%u;let f=v-Math.floor(v);f=f*f*(3-2*f);for(let p=0;p<t;p+=1){const M=p/t*c,x=Math.floor(M)%c,w=(x+1)%c;let E=M-Math.floor(M);E=E*E*(3-2*E);const y=d[_*c+x],S=d[_*c+w],L=d[g*c+x],A=d[g*c+w];s[m*t+p]+=a*(y+(S-y)*E+(L-y)*f+(y-S-L+A)*E*f)}}l+=a,a*=.5,c*=2,u*=2}for(let h=0;h<s.length;h+=1)s[h]/=l;return s}function Pi(t){return t.getContext("2d")}function df(t,e,n=!0){const i=new Dl(t);return e&&(i.wrapS=Ml,i.wrapT=Ml),n&&(i.colorSpace=Kt),i.anisotropy=8,i}function Nr(t,e,n,i=!0){const r=t.canvas2d(e,e),s=Pi(r),o=s.createImageData(e,e);for(let a=0;a<e;a+=1)for(let l=0;l<e;l+=1){const c=a*e+l,u=n(l,a,c);o.data[c*4]=u[0],o.data[c*4+1]=u[1],o.data[c*4+2]=u[2],o.data[c*4+3]=255}return s.putImageData(o,0,0),df(r,!0,i)}const hf=(t,e,n,i=1)=>[(t[0]+(e[0]-t[0])*n)*i,(t[1]+(e[1]-t[1])*n)*i,(t[2]+(e[2]-t[2])*n)*i];function cs(t,e,n,i,r=9){const o=$n(512,1,5,3,e),a=$n(512,5,90,3,e+5),l=$n(512,3,4,3,e+9);return Nr(t,512,(c,u,h)=>{const d=.5+.5*Math.sin(u/512*Math.PI*2*r+o[h]*7),m=Math.min(1,Math.pow(d,3)*.36+(1-a[h])*.62);return hf(n,i,m,.8+l[h]*.4)})}function QA(t,e,n,i,r=6){const o=$n(512,4,80,3,e),a=$n(512,1,6,3,e+3),l=Qn(e+7),c=Array.from({length:r},()=>.8+l()*.34),u=Array.from({length:r},()=>Math.floor(l()*512));return Nr(t,512,(h,d,m)=>{const v=Math.floor(d/512*r),_=d/512*r-v,g=_<.03||_>.975||Math.abs(h-u[v])<2,f=Math.pow(.5+.5*Math.sin(_*9+a[m]*8+v*2.4),3);return hf(n,i,Math.min(1,f*.3+(1-o[m])*.6),g?.3:c[v])})}function Ix(t,e){const r=Qn(e),s=Array.from({length:6*6},()=>[r(),r(),r()]),o=$n(512,12,12,4,e+2);return Nr(t,512,(a,l,c)=>{const u=a/512*6,h=l/512*6;let d=9,m=9,v=0;for(let f=-1;f<=1;f+=1)for(let p=-1;p<=1;p+=1){const M=Math.floor(u)+p,x=Math.floor(h)+f,w=s[(x+6)%6*6+(M+6)%6],E=Math.hypot(M+.15+w[0]*.7-u,(x+.15+w[1]*.7-h)*1.25);E<d?(m=d,d=E,v=w[2]):E<m&&(m=E)}const _=Math.min(1,(m-d)/.16),g=v>.6?[150,140,128]:v>.3?[124,119,116]:[140,122,104];return hf([62,56,50],g,_*_*(3-2*_),.68+o[c]*.6)})}function ja(t,e){const i=$n(512,5,5,5,e),r=$n(512,70,70,2,e+4);return Nr(t,512,(s,o,a)=>{const l=.62+i[a]*.24+(r[a]-.5)*.6;return[255*l,255*l*.99,240*l]})}function la(t,e){const i=$n(256,14,14,3,e),r=$n(256,60,60,2,e+4);return Nr(t,256,(s,o,a)=>{const l=Math.min(1,.5+Math.pow(i[a],1.4)*.6+(r[a]-.4)*.55);return[255*l,255*l,248*l]})}function JA(t,e){const i=$n(256,4,4,3,e),r=$n(256,80,80,1,e+1);return Nr(t,256,(s,o,a)=>{const l=.95+(r[a]-.5)*.04,c=(i[a]-.5)*.12;return[255*Math.min(1,l+c*.3),255*(l-c),255*(l-c)]})}function Dx(t,e){const i=$n(512,60,6,3,e),r=Qn(e),s=Array.from({length:80},()=>.7+r()*.5);return Nr(t,512,(o,a,l)=>{const c=Math.floor(a/512*8),u=a/512*8-c,h=o/512*10+c%2*.5,d=Math.floor(h)%10,m=h-Math.floor(h)<.05||u<.08;return hf([112,84,62],[66,50,40],1-i[l],(m?.4:s[c*10+d])*(.75+u*.35))})}function B0(t,e,n=64){const r=$n(256,5,5,4,e);return Nr(t,256,(s,o,a)=>{const l=Math.sin(s/256*Math.PI*2*n),c=Math.sin(o/256*Math.PI*2*n),u=.72+.1*l*c+.06*l+(r[a]-.5)*.34;return[255*u,255*u,255*u]})}function jA(t,e){const i=$n(256,6,18,4,e);return Nr(t,256,(r,s,o)=>{const a=i[s*256+(r+1)%256]-i[o],l=i[(s+1)%256*256+r]-i[o];return[128+a*900,128+l*900,235]},!1)}function eb(t){const n=t.canvas2d(512,512),i=Pi(n),r=["#5b2f2a","#8d3f33","#d9b46f","#35554f","#e3d2ac","#8d3f33","#35554f","#c98f4c","#5b2f2a","#e3d2ac","#8d3f33"];r.forEach((o,a)=>{i.fillStyle=o,i.beginPath(),i.arc(512/2,512/2,512/2*(1-a/r.length),0,Math.PI*2),i.fill()});const s=Qn(41);for(let o=0;o<5200;o+=1){const a=Math.sqrt(s())*512*.495,l=s()*Math.PI*2,c=512/2+Math.cos(l)*a,u=512/2+Math.sin(l)*a;i.strokeStyle=s()>.5?"rgba(255, 240, 210, 0.13)":"rgba(20, 10, 6, 0.2)",i.lineWidth=2,i.beginPath(),i.moveTo(c,u),i.lineTo(c+Math.cos(l+1.1)*9,u+Math.sin(l+1.1)*9),i.stroke()}return df(n,!1)}function tb(t,e){const n=t.canvas2d(512,256),i=Pi(n),r=Qn(e),s=Array.from({length:6},(a,l)=>({x:105+l*60+r()*24,h:(74+r()*62)*(1-Math.abs(l-2.5)*.17)}));for(let a=0;a<420;a+=1){const l=s[Math.floor(r()*s.length)],c=r(),u=11+r()*25*(1-c*.4),h=l.x+(r()-.5)*82*(1-c*.6),d=184-c*l.h-r()*8,m=Math.floor(212+Math.min(1,c*1.25)*43),v=i.createRadialGradient(h-u*.2,d-u*.3,0,h,d,u);v.addColorStop(0,`rgba(${m}, ${m}, ${Math.min(255,m+8)}, 0.5)`),v.addColorStop(.55,`rgba(${m}, ${m}, ${Math.min(255,m+8)}, 0.24)`),v.addColorStop(1,`rgba(${m}, ${m}, ${Math.min(255,m+8)}, 0)`),i.fillStyle=v,i.fillRect(h-u,d-u,u*2,u*2)}i.globalCompositeOperation="destination-out";const o=i.createLinearGradient(0,172,0,212);return o.addColorStop(0,"rgba(0, 0, 0, 0)"),o.addColorStop(1,"rgba(0, 0, 0, 1)"),i.fillStyle=o,i.fillRect(0,172,512,84),df(n,!1)}function nb(t){const e=new I0,n=new ut(20,24,12),i=new Float32Array(n.attributes.position.count*3);for(let l=0;l<n.attributes.position.count;l+=1){const c=Math.min(1,Math.max(0,n.attributes.position.getY(l)/40+.5)),u=c>.5;i[l*3]=u?.55-(c-.5)*.5:.2+c*.3,i[l*3+1]=u?.66-(c-.5)*.4:.15+c*.35,i[l*3+2]=u?.78:.08+c*.4}n.setAttribute("color",new Dt(i,3)),e.add(new Ve(n,new ps({side:zn,vertexColors:!0})));const r=new ps;r.color.setRGB(7,6,4.5);const s=new Ve(new ut(2.4,12,8),r);s.position.set(7,11,-9),e.add(s);const o=new Tl(t.renderer),a=o.fromScene(e,.04).texture;return o.dispose(),a}const ib=12,rb=13,sb=1.35;function ob(t,e,n,i){const r=la(t,77),s=new dt({color:12158019,roughness:.42,bumpMap:r,bumpScale:.3,emissive:3809288,emissiveIntensity:.25}),o=new dt({color:6242342,roughness:.95,bumpMap:r,bumpScale:1}),a=new ut(.016,14,10).scale(1,1.3,1),l=new ut(.0175,14,6,0,Math.PI*2,0,1.4),c=new at(.0022,.0028,.01,6),u=()=>{const _=new Lt,g=new Ve(a,s),f=new Ve(l,o);f.position.y=.005;const p=new Ve(c,o);return p.position.y=.025,_.add(g,f,p),_},h=[];for(let _=0;_<rb;_+=1){const g=_*2.4,f=.022*Math.sqrt(_),p=u();p.position.set(i.x+Math.cos(g)*f,.845+(.03-f*.25),i.z+Math.sin(g)*f),p.rotation.set(.8*Math.sin(g),g,.6*Math.cos(g)),p.visible=!1,e.add(p),h.push(p)}const d=[];let m=4;const v=_=>{e.remove(_.group),d.splice(d.indexOf(_),1)};return{model:u,bowl(_){h.forEach((g,f)=>{g.visible=f<_})},get lying(){return d.length},update(_,g,f,p){let M=null;if(m-=_*p,m<=0&&(m=6+Math.random()*5,f.length>0&&d.length<ib)){const x=f[Math.floor(Math.random()*f.length)];for(let w=0;w<6&&!M;w+=1){const E=Math.random()*Math.PI*2,y=.9+x.wide*(.25+Math.random()*.3),S=x.x+Math.cos(E)*y,L=x.z+Math.sin(E)*y;if(Ys(S,L)<1.15||L>-7)continue;const A=ln(S,L),D=u();D.scale.setScalar(3),D.position.set(S,A+.04,L),D.rotation.set(1.3,Math.random()*6,0),e.add(D),d.push({group:D,x:S,y:A,z:L,age:0,glint:Math.random()}),M=new O(S,A,L)}}for(const x of d){x.age+=_;const w=Math.min(1,x.age/.7),E=w<1?(1-w*w)*3.2:0,y=x.age>.7&&x.age<1.1?Math.sin((x.age-.7)/.4*Math.PI)*.12:0;x.group.position.y=x.y+.04+E+y,x.glint-=_,x.glint<=0&&(x.glint=.55+Math.random()*.4,n.add({x:x.x+(Math.random()-.5)*.2,y:x.y+.15,z:x.z+(Math.random()-.5)*.2,vy:.45,life:1.4,size:.09,grow:-.04,r:2.4,g:1.7,b:.6,alpha:.75,wander:.2})),x.group.rotation.y+=_*.4*Math.sin(g+x.x)}return M},gather(_,g){const f=[];for(const p of d.slice())p.age<.8||Math.hypot(p.x-_,p.z-g)>sb||(f.push(new O(p.x,p.y,p.z)),v(p));return f},nearest(_,g){let f=null,p=1/0;for(const M of d){const x=Math.hypot(M.x-_,M.z-g);x<p&&(p=x,f=M)}return f?new O(f.x,f.y,f.z):null},clear(){for(const _ of d.slice())v(_);m=4}}}const Gu=.00165;function ab(){gt.fog_pars_vertex=`#ifdef USE_FOG
    varying float vFogDepth;
    varying float vFogRise;
  #endif`,gt.fog_vertex=`#ifdef USE_FOG
    vFogDepth = - mvPosition.z;
    vFogRise = dot(viewMatrix[1].xyz, mvPosition.xyz) + cameraPosition.y;
  #endif`,gt.fog_pars_fragment=`#ifdef USE_FOG
    uniform vec3 fogColor;
    varying float vFogDepth;
    varying float vFogRise;
    #ifdef FOG_EXP2
      uniform float fogDensity;
    #else
      uniform float fogNear;
      uniform float fogFar;
    #endif
  #endif`,gt.fog_fragment=`#ifdef USE_FOG
    #ifdef FOG_EXP2
      float mistOnly = max(0.0, fogDensity - ${Gu.toFixed(5)});
      float lowness = mix(0.05, 1.0, 1.0 - smoothstep(-5.0, 26.0, vFogRise));
      float thickness = min(fogDensity, ${Gu.toFixed(5)}) + mistOnly * lowness;
      float fogFactor = 1.0 - exp( - thickness * thickness * vFogDepth * vFogDepth );
    #else
      float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
    #endif
    gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
  #endif`}const Nx=`
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) { vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }`;function lb(t,e,n){const i=new Dt(new Float32Array(n*4*3),3);i.setUsage(ix);const r=new Float32Array(n*4*3),s=[];for(let c=0;c<n;c+=1){const u=c/n;r.set([0,0,u,0,1,u,1,0,u,1,1,u],c*12),s.push(c*4,c*4+1,c*4+2,c*4+1,c*4+3,c*4+2)}const o=new Vt;o.setAttribute("position",i),o.setAttribute("along",new Dt(r,3)),o.setIndex(s);const a={uColour:{value:new Oe},uStrength:{value:0},uTime:{value:0}},l=new Ve(o,new Mn({uniforms:a,transparent:!0,depthWrite:!1,side:hn,blending:qo,vertexShader:"attribute vec3 along; varying vec3 vAlong; void main() { vAlong = along; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColour; uniform float uStrength; uniform float uTime; varying vec3 vAlong; ${Nx}
      void main() {
        float dust = 0.55 + 0.75 * noise(vec2(vAlong.x * 5.0 - uTime * 0.05, vAlong.y * 3.0 + vAlong.z * 23.0 + uTime * 0.03));
        float edge = smoothstep(0.0, 0.12, vAlong.y) * smoothstep(1.0, 0.88, vAlong.y);
        float a = uStrength * dust * edge * pow(1.0 - vAlong.x, 1.4);
        gl_FragColor = vec4(uColour * a, 1.0);
      }`}));return l.frustumCulled=!1,l.renderOrder=4,t.add(l),{update(c,u,h,d){const v=Math.min(1,Math.max(0,-u.z-.12)*2.2)*(1-d)*.0125;if(l.visible=v>.001,!l.visible)return;a.uStrength.value=v,a.uColour.value.copy(h.sun),a.uTime.value=c;const _=Math.min(6.5,2.6/Math.max(.12,u.y));for(let g=0;g<n;g+=1){const f=e.x0+.1+(g+.5)/n*(e.x1-e.x0-.2);for(let p=0;p<4;p+=1){const M=p>1?_:0,x=p%2===0?e.y0:e.y1;i.setXYZ(g*4+p,f-u.x*M,x-u.y*M,-3.75-u.z*M)}}i.needsUpdate=!0}}}function cb(t,e,n,i){const r={uTime:{value:0},uStrength:{value:1}},s=new Mn({uniforms:r,transparent:!0,depthWrite:!1,side:hn,blending:qo,vertexShader:"varying vec2 vUv; varying float vSheet; void main() { vUv = uv; vSheet = position.z * 40.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uTime; uniform float uStrength; varying vec2 vUv; varying float vSheet; ${Nx}
      void main() {
        vec2 p = vec2((vUv.x - 0.5) * 2.0, vUv.y);
        float t = uTime * 1.9 + vSheet;
        float curl = noise(vec2(p.x * 3.0 + vSheet, p.y * 2.4 - t)) * 0.65 + noise(vec2(p.x * 7.0 - vSheet, p.y * 5.0 - t * 1.8)) * 0.35;
        // Several tongues side by side, each leaning and stretching on its own.
        float tongues = 0.55 + 0.45 * sin(p.x * 8.0 + vSheet * 2.0 + sin(t * 0.7 + p.y * 3.0) * 0.9);
        float tall = (1.0 - p.x * p.x) * (0.4 + 0.6 * tongues) * (0.75 + 0.5 * curl) * uStrength;
        float body = smoothstep(0.0, 0.42, tall - p.y - (0.5 - curl) * 0.55 * p.y);
        float heat = body * (1.0 - p.y * 0.8);
        vec3 c = mix(vec3(1.3, 0.16, 0.02), vec3(2.6, 1.15, 0.22), smoothstep(0.15, 0.75, heat));
        c = mix(c, vec3(3.0, 2.3, 1.1), smoothstep(0.7, 1.0, heat) * 0.7);
        gl_FragColor = vec4(c * body * smoothstep(0.0, 0.05, p.y) * 0.62, 1.0);
      }`});for(let o=0;o<3;o+=1){const a=new Ve(new Zi(.86-o*.08,.72,1,1).translate(0,.36,(o-1)*.09),s);a.position.set(e,n,i),a.renderOrder=3,t.add(a)}return{update(o,a){r.uTime.value=o,r.uStrength.value=a}}}const Li=960,mi=640;function ub(t){const i=[],r=[];for(let c=0;c<100;c+=1)for(let u=0;u<150;u+=1){const h=((u+.5)/150-.5)*ri.wide,d=ri.low+(1-(c+.5)/100)*ri.tall;let m=-1;if(d<.13){for(let v=8;v<335;v+=.8+v*.035)if((ln(Xt.x+h*v,Xt.z-v)-Xt.y)/v>=d){m=v;break}}if(r.push(m>0),m<0){const v=Math.min(1,Math.max(0,d/.5));i.push(Rn({r:.97,g:.91,b:.8},{r:.62,g:.77,b:.88},Math.pow(v,.8)))}else Ys(Xt.x+h*m,Xt.z-m)<1?i.push({r:.62,g:.78,b:.86}):i.push(Rn({r:.72,g:.76,b:.5},{r:.7,g:.78,b:.79},Math.pow(Math.min(1,m/300),.6)))}const s={sky:t.canvas2d(Li,mi),land:t.canvas2d(Li,mi)},o=Qn(77),a=Pi(s.sky);a.fillStyle="#e9e7da",a.fillRect(0,0,Li,mi);const l=Pi(s.land);for(const c of[0,1]){const u=c===0?a:l;u.lineCap="round";for(const[h,d,m]of[[900,74,26],[1900,38,11],[3600,18,6]])for(let v=0;v<h;v+=1){const _=Math.floor(o()*150),g=Math.floor(o()*100),f=g*150+_;if(c===1&&!r[f]||c===0&&r[f]&&o()>.2||c===1&&m>7&&g>2&&!r[f-150*(m>12?3:1)])continue;const p=c===0?-.25+o()*.5:-.12+o()*.24,M=(_+o())/150*Li,x=(g+o())/100*mi;u.strokeStyle=vi(i[f],c===0?.4:.8,.95+o()*.1),u.lineWidth=m*(.6+o()*.7),u.beginPath(),u.moveTo(M-Math.cos(p)*d*.5,x-Math.sin(p)*d*.5),u.lineTo(M+Math.cos(p)*d*.5,x+Math.sin(p)*d*.5),u.stroke()}}return s}const Ir=Li/ri.wide,us={r:1,g:.99,b:.95},na={r:.12,g:.14,b:.24};function Ai(t,e,n,i,r,s,o,a=0){t.strokeStyle=e,t.lineWidth=Math.max(.8,n),t.beginPath(),t.moveTo(i,r),t.quadraticCurveTo((i+s)/2,(r+o)/2+a,s,o),t.stroke()}function fb(t,e,n,i,r,s){const o=n.tall/n.d*Ir,a=n.wide/n.d*Ir/2,l=e.colour;if(n.species==="spruce"){Ai(t,"rgba(66, 48, 36, 0.95)",o*.035,i,r,i,r-o*.9);const m=Math.round(Math.min(17,Math.max(6,o/9)));for(let v=0;v<=m;v+=1){const _=v/m,g=r-o*(1-_*.88),f=a*(.06+.94*Math.pow(_,.9));for(let p=0;p<9;p+=1){const M=p%2===0?1:-1,x=f*(.55+s()*.5),w=M>0?s()*.3:0,E=w>0?Rn(l,us,w):Rn(l,na,.12+s()*.38);Ai(t,vi(E,.9),o*.022+.8,i+M*f*.06,g+s()*3,i+M*x,g+x*.34+s()*4,-x*.12)}}return}const c=n.species==="birch",u=c?"rgba(236, 232, 222, 0.98)":"rgba(92, 64, 46, 0.98)",h=(s()-.5)*a*.3;if(Ai(t,u,o*(c?.045:.065),i,r,i+h,r-o*.62),Ai(t,u,o*.026,i+h*.5,r-o*.36,i+a*.5,r-o*.68),Ai(t,u,o*.026,i+h*.4,r-o*.3,i-a*.5,r-o*.62),c)for(let m=0;m<6;m+=1)Ai(t,"rgba(50, 46, 44, 0.8)",1.2,i-o*.016,r-o*(.08+m*.08),i+o*.012,r-o*(.085+m*.08));const d=Math.round(Math.min(230,70+o*.8));for(let m=0;m<d;m+=1){const v=s()*Math.PI*2,_=Math.sqrt(s()),g=Math.cos(v)*_*a,f=Math.sin(v)*_*o*.34,p=g/a*.35-f/(o*.34)*.6,M=m/d,x=p*M>.05?Rn(l,us,Math.min(.45,p*M*.7)):Rn(l,na,Math.min(.5,(1-M)*.4+Math.max(0,-p)*.25)),w=o*.035+s()*3;Ai(t,vi(x,.85),o*.03+1,i+h+g,r-o*.66+f,i+h+g+w*Math.cos(v),r-o*.66+f+w*.6)}}function db(t,e,n,i,r,s){const o=n.wide/n.d*Ir,a=n.tall/n.d*Ir;for(let l=0;l<110;l+=1){const c=s(),u=(s()+s()-1)*o*.5*(1-c*.35),h=a*.32-c*a*.85*(1-Math.abs(u/o)*1.3),d=o*(.045+s()*.075),m=Rn(Rn(e.colour,{r:.6,g:.68,b:.78},(1-c)*.4),us,c*.45),v=t.createRadialGradient(i+u,r+h,0,i+u,r+h,d);v.addColorStop(0,vi(m,.52)),v.addColorStop(.6,vi(m,.24)),v.addColorStop(1,vi(m,0)),t.fillStyle=v,t.fillRect(i+u-d,r+h-d,d*2,d*2)}}function hb(t,e,n,i,r){const s=mi*(1-((n.tall-Xt.y)/n.d-ri.low)/ri.tall),o=mi*(1-(.02-ri.low)/ri.tall),a=n.wide/n.d*Ir,l=o-s,c=_=>{const g=[];for(let f=1;f<=9;f+=1){const p=f/9;g.push([i+_*a*Math.pow(p,1.12)+(r()-.5)*a*.05,s+l*p+(r()-.5)*l*.05])}return g},u=c(-1),h=c(1),d=[[i,s]];for(let _=1;_<=8;_+=1)d.push([i+Math.sin(_*1.9+e.seed)*a*.07+a*.03*_,s+l*_/8]);const m=(_,g)=>{t.fillStyle=g,t.beginPath(),t.moveTo(i,s);for(const[f,p]of _)t.lineTo(f,p);for(let f=d.length-1;f>=0;f-=1)t.lineTo(d[f][0],d[f][1]);t.closePath(),t.fill()};m(u,vi(Rn(e.colour,na,.36))),m(h,vi(Rn(e.colour,us,.12)));for(let _=0;_<130;_+=1){const g=Math.pow(r(),.8)*.96,f=r()>.42?1:-1,p=d[Math.min(8,Math.floor(g*8))][0]+f*r()*.83*a*Math.pow(g,1.12),M=s+l*g+2,x=l*(.05+r()*.11),w=g<.32+r()*.34,E=w?f>0?us:{r:.72,g:.8,b:.92}:Rn(e.colour,f>0?us:na,r()*.38);Ai(t,vi(E,w?.88:.45),2+r()*l*.022,p,M,p+f*x*.62,M+x)}const v=t.createLinearGradient(0,o-l*.42,0,o);v.addColorStop(0,"rgba(236, 232, 220, 0)"),v.addColorStop(1,"rgba(236, 232, 220, 0.75)"),t.fillStyle=v,t.beginPath(),t.moveTo(i-a*.62,o-l*.42),t.lineTo(i+a*.62,o-l*.42),t.lineTo(i+a,o+12),t.lineTo(i-a,o+12),t.fill()}function pb(t,e,n,i,r,s){const o=n.tall/n.d*Ir,a=n.wide/n.d*Ir,l=o*.5,c=a*.38,u=i-a/2;for(let h=0;h<9;h+=1){const d=r-l*(h+.5)/9;Ai(t,`rgba(${Math.round(118+s()*24)}, ${Math.round(82+s()*18)}, 54, 1)`,l/8,u,d,u+c,d),Ai(t,`rgba(${Math.round(150+s()*26)}, ${Math.round(108+s()*20)}, 70, 1)`,l/8,u+c,d,u+a,d)}t.fillStyle="#6e4a33",t.beginPath(),t.moveTo(u,r-l),t.lineTo(u+c/2,r-o),t.lineTo(u+c,r-l),t.fill(),t.fillStyle="#8b8178",t.fillRect(u+a*.7,r-o*1.16,a*.09,o*.4),t.fillStyle=vi(e.colour),t.beginPath(),t.moveTo(u+c/2,r-o),t.lineTo(u+c+a*.03,r-l*.94),t.lineTo(u+a*1.05,r-l*.94),t.lineTo(u+a-c*.42,r-o),t.fill();for(let h=0;h<14;h+=1){const d=s(),m=u+c*.6+s()*a*.55+d*c*.3;Ai(t,vi(Rn(e.colour,s()>.5?us:na,.3),.7),Math.max(1,o*.02),m,r-o+d*o*.4,m+a*.05,r-o+d*o*.4+o*.08)}t.fillStyle="#3b2a20",t.fillRect(u+c*.34,r-l*.66,c*.3,l*.66),t.fillStyle="#ffd98a",t.fillRect(u+c+a*.18,r-l*.66,a*.12,l*.3),t.fillRect(u+c+a*.38,r-l*.66,a*.12,l*.3)}function mb(t,e,n,i,r,s){const o=n.wide/n.d*Ir,a=n.tall/n.d*Ir;for(let l=0;l<46;l+=1){const c=i+(s()+s()-1)*o*.5,u=r+(s()-.5)*o*.16,h=a*(.5+s()*.6);Ai(t,"rgba(84, 118, 58, 0.75)",1.2,c,u,c+(s()-.5)*3,u-h),t.fillStyle=vi(Rn(e.colour,s()>.35?us:na,s()*.32),.95),t.beginPath(),t.ellipse(c,u-h,1.5+o*.018,1.2+o*.014,s()*3,0,Math.PI*2),t.fill()}}const fv=t=>t.kind==="cloud"||t.kind==="mountain";function Ux(t,e){const n=e.map(i=>({dab:i,place:ff(i)})).sort((i,r)=>r.place.d-i.place.d);return[{wash:t.sky},...n.filter(i=>fv(i.dab)),{wash:t.land},...n.filter(i=>!fv(i.dab))]}function lu(t,e){t.save(),t.scale(t.canvas.width/Li,t.canvas.height/mi),t.lineCap="round",t.lineJoin="round";for(const n of e){if("wash"in n){t.drawImage(n.wash,0,0,Li,mi);continue}const{dab:i,place:r}=n,s=((r.x-Xt.x)/r.d/ri.wide+.5)*Li,o=mi*(1-((r.y-Xt.y)/r.d-ri.low)/ri.tall),a=Qn(i.seed*131+7);i.kind==="tree"?fb(t,i,r,s,o,a):i.kind==="cloud"?db(t,i,r,s,o,a):i.kind==="mountain"?hb(t,i,r,s,a):i.kind==="cabin"?pb(t,i,r,s,o,a):mb(t,i,r,s,o,a)}t.restore()}const gb=(t,e,n)=>lu(Pi(t),Ux(e,n));function vb(t,e,n){const i=t.canvas2d(Li,mi),r=t.canvas2d(Li,mi);return{begin(s,o){const a=Ux(n,[...s,o]),l=a.findIndex(c=>"dab"in c&&c.dab===o);lu(Pi(i),a.slice(0,l)),Pi(r).clearRect(0,0,Li,mi),lu(Pi(r),a.slice(l+1))},draw(s){const o=Pi(e);o.drawImage(i,0,0,e.width,e.height),lu(o,[{dab:s,place:ff(s)}]),o.drawImage(r,0,0,e.width,e.height)}}}const Fx="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",ho=t=>Fx.charAt(Math.max(0,Math.min(63,Math.round(t)))),Md=6,yd=20,_b=t=>t.map(e=>ho(mp.indexOf(e.kind)*8+Math.round(e.size*7))+ho(e.u*63)+ho(e.v*63)+ho(e.colour.r*63)+ho(e.colour.g*63)+ho(e.colour.b*63)).join("");function xb(t){const e=[];for(let n=0;n+Md<=t.length;n+=Md){const i=[0,1,2,3,4,5].map(s=>Fx.indexOf(t.charAt(n+s))),r=Math.floor(i[0]/8);i.some(s=>s<0)||r>=mp.length||e.push({kind:mp[r],size:i[0]%8/7,u:i[1]/63,v:i[2]/63,colour:{r:i[3]/63,g:i[4]/63,b:i[5]/63},seed:n/Md+1})}return e}const gp=3,vp=4;function G0(t){const e=t.store.get("days");return typeof e=="number"&&Number.isFinite(e)?Math.max(0,Math.floor(e)):0}function Mb(t,e){const n=G0(t),i=n%gp,r=e.slice(-yd*vp);for(let s=0;s<vp;s+=1)t.store.set(`wall${i}${s}`,_b(r.slice(s*yd,(s+1)*yd)));t.store.set("days",n+1)}function yb(t){const e=G0(t),n=[];for(let i=1;i<=Math.min(gp,e);i+=1){const r=(e-i)%gp,s=[];for(let o=0;o<vp;o+=1){const a=t.store.get(`wall${r}${o}`);typeof a=="string"&&s.push(...xb(a))}n.push(s)}return n}const el=t=>t.map(([e,n,i,r,s,o,a],l)=>({kind:e,u:n,v:i,size:r,colour:{r:s,g:o,b:a},seed:l*3+2})),Sb=()=>el([["mountain",.66,.8,.7,.4,.45,.58],["mountain",.42,.63,.5,.45,.46,.56],["cloud",.3,.86,.6,.97,.92,.88],["cloud",.86,.9,.3,.97,.88,.84],["tree",.16,.1,.8,.2,.38,.2],["tree",.27,.19,.5,.25,.44,.22],["tree",.07,.17,.5,.2,.36,.24],["tree",.86,.12,.7,.86,.5,.16],["tree",.76,.2,.4,.9,.62,.2],["tree",.95,.2,.6,.24,.4,.2],["tree",.6,.24,.3,.88,.86,.72],["cabin",.48,.17,.4,.6,.22,.2],["flowers",.36,.08,.6,.86,.4,.56],["flowers",.62,.07,.5,.95,.78,.25]]),wb=()=>[el([["cloud",.3,.9,.7,.96,.9,.86],["mountain",.52,.84,1,.38,.44,.6],["mountain",.2,.62,.6,.44,.48,.6],["tree",.1,.12,.9,.16,.32,.22],["tree",.2,.2,.5,.2,.38,.24],["tree",.9,.14,.8,.16,.3,.24],["tree",.78,.22,.4,.22,.4,.26],["tree",.68,.25,.2,.22,.4,.3]]),el([["cloud",.7,.86,.9,.98,.82,.7],["cloud",.3,.92,.4,.98,.86,.76],["cabin",.62,.15,.9,.5,.24,.2],["tree",.16,.12,1,.86,.46,.14],["tree",.3,.2,.5,.92,.66,.2],["tree",.86,.16,.8,.8,.34,.16],["tree",.94,.22,.5,.9,.86,.72],["flowers",.4,.07,.8,.94,.8,.3]]),el([["cloud",.5,.88,.8,.86,.88,.94],["mountain",.76,.7,.8,.5,.46,.58],["mountain",.3,.6,.7,.46,.46,.6],["tree",.5,.24,.3,.9,.9,.82],["tree",.42,.14,.8,.92,.9,.8],["tree",.56,.1,.9,.9,.88,.78],["flowers",.2,.08,.7,.7,.56,.86],["flowers",.8,.09,.8,.86,.5,.66]])],Eb=()=>el([["cloud",.62,.84,.8,.96,.8,.76],["cloud",.24,.9,.4,.96,.86,.8],["mountain",.36,.76,.8,.46,.42,.55],["mountain",.7,.6,.6,.4,.42,.55],["tree",.82,.24,.5,.2,.34,.3],["tree",.9,.2,.7,.18,.32,.24],["tree",.7,.25,.3,.24,.4,.3],["cabin",.3,.2,.7,.42,.28,.2],["tree",.12,.12,.9,.18,.34,.18],["tree",.2,.17,.6,.22,.4,.2],["tree",.94,.08,1,.14,.28,.2],["flowers",.5,.08,.8,.9,.72,.3],["flowers",.7,.05,.6,.8,.3,.34]]),Tb=146.83,As=t=>Tb*Math.pow(2,t/12),dv=[[0,7,12,16,19],[-3,4,9,12,16],[-7,0,5,9,14],[-5,2,7,11,14]],po=[12,14,16,19,21,24,26,28],ot=-99,hv=[[16,ot,14,12,ot,ot,7,ot,9,12,ot,ot],[9,ot,12,14,ot,16,ot,ot,14,ot,12,ot],[19,ot,16,14,ot,12,14,ot,ot,9,ot,ot],[14,ot,16,ot,12,ot,9,7,ot,ot,ot,ot],[12,14,16,ot,19,ot,21,ot,19,16,ot,ot],[21,ot,19,ot,16,14,ot,ot,12,ot,14,ot],[16,ot,ot,19,ot,16,14,ot,12,ot,9,ot],[7,ot,9,12,ot,ot,14,ot,12,ot,ot,ot]],Lc=.6;function Ab(t){const{ctx:e}=t.audio,n=e.createGain();n.gain.value=2.3;const i=e.createDynamicsCompressor();i.threshold.value=-16,i.knee.value=14,i.ratio.value=3,i.attack.value=.008,i.release.value=.3,n.connect(i).connect(t.audio.out);const r=e.createBuffer(2,Math.floor(e.sampleRate*2.4),e.sampleRate);for(let F=0;F<2;F+=1){const C=r.getChannelData(F);for(let N=0;N<C.length;N+=1)C[N]=(Math.random()*2-1)*Math.pow(1-N/C.length,3.4)}const s=e.createConvolver();s.buffer=r;const o=e.createGain();o.gain.value=.26,s.connect(o).connect(n);const a=e.createBuffer(1,e.sampleRate*3,e.sampleRate),l=a.getChannelData(0);for(let F=0;F<l.length;F+=1)l[F]=Math.random()*2-1;const c=(F,C,N)=>{const X=e.createBufferSource();X.buffer=a,X.loop=!0;const z=e.createBiquadFilter();z.type=F,z.frequency.value=C,z.Q.value=N;const $=e.createGain();return $.gain.value=0,X.connect(z).connect($).connect(n),X.start(),{gain:$,filter:z}},u=c("lowpass",420,.4),h=c("bandpass",2400,.5),d=c("lowpass",240,.6),m=c("bandpass",3200,.35),v=c("lowpass",900,.5),_=c("bandpass",3100,.8),g=(F,C,N,X,z="triangle",$=.6,B=1,G=0)=>{const Y=e.createOscillator();Y.type=z,Y.frequency.setValueAtTime(F,C),B!==1&&Y.frequency.exponentialRampToValueAtTime(F*B,C+N*.8);const ie=e.createGain();if(ie.gain.setValueAtTime(1e-4,C),ie.gain.exponentialRampToValueAtTime(X,C+Math.min(.012,N*.2)),ie.gain.exponentialRampToValueAtTime(1e-4,C+N),Y.connect(ie),G!==0){const xe=e.createStereoPanner();xe.pan.value=G,ie.connect(xe).connect(n)}else ie.connect(n);if($>0){const xe=e.createGain();xe.gain.value=$,ie.connect(xe).connect(s)}Y.start(C),Y.stop(C+N+.05)},f=(F,C,N)=>{g(As(F),C,2.6,N,"triangle",.8),g(As(F)*2.001,C,1.1,N*.32,"sine",.6),g(As(F)*3,C,.35,N*.13,"sine",.4)},p=(F,C,N)=>{const X=e.createBiquadFilter();X.type="lowpass",X.frequency.setValueAtTime(320,C),X.frequency.linearRampToValueAtTime(760,C+3.4),X.frequency.linearRampToValueAtTime(300,C+8.2);const z=e.createGain();z.gain.setValueAtTime(1e-4,C),z.gain.linearRampToValueAtTime(N,C+2.4),z.gain.linearRampToValueAtTime(1e-4,C+8.4),X.connect(z).connect(n),z.connect(s);for(const $ of[-5,6]){const B=e.createOscillator();B.type="sawtooth",B.frequency.value=As(F),B.detune.value=$,B.connect(X),B.start(C),B.stop(C+8.5)}},M=(F,C,N,X,z,$="bandpass",B=1)=>{const G=e.createBufferSource();G.buffer=a;const Y=e.createBiquadFilter();Y.type=$,Y.frequency.setValueAtTime(N,F),B!==1&&Y.frequency.exponentialRampToValueAtTime(N*B,F+C),Y.Q.value=X;const ie=e.createGain();ie.gain.setValueAtTime(1e-4,F),ie.gain.exponentialRampToValueAtTime(z,F+C*.15),ie.gain.exponentialRampToValueAtTime(1e-4,F+C),G.connect(Y).connect(ie),ie.connect(n),G.start(F,Math.random()*2,C+.05)};let x=0,w=1.5,E=0,y=0,S=3,L=1,A=.4,D=0,H=0;return{update(F,C){D+=F;const N=e.currentTime,X=.6+.4*Math.sin(D*.23)*Math.sin(D*.071+1);u.gain.gain.setTargetAtTime((.02+C.outside*.07)*X,N,.4),h.gain.gain.setTargetAtTime((.002+C.outside*.012)*X,N,.5),d.gain.gain.setTargetAtTime(.012+C.fire*.075,N,.3);const z=C.rain??0;if(m.gain.gain.setTargetAtTime(z*(.012+C.outside*.05),N,.6),v.gain.gain.setTargetAtTime(z*.05*(1-C.outside*.7),N,.6),_.gain.gain.setTargetAtTime(C.brush*(.03+.02*Math.sin(D*21)),N,.04),A-=F,A<=0&&(A=.06+Math.random()*.5,C.fire>.05&&M(N,.03+Math.random()*.03,1600+Math.random()*2600,2,.05*C.fire*Math.random())),w-=F,w<=0){w+=Lc*12,w<=0&&(w=Lc*12),x=(x+1)%dv.length;const B=dv[x],G=C.painted??0,Y=Math.max(0,(C.day-.78)/.22);B.slice(0,3).forEach((xe,k)=>{p(xe,N+k*.05,.009+G*.003),f(xe,N+k*.16,.034)});for(let xe=2;xe<12;xe+=1)Math.random()<.18+G*.5&&f(B[(xe*2+E)%B.length],N+(xe+xe%2*.04)*Lc,.013+G*.008);const ie=z>.15?.55:.25;Math.random()>ie&&hv[(x+Math.floor(E/4)%2*4)%hv.length].forEach((xe,k)=>{xe!==ot&&f(xe+(Y>.4?0:12),N+k*Lc+Math.random()*.025,.03+(k===0?.01:0)+Math.random()*.006)}),E+=1}y-=F,z>.06&&y<=0&&(y=.05+Math.random()*(.5-z*.35),g(1100+Math.random()*1500,N,.045,.006+Math.random()*.008,"sine",.35,1.5,Math.random()*1.6-.8));const $=Math.max(0,(C.day-.78)/.22);if(S-=F,S<=0&&(S=1.6+Math.random()*6,Math.random()>$)){const B=2300+Math.random()*1700,G=2+Math.floor(Math.random()*4),Y=Math.random()*1.6-.8;for(let ie=0;ie<G;ie+=1)g(B*(1+Math.random()*.12),N+ie*(.11+Math.random()*.05),.09,.007+C.outside*.012,"sine",.5,.8+Math.random()*.5,Y)}if(L-=F,L<=0&&(L=.75+Math.random()*.4,$>.1))for(let B=0;B<3;B+=1)g(4350,N+B*.055,.04,.006*$*(.5+C.outside),"sine",.2)},play(F,C=0){const N=e.currentTime;if(F==="dip")M(N,.16,900,1.4,.12,"lowpass",.5),f(po[C%po.length],N,.05);else if(F==="pick")M(N,.05,2200,2,.1),g(620,N,.08,.05,"triangle",.3);else if(F==="rinse")for(let X=0;X<6;X+=1)M(N+X*.13,.16,700+X%2*500,1.5,.12,"bandpass",1.6),g(500+Math.random()*500,N+X*.13,.07,.025,"sine",.3,1.8);else if(F==="shake")for(let X=0;X<9;X+=1)M(N+X*.085,.05,1300,1.2,.17),g(170,N+X*.085,.05,.08,"triangle",.2,.7);else if(F==="set")[0,2,4].forEach((X,z)=>f(po[(C+X)%po.length],N+z*.085,.05));else if(F==="big")g(As(-12),N,2.6,.13,"sine",.8),M(N,1.8,180,.6,.12,"lowpass",.5),[0,7,12,16].forEach((X,z)=>f(X,N+.2+z*.12,.05));else if(F==="chirp")for(let X=0;X<3;X+=1)g(1500+X*130,N+X*.1,.07,.04,"triangle",.4,1.35);else if(F==="crunch")for(let X=0;X<16;X+=1)M(N+X*.26+Math.random()*.05,.04,2700,1.6,.075);else F==="nut"?(g(880,N,.05,.06,"triangle",.3),g(1180,N+.05,.05,.05,"triangle",.3)):F==="step"?(H=1-H,M(N,.09,210+H*45,1,.16,"lowpass",.6)):F==="grass"?M(N,.15,1500+Math.random()*700,.7,.028):F==="creak"?(g(150,N,.5,.02,"sawtooth",.4,1.3),g(96,N,.3,.06,"sine",.3)):F==="voice"?[0,1,2].forEach(X=>g(As(-9+[0,2,-1][(X+C)%3]),N+X*.17,.2,.028,"sine",.5,.94)):F==="gather"?(M(N,.12,1800,.8,.05),[0,4,7].forEach((X,z)=>f(po[(C+X)%po.length]+12,N+z*.06,.04))):F==="drop"?(g(700,N,.04,.025,"triangle",.3),g(520,N+.14,.04,.018,"triangle",.3)):F==="plant"?(M(N,.35,260,.8,.08,"lowpass",.5),[0,5,9,12,17].forEach((X,z)=>f(X,N+.15+z*.1,.05))):F==="aim"?([12,16,19,24].forEach((X,z)=>f(X,N+z*.11,.06)),g(As(24),N+.44,1.4,.02,"sine",.5)):(M(N,.1,500,1,.2,"lowpass"),[0,4,7,12,16,19,24].forEach((X,z)=>f(X,N+.25+z*.16,.06)))}}}function Wn(t,e=!1){const n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),r=new Set(Object.keys(t[0].morphAttributes)),s={},o={},a=t[0].morphTargetsRelative,l=new Vt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<t.length;++u){const h=t[u];let d=0,m=0;if(n!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const v in h.attributes){if(!i.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+v+'" attribute exists among all geometries, or in none of them.'),null;s[v]===void 0&&(s[v]=[]),s[v].push(h.attributes[v]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const v in h.morphAttributes){if(!r.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[v].length!==t[0].morphAttributes[v].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+v+'" morph attribute.'),null;o[v]===void 0&&(o[v]=[]),o[v].push(h.morphAttributes[v]),m++}if(m!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let v;if(n)v=h.index.count;else if(h.attributes.position!==void 0)v=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,v,u),c+=v}}if(n){let u=0;const h=[];for(let d=0;d<t.length;++d){const m=t[d].index;for(let v=0;v<m.count;++v)h.push(m.getX(v)+u);u+=t[d].attributes.position.count}l.setIndex(h)}for(const u in s){const h=pv(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){const m=[];for(let _=0;_<o[u].length;++_)m.push(o[u][_][d]);const v=pv(m);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(v)}}}return l}function pv(t){let e,n,i,r=-1,s=0;for(let c=0;c<t.length;++c){const u=t[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=u.itemSize),n!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*n}const o=new e(s),a=new Dt(o,n,i);let l=0;for(let c=0;c<t.length;++c){const u=t[c];if(u.isInterleavedBufferAttribute){const h=l/n;for(let d=0,m=u.count;d<m;d++)for(let v=0;v<n;v++){const _=u.getComponent(d,v);a.setComponent(d+h,v,_)}}else o.set(u.array,l);l+=u.count*n}return r!==void 0&&(a.gpuType=r),a}function Ox(t,e){const n=t.canvas2d(128,128),i=Pi(n),r=i.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"rgba(0, 0, 0, 1)"),r.addColorStop(.45,"rgba(0, 0, 0, 0.72)"),r.addColorStop(.75,"rgba(0, 0, 0, 0.22)"),r.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=r,i.fillRect(0,0,128,128);const s=new Dl(n);return new ps({map:s,color:1313542,transparent:!0,opacity:e,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}function zx(t,e,n){const i=[],r=[],s=[],o=[],a=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]];e.forEach(([h,d,m,v,_,g],f)=>{const p=Math.cos(_),M=Math.sin(_);for(const[x,w]of a)i.push(h+x*m*p+w*v*M,n,d-x*m*M+w*v*p),r.push(x+.5,w+.5),s.push(1,1,1,g);o.push(f*4,f*4+2,f*4+1,f*4,f*4+3,f*4+2)});const l=new Vt;l.setAttribute("position",new Dt(new Float32Array(i),3)),l.setAttribute("uv",new Dt(new Float32Array(r),2)),l.setAttribute("color",new Dt(new Float32Array(s),4)),l.setIndex(o);const c=Ox(t,1);c.vertexColors=!0;const u=new Ve(l,c);return u.renderOrder=1,u}function bb(t,e,n){const i=new Mr(new Zi(1,1).rotateX(-Math.PI/2),Ox(t,.5),n);i.count=0,i.frustumCulled=!1,i.renderOrder=1,e.add(i);const r=new O(0,1,0),s=new O,o=new xi,a=new Nt;return{add(l,c,u){if(i.count>=n)return;const h=Math.max(.4,u*.4);s.set(ln(l-h,c)-ln(l+h,c),2*h,ln(l,c-h)-ln(l,c+h)).normalize(),o.setFromUnitVectors(r,s),a.compose(new O(l,ln(l,c)+.05,c),o,new O(u,1,u)),i.setMatrixAt(i.count,a),i.count+=1,i.instanceMatrix.needsUpdate=!0},clear(){i.count=0}}}function H0(t,e){const n=t.index?t.toNonIndexed():t,i=n.attributes.position,r=new Float32Array(i.count*3);for(let s=0;s<i.count;s+=1)r.fill(e(i.getX(s),i.getY(s),i.getZ(s)),s*3,s*3+3);return n.setAttribute("color",new Dt(r,3)),n}function Al(t,e=[]){const n=new Map;for(const i of t.children.slice()){if(!(i instanceof Ve)||e.includes(i))continue;const r=i.material,s=i.geometry;i.updateMatrix();const o=(s.index?s.toNonIndexed():s.clone()).applyMatrix4(i.matrix),a=n.get(r);a?a.push(o):n.set(r,[o]),t.remove(i)}for(const[i,r]of n){const s=new Ve(Wn(r),i);s.castShadow=!0,s.receiveShadow=!0,t.add(s)}}function V0(t){const e=new Float32Array(t.length*18),n=new Float32Array(t.length*18),i=new Float32Array(t.length*12),r=new Float32Array(t.length*18),s=new O,o=new O,a=[[0,0],[.45,.5],[1,0],[0,0],[1,0],[.45,-.5]];t.forEach((c,u)=>{s.crossVectors(c.along,c.out).normalize(),a.forEach(([h,d],m)=>{const v=u*6+m;o.copy(c.at).addScaledVector(c.along,h*c.long).addScaledVector(s,d*c.wide),e.set([o.x,o.y,o.z],v*3),n.set([c.out.x,c.out.y,c.out.z],v*3),i.set([u*.37+h*.2,u*.19+d*.2],v*2),r.fill(c.tone*(.82+h*.3),v*3,v*3+3)})});const l=new Vt;return l.setAttribute("position",new Dt(e,3)),l.setAttribute("normal",new Dt(n,3)),l.setAttribute("uv",new Dt(i,2)),l.setAttribute("color",new Dt(r,3)),l}function _p(t,e,n,i=0){const r=Qn(9),s=[];for(let o=0;o<t;o+=1){const a=o/(t-1),l=.26*Math.pow(1-a,.82)+.022,c=1.8/t*(1-a*.35),u=new Lr(l,c,e,n,!0),h=u.attributes.position,d=r()*3;for(let _=0;_<h.count;_+=1){const g=h.getX(_),f=h.getY(_),p=h.getZ(_),M=.5-f/c,x=Math.atan2(p,g),w=1+M*(.24*Math.sin(x*9+d)+.12*Math.sin(x*5+d*2));h.setXYZ(_,g*w,f-M*M*.045*(1+.6*Math.sin(x*9+d)),p*w)}const m=u.attributes.uv;for(let _=0;_<m.count;_+=1)m.setXY(_,m.getX(_)*5+o*.37,m.getY(_)*1.2);u.translate(0,.14+a*.78+c*.5,0);const v=[];for(let _=0;_<i;_+=1){const g=_%3===2,f=_/i*Math.PI*2*(g?2.03:1)+r()*.3,p=1+.24*Math.sin(f*9+d)+.12*Math.sin(f*5+d*2),M=g?.62:.93,x=l*M*(g?1:p),w=.14+a*.78+c*(1-M)-(g?0:.045*(1+.6*Math.sin(f*9+d))),E=new O(Math.cos(f)*.8,.6,Math.sin(f)*.8),y=new O(Math.cos(f),-.55-r()*.5,Math.sin(f)).normalize();v.push({at:new O(Math.cos(f)*x,w,Math.sin(f)*x),along:y,out:E,long:.035+l*.16*(.7+r()*.6),wide:.012+l*.09,tone:1.04+r()*.22})}u.computeVertexNormals(),s.push(H0(u,(_,g,f)=>.42+.62*Math.min(1,Math.hypot(_,f)/l)+g*.12)),v.length>0&&s.push(V0(v))}return Wn(s)}const mv=3.08,ba=5.38,Ra=.44,Tn={x0:-2.7,x1:2.7,y0:.76,y1:2.96},Fn={x0:3.2,x1:4.35,y1:2.24},Hu={wide:1.5,tall:1},di={x:3.4,z:.5,yaw:.647},Zr={x:-3.62,z:-2.72,yaw:.92},mo={x:2,y:.83,z:-3.7};function nt(t,e,n,i=.6){const r=new qi(t,e,n),s=r.attributes.uv,o=[[n,e],[n,e],[t,n],[t,n],[t,e],[t,e]];for(let a=0;a<s.count;a+=1){const[l,c]=o[Math.floor(a/4)],u=s.getX(a)*l*i,h=s.getY(a)*c*i;l>=c?s.setXY(a,u,h):s.setXY(a,h,u)}return r}function bs(t,e,n){const i=new at(e,e,t,12,1),r=i.attributes.uv;for(let s=0;s<r.count;s+=1)r.setXY(s,r.getY(s)*t*.32+n,r.getX(s)*.6+n*1.7);return i.rotateZ(Math.PI/2)}function Rb(t,e,n){const i=Qn(303),r=cs(t,1,[214,164,104],[138,90,52],5),s=QA(t,2,[176,126,82],[96,62,40],6),o=cs(t,3,[136,92,60],[66,42,28],6),a=cs(t,4,[226,192,142],[160,118,74],5),l=Ix(t,5),c=Dx(t,6),u=B0(t,7),h=la(t,10),d=(I,R,Q,K=16777215)=>new dt({map:I,bumpMap:I,bumpScale:R,roughness:Q,color:K,envMapIntensity:.5}),m={log:d(r,2,.86),floor:d(s,2,.6),dark:d(o,1.5,.8),pale:d(a,1,.82),stone:d(l,5,.9),roof:d(c,3,.9),white:d(u,1,.85,15788248),red:d(u,1,.8,10242612),green:d(u,1,.75,4155996),ochre:d(u,1,.75,13210954),blue:d(u,1,.75,4483215),leaf:d(h,2,.8,6262597),clay:d(u,1,.9,11561290),door:d(a,1.5,.7,11031612),wool:d(u,1.5,.95,14205850),soot:d(l,2,1,3814190),iron:d(u,.5,.5,3355706)},v=new Map,_=(I,R,Q,K,he,ge=0,U=0,j=0)=>{ge!==0&&R.rotateX(ge),j!==0&&R.rotateZ(j),U!==0&&R.rotateY(U),R.translate(Q,K,he);const ce=v.get(I);ce?ce.push(R):v.set(I,[R])},g=.28;for(let I=0;I<11;I+=1){const R=.14+I*g,Q=.158;let K=-5.35;const he=[];R>Tn.y0&&R<Tn.y1&&he.push([Tn.x0,Tn.x1]),R<Fn.y1&&he.push([Fn.x0,Fn.x1]);for(const[ge,U]of[...he,[5.35,0]])_("log",bs(ge-K,Q,i()),(ge+K)/2,R,-4),K=U;_("log",bs(10.7,Q,i()),0,R,4);for(const ge of[-5,5])_("log",bs(8.7,Q,i()),ge,R+.14,0,0,Math.PI/2)}for(const I of[-5,5])_("log",bs(8.7,.158,i()),I,0,0,0,Math.PI/2);for(let I=0;I<8;I+=1){const R=mv+.14+I*g,Q=(ba-.2-R)/Ra;if(Q<.3)break;for(const K of[-4,4])_("log",bs(Q*2,.158,i()),0,R,K)}_("floor",nt(10.1,.2,8.1,.45),0,-.1,0),_("floor",nt(10.6,.16,1.9,.45),0,-.09,-4.9);for(const I of[-5,-2.5,0,2.5,5])_("dark",nt(.2,.7,.2),I,-.45,-5.7);_("dark",nt(10.4,.5,8.4),0,-.42,0);const f=Math.atan(Ra);for(const I of[-1,1]){_("pale",nt(6.46,.06,10.4,.4),I*2.95,ba-2.95*Ra,-.6,0,0,-I*f),_("roof",nt(6.6,.1,10.7,.4),I*2.95,ba-2.95*Ra+.09,-.6,0,0,-I*f);for(let R=0;R<6;R+=1)_("dark",nt(6.2,.14,.12),I*2.8,ba-2.8*Ra-.1,-3.2+R*1.3,0,0,-I*f)}_("dark",nt(.2,.24,10.2),0,ba-.2,-.6);for(const I of[-1.9,1.6])_("dark",nt(9.7,.2,.2),0,mv-.02,I);const p=(Tn.x0+Tn.x1)/2,M=Tn.x1-Tn.x0,x=Tn.y1-Tn.y0;for(const I of[Tn.x0+.04,Tn.x1-.04])_("pale",nt(.12,x,.36),I,Tn.y0+x/2,-4);_("pale",nt(M+.2,.12,.36),p,Tn.y1,-4),_("pale",nt(M+.3,.07,.62),p,Tn.y0+.03,-3.86);for(const I of[-.98,.98])_("pale",nt(.045,x,.06),I,Tn.y0+x/2,-4.02);for(const I of[Fn.x0+.03,Fn.x1-.03])_("pale",nt(.1,Fn.y1,.36),I,Fn.y1/2,-4);_("pale",nt(Fn.x1-Fn.x0+.1,.12,.36),(Fn.x0+Fn.x1)/2,Fn.y1+.02,-4);for(let I=0;I<5;I+=1)_("door",nt(.184,2.1,.06,.7),Fn.x1+.42+(I-2)*.19*Math.cos(.35),1.08,-4.42+(I-2)*.19*Math.sin(.35),0,-.35);for(const I of[.45,1.7])_("dark",nt(.9,.12,.05),Fn.x1+.4,I,-4.37,0,-.35);for(const I of[-.82,.82])_("stone",nt(.62,1.2,.86),I,.6,3.6);_("stone",nt(2.26,4.7,.8),0,3.5,3.64),_("stone",nt(2.6,.12,1.5),0,.06,3.1),_("stone",nt(1.5,1.7,.9),0,6,3.7),_("soot",nt(1.04,1.2,.1),0,.7,3.8);for(const I of[-.5,.5])_("soot",nt(.03,1.1,.66),I,.62,3.5);_("dark",nt(2.5,.13,.4),0,1.34,3.12);for(let I=0;I<4;I+=1)_("dark",bs(.7,.055,i()),(I-1.5)*.04,.17+I%2*.09,3.5+I*.08,0,.3-I*.2);for(let I=0;I<11;I+=1)_("dark",bs(.5,.065,i()),1.65+I%4*.14+(I>3?.07:0),.08+Math.floor(I/4)*.125,3.45,0,Math.PI/2);for(const[I,R,Q]of[[-1,"clay",.22],[1.02,"green",.18]])_(R,new at(.07,.055,Q,14),I,1.4+Q/2,3.12);const w=new dt({color:3149832,map:l,emissive:16734744,emissiveIntensity:1.6,roughness:1}),E=new Ve(new ut(.34,14,6).scale(1,.22,.5),w);E.position.set(0,.14,3.55),e.add(E);const y=cb(e,0,.17,3.52),S=(I,R,Q)=>{_("dark",nt(Q,.05,.72,1),I,.775,R);for(const K of[-1,1])for(const he of[-1,1])_("dark",nt(.06,.76,.06),I+K*(Q/2-.08),.38,R+he*.29);_("dark",nt(Q-.1,.04,.6),I,.24,R)};S(.34,-1.82,1.06),S(1.46,-1.82,.98);for(let I=0;I<6;I+=1){const R=["red","blue","ochre","white","green","iron"][I];_(R,new at(.05,.05,.13,14),-.02+I*.13,.325,-1.8+I%2*.1)}_("wool",nt(.34,.012,.26,3),1.02+.12,.807,-1.56,0,.3);const L=new Lt;L.position.set(.34,.92,-1.78),L.rotation.x=.42;const A=new Ve(new at(.5,.5,.018,48).scale(1,1,.64),m.pale);A.castShadow=!0,A.receiveShadow=!0,L.add(A),e.add(L),L.updateMatrixWorld(!0);const D=new ut(.052,20,12),H=D.attributes.position;for(let I=0;I<H.count;I+=1){const R=H.getX(I),Q=H.getY(I),K=H.getZ(I),he=Math.atan2(K,R),ge=1+.16*Math.sin(he*3+Q*60)+.06*Math.sin(he*7);H.setXYZ(I,R*ge,Math.max(0,Q)*.62+(Q>.044?.014:0),K*ge)}D.computeVertexNormals();const F=ta.map((I,R)=>{const Q=Math.PI*(.97-R/(ta.length-1)*.94),K=new dt({map:u,roughness:.28,envMapIntensity:.8});K.color.setRGB(I.r,I.g,I.b,Kt);const he=new Ve(D,K);return he.position.set(Math.cos(Q)*.41,.008,.06-Math.sin(Q)*.27),he.rotation.y=R*1.3,L.add(he),L.localToWorld(he.position.clone())}),C=new dt({map:u,roughness:.25,envMapIntensity:.8,color:14206884}),N=new Ve(D.clone().scale(2.3,.35,1.5),C);N.position.set(0,.008,.12),L.add(N),_("pale",nt(.82,.07,.12,1),1.46,.835,-2.02);const X=n().map((I,R)=>(I.group.position.set(1.46+(R-2)*.16,1.17,-2.02),I.group.rotation.set(Math.PI+.06,R*.9,(R-2)*.04),I.group.scale.setScalar(1.05),e.add(I.group),{model:I,at:new O(1.46+(R-2)*.16,1.08,-2.02)})),z=new O(1.24,.88,-1.66),$=new Ve(new at(.085,.078,.18,24,1,!0),new dt({color:15267576,bumpMap:h,bumpScale:.04,transparent:!0,opacity:.24,roughness:.04,metalness:.1,envMapIntensity:2,side:hn,depthWrite:!1}));$.position.set(z.x,.895,z.z),$.renderOrder=2;const B=new dt({color:12573924,bumpMap:h,bumpScale:.08,transparent:!0,opacity:.5,roughness:.12,envMapIntensity:.7}),G=new Ve(new at(.078,.074,.12,24),B);G.position.set(z.x,.862,z.z);const Y=new Ve(new xr(.085,.0035,8,32).rotateX(Math.PI/2),$.material);Y.position.set(z.x,.985,z.z),e.add(G,$,Y);const ie=new O(1.72,.86,-1.64);_("clay",new Ul([[1e-4,0],[.07,.004],[.115,.05],[.125,.075],[.112,.072],[.06,.022],[1e-4,.02]].map(([I,R])=>new Ze(I,R)),24),ie.x,.8,ie.z);const xe=(I,R,Q,K,he)=>{const ge=Math.sin(Q),U=Math.cos(Q),j=(rt,Mt)=>[I+rt*U+Mt*ge,R-rt*ge+Mt*U];for(const rt of[-1,1]){const[Mt,Ft]=j(rt*.3,-.06);_("pale",nt(.05,he,.035),Mt,he/2,Ft,-.05,Q,-rt*.09)}const[ce,Z]=j(0,-.42);_("pale",nt(.05,he*.93,.035),ce,he*.45,Z,.34,Q);const[Me,Ge]=j(0,.03);_("pale",nt(1,.045,.1),Me,K,Ge,0,Q);const[Se,Qe]=j(0,-.05);_("pale",nt(.6,.05,.03),Se,he*.8,Qe,0,Q)},k=new O(-1.32,1.42,-2.2),ee=.24;xe(k.x-.012,k.z-.05,ee,.89,2.05);const de=new O(-4.22,1.42,-1.86),me=1.32;xe(de.x-.05,de.z,me,1.08,1.95);const oe=(I,R,Q)=>{const K=new Lt,he=new dt({roughness:.62,bumpMap:u,bumpScale:.6,envMapIntensity:.4}),ge=new Ve(new Zi(I,R),he);ge.position.z=.021,ge.receiveShadow=!0;const U=new Ve(nt(I,R,.04,3),m.white);U.castShadow=!0;const j=new Lt,ce=Wn([nt(I+.16,.08,.07).translate(0,R/2+.035,0),nt(I+.16,.08,.07).translate(0,-R/2-.035,0),nt(.08,R,.07).translate(I/2+.035,0,0),nt(.08,R,.07).translate(-I/2-.035,0,0)]),Z=new Ve(ce,m.dark);return Z.castShadow=!0,j.add(Z),j.visible=Q,K.add(ge,U,j),e.add(K),{group:K,material:he,frame:j}},be=oe(Hu.wide,Hu.tall,!1),He=new xi().setFromEuler(new Ki(-.05,ee,0,"YXZ")),Fe=oe(.84,.56,!1);Fe.group.position.copy(de),Fe.group.rotation.set(-.05,me,0,"YXZ");const ht=[2.75,1.45,.15].map(I=>{const R=oe(.93,.62,!0);return R.group.position.set(-4.79,1.78,I),R.group.rotation.y=Math.PI/2,R}),st=new Ve(new Jo(1.75,56).rotateX(-Math.PI/2),new dt({map:eb(t),bumpMap:u,bumpScale:2,roughness:.97,envMapIntensity:.2}));st.position.set(.1,.012,.75),st.receiveShadow=!0,e.add(st);for(const I of[1.15,1.65])_("dark",nt(.28,.045,1.9),4.7,I,2.3);for(let I=0;I<11;I+=1){const R=["red","green","ochre","blue","white"][I%5],Q=.2+i()*.1;_(R,nt(.17,Q,.045),4.68,1.18+Q/2,1.5+I*.058,I===10?.18:0)}for(let I=0;I<4;I+=1)_(["ochre","blue","clay","green"][I],new at(.055,.055,.14,14),4.68,1.745,1.6+I*.16);const fe=(I,R,Q,K)=>{_("clay",new at(.11*K,.08*K,.17*K,16),I,R+.085*K,Q);for(let he=0;he<12;he+=1){const ge=new ut(.05*K,8,6).scale(.75,3.4,.22).translate(0,.15*K,0);_("leaf",ge,I,R+.16*K,Q,.35+he%3*.28,he*2.4)}};fe(4.68,1.19,2.85,.95),fe(-2.35,.83,-3.72,.8),fe(-4.5,0,3.5,2.1),_("dark",nt(.5,.45,.5),2.45,.225,1.05),_("white",new at(.045,.038,.1,16),2.42,.5,1.02),_("white",new xr(.028,.007,6,14),2.47,.5,1.02),_("dark",nt(.06,.1,1.5),4.8,1.72,-2.3);for(let I=0;I<4;I+=1)_("pale",new at(.016,.02,.12,10).rotateZ(Math.PI/2-.25),4.73,1.72,-2.85+I*.37);for(const[I,R]of[[-2.9,.82],[-2.8,.66]])_("red",nt(.03,R,.1,2),4.7,1.72-R/2,I);_("ochre",nt(.1,.27,.36,2),4.68,1.16,-2.12),_("clay",nt(.112,.15,.37,2),4.68,1.235,-2.12),_("iron",nt(.012,.035,.05),4.62,1.17,-2.12),_("dark",new xr(.15,.011,6,24,Math.PI).scale(1,2.6,1).rotateY(Math.PI/2),4.7,1.3,-2.12),_("iron",new at(.07,.085,.03,18),4.68,1.36,-1.74),_("iron",new Lr(.085,.07,18),4.68,1.6,-1.74),_("iron",new xr(.05,.006,6,18).rotateY(Math.PI/2),4.68,1.67,-1.74);for(let I=0;I<46;I+=1){const R=I/46*Math.PI*2;_("leaf",new ut(.03,7,5).scale(.5,2.6,.5).rotateX(R+.9+I%3*.35).translate(0,Math.sin(R)*.21,Math.cos(R)*.21),4.77-I%2*.03,2.35,2.3)}for(const I of[1.2,1.5,1.8])_("red",new ut(.022,10,8),4.72,2.35-Math.sin(I)*.21,2.3+Math.cos(I)*.21);const Re=[[0,-3.85,10.6,1.3,0,.6],[0,3.85,10.6,1.3,0,.6],[-4.85,0,1.3,9,0,.6],[4.85,0,1.3,9,0,.6],[.34,-1.8,1.7,1.25,0,.68],[1.46,-1.8,1.6,1.25,0,.68],[di.x,di.z,1.15,1.25,di.yaw,.7],[2.45,1.05,.95,.95,0,.75],[-1.36,-2.36,1.3,1.05,.24,.55],[-4.3,-1.86,1.05,1.2,0,.55],[-4.5,3.5,1.1,1.1,0,.7],[0,2.75,3.4,1.7,0,.6],[1.88,3.42,1.1,.9,0,.7],[4.62,2.3,.7,2.4,0,.5]];e.add(zx(t,Re,.017));for(const[I,R]of v){const Q=Wn(R),K=new Ve(Q,m[I]);K.castShadow=!0,K.receiveShadow=!0,e.add(K)}const Ne=new Lt,_e=[nt(.56,.045,.54).translate(0,.42,0)];for(const I of[-.25,.25])_e.push(nt(.045,.72,.045).rotateX(-.16).translate(I,.8,.31),nt(.045,.4,.045).translate(I,.24,-.22),nt(.045,.4,.045).translate(I,.24,.22),nt(.05,.035,.52).translate(I,.66,.02),nt(.04,.26,.04).translate(I,.54,-.2)),_e.push(new xr(1.1,.024,6,20,.86).rotateZ(-Math.PI/2-.43).rotateY(Math.PI/2).translate(I,1.125,0));for(let I=0;I<5;I+=1)_e.push(nt(.035,.6,.02).rotateX(-.16).translate(-.17+I*.085,.8,.315));_e.push(nt(.56,.1,.035).rotateX(-.16).translate(0,1.13,.37));const ye=new Ve(Wn(_e),m.dark),De=new Ve(new ut(.27,20,10).scale(1,.2,.95).translate(0,.47,0),m.red);for(const I of[ye,De])I.castShadow=!0,I.receiveShadow=!0,Ne.add(I);Ne.position.set(di.x,0,di.z),Ne.rotation.order="YXZ",Ne.rotation.y=di.yaw,e.add(Ne);const Ke=t.canvas2d(256,256),ve=Ke.getContext("2d");if(ve){ve.fillStyle="#f3ead6",ve.fillRect(0,0,256,256),ve.translate(128,128);for(let I=0;I<12;I+=1)ve.rotate(Math.PI/6),ve.fillStyle="#3a2b20",ve.fillRect(-4,-108,8,I%3===2?26:14)}const lt=new Dl(Ke);lt.colorSpace=Kt;const it=new Lt,W=new Ve(new Jo(.15,32),new dt({map:lt,roughness:.6}));W.position.z=.03;const kt=new Ve(new xr(.155,.02,10,32),m.dark);kt.position.z=.025;const ct=(I,R)=>{const Q=new Ve(nt(R,I,.006).translate(0,I/2-.012,0),m.iron);return Q.position.z=.038,it.add(Q),Q},wt=ct(.08,.014),Ce=ct(.12,.009);it.add(W,kt),it.position.set(2.95,1.98,-3.83),e.add(it);const xt=new Ve(new at(.07,.24,.2,24,1,!0),new dt({color:3495247,map:u,side:hn,roughness:.5}));xt.position.set(.4,2.5,-.6);const Be=new dt({color:16773328,map:u,emissive:16763e3,emissiveIntensity:.4}),Je=new Ve(new ut(.06,14,10),Be);Je.position.set(.4,2.42,-.6);const P=new Ve(new at(.006,.006,2.4,6),m.iron);P.position.set(.4,3.8,-.6);const T=new vd(16760696,0,9,1.7);T.position.set(.4,2.3,-.6);const J=new vd(16747068,6,8,1.8);J.position.set(0,.75,2.85);const le=new Ow(16777215,20,17,.86,.6,1.1);le.position.set(.25,2.75,-8.2),le.target.position.set(.25,.75,0),le.castShadow=!0,le.shadow.mapSize.set(1024,1024),le.shadow.camera.near=2.4,le.shadow.camera.far=14,le.shadow.bias=-8e-4,le.shadow.normalBias=.03,le.shadow.radius=2,le.shadow.autoUpdate=!1;const ue=new vd(16777215,3,12,1.2);ue.position.set(.3,2.3,.9),e.add(xt,Je,P,T,J,le,le.target,ue);const Ee=lb(e,Tn,t.quality==="low"?10:26),we=new Oe(1,1,1);let se=0;return{solids:[{x0:-5.4,x1:Fn.x0,z0:-4.2,z1:-3.6},{x0:Fn.x1,x1:5.4,z0:-4.2,z1:-3.8},{x0:-5.4,x1:-4.8,z0:-4.2,z1:4.3},{x0:4.8,x1:5.4,z0:-4.2,z1:4.3},{x0:-5.4,x1:5.4,z0:3.8,z1:4.3},{x0:-1.3,x1:1.3,z0:2.5,z1:4},{x0:1.4,x1:2.4,z0:3.1,z1:4},{x0:-.2,x1:1.96,z0:-2.18,z1:-1.46},{x0:-1.85,x1:-.75,z0:-2.75,z1:-2.1},{x0:-4.6,x1:-3.95,z0:-2.3,z1:-1.4},{x0:-4.05,x1:-3.2,z0:-3.1,z1:-2.35},{x0:3.05,x1:3.75,z0:.15,z1:.9},{x0:4.5,x1:5,z0:1.3,z1:3.3},{x0:2.2,x1:2.7,z0:.8,z1:1.3},{x0:-5,x1:-4.2,z0:3.1,z1:4}],gallery:ht,pigments:F,puddle:C,rack:X,chair:Ne,canvas:{group:be.group,material:be.material,frame:be.frame,easel:{position:k,turn:He},wall:{position:new O(0,2.13,3.2),turn:new xi().setFromAxisAngle(new O(0,1,0),Math.PI)}},bobCanvas:Fe.material,water:{at:z,material:B},bowl:ie,fire:new O(0,.6,3.1),update(I,R,Q,K,he,ge){const U=Q.lamp,j=.84+.1*Math.sin(I*9.3)+.06*Math.sin(I*23+1);y.update(I,.86+j*.2+U*.12),Ee.update(I,he,Q,ge),w.emissiveIntensity=1.2+j*.7,J.intensity=(5+U*5)*j,T.intensity=U*11,Be.emissiveIntensity=.3+U*4,le.intensity=20*(1-U*.72),le.color.copy(Q.horizon).lerp(we,.45),ue.intensity=5.6*(1-U*.7),ue.color.copy(le.color),se+=1,le.shadow.needsUpdate=se%3===1;const ce=7+R*12.5;wt.rotation.z=-(ce/12)*Math.PI*2,Ce.rotation.z=-(ce%1)*Math.PI*2,Ne.rotation.x=Math.sin(I*1.5)*.055*K}}}function Cb(t,e){const n=B0(t,70,60);n.repeat.set(3,3);const i=JA(t,71),r=la(t,72),s=(G,Y=.9)=>new dt({color:G,map:n,bumpMap:n,bumpScale:1,roughness:Y,envMapIntensity:.4}),o=s(11126493),a=s(4151420),l=s(16052196),c=s(6111019,.6),u=new dt({color:15775632,map:i,roughness:.58,envMapIntensity:.4}),h=new dt({color:10907463,map:r,bumpMap:r,bumpScale:2,roughness:.95,envMapIntensity:.3}),d=new dt({color:11566165,map:r,bumpMap:r,bumpScale:2,roughness:.95,envMapIntensity:.3}),m=new dt({color:16184042,map:i,roughness:.3}),v=new dt({color:3033694,map:i,roughness:.2}),_=new dt({color:11888463,map:i,roughness:.6}),g=new Lt;g.position.set(Zr.x,0,Zr.z),g.rotation.y=Zr.yaw;const f=(G,Y,ie,xe=0,k=0,ee=0)=>{const de=new Ve(G,Y);return de.position.set(xe,k,ee),de.castShadow=!0,de.receiveShadow=!0,ie.add(de),de};for(const G of[-1,1])f(new at(.105,.085,.86,16),a,g,G*.105,.5,0).rotation.z=G*.03,f(new ut(.1,14,8,0,Math.PI*2,0,Math.PI/2).scale(.85,.95,1.6),c,g,G*.125,0,.05);const p=new Lt;p.position.y=.92,g.add(p),f(new Ul([[1e-4,-.06],[.185,-.05],[.198,.02],[.186,.16],[.21,.36],[.215,.46],[.17,.56],[.07,.61],[1e-4,.615]].map(([G,Y])=>new Ze(G,Y)),28).scale(1,1,.68),o,p),f(new at(.193,.193,.045,28).scale(1,1,.69),c,p,0,.015,0),f(new ut(.02,10,8).scale(1.3,1,.5),m,p,0,.015,.135),f(new Lr(.066,.17,3).rotateX(Math.PI).scale(1,1,.3),l,p,0,.49,.128).rotation.x=-.32;for(const G of[-1,1])f(new qi(.1,.055,.016),o,p,G*.062,.565,.103).rotation.set(-.5,G*.35,G*.75),f(new qi(.1,.1,.012),o,p,G*.1,.34,.141).rotation.set(-.04,G*.3,0);for(let G=0;G<4;G+=1)f(new ut(.0085,8,6),m,p,0,.09+G*.09,.133+G*.004);const M=new Lt;M.position.set(0,.6,0),p.add(M),f(new at(.056,.062,.12,16),u,M,0,.03,0);const x=new Lt;x.position.y=.19,M.add(x),f(new ut(.124,36,28).scale(.86,1.14,.98),u,x),f(new Us(.0125,.048,6,14).rotateX(-.3),u,x,0,.01,.1235),f(new ut(.02,18,12).scale(1,.82,1),u,x,0,-.022,.133);for(const G of[-1,1])f(new ut(.0115,12,8).scale(1,.8,1),u,x,G*.0155,-.0245,.1265),f(new ut(.034,18,12).scale(1,.72,.5),u,x,G*.052,-.02,.0955);const w=[],E=[];for(const G of[-1,1]){const Y=new Lt;Y.position.set(G*.042,.03,.1),Y.rotation.y=G*.24,x.add(Y),f(new ut(.0195,20,14).scale(1.12,.86,.8),m,Y),E.push(f(new ut(.0105,16,10).scale(1,1,.4),v,Y,-G*.0015,-.001,.0134)),f(new ut(.0032,8,6),m,Y,.0035,.0035,.0172),w.push(f(new ut(.0208,20,12,0,Math.PI*2,0,Math.PI*.42).scale(1.13,.9,.84),u,Y)),f(new Us(.0062,.036,4,10).rotateZ(Math.PI/2-G*.2),h,x,G*.045,.068,.1085).rotation.y=G*.35}const y=Qn(8),S=(G,Y)=>Wn(Array.from({length:G},(ie,xe)=>{const[k,ee,de,me]=Y(xe),oe=new Nl(me,1),be=oe.attributes.position;for(let He=0;He<be.count;He+=1){const Fe=1+.1*Math.sin(be.getX(He)*160+xe)*Math.sin(be.getY(He)*160+xe*2);be.setXYZ(He,be.getX(He)*Fe,be.getY(He)*Fe,be.getZ(He)*Fe)}return oe.computeVertexNormals(),oe.translate(k,ee,de)}));f(S(300,G=>{const Y=1-G/299*1.72,ie=G*2.39996,xe=Math.sqrt(Math.max(0,1-Y*Y)),k=Math.cos(ie)*xe,ee=Math.sin(ie)*xe,de=ee>.2&&Y<.42&&Math.abs(k)<.74,me=de?.05:.187+y()*.02;return[k*me*1.02,.075+Y*me,-.036+ee*me*(de?.2:.95),de?.03:.034+y()*.012]}),h,x),f(new ut(.18,20,16).scale(1,1,.72),h,x,0,.09,-.075);const L=new Lt;x.add(L),f(S(96,G=>{const ie=(G/95-.5)*2.9,xe=G%4,k=Math.cos(ie)*.052;return[Math.sin(ie)*(.1-xe*.005),-.034-k-xe*.017*Math.cos(ie),Math.cos(ie)*(.114-xe*.012)-.002,.0165+y()*.006]}),d,L);for(const G of[-1,1])f(new Us(.012,.042,4,10).rotateZ(Math.PI/2+G*.42),d,x,G*.025,-.046,.123);f(new xr(.03,.0062,8,16,2.1).rotateZ(-Math.PI/2-1.05),_,L,0,-.037,.123);const A=G=>{const Y=new Lt;Y.position.set(G*.2,.5,0),Y.rotation.order="ZXY",p.add(Y),f(new ut(.075,14,10),o,Y),f(new at(.066,.055,.29,14),o,Y,0,-.14,0);const ie=new Lt;ie.position.y=-.28,Y.add(ie),f(new ut(.056,12,8),o,ie),f(new at(.06,.06,.055,14),o,ie,0,-.05,0),f(new at(.043,.03,.23,12),u,ie,0,-.14,0);const xe=new Lt;xe.position.y=-.275,ie.add(xe),f(new ut(.043,14,10).scale(.8,1.05,.6),u,xe);for(let k=0;k<4;k+=1)f(new Us(.0095,.04,3,8),u,xe,-.024+k*.016,-.052,.012).rotation.x=-.5;return{shoulder:Y,elbow:ie,hand:xe}},D=A(-1),H=A(1);e.group.rotation.set(.5,0,0),e.group.position.set(-.05,-.2,.03),e.tip.color.set(4156218),D.hand.add(e.group);const F=new Lt;f(new at(.19,.19,.01,28).scale(1.25,1,.85),new dt({map:cs(t,73,[206,160,108],[130,90,56],4),roughness:.5}),F),ta.forEach((G,Y)=>{const ie=new dt({map:i,roughness:.3});ie.color.setRGB(G.r,G.g,G.b,Kt);const xe=.3+Y*.52;f(new ut(.021,10,8).scale(1.2,.5,1),ie,F,Math.cos(xe)*.18,.008,Math.sin(xe)*.115)}),F.position.set(.05,-.05,.12),H.hand.add(F);for(const G of[p,M,x,L,D.shoulder,D.elbow,D.hand,H.shoulder,H.elbow,H.hand,F])Al(G);Al(g),g.add(zx(t,[[0,.04,.95,.75,0,.62],[0,.05,.42,.34,0,.5]],.02));const C=new O;let N=0,X=0,z=0,$=2,B=0;return{group:g,update(G,{clock:Y,talking:ie,waving:xe,guest:k}){const ee=1-Math.exp(-G*3.2);z+=((ie||xe?1:0)-z)*ee,B+=((xe?1:0)-B)*ee,p.rotation.z=Math.sin(Y*.7)*.012,p.scale.y=1+Math.sin(Y*1.7)*.004,C.copy(k),g.worldToLocal(C);const de=Math.max(-1.25,Math.min(1.25,Math.atan2(C.x,C.z))),me=-.72*(1-z)+de*z;N+=(me-N)*ee,X+=((ie?Math.sin(Y*3.1)*.05:.1)-.02-X)*ee,M.rotation.y=N*.55,x.rotation.y=N*.5,x.rotation.x=X,x.rotation.z=Math.sin(Y*.5)*.03+z*.05,p.rotation.y=-.22*(1-z)+.05*z,L.position.y=ie?-Math.max(0,Math.sin(Y*11)*Math.sin(Y*4.3))*.011:0,$-=G,$<-.13&&($=1.8+Math.random()*3.6);const oe=$<0;for(const ht of w)ht.rotation.x=oe?1.15:.3;for(const ht of E)ht.visible=!oe;const be=1-z*.75,He=Math.sin(Y*5.2)*.045*Math.max(0,Math.sin(Y*.55+.4))*be,Fe=Math.sin(Y*.9)*.16*be;D.shoulder.rotation.set(-.5+He,0,-.78+Fe*.5),D.elbow.rotation.set(-.72+He*2,0,-.34+Fe),H.shoulder.rotation.set(-.42*(1-B)-.3*B,0,.14*(1-B)+2.35*B),H.elbow.rotation.set(-1.12*(1-B),0,B*(.35+Math.sin(Y*6)*.3)),H.hand.rotation.set(1.5*(1-B),0,0),F.visible=B<.3}}}const gr=[{kind:"tree",name:"Fan brush",paints:"trees",short:"Trees"},{kind:"cloud",name:"Big round brush",paints:"clouds",short:"Clouds"},{kind:"mountain",name:"Palette knife",paints:"mountains",short:"Mountain"},{kind:"cabin",name:"Liner brush",paints:"a little cabin",short:"Cabin"},{kind:"flowers",name:"Filbert brush",paints:"flowers",short:"Flowers"}];function Pb(t){const e=cs(t,15,[214,170,112],[130,88,52],4),n=B0(t,19,48),i=new dt({color:13225168,map:n,metalness:.85,roughness:.32}),r=[10242612,14266986,4010280,3495247,6965894].map(a=>new dt({color:a,map:e,roughness:.42})),s=(a,l)=>new Ul([[a*.8,0],[a*1.35,.03],[a*1.1,.08],[a*.62,.17],[a*.4,.24],[1e-4,.245]].map(([c,u])=>new Ze(c,u+l)),12),o=(a,l)=>{if(a===0){const c=new at(.012,.047,.055,22,3).scale(1,1,.2),u=c.attributes.position;for(let h=0;h<u.count;h+=1){const d=u.getX(h);u.getY(h)<-.02&&u.setY(h,u.getY(h)+d*d*9+.004*Math.sin(d*900))}return c.computeVertexNormals(),[new Ve(c.translate(0,.0275,0),l),new Ve(new at(.008,.012,.045,12).translate(0,.077,0),i)]}if(a===1)return[new Ve(new ut(.026,16,12).scale(1,1.35,1).translate(0,.034,0),l),new Ve(new at(.014,.021,.05,14).translate(0,.082,0),i)];if(a===2){const c=new at(.02,.002,.085,4,1).scale(1,1,.09).translate(0,.0425,0),u=new at(.013,.003,.05,4,1).scale(1,1,.2).translate(0,.028,0);return[new Ve(c,i),new Ve(u,l),new Ve(new at(.004,.004,.03,8).translate(0,.095,0),i)]}return a===3?[new Ve(new at(.0055,8e-4,.05,10).translate(0,.025,0),l),new Ve(new at(.005,.006,.05,10).translate(0,.075,0),i)]:[new Ve(new ut(.018,14,10).scale(1,1.75,.42).translate(0,.031,0),l),new Ve(new at(.009,.014,.05,12).scale(1,1,.7).translate(0,.08,0),i)]};return()=>gr.map((a,l)=>{const c=new dt({color:14206884,map:n,bumpMap:n,roughness:.7}),u=new Lt;for(const h of o(l,c))u.add(h);return u.add(new Ve(s(l===1?.013:l===3?.006:.009,.1),r[l])),Al(u),{group:u,tip:c}})}const kx={welcome:["Hello, friend. Come on in. The light is lovely this morning, and that canvas is all yours."],back:["Good to see you again. Same window, brand new day. What shall we put out there?","There you are. I hung your last one up. Shall we make it some company?"],dip:["A little paint goes a long way. Add another colour if you feel like it.","That is a fine colour to start with. Now find a spot on the canvas that wants it."],mixed:["Look at that. You made a colour nobody has used before.","Two colours sat down together and got along. That is all mixing is.","I would hang a whole wall in that colour."],spruce:["There he is. An evergreen, standing up straight in your valley.","A tree gets lonely. Give him a neighbour whenever you like.","Hold the brush there a little longer and he grows up tall."],maple:["Oh, that one has autumn in it already. Warm paint makes a round, leafy tree.","I can almost hear the leaves on that one."],birch:["A pale birch. Those are the trees that catch the light first.","Soft and silvery. He looks shy. I like him."],cloud:["Clouds have the easiest job in the world. They just float along.","Let that one drift. It knows where it is going.","Big, soft and in no hurry. Just like the afternoon."],mountain:["Now that is a mountain. He has been waiting out there all night for you.","Every valley likes something big to lean on."],cabin:["Somebody lives there now. Look, they have lit the stove.","A small house and a warm window. That is plenty."],flowers:["Flowers do not need a reason. Put them anywhere.","The meadow is wearing its good clothes today."],afloat:["Out on the water? Then it gets an island. There are no mistakes here."],misty:["No paint on the brush, so you made mist. I call that a discovery.","Pale as morning. Leave it. It is lovely."],wash:["Swish it round, shake it off. A clean brush is a new idea.","Best part of the job, that.","All clean. Now it can be any colour in the world."],squirrel:["We have company on the sill. There are acorns in the bowl, if you have a minute.","He is back. Hungry little fella. He plants what he does not eat, you know.","Look who is back at the window."],fed:["You have made a friend for life.","Listen to that. Happiest sound in the cabin.","He will tell all the others about you."],deer:["Hush a moment. A deer has come out to see your trees."],sit:["Good idea. Put your feet up and let the day go by."],hello:["It is good to have somebody to paint with.","You are doing fine. Better than fine.","If your arm gets tired, that chair by the window is a good one.","I start in one corner and see where it wants to go. No plan at all.","Yellow in the blue makes green. White in anything makes morning."],quiet:["Take all the time you like. The valley is not going anywhere.","Sometimes I just stand here and look. That counts as painting.","There is no wrong place to put a tree.","If it surprises you, keep it.","You can walk out among them, you know. The door is open.","Try a bit of white in that. See how soft it goes.","Your painting is your own country. You decide who lives there."],outside:["Go on, have a walk. You made all this."],noon:["Half the day still to come. No rush at all."],late:["The light is going gold. Good time for one more thing."],sunset:["There goes the sun. Let us find a place on the wall for that painting."],hang:["Look at that. Somebody ought to be proud, and I think it is both of us."],drop:["Did you hear that? One of your trees just let go of an acorn. Look for the glint out there.","Another acorn down in the grass. Trees are generous like that."],gather:["There you go. Pop it in your pocket; it will be in the bowl when you get back.","Good eye. That squirrel is going to love you.","One more for the bowl."],empty:["The bowl is empty. Your trees drop acorns out in the valley, if you fancy a walk."],planted:["Look out there. He buried it, and up comes a brand new tree. A tree you never painted.","He planted another. Pretty soon the whole valley will be his garden.","That is how forests happen. One acorn at a time."],rain:["Hear that on the roof? Those clouds you painted are watering everything.","A little rain. The trees have been waiting for this all morning."],rainbow:["Look at that. A rainbow over your valley. You earned that one."],bloom:["The rain woke up the wildflowers. Every one of them is out there because of your clouds."],sprinkle:["Just a sprinkle. A few painted clouds and the rain comes properly."],sprout:["Even a little rain wakes a few wildflowers. Look out there."],aim:["Well, look at you go.","That is a fine thing to have done today.","I knew you had that in you."],mist:["Morning mist. It will burn off. Everything shows itself in its own time."],blank:["A quiet sky and an empty meadow. That is a painting too."]},gv=new Map;function vv(t,e=0){const n=gv.get(t)??e;gv.set(t,n+1);const i=kx[t];return i[n%i.length]}const Lb=t=>kx[t].length;class Ib{constructor(e){this.most=e,this.live=[],this.geometry=new Vt,this.uniforms={uScale:{value:500}},this.position=new Dt(new Float32Array(e*3),3),this.tint=new Dt(new Float32Array(e*4),4),this.size=new Dt(new Float32Array(e),1),this.geometry.setAttribute("position",this.position),this.geometry.setAttribute("tint",this.tint),this.geometry.setAttribute("size",this.size);const n=new Mn({uniforms:this.uniforms,transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 tint; attribute float size; uniform float uScale; varying vec4 vTint; void main() { vTint = tint; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_PointSize = min(220.0, size * uScale / max(0.1, -p.z)); gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec4 vTint; void main() { float d = length(gl_PointCoord - 0.5) * 2.0; float a = smoothstep(1.0, 0.1, d) * vTint.a; if (a < 0.004) discard; gl_FragColor = vec4(vTint.rgb, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});this.points=new Rw(this.geometry,n),this.points.frustumCulled=!1,this.points.renderOrder=5}add(e){this.live.length>=this.most&&this.live.shift(),this.live.push({vx:0,vy:0,vz:0,grow:0,alpha:1,fall:0,wander:0,...e,age:0})}clear(){this.live.length=0}update(e,n,i){this.uniforms.uScale.value=n/(2*Math.tan(i*Math.PI/360));let r=0;for(let s=0;s<this.live.length;s+=1){const o=this.live[s];if(o.age+=e,o.age>=o.life)continue;o.vy-=o.fall*e,o.wander>0&&(o.vx+=(Math.random()-.5)*o.wander*e,o.vy+=(Math.random()-.5)*o.wander*e,o.vz+=(Math.random()-.5)*o.wander*e),o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e;const a=o.age/o.life,l=Math.min(1,a*6)*Math.min(1,(1-a)*2.5);this.position.setXYZ(r,o.x,o.y,o.z),this.tint.setXYZW(r,o.r,o.g,o.b,o.alpha*l),this.size.setX(r,o.size+o.grow*o.age),this.live[r]=o,r+=1}this.live.length=r,this.geometry.setDrawRange(0,r),this.position.needsUpdate=!0,this.tint.needsUpdate=!0,this.size.needsUpdate=!0}}const mr='ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',Hr="#fbf3e2",Sd="rgba(30, 21, 14, 0.74)",xp=Math.PI*2,_v="#e0913f",Ca=22;function Pa(t,e,n,i,r,s){t.beginPath(),t.roundRect(e,n,i,r,s),t.fill()}function Ic(t,e,n,i,r){t.beginPath(),t.arc(e,n,i,-Math.PI/2,-Math.PI/2+xp*r),t.stroke()}function Dc(t,e,n){if(t.measureText(e).width<=n)return e;let i=e;for(;i.length>3&&t.measureText(`${i}...`).width>n;)i=i.slice(0,-1);return`${i.trimEnd()}...`}function Bx(t,e,n){t.clearRect(0,0,e,n),t.fillStyle="rgba(0, 0, 0, 0.01)",t.fillRect(0,0,1,1)}function Db(t){const e=t.getContext("2d");e&&Bx(e,t.width,t.height)}function Nb(t,e,n){const i=t.getContext("2d");if(!i)return;const{width:r,height:s,free:o,shape:a}=e;if(Bx(i,r,s),n.dim>0&&(i.fillStyle=`rgba(16, 11, 8, ${n.dim.toFixed(3)})`,i.fillRect(0,0,r,s),n.dim>.6))return;const l=a==="wide"?20:12,c=o.right-o.left-l*2,u=o.bottom-o.top,h=Math.min(214,c),d=52;let m=o.top;if(n.brush&&u>d+70&&c>150){const v=a==="wide"?o.right-l-h:o.left+l,_=o.top+(a==="wide"?l:8);m=_+d,i.fillStyle=Sd,Pa(i,v,_,h,d,14);const g=v+27,f=_+d/2;i.fillStyle=vi(n.brush.colour),i.beginPath(),i.arc(g,f,14,0,xp),i.fill(),i.lineWidth=3,i.strokeStyle="rgba(251, 243, 226, 0.24)",Ic(i,g,f,18.5,1),n.brush.load>.01&&(i.strokeStyle=Hr,Ic(i,g,f,18.5,Math.min(1,n.brush.load))),i.textAlign="left",i.textBaseline="middle",i.fillStyle=Hr,i.font=`600 15px ${mr}`,i.fillText(Dc(i,n.brush.name,h-66),v+54,f-9),i.font=`400 13px ${mr}`,i.fillText(Dc(i,n.brush.paint,h-66),v+54,f+10)}if(n.aims){const v=Math.min(272,c),_=30+n.aims.length*Ca+6,g=a!=="wide"&&c>520,f=a==="wide"||!g,p=g||a==="wide"?o.right-l-v:o.left+l,M=f?n.brush?m+8:o.top+(a==="wide"?l:8):o.top+8;M+_+(f&&a!=="wide"?60:0)<=o.bottom&&v>150&&(f&&a!=="wide"&&(m=M+_),i.fillStyle=Sd,Pa(i,p,M,v,_,14),i.textAlign="left",i.textBaseline="middle",i.fillStyle=Hr,i.font=`600 15px ${mr}`,i.fillText("Aims for today",p+14,M+17),n.aims.forEach((x,w)=>{const E=M+30+w*Ca+Ca/2;x.glow>0&&(i.fillStyle=`rgba(224, 145, 63, ${(x.glow*.45).toFixed(3)})`,Pa(i,p+6,E-Ca/2+1,v-12,Ca-2,9));const y=p+22;i.lineWidth=2,i.strokeStyle=x.done?_v:"rgba(251, 243, 226, 0.55)",i.fillStyle=_v,i.beginPath(),i.arc(y,E,7,0,xp),x.done?i.fill():i.stroke(),x.done&&(i.strokeStyle="#2a1d13",i.lineCap="round",i.beginPath(),i.moveTo(y-3.5,E+.2),i.lineTo(y-1,E+2.8),i.lineTo(y+3.6,E-2.6),i.stroke()),i.font=`600 13px ${mr}`;const S=x.done?"Done":x.count,L=i.measureText(S).width;i.textAlign="right",i.fillStyle=Hr,i.fillText(S,p+v-14,E+.5),i.textAlign="left",i.font=`400 13px ${mr}`,i.fillStyle=Hr,i.fillText(Dc(i,x.text,v-54-L),p+36,E+.5)}))}if(n.growing!==null&&(i.lineWidth=4,i.lineCap="round",i.strokeStyle="rgba(30, 21, 14, 0.5)",Ic(i,r/2,s/2,26,1),i.strokeStyle=Hr,Ic(i,r/2,s/2,26,Math.max(.03,n.growing))),n.prompt){i.font=`600 13px ${mr}`;const v=Math.max(26,i.measureText(n.prompt.key).width+14);i.font=`500 15px ${mr}`;const _=Dc(i,n.prompt.text,Math.max(60,c-v-34)),g=v+i.measureText(_).width+28,f=36,p=Math.min(o.right-l-g/2,Math.max(o.left+l+g/2,r/2)),M=Math.min(o.bottom-f-6,n.low?o.bottom:Math.max(m+8,s/2+42));if(M>m&&M+f<=o.bottom){const x=p-g/2;i.fillStyle=Sd,Pa(i,x,M,g,f,18),i.fillStyle=Hr,Pa(i,x+6,M+6,v,f-12,12),i.fillStyle="#2a1d13",i.font=`600 13px ${mr}`,i.textAlign="center",i.textBaseline="middle",i.fillText(n.prompt.key,x+6+v/2,M+f/2+.5),i.fillStyle=Hr,i.font=`500 15px ${mr}`,i.textAlign="left",i.fillText(_,x+v+14,M+f/2+.5)}}}const go=(t,e,n,i,r,s,o,a)=>({t,zenith:new Oe(e),middle:new Oe(n),horizon:new Oe(i),sun:new Oe(r),bright:s,ambient:o,lamp:a}),Nc=[go(0,3111636,9225454,16507839,16768168,2.9,1.05,.25),go(.16,2060242,7649518,13625846,16772299,3.5,1.2,0),go(.5,1532872,6466794,12772600,16774368,3.7,1.25,0),go(.72,2385596,9419744,16769192,16766092,3.6,1.15,.1),go(.88,3166372,15769988,16757586,16752714,3.2,1.05,.55),go(1,2830206,14178428,16747068,16741428,2.4,.95,1)],Ub=new Oe(8161428),wd=new Oe(12896973);function Fb(t,e){const n={uZenith:{value:new Oe},uMiddle:{value:new Oe},uHorizon:{value:new Oe},uSun:{value:new Oe},uDirection:{value:new O(0,1,0)},uTime:{value:0},uLate:{value:0}},i=new Mn({uniforms:n,side:zn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`}),r=new Ve(new ut(1e3,40,24),i);r.frustumCulled=!1,r.renderOrder=-10,e.add(r);const s=new L0(16777215,Gu);e.fog=s;const o=new fp(16777215,3);o.castShadow=!0;const a=t.quality==="high"?4096:2048;o.shadow.mapSize.set(a,a),o.shadow.camera.left=-34,o.shadow.camera.right=34,o.shadow.camera.top=34,o.shadow.camera.bottom=-34,o.shadow.camera.near=1,o.shadow.camera.far=170,o.shadow.bias=-4e-4,o.shadow.normalBias=.035,o.shadow.autoUpdate=!1,o.shadow.needsUpdate=!0;let l=0;e.add(o,o.target);const c=new vx(16777215,7168064,1);e.add(c);const u={zenith:new Oe,horizon:new Oe,sun:new Oe,bright:1,ambient:1,lamp:0},h=new O,d=new O;return{light:u,sunDirection:h,set(m,v,_,g={gloom:0,mist:0}){let f=0;for(;f<Nc.length-2&&m>Nc[f+1].t;)f+=1;const p=Nc[f],M=Nc[f+1],x=Math.min(1,Math.max(0,(m-p.t)/(M.t-p.t)));u.zenith.copy(p.zenith).lerp(M.zenith,x),u.horizon.copy(p.horizon).lerp(M.horizon,x),u.sun.copy(p.sun).lerp(M.sun,x),u.bright=p.bright+(M.bright-p.bright)*x,u.ambient=p.ambient+(M.ambient-p.ambient)*x,u.lamp=p.lamp+(M.lamp-p.lamp)*x;const w=g.gloom;u.zenith.lerp(Ub,w*.75),u.horizon.lerp(wd,w*.6),u.sun.lerp(wd,w*.5),u.bright*=1-w*.6,u.ambient*=1-w*.15,u.lamp=Math.min(1,u.lamp+w*.35);const E=(38+m*136.5)*Math.PI/180;h.set(.5-m*.34,Math.sin(E),Math.cos(E)).normalize(),n.uZenith.value.copy(u.zenith),n.uMiddle.value.copy(p.middle).lerp(M.middle,x).lerp(wd,g.gloom*.7),n.uHorizon.value.copy(u.horizon),n.uSun.value.copy(u.sun),n.uDirection.value.copy(h),n.uTime.value=v,n.uLate.value=Math.max(0,(m-.68)/.32),r.position.copy(_),s.color.copy(u.horizon).lerp(n.uMiddle.value,.45),s.density=Gu*(1+g.gloom*5+g.mist*6),o.color.copy(u.sun),o.intensity=u.bright,c.color.copy(u.zenith).lerp(u.horizon,.5),c.intensity=u.ambient,d.set(Math.round(_.x/8)*8,-1,Math.min(-10,Math.round((_.z-12)/8)*8)),o.target.position.copy(d),o.position.copy(d).addScaledVector(h,90),l+=1,l%2===0&&(o.shadow.needsUpdate=!0)}}}const vo=[.1,.32,.54,.74,.9],Ob=42;function zb(t,e){const n=la(t,120),i=new dt({color:14254660,map:n,bumpMap:n,bumpScale:.25,roughness:.9,envMapIntensity:1.2,emissive:3808266,emissiveIntensity:.35}),r=new dt({color:15916996,map:n,roughness:.95}),s=new dt({color:1511694,map:n,roughness:.2}),o=new dt({color:12618309,map:n,roughness:.6}),a=new Lt,l=(x,w,E,y,S,L)=>{const A=new Ve(x,w);return A.position.set(y,S,L),A.castShadow=!0,E.add(A),A},c=new Lt;a.add(c),l(new ut(.055,18,14).scale(.9,1.25,1),i,c,0,.066,0),l(new ut(.042,14,12).scale(.85,1.3,.7),r,c,0,.066,.026);for(const x of[-1,1])l(new ut(.03,12,8).scale(.7,1.1,1.2),i,c,x*.042,.034,.014),l(new ut(.014,10,6).scale(1,.6,2),i,c,x*.034,.008,.042);const u=new Lt;u.position.set(0,.148,.026),c.add(u),l(new ut(.038,18,14).scale(.92,.92,1.1),i,u,0,0,0),l(new ut(.02,12,8).scale(1,.8,1.1),r,u,0,-.012,.03),l(new ut(.0055,8,6),s,u,0,-.004,.052);for(const x of[-1,1])l(new ut(.0078,10,8),s,u,x*.025,.009,.026),l(new Lr(.011,.036,8),i,u,x*.02,.043,-.006).rotation.z=-x*.22;const h=new Lt;h.position.set(0,.092,.05),c.add(h);for(const x of[-1,1])l(new Us(.0085,.034,4,8).rotateX(1.1),i,h,x*.018,0,0);const d=l(new ut(.015,10,8).scale(1,1.3,1),o,h,0,.006,.024),m=new Lt;m.position.set(0,.03,-.045),c.add(m);const v=[[0,0,0,.018],[0,.03,-.038,.027],[0,.08,-.052,.035],[0,.135,-.046,.039],[0,.185,-.042,.036],[0,.222,-.062,.026],[0,.236,-.088,.013]];for(let x=0;x<24;x+=1){const w=x/23*(v.length-1),E=Math.min(v.length-2,Math.floor(w)),y=w-E,S=[0,1,2,3].map(L=>v[E][L]+(v[E+1][L]-v[E][L])*y);l(new ut(S[3],12,9).scale(.82,1,1),i,m,S[0],S[1],S[2])}for(const x of[m,u,h])Al(x,[d]);Al(c),a.scale.setScalar(1.35),a.visible=!1,e.add(a);const _=new O(mo.x,mo.y+.12,mo.z);let g="away",f=0,p=0,M=!1;return{get mood(){return g},at:_,reset(){g="away",f=0,p=0,M=!1,a.visible=!1},feed(){g="eating",f=0,M=!0},update(x,w,E){if(f+=x,g==="away"&&p<vo.length&&E>=vo[p]&&(p+=1,g="coming",f=0,M=!1),g==="coming"&&f>2.2&&(g="waiting",f=0),g==="eating"&&f>5&&(g=p>=vo.length?"asleep":"leaving",f=0),g==="waiting"&&(f>Ob||p<vo.length&&E>vo[p]-.04)&&(g="leaving",f=0),g==="waiting"&&p>=vo.length&&f>14&&(g="asleep",f=0),g==="leaving"&&f>2.2&&(g="away",f=0),a.visible=g!=="away",!a.visible)return g;const y=g==="coming"?1-f/2.2:g==="leaving"?f/2.2:0,S=y>0?Math.abs(Math.sin(f*7.2))*.07:0;a.position.set(mo.x+y*.5,mo.y+S-Math.max(0,y-.6)*.9,mo.z-y*1.5),a.rotation.y=g==="coming"?.1:g==="leaving"?Math.PI-.3:-.35+Math.sin(w*.4)*.25;const L=g==="asleep";return c.scale.y+=((L?.62:1+Math.sin(w*5)*.012)-c.scale.y)*Math.min(1,x*3),u.rotation.set(L?.8:g==="eating"?.25+Math.sin(w*22)*.05:Math.sin(w*1.3)*.12,L?.5:Math.sin(w*.9)*Math.sin(w*.37)*.7,0),h.position.y=g==="eating"?.112:.092,d.visible=g==="eating",d.scale.setScalar(g==="eating"?Math.max(.2,1-f/5.5):1),m.rotation.x=L?.9:(M?.12:.05)*Math.sin(w*3.4)+Math.sin(w*.8)*.06,g}}}const Gx={value:0};function ka(t,e,n=!1){return t.customProgramCacheKey=()=>`sway ${e} ${n}`,t.onBeforeCompile=i=>{i.uniforms.uBreeze=Gx,i.vertexShader=`uniform float uBreeze;
${i.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
        float swayPhase = instanceMatrix[3].x * 0.35 + instanceMatrix[3].z * 0.22;
        float swayUp = position.y * position.y * ${e.toFixed(4)};
        transformed.x += (sin(uBreeze * 1.3 + swayPhase) + 0.4 * sin(uBreeze * 3.1 + swayPhase * 2.0)) * swayUp;
        transformed.z += cos(uBreeze * 1.1 + swayPhase) * swayUp * 0.5;
      #endif`),n&&(i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
  normal = normalize(vNormal);
  nonPerturbedNormal = normal;`))},t}function kb(t,e){const n=t.quality,i=Qn(2024),r=n==="low"?90:150,s=n==="low"?110:180,o=new Zi(1,1,r,s),a=o.attributes.position,l=o.attributes.uv,c=new Float32Array(a.count*3),u=new Oe(8825662),h=new Oe(11773526),d=new Oe(5210688),m=new Oe(5601626),v=new Oe(12166524),_=new Oe;for(let k=0;k<a.count;k+=1){const ee=a.getX(k)*2,de=.5+a.getY(k),me=ee*60+ee*ee*ee*330,oe=32-de*118-de*de*de*400;a.setXYZ(k,me,ln(me,oe),oe),l.setXY(k,me/13+oe*.012,oe/13-me*.009);const be=.5+.28*Math.sin(me*.09+oe*.05)+.25*Math.sin(oe*.13-me*.06+2);_.copy(u).lerp(h,nn(.45,1,be)*.6).lerp(d,nn(.45,0,be)*.6),_.lerp(m,nn(90,260,-oe)*.75),_.lerp(v,nn(1.16,1,Ys(me,oe))*.8),c[k*3]=_.r,c[k*3+1]=_.g,c[k*3+2]=_.b}o.setAttribute("color",new Dt(c,3)),o.computeVertexNormals();const g=ja(t,12),f=new dt({map:g,bumpMap:g,bumpScale:.6,vertexColors:!0,roughness:.96,envMapIntensity:.35});f.onBeforeCompile=k=>{k.fragmentShader=k.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      #ifdef USE_FOG
        diffuseColor.rgb *= mix(vec3(1.0), texture2D(map, vMapUv * 7.3).rgb * 1.9, 1.0 - smoothstep(5.0, 48.0, vFogDepth));
      #endif`)};const p=new Ve(o,f);p.receiveShadow=!0,e.add(p);const M=jA(t,5);M.repeat.set(7,5);const x=new dt({color:2062509,roughness:.1,metalness:.15,normalMap:M,envMapIntensity:1.3});x.normalScale.set(.55,.55);const w=new Ve(new Jo(1,64).rotateX(-Math.PI/2),x);w.scale.set(dn.rx*1.2,1,dn.rd*1.2),w.position.set(dn.x,dn.level,-90),w.receiveShadow=!0,e.add(w);const E=[];for(let k=0;k<8;k+=1){const ee=new Zi(.05,1,1,2).translate(0,.5,0),de=ee.attributes.position;for(let me=0;me<de.count;me+=1){const oe=de.getY(me);de.setX(me,de.getX(me)*(1-oe*oe*.9)),de.setZ(me,oe*oe*(.22+k%3*.13))}ee.scale(1,.6+i()*.5,1).rotateY(k*2.1).translate(Math.cos(k*2.4)*.06*Math.sqrt(k),0,Math.sin(k*2.4)*.06*Math.sqrt(k)),E.push(ee)}const y=Wn(E),S=y.attributes.normal;for(let k=0;k<S.count;k+=1)S.setXYZ(k,0,1,0);const L=y.attributes.position,A=new Float32Array(L.count*3);for(let k=0;k<L.count;k+=1)A.fill(.42+.78*Math.min(1,L.getY(k)),k*3,k*3+3);y.setAttribute("color",new Dt(A,3));const D=la(t,8),H=n==="high"?6500:n==="medium"?3600:1100,F=new Mr(y,ka(new dt({map:D,vertexColors:!0,side:hn,roughness:.9,envMapIntensity:.3}),.09,!0),H),C=new Nt,N=new xi,X=new O(0,1,0);let z=0;for(let k=0;k<H*3&&z<H;k+=1){const ee=6.6+Math.pow(i(),1.6)*62,de=(i()-.5)*(26+ee*1.35);if(Ys(de,-ee)<1.08)continue;const me=(.24+i()*.3)*(1+ee*.012);C.compose(new O(de,ln(de,-ee)-.03,-ee),N.setFromAxisAngle(X,i()*6.28),new O(1,me,1)),F.setMatrixAt(z,C),_.copy(u).lerp(i()>.5?h:d,i()*.7).multiplyScalar(1.35),F.setColorAt(z,_),z+=1}F.count=z,F.receiveShadow=!0,e.add(F);const $=new Nl(1,3),B=$.attributes.position;for(let k=0;k<B.count;k+=1){const ee=B.getX(k),de=B.getY(k),me=B.getZ(k),oe=1+.16*Math.sin(ee*4+1)*Math.cos(me*3.4)+.12*Math.sin(de*5+ee*3);B.setXYZ(k,ee*oe,de*oe*.66,me*oe)}$.computeVertexNormals();const G=Ix(t,77),Y=new Mr($,new dt({map:ja(t,60),bumpMap:G,bumpScale:.6,color:10327690,roughness:.9}),46);for(let k=0;k<46;k+=1){let ee=0,de=0;if(k<26){const oe=k/26*Math.PI*2;ee=dn.x+Math.cos(oe)*dn.rx*(1.05+i()*.16),de=-90+Math.sin(oe)*dn.rd*(1.05+i()*.2)}else ee=(i()>.5?1:-1)*(6+i()*26),de=-10-i()*50;const me=.35+i()*1;C.compose(new O(ee,ln(ee,de)+me*.1,de),N.setFromAxisAngle(X,i()*6.28),new O(me,me*(.7+i()*.5),me)),Y.setMatrixAt(k,C)}Y.castShadow=!0,Y.receiveShadow=!0,e.add(Y);const ie=(k,ee)=>{const de=new Mr(k?_p(8,13,2):_p(5,9,1),new dt({map:D,color:k?5208648:5535834,vertexColors:!0,side:hn,roughness:1,envMapIntensity:.3}),ee);for(let me=0;me<ee;me+=1){const oe=k?-14-i()*18:150+i()*180,be=(i()>.5?1:-1)*(k?i()*62:40+oe*.16+Math.pow(i(),.8)*oe*.75),He=k?8+i()*6:9+i()*9;C.compose(new O(be,ln(be,-oe)-.4,-oe),N.setFromAxisAngle(X,i()*6.28),new O(He*.9,He*(.95+i()*.4),He*.9)),de.setMatrixAt(me,C)}e.add(de)};ie(!0,n==="low"?40:90),ie(!1,n==="low"?200:430);const xe=new Oe(2062509);return{update(k,ee){Gx.value=k,M.offset.set(k*.006,k*.011),x.color.copy(xe).lerp(ee.horizon,.16)}}}const Bb=9;function Gb(t){const e=t.canvas2d(64,64),n=Pi(e),i=n.createLinearGradient(0,0,64,0);i.addColorStop(0,"#ffffff"),i.addColorStop(.7,"#e8e0d2"),i.addColorStop(1,"#54453a"),n.fillStyle=i,n.fillRect(0,0,64,64),n.strokeStyle="rgba(48, 34, 26, 0.75)",n.lineWidth=2;for(let r=0;r<6;r+=1)n.beginPath(),n.moveTo(0,34),n.lineTo(64,r*13),n.stroke();n.fillStyle="#fff6e0";for(let r=0;r<5;r+=1)n.beginPath(),n.arc(57,7+r*12,2.4,0,Math.PI*2),n.fill();return df(e,!1)}function Hb(t,e){const n=new Vt,i=[0,0,.02,.1,0,.09,.115,0,.03,0,0,-.005,0,0,.005,.085,0,0,.065,0,-.07,0,0,-.03],r=[0,.5,.8,1,1,.6,0,.4,0,.5,.9,.5,.8,.05,0,.3];n.setAttribute("position",new Dt(new Float32Array(i),3)),n.setAttribute("uv",new Dt(new Float32Array(r),2)),n.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]),n.computeVertexNormals();const s=Gb(t),a=[16751932,7320319,16769130,16249834].map(c=>new dt({color:c,map:s,side:hn,roughness:.7,envMapIntensity:.5})),l=Array.from({length:Bb},(c,u)=>{const h=new Lt,d=new Ve(n,a[u%a.length]),m=new Ve(n,a[u%a.length]);return m.scale.x=-1,h.add(d,m),h.scale.setScalar(1.25),h.rotation.order="YXZ",h.visible=!1,e.add(h),{group:h,right:d,left:m,phase:u*1.7}});return{update(c,u,h,d){const m=u>.07&&u<.86&&h<.08;l.forEach((v,_)=>{const g=d[_%Math.max(1,d.length)];if(v.group.visible=m&&g!==void 0&&g.d<60&&_<d.length*3,!v.group.visible)return;const f=c*.42+v.phase,p=Math.max(0,Math.sin(c*.21+v.phase*2.3)-.55)*2.2,M=(.5+g.wide*.35)*(1-Math.min(1,p)*.4),x=g.x+Math.sin(f)*M+Math.sin(f*2.7)*.25,w=g.z+Math.cos(f*1.27)*M+Math.cos(f*3.1)*.2,E=ln(x,w)+g.tall*.95+(.35+.3*Math.sin(c*1.9+v.phase))*(1-Math.min(1,p)),y=v.group.position;v.group.rotation.y=Math.atan2(x-y.x,w-y.z),y.set(x,E,w);const S=.25+(.5+.5*Math.sin(c*(p>.2?2.2:19)+v.phase))*1.05;v.right.rotation.z=S,v.left.rotation.z=-S})}}}const Mo={tree:90,cloud:18,mountain:8,cabin:8,flowers:40},Vb=new O(0,1,0),Rs=1.7;function xv(t,e){const n=Qn(t),i=[],r=e?9:12;for(let s=0;s<r;s+=1){const o=s/(r-1),a=s*2.4,l=(e?.13:.24)*Math.sin(Math.min(1,o*1.15+.12)*Math.PI)+.02,c=(e?.115:.17)*(.8+n()*.45),u=new Nl(c,2),h=u.attributes.position,d=n()*6;for(let g=0;g<h.count;g+=1){const f=h.getX(g)/c,p=h.getY(g)/c,M=h.getZ(g)/c,x=1+.13*Math.sin(f*6+d)*Math.sin(p*7+d)+.1*Math.sin(M*11+d*2);h.setXYZ(g,f*c*x,p*c*x*.88,M*c*x)}const m=u.attributes.normal;for(let g=0;g<h.count;g+=1){const f=Math.hypot(h.getX(g),h.getY(g),h.getZ(g))||1;m.setXYZ(g,h.getX(g)/f,h.getY(g)/f,h.getZ(g)/f)}const v=new O(Math.cos(a)*l,(e?.4:.44)+o*(e?.5:.42),Math.sin(a)*l);u.translate(v.x,v.y,v.z);const _=[];for(let g=0;g<74;g+=1){const f=1-g/73*1.75,p=g*2.4+d,M=Math.sqrt(Math.max(0,1-f*f)),x=new O(Math.cos(p)*M,f,Math.sin(p)*M),w=x.clone().multiplyScalar(c*(.9+n()*.12)).add(v),E=x.clone().multiplyScalar(.75).add(new O(n()-.5,n()*.5-.45,n()-.5)).normalize();_.push({at:w,along:E,out:x,long:c*(.22+n()*.16),wide:c*(.13+n()*.09),tone:(.72+Math.max(0,w.y-.36)*.75+Math.hypot(w.x,w.z)*.4)*(.86+n()*.34)})}i.push(V0(_)),i.push(H0(u,(g,f,p)=>.62+Math.max(0,f-.36)*.75+Math.hypot(g,p)*.4))}return Wn(i)}function Ed(t,e,n,i){const r=[new at(e,t,n,8).translate(0,n/2-.02,0)];if(i)for(let s=0;s<4;s+=1)r.push(new at(e*.35,e*.6,.32,5).translate(0,.16,0).rotateZ(.75).rotateY(s*1.7).translate(0,n*.55+s*.03,0));return Wn(r)}function Wb(t){const i=new at(1e-4,1,1,128,34,!0),r=i.attributes.position,s=i.attributes.uv;for(let c=0;c<s.count;c+=1)s.setXY(c,s.getX(c)*5,s.getY(c)*1.4+s.getX(c));const o=new Float32Array(r.count*3),a=t.seed*1.7,l=(c,u)=>.5*Math.sin(c*3+a+u*2)+.42*(1-2*Math.abs(Math.sin(c*3.5+a*2-u*2.2)))+.24*(1-2*Math.abs(Math.sin(c*6.5+a*3+u*5)))+.13*Math.sin(c*29+u*23+a)+.08*Math.sin(c*47-u*41);for(let c=0;c<r.count;c+=1){const u=r.getX(c),h=r.getZ(c),d=r.getY(c)+.5,m=1-d,v=Math.atan2(h,u),_=l(v,m),g=Math.pow(m,1.18)*(1+_*.24*Math.min(1,m*4)),f=Math.max(0,d+_*.075*Math.min(1,m*3)*(1-m*.6));r.setXYZ(c,Math.cos(v)*g,f,Math.sin(v)*g);const p=f>.55+_*.2+.05*Math.sin(v*17+a),M=p?{r:.96,g:.97,b:1}:Rn(t.colour,{r:.32,g:.36,b:.42},.22),x=p?1:.72+_*.24,w=new Oe().setRGB(M.r*x,M.g*x,M.b*x,Kt);o[c*3]=w.r,o[c*3+1]=w.g,o[c*3+2]=w.b}return i.setAttribute("color",new Dt(o,3)),i.computeVertexNormals(),i}function Xb(){const t=[new ut(.25,18,12).scale(.86,.98,1.25).translate(0,1,.26),new ut(.25,18,12).scale(.84,1,1.2).translate(0,1.02,-.3),new at(.2,.21,.62,16,1,!0).rotateX(Math.PI/2).translate(0,1,0),new at(.072,.15,.62,12).rotateX(.52).translate(0,1.34,.54),new ut(.105,14,10).scale(.8,.88,1.15).translate(0,1.64,.72),new at(.04,.075,.2,10).rotateX(1.75).translate(0,1.6,.86),new Lr(.05,.2,6).rotateZ(.9).translate(-.14,1.7,.62),new Lr(.05,.2,6).rotateZ(-.9).translate(.14,1.7,.62),new ut(.08,8,6).translate(0,1.08,-.55)];for(const[e,n]of[[-.13,.36],[.13,.36],[-.13,-.34],[.13,-.34]])t.push(new at(.075,.03,.5,8).translate(e,.66,n),new at(.028,.024,.44,7).translate(e,.22,n),new at(.03,.042,.06,7).translate(e,.03,n+.012));for(const e of[-1,1])t.push(new at(.01,.018,.34,6).rotateZ(-e*.42).translate(e*.12,1.88,.66),new at(.006,.011,.17,5).rotateX(.7).translate(e*.13,1.92,.72),new at(.006,.011,.15,5).rotateZ(e*.3).translate(e*.15,2.07,.66));return Wn(t.map(e=>e.index?e.toNonIndexed():e))}function Yb(t,e,n){const i=[],r=la(t,21),s=cs(t,33,[150,118,88],[70,50,38],14),o=cs(t,35,[240,236,226],[96,90,84],3),a=(fe,Re,Ne,_e)=>{const ye=new Mr(fe,ka(new dt({map:r,bumpMap:r,bumpScale:.7,vertexColors:!0,roughness:.88,side:hn,envMapIntensity:.4}),_e,!0),Mo.tree),De=new Mr(Re,ka(new dt({map:Ne,bumpMap:Ne,bumpScale:1,roughness:.92,envMapIntensity:.4}),_e),Mo.tree);for(const Ke of[ye,De])Ke.castShadow=!0,Ke.receiveShadow=!0,Ke.count=0,e.add(Ke);return ye.setColorAt(0,new Oe(1,1,1)),{crown:ye,stem:De,used:0}},l={spruce:a(_p(11,20,2,33),Ed(.026,.008,.9,!1),s,.018),maple:a(xv(4,!1),Ed(.042,.02,.58,!0),s,.014),birch:a(xv(6,!0),Ed(.022,.011,.7,!0),o,.026)},c=Qn(55),u=[],h=[];for(let fe=0;fe<34;fe+=1){const Re=c()*6.28,Ne=Math.sqrt(c())*.5,_e=.55+c()*.45,ye=new O(Math.cos(Re)*Ne,_e,Math.sin(Re)*Ne),De=.045+c()*.024,Ke=Array.from({length:6},(ve,lt)=>{const it=lt/6*Math.PI*2+Re;return{at:ye,along:new O(Math.cos(it),.34,Math.sin(it)).normalize(),out:new O(Math.cos(it)*-.3,1,Math.sin(it)*-.3).normalize(),long:De,wide:De*.95,tone:.8+lt%2*.18}});u.push(V0(Ke),H0(new ut(De*.3,6,4).scale(1,.7,1).translate(ye.x,ye.y+.004,ye.z),()=>1.7)),h.push(new Lr(.008,_e,4).translate(Math.cos(Re)*Ne,_e/2,Math.sin(Re)*Ne))}const d=new Mr(Wn(u),ka(new dt({map:r,vertexColors:!0,side:hn,roughness:.75}),.03,!0),Mo.flowers),m=new Mr(Wn(h),ka(new dt({map:r,color:6261308,roughness:.9}),.03),Mo.flowers);d.setColorAt(0,new Oe(1,1,1));const v=new Mr(new ut(1,20,8,0,Math.PI*2,0,Math.PI/2),new dt({map:ja(t,90),color:8820556,roughness:.95}),40);for(const fe of[d,m,v])fe.frustumCulled=!1,fe.receiveShadow=!0,fe.castShadow=!0,fe.count=0,e.add(fe);const _=bb(t,e,140),g=Hb(t,e),f=[3,8,14].map(fe=>tb(t,fe)),p=new Zi(1,1),M=[],x=ja(t,44),w=new dt({map:x,bumpMap:x,bumpScale:.7,vertexColors:!0,roughness:.92,envMapIntensity:.4}),E=[],y=cs(t,61,[176,128,84],[86,56,38],9),S=Dx(t,62),L=new dt({map:y,bumpMap:y,bumpScale:3,roughness:.85}),A=new dt({color:4864550,map:r,emissive:16757850,emissiveIntensity:.3,roughness:.4}),D=Wn([...Array.from({length:7},(fe,Re)=>new at(.042,.042,1.06,8).rotateZ(Math.PI/2).translate(0,.04+Re*.076,.36)),...Array.from({length:7},(fe,Re)=>new at(.042,.042,1.06,8).rotateZ(Math.PI/2).translate(0,.04+Re*.076,-.36)),...Array.from({length:7},(fe,Re)=>new at(.042,.042,.82,8).rotateX(Math.PI/2).translate(.47,.078+Re*.076,0)),...Array.from({length:7},(fe,Re)=>new at(.042,.042,.82,8).rotateX(Math.PI/2).translate(-.47,.078+Re*.076,0)),new at(1e-4,.51,.42,4,1).rotateY(Math.PI/4).scale(1.3,1,1).translate(0,.76,0),new qi(.14,.5,.14).translate(.27,.92,-.08)]),H=Wn([1,-1].map(fe=>new qi(1.24,.05,.66).rotateX(fe*.78).translate(0,.78,fe*.235))),F=Wn([[-.28,.41],[.28,.41],[-.28,-.41],[.28,-.41]].map(([fe,Re])=>new qi(.17,.17,.02).translate(fe,.32,Re))),C=[],N=new Vt;N.setAttribute("position",new Dt(new Float32Array([0,0,.16,0,0,-.12,.62,0,-.1,0,0,.16,.62,0,-.1,.44,0,.1]),3)),N.setAttribute("uv",new Dt(new Float32Array(12),2)),N.computeVertexNormals();const X=new dt({color:3752010,map:r,side:hn,roughness:.9}),z=Array.from({length:7},(fe,Re)=>{const Ne=new Lt,_e=new Ve(N,X),ye=new Ve(N,X);return ye.scale.x=-1,Ne.add(_e,ye),Ne.scale.setScalar(1.5),Ne.visible=!1,e.add(Ne),{group:Ne,right:_e,left:ye,phase:Re*.9}}),$=ja(t,91),B=new dt({map:$,bumpMap:$,bumpScale:.2,color:12618328,roughness:.95}),G=Xb(),Y=[[9,27,.6],[11.5,29,-.9],[7.6,31,2.2]].map(([fe,Re,Ne],_e)=>{const ye=new Ve(G,B);return ye.castShadow=!0,ye.scale.setScalar(_e===2?.62:.95),ye.position.set(fe,ln(fe,-Re),-Re),ye.visible=!1,e.add(ye),{mesh:ye,x:fe,d:Re,face:Ne,here:0}}),ie=new Nt,xe=new xi,k=new O,ee=new O,de=new Oe,me=new Oe;let oe=0;const be=[],He=fe=>{const Re=Math.min(1,fe/Rs);return Re>=1?1:1-Math.pow(1-Re,3)*Math.cos(Re*5.5)},Fe=fe=>{const{place:Re,dab:Ne}=fe,_e=Math.max(.02,He(fe.age));if(xe.setFromAxisAngle(Vb,Ne.seed*2.4),k.set(Re.x,Re.y-.05,Re.z),Ne.kind==="tree"){const ye=Re.species==="spruce"?Re.wide/Re.tall/.5:1;ee.set(Re.tall*_e*ye,Re.tall*_e,Re.tall*_e*ye),ie.compose(k,xe,ee);const De=l[Re.species];De.crown.setMatrixAt(fe.slot,ie),De.stem.setMatrixAt(fe.slot,ie),De.crown.instanceMatrix.needsUpdate=!0,De.stem.instanceMatrix.needsUpdate=!0,De.crown.boundingSphere=null,De.stem.boundingSphere=null}else ee.set(Re.wide*_e,Re.tall*_e,Re.wide*_e*.8),ie.compose(k,xe,ee),d.setMatrixAt(fe.slot,ie),m.setMatrixAt(fe.slot,ie),d.instanceMatrix.needsUpdate=!0,m.instanceMatrix.needsUpdate=!0},ht=()=>{i.length=0;for(const fe of[l.spruce,l.maple,l.birch])fe.used=0,fe.crown.count=0,fe.stem.count=0;d.count=0,m.count=0,v.count=0,_.clear();for(const fe of M)e.remove(fe.mesh),fe.material.dispose();for(const fe of E)e.remove(fe.mesh),fe.mesh.geometry.dispose();for(const fe of C)e.remove(fe.group),fe.roof.dispose();M.length=0,E.length=0,C.length=0},st=(fe,Re=!1)=>{const Ne=i.filter(De=>De.dab.kind===fe.kind);if(Ne.length>=Mo[fe.kind]){const De=i.filter(Ke=>Ke!==Ne[0]);ht();for(const Ke of De)st(Ke.dab,!0)}const _e=ff(fe),ye={dab:fe,place:_e,age:Re?Rs:0,slot:0};if(i.push(ye),de.setRGB(fe.colour.r,fe.colour.g,fe.colour.b,Kt),fe.kind==="tree"){const De=l[_e.species];ye.slot=De.used,De.used+=1,De.crown.count=De.used,De.stem.count=De.used,De.crown.setColorAt(ye.slot,de.clone().multiplyScalar(_e.species==="spruce"?2:1.6)),De.crown.instanceColor&&(De.crown.instanceColor.needsUpdate=!0),Fe(ye)}else if(fe.kind==="flowers")ye.slot=d.count,d.count+=1,m.count+=1,d.setColorAt(ye.slot,de.clone().multiplyScalar(1.5)),d.instanceColor&&(d.instanceColor.needsUpdate=!0),Fe(ye);else if(fe.kind==="cloud"){const De=new ps({map:f[fe.seed%f.length],transparent:!0,depthWrite:!1,fog:!1}),Ke=new Ve(p,De);Ke.position.set(_e.x,_e.y,_e.z),Ke.scale.set(_e.wide*1.25,_e.tall*1.25,1),Ke.renderOrder=1,e.add(Ke),M.push({item:ye,mesh:Ke,material:De,base:de.clone()})}else if(fe.kind==="mountain"){const De=new Ve(Wb(fe),w);De.position.set(_e.x,0,_e.z),e.add(De),E.push({item:ye,mesh:De})}else{const De=new Lt,Ke=new dt({map:S,bumpMap:S,bumpScale:2,roughness:.85});Ke.color.copy(de).multiplyScalar(2.1);for(const[lt,it]of[[D,L],[F,A]]){const W=new Ve(lt,it);W.castShadow=!0,W.receiveShadow=!0,De.add(W)}const ve=new Ve(H,Ke);ve.castShadow=!0,De.add(ve),De.position.set(_e.x,_e.y,_e.z),De.rotation.y=Math.atan2(Xt.x-_e.x,Xt.z-_e.z)+(fe.seed%2===0?.45:-.45),e.add(De),C.push({item:ye,group:De,roof:Ke})}return!_e.afloat&&_e.d<120&&(fe.kind==="tree"?_.add(_e.x,_e.z,_e.wide*.95):fe.kind==="cabin"&&_.add(_e.x,_e.z,_e.wide*1.55)),_e.afloat&&v.count<40&&(ie.compose(k.set(_e.x,dn.level-.25,_e.z),xe.identity(),ee.set(_e.wide*.75,.55,_e.wide*.6)),v.setMatrixAt(v.count,ie),v.count+=1,v.instanceMatrix.needsUpdate=!0),_e};return{add:st,clear(){ht();for(const fe of Y)fe.here=0},get deer(){return oe},trees(){const fe=[];for(const{dab:Re,place:Ne,age:_e}of i)Re.kind==="tree"&&_e>=Rs&&!Ne.afloat&&fe.push(Ne);return fe},blocks(fe,Re){const Ne=[];for(const{dab:_e,place:ye,age:De}of i)_e.kind!=="tree"&&_e.kind!=="cabin"||Math.abs(ye.x-fe)>9||Math.abs(ye.z-Re)>9||De<.4||Ne.push({x:ye.x,z:ye.z,r:_e.kind==="tree"?ye.tall*.035+.12:ye.wide*.62});return Ne},update(fe,Re,Ne,_e,ye){let De=0;be.length=0;for(const ve of i)ve.dab.kind==="flowers"&&!ve.place.afloat&&ve.place.d<60&&be.push(ve.place),ve.dab.kind==="tree"&&(De+=1),!(ve.age>=Rs)&&(ve.age+=fe,(ve.dab.kind==="tree"||ve.dab.kind==="flowers")&&Fe(ve));g.update(Re,Ne,ye,be);const Ke=Math.max(0,(Ne-.68)/.32);me.setRGB(1.18,1.18,1.18).lerp(_e.sun,.12+Ke*.75).multiplyScalar(1-Ke*.12);for(const ve of M){const lt=Math.min(1,ve.item.age/Rs);ve.material.opacity=lt,ve.material.color.copy(ve.base).lerp(de.setRGB(1,1,1),.3).multiply(me),ve.mesh.position.x=ve.item.place.x+Math.sin(Re*.012+ve.item.dab.seed)*9-Math.sin(ve.item.dab.seed)*9,ve.mesh.scale.set(ve.item.place.wide*1.25*(.6+.4*lt),ve.item.place.tall*1.25*(.6+.4*lt),1)}for(const ve of E){const lt=1-Math.pow(1-Math.min(1,ve.item.age/Rs),3);ve.mesh.scale.set(ve.item.place.wide,ve.item.place.tall*Math.max(.01,lt),ve.item.place.wide*.55)}A.emissiveIntensity=.25+Ke*2.6;for(const ve of C){const lt=Math.max(.02,He(ve.item.age)),it=ve.item.place.tall/1.15;if(ve.group.scale.setScalar(it*lt),ve.item.age>=Rs&&Math.random()<fe*2.4){const W=ve.group.rotation.y;n.add({x:ve.item.place.x+Math.cos(W)*.27*it,y:ve.item.place.y+1.2*it,z:ve.item.place.z-Math.sin(W)*.27*it,vx:.13*it,vy:.17*it,vz:0,life:7,size:.2*it,grow:.13*it,r:.16+_e.horizon.r*.5*_e.ambient,g:.16+_e.horizon.g*.5*_e.ambient,b:.17+_e.horizon.b*.5*_e.ambient,alpha:.17,wander:.5})}}z.forEach((ve,lt)=>{if(ve.group.visible=De>=3&&lt<Math.min(z.length,De-1)&&Ne<.97,!ve.group.visible)return;const it=Re*.085+ve.phase*.16+lt%2*.1,W=34+Math.sin(Re*.06+ve.phase)*9,kt=Math.cos(it)*W*1.35,ct=-62+Math.sin(it)*W;ve.group.position.set(kt,7+Math.sin(Re*.21+ve.phase)*2.6,ct),ve.group.rotation.y=Math.atan2(-Math.sin(it)*1.35,Math.cos(it));const wt=Math.sin(Re*7+ve.phase*3)*(.35+.3*Math.sin(Re*.6+ve.phase));ve.right.rotation.z=wt,ve.left.rotation.z=-wt}),oe=0,Y.forEach((ve,lt)=>{const it=De>=6+lt*2;if(ve.here=Math.min(1,Math.max(0,ve.here+(it?fe:-fe)*.12)),ve.mesh.visible=ve.here>.01,!ve.mesh.visible)return;oe+=1;const W=ve.here<1,kt=(1-ve.here)*26,ct=ve.x+kt;ve.mesh.position.set(ct,ln(ct,-ve.d)+(W?Math.abs(Math.sin(Re*5+lt))*.06:0),-ve.d),ve.mesh.rotation.y=W?-Math.PI/2:ve.face+Math.sin(Re*.13+lt*2)*.7,ve.mesh.rotation.x=W?0:Math.max(0,Math.sin(Re*.19+lt*2.1))*.2})}}}const Ba={from:.42,full:.46,ease:.53,to:.57},Uc={from:.55,full:.6,ease:.68,to:.74},Mv=(t,e)=>Math.abs(t)<5.7&&e>-6.3&&e<4.7;function qb(t,e){const n=t.quality==="low"?360:t.quality==="medium"?700:1e3,i=new Float32Array(n*3),r=new Float32Array(n),s=new Float32Array(n*6);for(let M=0;M<n;M+=1)i[M*3]=Math.random()*2-1,i[M*3+1]=Math.random(),i[M*3+2]=Math.random()*2-1,r[M]=9+Math.random()*3;const o=new Vt,a=new Dt(s,3);a.setUsage(ix),o.setAttribute("position",a);const l=new fx({color:13950436,transparent:!0,opacity:0,depthWrite:!1}),c=new Aw(o,l);c.frustumCulled=!1,c.visible=!1,e.add(c);const u=512,h=t.canvas2d(u,u/2),d=h.getContext("2d");if(d){const M=["#b04aa0","#4d5fd0","#3aa6d8","#55b84a","#f2d23c","#f29a38","#e2463c"],x=d.createRadialGradient(u/2,u/2,u*.36,u/2,u/2,u*.5);x.addColorStop(0,"rgba(0,0,0,0)"),M.forEach((w,E)=>x.addColorStop(.12+E/(M.length-1)*.76,w)),x.addColorStop(1,"rgba(0,0,0,0)"),d.fillStyle=x,d.fillRect(0,0,u,u/2)}const m=new Dl(h);m.colorSpace=Kt;const v=new ps({map:m,transparent:!0,opacity:0,blending:qo,depthWrite:!1,fog:!1}),_=new Ve(new Zi(1,.5).translate(0,.25,0),v);_.scale.setScalar(560),_.position.set(70,-60,-330),_.rotation.y=-.18,_.renderOrder=0,_.visible=!1,e.add(_);let g=0,f=0,p=0;return{get rain(){return g},get bow(){return f},update(M,x,w,E){p+=M;const y=Math.min(1,.3+w*.14);if(g=nn(Ba.from,Ba.full,x)*(1-nn(Ba.ease,Ba.to,x))*y,f=nn(Uc.from,Uc.full,x)*(1-nn(Uc.ease,Uc.to,x)),_.visible=f>.01,v.opacity=f*.42,c.visible=g>.01,!c.visible)return;l.opacity=.14+g*.3;const S=E.z<-6.3||!Mv(E.x,E.z),L=E.x,A=S?E.z:E.z-15,D=S?13:12,H=Math.floor(n*(.25+g*.75));for(let F=0;F<n;F+=1){const C=F*6,N=L+i[F*3]*D,X=A+i[F*3+2]*D;let z=E.y+12-(i[F*3+1]*18+p*r[F])%18;(F>=H||Mv(N,X))&&(z=-1e3),s[C]=N,s[C+1]=z,s[C+2]=X,s[C+3]=N-.06,s[C+4]=z-.45,s[C+5]=X+.03}a.needsUpdate=!0}}}const $b=390,Kb=1.8,Zb=300,Td=3,yv=[{r:.22,g:.42,b:.2},{r:.16,g:.36,b:.3},{r:.62,g:.4,b:.14},{r:.3,g:.5,b:.18}],Sv=[{r:.95,g:.55,b:.7},{r:.98,g:.85,b:.3},{r:.96,g:.95,b:.9},{r:.62,g:.45,b:.85},{r:.95,g:.45,b:.3}],Qb=new Set(["planted","drop","gather","squirrel"]),er=[{text:"Tree, cloud, peak and cabin",goal:4},{text:"Mix three colours",goal:3},{text:"Gather six acorns",goal:6},{text:"Squirrel plants two trees",goal:2}],Fc=1.62,Vr={x:-.42,z:.2,yaw:.02,pitch:-.15},Jb=new O(-.95,1.08,2.35),_o=4.4,jb=9,wv=6,Ad={r:.86,g:.79,b:.66};function eR(t){ab();const e=new I0,n=new ti(62,16/9,.05,1300);t.renderer.toneMappingExposure=.92,e.environment=nb(t),e.environmentIntensity=.7;const i=Fb(t,e),r=kb(t,e),s=new Ib(t.quality==="low"?160:420);e.add(s.points);const o=Yb(t,e,s),a=Pb(t),l=Rb(t,e,a),c=Cb(t,a()[0]);e.add(c.group);const u=zb(t,e),h=Ab(t),d=ob(t,e,s,l.bowl),m=qb(t,e),v=ub(t),_=(V,pe)=>{const Te=t.canvas2d(Li*pe,mi*pe),Pe=new Dl(Te);Pe.colorSpace=Kt,Pe.anisotropy=8,V.map=Pe,V.emissive.set(16777215),V.emissiveMap=Pe,V.emissiveIntensity=.36;let et=null;return{draw(vt){gb(Te,v,vt),Pe.needsUpdate=!0},begin(vt,je){et=et??vb(t,Te,v),et.begin(vt,je)},live(vt){et==null||et.draw(vt),Pe.needsUpdate=!0}}},g=_(l.canvas.material,1),f=_(l.bobCanvas,.6),p=l.gallery.map(V=>_(V.material,.5)),M=Eb();let x=-1;const w=()=>{const V=yb(t),pe=[...V,...wb().slice(V.length)];p.forEach((Te,Pe)=>{Pe<pe.length&&Te.draw(pe[Pe])})},E=a(),y=new Lt;for(const V of E)y.add(V.group);e.add(y);const S=d.model();e.add(S);const L=new O(0,1,0),A=new O(Vr.x,0,Vr.z),D=new O,H=new O,F=new O,C=new O,N=new O,X=new O,z=new O,$=new O,B=new O,G=new O,Y=new xi,ie=new xi,xe=new O,k=new Ze,ee=Qn(Math.floor(performance.now())+11),de=[...l.pigments.map((V,pe)=>({kind:"pigment",index:pe,at:V,radius:.07,reach:_o})),...l.rack.map(({at:V},pe)=>({kind:"brush",index:pe,at:V,radius:.085,reach:_o})),{kind:"water",at:l.water.at,radius:.11,reach:_o},{kind:"bowl",at:l.bowl,radius:.13,reach:_o},{kind:"squirrel",at:u.at,radius:.26,reach:_o},{kind:"chair",at:new O(di.x,.75,di.z),radius:.5,reach:2.8},{kind:"bob",at:new O(Zr.x,1.6,Zr.z),radius:.36,reach:3.6}],me=()=>gr.map(()=>({parts:ta.map(()=>0),load:0}));let oe=[],be=me(),He=0,Fe=Vr.yaw,ht=Vr.pitch,st=Fc,fe=0,Re=0,Ne=0,_e=0,ye=0,De=!1,Ke=!1,ve=-1,lt=!1,it=0,W=0,kt=0,ct=0,wt=0,Ce=0,xt=new Set,Be=new Set,Je=new Set,P=0,T=20,J=-1,le=0,ue={u:0,v:0,seed:1},Ee=0,we=0,se=0,ae=0,I=0,R=0,Q="away",K=Td,he=0,ge=0,U=-1,j=0,ce=er.map(()=>!1),Z=er.map(()=>0),Me={r:.75,g:.86,b:.89};const Ge=V=>qA(V.parts),Se=V=>V.load<=0?pp:Rn(pp,Ge(V),Math.min(1,.35+V.load*2.2)),Qe=V=>oe.reduce((pe,Te)=>pe+(Te.kind===V?1:0),0),rt=(V,pe=!1)=>{if(!pe&&P>.6)return;const Te=vv(V,Qb.has(V)?0:Math.floor(ee()*Lb(V))),Pe=2.4+Te.length*.055;t.hud.say(`Bob: ${Te}`,Pe),P=Pe-.8,T=22+ee()*12,h.play("voice",Math.floor(ee()*3)),Je.add(V)},Mt=V=>{Je.has(V)||rt(V,!0)},Ft=()=>{E.forEach((Te,Pe)=>{const et=be[Pe],vt=et.load>0?Rn(Ad,Ge(et),Math.min(1,.4+et.load)):Ad;Te.tip.color.setRGB(vt.r,vt.g,vt.b,Kt),l.rack[Pe].model.tip.color.copy(Te.tip.color),Te.group.visible=Pe===He,l.rack[Pe].model.group.visible=Pe!==He});const V=be[He],pe=V.load>0?Ge(V):{r:.8,g:.68,b:.5};l.puddle.color.setRGB(pe.r,pe.g,pe.b,Kt)},vn=V=>{Me=V,l.water.material.color.setRGB(V.r,V.g,V.b,Kt)},Sn=(V,pe)=>{$.copy(V),se=pe},Si=V=>{He=V,h.play("pick"),Ft()},wi=V=>{const pe=be[He];pe.load<=0&&pe.parts.fill(0),pe.parts[V]+=1;const Te=pe.parts.reduce((Pe,et)=>Pe+et,0);if(Te>wv&&(pe.parts=pe.parts.map(Pe=>Pe*wv/Te)),pe.load=1,wt+=1,Sn(l.pigments[V],.34),h.play("dip",V),Ft(),pe.parts.filter(Pe=>Pe>.2).length>1){const Pe=uv(Ge(pe));xt.has(Pe)||(xt.add(Pe),it+=15,xt.size===1?Mt("mixed"):ee()<.3&&rt("mixed"))}else wt===1&&Mt("dip")},jt=()=>{const V=be[He];V.load>0&&(vn(Rn(Me,Ge(V),.3)),ct+=1,ct<=10&&(it+=5),(ct===1||ee()<.4)&&rt("wash",ct===1)),V.parts.fill(0),V.load=0,I=.85,ae=0,Sn(l.water.at,.85),h.play("rinse"),Ft()},wn=V=>({kind:gr[He].kind,u:ue.u,v:ue.v,size:le,colour:V,seed:ue.seed}),Jn=()=>{const V=be[He],pe=gr[He].kind,Te=Se(V),Pe=tt=>Math.min(1,Math.max(0,tt+(ee()-.5)*.05)),et=wn({r:Pe(Te.r),g:Pe(Te.g),b:Pe(Te.b)}),vt=Qe(pe)>=Mo[pe];vt&&oe.splice(oe.findIndex(tt=>tt.kind===pe),1),oe.push(et);const je=o.add(et);vt?g.draw(oe):g.live(et);const _t=V.load<=0;V.load=Math.max(0,V.load-1/jb),V.load<.01&&(V.load=0),Ft(),it+=10+(Be.has(pe)?0:40),Be.add(pe),h.play(pe==="mountain"?"big":"set",oe.length*2+He);for(let tt=0;tt<16;tt+=1)s.add({x:z.x+(ee()-.5)*.1,y:z.y+(ee()-.5)*.1,z:z.z+.03,vx:(ee()-.5)*.3,vy:ee()*.25,vz:ee()*.2,life:.9,size:.012,r:Te.r*1.3,g:Te.g*1.3,b:Te.b*1.3,fall:.3}),je.d<200&&s.add({x:je.x+(ee()-.5)*je.wide,y:je.y+ee()*je.tall,z:je.z+.5,vy:.5,life:1.6+ee(),size:je.d*.006,r:1.5,g:1.35,b:.9,alpha:.7,wander:3});const Wt=_t?"misty":je.afloat?"afloat":pe==="tree"?je.species:pe;Je.has(Wt)?ee()<.16&&rt(Wt):rt(Wt,!0)},jn=()=>{De=!0,D.set(0,0,0),Fe=di.yaw,ht=-.02,h.play("creak"),rt("sit",!0)},li=()=>{De=!1,A.set(di.x-.75,0,di.z-.2),h.play("creak")},cr=(V,pe,Te,Pe,et=.4)=>{for(let vt=0;vt<Te;vt+=1)s.add({x:V.x+(ee()-.5)*pe,y:V.y+ee()*pe,z:V.z+(ee()-.5)*pe,vx:(ee()-.5)*et,vy:ee()*et+et*.5,vz:(ee()-.5)*et,life:1+ee()*.8,size:Math.max(.012,pe*.12),r:Pe.r,g:Pe.g,b:Pe.b,alpha:.85,wander:pe*.3})},Qs=new O,Ur=(V,pe,Te)=>{for(let Pe=0;Pe<12;Pe+=1){const et={kind:V,u:.1+ee()*.8,v:.03+ee()*.2,size:Te,colour:pe,seed:Math.floor(ee()*900)+1},vt=ff(et);if(!vt.afloat&&vt.d<75)return et}return null},pf=()=>{const V=Ur("tree",yv[Math.floor(ee()*yv.length)],.2+ee()*.45);if(!V)return;const pe=o.add(V);ge+=1,it+=40,cr(Qs.set(pe.x,pe.y+.4,pe.z),pe.tall*.5,40,{r:1.6,g:2,b:.9},1.2),h.play("plant"),rt("planted",ge===1)},zl=()=>{const V=Math.min(7,2+Qe("cloud"));for(let pe=0;pe<V;pe+=1){const Te=Ur("flowers",Sv[Math.floor(ee()*Sv.length)],.3+ee()*.5);if(!Te)continue;const Pe=o.add(Te);cr(Qs.set(Pe.x,Pe.y+.2,Pe.z),Pe.wide*.5,14,{r:2,g:1.6,b:1.8},.6)}j=V,h.play("plant"),rt(Qe("cloud")>0?"bloom":"sprout",!0)},ca=()=>[["tree","cloud","mountain","cabin"].filter(V=>Be.has(V)).length,xt.size,he,ge],ua=()=>ce.filter(V=>V).length,mf=()=>{const V=ca();er.forEach((pe,Te)=>{if(ce[Te]||V[Te]<pe.goal)return;ce[Te]=!0,Z[Te]=1,it+=100,h.play("aim");const Pe=`Aim met: ${pe.text}. Bob: ${vv("aim")}`;t.hud.say(Pe,4.5),P=4,cr(Qs.copy(n.position).addScaledVector(H,1.1),.7,30,{r:2.4,g:1.6,b:.5},.5)})},gf=V=>{if(V.kind==="pigment")wi(V.index);else if(V.kind==="brush")Si(V.index);else if(V.kind==="water")jt();else if(V.kind==="bowl")K>0?(Ke=!Ke,h.play("nut"),Sn(l.bowl,.3)):rt("empty",!0);else if(V.kind==="chair")jn();else if(V.kind==="bob")rt("hello",!0);else if(u.mood==="waiting"){if(h.play("chirp"),K<=0){rt("empty",!0);return}Ke=!1,K-=1,kt+=1,it+=30,u.feed(),U=8,h.play("crunch"),cr(u.at,.12,14,{r:1.8,g:1.3,b:.6}),rt("fed",!0)}},kl=V=>{if(V.kind==="pigment"){const pe=be[He];return`${pe.load>0&&pe.parts.some((Te,Pe)=>Te>0&&Pe!==V.index)?"Mix in":"Dip in"} ${ta[V.index].name}`}return V.kind==="brush"?`${gr[V.index].name}: ${gr[V.index].paints}`:V.kind==="water"?be[He].load>0?"Wash the brush":"Swish a clean brush":V.kind==="bowl"?Ke?"Put the acorn back":K>0?`Take an acorn (${K} in the bowl)`:"Empty: trees outside drop acorns":V.kind==="chair"?"Sit and watch the day go by":V.kind==="bob"?"Chat with Bob":K>0?"Give it an acorn to plant":"Say hello. It would like an acorn"},b=()=>{const V=l.canvas.group;if(V.worldToLocal(X.copy(n.position)),V.worldToLocal(N.copy(n.position).add(H)).sub(X),X.z<.03||N.z>-.05)return null;const pe=(.022-X.z)/N.z,Te=(X.x+N.x*pe)/Hu.wide+.5,Pe=(X.y+N.y*pe)/Hu.tall+.5;return pe>_o||Te<.01||Te>.99||Pe<.01||Pe>.99?null:{u:Te,v:Pe,d:pe}},q=V=>{let pe=null,Te=1;for(const Pe of de){if(Pe.kind==="brush"&&Pe.index===He||Pe.kind==="squirrel"&&u.mood!=="waiting")continue;N.copy(Pe.at).sub(n.position);const et=N.length();if(et>Pe.reach||et>V)continue;const vt=Math.acos(Math.min(1,N.dot(H)/et))/(Math.atan(Pe.radius/et)+.022);vt<Te&&(Te=vt,pe=Pe)}return pe},re=(V,pe)=>Math.abs(V)<5.35&&pe>-5.86&&pe<4.3?0:ln(V,pe),te=(V,pe)=>{const Te=A.z<-4.2||Math.abs(A.x)>5.3||A.z>4.3,Pe=Te?4.3:2.5,et=1-Math.exp(-V*9);D.x+=((-Math.sin(Fe)*pe.move.y+Math.cos(Fe)*pe.move.x)*Pe-D.x)*et,D.z+=((-Math.cos(Fe)*pe.move.y-Math.sin(Fe)*pe.move.x)*Pe-D.z)*et;const vt=A.x,je=A.z;A.x+=D.x*V,A.z+=D.z*V;const _t=.27;for(const tt of l.solids){const Et=Math.max(tt.x0,Math.min(tt.x1,A.x)),un=Math.max(tt.z0,Math.min(tt.z1,A.z)),xs=A.x-Et,tn=A.z-un,Ei=Math.hypot(xs,tn);if(Ei>=_t)continue;if(Ei>1e-4){A.x=Et+xs/Ei*_t,A.z=un+tn/Ei*_t;continue}const Ms=[A.x-tt.x0,tt.x1-A.x,A.z-tt.z0,tt.z1-A.z],ys=Math.min(...Ms);ys===Ms[0]?A.x=tt.x0-_t:ys===Ms[1]?A.x=tt.x1+_t:ys===Ms[2]?A.z=tt.z0-_t:A.z=tt.z1+_t}if(Te){for(const Et of o.blocks(A.x,A.z)){const un=Math.hypot(A.x-Et.x,A.z-Et.z)||.01;un<Et.r+_t&&(A.x=Et.x+(A.x-Et.x)/un*(Et.r+_t),A.z=Et.z+(A.z-Et.z)/un*(Et.r+_t))}const tt=Ys(A.x,A.z);tt<1.12&&(A.x=dn.x+(A.x-dn.x)*1.12/tt,A.z=-90+(A.z+dn.d)*1.12/tt),A.x=Math.max(-36,Math.min(36,A.x)),A.z=Math.max(-66,Math.min(9,A.z))}const Wt=Math.hypot(A.x-vt,A.z-je);if(Ce+=Wt,fe+=Wt,Re+=Wt*4.4,fe>(Te?1.15:.82)&&(fe=0,h.play(Te&&A.z<-5.86?"grass":"step")),A.z<-12&&Mt("outside"),Te)for(const tt of d.gather(A.x,A.z))K+=1,he+=1,it+=10,h.play("gather",he),cr(tt.setY(tt.y+.2),.4,22,{r:2.4,g:1.7,b:.6},.9),he===1?rt("gather",!0):P<=.6&&(t.hud.say(`Acorn gathered. ${K} for the squirrel`,2.2),P=1.6)},ne=()=>{if(ve>=0)return"The day is done";if(De)return"Watch the valley";if(Ke&&u.mood==="waiting")return"Offer the squirrel its acorn";const V=Qe("tree");if(wt===0&&oe.length===0)return"Dip your brush in a colour";if(V===0)return He===0?"Dab a tree on your canvas":"Fan brush: dab a tree";if(V<3)return`Give that tree a friend: ${V} of 3`;if(u.mood==="waiting"&&kt===0)return K>0?"Give the squirrel an acorn":"Gather an acorn for the squirrel";if(Qe("cloud")===0)return"Round brush: float a cloud";if(he===0&&d.lying>0)return"Out the door: gather a fallen acorn";if(m.rain>.15)return"Listen to the rain on the roof";if(Qe("mountain")===0)return"Palette knife: raise a mountain";if(xt.size===0)return"Mix two colours on one brush";if(Qe("cabin")===0)return"Liner brush: build a cabin";if(ct===0)return"Wash your brush in the jar";if(m.bow>.4)return"Look out: a rainbow";const pe=er.findIndex((Te,Pe)=>!ce[Pe]);return pe>=0&&ye<.9?`Aim: ${er[pe].text.toLowerCase()}`:ye>.86?"Enjoy the last of the light":"Paint whatever makes you smile"},Ie=()=>{const V=Math.floor((7+ye*12.5)*6+.001)*10,pe=Math.floor(V/60);return`${(pe+11)%12+1}:${String(V%60).padStart(2,"0")} ${pe<12?"am":"pm"}`},We=(V,pe)=>{const Te=ve<0&&!lt&&!De;if(y.visible=Te,S.visible=Te&&Ke,!Te)return;F.crossVectors(H,L).normalize(),C.crossVectors(F,H);const Pe=n.aspect<.8?.55:1,et=t.reducedMotion?0:.006,vt=Math.sin(Re*.5)*et,je=Math.abs(Math.cos(Re*.5))*et,_t=ae>0&&!t.reducedMotion?Math.sin(Ne*74)*.018:0;B.copy(n.position).addScaledVector(H,.52).addScaledVector(F,.2*Pe+vt+_t).addScaledVector(C,-.105-je);const Wt=se>0||pe;if(we+=((Wt?1:0)-we)*(1-Math.exp(-V*(Wt?15:11))),se>0&&(z.copy($),z.y+=.02),y.position.copy(B).lerp(z,we),J>=0){const tt=.012+le*.02;y.position.addScaledVector(F,Math.sin(Ne*15)*tt).addScaledVector(C,Math.cos(Ne*19)*tt)}else I>0?(y.position.x+=Math.sin(Ne*15)*.03*we,y.position.z+=Math.cos(Ne*15)*.03*we):pe&&se<=0&&y.position.addScaledVector(H,-.05*we);G.set(0,0,0).addScaledVector(H,-.55).addScaledVector(F,.32).addScaledVector(C,-.76).normalize(),Y.setFromUnitVectors(L,G),G.set(0,0,0).addScaledVector(H,-.62).addScaledVector(F,.52).addScaledVector(C,se>0?.5:-.46).normalize(),ie.setFromUnitVectors(L,G),y.quaternion.copy(Y).slerp(ie,we),y.scale.setScalar(1+we*.5),S.visible&&S.position.copy(n.position).addScaledVector(H,.42).addScaledVector(F,-.17*Pe-vt).addScaledVector(C,-.12-je)},Le=V=>{Ne+=V,m.update(V,ye,Qe("cloud"),n.position),i.set(ye,Ne,n.position,{gloom:m.rain*.9,mist:1-nn(.03,.13,ye)}),r.update(Ne,i.light),o.update(V,Ne,ye,i.light,m.rain),l.update(Ne,ye,i.light,De?1:.1,i.sunDirection,m.rain),P=Math.max(0,P-V),c.update(V,{clock:Ne,talking:P>0,waving:ve>=0||lt,guest:n.position});const pe=Math.floor(ye*15);pe!==x&&(x=pe,f.draw(M.slice(0,pe))),n.position.z>-5&&Math.random()<V*7&&s.add({x:(Math.random()-.5)*.5,y:.3+Math.random()*.2,z:3.42+Math.random()*.12,vx:(Math.random()-.5)*.2,vy:.5+Math.random()*.6,life:.6+Math.random()*.7,size:.014,r:5,g:1.7+Math.random(),b:.3,wander:2.2});const Te=n.position.z<-4.4&&t.quality!=="low";if(Te&&ye<.9&&m.rain<.05&&Math.random()<V*9&&s.add({x:n.position.x+(Math.random()-.5)*18,y:n.position.y-.8+Math.random()*3.5,z:n.position.z+(Math.random()-.5)*18,vx:.35,vy:.03,vz:.1,life:7,size:.03,r:1.3,g:1.25,b:1.05,alpha:.7,wander:.5}),Te&&m.rain>.08&&Math.random()<V*70*m.rain){const Pe=n.position.x+(Math.random()-.5)*12,et=n.position.z+(Math.random()-.5)*12;et<-6.4&&s.add({x:Pe,y:ln(Pe,et)+.06,z:et,vy:.9,life:.28,size:.04,grow:.1,r:.85,g:.95,b:1,alpha:.5,fall:6})}if(Math.random()<V*5&&s.add({x:(Math.random()-.5)*5,y:.5+Math.random()*2,z:-3.4+Math.random()*4,vx:.02,vy:-.01,life:7,size:.009,r:1.1,g:1,b:.8,alpha:.4*i.light.bright/3,wander:.05}),ye>.84&&Math.random()<V*14){const Pe=9+Math.random()*26,et=(Math.random()-.5)*(12+Pe*1.2);s.add({x:et,y:ln(et,-Pe)+.4+Math.random()*1.6,z:-Pe,life:4,size:.1,r:3,g:2.6,b:.8,alpha:.9,wander:2.4})}t.renderer.getDrawingBufferSize(k),s.update(V,k.y,n.fov)},ze=()=>n.position.z<-4?1:Math.max(.12,.5-Math.hypot(n.position.x,n.position.z+3.6)*.09),$e=()=>Math.max(0,1-Math.hypot(n.position.x,n.position.z-3.2)/7)*(n.position.z<-4?.1:1),pt=()=>{const{group:V,easel:pe,frame:Te}=l.canvas;V.position.copy(pe.position),V.quaternion.copy(pe.turn),V.updateMatrixWorld(!0),Te.visible=!1},yt=()=>{lt=!0,W=1,Mb(t,oe);const V=oe.length;t.end({won:!0,title:V>0?"Your painting is on the wall":"A quiet day by the window",reason:V===0?"You kept Bob company and watched the rain go by. The valley will be here tomorrow.":`The sun is down, the fire is warm, and ${V===1?"the thing you painted is":V===2?"both things you painted are":`all ${V} things you painted are`} still out there in the valley${ge>0?", with the squirrel's trees":""}.`,results:[{label:"Happy little trees",value:String(Qe("tree"))},{label:"Clouds and peaks",value:String(Qe("cloud")+Qe("mountain"))},{label:"Colours mixed",value:String(xt.size)},{label:"Acorns gathered",value:String(he)},{label:"Squirrel-grown trees",value:String(ge)},{label:"Aims met",value:`${ua()}/${er.length}`}]})},Xe=()=>{const V=n.aspect<.9,pe=V?0:n.aspect>1.95?1.45:.95;n.position.set(-.3,1.68,V?-1.2-R*.8:-.9),xe.set(R*pe,1.86-R*(V?2.75:.05),3.2),n.lookAt(xe)},St=V=>{const pe=ve;ve+=V;const{group:Te,wall:Pe,frame:et}=l.canvas;if(pe<3.2&&ve>=3.2&&(De=!1,c.group.position.set(-1.8,0,2.3),c.group.rotation.y=2.7,rt(oe.length>0?"hang":"blank",!0),et.visible=!0),ve>=3.2){const vt=t.reducedMotion?1:Math.min(1,Math.max(0,(ve-3.6)/3)),je=vt*vt*(3-2*vt);Te.position.lerpVectors(Jb,Pe.position,je),Te.position.z-=Math.sin(je*Math.PI)*.35,Te.quaternion.copy(Pe.turn),Te.rotateZ((1-je)*.12),pe<6.4&&ve>=6.4&&h.play("hang"),R=0,Xe()}W=Math.max(W,.96+Math.min(.039,ve*.0044)),ve>=9&&yt()},qt=V=>{De?(n.position.set(di.x-.02,1.16+(t.reducedMotion?0:Math.sin(Ne*1.5)*.012),di.z),st=Fc):(st+=(re(A.x,A.z)+Fc-st)*(1-Math.exp(-V*9)),n.position.set(A.x,st+(t.reducedMotion?0:Math.sin(Re)*.013),A.z)),n.rotation.set(ht,Fe,0,"YXZ"),n.updateMatrixWorld(!0),n.getWorldDirection(H)},Ot=()=>{const V=t.reducedMotion?0:Math.sin(Ne*.09)*.18;n.aspect<.9?(n.position.set(-.3+V,1.75,2.1),xe.set(-1.5+V,.85,-4)):(n.position.set(1.7+V,1.62,1.75),xe.set(-3.3+V,1.42,-3.2)),n.lookAt(xe)};let At=null,cn="";const En={scene:e,camera:n,render:V=>{if(t.quality==="low"){V.render(e,n);return}if(V.getDrawingBufferSize(k),!At){const Te=new qn(k.x,k.y,{type:Yn,samples:t.quality==="high"?4:0});At=new GA(V,Te),At.addPass(new HA(e,n)),At.addPass(new Px(new Mn({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D tDiffuse; varying vec2 vUv; float hold(float c) { return c > 0.0 ? min(c, 6.0) : 0.0; } void main() { vec4 c = texture2D(tDiffuse, vUv); vec2 p = vUv - 0.5; float lens = 1.0 - 0.55 * dot(p, p); gl_FragColor = vec4(vec3(hold(c.r), hold(c.g), hold(c.b)) * lens, 1.0); }"}))),At.addPass(new ea(new Ze(k.x/2,k.y/2),.32,.6,1.15)),At.addPass(new WA)}const pe=`${k.x}x${k.y}`;if(pe!==cn){cn=pe;const Te=V.getPixelRatio();At.setSize(k.x/Te,k.y/Te)}At.render()},start(){oe=[],be=me(),xt=new Set,Be=new Set,Je=new Set,He=0,Fe=Vr.yaw,ht=Vr.pitch,st=Fc,fe=0,_e=0,ye=0,De=!1,Ke=!1,ve=-1,lt=!1,it=0,W=0,kt=0,ct=0,wt=0,Ce=0,J=-1,we=0,se=0,ae=0,I=0,R=0,x=-1,K=Td,he=0,ge=0,U=-1,j=0,ce=er.map(()=>!1),Z=er.map(()=>0),d.clear(),A.set(Vr.x,0,Vr.z+(n.aspect<.8?1.15:0)),D.set(0,0,0),vn({r:.75,g:.86,b:.89}),c.group.position.set(Zr.x,0,Zr.z),c.group.rotation.y=Zr.yaw,o.clear(),s.clear(),u.reset(),Q="away",pt(),w(),g.draw(oe),Ft(),t.hud.crosshair(!0),qt(1),rt(G0(t)>0?"back":"welcome",!0)},update(V,pe){_e+=V,ve<0&&(ye=Math.min(1,ye+V/$b*(De?Kb:1),_e/Zb)),W=Math.max(W,ye*.96);let Te=null,Pe=!1;const et=pe.device==="touch"?"Use":pe.device==="gamepad"?"X":"E",vt=pe.device==="touch"?"Paint":pe.device==="gamepad"?"RT":"Click";if(ve<3.2&&(_e>.25&&(Fe-=pe.look.x,ht=Math.max(-1.35,Math.min(1.35,ht+pe.look.y))),De?(Math.hypot(pe.move.x,pe.move.y)>.3||pe.pressed("use"))&&li():te(V,pe),qt(V)),ve<0&&ye>=1)J>=0&&(J=-1,Jn()),ve=0,Ke=!1,rt("sunset",!0),t.hud.crosshair(!1);else if(ve>=0){if(St(V),lt)return}else if(De)Te={key:et,text:"Get up"};else if(J>=0)J+=V,le=Math.min(1,Math.max(0,(J-.14)/1.5)),Pe=!0,Ee-=V,Ee<=0&&(Ee=.09,g.live(wn(Se(be[He])))),!pe.held("primary")&&!pe.held("use")&&(J=-1,Jn());else{const tn=b(),Ei=q(tn?tn.d:99),Ms=pe.pressed("primary")||pe.pressed("use");if(Ei)Te={key:et,text:kl(Ei)},Ms&&gf(Ei);else if(tn){const ys=gr[He];Pe=!0,z.copy(n.position).addScaledVector(H,tn.d),Te={key:vt,text:oe.length<3?`Hold to grow ${ys.kind==="tree"?"a tree":ys.paints}`:`Paint ${ys.paints}`},Ms&&(J=0,le=0,Ee=0,ue={u:tn.u,v:tn.v,seed:Math.floor(ee()*900)+1},g.begin(oe,wn(Se(be[He]))))}J<0&&pe.pressed("secondary")&&Si((He+1)%gr.length)}se=Math.max(0,se-V),I>0&&(I-=V,I<=0&&(ae=.75,h.play("shake"))),ae>0&&(ae-=V,Math.random()<V*60&&s.add({x:B.x,y:B.y,z:B.z,vx:(Math.random()-.5)*1.6,vy:Math.random(),vz:(Math.random()-.5)*1.6,life:.6,size:.008,r:Me.r,g:Me.g,b:Me.b,fall:5})),We(V,Pe),Le(V);const je=u.update(V,Ne,ye);if(je==="waiting"&&Q!=="waiting"&&ve<0&&(h.play("chirp"),De||rt(K>0?"squirrel":"empty")),Q=je,ve<0){const tn=d.update(V,Ne,o.trees(),1+m.rain*4);tn&&(cr(tn.setY(tn.y+.3),.5,8,{r:2.2,g:1.6,b:.6},.5),Je.has("drop")||rt("drop",!0),n.position.z<-5&&h.play("drop")),U>0&&(U-=V,U<=0&&pf()),m.rain>.12&&!Je.has("rain")&&!Je.has("sprinkle")&&rt(Qe("cloud")>0?"rain":"sprinkle",!0),j===0&&ye>=Ba.to&&zl(),m.bow>.5&&Mt("rainbow"),ye>.02&&ye<.08&&Mt("mist"),mf(),o.deer>0&&Mt("deer"),ye>.5&&Mt("noon"),ye>.84&&Mt("late"),T-=V,T<=0&&rt("quiet")}h.update(V,{day:ye,outside:ze(),fire:$e(),brush:J>=0?1:0,rain:m.rain,painted:Math.min(1,oe.length/14)}),d.bowl(K-(Ke?1:0));const _t=t.hud;_t.objective(ne()),_t.counter("time","Time",Ie()),_t.counter("acorns","Acorns",String(K)),_t.counter("aims","Aims",`${ua()} of ${er.length}`);const Wt=ca();Z=Z.map(tn=>Math.max(0,tn-V/3));const tt=er.map((tn,Ei)=>({text:tn.text,count:`${Math.min(tn.goal,Wt[Ei])}/${tn.goal}`,done:ce[Ei],glow:Z[Ei]})),Et=be[He],un=_t.layout(),xs=un.shape==="wide"||_e<11||Z.some(tn=>tn>0);Nb(_t.canvas,un,{prompt:Te,low:De,growing:J>=0?le:null,brush:De||ve>=0?null:{name:gr[He].name,colour:Et.load>0?Se(Et):Ad,paint:Et.load>0?uv(Ge(Et)):"Clean, no paint",load:Et.load},aims:ve<0&&!De&&xs?tt:null,dim:ve<0?0:ve<3.2?Math.max(0,Math.min(1,(ve-2)/1.1)):Math.max(0,1-(ve-3.3)/1.1)})},idle(V){lt?(R=t.reducedMotion?1:R+(1-R)*(1-Math.exp(-V*1.6)),Xe()):Ot(),y.visible=!1,S.visible=!1,Le(V),u.update(V,Ne,ye),h.update(V,{day:ye,outside:.3,fire:$e(),brush:0,rain:m.rain,painted:.6}),Db(t.hud.canvas)},snapshot(){return{score:Math.max(0,Math.floor(it)),progress:W,health:1,stats:{painted:oe.length,trees:Qe("tree"),clouds:Qe("cloud"),mountains:Qe("mountain"),cabins:Qe("cabin"),flowers:Qe("flowers"),coloursMixed:xt.size,brushesWashed:ct,squirrelFed:kt,acornsCarried:Ke?1:0,acorns:K,acornsGathered:he,acornsLying:d.lying,treesPlanted:ge,wildflowers:j,aimsMet:ua(),rain:Math.round(m.rain*100),rainbow:Math.round(m.bow*100),paintOnBrush:Math.round(be[He].load*100),metresWalked:Math.round(Ce),daySeconds:Math.round(_e)}}},resize(V,pe){const Te=V/Math.max(1,pe);n.fov=Te<.8?76:Te>1.95?54:62,n.updateProjectionMatrix()}};for(const V of Sb())oe.push(V),o.add(V,!0);return g.draw(oe),pt(),w(),Ft(),d.bowl(Td+4),ye=.64,Ot(),En}const tR={title:"Happy Little Trees",tagline:"Paint it, and it grows outside.",briefing:"Spend a day painting beside Bob Ross. Dab your canvas and each tree, cloud and cabin appears in the valley; gather the acorns your trees drop and the squirrel plants more. There are no mistakes.",theme:{accent:"#e0913f",ink:"#fbf3e2",surface:"#2a1d13"},actions:{primary:"Paint",use:"Use",secondary:"Brush"},setup:eR},nR=["primary","secondary","jump","dash","use"],Ev=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],Tv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Oc={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},iR={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},bd=56,rR=.16;class sR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,bd);this.stickVector={x:s/a*(l/bd),y:-o/a*(l/bd)};const c=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var d,m;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const v of n)Oc[v]&&a.add(Oc[v]);for(const v of this.tapped)Oc[v]&&a.add(Oc[v]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const v of l){if(!v||!v.connected)continue;const _=w=>Math.abs(v.axes[w]??0)>rR?v.axes[w]:0,g=_(0),f=_(1),p=_(2),M=_(3);let x=g!==0||f!==0||p!==0||M!==0;i+=g,r-=f,s+=p*2.6*e,o-=M*1.8*e;for(const[w,E]of Object.entries(iR))(d=v.buttons[Number(w)])!=null&&d.pressed&&(a.add(E),x=!0);(m=v.buttons[9])!=null&&m.pressed&&(c=!0),x&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const u=Math.hypot(i,r);u>1&&(i/=u,r/=u);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const oR=[],Rd={items:oR},Av=Rd==null?void 0:Rd.items,W0=(Array.isArray(Av)?Av:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),aR=new Set(W0.map(t=>t.id)),bv=W0.some(t=>t.kind==="coin"),zc={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},lR={low:1,medium:1.5,high:2},cR={low:1e6,medium:16e5,high:16e5},Mp=new Set,Gn=t=>(t&&Mp.size<4e3&&Mp.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...Mp],writable:!1,configurable:!1});function Ue(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function uR(t,e){var ge;await fM();let n={...zc},i={},r=0;try{const U=JSON.parse(Ln.loadSaved()||"{}");if(U&&typeof U=="object"){const j=U.settings||{};n={volume:typeof j.volume=="number"?Math.min(1,Math.max(0,j.volume)):zc.volume,sensitivity:typeof j.sensitivity=="number"?Math.min(3,Math.max(.2,j.sensitivity)):zc.sensitivity,invertY:j.invertY===!0,quality:["low","medium","high"].includes(j.quality)?j.quality:zc.quality,reducedMotion:typeof j.reducedMotion=="boolean"?j.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},U.store&&typeof U.store=="object"&&(i=U.store),typeof U.best=="number"&&Number.isFinite(U.best)&&(r=Math.max(0,Math.floor(U.best)))}}catch{}const s=()=>Ln.save(JSON.stringify({settings:n,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),c=Ue("canvas",{id:"toki-view",tabindex:0}),u=Ue("canvas",{id:"toki-hud-canvas"}),h=Ue("div",{class:"toki-objective"}),d=Ue("div",{class:"toki-meters"}),m=Ue("div",{class:"toki-counters"}),v=Ue("div",{class:"toki-say",role:"status"}),_=Ue("div",{class:"toki-crosshair",hidden:!0}),g=Ue("div",{class:"toki-say-room"},[v]),f=Ue("div",{id:"toki-hud"},[h,d,m,g,_]),p=Ue("div",{class:"toki-safe"}),M=Ue("div",{class:"toki-stick",hidden:!0},[Ue("div",{class:"toki-knob"})]),x=Ue("div",{class:"toki-touch-buttons",hidden:!0}),w=Ue("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>lt()}),E=Ue("div",{id:"toki-screen",hidden:!0}),y=Ue("div",{id:"toki-shell"},[c,u,f,M,x,w,E,p]);y.style.setProperty("--accent",t.theme.accent),y.style.setProperty("--ink",t.theme.ink),y.style.setProperty("--surface",t.theme.surface),e.replaceChildren(y),document.title=t.title;const S=new FA({canvas:c,antialias:n.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=n.quality!=="low",S.shadowMap.type=W1,S.toneMapping=lf,S.info.autoReset=!1;let L=1,A=0,D=!1;const H=()=>{const U=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),j=Math.sqrt(cR[n.quality]/U),ce=Math.min(window.devicePixelRatio||1,lR[n.quality],j)*L;Math.abs(ce-S.getPixelRatio())>.01&&S.setPixelRatio(ce)};H();const F=new AudioContext,C=F.createGain(),N=F.createAnalyser();N.fftSize=512,C.gain.value=n.volume,C.connect(N),N.connect(F.destination);const X=new Float32Array(N.fftSize);let z=0;const $=new Map,B=new Map;let G=0,Y=null,ie=!1;const xe=[],k=()=>{const U=y.getBoundingClientRect(),j=e.clientWidth||1,ce=e.clientHeight||1,Z=jn=>{const li=jn.getBoundingClientRect();return li.width<1||li.height<1?null:Object.freeze({left:Math.floor(li.left-U.left),top:Math.floor(li.top-U.top),right:Math.ceil(li.right-U.left),bottom:Math.ceil(li.bottom-U.top)})},Me=window.getComputedStyle(p),Ge=jn=>Math.max(0,Math.round(parseFloat(jn)||0)),Se=Object.freeze({top:Ge(Me.paddingTop),right:Ge(Me.paddingRight),bottom:Ge(Me.paddingBottom),left:Ge(Me.paddingLeft)}),Qe=window.getComputedStyle(y).getPropertyValue("--toki-shape").trim(),rt=Z(h),Mt=Z(d),Ft=Z(m),vn=Z(g),Sn=Z(x),Si=Z(w);let wi=Se.left,jt=Se.top,wn=j-Se.right,Jn=ce-Se.bottom;for(const jn of[rt,Si,Ft,Mt,vn])jn&&(jn.top+jn.bottom<ce?jt=Math.max(jt,jn.bottom):Jn=Math.min(Jn,jn.top));return Sn&&Sn.top<Jn&&Sn.bottom>jt&&((Sn.left-wi)*(Jn-jt)>=(wn-wi)*(Sn.top-jt)?wn=Math.min(wn,Sn.left):Jn=Sn.top),wn=Math.max(wi,wn),Jn=Math.max(jt,Jn),Object.freeze({width:j,height:ce,shape:Qe==="upright"||Qe==="short"?Qe:"wide",touch:!w.hidden,inset:Se,objective:rt,meters:Mt,counters:Ft,say:vn,actions:Sn,pause:Si,free:Object.freeze({left:wi,top:jt,right:wn,bottom:Jn})})},ee={layout(){return Y??(Y=k())},onLayout(U){typeof U=="function"&&xe.length<8&&xe.push(U)},objective(U){h.textContent!==U&&(Y=null),h.textContent=Gn(U),h.hidden=!U},meter(U,j,ce){let Z=$.get(U);if(ce===null){Z==null||Z.row.remove(),$.delete(U),Y=null;return}if(!Z){Y=null;const Me=Ue("div",{class:"toki-meter-fill"}),Ge=Ue("div",{class:"toki-meter"},[Ue("span",{text:Gn(j)}),Ue("div",{class:"toki-meter-track"},[Me])]);d.append(Ge),Z={row:Ge,fill:Me},$.set(U,Z)}Z.fill.style.width=`${Math.round(Math.min(1,Math.max(0,ce))*100)}%`},counter(U,j,ce){let Z=B.get(U);if(ce===null){Z==null||Z.row.remove(),B.delete(U),Y=null;return}if(!Z){Y=null;const Me=Ue("strong"),Ge=Ue("div",{class:"toki-counter"},[Ue("span",{text:Gn(j)}),Me]);m.append(Ge),Z={row:Ge,value:Me},B.set(U,Z)}Z.value.textContent!==ce&&((Z.value.textContent||"").length!==ce.length&&(Y=null),Z.value.textContent=Gn(ce))},say(U,j=4){v.textContent=Gn(U),v.hidden=!U,Y=null,window.clearTimeout(G),U&&(G=window.setTimeout(()=>{v.hidden=!0,Y=null},j*1e3))},crosshair(U){_.hidden=!U},canvas:u},de=()=>{var U;ee.objective("");for(const j of[...$.keys()])ee.meter(j,"",null);for(const j of[...B.keys()])ee.counter(j,"",null);ee.say(""),ee.crosshair(!1),(U=u.getContext("2d"))==null||U.clearRect(0,0,u.width,u.height)};let me=a?"preview":"title",oe=!1,be={title:"",reason:"",results:[],newBest:!1};const He=(U,j)=>typeof U=="string"||typeof U=="number"?String(U).replace(/\s+/g," ").trim().slice(0,j):"",Fe={renderer:S,audio:{ctx:F,out:C},hud:ee,owns:U=>aR.has(U)&&Ln.owns(U),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(U,j){const ce=document.createElement("canvas");return ce.width=Math.max(1,Math.min(4096,Math.floor(U))),ce.height=Math.max(1,Math.min(4096,Math.floor(j))),ce},end(U){if(me!=="playing")return;me="ended",oe=!!(U!=null&&U.won),st.releaseAll(),Ne();const j=Math.max(0,Math.floor(_e.snapshot().score||0)),ce=(Array.isArray(U==null?void 0:U.results)?U.results:[]).slice(0,6).map(Me=>({label:He(Me==null?void 0:Me.label,24),value:He(Me==null?void 0:Me.value,24)})).filter(Me=>Me.label&&Me.value),Z=j>r;Z&&(r=j,s()),be={title:He(U==null?void 0:U.title,40),reason:He(U==null?void 0:U.reason,160),results:ce,newBest:Z},Ln.gameOver(j,oe),le("ended")},store:{get:U=>i[U],set(U,j){U.length>32||Object.keys(i).length>=16&&!(U in i)||(i[U]=typeof j=="string"?j.slice(0,120):j,s())}}};if(a){const U=(o.get("preview")||"").split(",").filter(Boolean);Ln.setOwnedForPreview(U),f.hidden=!0;const j=new I0;j.background=new Oe(1645345),j.add(new vx(14673663,2105898,1.1));const ce=new fp(16777215,2.4);ce.position.set(3,5,4),ce.castShadow=!0,j.add(ce);const Z=new fp(10467327,1.2);Z.position.set(-4,2,-3),j.add(Z);const Me=new Ve(new Jo(1.6,48),new dt({color:2369070,roughness:.9}));Me.rotation.x=-Math.PI/2,Me.receiveShadow=!0,j.add(Me);const Ge=t.preview?t.preview(Fe,U):new Lt,Se=new _s().setFromObject(Ge),Qe=Se.getSize(new O),rt=Se.getCenter(new O),Mt=1.5/Math.max(Qe.x,Qe.y,Qe.z,.001),Ft=new Lt;Ge.position.sub(rt),Ft.add(Ge),Ft.scale.setScalar(Mt),Ft.position.y=Qe.y*Mt/2+.02,j.add(Ft);const vn=new ti(38,1,.1,50);vn.position.set(2.1,1.5,2.6),vn.lookAt(0,.7,0);const Sn=()=>{const jt=e.clientWidth||1,wn=e.clientHeight||1;S.setSize(jt,wn,!1),vn.aspect=jt/wn,vn.updateProjectionMatrix()};new ResizeObserver(Sn).observe(e),Sn();let Si=0;const wi=jt=>{l||(Ft.rotation.y=jt*6e-4),S.info.reset(),S.render(j,vn),Si+=1,Ln.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Si,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:Gc,audioPeak:0,camera:[vn.position.x,vn.position.y,vn.position.z],yaw:0,pitch:0,device:"keyboard"}),Si===3&&Ln.ready(),window.requestAnimationFrame(wi)};window.requestAnimationFrame(wi);return}const ht=nR.filter(U=>typeof t.actions[U]=="string"),st=new sR({surface:c,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{me==="playing"?lt():me==="paused"&&ct==="pause"&&it()},onTouch:()=>{wt=!0,Ce()},onStick:U=>{M.hidden=!U,U&&(M.style.left=`${U.x}px`,M.style.top=`${U.y}px`,M.firstElementChild.style.transform=`translate(${U.dx}px, ${U.dy}px)`)}});for(const U of ht){const j=Ue("button",{type:"button",class:`toki-touch toki-touch-${U}`,text:Gn(t.actions[U])}),ce=Z=>Me=>{Me.preventDefault(),st.setTouchAction(U,Z)};j.addEventListener("pointerdown",ce(!0));for(const Z of["pointerup","pointercancel","pointerleave"])j.addEventListener(Z,ce(!1));x.append(j)}let fe=!1;const Re=()=>{var U;if(st.device==="keyboard")try{const j=c.requestPointerLock();(U=j==null?void 0:j.catch)==null||U.call(j,()=>{})}catch{}},Ne=()=>{document.pointerLockElement&&document.exitPointerLock(),fe=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?fe=!0:fe&&me==="playing"&&(fe=!1,lt())}),document.addEventListener("visibilitychange",()=>{document.hidden&&me==="playing"&&lt()}),c.addEventListener("pointerdown",U=>{window.focus(),me==="playing"&&U.pointerType==="mouse"&&Re()});const _e=t.setup(Fe),ye={};for(const U of t.options||[])ye[U.id]=((ge=U.choices[0])==null?void 0:ge.id)??"";let De=0,Ke=0;const ve=()=>{de(),st.releaseAll(),_e.start({...ye}),De=0,Ke=0,z=0,me="playing",le(null),F.resume(),Ln.gameplayStart(),Re(),D=!1,A=0},lt=()=>{me==="playing"&&(me="paused",st.releaseAll(),Ne(),F.suspend(),le("pause"))},it=()=>{me==="paused"&&(me="playing",le(null),F.resume(),Re())},W=()=>{de(),me="title",F.resume(),le("title")};Ln.onPause(()=>lt()),Ln.onContinue(()=>{me!=="ended"||oe||!bv||!_e.resume||(st.releaseAll(),_e.resume(),me="playing",le(null),F.resume())}),window.addEventListener("keydown",U=>{U.code!=="Enter"||U.repeat||ct!=="title"&&ct!=="ended"&&ct!=="pause"||(U.preventDefault(),ct==="pause"?it():ve())});const kt=U=>{var j;U&&(window.parent===window||(j=navigator.userActivation)!=null&&j.hasBeenActive)&&U.focus({preventScroll:!0})};let ct=null,wt=!1;function Ce(){const U=wt&&ct===null;x.hidden===U&&(Y=null,ie=!0),x.hidden=!U,w.hidden=!U}let xt="title";const Be=(U,j,ce,Z=!1)=>Ue("button",{id:U,type:"button",class:Z?"toki-button toki-primary":"toki-button",text:j,onclick:ce}),Je=(U,j,ce,Z)=>Ue("div",{class:"toki-field"},[Ue("span",{class:"toki-label",text:U}),Ue("div",{class:"toki-segmented",role:"group","aria-label":U},j.map(Me=>Ue("button",{type:"button",class:"toki-segment","aria-pressed":String(ce()===Me.id),text:Me.label,onclick:()=>{Z(Me.id),le(ct)}})))]),P=(U,j,ce,Z,Me,Ge)=>{const Se=Ue("input",{type:"range",min:j,max:ce,step:Z,value:Me,"aria-label":U,oninput:()=>{Ge(Number(Se.value)),s()}});return Ue("label",{class:"toki-field"},[Ue("span",{class:"toki-label",text:U}),Se])},T=(U,j,ce)=>{const Z=Ue("input",{type:"checkbox","aria-label":U,oninput:()=>{ce(Z.checked),s()}});return Z.checked=j,Ue("label",{class:"toki-field toki-toggle"},[Ue("span",{class:"toki-label",text:U}),Z])},J=()=>W0.length>0&&Ln.hasStore()?Be("toki-store","Store",()=>Ln.openStore()):null;function le(U){if(ct=U,Ce(),E.hidden=U===null,E.dataset.screen=U??"",f.hidden=me!=="playing"&&me!=="paused",Y=null,U===null){E.replaceChildren(),kt(c);return}let j;if(U==="title")j=Ue("div",{class:"toki-panel toki-title"},[Ue("h1",{text:Gn(t.title)}),Ue("p",{class:"toki-tagline",text:Gn(t.tagline)}),Ue("p",{class:"toki-briefing",text:Gn(t.briefing)}),...(t.options||[]).map(ce=>Je(Gn(ce.label),ce.choices.map(Z=>({id:Z.id,label:Gn(Z.label)})),()=>ye[ce.id],Z=>{ye[ce.id]=Z})),Ue("div",{class:"toki-row"},[Be("toki-play","Play",ve,!0),J(),Be("toki-settings","Settings",()=>{xt="title",le("settings")}),Be("toki-controls","Controls",()=>{xt="title",le("controls")})])]);else if(U==="pause")j=Ue("div",{class:"toki-panel"},[Ue("h2",{text:"Paused"}),Ue("div",{class:"toki-column"},[Be("toki-resume","Resume",it,!0),J(),Be("toki-settings","Settings",()=>{xt="pause",le("settings")}),Be("toki-controls","Controls",()=>{xt="pause",le("controls")}),Be("toki-restart","Restart",ve),Be("toki-title","Quit to title",W)])]);else if(U==="ended"){const ce=Math.max(0,Math.floor(_e.snapshot().score||0)),Z=Me=>Me.toLocaleString("en-US");j=Ue("div",{class:`toki-panel toki-ended ${oe?"toki-won":"toki-lost"}`},[Ue("p",{class:"toki-tagline",text:oe?"Run complete":"Run over"}),Ue("h2",{text:Gn(be.title)||(oe?"You made it":"Not this time")}),be.reason?Ue("p",{class:"toki-briefing",text:Gn(be.reason)}):null,Ue("div",{class:"toki-scoreline"},[Ue("div",{class:"toki-score"},[Ue("span",{class:"toki-label",text:"Score"}),Ue("strong",{text:Z(ce)})]),Ue("div",{class:"toki-score toki-best"},[Ue("span",{class:"toki-label",text:be.newBest?"New best":"Best"}),Ue("strong",{text:Z(Math.max(r,ce))})])]),be.results.length?Ue("dl",{class:"toki-results"},be.results.flatMap(Me=>[Ue("dt",{text:Gn(Me.label)}),Ue("dd",{text:Gn(Me.value)})])):null,Ue("div",{class:"toki-row"},[Be("toki-again","Play again",ve,!0),!oe&&bv&&_e.resume&&Ln.hasContinue()?Be("toki-continue","Continue",()=>Ln.offerContinue()):null,J(),Be("toki-title","Title",W)])])}else if(U==="settings")j=Ue("div",{class:"toki-panel"},[Ue("h2",{text:"Settings"}),P("Volume",0,1,.05,n.volume,ce=>{n.volume=ce,C.gain.value=ce}),P("Look sensitivity",.2,3,.1,n.sensitivity,ce=>{n.sensitivity=ce}),T("Invert look up and down",n.invertY,ce=>{n.invertY=ce}),Je("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,ce=>{n.quality=ce,S.shadowMap.enabled=ce!=="low",L=1,D=!1,A=0,H(),s()}),T("Reduce motion",n.reducedMotion,ce=>{n.reducedMotion=ce}),Ue("div",{class:"toki-row"},[Be("toki-back","Back",()=>le(xt),!0)])]);else{const ce=[["Move",Ev[0][1],"Left stick"],["Look",Ev[1][1],"Right stick"],...ht.map(Z=>[t.actions[Z],Tv[Z].keyboard,Tv[Z].controller]),["Pause","Esc or P","Start"]];j=Ue("div",{class:"toki-panel"},[Ue("h2",{text:"Controls"}),Ue("table",{class:"toki-table"},[Ue("thead",{},[Ue("tr",{},[Ue("th",{text:""}),Ue("th",{text:"Keyboard and mouse"}),Ue("th",{text:"Controller"})])]),Ue("tbody",{},ce.map(([Z,Me,Ge])=>Ue("tr",{},[Ue("th",{text:Z}),Ue("td",{text:Me}),Ue("td",{text:Ge})])))]),Ue("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ue("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ue("div",{class:"toki-row"},[Be("toki-back","Back",()=>le(xt),!0)])])}E.replaceChildren(j),E.scrollTop=0,kt(j.querySelector(".toki-primary"))}const ue=()=>{var ce;const U=e.clientWidth||1,j=e.clientHeight||1;H(),S.setSize(U,j,!1),_e.camera.aspect=U/j,_e.camera.updateProjectionMatrix(),u.width=U,u.height=j,Y=null,ie=!0,(ce=_e.resize)==null||ce.call(_e,U,j)};new ResizeObserver(ue).observe(e),ue();const Ee=new O,we=new O;let se=Gc;const ae=()=>{const U=_e.scene,j={...Gc,environment:U.environment!==null,fog:U.fog!==null,post:typeof _e.render=="function"};return U.traverseVisible(ce=>{if(ce instanceof Fl){j.lights+=1,ce.castShadow&&(j.shadowLights+=1);return}if(!(ce instanceof Ve))return;j.meshes+=1,ce.castShadow&&(j.casters+=1);const Z=Array.isArray(ce.material)?ce.material[0]:ce.material;Z&&(Z instanceof dt?(j.lit+=1,(Z.map||Z.bumpMap||Z.normalMap||Z.roughnessMap)&&(j.textured+=1),(Z.bumpMap||Z.normalMap)&&(j.relief+=1),(j.environment||Z.envMap)&&(j.reflecting+=1)):Z instanceof Dw||Z instanceof Iw||Z instanceof Fg?(j.lit+=1,(Z.map||Z.bumpMap||Z.normalMap)&&(j.textured+=1),(Z.bumpMap||Z.normalMap)&&(j.relief+=1),!(Z instanceof Fg)&&Z.envMap&&(j.reflecting+=1)):Z instanceof ps?j.unlit+=1:j.custom+=1)}),j},I=[];let R=performance.now(),Q=0,K=0;const he=U=>{var rt;const j=(U-R)/1e3;R=U;const ce=Math.min(Math.max(j,0),1/20);if(K+=1,ie){ie=!1;const Mt=ee.layout();for(const Ft of xe)Ft(Mt)}me==="playing"?(st.beginFrame(ce),_e.update(ce,st),De+=1,Ke+=ce):(me==="title"||me==="ended")&&((rt=_e.idle)==null||rt.call(_e,ce)),S.info.reset(),_e.render?_e.render(S):S.render(_e.scene,_e.camera);const Z=j>.25;me!=="paused"&&!Z&&(I.push(j),I.length>90&&I.shift());const Me=I.reduce((Mt,Ft)=>Mt+Ft,0)/Math.max(1,I.length),Ge=Me>0?1/Me:0;if(K%6===0&&F.state==="running"){N.getFloatTimeDomainData(X);let Mt=0;for(let Ft=0;Ft<X.length;Ft+=1)Mt+=X[Ft]*X[Ft];z=Math.max(z,Math.sqrt(Mt/X.length))}if(Z)Q=0;else if(me!=="paused"&&I.length>=45&&!D){if(A>0)Ge<A*1.1&&(D=!0,L=1,H(),I.length=0),A=0,Q=0;else if(Q=Ge<50?Q+j:0,Q>1.5&&L>.5){const Mt=L===1;Mt&&(A=Ge),L=Math.max(.5,L*(Mt?.7:.85)),H(),Q=0,I.length=0}}(K===2||K%60===0)&&(se=ae());const Se=_e.snapshot();_e.camera.getWorldPosition(we),_e.camera.getWorldDirection(Ee);const Qe={phase:me,score:Math.max(0,Math.floor(Se.score||0)),progress:Math.min(1,Math.max(0,Se.progress||0)),health:Math.min(1,Math.max(0,Se.health??1)),stats:Se.stats||{},tick:De,runSeconds:Ke,fps:Ge,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:se,audioPeak:z,camera:[we.x,we.y,we.z],yaw:Math.atan2(Ee.x,Ee.z),pitch:Math.asin(Math.max(-1,Math.min(1,Ee.y))),device:st.device};Ln.report(Qe),K===2&&Ln.ready(),window.requestAnimationFrame(he)};le("title"),window.requestAnimationFrame(he)}function fR(){const t=Ga.useRef(null),e=Ga.useRef(!1);return Ga.useEffect(()=>{e.current||!t.current||(e.current=!0,uR(tR,t.current))},[]),kv.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}V1(document.getElementById("root")).render(kv.jsx(fR,{}));
