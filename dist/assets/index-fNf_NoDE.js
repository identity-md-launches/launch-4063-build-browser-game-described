(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var _v={exports:{}},Nc={},xv={exports:{}},Mt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sl=Symbol.for("react.element"),P1=Symbol.for("react.portal"),L1=Symbol.for("react.fragment"),I1=Symbol.for("react.strict_mode"),D1=Symbol.for("react.profiler"),N1=Symbol.for("react.provider"),U1=Symbol.for("react.context"),F1=Symbol.for("react.forward_ref"),O1=Symbol.for("react.suspense"),z1=Symbol.for("react.memo"),k1=Symbol.for("react.lazy"),H0=Symbol.iterator;function B1(t){return t===null||typeof t!="object"?null:(t=H0&&t[H0]||t["@@iterator"],typeof t=="function"?t:null)}var Mv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},yv=Object.assign,Sv={};function Jo(t,e,n){this.props=t,this.context=e,this.refs=Sv,this.updater=n||Mv}Jo.prototype.isReactComponent={};Jo.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Jo.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function wv(){}wv.prototype=Jo.prototype;function mp(t,e,n){this.props=t,this.context=e,this.refs=Sv,this.updater=n||Mv}var gp=mp.prototype=new wv;gp.constructor=mp;yv(gp,Jo.prototype);gp.isPureReactComponent=!0;var G0=Array.isArray,Ev=Object.prototype.hasOwnProperty,vp={current:null},Tv={key:!0,ref:!0,__self:!0,__source:!0};function Av(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Ev.call(e,i)&&!Tv.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Sl,type:t,key:s,ref:o,props:r,_owner:vp.current}}function H1(t,e){return{$$typeof:Sl,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function _p(t){return typeof t=="object"&&t!==null&&t.$$typeof===Sl}function G1(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var V0=/\/+/g;function uf(t,e){return typeof t=="object"&&t!==null&&t.key!=null?G1(""+t.key):e.toString(36)}function Pu(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Sl:case P1:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+uf(o,0):i,G0(r)?(n="",t!=null&&(n=t.replace(V0,"$&/")+"/"),Pu(r,e,n,"",function(u){return u})):r!=null&&(_p(r)&&(r=H1(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(V0,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",G0(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+uf(s,a);o+=Pu(s,e,n,l,r)}else if(l=B1(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+uf(s,a++),o+=Pu(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Il(t,e,n){if(t==null)return t;var i=[],r=0;return Pu(t,i,"","",function(s){return e.call(n,s,r++)}),i}function V1(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Wn={current:null},Lu={transition:null},W1={ReactCurrentDispatcher:Wn,ReactCurrentBatchConfig:Lu,ReactCurrentOwner:vp};function bv(){throw Error("act(...) is not supported in production builds of React.")}Mt.Children={map:Il,forEach:function(t,e,n){Il(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Il(t,function(){e++}),e},toArray:function(t){return Il(t,function(e){return e})||[]},only:function(t){if(!_p(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Mt.Component=Jo;Mt.Fragment=L1;Mt.Profiler=D1;Mt.PureComponent=mp;Mt.StrictMode=I1;Mt.Suspense=O1;Mt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=W1;Mt.act=bv;Mt.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=yv({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=vp.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)Ev.call(e,l)&&!Tv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:Sl,type:t.type,key:r,ref:s,props:i,_owner:o}};Mt.createContext=function(t){return t={$$typeof:U1,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:N1,_context:t},t.Consumer=t};Mt.createElement=Av;Mt.createFactory=function(t){var e=Av.bind(null,t);return e.type=t,e};Mt.createRef=function(){return{current:null}};Mt.forwardRef=function(t){return{$$typeof:F1,render:t}};Mt.isValidElement=_p;Mt.lazy=function(t){return{$$typeof:k1,_payload:{_status:-1,_result:t},_init:V1}};Mt.memo=function(t,e){return{$$typeof:z1,type:t,compare:e===void 0?null:e}};Mt.startTransition=function(t){var e=Lu.transition;Lu.transition={};try{t()}finally{Lu.transition=e}};Mt.unstable_act=bv;Mt.useCallback=function(t,e){return Wn.current.useCallback(t,e)};Mt.useContext=function(t){return Wn.current.useContext(t)};Mt.useDebugValue=function(){};Mt.useDeferredValue=function(t){return Wn.current.useDeferredValue(t)};Mt.useEffect=function(t,e){return Wn.current.useEffect(t,e)};Mt.useId=function(){return Wn.current.useId()};Mt.useImperativeHandle=function(t,e,n){return Wn.current.useImperativeHandle(t,e,n)};Mt.useInsertionEffect=function(t,e){return Wn.current.useInsertionEffect(t,e)};Mt.useLayoutEffect=function(t,e){return Wn.current.useLayoutEffect(t,e)};Mt.useMemo=function(t,e){return Wn.current.useMemo(t,e)};Mt.useReducer=function(t,e,n){return Wn.current.useReducer(t,e,n)};Mt.useRef=function(t){return Wn.current.useRef(t)};Mt.useState=function(t){return Wn.current.useState(t)};Mt.useSyncExternalStore=function(t,e,n){return Wn.current.useSyncExternalStore(t,e,n)};Mt.useTransition=function(){return Wn.current.useTransition()};Mt.version="18.3.1";xv.exports=Mt;var za=xv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var X1=za,Y1=Symbol.for("react.element"),q1=Symbol.for("react.fragment"),$1=Object.prototype.hasOwnProperty,K1=X1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Z1={key:!0,ref:!0,__self:!0,__source:!0};function Rv(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)$1.call(e,i)&&!Z1.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Y1,type:t,key:s,ref:o,props:r,_owner:K1.current}}Nc.Fragment=q1;Nc.jsx=Rv;Nc.jsxs=Rv;_v.exports=Nc;var Cv=_v.exports;const Iu={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},Q1="arcade-sdk",J1="arcade-host",Pv=2,Sd=/^[a-z][a-z0-9-]{1,23}$/,Lv=4096;let Du={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:Iu,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},W0=!1,wd=new Set,Ed="",Td=null,ka=!1,Ad=null,Ra=!1,Nu="",Ca=null;function Es(t){window.parent!==window&&window.parent.postMessage({ns:Q1,v:Pv,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==J1||e.v!==Pv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(wd=new Set(e.owned.filter(n=>typeof n=="string"&&Sd.test(n))),typeof e.saved=="string"&&e.saved.length<=Lv&&(Ed=e.saved),Ra=e.store===!0,Nu=typeof e.coin=="string"&&Sd.test(e.coin)?e.coin:"",Ca==null||Ca(),Ca=null):e.type==="continue"&&ka&&Td?(ka=!1,Td()):e.type==="pause"&&Ad&&Ad())});function j1(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);Ca=()=>{window.clearTimeout(n),e()},Es({type:"hello"})})}const Tn={ready(){W0||(W0=!0,Es({type:"ready"}))},gameplayStart(){ka=!1,Es({type:"gameplayStart"})},gameOver(t,e){ka=!e,Es({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){Du=t},owns(t){return wd.has(t)},setOwnedForPreview(t){wd=new Set(t.filter(e=>Sd.test(e)))},onContinue(t){Td=t},onPause(t){Ad=t},hasStore(){return Ra},hasContinue(){return Ra&&Nu!==""},openStore(){Ra&&Es({type:"store"})},offerContinue(){Ra&&Nu&&ka&&Es({type:"store",item:Nu})},loadSaved(){return Ed},save(t){t.length>Lv||(Ed=t,Es({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Du,stats:{...Du.stats},camera:[...Du.camera]}),writable:!1,configurable:!1});var Iv={exports:{}},vi={},Dv={exports:{}},Nv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(W,k){var F=W.length;W.push(k);e:for(;0<F;){var q=F-1>>>1,he=W[q];if(0<r(he,k))W[q]=k,W[F]=he,F=q;else break e}}function n(W){return W.length===0?null:W[0]}function i(W){if(W.length===0)return null;var k=W[0],F=W.pop();if(F!==k){W[0]=F;e:for(var q=0,he=W.length,ue=he>>>1;q<ue;){var Y=2*(q+1)-1,ne=W[Y],fe=Y+1,me=W[fe];if(0>r(ne,F))fe<he&&0>r(me,ne)?(W[q]=me,W[fe]=F,q=fe):(W[q]=ne,W[Y]=F,q=Y);else if(fe<he&&0>r(me,F))W[q]=me,W[fe]=F,q=fe;else break e}}return k}function r(W,k){var F=W.sortIndex-k.sortIndex;return F!==0?F:W.id-k.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],u=[],f=1,h=null,d=3,m=!1,g=!1,_=!1,v=typeof setTimeout=="function"?setTimeout:null,c=typeof clearTimeout=="function"?clearTimeout:null,p=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(W){for(var k=n(u);k!==null;){if(k.callback===null)i(u);else if(k.startTime<=W)i(u),k.sortIndex=k.expirationTime,e(l,k);else break;k=n(u)}}function M(W){if(_=!1,y(W),!g)if(n(l)!==null)g=!0,J(E);else{var k=n(u);k!==null&&G(M,k.startTime-W)}}function E(W,k){g=!1,_&&(_=!1,c(S),S=-1),m=!0;var F=d;try{for(y(k),h=n(l);h!==null&&(!(h.expirationTime>k)||W&&!C());){var q=h.callback;if(typeof q=="function"){h.callback=null,d=h.priorityLevel;var he=q(h.expirationTime<=k);k=t.unstable_now(),typeof he=="function"?h.callback=he:h===n(l)&&i(l),y(k)}else i(l);h=n(l)}if(h!==null)var ue=!0;else{var Y=n(u);Y!==null&&G(M,Y.startTime-k),ue=!1}return ue}finally{h=null,d=F,m=!1}}var w=!1,x=null,S=-1,L=5,A=-1;function C(){return!(t.unstable_now()-A<L)}function D(){if(x!==null){var W=t.unstable_now();A=W;var k=!0;try{k=x(!0,W)}finally{k?N():(w=!1,x=null)}}else w=!1}var N;if(typeof p=="function")N=function(){p(D)};else if(typeof MessageChannel<"u"){var P=new MessageChannel,V=P.port2;P.port1.onmessage=D,N=function(){V.postMessage(null)}}else N=function(){v(D,0)};function J(W){x=W,w||(w=!0,N())}function G(W,k){S=v(function(){W(t.unstable_now())},k)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(W){W.callback=null},t.unstable_continueExecution=function(){g||m||(g=!0,J(E))},t.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):L=0<W?Math.floor(1e3/W):5},t.unstable_getCurrentPriorityLevel=function(){return d},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(W){switch(d){case 1:case 2:case 3:var k=3;break;default:k=d}var F=d;d=k;try{return W()}finally{d=F}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(W,k){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var F=d;d=W;try{return k()}finally{d=F}},t.unstable_scheduleCallback=function(W,k,F){var q=t.unstable_now();switch(typeof F=="object"&&F!==null?(F=F.delay,F=typeof F=="number"&&0<F?q+F:q):F=q,W){case 1:var he=-1;break;case 2:he=250;break;case 5:he=1073741823;break;case 4:he=1e4;break;default:he=5e3}return he=F+he,W={id:f++,callback:k,priorityLevel:W,startTime:F,expirationTime:he,sortIndex:-1},F>q?(W.sortIndex=F,e(u,W),n(l)===null&&W===n(u)&&(_?(c(S),S=-1):_=!0,G(M,F-q))):(W.sortIndex=he,e(l,W),g||m||(g=!0,J(E))),W},t.unstable_shouldYield=C,t.unstable_wrapCallback=function(W){var k=d;return function(){var F=d;d=k;try{return W.apply(this,arguments)}finally{d=F}}}})(Nv);Dv.exports=Nv;var eM=Dv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var tM=za,gi=eM;function Ae(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Uv=new Set,Qa={};function Gs(t,e){Uo(t,e),Uo(t+"Capture",e)}function Uo(t,e){for(Qa[t]=e,t=0;t<e.length;t++)Uv.add(e[t])}var wr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),bd=Object.prototype.hasOwnProperty,nM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,X0={},Y0={};function iM(t){return bd.call(Y0,t)?!0:bd.call(X0,t)?!1:nM.test(t)?Y0[t]=!0:(X0[t]=!0,!1)}function rM(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function sM(t,e,n,i){if(e===null||typeof e>"u"||rM(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Xn(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var En={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){En[t]=new Xn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];En[e]=new Xn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){En[t]=new Xn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){En[t]=new Xn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){En[t]=new Xn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){En[t]=new Xn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){En[t]=new Xn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){En[t]=new Xn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){En[t]=new Xn(t,5,!1,t.toLowerCase(),null,!1,!1)});var xp=/[\-:]([a-z])/g;function Mp(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(xp,Mp);En[e]=new Xn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(xp,Mp);En[e]=new Xn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(xp,Mp);En[e]=new Xn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){En[t]=new Xn(t,1,!1,t.toLowerCase(),null,!1,!1)});En.xlinkHref=new Xn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){En[t]=new Xn(t,1,!1,t.toLowerCase(),null,!0,!0)});function yp(t,e,n,i){var r=En.hasOwnProperty(e)?En[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(sM(e,n,r,i)&&(n=null),i||r===null?iM(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Cr=tM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Dl=Symbol.for("react.element"),mo=Symbol.for("react.portal"),go=Symbol.for("react.fragment"),Sp=Symbol.for("react.strict_mode"),Rd=Symbol.for("react.profiler"),Fv=Symbol.for("react.provider"),Ov=Symbol.for("react.context"),wp=Symbol.for("react.forward_ref"),Cd=Symbol.for("react.suspense"),Pd=Symbol.for("react.suspense_list"),Ep=Symbol.for("react.memo"),Hr=Symbol.for("react.lazy"),zv=Symbol.for("react.offscreen"),q0=Symbol.iterator;function la(t){return t===null||typeof t!="object"?null:(t=q0&&t[q0]||t["@@iterator"],typeof t=="function"?t:null)}var Zt=Object.assign,cf;function Pa(t){if(cf===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);cf=e&&e[1]||""}return`
`+cf+t}var ff=!1;function df(t,e){if(!t||ff)return"";ff=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{ff=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Pa(t):""}function oM(t){switch(t.tag){case 5:return Pa(t.type);case 16:return Pa("Lazy");case 13:return Pa("Suspense");case 19:return Pa("SuspenseList");case 0:case 2:case 15:return t=df(t.type,!1),t;case 11:return t=df(t.type.render,!1),t;case 1:return t=df(t.type,!0),t;default:return""}}function Ld(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case go:return"Fragment";case mo:return"Portal";case Rd:return"Profiler";case Sp:return"StrictMode";case Cd:return"Suspense";case Pd:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Ov:return(t.displayName||"Context")+".Consumer";case Fv:return(t._context.displayName||"Context")+".Provider";case wp:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Ep:return e=t.displayName||null,e!==null?e:Ld(t.type)||"Memo";case Hr:e=t._payload,t=t._init;try{return Ld(t(e))}catch{}}return null}function aM(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ld(e);case 8:return e===Sp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function us(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function kv(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function lM(t){var e=kv(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Nl(t){t._valueTracker||(t._valueTracker=lM(t))}function Bv(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=kv(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function ec(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Id(t,e){var n=e.checked;return Zt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function $0(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=us(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Hv(t,e){e=e.checked,e!=null&&yp(t,"checked",e,!1)}function Dd(t,e){Hv(t,e);var n=us(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Nd(t,e.type,n):e.hasOwnProperty("defaultValue")&&Nd(t,e.type,us(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function K0(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Nd(t,e,n){(e!=="number"||ec(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var La=Array.isArray;function bo(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+us(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Ud(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Ae(91));return Zt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Z0(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(Ae(92));if(La(n)){if(1<n.length)throw Error(Ae(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:us(n)}}function Gv(t,e){var n=us(e.value),i=us(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Q0(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Vv(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Fd(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Vv(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Ul,Wv=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Ul=Ul||document.createElement("div"),Ul.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Ul.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Ja(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Ba={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},uM=["Webkit","ms","Moz","O"];Object.keys(Ba).forEach(function(t){uM.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Ba[e]=Ba[t]})});function Xv(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Ba.hasOwnProperty(t)&&Ba[t]?(""+e).trim():e+"px"}function Yv(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Xv(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var cM=Zt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Od(t,e){if(e){if(cM[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Ae(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Ae(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Ae(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Ae(62))}}function zd(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var kd=null;function Tp(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Bd=null,Ro=null,Co=null;function J0(t){if(t=Tl(t)){if(typeof Bd!="function")throw Error(Ae(280));var e=t.stateNode;e&&(e=kc(e),Bd(t.stateNode,t.type,e))}}function qv(t){Ro?Co?Co.push(t):Co=[t]:Ro=t}function $v(){if(Ro){var t=Ro,e=Co;if(Co=Ro=null,J0(t),e)for(t=0;t<e.length;t++)J0(e[t])}}function Kv(t,e){return t(e)}function Zv(){}var hf=!1;function Qv(t,e,n){if(hf)return t(e,n);hf=!0;try{return Kv(t,e,n)}finally{hf=!1,(Ro!==null||Co!==null)&&(Zv(),$v())}}function ja(t,e){var n=t.stateNode;if(n===null)return null;var i=kc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(Ae(231,e,typeof n));return n}var Hd=!1;if(wr)try{var ua={};Object.defineProperty(ua,"passive",{get:function(){Hd=!0}}),window.addEventListener("test",ua,ua),window.removeEventListener("test",ua,ua)}catch{Hd=!1}function fM(t,e,n,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(f){this.onError(f)}}var Ha=!1,tc=null,nc=!1,Gd=null,dM={onError:function(t){Ha=!0,tc=t}};function hM(t,e,n,i,r,s,o,a,l){Ha=!1,tc=null,fM.apply(dM,arguments)}function pM(t,e,n,i,r,s,o,a,l){if(hM.apply(this,arguments),Ha){if(Ha){var u=tc;Ha=!1,tc=null}else throw Error(Ae(198));nc||(nc=!0,Gd=u)}}function Vs(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Jv(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function j0(t){if(Vs(t)!==t)throw Error(Ae(188))}function mM(t){var e=t.alternate;if(!e){if(e=Vs(t),e===null)throw Error(Ae(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return j0(r),t;if(s===i)return j0(r),e;s=s.sibling}throw Error(Ae(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(Ae(189))}}if(n.alternate!==i)throw Error(Ae(190))}if(n.tag!==3)throw Error(Ae(188));return n.stateNode.current===n?t:e}function jv(t){return t=mM(t),t!==null?e_(t):null}function e_(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=e_(t);if(e!==null)return e;t=t.sibling}return null}var t_=gi.unstable_scheduleCallback,em=gi.unstable_cancelCallback,gM=gi.unstable_shouldYield,vM=gi.unstable_requestPaint,en=gi.unstable_now,_M=gi.unstable_getCurrentPriorityLevel,Ap=gi.unstable_ImmediatePriority,n_=gi.unstable_UserBlockingPriority,ic=gi.unstable_NormalPriority,xM=gi.unstable_LowPriority,i_=gi.unstable_IdlePriority,Uc=null,nr=null;function MM(t){if(nr&&typeof nr.onCommitFiberRoot=="function")try{nr.onCommitFiberRoot(Uc,t,void 0,(t.current.flags&128)===128)}catch{}}var Hi=Math.clz32?Math.clz32:wM,yM=Math.log,SM=Math.LN2;function wM(t){return t>>>=0,t===0?32:31-(yM(t)/SM|0)|0}var Fl=64,Ol=4194304;function Ia(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function rc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=Ia(a):(s&=o,s!==0&&(i=Ia(s)))}else o=n&~r,o!==0?i=Ia(o):s!==0&&(i=Ia(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Hi(e),r=1<<n,i|=t[n],e&=~r;return i}function EM(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function TM(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-Hi(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=EM(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function Vd(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function r_(){var t=Fl;return Fl<<=1,!(Fl&4194240)&&(Fl=64),t}function pf(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function wl(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Hi(e),t[e]=n}function AM(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Hi(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function bp(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Hi(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var Ft=0;function s_(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var o_,Rp,a_,l_,u_,Wd=!1,zl=[],jr=null,es=null,ts=null,el=new Map,tl=new Map,Wr=[],bM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function tm(t,e){switch(t){case"focusin":case"focusout":jr=null;break;case"dragenter":case"dragleave":es=null;break;case"mouseover":case"mouseout":ts=null;break;case"pointerover":case"pointerout":el.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":tl.delete(e.pointerId)}}function ca(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Tl(e),e!==null&&Rp(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function RM(t,e,n,i,r){switch(e){case"focusin":return jr=ca(jr,t,e,n,i,r),!0;case"dragenter":return es=ca(es,t,e,n,i,r),!0;case"mouseover":return ts=ca(ts,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return el.set(s,ca(el.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,tl.set(s,ca(tl.get(s)||null,t,e,n,i,r)),!0}return!1}function c_(t){var e=bs(t.target);if(e!==null){var n=Vs(e);if(n!==null){if(e=n.tag,e===13){if(e=Jv(n),e!==null){t.blockedOn=e,u_(t.priority,function(){a_(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Uu(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Xd(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);kd=i,n.target.dispatchEvent(i),kd=null}else return e=Tl(n),e!==null&&Rp(e),t.blockedOn=n,!1;e.shift()}return!0}function nm(t,e,n){Uu(t)&&n.delete(e)}function CM(){Wd=!1,jr!==null&&Uu(jr)&&(jr=null),es!==null&&Uu(es)&&(es=null),ts!==null&&Uu(ts)&&(ts=null),el.forEach(nm),tl.forEach(nm)}function fa(t,e){t.blockedOn===e&&(t.blockedOn=null,Wd||(Wd=!0,gi.unstable_scheduleCallback(gi.unstable_NormalPriority,CM)))}function nl(t){function e(r){return fa(r,t)}if(0<zl.length){fa(zl[0],t);for(var n=1;n<zl.length;n++){var i=zl[n];i.blockedOn===t&&(i.blockedOn=null)}}for(jr!==null&&fa(jr,t),es!==null&&fa(es,t),ts!==null&&fa(ts,t),el.forEach(e),tl.forEach(e),n=0;n<Wr.length;n++)i=Wr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Wr.length&&(n=Wr[0],n.blockedOn===null);)c_(n),n.blockedOn===null&&Wr.shift()}var Po=Cr.ReactCurrentBatchConfig,sc=!0;function PM(t,e,n,i){var r=Ft,s=Po.transition;Po.transition=null;try{Ft=1,Cp(t,e,n,i)}finally{Ft=r,Po.transition=s}}function LM(t,e,n,i){var r=Ft,s=Po.transition;Po.transition=null;try{Ft=4,Cp(t,e,n,i)}finally{Ft=r,Po.transition=s}}function Cp(t,e,n,i){if(sc){var r=Xd(t,e,n,i);if(r===null)Ef(t,e,i,oc,n),tm(t,i);else if(RM(r,t,e,n,i))i.stopPropagation();else if(tm(t,i),e&4&&-1<bM.indexOf(t)){for(;r!==null;){var s=Tl(r);if(s!==null&&o_(s),s=Xd(t,e,n,i),s===null&&Ef(t,e,i,oc,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else Ef(t,e,i,null,n)}}var oc=null;function Xd(t,e,n,i){if(oc=null,t=Tp(i),t=bs(t),t!==null)if(e=Vs(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Jv(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return oc=t,null}function f_(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(_M()){case Ap:return 1;case n_:return 4;case ic:case xM:return 16;case i_:return 536870912;default:return 16}default:return 16}}var Kr=null,Pp=null,Fu=null;function d_(){if(Fu)return Fu;var t,e=Pp,n=e.length,i,r="value"in Kr?Kr.value:Kr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return Fu=r.slice(t,1<i?1-i:void 0)}function Ou(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function kl(){return!0}function im(){return!1}function _i(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?kl:im,this.isPropagationStopped=im,this}return Zt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=kl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=kl)},persist:function(){},isPersistent:kl}),e}var jo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Lp=_i(jo),El=Zt({},jo,{view:0,detail:0}),IM=_i(El),mf,gf,da,Fc=Zt({},El,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ip,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==da&&(da&&t.type==="mousemove"?(mf=t.screenX-da.screenX,gf=t.screenY-da.screenY):gf=mf=0,da=t),mf)},movementY:function(t){return"movementY"in t?t.movementY:gf}}),rm=_i(Fc),DM=Zt({},Fc,{dataTransfer:0}),NM=_i(DM),UM=Zt({},El,{relatedTarget:0}),vf=_i(UM),FM=Zt({},jo,{animationName:0,elapsedTime:0,pseudoElement:0}),OM=_i(FM),zM=Zt({},jo,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),kM=_i(zM),BM=Zt({},jo,{data:0}),sm=_i(BM),HM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},GM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},VM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function WM(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=VM[t])?!!e[t]:!1}function Ip(){return WM}var XM=Zt({},El,{key:function(t){if(t.key){var e=HM[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Ou(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?GM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ip,charCode:function(t){return t.type==="keypress"?Ou(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ou(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),YM=_i(XM),qM=Zt({},Fc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),om=_i(qM),$M=Zt({},El,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ip}),KM=_i($M),ZM=Zt({},jo,{propertyName:0,elapsedTime:0,pseudoElement:0}),QM=_i(ZM),JM=Zt({},Fc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),jM=_i(JM),ey=[9,13,27,32],Dp=wr&&"CompositionEvent"in window,Ga=null;wr&&"documentMode"in document&&(Ga=document.documentMode);var ty=wr&&"TextEvent"in window&&!Ga,h_=wr&&(!Dp||Ga&&8<Ga&&11>=Ga),am=" ",lm=!1;function p_(t,e){switch(t){case"keyup":return ey.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function m_(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var vo=!1;function ny(t,e){switch(t){case"compositionend":return m_(e);case"keypress":return e.which!==32?null:(lm=!0,am);case"textInput":return t=e.data,t===am&&lm?null:t;default:return null}}function iy(t,e){if(vo)return t==="compositionend"||!Dp&&p_(t,e)?(t=d_(),Fu=Pp=Kr=null,vo=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return h_&&e.locale!=="ko"?null:e.data;default:return null}}var ry={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function um(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!ry[t.type]:e==="textarea"}function g_(t,e,n,i){qv(i),e=ac(e,"onChange"),0<e.length&&(n=new Lp("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Va=null,il=null;function sy(t){b_(t,0)}function Oc(t){var e=Mo(t);if(Bv(e))return t}function oy(t,e){if(t==="change")return e}var v_=!1;if(wr){var _f;if(wr){var xf="oninput"in document;if(!xf){var cm=document.createElement("div");cm.setAttribute("oninput","return;"),xf=typeof cm.oninput=="function"}_f=xf}else _f=!1;v_=_f&&(!document.documentMode||9<document.documentMode)}function fm(){Va&&(Va.detachEvent("onpropertychange",__),il=Va=null)}function __(t){if(t.propertyName==="value"&&Oc(il)){var e=[];g_(e,il,t,Tp(t)),Qv(sy,e)}}function ay(t,e,n){t==="focusin"?(fm(),Va=e,il=n,Va.attachEvent("onpropertychange",__)):t==="focusout"&&fm()}function ly(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Oc(il)}function uy(t,e){if(t==="click")return Oc(e)}function cy(t,e){if(t==="input"||t==="change")return Oc(e)}function fy(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Wi=typeof Object.is=="function"?Object.is:fy;function rl(t,e){if(Wi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!bd.call(e,r)||!Wi(t[r],e[r]))return!1}return!0}function dm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function hm(t,e){var n=dm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=dm(n)}}function x_(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?x_(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function M_(){for(var t=window,e=ec();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=ec(t.document)}return e}function Np(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function dy(t){var e=M_(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&x_(n.ownerDocument.documentElement,n)){if(i!==null&&Np(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=hm(n,s);var o=hm(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var hy=wr&&"documentMode"in document&&11>=document.documentMode,_o=null,Yd=null,Wa=null,qd=!1;function pm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;qd||_o==null||_o!==ec(i)||(i=_o,"selectionStart"in i&&Np(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Wa&&rl(Wa,i)||(Wa=i,i=ac(Yd,"onSelect"),0<i.length&&(e=new Lp("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=_o)))}function Bl(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var xo={animationend:Bl("Animation","AnimationEnd"),animationiteration:Bl("Animation","AnimationIteration"),animationstart:Bl("Animation","AnimationStart"),transitionend:Bl("Transition","TransitionEnd")},Mf={},y_={};wr&&(y_=document.createElement("div").style,"AnimationEvent"in window||(delete xo.animationend.animation,delete xo.animationiteration.animation,delete xo.animationstart.animation),"TransitionEvent"in window||delete xo.transitionend.transition);function zc(t){if(Mf[t])return Mf[t];if(!xo[t])return t;var e=xo[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in y_)return Mf[t]=e[n];return t}var S_=zc("animationend"),w_=zc("animationiteration"),E_=zc("animationstart"),T_=zc("transitionend"),A_=new Map,mm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function hs(t,e){A_.set(t,e),Gs(e,[t])}for(var yf=0;yf<mm.length;yf++){var Sf=mm[yf],py=Sf.toLowerCase(),my=Sf[0].toUpperCase()+Sf.slice(1);hs(py,"on"+my)}hs(S_,"onAnimationEnd");hs(w_,"onAnimationIteration");hs(E_,"onAnimationStart");hs("dblclick","onDoubleClick");hs("focusin","onFocus");hs("focusout","onBlur");hs(T_,"onTransitionEnd");Uo("onMouseEnter",["mouseout","mouseover"]);Uo("onMouseLeave",["mouseout","mouseover"]);Uo("onPointerEnter",["pointerout","pointerover"]);Uo("onPointerLeave",["pointerout","pointerover"]);Gs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Gs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Gs("onBeforeInput",["compositionend","keypress","textInput","paste"]);Gs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Gs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Gs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Da="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),gy=new Set("cancel close invalid load scroll toggle".split(" ").concat(Da));function gm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,pM(i,e,void 0,t),t.currentTarget=null}function b_(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;gm(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;gm(r,a,u),s=l}}}if(nc)throw t=Gd,nc=!1,Gd=null,t}function Bt(t,e){var n=e[Jd];n===void 0&&(n=e[Jd]=new Set);var i=t+"__bubble";n.has(i)||(R_(e,t,2,!1),n.add(i))}function wf(t,e,n){var i=0;e&&(i|=4),R_(n,t,i,e)}var Hl="_reactListening"+Math.random().toString(36).slice(2);function sl(t){if(!t[Hl]){t[Hl]=!0,Uv.forEach(function(n){n!=="selectionchange"&&(gy.has(n)||wf(n,!1,t),wf(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Hl]||(e[Hl]=!0,wf("selectionchange",!1,e))}}function R_(t,e,n,i){switch(f_(e)){case 1:var r=PM;break;case 4:r=LM;break;default:r=Cp}n=r.bind(null,e,n,t),r=void 0,!Hd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Ef(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=bs(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Qv(function(){var u=s,f=Tp(n),h=[];e:{var d=A_.get(t);if(d!==void 0){var m=Lp,g=t;switch(t){case"keypress":if(Ou(n)===0)break e;case"keydown":case"keyup":m=YM;break;case"focusin":g="focus",m=vf;break;case"focusout":g="blur",m=vf;break;case"beforeblur":case"afterblur":m=vf;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=rm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=NM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=KM;break;case S_:case w_:case E_:m=OM;break;case T_:m=QM;break;case"scroll":m=IM;break;case"wheel":m=jM;break;case"copy":case"cut":case"paste":m=kM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=om}var _=(e&4)!==0,v=!_&&t==="scroll",c=_?d!==null?d+"Capture":null:d;_=[];for(var p=u,y;p!==null;){y=p;var M=y.stateNode;if(y.tag===5&&M!==null&&(y=M,c!==null&&(M=ja(p,c),M!=null&&_.push(ol(p,M,y)))),v)break;p=p.return}0<_.length&&(d=new m(d,g,null,n,f),h.push({event:d,listeners:_}))}}if(!(e&7)){e:{if(d=t==="mouseover"||t==="pointerover",m=t==="mouseout"||t==="pointerout",d&&n!==kd&&(g=n.relatedTarget||n.fromElement)&&(bs(g)||g[Er]))break e;if((m||d)&&(d=f.window===f?f:(d=f.ownerDocument)?d.defaultView||d.parentWindow:window,m?(g=n.relatedTarget||n.toElement,m=u,g=g?bs(g):null,g!==null&&(v=Vs(g),g!==v||g.tag!==5&&g.tag!==6)&&(g=null)):(m=null,g=u),m!==g)){if(_=rm,M="onMouseLeave",c="onMouseEnter",p="mouse",(t==="pointerout"||t==="pointerover")&&(_=om,M="onPointerLeave",c="onPointerEnter",p="pointer"),v=m==null?d:Mo(m),y=g==null?d:Mo(g),d=new _(M,p+"leave",m,n,f),d.target=v,d.relatedTarget=y,M=null,bs(f)===u&&(_=new _(c,p+"enter",g,n,f),_.target=y,_.relatedTarget=v,M=_),v=M,m&&g)t:{for(_=m,c=g,p=0,y=_;y;y=qs(y))p++;for(y=0,M=c;M;M=qs(M))y++;for(;0<p-y;)_=qs(_),p--;for(;0<y-p;)c=qs(c),y--;for(;p--;){if(_===c||c!==null&&_===c.alternate)break t;_=qs(_),c=qs(c)}_=null}else _=null;m!==null&&vm(h,d,m,_,!1),g!==null&&v!==null&&vm(h,v,g,_,!0)}}e:{if(d=u?Mo(u):window,m=d.nodeName&&d.nodeName.toLowerCase(),m==="select"||m==="input"&&d.type==="file")var E=oy;else if(um(d))if(v_)E=cy;else{E=ly;var w=ay}else(m=d.nodeName)&&m.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(E=uy);if(E&&(E=E(t,u))){g_(h,E,n,f);break e}w&&w(t,d,u),t==="focusout"&&(w=d._wrapperState)&&w.controlled&&d.type==="number"&&Nd(d,"number",d.value)}switch(w=u?Mo(u):window,t){case"focusin":(um(w)||w.contentEditable==="true")&&(_o=w,Yd=u,Wa=null);break;case"focusout":Wa=Yd=_o=null;break;case"mousedown":qd=!0;break;case"contextmenu":case"mouseup":case"dragend":qd=!1,pm(h,n,f);break;case"selectionchange":if(hy)break;case"keydown":case"keyup":pm(h,n,f)}var x;if(Dp)e:{switch(t){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else vo?p_(t,n)&&(S="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(S="onCompositionStart");S&&(h_&&n.locale!=="ko"&&(vo||S!=="onCompositionStart"?S==="onCompositionEnd"&&vo&&(x=d_()):(Kr=f,Pp="value"in Kr?Kr.value:Kr.textContent,vo=!0)),w=ac(u,S),0<w.length&&(S=new sm(S,t,null,n,f),h.push({event:S,listeners:w}),x?S.data=x:(x=m_(n),x!==null&&(S.data=x)))),(x=ty?ny(t,n):iy(t,n))&&(u=ac(u,"onBeforeInput"),0<u.length&&(f=new sm("onBeforeInput","beforeinput",null,n,f),h.push({event:f,listeners:u}),f.data=x))}b_(h,e)})}function ol(t,e,n){return{instance:t,listener:e,currentTarget:n}}function ac(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=ja(t,n),s!=null&&i.unshift(ol(t,s,r)),s=ja(t,e),s!=null&&i.push(ol(t,s,r))),t=t.return}return i}function qs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function vm(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=ja(n,s),l!=null&&o.unshift(ol(n,l,a))):r||(l=ja(n,s),l!=null&&o.push(ol(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var vy=/\r\n?/g,_y=/\u0000|\uFFFD/g;function _m(t){return(typeof t=="string"?t:""+t).replace(vy,`
`).replace(_y,"")}function Gl(t,e,n){if(e=_m(e),_m(t)!==e&&n)throw Error(Ae(425))}function lc(){}var $d=null,Kd=null;function Zd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Qd=typeof setTimeout=="function"?setTimeout:void 0,xy=typeof clearTimeout=="function"?clearTimeout:void 0,xm=typeof Promise=="function"?Promise:void 0,My=typeof queueMicrotask=="function"?queueMicrotask:typeof xm<"u"?function(t){return xm.resolve(null).then(t).catch(yy)}:Qd;function yy(t){setTimeout(function(){throw t})}function Tf(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),nl(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);nl(e)}function ns(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Mm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var ea=Math.random().toString(36).slice(2),ji="__reactFiber$"+ea,al="__reactProps$"+ea,Er="__reactContainer$"+ea,Jd="__reactEvents$"+ea,Sy="__reactListeners$"+ea,wy="__reactHandles$"+ea;function bs(t){var e=t[ji];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Er]||n[ji]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Mm(t);t!==null;){if(n=t[ji])return n;t=Mm(t)}return e}t=n,n=t.parentNode}return null}function Tl(t){return t=t[ji]||t[Er],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Mo(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(Ae(33))}function kc(t){return t[al]||null}var jd=[],yo=-1;function ps(t){return{current:t}}function Ht(t){0>yo||(t.current=jd[yo],jd[yo]=null,yo--)}function zt(t,e){yo++,jd[yo]=t.current,t.current=e}var cs={},Un=ps(cs),ti=ps(!1),Ds=cs;function Fo(t,e){var n=t.type.contextTypes;if(!n)return cs;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function ni(t){return t=t.childContextTypes,t!=null}function uc(){Ht(ti),Ht(Un)}function ym(t,e,n){if(Un.current!==cs)throw Error(Ae(168));zt(Un,e),zt(ti,n)}function C_(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Ae(108,aM(t)||"Unknown",r));return Zt({},n,i)}function cc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||cs,Ds=Un.current,zt(Un,t),zt(ti,ti.current),!0}function Sm(t,e,n){var i=t.stateNode;if(!i)throw Error(Ae(169));n?(t=C_(t,e,Ds),i.__reactInternalMemoizedMergedChildContext=t,Ht(ti),Ht(Un),zt(Un,t)):Ht(ti),zt(ti,n)}var mr=null,Bc=!1,Af=!1;function P_(t){mr===null?mr=[t]:mr.push(t)}function Ey(t){Bc=!0,P_(t)}function ms(){if(!Af&&mr!==null){Af=!0;var t=0,e=Ft;try{var n=mr;for(Ft=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}mr=null,Bc=!1}catch(r){throw mr!==null&&(mr=mr.slice(t+1)),t_(Ap,ms),r}finally{Ft=e,Af=!1}}return null}var So=[],wo=0,fc=null,dc=0,wi=[],Ei=0,Ns=null,gr=1,vr="";function Ts(t,e){So[wo++]=dc,So[wo++]=fc,fc=t,dc=e}function L_(t,e,n){wi[Ei++]=gr,wi[Ei++]=vr,wi[Ei++]=Ns,Ns=t;var i=gr;t=vr;var r=32-Hi(i)-1;i&=~(1<<r),n+=1;var s=32-Hi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,gr=1<<32-Hi(e)+r|n<<r|i,vr=s+t}else gr=1<<s|n<<r|i,vr=t}function Up(t){t.return!==null&&(Ts(t,1),L_(t,1,0))}function Fp(t){for(;t===fc;)fc=So[--wo],So[wo]=null,dc=So[--wo],So[wo]=null;for(;t===Ns;)Ns=wi[--Ei],wi[Ei]=null,vr=wi[--Ei],wi[Ei]=null,gr=wi[--Ei],wi[Ei]=null}var pi=null,fi=null,Wt=!1,Oi=null;function I_(t,e){var n=Ti(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function wm(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,pi=t,fi=ns(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,pi=t,fi=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Ns!==null?{id:gr,overflow:vr}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Ti(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,pi=t,fi=null,!0):!1;default:return!1}}function eh(t){return(t.mode&1)!==0&&(t.flags&128)===0}function th(t){if(Wt){var e=fi;if(e){var n=e;if(!wm(t,e)){if(eh(t))throw Error(Ae(418));e=ns(n.nextSibling);var i=pi;e&&wm(t,e)?I_(i,n):(t.flags=t.flags&-4097|2,Wt=!1,pi=t)}}else{if(eh(t))throw Error(Ae(418));t.flags=t.flags&-4097|2,Wt=!1,pi=t}}}function Em(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;pi=t}function Vl(t){if(t!==pi)return!1;if(!Wt)return Em(t),Wt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Zd(t.type,t.memoizedProps)),e&&(e=fi)){if(eh(t))throw D_(),Error(Ae(418));for(;e;)I_(t,e),e=ns(e.nextSibling)}if(Em(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Ae(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){fi=ns(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}fi=null}}else fi=pi?ns(t.stateNode.nextSibling):null;return!0}function D_(){for(var t=fi;t;)t=ns(t.nextSibling)}function Oo(){fi=pi=null,Wt=!1}function Op(t){Oi===null?Oi=[t]:Oi.push(t)}var Ty=Cr.ReactCurrentBatchConfig;function ha(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(Ae(309));var i=n.stateNode}if(!i)throw Error(Ae(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(Ae(284));if(!n._owner)throw Error(Ae(290,t))}return t}function Wl(t,e){throw t=Object.prototype.toString.call(e),Error(Ae(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Tm(t){var e=t._init;return e(t._payload)}function N_(t){function e(c,p){if(t){var y=c.deletions;y===null?(c.deletions=[p],c.flags|=16):y.push(p)}}function n(c,p){if(!t)return null;for(;p!==null;)e(c,p),p=p.sibling;return null}function i(c,p){for(c=new Map;p!==null;)p.key!==null?c.set(p.key,p):c.set(p.index,p),p=p.sibling;return c}function r(c,p){return c=os(c,p),c.index=0,c.sibling=null,c}function s(c,p,y){return c.index=y,t?(y=c.alternate,y!==null?(y=y.index,y<p?(c.flags|=2,p):y):(c.flags|=2,p)):(c.flags|=1048576,p)}function o(c){return t&&c.alternate===null&&(c.flags|=2),c}function a(c,p,y,M){return p===null||p.tag!==6?(p=Df(y,c.mode,M),p.return=c,p):(p=r(p,y),p.return=c,p)}function l(c,p,y,M){var E=y.type;return E===go?f(c,p,y.props.children,M,y.key):p!==null&&(p.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Hr&&Tm(E)===p.type)?(M=r(p,y.props),M.ref=ha(c,p,y),M.return=c,M):(M=Wu(y.type,y.key,y.props,null,c.mode,M),M.ref=ha(c,p,y),M.return=c,M)}function u(c,p,y,M){return p===null||p.tag!==4||p.stateNode.containerInfo!==y.containerInfo||p.stateNode.implementation!==y.implementation?(p=Nf(y,c.mode,M),p.return=c,p):(p=r(p,y.children||[]),p.return=c,p)}function f(c,p,y,M,E){return p===null||p.tag!==7?(p=Ls(y,c.mode,M,E),p.return=c,p):(p=r(p,y),p.return=c,p)}function h(c,p,y){if(typeof p=="string"&&p!==""||typeof p=="number")return p=Df(""+p,c.mode,y),p.return=c,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Dl:return y=Wu(p.type,p.key,p.props,null,c.mode,y),y.ref=ha(c,null,p),y.return=c,y;case mo:return p=Nf(p,c.mode,y),p.return=c,p;case Hr:var M=p._init;return h(c,M(p._payload),y)}if(La(p)||la(p))return p=Ls(p,c.mode,y,null),p.return=c,p;Wl(c,p)}return null}function d(c,p,y,M){var E=p!==null?p.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return E!==null?null:a(c,p,""+y,M);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Dl:return y.key===E?l(c,p,y,M):null;case mo:return y.key===E?u(c,p,y,M):null;case Hr:return E=y._init,d(c,p,E(y._payload),M)}if(La(y)||la(y))return E!==null?null:f(c,p,y,M,null);Wl(c,y)}return null}function m(c,p,y,M,E){if(typeof M=="string"&&M!==""||typeof M=="number")return c=c.get(y)||null,a(p,c,""+M,E);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Dl:return c=c.get(M.key===null?y:M.key)||null,l(p,c,M,E);case mo:return c=c.get(M.key===null?y:M.key)||null,u(p,c,M,E);case Hr:var w=M._init;return m(c,p,y,w(M._payload),E)}if(La(M)||la(M))return c=c.get(y)||null,f(p,c,M,E,null);Wl(p,M)}return null}function g(c,p,y,M){for(var E=null,w=null,x=p,S=p=0,L=null;x!==null&&S<y.length;S++){x.index>S?(L=x,x=null):L=x.sibling;var A=d(c,x,y[S],M);if(A===null){x===null&&(x=L);break}t&&x&&A.alternate===null&&e(c,x),p=s(A,p,S),w===null?E=A:w.sibling=A,w=A,x=L}if(S===y.length)return n(c,x),Wt&&Ts(c,S),E;if(x===null){for(;S<y.length;S++)x=h(c,y[S],M),x!==null&&(p=s(x,p,S),w===null?E=x:w.sibling=x,w=x);return Wt&&Ts(c,S),E}for(x=i(c,x);S<y.length;S++)L=m(x,c,S,y[S],M),L!==null&&(t&&L.alternate!==null&&x.delete(L.key===null?S:L.key),p=s(L,p,S),w===null?E=L:w.sibling=L,w=L);return t&&x.forEach(function(C){return e(c,C)}),Wt&&Ts(c,S),E}function _(c,p,y,M){var E=la(y);if(typeof E!="function")throw Error(Ae(150));if(y=E.call(y),y==null)throw Error(Ae(151));for(var w=E=null,x=p,S=p=0,L=null,A=y.next();x!==null&&!A.done;S++,A=y.next()){x.index>S?(L=x,x=null):L=x.sibling;var C=d(c,x,A.value,M);if(C===null){x===null&&(x=L);break}t&&x&&C.alternate===null&&e(c,x),p=s(C,p,S),w===null?E=C:w.sibling=C,w=C,x=L}if(A.done)return n(c,x),Wt&&Ts(c,S),E;if(x===null){for(;!A.done;S++,A=y.next())A=h(c,A.value,M),A!==null&&(p=s(A,p,S),w===null?E=A:w.sibling=A,w=A);return Wt&&Ts(c,S),E}for(x=i(c,x);!A.done;S++,A=y.next())A=m(x,c,S,A.value,M),A!==null&&(t&&A.alternate!==null&&x.delete(A.key===null?S:A.key),p=s(A,p,S),w===null?E=A:w.sibling=A,w=A);return t&&x.forEach(function(D){return e(c,D)}),Wt&&Ts(c,S),E}function v(c,p,y,M){if(typeof y=="object"&&y!==null&&y.type===go&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case Dl:e:{for(var E=y.key,w=p;w!==null;){if(w.key===E){if(E=y.type,E===go){if(w.tag===7){n(c,w.sibling),p=r(w,y.props.children),p.return=c,c=p;break e}}else if(w.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Hr&&Tm(E)===w.type){n(c,w.sibling),p=r(w,y.props),p.ref=ha(c,w,y),p.return=c,c=p;break e}n(c,w);break}else e(c,w);w=w.sibling}y.type===go?(p=Ls(y.props.children,c.mode,M,y.key),p.return=c,c=p):(M=Wu(y.type,y.key,y.props,null,c.mode,M),M.ref=ha(c,p,y),M.return=c,c=M)}return o(c);case mo:e:{for(w=y.key;p!==null;){if(p.key===w)if(p.tag===4&&p.stateNode.containerInfo===y.containerInfo&&p.stateNode.implementation===y.implementation){n(c,p.sibling),p=r(p,y.children||[]),p.return=c,c=p;break e}else{n(c,p);break}else e(c,p);p=p.sibling}p=Nf(y,c.mode,M),p.return=c,c=p}return o(c);case Hr:return w=y._init,v(c,p,w(y._payload),M)}if(La(y))return g(c,p,y,M);if(la(y))return _(c,p,y,M);Wl(c,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,p!==null&&p.tag===6?(n(c,p.sibling),p=r(p,y),p.return=c,c=p):(n(c,p),p=Df(y,c.mode,M),p.return=c,c=p),o(c)):n(c,p)}return v}var zo=N_(!0),U_=N_(!1),hc=ps(null),pc=null,Eo=null,zp=null;function kp(){zp=Eo=pc=null}function Bp(t){var e=hc.current;Ht(hc),t._currentValue=e}function nh(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Lo(t,e){pc=t,zp=Eo=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Jn=!0),t.firstContext=null)}function Ri(t){var e=t._currentValue;if(zp!==t)if(t={context:t,memoizedValue:e,next:null},Eo===null){if(pc===null)throw Error(Ae(308));Eo=t,pc.dependencies={lanes:0,firstContext:t}}else Eo=Eo.next=t;return e}var Rs=null;function Hp(t){Rs===null?Rs=[t]:Rs.push(t)}function F_(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Hp(e)):(n.next=r.next,r.next=n),e.interleaved=n,Tr(t,i)}function Tr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Gr=!1;function Gp(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function O_(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Mr(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function is(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,Ct&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Tr(t,n)}return r=i.interleaved,r===null?(e.next=e,Hp(i)):(e.next=r.next,r.next=e),i.interleaved=e,Tr(t,n)}function zu(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,bp(t,n)}}function Am(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function mc(t,e,n,i){var r=t.updateQueue;Gr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var f=t.alternate;f!==null&&(f=f.updateQueue,a=f.lastBaseUpdate,a!==o&&(a===null?f.firstBaseUpdate=u:a.next=u,f.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,f=u=l=null,a=s;do{var d=a.lane,m=a.eventTime;if((i&d)===d){f!==null&&(f=f.next={eventTime:m,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var g=t,_=a;switch(d=e,m=n,_.tag){case 1:if(g=_.payload,typeof g=="function"){h=g.call(m,h,d);break e}h=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=_.payload,d=typeof g=="function"?g.call(m,h,d):g,d==null)break e;h=Zt({},h,d);break e;case 2:Gr=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,d=r.effects,d===null?r.effects=[a]:d.push(a))}else m={eventTime:m,lane:d,tag:a.tag,payload:a.payload,callback:a.callback,next:null},f===null?(u=f=m,l=h):f=f.next=m,o|=d;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;d=a,a=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(f===null&&(l=h),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=f,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Fs|=o,t.lanes=o,t.memoizedState=h}}function bm(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(Ae(191,r));r.call(i)}}}var Al={},ir=ps(Al),ll=ps(Al),ul=ps(Al);function Cs(t){if(t===Al)throw Error(Ae(174));return t}function Vp(t,e){switch(zt(ul,e),zt(ll,t),zt(ir,Al),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Fd(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Fd(e,t)}Ht(ir),zt(ir,e)}function ko(){Ht(ir),Ht(ll),Ht(ul)}function z_(t){Cs(ul.current);var e=Cs(ir.current),n=Fd(e,t.type);e!==n&&(zt(ll,t),zt(ir,n))}function Wp(t){ll.current===t&&(Ht(ir),Ht(ll))}var Yt=ps(0);function gc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var bf=[];function Xp(){for(var t=0;t<bf.length;t++)bf[t]._workInProgressVersionPrimary=null;bf.length=0}var ku=Cr.ReactCurrentDispatcher,Rf=Cr.ReactCurrentBatchConfig,Us=0,Kt=null,on=null,mn=null,vc=!1,Xa=!1,cl=0,Ay=0;function An(){throw Error(Ae(321))}function Yp(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Wi(t[n],e[n]))return!1;return!0}function qp(t,e,n,i,r,s){if(Us=s,Kt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,ku.current=t===null||t.memoizedState===null?Py:Ly,t=n(i,r),Xa){s=0;do{if(Xa=!1,cl=0,25<=s)throw Error(Ae(301));s+=1,mn=on=null,e.updateQueue=null,ku.current=Iy,t=n(i,r)}while(Xa)}if(ku.current=_c,e=on!==null&&on.next!==null,Us=0,mn=on=Kt=null,vc=!1,e)throw Error(Ae(300));return t}function $p(){var t=cl!==0;return cl=0,t}function Zi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return mn===null?Kt.memoizedState=mn=t:mn=mn.next=t,mn}function Ci(){if(on===null){var t=Kt.alternate;t=t!==null?t.memoizedState:null}else t=on.next;var e=mn===null?Kt.memoizedState:mn.next;if(e!==null)mn=e,on=t;else{if(t===null)throw Error(Ae(310));on=t,t={memoizedState:on.memoizedState,baseState:on.baseState,baseQueue:on.baseQueue,queue:on.queue,next:null},mn===null?Kt.memoizedState=mn=t:mn=mn.next=t}return mn}function fl(t,e){return typeof e=="function"?e(t):e}function Cf(t){var e=Ci(),n=e.queue;if(n===null)throw Error(Ae(311));n.lastRenderedReducer=t;var i=on,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var f=u.lane;if((Us&f)===f)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var h={lane:f,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Kt.lanes|=f,Fs|=f}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Wi(i,e.memoizedState)||(Jn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Kt.lanes|=s,Fs|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Pf(t){var e=Ci(),n=e.queue;if(n===null)throw Error(Ae(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);Wi(s,e.memoizedState)||(Jn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function k_(){}function B_(t,e){var n=Kt,i=Ci(),r=e(),s=!Wi(i.memoizedState,r);if(s&&(i.memoizedState=r,Jn=!0),i=i.queue,Kp(V_.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||mn!==null&&mn.memoizedState.tag&1){if(n.flags|=2048,dl(9,G_.bind(null,n,i,r,e),void 0,null),gn===null)throw Error(Ae(349));Us&30||H_(n,e,r)}return r}function H_(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Kt.updateQueue,e===null?(e={lastEffect:null,stores:null},Kt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function G_(t,e,n,i){e.value=n,e.getSnapshot=i,W_(e)&&X_(t)}function V_(t,e,n){return n(function(){W_(e)&&X_(t)})}function W_(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Wi(t,n)}catch{return!0}}function X_(t){var e=Tr(t,1);e!==null&&Gi(e,t,1,-1)}function Rm(t){var e=Zi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:fl,lastRenderedState:t},e.queue=t,t=t.dispatch=Cy.bind(null,Kt,t),[e.memoizedState,t]}function dl(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Kt.updateQueue,e===null?(e={lastEffect:null,stores:null},Kt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function Y_(){return Ci().memoizedState}function Bu(t,e,n,i){var r=Zi();Kt.flags|=t,r.memoizedState=dl(1|e,n,void 0,i===void 0?null:i)}function Hc(t,e,n,i){var r=Ci();i=i===void 0?null:i;var s=void 0;if(on!==null){var o=on.memoizedState;if(s=o.destroy,i!==null&&Yp(i,o.deps)){r.memoizedState=dl(e,n,s,i);return}}Kt.flags|=t,r.memoizedState=dl(1|e,n,s,i)}function Cm(t,e){return Bu(8390656,8,t,e)}function Kp(t,e){return Hc(2048,8,t,e)}function q_(t,e){return Hc(4,2,t,e)}function $_(t,e){return Hc(4,4,t,e)}function K_(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Z_(t,e,n){return n=n!=null?n.concat([t]):null,Hc(4,4,K_.bind(null,e,t),n)}function Zp(){}function Q_(t,e){var n=Ci();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Yp(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function J_(t,e){var n=Ci();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Yp(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function j_(t,e,n){return Us&21?(Wi(n,e)||(n=r_(),Kt.lanes|=n,Fs|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Jn=!0),t.memoizedState=n)}function by(t,e){var n=Ft;Ft=n!==0&&4>n?n:4,t(!0);var i=Rf.transition;Rf.transition={};try{t(!1),e()}finally{Ft=n,Rf.transition=i}}function ex(){return Ci().memoizedState}function Ry(t,e,n){var i=ss(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},tx(t))nx(e,n);else if(n=F_(t,e,n,i),n!==null){var r=Bn();Gi(n,t,i,r),ix(n,e,i)}}function Cy(t,e,n){var i=ss(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(tx(t))nx(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,Wi(a,o)){var l=e.interleaved;l===null?(r.next=r,Hp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=F_(t,e,r,i),n!==null&&(r=Bn(),Gi(n,t,i,r),ix(n,e,i))}}function tx(t){var e=t.alternate;return t===Kt||e!==null&&e===Kt}function nx(t,e){Xa=vc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function ix(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,bp(t,n)}}var _c={readContext:Ri,useCallback:An,useContext:An,useEffect:An,useImperativeHandle:An,useInsertionEffect:An,useLayoutEffect:An,useMemo:An,useReducer:An,useRef:An,useState:An,useDebugValue:An,useDeferredValue:An,useTransition:An,useMutableSource:An,useSyncExternalStore:An,useId:An,unstable_isNewReconciler:!1},Py={readContext:Ri,useCallback:function(t,e){return Zi().memoizedState=[t,e===void 0?null:e],t},useContext:Ri,useEffect:Cm,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Bu(4194308,4,K_.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Bu(4194308,4,t,e)},useInsertionEffect:function(t,e){return Bu(4,2,t,e)},useMemo:function(t,e){var n=Zi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Zi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=Ry.bind(null,Kt,t),[i.memoizedState,t]},useRef:function(t){var e=Zi();return t={current:t},e.memoizedState=t},useState:Rm,useDebugValue:Zp,useDeferredValue:function(t){return Zi().memoizedState=t},useTransition:function(){var t=Rm(!1),e=t[0];return t=by.bind(null,t[1]),Zi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Kt,r=Zi();if(Wt){if(n===void 0)throw Error(Ae(407));n=n()}else{if(n=e(),gn===null)throw Error(Ae(349));Us&30||H_(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Cm(V_.bind(null,i,s,t),[t]),i.flags|=2048,dl(9,G_.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Zi(),e=gn.identifierPrefix;if(Wt){var n=vr,i=gr;n=(i&~(1<<32-Hi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=cl++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=Ay++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},Ly={readContext:Ri,useCallback:Q_,useContext:Ri,useEffect:Kp,useImperativeHandle:Z_,useInsertionEffect:q_,useLayoutEffect:$_,useMemo:J_,useReducer:Cf,useRef:Y_,useState:function(){return Cf(fl)},useDebugValue:Zp,useDeferredValue:function(t){var e=Ci();return j_(e,on.memoizedState,t)},useTransition:function(){var t=Cf(fl)[0],e=Ci().memoizedState;return[t,e]},useMutableSource:k_,useSyncExternalStore:B_,useId:ex,unstable_isNewReconciler:!1},Iy={readContext:Ri,useCallback:Q_,useContext:Ri,useEffect:Kp,useImperativeHandle:Z_,useInsertionEffect:q_,useLayoutEffect:$_,useMemo:J_,useReducer:Pf,useRef:Y_,useState:function(){return Pf(fl)},useDebugValue:Zp,useDeferredValue:function(t){var e=Ci();return on===null?e.memoizedState=t:j_(e,on.memoizedState,t)},useTransition:function(){var t=Pf(fl)[0],e=Ci().memoizedState;return[t,e]},useMutableSource:k_,useSyncExternalStore:B_,useId:ex,unstable_isNewReconciler:!1};function Ui(t,e){if(t&&t.defaultProps){e=Zt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function ih(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Zt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Gc={isMounted:function(t){return(t=t._reactInternals)?Vs(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Bn(),r=ss(t),s=Mr(i,r);s.payload=e,n!=null&&(s.callback=n),e=is(t,s,r),e!==null&&(Gi(e,t,r,i),zu(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Bn(),r=ss(t),s=Mr(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=is(t,s,r),e!==null&&(Gi(e,t,r,i),zu(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Bn(),i=ss(t),r=Mr(n,i);r.tag=2,e!=null&&(r.callback=e),e=is(t,r,i),e!==null&&(Gi(e,t,i,n),zu(e,t,i))}};function Pm(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!rl(n,i)||!rl(r,s):!0}function rx(t,e,n){var i=!1,r=cs,s=e.contextType;return typeof s=="object"&&s!==null?s=Ri(s):(r=ni(e)?Ds:Un.current,i=e.contextTypes,s=(i=i!=null)?Fo(t,r):cs),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Gc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function Lm(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Gc.enqueueReplaceState(e,e.state,null)}function rh(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Gp(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Ri(s):(s=ni(e)?Ds:Un.current,r.context=Fo(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(ih(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Gc.enqueueReplaceState(r,r.state,null),mc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function Bo(t,e){try{var n="",i=e;do n+=oM(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Lf(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function sh(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var Dy=typeof WeakMap=="function"?WeakMap:Map;function sx(t,e,n){n=Mr(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Mc||(Mc=!0,mh=i),sh(t,e)},n}function ox(t,e,n){n=Mr(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){sh(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){sh(t,e),typeof i!="function"&&(rs===null?rs=new Set([this]):rs.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function Im(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new Dy;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=qy.bind(null,t,e,n),e.then(t,t))}function Dm(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Nm(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Mr(-1,1),e.tag=2,is(n,e,1))),n.lanes|=1),t)}var Ny=Cr.ReactCurrentOwner,Jn=!1;function kn(t,e,n,i){e.child=t===null?U_(e,null,n,i):zo(e,t.child,n,i)}function Um(t,e,n,i,r){n=n.render;var s=e.ref;return Lo(e,r),i=qp(t,e,n,i,s,r),n=$p(),t!==null&&!Jn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ar(t,e,r)):(Wt&&n&&Up(e),e.flags|=1,kn(t,e,i,r),e.child)}function Fm(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!r0(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,ax(t,e,s,i,r)):(t=Wu(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:rl,n(o,i)&&t.ref===e.ref)return Ar(t,e,r)}return e.flags|=1,t=os(s,i),t.ref=e.ref,t.return=e,e.child=t}function ax(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(rl(s,i)&&t.ref===e.ref)if(Jn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(Jn=!0);else return e.lanes=t.lanes,Ar(t,e,r)}return oh(t,e,n,i,r)}function lx(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},zt(Ao,li),li|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,zt(Ao,li),li|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,zt(Ao,li),li|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,zt(Ao,li),li|=i;return kn(t,e,r,n),e.child}function ux(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function oh(t,e,n,i,r){var s=ni(n)?Ds:Un.current;return s=Fo(e,s),Lo(e,r),n=qp(t,e,n,i,s,r),i=$p(),t!==null&&!Jn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ar(t,e,r)):(Wt&&i&&Up(e),e.flags|=1,kn(t,e,n,r),e.child)}function Om(t,e,n,i,r){if(ni(n)){var s=!0;cc(e)}else s=!1;if(Lo(e,r),e.stateNode===null)Hu(t,e),rx(e,n,i),rh(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=n.contextType;typeof u=="object"&&u!==null?u=Ri(u):(u=ni(n)?Ds:Un.current,u=Fo(e,u));var f=n.getDerivedStateFromProps,h=typeof f=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&Lm(e,o,i,u),Gr=!1;var d=e.memoizedState;o.state=d,mc(e,i,o,r),l=e.memoizedState,a!==i||d!==l||ti.current||Gr?(typeof f=="function"&&(ih(e,n,f,i),l=e.memoizedState),(a=Gr||Pm(e,n,a,i,d,l,u))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,O_(t,e),a=e.memoizedProps,u=e.type===e.elementType?a:Ui(e.type,a),o.props=u,h=e.pendingProps,d=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=Ri(l):(l=ni(n)?Ds:Un.current,l=Fo(e,l));var m=n.getDerivedStateFromProps;(f=typeof m=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||d!==l)&&Lm(e,o,i,l),Gr=!1,d=e.memoizedState,o.state=d,mc(e,i,o,r);var g=e.memoizedState;a!==h||d!==g||ti.current||Gr?(typeof m=="function"&&(ih(e,n,m,i),g=e.memoizedState),(u=Gr||Pm(e,n,u,i,d,g,l)||!1)?(f||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,g,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,g,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),o.props=i,o.state=g,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),i=!1)}return ah(t,e,n,i,s,r)}function ah(t,e,n,i,r,s){ux(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&Sm(e,n,!1),Ar(t,e,s);i=e.stateNode,Ny.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=zo(e,t.child,null,s),e.child=zo(e,null,a,s)):kn(t,e,a,s),e.memoizedState=i.state,r&&Sm(e,n,!0),e.child}function cx(t){var e=t.stateNode;e.pendingContext?ym(t,e.pendingContext,e.pendingContext!==e.context):e.context&&ym(t,e.context,!1),Vp(t,e.containerInfo)}function zm(t,e,n,i,r){return Oo(),Op(r),e.flags|=256,kn(t,e,n,i),e.child}var lh={dehydrated:null,treeContext:null,retryLane:0};function uh(t){return{baseLanes:t,cachePool:null,transitions:null}}function fx(t,e,n){var i=e.pendingProps,r=Yt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),zt(Yt,r&1),t===null)return th(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Xc(o,i,0,null),t=Ls(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=uh(n),e.memoizedState=lh,t):Qp(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return Uy(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=os(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=os(a,s):(s=Ls(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?uh(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=lh,i}return s=t.child,t=s.sibling,i=os(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Qp(t,e){return e=Xc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Xl(t,e,n,i){return i!==null&&Op(i),zo(e,t.child,null,n),t=Qp(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Uy(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=Lf(Error(Ae(422))),Xl(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Xc({mode:"visible",children:i.children},r,0,null),s=Ls(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&zo(e,t.child,null,o),e.child.memoizedState=uh(o),e.memoizedState=lh,s);if(!(e.mode&1))return Xl(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Ae(419)),i=Lf(s,i,void 0),Xl(t,e,o,i)}if(a=(o&t.childLanes)!==0,Jn||a){if(i=gn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Tr(t,r),Gi(i,t,r,-1))}return i0(),i=Lf(Error(Ae(421))),Xl(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=$y.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,fi=ns(r.nextSibling),pi=e,Wt=!0,Oi=null,t!==null&&(wi[Ei++]=gr,wi[Ei++]=vr,wi[Ei++]=Ns,gr=t.id,vr=t.overflow,Ns=e),e=Qp(e,i.children),e.flags|=4096,e)}function km(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),nh(t.return,e,n)}function If(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function dx(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(kn(t,e,i.children,n),i=Yt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&km(t,n,e);else if(t.tag===19)km(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(zt(Yt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&gc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),If(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&gc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}If(e,!0,n,null,s);break;case"together":If(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Hu(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Ar(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Fs|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(Ae(153));if(e.child!==null){for(t=e.child,n=os(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=os(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function Fy(t,e,n){switch(e.tag){case 3:cx(e),Oo();break;case 5:z_(e);break;case 1:ni(e.type)&&cc(e);break;case 4:Vp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;zt(hc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(zt(Yt,Yt.current&1),e.flags|=128,null):n&e.child.childLanes?fx(t,e,n):(zt(Yt,Yt.current&1),t=Ar(t,e,n),t!==null?t.sibling:null);zt(Yt,Yt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return dx(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),zt(Yt,Yt.current),i)break;return null;case 22:case 23:return e.lanes=0,lx(t,e,n)}return Ar(t,e,n)}var hx,ch,px,mx;hx=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};ch=function(){};px=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,Cs(ir.current);var s=null;switch(n){case"input":r=Id(t,r),i=Id(t,i),s=[];break;case"select":r=Zt({},r,{value:void 0}),i=Zt({},i,{value:void 0}),s=[];break;case"textarea":r=Ud(t,r),i=Ud(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=lc)}Od(n,i);var o;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Qa.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Qa.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Bt("scroll",t),s||a===l||(s=[])):(s=s||[]).push(u,l))}n&&(s=s||[]).push("style",n);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};mx=function(t,e,n,i){n!==i&&(e.flags|=4)};function pa(t,e){if(!Wt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function bn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function Oy(t,e,n){var i=e.pendingProps;switch(Fp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return bn(e),null;case 1:return ni(e.type)&&uc(),bn(e),null;case 3:return i=e.stateNode,ko(),Ht(ti),Ht(Un),Xp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Vl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Oi!==null&&(_h(Oi),Oi=null))),ch(t,e),bn(e),null;case 5:Wp(e);var r=Cs(ul.current);if(n=e.type,t!==null&&e.stateNode!=null)px(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Ae(166));return bn(e),null}if(t=Cs(ir.current),Vl(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[ji]=e,i[al]=s,t=(e.mode&1)!==0,n){case"dialog":Bt("cancel",i),Bt("close",i);break;case"iframe":case"object":case"embed":Bt("load",i);break;case"video":case"audio":for(r=0;r<Da.length;r++)Bt(Da[r],i);break;case"source":Bt("error",i);break;case"img":case"image":case"link":Bt("error",i),Bt("load",i);break;case"details":Bt("toggle",i);break;case"input":$0(i,s),Bt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Bt("invalid",i);break;case"textarea":Z0(i,s),Bt("invalid",i)}Od(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Gl(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Gl(i.textContent,a,t),r=["children",""+a]):Qa.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Bt("scroll",i)}switch(n){case"input":Nl(i),K0(i,s,!0);break;case"textarea":Nl(i),Q0(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=lc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Vv(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[ji]=e,t[al]=i,hx(t,e,!1,!1),e.stateNode=t;e:{switch(o=zd(n,i),n){case"dialog":Bt("cancel",t),Bt("close",t),r=i;break;case"iframe":case"object":case"embed":Bt("load",t),r=i;break;case"video":case"audio":for(r=0;r<Da.length;r++)Bt(Da[r],t);r=i;break;case"source":Bt("error",t),r=i;break;case"img":case"image":case"link":Bt("error",t),Bt("load",t),r=i;break;case"details":Bt("toggle",t),r=i;break;case"input":$0(t,i),r=Id(t,i),Bt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Zt({},i,{value:void 0}),Bt("invalid",t);break;case"textarea":Z0(t,i),r=Ud(t,i),Bt("invalid",t);break;default:r=i}Od(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Yv(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Wv(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Ja(t,l):typeof l=="number"&&Ja(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Qa.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Bt("scroll",t):l!=null&&yp(t,s,l,o))}switch(n){case"input":Nl(t),K0(t,i,!1);break;case"textarea":Nl(t),Q0(t);break;case"option":i.value!=null&&t.setAttribute("value",""+us(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?bo(t,!!i.multiple,s,!1):i.defaultValue!=null&&bo(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=lc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return bn(e),null;case 6:if(t&&e.stateNode!=null)mx(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Ae(166));if(n=Cs(ul.current),Cs(ir.current),Vl(e)){if(i=e.stateNode,n=e.memoizedProps,i[ji]=e,(s=i.nodeValue!==n)&&(t=pi,t!==null))switch(t.tag){case 3:Gl(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Gl(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[ji]=e,e.stateNode=i}return bn(e),null;case 13:if(Ht(Yt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Wt&&fi!==null&&e.mode&1&&!(e.flags&128))D_(),Oo(),e.flags|=98560,s=!1;else if(s=Vl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(Ae(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Ae(317));s[ji]=e}else Oo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;bn(e),s=!1}else Oi!==null&&(_h(Oi),Oi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Yt.current&1?ln===0&&(ln=3):i0())),e.updateQueue!==null&&(e.flags|=4),bn(e),null);case 4:return ko(),ch(t,e),t===null&&sl(e.stateNode.containerInfo),bn(e),null;case 10:return Bp(e.type._context),bn(e),null;case 17:return ni(e.type)&&uc(),bn(e),null;case 19:if(Ht(Yt),s=e.memoizedState,s===null)return bn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)pa(s,!1);else{if(ln!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=gc(t),o!==null){for(e.flags|=128,pa(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return zt(Yt,Yt.current&1|2),e.child}t=t.sibling}s.tail!==null&&en()>Ho&&(e.flags|=128,i=!0,pa(s,!1),e.lanes=4194304)}else{if(!i)if(t=gc(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),pa(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Wt)return bn(e),null}else 2*en()-s.renderingStartTime>Ho&&n!==1073741824&&(e.flags|=128,i=!0,pa(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=en(),e.sibling=null,n=Yt.current,zt(Yt,i?n&1|2:n&1),e):(bn(e),null);case 22:case 23:return n0(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?li&1073741824&&(bn(e),e.subtreeFlags&6&&(e.flags|=8192)):bn(e),null;case 24:return null;case 25:return null}throw Error(Ae(156,e.tag))}function zy(t,e){switch(Fp(e),e.tag){case 1:return ni(e.type)&&uc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ko(),Ht(ti),Ht(Un),Xp(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Wp(e),null;case 13:if(Ht(Yt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(Ae(340));Oo()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Ht(Yt),null;case 4:return ko(),null;case 10:return Bp(e.type._context),null;case 22:case 23:return n0(),null;case 24:return null;default:return null}}var Yl=!1,Ln=!1,ky=typeof WeakSet=="function"?WeakSet:Set,We=null;function To(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Jt(t,e,i)}else n.current=null}function fh(t,e,n){try{n()}catch(i){Jt(t,e,i)}}var Bm=!1;function By(t,e){if($d=sc,t=M_(),Np(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,u=0,f=0,h=t,d=null;t:for(;;){for(var m;h!==n||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(m=h.firstChild)!==null;)d=h,h=m;for(;;){if(h===t)break t;if(d===n&&++u===r&&(a=o),d===s&&++f===i&&(l=o),(m=h.nextSibling)!==null)break;h=d,d=h.parentNode}h=m}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Kd={focusedElem:t,selectionRange:n},sc=!1,We=e;We!==null;)if(e=We,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,We=t;else for(;We!==null;){e=We;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var _=g.memoizedProps,v=g.memoizedState,c=e.stateNode,p=c.getSnapshotBeforeUpdate(e.elementType===e.type?_:Ui(e.type,_),v);c.__reactInternalSnapshotBeforeUpdate=p}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Ae(163))}}catch(M){Jt(e,e.return,M)}if(t=e.sibling,t!==null){t.return=e.return,We=t;break}We=e.return}return g=Bm,Bm=!1,g}function Ya(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&fh(e,n,s)}r=r.next}while(r!==i)}}function Vc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function dh(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function gx(t){var e=t.alternate;e!==null&&(t.alternate=null,gx(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[ji],delete e[al],delete e[Jd],delete e[Sy],delete e[wy])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function vx(t){return t.tag===5||t.tag===3||t.tag===4}function Hm(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||vx(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function hh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=lc));else if(i!==4&&(t=t.child,t!==null))for(hh(t,e,n),t=t.sibling;t!==null;)hh(t,e,n),t=t.sibling}function ph(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(ph(t,e,n),t=t.sibling;t!==null;)ph(t,e,n),t=t.sibling}var Mn=null,Fi=!1;function Dr(t,e,n){for(n=n.child;n!==null;)_x(t,e,n),n=n.sibling}function _x(t,e,n){if(nr&&typeof nr.onCommitFiberUnmount=="function")try{nr.onCommitFiberUnmount(Uc,n)}catch{}switch(n.tag){case 5:Ln||To(n,e);case 6:var i=Mn,r=Fi;Mn=null,Dr(t,e,n),Mn=i,Fi=r,Mn!==null&&(Fi?(t=Mn,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Mn.removeChild(n.stateNode));break;case 18:Mn!==null&&(Fi?(t=Mn,n=n.stateNode,t.nodeType===8?Tf(t.parentNode,n):t.nodeType===1&&Tf(t,n),nl(t)):Tf(Mn,n.stateNode));break;case 4:i=Mn,r=Fi,Mn=n.stateNode.containerInfo,Fi=!0,Dr(t,e,n),Mn=i,Fi=r;break;case 0:case 11:case 14:case 15:if(!Ln&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&fh(n,e,o),r=r.next}while(r!==i)}Dr(t,e,n);break;case 1:if(!Ln&&(To(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){Jt(n,e,a)}Dr(t,e,n);break;case 21:Dr(t,e,n);break;case 22:n.mode&1?(Ln=(i=Ln)||n.memoizedState!==null,Dr(t,e,n),Ln=i):Dr(t,e,n);break;default:Dr(t,e,n)}}function Gm(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new ky),e.forEach(function(i){var r=Ky.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function Li(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:Mn=a.stateNode,Fi=!1;break e;case 3:Mn=a.stateNode.containerInfo,Fi=!0;break e;case 4:Mn=a.stateNode.containerInfo,Fi=!0;break e}a=a.return}if(Mn===null)throw Error(Ae(160));_x(s,o,r),Mn=null,Fi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Jt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)xx(e,t),e=e.sibling}function xx(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Li(e,t),Yi(t),i&4){try{Ya(3,t,t.return),Vc(3,t)}catch(_){Jt(t,t.return,_)}try{Ya(5,t,t.return)}catch(_){Jt(t,t.return,_)}}break;case 1:Li(e,t),Yi(t),i&512&&n!==null&&To(n,n.return);break;case 5:if(Li(e,t),Yi(t),i&512&&n!==null&&To(n,n.return),t.flags&32){var r=t.stateNode;try{Ja(r,"")}catch(_){Jt(t,t.return,_)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Hv(r,s),zd(a,o);var u=zd(a,s);for(o=0;o<l.length;o+=2){var f=l[o],h=l[o+1];f==="style"?Yv(r,h):f==="dangerouslySetInnerHTML"?Wv(r,h):f==="children"?Ja(r,h):yp(r,f,h,u)}switch(a){case"input":Dd(r,s);break;case"textarea":Gv(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var m=s.value;m!=null?bo(r,!!s.multiple,m,!1):d!==!!s.multiple&&(s.defaultValue!=null?bo(r,!!s.multiple,s.defaultValue,!0):bo(r,!!s.multiple,s.multiple?[]:"",!1))}r[al]=s}catch(_){Jt(t,t.return,_)}}break;case 6:if(Li(e,t),Yi(t),i&4){if(t.stateNode===null)throw Error(Ae(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(_){Jt(t,t.return,_)}}break;case 3:if(Li(e,t),Yi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{nl(e.containerInfo)}catch(_){Jt(t,t.return,_)}break;case 4:Li(e,t),Yi(t);break;case 13:Li(e,t),Yi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(e0=en())),i&4&&Gm(t);break;case 22:if(f=n!==null&&n.memoizedState!==null,t.mode&1?(Ln=(u=Ln)||f,Li(e,t),Ln=u):Li(e,t),Yi(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!f&&t.mode&1)for(We=t,f=t.child;f!==null;){for(h=We=f;We!==null;){switch(d=We,m=d.child,d.tag){case 0:case 11:case 14:case 15:Ya(4,d,d.return);break;case 1:To(d,d.return);var g=d.stateNode;if(typeof g.componentWillUnmount=="function"){i=d,n=d.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(_){Jt(i,n,_)}}break;case 5:To(d,d.return);break;case 22:if(d.memoizedState!==null){Wm(h);continue}}m!==null?(m.return=d,We=m):Wm(h)}f=f.sibling}e:for(f=null,h=t;;){if(h.tag===5){if(f===null){f=h;try{r=h.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Xv("display",o))}catch(_){Jt(t,t.return,_)}}}else if(h.tag===6){if(f===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(_){Jt(t,t.return,_)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===t)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===t)break e;for(;h.sibling===null;){if(h.return===null||h.return===t)break e;f===h&&(f=null),h=h.return}f===h&&(f=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Li(e,t),Yi(t),i&4&&Gm(t);break;case 21:break;default:Li(e,t),Yi(t)}}function Yi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(vx(n)){var i=n;break e}n=n.return}throw Error(Ae(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Ja(r,""),i.flags&=-33);var s=Hm(t);ph(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=Hm(t);hh(t,a,o);break;default:throw Error(Ae(161))}}catch(l){Jt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function Hy(t,e,n){We=t,Mx(t)}function Mx(t,e,n){for(var i=(t.mode&1)!==0;We!==null;){var r=We,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Yl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Ln;a=Yl;var u=Ln;if(Yl=o,(Ln=l)&&!u)for(We=r;We!==null;)o=We,l=o.child,o.tag===22&&o.memoizedState!==null?Xm(r):l!==null?(l.return=o,We=l):Xm(r);for(;s!==null;)We=s,Mx(s),s=s.sibling;We=r,Yl=a,Ln=u}Vm(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,We=s):Vm(t)}}function Vm(t){for(;We!==null;){var e=We;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Ln||Vc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Ln)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:Ui(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&bm(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}bm(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var f=u.memoizedState;if(f!==null){var h=f.dehydrated;h!==null&&nl(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Ae(163))}Ln||e.flags&512&&dh(e)}catch(d){Jt(e,e.return,d)}}if(e===t){We=null;break}if(n=e.sibling,n!==null){n.return=e.return,We=n;break}We=e.return}}function Wm(t){for(;We!==null;){var e=We;if(e===t){We=null;break}var n=e.sibling;if(n!==null){n.return=e.return,We=n;break}We=e.return}}function Xm(t){for(;We!==null;){var e=We;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Vc(4,e)}catch(l){Jt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Jt(e,r,l)}}var s=e.return;try{dh(e)}catch(l){Jt(e,s,l)}break;case 5:var o=e.return;try{dh(e)}catch(l){Jt(e,o,l)}}}catch(l){Jt(e,e.return,l)}if(e===t){We=null;break}var a=e.sibling;if(a!==null){a.return=e.return,We=a;break}We=e.return}}var Gy=Math.ceil,xc=Cr.ReactCurrentDispatcher,Jp=Cr.ReactCurrentOwner,bi=Cr.ReactCurrentBatchConfig,Ct=0,gn=null,rn=null,wn=0,li=0,Ao=ps(0),ln=0,hl=null,Fs=0,Wc=0,jp=0,qa=null,Kn=null,e0=0,Ho=1/0,pr=null,Mc=!1,mh=null,rs=null,ql=!1,Zr=null,yc=0,$a=0,gh=null,Gu=-1,Vu=0;function Bn(){return Ct&6?en():Gu!==-1?Gu:Gu=en()}function ss(t){return t.mode&1?Ct&2&&wn!==0?wn&-wn:Ty.transition!==null?(Vu===0&&(Vu=r_()),Vu):(t=Ft,t!==0||(t=window.event,t=t===void 0?16:f_(t.type)),t):1}function Gi(t,e,n,i){if(50<$a)throw $a=0,gh=null,Error(Ae(185));wl(t,n,i),(!(Ct&2)||t!==gn)&&(t===gn&&(!(Ct&2)&&(Wc|=n),ln===4&&Xr(t,wn)),ii(t,i),n===1&&Ct===0&&!(e.mode&1)&&(Ho=en()+500,Bc&&ms()))}function ii(t,e){var n=t.callbackNode;TM(t,e);var i=rc(t,t===gn?wn:0);if(i===0)n!==null&&em(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&em(n),e===1)t.tag===0?Ey(Ym.bind(null,t)):P_(Ym.bind(null,t)),My(function(){!(Ct&6)&&ms()}),n=null;else{switch(s_(i)){case 1:n=Ap;break;case 4:n=n_;break;case 16:n=ic;break;case 536870912:n=i_;break;default:n=ic}n=Rx(n,yx.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function yx(t,e){if(Gu=-1,Vu=0,Ct&6)throw Error(Ae(327));var n=t.callbackNode;if(Io()&&t.callbackNode!==n)return null;var i=rc(t,t===gn?wn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Sc(t,i);else{e=i;var r=Ct;Ct|=2;var s=wx();(gn!==t||wn!==e)&&(pr=null,Ho=en()+500,Ps(t,e));do try{Xy();break}catch(a){Sx(t,a)}while(!0);kp(),xc.current=s,Ct=r,rn!==null?e=0:(gn=null,wn=0,e=ln)}if(e!==0){if(e===2&&(r=Vd(t),r!==0&&(i=r,e=vh(t,r))),e===1)throw n=hl,Ps(t,0),Xr(t,i),ii(t,en()),n;if(e===6)Xr(t,i);else{if(r=t.current.alternate,!(i&30)&&!Vy(r)&&(e=Sc(t,i),e===2&&(s=Vd(t),s!==0&&(i=s,e=vh(t,s))),e===1))throw n=hl,Ps(t,0),Xr(t,i),ii(t,en()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(Ae(345));case 2:As(t,Kn,pr);break;case 3:if(Xr(t,i),(i&130023424)===i&&(e=e0+500-en(),10<e)){if(rc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Bn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Qd(As.bind(null,t,Kn,pr),e);break}As(t,Kn,pr);break;case 4:if(Xr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-Hi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=en()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*Gy(i/1960))-i,10<i){t.timeoutHandle=Qd(As.bind(null,t,Kn,pr),i);break}As(t,Kn,pr);break;case 5:As(t,Kn,pr);break;default:throw Error(Ae(329))}}}return ii(t,en()),t.callbackNode===n?yx.bind(null,t):null}function vh(t,e){var n=qa;return t.current.memoizedState.isDehydrated&&(Ps(t,e).flags|=256),t=Sc(t,e),t!==2&&(e=Kn,Kn=n,e!==null&&_h(e)),t}function _h(t){Kn===null?Kn=t:Kn.push.apply(Kn,t)}function Vy(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Wi(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Xr(t,e){for(e&=~jp,e&=~Wc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Hi(e),i=1<<n;t[n]=-1,e&=~i}}function Ym(t){if(Ct&6)throw Error(Ae(327));Io();var e=rc(t,0);if(!(e&1))return ii(t,en()),null;var n=Sc(t,e);if(t.tag!==0&&n===2){var i=Vd(t);i!==0&&(e=i,n=vh(t,i))}if(n===1)throw n=hl,Ps(t,0),Xr(t,e),ii(t,en()),n;if(n===6)throw Error(Ae(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,As(t,Kn,pr),ii(t,en()),null}function t0(t,e){var n=Ct;Ct|=1;try{return t(e)}finally{Ct=n,Ct===0&&(Ho=en()+500,Bc&&ms())}}function Os(t){Zr!==null&&Zr.tag===0&&!(Ct&6)&&Io();var e=Ct;Ct|=1;var n=bi.transition,i=Ft;try{if(bi.transition=null,Ft=1,t)return t()}finally{Ft=i,bi.transition=n,Ct=e,!(Ct&6)&&ms()}}function n0(){li=Ao.current,Ht(Ao)}function Ps(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,xy(n)),rn!==null)for(n=rn.return;n!==null;){var i=n;switch(Fp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&uc();break;case 3:ko(),Ht(ti),Ht(Un),Xp();break;case 5:Wp(i);break;case 4:ko();break;case 13:Ht(Yt);break;case 19:Ht(Yt);break;case 10:Bp(i.type._context);break;case 22:case 23:n0()}n=n.return}if(gn=t,rn=t=os(t.current,null),wn=li=e,ln=0,hl=null,jp=Wc=Fs=0,Kn=qa=null,Rs!==null){for(e=0;e<Rs.length;e++)if(n=Rs[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}Rs=null}return t}function Sx(t,e){do{var n=rn;try{if(kp(),ku.current=_c,vc){for(var i=Kt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}vc=!1}if(Us=0,mn=on=Kt=null,Xa=!1,cl=0,Jp.current=null,n===null||n.return===null){ln=1,hl=e,rn=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=wn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,f=a,h=f.tag;if(!(f.mode&1)&&(h===0||h===11||h===15)){var d=f.alternate;d?(f.updateQueue=d.updateQueue,f.memoizedState=d.memoizedState,f.lanes=d.lanes):(f.updateQueue=null,f.memoizedState=null)}var m=Dm(o);if(m!==null){m.flags&=-257,Nm(m,o,a,s,e),m.mode&1&&Im(s,u,e),e=m,l=u;var g=e.updateQueue;if(g===null){var _=new Set;_.add(l),e.updateQueue=_}else g.add(l);break e}else{if(!(e&1)){Im(s,u,e),i0();break e}l=Error(Ae(426))}}else if(Wt&&a.mode&1){var v=Dm(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),Nm(v,o,a,s,e),Op(Bo(l,a));break e}}s=l=Bo(l,a),ln!==4&&(ln=2),qa===null?qa=[s]:qa.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var c=sx(s,l,e);Am(s,c);break e;case 1:a=l;var p=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof p.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(rs===null||!rs.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=ox(s,a,e);Am(s,M);break e}}s=s.return}while(s!==null)}Tx(n)}catch(E){e=E,rn===n&&n!==null&&(rn=n=n.return);continue}break}while(!0)}function wx(){var t=xc.current;return xc.current=_c,t===null?_c:t}function i0(){(ln===0||ln===3||ln===2)&&(ln=4),gn===null||!(Fs&268435455)&&!(Wc&268435455)||Xr(gn,wn)}function Sc(t,e){var n=Ct;Ct|=2;var i=wx();(gn!==t||wn!==e)&&(pr=null,Ps(t,e));do try{Wy();break}catch(r){Sx(t,r)}while(!0);if(kp(),Ct=n,xc.current=i,rn!==null)throw Error(Ae(261));return gn=null,wn=0,ln}function Wy(){for(;rn!==null;)Ex(rn)}function Xy(){for(;rn!==null&&!gM();)Ex(rn)}function Ex(t){var e=bx(t.alternate,t,li);t.memoizedProps=t.pendingProps,e===null?Tx(t):rn=e,Jp.current=null}function Tx(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=zy(n,e),n!==null){n.flags&=32767,rn=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{ln=6,rn=null;return}}else if(n=Oy(n,e,li),n!==null){rn=n;return}if(e=e.sibling,e!==null){rn=e;return}rn=e=t}while(e!==null);ln===0&&(ln=5)}function As(t,e,n){var i=Ft,r=bi.transition;try{bi.transition=null,Ft=1,Yy(t,e,n,i)}finally{bi.transition=r,Ft=i}return null}function Yy(t,e,n,i){do Io();while(Zr!==null);if(Ct&6)throw Error(Ae(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(Ae(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(AM(t,s),t===gn&&(rn=gn=null,wn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||ql||(ql=!0,Rx(ic,function(){return Io(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=bi.transition,bi.transition=null;var o=Ft;Ft=1;var a=Ct;Ct|=4,Jp.current=null,By(t,n),xx(n,t),dy(Kd),sc=!!$d,Kd=$d=null,t.current=n,Hy(n),vM(),Ct=a,Ft=o,bi.transition=s}else t.current=n;if(ql&&(ql=!1,Zr=t,yc=r),s=t.pendingLanes,s===0&&(rs=null),MM(n.stateNode),ii(t,en()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Mc)throw Mc=!1,t=mh,mh=null,t;return yc&1&&t.tag!==0&&Io(),s=t.pendingLanes,s&1?t===gh?$a++:($a=0,gh=t):$a=0,ms(),null}function Io(){if(Zr!==null){var t=s_(yc),e=bi.transition,n=Ft;try{if(bi.transition=null,Ft=16>t?16:t,Zr===null)var i=!1;else{if(t=Zr,Zr=null,yc=0,Ct&6)throw Error(Ae(331));var r=Ct;for(Ct|=4,We=t.current;We!==null;){var s=We,o=s.child;if(We.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(We=u;We!==null;){var f=We;switch(f.tag){case 0:case 11:case 15:Ya(8,f,s)}var h=f.child;if(h!==null)h.return=f,We=h;else for(;We!==null;){f=We;var d=f.sibling,m=f.return;if(gx(f),f===u){We=null;break}if(d!==null){d.return=m,We=d;break}We=m}}}var g=s.alternate;if(g!==null){var _=g.child;if(_!==null){g.child=null;do{var v=_.sibling;_.sibling=null,_=v}while(_!==null)}}We=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,We=o;else e:for(;We!==null;){if(s=We,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Ya(9,s,s.return)}var c=s.sibling;if(c!==null){c.return=s.return,We=c;break e}We=s.return}}var p=t.current;for(We=p;We!==null;){o=We;var y=o.child;if(o.subtreeFlags&2064&&y!==null)y.return=o,We=y;else e:for(o=p;We!==null;){if(a=We,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Vc(9,a)}}catch(E){Jt(a,a.return,E)}if(a===o){We=null;break e}var M=a.sibling;if(M!==null){M.return=a.return,We=M;break e}We=a.return}}if(Ct=r,ms(),nr&&typeof nr.onPostCommitFiberRoot=="function")try{nr.onPostCommitFiberRoot(Uc,t)}catch{}i=!0}return i}finally{Ft=n,bi.transition=e}}return!1}function qm(t,e,n){e=Bo(n,e),e=sx(t,e,1),t=is(t,e,1),e=Bn(),t!==null&&(wl(t,1,e),ii(t,e))}function Jt(t,e,n){if(t.tag===3)qm(t,t,n);else for(;e!==null;){if(e.tag===3){qm(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(rs===null||!rs.has(i))){t=Bo(n,t),t=ox(e,t,1),e=is(e,t,1),t=Bn(),e!==null&&(wl(e,1,t),ii(e,t));break}}e=e.return}}function qy(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Bn(),t.pingedLanes|=t.suspendedLanes&n,gn===t&&(wn&n)===n&&(ln===4||ln===3&&(wn&130023424)===wn&&500>en()-e0?Ps(t,0):jp|=n),ii(t,e)}function Ax(t,e){e===0&&(t.mode&1?(e=Ol,Ol<<=1,!(Ol&130023424)&&(Ol=4194304)):e=1);var n=Bn();t=Tr(t,e),t!==null&&(wl(t,e,n),ii(t,n))}function $y(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Ax(t,n)}function Ky(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(Ae(314))}i!==null&&i.delete(e),Ax(t,n)}var bx;bx=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||ti.current)Jn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Jn=!1,Fy(t,e,n);Jn=!!(t.flags&131072)}else Jn=!1,Wt&&e.flags&1048576&&L_(e,dc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Hu(t,e),t=e.pendingProps;var r=Fo(e,Un.current);Lo(e,n),r=qp(null,e,i,t,r,n);var s=$p();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,ni(i)?(s=!0,cc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Gp(e),r.updater=Gc,e.stateNode=r,r._reactInternals=e,rh(e,i,t,n),e=ah(null,e,i,!0,s,n)):(e.tag=0,Wt&&s&&Up(e),kn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Hu(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=Qy(i),t=Ui(i,t),r){case 0:e=oh(null,e,i,t,n);break e;case 1:e=Om(null,e,i,t,n);break e;case 11:e=Um(null,e,i,t,n);break e;case 14:e=Fm(null,e,i,Ui(i.type,t),n);break e}throw Error(Ae(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ui(i,r),oh(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ui(i,r),Om(t,e,i,r,n);case 3:e:{if(cx(e),t===null)throw Error(Ae(387));i=e.pendingProps,s=e.memoizedState,r=s.element,O_(t,e),mc(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Bo(Error(Ae(423)),e),e=zm(t,e,i,n,r);break e}else if(i!==r){r=Bo(Error(Ae(424)),e),e=zm(t,e,i,n,r);break e}else for(fi=ns(e.stateNode.containerInfo.firstChild),pi=e,Wt=!0,Oi=null,n=U_(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Oo(),i===r){e=Ar(t,e,n);break e}kn(t,e,i,n)}e=e.child}return e;case 5:return z_(e),t===null&&th(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Zd(i,r)?o=null:s!==null&&Zd(i,s)&&(e.flags|=32),ux(t,e),kn(t,e,o,n),e.child;case 6:return t===null&&th(e),null;case 13:return fx(t,e,n);case 4:return Vp(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=zo(e,null,i,n):kn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ui(i,r),Um(t,e,i,r,n);case 7:return kn(t,e,e.pendingProps,n),e.child;case 8:return kn(t,e,e.pendingProps.children,n),e.child;case 12:return kn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,zt(hc,i._currentValue),i._currentValue=o,s!==null)if(Wi(s.value,o)){if(s.children===r.children&&!ti.current){e=Ar(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Mr(-1,n&-n),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var f=u.pending;f===null?l.next=l:(l.next=f.next,f.next=l),u.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),nh(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Ae(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),nh(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}kn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Lo(e,n),r=Ri(r),i=i(r),e.flags|=1,kn(t,e,i,n),e.child;case 14:return i=e.type,r=Ui(i,e.pendingProps),r=Ui(i.type,r),Fm(t,e,i,r,n);case 15:return ax(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ui(i,r),Hu(t,e),e.tag=1,ni(i)?(t=!0,cc(e)):t=!1,Lo(e,n),rx(e,i,r),rh(e,i,r,n),ah(null,e,i,!0,t,n);case 19:return dx(t,e,n);case 22:return lx(t,e,n)}throw Error(Ae(156,e.tag))};function Rx(t,e){return t_(t,e)}function Zy(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ti(t,e,n,i){return new Zy(t,e,n,i)}function r0(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Qy(t){if(typeof t=="function")return r0(t)?1:0;if(t!=null){if(t=t.$$typeof,t===wp)return 11;if(t===Ep)return 14}return 2}function os(t,e){var n=t.alternate;return n===null?(n=Ti(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Wu(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")r0(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case go:return Ls(n.children,r,s,e);case Sp:o=8,r|=8;break;case Rd:return t=Ti(12,n,e,r|2),t.elementType=Rd,t.lanes=s,t;case Cd:return t=Ti(13,n,e,r),t.elementType=Cd,t.lanes=s,t;case Pd:return t=Ti(19,n,e,r),t.elementType=Pd,t.lanes=s,t;case zv:return Xc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Fv:o=10;break e;case Ov:o=9;break e;case wp:o=11;break e;case Ep:o=14;break e;case Hr:o=16,i=null;break e}throw Error(Ae(130,t==null?t:typeof t,""))}return e=Ti(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function Ls(t,e,n,i){return t=Ti(7,t,i,e),t.lanes=n,t}function Xc(t,e,n,i){return t=Ti(22,t,i,e),t.elementType=zv,t.lanes=n,t.stateNode={isHidden:!1},t}function Df(t,e,n){return t=Ti(6,t,null,e),t.lanes=n,t}function Nf(t,e,n){return e=Ti(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function Jy(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=pf(0),this.expirationTimes=pf(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=pf(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function s0(t,e,n,i,r,s,o,a,l){return t=new Jy(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Ti(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Gp(s),t}function jy(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:mo,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function Cx(t){if(!t)return cs;t=t._reactInternals;e:{if(Vs(t)!==t||t.tag!==1)throw Error(Ae(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(ni(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Ae(171))}if(t.tag===1){var n=t.type;if(ni(n))return C_(t,n,e)}return e}function Px(t,e,n,i,r,s,o,a,l){return t=s0(n,i,!0,t,r,s,o,a,l),t.context=Cx(null),n=t.current,i=Bn(),r=ss(n),s=Mr(i,r),s.callback=e??null,is(n,s,r),t.current.lanes=r,wl(t,r,i),ii(t,i),t}function Yc(t,e,n,i){var r=e.current,s=Bn(),o=ss(r);return n=Cx(n),e.context===null?e.context=n:e.pendingContext=n,e=Mr(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=is(r,e,o),t!==null&&(Gi(t,r,o,s),zu(t,r,o)),o}function wc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function $m(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function o0(t,e){$m(t,e),(t=t.alternate)&&$m(t,e)}function eS(){return null}var Lx=typeof reportError=="function"?reportError:function(t){console.error(t)};function a0(t){this._internalRoot=t}qc.prototype.render=a0.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(Ae(409));Yc(t,e,null,null)};qc.prototype.unmount=a0.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Os(function(){Yc(null,t,null,null)}),e[Er]=null}};function qc(t){this._internalRoot=t}qc.prototype.unstable_scheduleHydration=function(t){if(t){var e=l_();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Wr.length&&e!==0&&e<Wr[n].priority;n++);Wr.splice(n,0,t),n===0&&c_(t)}};function l0(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function $c(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Km(){}function tS(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=wc(o);s.call(u)}}var o=Px(e,i,t,0,null,!1,!1,"",Km);return t._reactRootContainer=o,t[Er]=o.current,sl(t.nodeType===8?t.parentNode:t),Os(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=wc(l);a.call(u)}}var l=s0(t,0,!1,null,null,!1,!1,"",Km);return t._reactRootContainer=l,t[Er]=l.current,sl(t.nodeType===8?t.parentNode:t),Os(function(){Yc(e,l,n,i)}),l}function Kc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=wc(o);a.call(l)}}Yc(e,o,t,r)}else o=tS(n,e,t,r,i);return wc(o)}o_=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Ia(e.pendingLanes);n!==0&&(bp(e,n|1),ii(e,en()),!(Ct&6)&&(Ho=en()+500,ms()))}break;case 13:Os(function(){var i=Tr(t,1);if(i!==null){var r=Bn();Gi(i,t,1,r)}}),o0(t,1)}};Rp=function(t){if(t.tag===13){var e=Tr(t,134217728);if(e!==null){var n=Bn();Gi(e,t,134217728,n)}o0(t,134217728)}};a_=function(t){if(t.tag===13){var e=ss(t),n=Tr(t,e);if(n!==null){var i=Bn();Gi(n,t,e,i)}o0(t,e)}};l_=function(){return Ft};u_=function(t,e){var n=Ft;try{return Ft=t,e()}finally{Ft=n}};Bd=function(t,e,n){switch(e){case"input":if(Dd(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=kc(i);if(!r)throw Error(Ae(90));Bv(i),Dd(i,r)}}}break;case"textarea":Gv(t,n);break;case"select":e=n.value,e!=null&&bo(t,!!n.multiple,e,!1)}};Kv=t0;Zv=Os;var nS={usingClientEntryPoint:!1,Events:[Tl,Mo,kc,qv,$v,t0]},ma={findFiberByHostInstance:bs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},iS={bundleType:ma.bundleType,version:ma.version,rendererPackageName:ma.rendererPackageName,rendererConfig:ma.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Cr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=jv(t),t===null?null:t.stateNode},findFiberByHostInstance:ma.findFiberByHostInstance||eS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var $l=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!$l.isDisabled&&$l.supportsFiber)try{Uc=$l.inject(iS),nr=$l}catch{}}vi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=nS;vi.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!l0(e))throw Error(Ae(200));return jy(t,e,null,n)};vi.createRoot=function(t,e){if(!l0(t))throw Error(Ae(299));var n=!1,i="",r=Lx;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=s0(t,1,!1,null,null,n,!1,i,r),t[Er]=e.current,sl(t.nodeType===8?t.parentNode:t),new a0(e)};vi.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(Ae(188)):(t=Object.keys(t).join(","),Error(Ae(268,t)));return t=jv(e),t=t===null?null:t.stateNode,t};vi.flushSync=function(t){return Os(t)};vi.hydrate=function(t,e,n){if(!$c(e))throw Error(Ae(200));return Kc(null,t,e,!0,n)};vi.hydrateRoot=function(t,e,n){if(!l0(t))throw Error(Ae(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=Lx;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=Px(e,null,t,1,n??null,r,!1,s,o),t[Er]=e.current,sl(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new qc(e)};vi.render=function(t,e,n){if(!$c(e))throw Error(Ae(200));return Kc(null,t,e,!1,n)};vi.unmountComponentAtNode=function(t){if(!$c(t))throw Error(Ae(40));return t._reactRootContainer?(Os(function(){Kc(null,null,t,!1,function(){t._reactRootContainer=null,t[Er]=null})}),!0):!1};vi.unstable_batchedUpdates=t0;vi.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!$c(n))throw Error(Ae(200));if(t==null||t._reactInternals===void 0)throw Error(Ae(38));return Kc(t,e,n,!1,i)};vi.version="18.3.1-next-f1338f8080-20240426";function Ix(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ix)}catch(t){console.error(t)}}Ix(),Iv.exports=vi;var rS=Iv.exports,Dx,Zm=rS;Dx=Zm.createRoot,Zm.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const u0="187",sS=0,Qm=1,oS=2,Xu=1,Nx=2,Na=3,zs=0,Dn=1,Zn=2,Is=0,Ka=1,Ec=2,Jm=3,jm=4,aS=5,ho=100,lS=101,uS=102,cS=103,fS=104,dS=200,hS=201,pS=202,mS=203,Ux=204,Fx=205,gS=206,vS=207,_S=208,xS=209,MS=210,yS=211,SS=212,wS=213,ES=214,xh=0,Mh=1,yh=2,pl=3,Sh=4,wh=5,Eh=6,Th=7,Zc=0,TS=1,AS=2,yr=0,c0=1,f0=2,d0=3,Qc=4,h0=5,p0=6,m0=7,Ox=300,Go=301,ml=302,Uf=303,Ff=304,gl=1e3,_r=1001,Ah=1002,yn=1003,bS=1004,Kl=1005,jn=1006,Of=1007,Qr=1008,ci=1009,zx=1010,kx=1011,vl=1012,g0=1013,rr=1014,ki=1015,Hn=1016,v0=1017,_0=1018,Vo=1020,Bx=35902,Hx=35899,Gx=1021,Vx=1022,er=1023,fs=1026,Jr=1027,x0=1028,M0=1029,ks=1030,y0=1031,S0=1033,Yu=33776,qu=33777,$u=33778,Ku=33779,bh=35840,Rh=35841,Ch=35842,Ph=35843,Lh=36196,Ih=37492,Dh=37496,Nh=37488,Uh=37489,Tc=37490,Fh=37491,Oh=37808,zh=37809,kh=37810,Bh=37811,Hh=37812,Gh=37813,Vh=37814,Wh=37815,Xh=37816,Yh=37817,qh=37818,$h=37819,Kh=37820,Zh=37821,Qh=36492,Jh=36494,jh=36495,ep=36283,tp=36284,Ac=36285,np=36286,RS=3200,Wo=0,CS=1,Yr="",qt="srgb",bc="srgb-linear",Rc="linear",Dt="srgb",zf=7680,PS=519,LS=512,IS=513,DS=514,Wx=515,NS=516,US=517,Xx=518,Yx=519,FS=35044,OS=35048,eg="300 es",Bi=2e3,_l=2001;function zS(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Cc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function kS(){const t=Cc("canvas");return t.style.display="block",t}const tg={};function ng(...t){const e="THREE."+t.shift();console.log(e,...t)}function qx(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function st(...t){t=qx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function Lt(...t){t=qx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Zu(...t){const e=t.join(" ");e in tg||(tg[e]=!0,st(...t))}function BS(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const HS={[xh]:xh,[yh]:Eh,[Sh]:Sh,[pl]:wh,[Mh]:Mh,[Eh]:yh,[Th]:Th,[wh]:pl};class Ws{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kf=Math.PI/180,ip=180/Math.PI;function bl(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rn[t&255]+Rn[t>>8&255]+Rn[t>>16&255]+Rn[t>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[n&63|128]+Rn[n>>8&255]+"-"+Rn[n>>16&255]+Rn[n>>24&255]+Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]).toLowerCase()}function wt(t,e,n){return Math.max(e,Math.min(n,t))}function GS(t,e){return(t%e+e)%e}function Bf(t,e,n){return(1-n)*t+n*e}function VS(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function w0(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function WS(t,e){if(e.constructor===Float32Array)return t;const n=w0(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function XS(t,e){if(e.constructor===Float32Array)return t;const n=w0(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const O0=class O0{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=wt(this.x,e.x,n.x),this.y=wt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=wt(this.x,e,n),this.y=wt(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(wt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};O0.prototype.isVector2=!0;let Ke=O0;class Pi{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],u=i[r+1],f=i[r+2],h=i[r+3],d=s[o+0],m=s[o+1],g=s[o+2],_=s[o+3];if(h!==_||l!==d||u!==m||f!==g){let v=l*d+u*m+f*g+h*_;v<0&&(d=-d,m=-m,g=-g,_=-_,v=-v);let c=1-a;if(v<.9995){const p=Math.acos(v),y=Math.sin(p);c=Math.sin(c*p)/y,a=Math.sin(a*p)/y,l=l*c+d*a,u=u*c+m*a,f=f*c+g*a,h=h*c+_*a}else{l=l*c+d*a,u=u*c+m*a,f=f*c+g*a,h=h*c+_*a;const p=1/Math.sqrt(l*l+u*u+f*f+h*h);l*=p,u*=p,f*=p,h*=p}}e[n]=l,e[n+1]=u,e[n+2]=f,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],f=i[r+3],h=s[o],d=s[o+1],m=s[o+2],g=s[o+3];return e[n]=a*g+f*h+l*m-u*d,e[n+1]=l*g+f*d+u*h-a*m,e[n+2]=u*g+f*m+a*d-l*h,e[n+3]=f*g-a*h-l*d-u*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),f=a(r/2),h=a(s/2),d=l(i/2),m=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*f*h+u*m*g,this._y=u*m*h-d*f*g,this._z=u*f*g+d*m*h,this._w=u*f*h-d*m*g;break;case"YXZ":this._x=d*f*h+u*m*g,this._y=u*m*h-d*f*g,this._z=u*f*g-d*m*h,this._w=u*f*h+d*m*g;break;case"ZXY":this._x=d*f*h-u*m*g,this._y=u*m*h+d*f*g,this._z=u*f*g+d*m*h,this._w=u*f*h-d*m*g;break;case"ZYX":this._x=d*f*h-u*m*g,this._y=u*m*h+d*f*g,this._z=u*f*g-d*m*h,this._w=u*f*h+d*m*g;break;case"YZX":this._x=d*f*h+u*m*g,this._y=u*m*h+d*f*g,this._z=u*f*g-d*m*h,this._w=u*f*h-d*m*g;break;case"XZY":this._x=d*f*h-u*m*g,this._y=u*m*h-d*f*g,this._z=u*f*g+d*m*h,this._w=u*f*h+d*m*g;break;default:st("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],u=n[2],f=n[6],h=n[10],d=i+a+h;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(f-l)*m,this._y=(s-u)*m,this._z=(o-r)*m}else if(i>a&&i>h){const m=2*Math.sqrt(1+i-a-h);this._w=(f-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+u)/m}else if(a>h){const m=2*Math.sqrt(1+a-i-h);this._w=(s-u)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+f)/m}else{const m=2*Math.sqrt(1+h-i-a);this._w=(o-r)/m,this._x=(s+u)/m,this._y=(l+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,u=n._z,f=n._w;return this._x=i*f+o*a+r*u-s*l,this._y=r*f+o*l+s*a-i*u,this._z=s*f+o*u+i*l-r*a,this._w=o*f-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-n;if(a<.9995){const u=Math.acos(a),f=Math.sin(u);l=Math.sin(l*u)/f,n=Math.sin(n*u)/f,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const z0=class z0{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(ig.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(ig.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),f=2*(a*n-s*r),h=2*(s*i-o*n);return this.x=n+l*u+o*h-a*f,this.y=i+l*f+a*u-s*h,this.z=r+l*h+s*f-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=wt(this.x,e.x,n.x),this.y=wt(this.y,e.y,n.y),this.z=wt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=wt(this.x,e,n),this.y=wt(this.y,e,n),this.z=wt(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(wt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Hf.copy(this).projectOnVector(e),this.sub(Hf)}reflect(e){return this.sub(Hf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};z0.prototype.isVector3=!0;let z=z0;const Hf=new z,ig=new Pi,k0=class k0{constructor(e,n,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u)}set(e,n,i,r,s,o,a,l,u){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=n,f[4]=s,f[5]=l,f[6]=i,f[7]=o,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],f=i[4],h=i[7],d=i[2],m=i[5],g=i[8],_=r[0],v=r[3],c=r[6],p=r[1],y=r[4],M=r[7],E=r[2],w=r[5],x=r[8];return s[0]=o*_+a*p+l*E,s[3]=o*v+a*y+l*w,s[6]=o*c+a*M+l*x,s[1]=u*_+f*p+h*E,s[4]=u*v+f*y+h*w,s[7]=u*c+f*M+h*x,s[2]=d*_+m*p+g*E,s[5]=d*v+m*y+g*w,s[8]=d*c+m*M+g*x,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],f=e[8];return n*o*f-n*a*u-i*s*f+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],f=e[8],h=f*o-a*u,d=a*l-f*s,m=u*s-o*l,g=n*h+i*d+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(r*u-f*i)*_,e[2]=(a*i-r*o)*_,e[3]=d*_,e[4]=(f*n-r*l)*_,e[5]=(r*s-a*n)*_,e[6]=m*_,e[7]=(i*l-u*n)*_,e[8]=(o*n-i*s)*_,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+n,0,0,1),this}scale(e,n){return Zu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gf.makeScale(e,n)),this}rotate(e){return Zu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gf.makeRotation(-e)),this}translate(e,n){return Zu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gf.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};k0.prototype.isMatrix3=!0;let ut=k0;const Gf=new ut,rg=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sg=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function YS(){const t={enabled:!0,workingColorSpace:bc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Dt&&(r.r=Sr(r.r),r.g=Sr(r.g),r.b=Sr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Dt&&(r.r=Do(r.r),r.g=Do(r.g),r.b=Do(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Yr?Rc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[bc]:{primaries:e,whitePoint:i,transfer:Rc,toXYZ:rg,fromXYZ:sg,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:i,transfer:Dt,toXYZ:rg,fromXYZ:sg,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),t}const St=YS();function Sr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Do(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let $s;class qS{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{$s===void 0&&($s=Cc("canvas")),$s.width=e.width,$s.height=e.height;const r=$s.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=$s}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Cc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Sr(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Sr(n[i]/255)*255):n[i]=Sr(n[i]);return{data:n,width:e.width,height:e.height}}else return st("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $S=0;class E0{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$S++}),this.uuid=bl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Vf(r[o].image)):s.push(Vf(r[o]))}else s=Vf(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Vf(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?qS.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(st("Texture: Unable to serialize Texture."),{})}let KS=0;const Wf=new z;class Nn extends Ws{constructor(e=Nn.DEFAULT_IMAGE,n=Nn.DEFAULT_MAPPING,i=_r,r=_r,s=jn,o=Qr,a=er,l=ci,u=Nn.DEFAULT_ANISOTROPY,f=Yr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:KS++}),this.uuid=bl(),this.name="",this.source=new E0(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wf).x}get height(){return this.source.getSize(Wf).y}get depth(){return this.source.getSize(Wf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){st(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){st(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ox)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gl:e.x=e.x-Math.floor(e.x);break;case _r:e.x=e.x<0?0:1;break;case Ah:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gl:e.y=e.y-Math.floor(e.y);break;case _r:e.y=e.y<0?0:1;break;case Ah:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=Ox;Nn.DEFAULT_ANISOTROPY=1;const B0=class B0{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,u=l[0],f=l[4],h=l[8],d=l[1],m=l[5],g=l[9],_=l[2],v=l[6],c=l[10];if(Math.abs(f-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-v)<.01){if(Math.abs(f+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+v)<.1&&Math.abs(u+m+c-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const y=(u+1)/2,M=(m+1)/2,E=(c+1)/2,w=(f+d)/4,x=(h+_)/4,S=(g+v)/4;return y>M&&y>E?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=w/i,s=x/i):M>E?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=w/r,s=S/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=x/s,r=S/s),this.set(i,r,s,n),this}let p=Math.sqrt((v-g)*(v-g)+(h-_)*(h-_)+(d-f)*(d-f));return Math.abs(p)<.001&&(p=1),this.x=(v-g)/p,this.y=(h-_)/p,this.z=(d-f)/p,this.w=Math.acos((u+m+c-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=wt(this.x,e.x,n.x),this.y=wt(this.y,e.y,n.y),this.z=wt(this.z,e.z,n.z),this.w=wt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=wt(this.x,e,n),this.y=wt(this.y,e,n),this.z=wt(this.z,e,n),this.w=wt(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(wt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};B0.prototype.isVector4=!0;let $t=B0;class ZS extends Ws{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new $t(0,0,e,n),this.scissorTest=!1,this.viewport=new $t(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Nn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:jn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new E0(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gn extends ZS{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class $x extends Nn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=yn,this.minFilter=yn,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class QS extends Nn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=yn,this.minFilter=yn,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Dc=class Dc{constructor(e,n,i,r,s,o,a,l,u,f,h,d,m,g,_,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u,f,h,d,m,g,_,v)}set(e,n,i,r,s,o,a,l,u,f,h,d,m,g,_,v){const c=this.elements;return c[0]=e,c[4]=n,c[8]=i,c[12]=r,c[1]=s,c[5]=o,c[9]=a,c[13]=l,c[2]=u,c[6]=f,c[10]=h,c[14]=d,c[3]=m,c[7]=g,c[11]=_,c[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dc().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Ks.setFromMatrixColumn(e,0).length(),s=1/Ks.setFromMatrixColumn(e,1).length(),o=1/Ks.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),f=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=o*f,m=o*h,g=a*f,_=a*h;n[0]=l*f,n[4]=-l*h,n[8]=u,n[1]=m+g*u,n[5]=d-_*u,n[9]=-a*l,n[2]=_-d*u,n[6]=g+m*u,n[10]=o*l}else if(e.order==="YXZ"){const d=l*f,m=l*h,g=u*f,_=u*h;n[0]=d+_*a,n[4]=g*a-m,n[8]=o*u,n[1]=o*h,n[5]=o*f,n[9]=-a,n[2]=m*a-g,n[6]=_+d*a,n[10]=o*l}else if(e.order==="ZXY"){const d=l*f,m=l*h,g=u*f,_=u*h;n[0]=d-_*a,n[4]=-o*h,n[8]=g+m*a,n[1]=m+g*a,n[5]=o*f,n[9]=_-d*a,n[2]=-o*u,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const d=o*f,m=o*h,g=a*f,_=a*h;n[0]=l*f,n[4]=g*u-m,n[8]=d*u+_,n[1]=l*h,n[5]=_*u+d,n[9]=m*u-g,n[2]=-u,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const d=o*l,m=o*u,g=a*l,_=a*u;n[0]=l*f,n[4]=_-d*h,n[8]=g*h+m,n[1]=h,n[5]=o*f,n[9]=-a*f,n[2]=-u*f,n[6]=m*h+g,n[10]=d-_*h}else if(e.order==="XZY"){const d=o*l,m=o*u,g=a*l,_=a*u;n[0]=l*f,n[4]=-h,n[8]=u*f,n[1]=d*h+_,n[5]=o*f,n[9]=m*h-g,n[2]=g*h-m,n[6]=a*f,n[10]=_*h+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(JS,e,jS)}lookAt(e,n,i){const r=this.elements;return oi.subVectors(e,n),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Nr.crossVectors(i,oi),Nr.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Nr.crossVectors(i,oi)),Nr.normalize(),Zl.crossVectors(oi,Nr),r[0]=Nr.x,r[4]=Zl.x,r[8]=oi.x,r[1]=Nr.y,r[5]=Zl.y,r[9]=oi.y,r[2]=Nr.z,r[6]=Zl.z,r[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],f=i[1],h=i[5],d=i[9],m=i[13],g=i[2],_=i[6],v=i[10],c=i[14],p=i[3],y=i[7],M=i[11],E=i[15],w=r[0],x=r[4],S=r[8],L=r[12],A=r[1],C=r[5],D=r[9],N=r[13],P=r[2],V=r[6],J=r[10],G=r[14],W=r[3],k=r[7],F=r[11],q=r[15];return s[0]=o*w+a*A+l*P+u*W,s[4]=o*x+a*C+l*V+u*k,s[8]=o*S+a*D+l*J+u*F,s[12]=o*L+a*N+l*G+u*q,s[1]=f*w+h*A+d*P+m*W,s[5]=f*x+h*C+d*V+m*k,s[9]=f*S+h*D+d*J+m*F,s[13]=f*L+h*N+d*G+m*q,s[2]=g*w+_*A+v*P+c*W,s[6]=g*x+_*C+v*V+c*k,s[10]=g*S+_*D+v*J+c*F,s[14]=g*L+_*N+v*G+c*q,s[3]=p*w+y*A+M*P+E*W,s[7]=p*x+y*C+M*V+E*k,s[11]=p*S+y*D+M*J+E*F,s[15]=p*L+y*N+M*G+E*q,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],f=e[2],h=e[6],d=e[10],m=e[14],g=e[3],_=e[7],v=e[11],c=e[15],p=l*m-u*d,y=a*m-u*h,M=a*d-l*h,E=o*m-u*f,w=o*d-l*f,x=o*h-a*f;return n*(_*p-v*y+c*M)-i*(g*p-v*E+c*w)+r*(g*y-_*E+c*x)-s*(g*M-_*w+v*x)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],f=e[10];return n*(o*f-a*u)-i*(s*f-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],f=e[8],h=e[9],d=e[10],m=e[11],g=e[12],_=e[13],v=e[14],c=e[15],p=n*a-i*o,y=n*l-r*o,M=n*u-s*o,E=i*l-r*a,w=i*u-s*a,x=r*u-s*l,S=f*_-h*g,L=f*v-d*g,A=f*c-m*g,C=h*v-d*_,D=h*c-m*_,N=d*c-m*v,P=p*N-y*D+M*C+E*A-w*L+x*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/P;return e[0]=(a*N-l*D+u*C)*V,e[1]=(r*D-i*N-s*C)*V,e[2]=(_*x-v*w+c*E)*V,e[3]=(d*w-h*x-m*E)*V,e[4]=(l*A-o*N-u*L)*V,e[5]=(n*N-r*A+s*L)*V,e[6]=(v*M-g*x-c*y)*V,e[7]=(f*x-d*M+m*y)*V,e[8]=(o*D-a*A+u*S)*V,e[9]=(i*A-n*D-s*S)*V,e[10]=(g*w-_*M+c*p)*V,e[11]=(h*M-f*w-m*p)*V,e[12]=(a*L-o*C-l*S)*V,e[13]=(n*C-i*L+r*S)*V,e[14]=(_*y-g*E-v*p)*V,e[15]=(f*E-h*y+d*p)*V,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,f=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,f*a+i,f*l-r*o,0,u*l-r*a,f*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,u=s+s,f=o+o,h=a+a,d=s*u,m=s*f,g=s*h,_=o*f,v=o*h,c=a*h,p=l*u,y=l*f,M=l*h,E=i.x,w=i.y,x=i.z;return r[0]=(1-(_+c))*E,r[1]=(m+M)*E,r[2]=(g-y)*E,r[3]=0,r[4]=(m-M)*w,r[5]=(1-(d+c))*w,r[6]=(v+p)*w,r[7]=0,r[8]=(g+y)*x,r[9]=(v-p)*x,r[10]=(1-(d+_))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let o=Ks.set(r[0],r[1],r[2]).length();const a=Ks.set(r[4],r[5],r[6]).length(),l=Ks.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Ii.copy(this);const u=1/o,f=1/a,h=1/l;return Ii.elements[0]*=u,Ii.elements[1]*=u,Ii.elements[2]*=u,Ii.elements[4]*=f,Ii.elements[5]*=f,Ii.elements[6]*=f,Ii.elements[8]*=h,Ii.elements[9]*=h,Ii.elements[10]*=h,n.setFromRotationMatrix(Ii),i.x=o,i.y=a,i.z=l,this}makePerspective(e,n,i,r,s,o,a=Bi,l=!1){const u=this.elements,f=2*s/(n-e),h=2*s/(i-r),d=(n+e)/(n-e),m=(i+r)/(i-r);let g,_;if(l)g=s/(o-s),_=o*s/(o-s);else if(a===Bi)g=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===_l)g=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=f,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=m,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Bi,l=!1){const u=this.elements,f=2/(n-e),h=2/(i-r),d=-(n+e)/(n-e),m=-(i+r)/(i-r);let g,_;if(l)g=1/(o-s),_=o/(o-s);else if(a===Bi)g=-2/(o-s),_=-(o+s)/(o-s);else if(a===_l)g=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=f,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=m,u[2]=0,u[6]=0,u[10]=g,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Dc.prototype.isMatrix4=!0;let Nt=Dc;const Ks=new z,Ii=new Nt,JS=new z(0,0,0),jS=new z(1,1,1),Nr=new z,Zl=new z,oi=new z,og=new Nt,ag=new Pi;class Xi{constructor(e=0,n=0,i=0,r=Xi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],f=r[9],h=r[2],d=r[6],m=r[10];switch(n){case"XYZ":this._y=Math.asin(wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-wt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,m),this._y=0);break;default:st("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return og.makeRotationFromQuaternion(e),this.setFromRotationMatrix(og,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return ag.setFromEuler(this),this.setFromQuaternion(ag,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xi.DEFAULT_ORDER="XYZ";class Kx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ew=0;const lg=new z,Zs=new Pi,ar=new Nt,Ql=new z,ga=new z,tw=new z,nw=new Pi,ug=new z(1,0,0),cg=new z(0,1,0),fg=new z(0,0,1),dg={type:"added"},iw={type:"removed"},Qs={type:"childadded",child:null},Xf={type:"childremoved",child:null};class un extends Ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ew++}),this.uuid=bl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=un.DEFAULT_UP.clone();const e=new z,n=new Xi,i=new Pi,r=new z(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Nt},normalMatrix:{value:new ut}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=un.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Zs.setFromAxisAngle(e,n),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,n){return Zs.setFromAxisAngle(e,n),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(ug,e)}rotateY(e){return this.rotateOnAxis(cg,e)}rotateZ(e){return this.rotateOnAxis(fg,e)}translateOnAxis(e,n){return lg.copy(e).applyQuaternion(this.quaternion),this.position.add(lg.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(ug,e)}translateY(e){return this.translateOnAxis(cg,e)}translateZ(e){return this.translateOnAxis(fg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ar.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Ql.copy(e):Ql.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ar.lookAt(ga,Ql,this.up):ar.lookAt(Ql,ga,this.up),this.quaternion.setFromRotationMatrix(ar),r&&(ar.extractRotation(r.matrixWorld),Zs.setFromRotationMatrix(ar),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dg),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null):Lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(iw),Xf.child=e,this.dispatchEvent(Xf),Xf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ar.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ar.multiply(e.parent.matrixWorld)),e.applyMatrix4(ar),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dg),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,e,tw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,nw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,f=l.length;u<f;u++){const h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),f=o(e.images),h=o(e.shapes),d=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const u in a){const f=a[u];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}un.DEFAULT_UP=new z(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class It extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}}const rw={type:"move"};class Yf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const _ of e.hand.values()){const v=n.getJointPose(_,i),c=this._getHandJoint(u,_);v!==null&&(c.matrix.fromArray(v.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=v.radius),c.visible=v!==null}const f=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=f.position.distanceTo(h.position),m=.02,g=.005;u.inputState.pinching&&d>m+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=m-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rw)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new It;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const Zx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ur={h:0,s:0,l:0},Jl={h:0,s:0,l:0};function qf(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class He{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=St.workingColorSpace){return this.r=e,this.g=n,this.b=i,St.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=St.workingColorSpace){if(e=GS(e,1),n=wt(n,0,1),i=wt(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=qf(o,s,e+1/3),this.g=qf(o,s,e),this.b=qf(o,s,e-1/3)}return St.colorSpaceToWorking(this,r),this}setStyle(e,n=qt){function i(s){s!==void 0&&parseFloat(s)<1&&st("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:st("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);st("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=qt){const i=Zx[e.toLowerCase()];return i!==void 0?this.setHex(i,n):st("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}copyLinearToSRGB(e){return this.r=Do(e.r),this.g=Do(e.g),this.b=Do(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return St.workingToColorSpace(Cn.copy(this),e),Math.round(wt(Cn.r*255,0,255))*65536+Math.round(wt(Cn.g*255,0,255))*256+Math.round(wt(Cn.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=St.workingColorSpace){St.workingToColorSpace(Cn.copy(this),n);const i=Cn.r,r=Cn.g,s=Cn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const f=(a+o)/2;if(a===o)l=0,u=0;else{const h=o-a;switch(u=f<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=f,e}getRGB(e,n=St.workingColorSpace){return St.workingToColorSpace(Cn.copy(this),n),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=qt){St.workingToColorSpace(Cn.copy(this),e);const n=Cn.r,i=Cn.g,r=Cn.b;return e!==qt?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Ur),this.setHSL(Ur.h+e,Ur.s+n,Ur.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Ur),e.getHSL(Jl);const i=Bf(Ur.h,Jl.h,n),r=Bf(Ur.s,Jl.s,n),s=Bf(Ur.l,Jl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Cn=new He;He.NAMES=Zx;class T0{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=n}clone(){return new T0(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class A0 extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xi,this.environmentIntensity=1,this.environmentRotation=new Xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Di=new z,lr=new z,$f=new z,ur=new z,Js=new z,js=new z,hg=new z,Kf=new z,Zf=new z,Qf=new z,Jf=new $t,jf=new $t,ed=new $t;class zi{constructor(e=new z,n=new z,i=new z){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Di.subVectors(e,n),r.cross(Di);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Di.subVectors(r,n),lr.subVectors(i,n),$f.subVectors(e,n);const o=Di.dot(Di),a=Di.dot(lr),l=Di.dot($f),u=lr.dot(lr),f=lr.dot($f),h=o*u-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,m=(u*l-a*f)*d,g=(o*f-a*l)*d;return s.set(1-m-g,g,m)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,ur)===null?!1:ur.x>=0&&ur.y>=0&&ur.x+ur.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,ur)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ur.x),l.addScaledVector(o,ur.y),l.addScaledVector(a,ur.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return Jf.setScalar(0),jf.setScalar(0),ed.setScalar(0),Jf.fromBufferAttribute(e,n),jf.fromBufferAttribute(e,i),ed.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Jf,s.x),o.addScaledVector(jf,s.y),o.addScaledVector(ed,s.z),o}static isFrontFacing(e,n,i,r){return Di.subVectors(i,n),lr.subVectors(e,n),Di.cross(lr).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Di.subVectors(this.c,this.b),lr.subVectors(this.a,this.b),Di.cross(lr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return zi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return zi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return zi.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return zi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return zi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;Js.subVectors(r,i),js.subVectors(s,i),Kf.subVectors(e,i);const l=Js.dot(Kf),u=js.dot(Kf);if(l<=0&&u<=0)return n.copy(i);Zf.subVectors(e,r);const f=Js.dot(Zf),h=js.dot(Zf);if(f>=0&&h<=f)return n.copy(r);const d=l*h-f*u;if(d<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),n.copy(i).addScaledVector(Js,o);Qf.subVectors(e,s);const m=Js.dot(Qf),g=js.dot(Qf);if(g>=0&&m<=g)return n.copy(s);const _=m*u-l*g;if(_<=0&&u>=0&&g<=0)return a=u/(u-g),n.copy(i).addScaledVector(js,a);const v=f*g-m*h;if(v<=0&&h-f>=0&&m-g>=0)return hg.subVectors(s,r),a=(h-f)/(h-f+(m-g)),n.copy(r).addScaledVector(hg,a);const c=1/(v+_+d);return o=_*c,a=d*c,n.copy(i).addScaledVector(Js,o).addScaledVector(js,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class gs{constructor(e=new z(1/0,1/0,1/0),n=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Ni.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Ni.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Ni.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ni):Ni.fromBufferAttribute(s,o),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jl.copy(i.boundingBox)),jl.applyMatrix4(e.matrixWorld),this.union(jl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(va),eu.subVectors(this.max,va),eo.subVectors(e.a,va),to.subVectors(e.b,va),no.subVectors(e.c,va),Fr.subVectors(to,eo),Or.subVectors(no,to),vs.subVectors(eo,no);let n=[0,-Fr.z,Fr.y,0,-Or.z,Or.y,0,-vs.z,vs.y,Fr.z,0,-Fr.x,Or.z,0,-Or.x,vs.z,0,-vs.x,-Fr.y,Fr.x,0,-Or.y,Or.x,0,-vs.y,vs.x,0];return!td(n,eo,to,no,eu)||(n=[1,0,0,0,1,0,0,0,1],!td(n,eo,to,no,eu))?!1:(tu.crossVectors(Fr,Or),n=[tu.x,tu.y,tu.z],td(n,eo,to,no,eu))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const cr=[new z,new z,new z,new z,new z,new z,new z,new z],Ni=new z,jl=new gs,eo=new z,to=new z,no=new z,Fr=new z,Or=new z,vs=new z,va=new z,eu=new z,tu=new z,_s=new z;function td(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){_s.fromArray(t,s);const a=r.x*Math.abs(_s.x)+r.y*Math.abs(_s.y)+r.z*Math.abs(_s.z),l=e.dot(_s),u=n.dot(_s),f=i.dot(_s);if(Math.max(-Math.max(l,u,f),Math.min(l,u,f))>a)return!1}return!0}const nn=new z,nu=new Ke;let sw=0;class cn extends Ws{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sw++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=FS,this.updateRanges=[],this.gpuType=ki,this.version=0,this._normalizationScale=e!==void 0?w0(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)nu.fromBufferAttribute(this,n),nu.applyMatrix3(e),this.setXY(n,nu.x,nu.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)nn.fromBufferAttribute(this,n),nn.applyMatrix3(e),this.setXYZ(n,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)nn.fromBufferAttribute(this,n),nn.applyMatrix4(e),this.setXYZ(n,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)nn.fromBufferAttribute(this,n),nn.applyNormalMatrix(e),this.setXYZ(n,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)nn.fromBufferAttribute(this,n),nn.transformDirection(e),this.setXYZ(n,nn.x,nn.y,nn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):WS(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):XS(e,this.array)}}class Qx extends cn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Jx extends cn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class At extends cn{constructor(e,n,i){super(new Float32Array(e),n,i)}}const ow=new gs,_a=new z,nd=new z;class Xs{constructor(e=new z,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):ow.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_a.subVectors(e,this.center);const n=_a.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(_a,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_a.copy(e.center).add(nd)),this.expandByPoint(_a.copy(e.center).sub(nd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let aw=0;const yi=new Nt,id=new un,io=new z,ai=new gs,xa=new gs,pn=new z;class tn extends Ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:aw++}),this.uuid=bl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zS(e)?Jx:Qx)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ut().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,n,i){return yi.makeTranslation(e,n,i),this.applyMatrix4(yi),this}scale(e,n,i){return yi.makeScale(e,n,i),this.applyMatrix4(yi),this}lookAt(e){return id.lookAt(e),id.updateMatrix(),this.applyMatrix4(id.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(io).negate(),this.translate(io.x,io.y,io.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new At(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&st("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gs);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];ai.setFromBufferAttribute(s),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xs);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const i=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];xa.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(ai.min,xa.min),ai.expandByPoint(pn),pn.addVectors(ai.max,xa.max),ai.expandByPoint(pn)):(ai.expandByPoint(xa.min),ai.expandByPoint(xa.max))}ai.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)pn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(pn));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let u=0,f=a.count;u<f;u++)pn.fromBufferAttribute(a,u),l&&(io.fromBufferAttribute(e,u),pn.add(io)),r=Math.max(r,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new cn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new z,l[L]=new z;const f=new z,h=new z,d=new z,m=new Ke,g=new Ke,_=new Ke,v=new z,c=new z;function p(L,A,C){u[L]=u[A]=u[C]=1,f.fromBufferAttribute(i,L),h.fromBufferAttribute(i,A),d.fromBufferAttribute(i,C),m.fromBufferAttribute(s,L),g.fromBufferAttribute(s,A),_.fromBufferAttribute(s,C),h.sub(f),d.sub(f),g.sub(m),_.sub(m);const D=1/(g.x*_.y-_.x*g.y);isFinite(D)&&(v.copy(h).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(D),c.copy(d).multiplyScalar(g.x).addScaledVector(h,-_.x).multiplyScalar(D),a[L].add(v),a[A].add(v),a[C].add(v),l[L].add(c),l[A].add(c),l[C].add(c))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,A=y.length;L<A;++L){const C=y[L],D=C.start,N=C.count;for(let P=D,V=D+N;P<V;P+=3)p(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const M=new z,E=new z,w=new z,x=new z;function S(L){w.fromBufferAttribute(r,L),x.copy(w);const A=a[L];M.copy(A),M.sub(w.multiplyScalar(w.dot(A))).normalize(),E.crossVectors(x,A);const D=E.dot(l[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,D)}for(let L=0,A=i.count;L<A;++L)u[L]&&S(L);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new cn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);const r=new z,s=new z,o=new z,a=new z,l=new z,u=new z,f=new z,h=new z;if(e)for(let d=0,m=e.count;d<m;d+=3){const g=e.getX(d+0),_=e.getX(d+1),v=e.getX(d+2);r.fromBufferAttribute(n,g),s.fromBufferAttribute(n,_),o.fromBufferAttribute(n,v),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),u.fromBufferAttribute(i,v),a.add(f),l.add(f),u.add(f),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(v,u.x,u.y,u.z)}else for(let d=0,m=n.count;d<m;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)pn.fromBufferAttribute(e,n),pn.normalize(),e.setXYZ(n,pn.x,pn.y,pn.z)}toNonIndexed(){function e(a,l){const u=a.array,f=a.itemSize,h=a.normalized,d=new u.constructor(l.length*f);let m=0,g=0;for(let _=0,v=l.length;_<v;_++){a.isInterleavedBufferAttribute?m=l[_]*a.data.stride+a.offset:m=l[_]*f;for(let c=0;c<f;c++)d[g++]=u[m++]}return new cn(d,f,h)}if(this.index===null)return st("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new tn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);n.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let f=0,h=u.length;f<h;f++){const d=u[f],m=e(d,i);l.push(m)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],f=[];for(let h=0,d=u.length;h<d;h++){const m=u[h];f.push(m.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const f=r[u];this.setAttribute(u,f.clone(n))}const s=e.morphAttributes;for(const u in s){const f=[],h=s[u];for(let d=0,m=h.length;d<m;d++)f.push(h[d].clone(n));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,f=o.length;u<f;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rd=new z,lw=new z,uw=new ut;class Vr{constructor(e=new z(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=rd.subVectors(i,n).cross(lw.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(rd),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||uw.getNormalMatrix(e),r=this.coplanarPoint(rd).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let cw=0;class sr extends Ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cw++}),this.uuid=bl(),this.name="",this.type="Material",this.blending=Ka,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ux,this.blendDst=Fx,this.blendEquation=ho,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=pl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=PS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zf,this.stencilZFail=zf,this.stencilZPass=zf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){st(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){st(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Vr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ke().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const fr=new z,sd=new z,iu=new z,ru=new z;class b0{constructor(e=new z,n=new z(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fr)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=fr.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(fr.copy(this.origin).addScaledVector(this.direction,n),fr.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){sd.copy(e).add(n).multiplyScalar(.5),iu.copy(n).sub(e).normalize(),ru.copy(this.origin).sub(sd);const s=e.distanceTo(n)*.5,o=-this.direction.dot(iu),a=ru.dot(this.direction),l=-ru.dot(iu),u=ru.lengthSq(),f=Math.abs(1-o*o);let h,d,m,g;if(f>0)if(h=o*l-a,d=o*a-l,g=s*f,h>=0)if(d>=-g)if(d<=g){const _=1/f;h*=_,d*=_,m=h*(h+o*d+2*a)+d*(o*h+d+2*l)+u}else d=s,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+u;else d=-s,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+u;else d<=-g?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),m=-h*h+d*(d+2*l)+u):d<=g?(h=0,d=Math.min(Math.max(-s,-l),s),m=d*(d+2*l)+u):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),m=-h*h+d*(d+2*l)+u);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(sd).addScaledVector(iu,d),m}intersectSphere(e,n){if(e.radius<0)return null;fr.subVectors(e.center,this.origin);const i=fr.dot(this.direction),r=fr.dot(fr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const u=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,r=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,r=(e.min.x-d.x)*u),f>=0?(s=(e.min.y-d.y)*f,o=(e.max.y-d.y)*f):(s=(e.max.y-d.y)*f,o=(e.min.y-d.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,fr)!==null}intersectTriangle(e,n,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,f=a.z,h=e.x-o.x,d=e.y-o.y,m=e.z-o.z,g=n.x-o.x,_=n.y-o.y,v=n.z-o.z,c=i.x-o.x,p=i.y-o.y,y=i.z-o.z,M=Math.abs(l),E=Math.abs(u),w=Math.abs(f);let x,S,L,A,C,D,N,P,V,J,G,W;if(M>=E&&M>=w?(L=l,D=h,V=g,W=c,l>=0?(x=u,S=f,A=d,C=m,N=_,P=v,J=p,G=y):(x=f,S=u,A=m,C=d,N=v,P=_,J=y,G=p)):E>=w?(L=u,D=d,V=_,W=p,u>=0?(x=f,S=l,A=m,C=h,N=v,P=g,J=y,G=c):(x=l,S=f,A=h,C=m,N=g,P=v,J=c,G=y)):(L=f,D=m,V=v,W=y,f>=0?(x=l,S=u,A=h,C=d,N=g,P=_,J=c,G=p):(x=u,S=l,A=d,C=h,N=_,P=g,J=p,G=c)),L===0)return null;const k=x/L,F=S/L,q=1/L,he=A-k*D,ue=C-F*D,Y=N-k*V,ne=P-F*V,fe=J-k*W,me=G-F*W,ve=fe*ne-me*Y,Ce=he*me-ue*fe,Xe=Y*ue-ne*he;if(r){if(ve<0||Ce<0||Xe<0)return null}else if((ve<0||Ce<0||Xe<0)&&(ve>0||Ce>0||Xe>0))return null;const ae=ve+Ce+Xe;if(ae===0)return null;const ye=q*(ve*D+Ce*V+Xe*W);return(ae>0?ye<0:ye>0)?null:this.at(ye/ae,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Bs extends sr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const pg=new Nt,xs=new b0,su=new Xs,mg=new z,ou=new z,au=new z,lu=new z,od=new z,uu=new z,gg=new z,cu=new z;class $e extends un{constructor(e=new tn,n=new Bs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){uu.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const f=a[l],h=s[l];f!==0&&(od.fromBufferAttribute(h,e),o?uu.addScaledVector(od,f):uu.addScaledVector(od.sub(n),f))}n.add(uu)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),su.copy(i.boundingSphere),su.applyMatrix4(s),xs.copy(e.ray).recast(e.near),!(su.containsPoint(xs.origin)===!1&&(xs.intersectSphere(su,mg)===null||xs.origin.distanceToSquared(mg)>(e.far-e.near)**2))&&(pg.copy(s).invert(),xs.copy(e.ray).applyMatrix4(pg),!(i.boundingBox!==null&&xs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,xs)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,d=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const v=d[g],c=o[v.materialIndex],p=Math.max(v.start,m.start),y=Math.min(a.count,Math.min(v.start+v.count,m.start+m.count));for(let M=p,E=y;M<E;M+=3){const w=a.getX(M),x=a.getX(M+1),S=a.getX(M+2);r=fu(this,c,e,i,u,f,h,w,x,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let v=g,c=_;v<c;v+=3){const p=a.getX(v),y=a.getX(v+1),M=a.getX(v+2);r=fu(this,o,e,i,u,f,h,p,y,M),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const v=d[g],c=o[v.materialIndex],p=Math.max(v.start,m.start),y=Math.min(l.count,Math.min(v.start+v.count,m.start+m.count));for(let M=p,E=y;M<E;M+=3){const w=M,x=M+1,S=M+2;r=fu(this,c,e,i,u,f,h,w,x,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let v=g,c=_;v<c;v+=3){const p=v,y=v+1,M=v+2;r=fu(this,o,e,i,u,f,h,p,y,M),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}}}function fw(t,e,n,i,r,s,o,a){let l;if(e.side===Dn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===zs,a),l===null)return null;cu.copy(a),cu.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(cu);return u<n.near||u>n.far?null:{distance:u,point:cu.clone(),object:t}}function fu(t,e,n,i,r,s,o,a,l,u){t.getVertexPosition(a,ou),t.getVertexPosition(l,au),t.getVertexPosition(u,lu);const f=fw(t,e,n,i,ou,au,lu,gg);if(f){const h=new z;zi.getBarycoord(gg,ou,au,lu,h),r&&(f.uv=zi.getInterpolatedAttribute(r,a,l,u,h,new Ke)),s&&(f.uv1=zi.getInterpolatedAttribute(s,a,l,u,h,new Ke)),o&&(f.normal=zi.getInterpolatedAttribute(o,a,l,u,h,new z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const d={a,b:l,c:u,normal:new z,materialIndex:0};zi.getNormal(ou,au,lu,d.normal),f.face=d,f.barycoord=h}return f}class jx extends Nn{constructor(e=null,n=1,i=1,r,s,o,a,l,u=yn,f=yn,h,d){super(null,o,a,l,u,f,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vg extends cn{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ro=new Nt,_g=new Nt,du=[],xg=new gs,dw=new Nt,Ma=new $e,ya=new Xs;class qr extends $e{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new vg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,dw)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new gs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ro),xg.copy(e.boundingBox).applyMatrix4(ro),this.boundingBox.union(xg)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ro),ya.copy(e.boundingSphere).applyMatrix4(ro),this.boundingSphere.union(ya)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(Ma.geometry=this.geometry,Ma.material=this.material,Ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ya.copy(this.boundingSphere),ya.applyMatrix4(i),e.ray.intersectsSphere(ya)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ro),_g.multiplyMatrices(i,ro),Ma.matrixWorld=_g,Ma.raycast(e,du);for(let o=0,a=du.length;o<a;o++){const l=du[o];l.instanceId=s,l.object=this,n.push(l)}du.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new vg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new jx(new Float32Array(r*this.count),r,this.count,x0,ki));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ms=new Xs,hw=new Ke(.5,.5),hu=new z;class xl{constructor(e=new Vr,n=new Vr,i=new Vr,r=new Vr,s=new Vr,o=new Vr){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Bi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],f=s[4],h=s[5],d=s[6],m=s[7],g=s[8],_=s[9],v=s[10],c=s[11],p=s[12],y=s[13],M=s[14],E=s[15];if(r[0].setComponents(u-o,m-f,c-g,E-p).normalize(),r[1].setComponents(u+o,m+f,c+g,E+p).normalize(),r[2].setComponents(u+a,m+h,c+_,E+y).normalize(),r[3].setComponents(u-a,m-h,c-_,E-y).normalize(),i)r[4].setComponents(l,d,v,M).normalize(),r[5].setComponents(u-l,m-d,c-v,E-M).normalize();else if(r[4].setComponents(u-l,m-d,c-v,E-M).normalize(),n===Bi)r[5].setComponents(u+l,m+d,c+v,E+M).normalize();else if(n===_l)r[5].setComponents(l,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ms.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(e){Ms.center.set(0,0,0);const n=hw.distanceTo(e.center);return Ms.radius=.7071067811865476+n,Ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(hu.x=r.normal.x>0?e.max.x:e.min.x,hu.y=r.normal.y>0?e.max.y:e.min.y,hu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(hu)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Mg=new Nt;class R0{constructor(){this.coordinateSystem=Bi,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];Mg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new xl),i[r].setFromProjectionMatrix(Mg,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new xl),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new R0().copy(this)}}class e1 extends sr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Pc=new z,Lc=new z,yg=new Nt,Sa=new b0,pu=new Xs,ad=new z,Sg=new z;class pw extends un{constructor(e=new tn,n=new e1){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)Pc.fromBufferAttribute(n,r-1),Lc.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=Pc.distanceTo(Lc);e.setAttribute("lineDistance",new At(i,1))}else st("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pu.copy(i.boundingSphere),pu.applyMatrix4(r),pu.radius+=s,e.ray.intersectsSphere(pu)===!1)return;yg.copy(r).invert(),Sa.copy(e.ray).applyMatrix4(yg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=this.isLineSegments?2:1,f=i.index,d=i.attributes.position;if(f!==null){const m=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=m,v=g-1;_<v;_+=u){const c=f.getX(_),p=f.getX(_+1),y=mu(this,e,Sa,l,c,p,_);y&&n.push(y)}if(this.isLineLoop){const _=f.getX(g-1),v=f.getX(m),c=mu(this,e,Sa,l,_,v,g-1);c&&n.push(c)}}else{const m=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=m,v=g-1;_<v;_+=u){const c=mu(this,e,Sa,l,_,_+1,_);c&&n.push(c)}if(this.isLineLoop){const _=mu(this,e,Sa,l,g-1,m,g-1);_&&n.push(_)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function mu(t,e,n,i,r,s,o){const a=t.geometry.attributes.position;if(Pc.fromBufferAttribute(a,r),Lc.fromBufferAttribute(a,s),n.distanceSqToSegment(Pc,Lc,ad,Sg)>i)return;ad.applyMatrix4(t.matrixWorld);const u=e.ray.origin.distanceTo(ad);if(!(u<e.near||u>e.far))return{distance:u,point:Sg.clone().applyMatrix4(t.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:t}}const wg=new z,Eg=new z;class mw extends pw{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let r=0,s=n.count;r<s;r+=2)wg.fromBufferAttribute(n,r),Eg.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+wg.distanceTo(Eg);e.setAttribute("lineDistance",new At(i,1))}else st("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class gw extends sr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Tg=new Nt,rp=new b0,gu=new Xs,vu=new z;class vw extends un{constructor(e=new tn,n=new gw){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gu.copy(i.boundingSphere),gu.applyMatrix4(r),gu.radius+=s,e.ray.intersectsSphere(gu)===!1)return;Tg.copy(r).invert(),rp.copy(e.ray).applyMatrix4(Tg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,h=i.attributes.position;if(u!==null){const d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let g=d,_=m;g<_;g++){const v=u.getX(g);vu.fromBufferAttribute(h,v),Ag(vu,v,l,r,e,n,this)}}else{const d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let g=d,_=m;g<_;g++)vu.fromBufferAttribute(h,g),Ag(vu,g,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ag(t,e,n,i,r,s,o){const a=rp.distanceSqToPoint(t);if(a<n){const l=new z;rp.closestPointToPoint(t,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class t1 extends Nn{constructor(e=[],n=Go,i,r,s,o,a,l,u,f){super(e,n,i,r,s,o,a,l,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Jc extends Nn{constructor(e,n,i,r,s,o,a,l,u){super(e,n,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xo extends Nn{constructor(e,n,i=rr,r,s,o,a=yn,l=yn,u,f=fs,h=1){if(f!==fs&&f!==Jr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:n,depth:h};super(d,r,s,o,a,l,f,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new E0(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class n1 extends Xo{constructor(e,n=rr,i=Go,r,s,o=yn,a=yn,l,u=fs){const f={width:e,height:e,depth:1},h=[f,f,f,f,f,f];super(e,e,n,i,r,s,o,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class i1 extends Nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Vi extends tn{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],f=[],h=[];let d=0,m=0;g("z","y","x",-1,-1,i,n,e,o,s,0),g("z","y","x",1,-1,i,n,-e,o,s,1),g("x","z","y",1,1,e,i,n,r,o,2),g("x","z","y",1,-1,e,i,-n,r,o,3),g("x","y","z",1,-1,e,n,i,r,s,4),g("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new At(u,3)),this.setAttribute("normal",new At(f,3)),this.setAttribute("uv",new At(h,2));function g(_,v,c,p,y,M,E,w,x,S,L){const A=M/x,C=E/S,D=M/2,N=E/2,P=w/2,V=x+1,J=S+1;let G=0,W=0;const k=new z;for(let F=0;F<J;F++){const q=F*C-N;for(let he=0;he<V;he++){const ue=he*A-D;k[_]=ue*p,k[v]=q*y,k[c]=P,u.push(k.x,k.y,k.z),k[_]=0,k[v]=0,k[c]=w>0?1:-1,f.push(k.x,k.y,k.z),h.push(he/x),h.push(1-F/S),G+=1}}for(let F=0;F<S;F++)for(let q=0;q<x;q++){const he=d+q+V*F,ue=d+q+V*(F+1),Y=d+(q+1)+V*(F+1),ne=d+(q+1)+V*F;l.push(he,ue,ne),l.push(ue,Y,ne),W+=6}a.addGroup(m,W,L),m+=W,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class xr extends tn{constructor(e=1,n=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:n,capSegments:i,radialSegments:r,heightSegments:s},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],u=[],f=n/2,h=Math.PI/2*e,d=n,m=2*h+d,g=i*2+s,_=r+1,v=new z,c=new z;for(let p=0;p<=g;p++){let y=0,M=0,E=0,w=0;if(p<=i){const L=p/i,A=L*Math.PI/2;M=-f-e*Math.cos(A),E=e*Math.sin(A),w=-e*Math.cos(A),y=L*h}else if(p<=i+s){const L=(p-i)/s;M=-f+L*n,E=e,w=0,y=h+L*d}else{const L=(p-i-s)/i,A=L*Math.PI/2;M=f+e*Math.sin(A),E=e*Math.cos(A),w=e*Math.sin(A),y=h+d+L*h}const x=Math.max(0,Math.min(1,y/m));let S=0;p===0?S=.5/r:p===g&&(S=-.5/r);for(let L=0;L<=r;L++){const A=L/r,C=A*Math.PI*2,D=Math.sin(C),N=Math.cos(C);c.x=-E*N,c.y=M,c.z=E*D,a.push(c.x,c.y,c.z),v.set(-E*N,w,E*D),v.normalize(),l.push(v.x,v.y,v.z),u.push(A+S,x)}if(p>0){const L=(p-1)*_;for(let A=0;A<r;A++){const C=L+A,D=L+A+1,N=p*_+A,P=p*_+A+1;o.push(C,D,N),o.push(D,P,N)}}}this.setIndex(o),this.setAttribute("position",new At(a,3)),this.setAttribute("normal",new At(l,3)),this.setAttribute("uv",new At(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xr(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Yo extends tn{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],o=[],a=[],l=[],u=new z,f=new Ke;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=n;h++,d+=3){const m=i+h/n*r;u.x=e*Math.cos(m),u.y=e*Math.sin(m),o.push(u.x,u.y,u.z),a.push(0,0,1),f.x=(o[d]/e+1)/2,f.y=(o[d+1]/e+1)/2,l.push(f.x,f.y)}for(let h=1;h<=n;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new At(o,3)),this.setAttribute("normal",new At(a,3)),this.setAttribute("uv",new At(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class pt extends tn{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const f=[],h=[],d=[],m=[];let g=0;const _=[],v=i/2;let c=0;p(),o===!1&&(e>0&&y(!0),n>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new At(h,3)),this.setAttribute("normal",new At(d,3)),this.setAttribute("uv",new At(m,2));function p(){const M=new z,E=new z;let w=0;const x=(n-e)/i;for(let S=0;S<=s;S++){const L=[],A=S/s,C=A*(n-e)+e;for(let D=0;D<=r;D++){const N=D/r,P=N*l+a,V=Math.sin(P),J=Math.cos(P);E.x=C*V,E.y=-A*i+v,E.z=C*J,h.push(E.x,E.y,E.z),M.set(V,x,J).normalize(),d.push(M.x,M.y,M.z),m.push(N,1-A),L.push(g++)}_.push(L)}for(let S=0;S<r;S++)for(let L=0;L<s;L++){const A=_[L][S],C=_[L+1][S],D=_[L+1][S+1],N=_[L][S+1];(e>0||L!==0)&&(f.push(A,C,N),w+=3),(n>0||L!==s-1)&&(f.push(C,D,N),w+=3)}u.addGroup(c,w,0),c+=w}function y(M){const E=g,w=new Ke,x=new z;let S=0;const L=M===!0?e:n,A=M===!0?1:-1;for(let D=1;D<=r;D++)h.push(0,v*A,0),d.push(0,A,0),m.push(.5,.5),g++;const C=g;for(let D=0;D<=r;D++){const P=D/r*l+a,V=Math.cos(P),J=Math.sin(P);x.x=L*J,x.y=v*A,x.z=L*V,h.push(x.x,x.y,x.z),d.push(0,A,0),w.x=V*.5+.5,w.y=J*.5*A+.5,m.push(w.x,w.y),g++}for(let D=0;D<r;D++){const N=E+D,P=C+D;M===!0?f.push(P,P+1,N):f.push(P+1,P,N),S+=3}u.addGroup(c,S,M===!0?1:2),c+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ds extends pt{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new ds(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class C0 extends tn{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),u(i),f(),this.setAttribute("position",new At(s,3)),this.setAttribute("normal",new At(s.slice(),3)),this.setAttribute("uv",new At(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(p){const y=new z,M=new z,E=new z;for(let w=0;w<n.length;w+=3)m(n[w+0],y),m(n[w+1],M),m(n[w+2],E),l(y,M,E,p)}function l(p,y,M,E){const w=E+1,x=[];for(let S=0;S<=w;S++){x[S]=[];const L=p.clone().lerp(M,S/w),A=y.clone().lerp(M,S/w),C=w-S;for(let D=0;D<=C;D++)D===0&&S===w?x[S][D]=L:x[S][D]=L.clone().lerp(A,D/C)}for(let S=0;S<w;S++)for(let L=0;L<2*(w-S)-1;L++){const A=Math.floor(L/2);L%2===0?(d(x[S][A+1]),d(x[S+1][A]),d(x[S][A])):(d(x[S][A+1]),d(x[S+1][A+1]),d(x[S+1][A]))}}function u(p){const y=new z;for(let M=0;M<s.length;M+=3)y.x=s[M+0],y.y=s[M+1],y.z=s[M+2],y.normalize().multiplyScalar(p),s[M+0]=y.x,s[M+1]=y.y,s[M+2]=y.z}function f(){const p=new z;for(let y=0;y<s.length;y+=3){p.x=s[y+0],p.y=s[y+1],p.z=s[y+2];const M=v(p)/2/Math.PI+.5,E=c(p)/Math.PI+.5;o.push(M,1-E)}g(),h()}function h(){for(let p=0;p<o.length;p+=6){const y=o[p+0],M=o[p+2],E=o[p+4],w=Math.max(y,M,E),x=Math.min(y,M,E);w>.9&&x<.1&&(y<.2&&(o[p+0]+=1),M<.2&&(o[p+2]+=1),E<.2&&(o[p+4]+=1))}}function d(p){s.push(p.x,p.y,p.z)}function m(p,y){const M=p*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function g(){const p=new z,y=new z,M=new z,E=new z,w=new Ke,x=new Ke,S=new Ke;for(let L=0,A=0;L<s.length;L+=9,A+=6){p.set(s[L+0],s[L+1],s[L+2]),y.set(s[L+3],s[L+4],s[L+5]),M.set(s[L+6],s[L+7],s[L+8]),w.set(o[A+0],o[A+1]),x.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),E.copy(p).add(y).add(M).divideScalar(3);const C=v(E);_(w,A+0,p,C),_(x,A+2,y,C),_(S,A+4,M,C)}}function _(p,y,M,E){E<0&&p.x===1&&(o[y]=p.x-1),M.x===0&&M.z===0&&(o[y]=E/2/Math.PI+.5)}function v(p){return Math.atan2(p.z,-p.x)}function c(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new C0(e.vertices,e.indices,e.radius,e.detail)}}class ta extends C0{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new ta(e.radius,e.detail)}}class qo extends tn{constructor(e=[new Ke(0,-.5),new Ke(.5,0),new Ke(0,.5)],n=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=wt(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],u=[],f=1/n,h=new z,d=new Ke,m=new z,g=new z,_=new z;let v=0,c=0;for(let p=0;p<=e.length-1;p++)switch(p){case 0:v=e[p+1].x-e[p].x,c=e[p+1].y-e[p].y,m.x=c*1,m.y=-v,m.z=c*0,_.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:v=e[p+1].x-e[p].x,c=e[p+1].y-e[p].y,m.x=c*1,m.y=-v,m.z=c*0,g.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),l.push(m.x,m.y,m.z),_.copy(g)}for(let p=0;p<=n;p++){const y=i+p*f*r,M=Math.sin(y),E=Math.cos(y);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*M,h.y=e[w].y,h.z=e[w].x*E,o.push(h.x,h.y,h.z),d.x=p/n,d.y=w/(e.length-1),a.push(d.x,d.y);const x=l[3*w+0]*M,S=l[3*w+1],L=l[3*w+0]*E;u.push(x,S,L)}}for(let p=0;p<n;p++)for(let y=0;y<e.length-1;y++){const M=y+p*e.length,E=M,w=M+e.length,x=M+e.length+1,S=M+1;s.push(E,w,S),s.push(x,S,w)}this.setIndex(s),this.setAttribute("position",new At(o,3)),this.setAttribute("uv",new At(a,2)),this.setAttribute("normal",new At(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qo(e.points,e.segments,e.phiStart,e.phiLength)}}class br extends tn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),u=a+1,f=l+1,h=e/a,d=n/l,m=[],g=[],_=[],v=[];for(let c=0;c<f;c++){const p=c*d-o;for(let y=0;y<u;y++){const M=y*h-s;g.push(M,-p,0),_.push(0,0,1),v.push(y/a),v.push(1-c/l)}}for(let c=0;c<l;c++)for(let p=0;p<a;p++){const y=p+u*c,M=p+u*(c+1),E=p+1+u*(c+1),w=p+1+u*c;m.push(y,M,w),m.push(M,E,w)}this.setIndex(m),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(_,3)),this.setAttribute("uv",new At(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new br(e.width,e.height,e.widthSegments,e.heightSegments)}}class dt extends tn{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const f=[],h=new z,d=new z,m=[],g=[],_=[],v=[];for(let c=0;c<=i;c++){const p=[],y=c/i,M=o+y*a,E=e*Math.cos(M),w=Math.sqrt(e*e-E*E);let x=0;c===0&&o===0?x=.5/n:c===i&&l===Math.PI&&(x=-.5/n);for(let S=0;S<=n;S++){const L=S/n,A=r+L*s;h.x=-w*Math.cos(A),h.y=E,h.z=w*Math.sin(A),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),v.push(L+x,1-y),p.push(u++)}f.push(p)}for(let c=0;c<i;c++)for(let p=0;p<n;p++){const y=f[c][p+1],M=f[c][p],E=f[c+1][p],w=f[c+1][p+1];(c!==0||o>0)&&m.push(y,M,w),(c!==i-1||l<Math.PI)&&m.push(M,E,w)}this.setIndex(m),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(_,3)),this.setAttribute("uv",new At(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class No extends tn{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],f=[],h=[],d=new z,m=new z,g=new z;for(let _=0;_<=i;_++){const v=o+_/i*a;for(let c=0;c<=r;c++){const p=c/r*s;m.x=(e+n*Math.cos(v))*Math.cos(p),m.y=(e+n*Math.cos(v))*Math.sin(p),m.z=n*Math.sin(v),u.push(m.x,m.y,m.z),d.x=e*Math.cos(p),d.y=e*Math.sin(p),g.subVectors(m,d).normalize(),f.push(g.x,g.y,g.z),h.push(c/r),h.push(_/i)}}for(let _=1;_<=i;_++)for(let v=1;v<=r;v++){const c=(r+1)*_+v-1,p=(r+1)*(_-1)+v-1,y=(r+1)*(_-1)+v,M=(r+1)*_+v;l.push(c,p,M),l.push(p,y,M)}this.setIndex(l),this.setAttribute("position",new At(u,3)),this.setAttribute("normal",new At(f,3)),this.setAttribute("uv",new At(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new No(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function $o(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(bg(r))r.isRenderTargetTexture?(st("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(bg(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function zn(t){const e={};for(let n=0;n<t.length;n++){const i=$o(t[n]);for(const r in i)e[r]=i[r]}return e}function bg(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function _w(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function r1(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}const Ml={clone:$o,merge:zn};var xw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class In extends sr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xw,this.fragmentShader=Mw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$o(e.uniforms),this.uniformsGroups=_w(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new He().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ke().fromArray(r.value);break;case"v3":this.uniforms[i].value=new z().fromArray(r.value);break;case"v4":this.uniforms[i].value=new $t().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ut().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Nt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class s1 extends In{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ot extends sr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wo,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class yw extends sr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new He(16777215),this.specular=new He(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wo,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=Zc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Rg extends sr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new He(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wo,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Sw extends sr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wo,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=Zc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ww extends sr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=RS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ew extends sr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class jc extends un{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class o1 extends jc{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const ld=new Nt,Cg=new z,Pg=new z;class a1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xl,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;Cg.setFromMatrixPosition(e.matrixWorld),n.position.copy(Cg),Pg.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Pg),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){ld.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ld,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===_l||e.reversedDepth?n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),n.multiply(ld)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const _u=new z,xu=new Pi,qi=new z;class l1 extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_u,xu,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_u,xu,qi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(_u,xu,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_u,xu,qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const zr=new z,Lg=new Ke,Ig=new Ke;class ui extends l1{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=ip*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(kf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ip*2*Math.atan(Math.tan(kf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){zr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zr.x,zr.y).multiplyScalar(-e/zr.z),zr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zr.x,zr.y).multiplyScalar(-e/zr.z)}getViewSize(e,n){return this.getViewBounds(e,Lg,Ig),n.subVectors(Ig,Lg)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(kf*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class Tw extends a1{constructor(){super(new ui(90,1,.5,500)),this.isPointLightShadow=!0}}class ud extends jc{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Tw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class P0 extends l1{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class Aw extends a1{constructor(){super(new P0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sp extends jc{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new Aw}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const so=-90,oo=1;class op extends un{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ui(so,oo,e,n);r.layers=this.layers,this.add(r);const s=new ui(so,oo,e,n);s.layers=this.layers,this.add(s);const o=new ui(so,oo,e,n);o.layers=this.layers,this.add(o);const a=new ui(so,oo,e,n);a.layers=this.layers,this.add(a);const l=new ui(so,oo,e,n);l.layers=this.layers,this.add(l);const u=new ui(so,oo,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const u of n)this.remove(u);if(e===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_l)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,f]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,f),e.setRenderTarget(h,d,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class bw extends ui{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Rw{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Cw.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Cw(){this._document.hidden===!1&&this.reset()}function Dg(t,e,n,i){const r=Pw(i);switch(n){case Gx:return t*e;case x0:return t*e/r.components*r.byteLength;case M0:return t*e/r.components*r.byteLength;case ks:return t*e*2/r.components*r.byteLength;case y0:return t*e*2/r.components*r.byteLength;case Vx:return t*e*3/r.components*r.byteLength;case er:return t*e*4/r.components*r.byteLength;case S0:return t*e*4/r.components*r.byteLength;case Yu:case qu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case $u:case Ku:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Rh:case Ph:return Math.max(t,16)*Math.max(e,8)/4;case bh:case Ch:return Math.max(t,8)*Math.max(e,8)/2;case Lh:case Ih:case Nh:case Uh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Dh:case Tc:case Fh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Oh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case zh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case kh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Bh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Hh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Gh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Vh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Wh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Xh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Yh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case qh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case $h:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Kh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Zh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Qh:case Jh:case jh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case ep:case tp:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Ac:case np:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Pw(t){switch(t){case ci:case zx:return{byteLength:1,components:1};case vl:case kx:case Hn:return{byteLength:2,components:1};case v0:case _0:return{byteLength:2,components:4};case rr:case g0:case ki:return{byteLength:4,components:1};case Bx:case Hx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:u0}}));typeof window<"u"&&(window.__THREE__?st("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=u0);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function u1(){let t=null,e=!1,n=null,i=null;function r(s,o){i=t.requestAnimationFrame(r),n(s,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function Lw(t){const e=new WeakMap;function n(a,l){const u=a.array,f=a.usage,h=u.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,u,f),a.onUploadCallback();let m;if(u instanceof Float32Array)m=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=t.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?m=t.HALF_FLOAT:m=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=t.SHORT;else if(u instanceof Uint32Array)m=t.UNSIGNED_INT;else if(u instanceof Int32Array)m=t.INT;else if(u instanceof Int8Array)m=t.BYTE;else if(u instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const f=l.array,h=l.updateRanges;if(t.bindBuffer(u,a),h.length===0)t.bufferSubData(u,0,f);else{h.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<h.length;m++){const g=h[d],_=h[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let m=0,g=h.length;m<g;m++){const _=h[m];t.bufferSubData(u,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,n(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var Iw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dw=`#ifdef USE_ALPHAHASH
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
#endif`,Nw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ow=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zw=`#ifdef USE_AOMAP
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
#endif`,kw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bw=`#ifdef USE_BATCHING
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
#endif`,Hw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ww=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xw=`#ifdef USE_IRIDESCENCE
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
#endif`,Yw=`#ifdef USE_BUMPMAP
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
#endif`,qw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$w=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,eE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tE=`#define PI 3.141592653589793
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
} // validated`,nE=`vec3 transformedNormal = objectNormal;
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
#endif`,iE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,oE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,aE="gl_FragColor = linearToOutputTexel( gl_FragColor );",lE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uE=`#ifdef USE_ENVMAP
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
#endif`,cE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fE=`#ifdef USE_ENVMAP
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
#endif`,dE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hE=`#ifdef USE_ENVMAP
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
#endif`,pE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_E=`#ifdef USE_GRADIENTMAP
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
}`,xE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ME=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,SE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wE=`#ifdef USE_ENVMAP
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
#endif`,EE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,TE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,AE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,RE=`PhysicalMaterial material;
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
#endif`,CE=`uniform sampler2D dfgLUT;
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
}`,PE=`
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
#endif`,LE=`#if defined( RE_IndirectDiffuse )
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
#endif`,IE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,DE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,NE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,UE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,FE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,OE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,BE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,HE=`#if defined( USE_POINTS_UV )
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
#endif`,GE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,VE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,WE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,XE=`#if defined( USE_MORPHCOLORS )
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
#endif`,YE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qE=`#ifdef USE_MORPHTARGETS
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
#endif`,$E=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,KE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ZE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,QE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,JE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,e2=`#ifdef USE_NORMALMAP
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
#endif`,t2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g2=`float getShadowMask() {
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
}`,v2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_2=`#ifdef USE_SKINNING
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
#endif`,x2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M2=`#ifdef USE_SKINNING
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
#endif`,y2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T2=`#ifdef USE_TRANSMISSION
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
#endif`,A2=`#ifdef USE_TRANSMISSION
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
#endif`,b2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const L2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I2=`uniform sampler2D t2D;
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
}`,D2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N2=`uniform float backgroundBlurriness;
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
}`,U2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O2=`#include <common>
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
}`,z2=`#if DEPTH_PACKING == 3200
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
}`,k2=`#define DISTANCE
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
}`,B2=`#define DISTANCE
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
}`,H2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V2=`uniform float scale;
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
}`,W2=`uniform vec3 diffuse;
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
}`,X2=`#include <common>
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
}`,Y2=`uniform vec3 diffuse;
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
}`,q2=`#define LAMBERT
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
}`,$2=`#define LAMBERT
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
}`,K2=`#define MATCAP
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
}`,Z2=`#define MATCAP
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
}`,Q2=`#define NORMAL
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
}`,J2=`#define NORMAL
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
}`,j2=`#define PHONG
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
}`,eT=`#define PHONG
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
}`,tT=`#define STANDARD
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
}`,nT=`#define STANDARD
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
}`,iT=`#define TOON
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
}`,rT=`#define TOON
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
}`,sT=`uniform float size;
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
}`,oT=`uniform vec3 diffuse;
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
}`,aT=`#include <common>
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
}`,lT=`uniform vec3 color;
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
}`,uT=`uniform float rotation;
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
}`,cT=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:Iw,alphahash_pars_fragment:Dw,alphamap_fragment:Nw,alphamap_pars_fragment:Uw,alphatest_fragment:Fw,alphatest_pars_fragment:Ow,aomap_fragment:zw,aomap_pars_fragment:kw,batching_pars_vertex:Bw,batching_vertex:Hw,begin_vertex:Gw,beginnormal_vertex:Vw,bsdfs:Ww,iridescence_fragment:Xw,bumpmap_pars_fragment:Yw,clipping_planes_fragment:qw,clipping_planes_pars_fragment:$w,clipping_planes_pars_vertex:Kw,clipping_planes_vertex:Zw,color_fragment:Qw,color_pars_fragment:Jw,color_pars_vertex:jw,color_vertex:eE,common:tE,defaultnormal_vertex:nE,displacementmap_pars_vertex:iE,displacementmap_vertex:rE,emissivemap_fragment:sE,emissivemap_pars_fragment:oE,colorspace_fragment:aE,colorspace_pars_fragment:lE,envmap_fragment:uE,envmap_common_pars_fragment:cE,envmap_pars_fragment:fE,envmap_pars_vertex:dE,envmap_physical_pars_fragment:wE,envmap_vertex:hE,fog_vertex:pE,fog_pars_vertex:mE,fog_fragment:gE,fog_pars_fragment:vE,gradientmap_pars_fragment:_E,lightmap_pars_fragment:xE,lights_lambert_fragment:ME,lights_lambert_pars_fragment:yE,lights_pars_begin:SE,lights_toon_fragment:EE,lights_toon_pars_fragment:TE,lights_phong_fragment:AE,lights_phong_pars_fragment:bE,lights_physical_fragment:RE,lights_physical_pars_fragment:CE,lights_fragment_begin:PE,lights_fragment_maps:LE,lights_fragment_end:IE,lightprobes_pars_fragment:DE,logdepthbuf_fragment:NE,logdepthbuf_pars_fragment:UE,logdepthbuf_pars_vertex:FE,logdepthbuf_vertex:OE,map_fragment:zE,map_pars_fragment:kE,map_particle_fragment:BE,map_particle_pars_fragment:HE,metalnessmap_fragment:GE,metalnessmap_pars_fragment:VE,morphinstance_vertex:WE,morphcolor_vertex:XE,morphnormal_vertex:YE,morphtarget_pars_vertex:qE,morphtarget_vertex:$E,normal_fragment_begin:KE,normal_fragment_maps:ZE,normal_pars_fragment:QE,normal_pars_vertex:JE,normal_vertex:jE,normalmap_pars_fragment:e2,clearcoat_normal_fragment_begin:t2,clearcoat_normal_fragment_maps:n2,clearcoat_pars_fragment:i2,iridescence_pars_fragment:r2,opaque_fragment:s2,packing:o2,premultiplied_alpha_fragment:a2,project_vertex:l2,dithering_fragment:u2,dithering_pars_fragment:c2,roughnessmap_fragment:f2,roughnessmap_pars_fragment:d2,shadowmap_pars_fragment:h2,shadowmap_pars_vertex:p2,shadowmap_vertex:m2,shadowmask_pars_fragment:g2,skinbase_vertex:v2,skinning_pars_vertex:_2,skinning_vertex:x2,skinnormal_vertex:M2,specularmap_fragment:y2,specularmap_pars_fragment:S2,tonemapping_fragment:w2,tonemapping_pars_fragment:E2,transmission_fragment:T2,transmission_pars_fragment:A2,uv_pars_fragment:b2,uv_pars_vertex:R2,uv_vertex:C2,worldpos_vertex:P2,background_vert:L2,background_frag:I2,backgroundCube_vert:D2,backgroundCube_frag:N2,cube_vert:U2,cube_frag:F2,depth_vert:O2,depth_frag:z2,distance_vert:k2,distance_frag:B2,equirect_vert:H2,equirect_frag:G2,linedashed_vert:V2,linedashed_frag:W2,meshbasic_vert:X2,meshbasic_frag:Y2,meshlambert_vert:q2,meshlambert_frag:$2,meshmatcap_vert:K2,meshmatcap_frag:Z2,meshnormal_vert:Q2,meshnormal_frag:J2,meshphong_vert:j2,meshphong_frag:eT,meshphysical_vert:tT,meshphysical_frag:nT,meshtoon_vert:iT,meshtoon_frag:rT,points_vert:sT,points_frag:oT,shadow_vert:aT,shadow_frag:lT,sprite_vert:uT,sprite_frag:cT},ze={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Ji={basic:{uniforms:zn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:zn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:zn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:zn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:zn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new He(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:zn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:zn([ze.points,ze.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:zn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:zn([ze.common,ze.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:zn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:zn([ze.sprite,ze.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:zn([ze.common,ze.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:zn([ze.lights,ze.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Ji.physical={uniforms:zn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};const Mu={r:0,b:0,g:0},fT=new Nt,c1=new ut;c1.set(-1,0,0,0,1,0,0,0,1);function dT(t,e,n,i,r,s){const o=new He(0);let a=r===!0?0:1,l,u,f=null,h=0,d=null;function m(p){let y=p.isScene===!0?p.background:null;if(y&&y.isTexture){const M=p.backgroundBlurriness>0;y=e.get(y,M)}return y}function g(p){let y=!1;const M=m(p);M===null?v(o,a):M&&M.isColor&&(v(M,1),y=!0);const E=t.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function _(p,y){const M=m(y);M&&M.isCubeTexture?(u===void 0&&(u=new $e(new Vi(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:$o(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(fT.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(c1),u.material.toneMapped=St.getTransfer(M.colorSpace)!==Dt,(f!==M||h!==M.version||d!==t.toneMapping)&&(u.material.needsUpdate=!0,f=M,h=M.version,d=t.toneMapping),u.layers.enableAll(),p.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new $e(new br(2,2),new In({name:"BackgroundMaterial",uniforms:$o(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=St.getTransfer(M.colorSpace)!==Dt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||h!==M.version||d!==t.toneMapping)&&(l.material.needsUpdate=!0,f=M,h=M.version,d=t.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function v(p,y){p.getRGB(Mu,r1(t)),n.buffers.color.setClear(Mu.r,Mu.g,Mu.b,y,s)}function c(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(p,y=1){o.set(p),a=y,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(p){a=p,v(o,a)},render:g,addToRenderList:_,dispose:c}}function hT(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(C,D,N,P,V){let J=!1;const G=h(C,P,N,D);s!==G&&(s=G,u(s.object)),J=m(C,P,N,V),J&&g(C,P,N,V),V!==null&&e.update(V,t.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,M(C,D,N,P),V!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return t.createVertexArray()}function u(C){return t.bindVertexArray(C)}function f(C){return t.deleteVertexArray(C)}function h(C,D,N,P){const V=P.wireframe===!0;let J=i[D.id];J===void 0&&(J={},i[D.id]=J);const G=C.isInstancedMesh===!0?C.id:0;let W=J[G];W===void 0&&(W={},J[G]=W);let k=W[N.id];k===void 0&&(k={},W[N.id]=k);let F=k[V];return F===void 0&&(F=d(l()),k[V]=F),F}function d(C){const D=[],N=[],P=[];for(let V=0;V<n;V++)D[V]=0,N[V]=0,P[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:P,object:C,attributes:{},index:null}}function m(C,D,N,P){const V=s.attributes,J=D.attributes;let G=0;const W=N.getAttributes();for(const k in W)if(W[k].location>=0){const q=V[k];let he=J[k];if(he===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(he=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(he=C.instanceColor)),q===void 0||q.attribute!==he||he&&q.data!==he.data)return!0;G++}return s.attributesNum!==G||s.index!==P}function g(C,D,N,P){const V={},J=D.attributes;let G=0;const W=N.getAttributes();for(const k in W)if(W[k].location>=0){let q=J[k];q===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(q=C.instanceColor));const he={};he.attribute=q,q&&q.data&&(he.data=q.data),V[k]=he,G++}s.attributes=V,s.attributesNum=G,s.index=P}function _(){const C=s.newAttributes;for(let D=0,N=C.length;D<N;D++)C[D]=0}function v(C){c(C,0)}function c(C,D){const N=s.newAttributes,P=s.enabledAttributes,V=s.attributeDivisors;N[C]=1,P[C]===0&&(t.enableVertexAttribArray(C),P[C]=1),V[C]!==D&&(t.vertexAttribDivisor(C,D),V[C]=D)}function p(){const C=s.newAttributes,D=s.enabledAttributes;for(let N=0,P=D.length;N<P;N++)D[N]!==C[N]&&(t.disableVertexAttribArray(N),D[N]=0)}function y(C,D,N,P,V,J,G){G===!0?t.vertexAttribIPointer(C,D,N,V,J):t.vertexAttribPointer(C,D,N,P,V,J)}function M(C,D,N,P){_();const V=P.attributes,J=N.getAttributes(),G=D.defaultAttributeValues;for(const W in J){const k=J[W];if(k.location>=0){let F=V[W];if(F===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(F=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(F=C.instanceColor)),F!==void 0){const q=F.normalized,he=F.itemSize,ue=e.get(F);if(ue===void 0)continue;const Y=ue.buffer,ne=ue.type,fe=ue.bytesPerElement,me=ne===t.INT||ne===t.UNSIGNED_INT||F.gpuType===g0;if(F.isInterleavedBufferAttribute){const ve=F.data,Ce=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Xe=F.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let ae=0;ae<k.locationSize;ae++)c(k.location+ae,ve.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let ae=0;ae<k.locationSize;ae++)v(k.location+ae);t.bindBuffer(t.ARRAY_BUFFER,Y);for(let ae=0;ae<k.locationSize;ae++)y(k.location+ae,he/k.locationSize,ne,q,Ce*fe,(Xe+he/k.locationSize*ae)*fe,me)}else{if(F.isInstancedBufferAttribute){for(let ve=0;ve<k.locationSize;ve++)c(k.location+ve,F.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let ve=0;ve<k.locationSize;ve++)v(k.location+ve);t.bindBuffer(t.ARRAY_BUFFER,Y);for(let ve=0;ve<k.locationSize;ve++)y(k.location+ve,he/k.locationSize,ne,q,he*fe,he/k.locationSize*ve*fe,me)}}else if(G!==void 0){const q=G[W];if(q!==void 0)switch(q.length){case 2:t.vertexAttrib2fv(k.location,q);break;case 3:t.vertexAttrib3fv(k.location,q);break;case 4:t.vertexAttrib4fv(k.location,q);break;default:t.vertexAttrib1fv(k.location,q)}}}}p()}function E(){L();for(const C in i){const D=i[C];for(const N in D){const P=D[N];for(const V in P){const J=P[V];for(const G in J)f(J[G].object),delete J[G];delete P[V]}}delete i[C]}}function w(C){if(i[C.id]===void 0)return;const D=i[C.id];for(const N in D){const P=D[N];for(const V in P){const J=P[V];for(const G in J)f(J[G].object),delete J[G];delete P[V]}}delete i[C.id]}function x(C){for(const D in i){const N=i[D];for(const P in N){const V=N[P];if(V[C.id]===void 0)continue;const J=V[C.id];for(const G in J)f(J[G].object),delete J[G];delete V[C.id]}}}function S(C){for(const D in i){const N=i[D],P=C.isInstancedMesh===!0?C.id:0,V=N[P];if(V!==void 0){for(const J in V){const G=V[J];for(const W in G)f(G[W].object),delete G[W];delete V[J]}delete N[P],Object.keys(N).length===0&&delete i[D]}}}function L(){A(),o=!0,s!==r&&(s=r,u(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:L,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:v,disableUnusedAttributes:p}}function pT(t,e,n){let i;function r(l){i=l}function s(l,u){t.drawArrays(i,l,u),n.update(u,i,1)}function o(l,u,f){f!==0&&(t.drawArraysInstanced(i,l,u,f),n.update(u,i,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let d=0;for(let m=0;m<f;m++)d+=u[m];n.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function mT(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==er&&i.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const S=x===Hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ci&&x!==ki&&!S&&i.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const f=l(u);f!==u&&(st("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);const h=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&h===!1;n.reversedDepthBuffer===!0&&h===!1&&st("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&h===!0&&st("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_TEXTURE_SIZE),v=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),c=t.getParameter(t.MAX_VERTEX_ATTRIBS),p=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),y=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),E=t.getParameter(t.MAX_SAMPLES),w=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:v,maxAttributes:c,maxVertexUniforms:p,maxVaryings:y,maxFragmentUniforms:M,maxSamples:E,samples:w}}function gT(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new Vr,a=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const m=h.length!==0||d||i!==0||r;return r=d,i=h.length,m},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){n=f(h,d,0)},this.setState=function(h,d,m){const g=h.clippingPlanes,_=h.clipIntersection,v=h.clipShadows,c=t.get(h);if(!r||g===null||g.length===0||s&&!v)s?f(null):u();else{const p=s?0:i,y=p*4;let M=c.clippingState||null;l.value=M,M=f(g,d,y,m);for(let E=0;E!==y;++E)M[E]=n[E];c.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=p}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,d,m,g){const _=h!==null?h.length:0;let v=null;if(_!==0){if(v=l.value,g!==!0||v===null){const c=m+_*4,p=d.matrixWorldInverse;a.getNormalMatrix(p),(v===null||v.length<c)&&(v=new Float32Array(c));for(let y=0,M=m;y!==_;++y,M+=4)o.copy(h[y]).applyMatrix4(p,a),o.normal.toArray(v,M),v[M+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,v}}class L0 extends Gn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new t1(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Vi(5,5,5),s=new In({name:"CubemapFromEquirect",uniforms:$o(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dn,blending:Is});s.uniforms.tEquirect.value=n;const o=new $e(r,s),a=n.minFilter;return n.minFilter===Qr&&(n.minFilter=jn),new op(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const Ng=256,vT=3,_T=20,f1=256,d1=16,xT=3,MT=new z,yT=new He;class yl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new op(1,10,null),this._boxMesh=new $e(new Vi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=MT}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),f=this._getSourceTarget(!0);n>0&&(f.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(yT));const v=new op(i,r,f);return v.position.copy(a),v.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=g,e.background=_,n>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Og(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(Ng,VS(e))}_fromTexture(e,n){e.mapping===Go||e.mapping===ml?this._setSize(e.image.length===0?Ng:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=Ug(e,!1,!1),i=Math.log2(e)-vT;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ug(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===Go||e.mapping===ml?(this._cubemapMaterial===null&&(this._cubemapMaterial=Og()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fg()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ST(),this._integrationMaterial=wT());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/d1);for(let o=0;o<=i;o++){const a=yl.lodToRoughness(o,i);if(o>i-xT)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(n)+.5*Math.log2(6/(f1*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=ET());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Ug(t,e,n){return new L0(t,{minFilter:Qr,generateMipmaps:e,type:Hn,colorSpace:bc,depthBuffer:n})}function Rl(t,e,n){return new In({name:t,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:n,side:Dn,blending:Is,depthTest:!1,depthWrite:!1})}function ST(){return Rl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${f1}u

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
	`)}function wT(){return Rl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:d1}},`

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
	`)}function ET(){return Rl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_T}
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
	`)}function Fg(){return Rl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Og(){return Rl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function TT(t){let e=new WeakMap,n=new WeakMap,i=null;function r(d,m=!1){return d==null?null:m?o(d):s(d)}function s(d){if(d&&d.isTexture){const m=d.mapping;if(m===Uf||m===Ff)if(e.has(d)){const g=e.get(d).texture;return a(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const _=new L0(g.height);return _.fromEquirectangularTexture(t,d),e.set(d,_),d.addEventListener("dispose",u),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const m=d.mapping,g=m===Uf||m===Ff,_=m===Go||m===ml;if(g||_){let v=n.get(d);const c=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==c)return i===null&&(i=new yl(t)),v=g?i.fromEquirectangular(d,v):i.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,n.set(d,v),v.texture;if(v!==void 0)return v.texture;{const p=d.image;return g&&p&&p.height>0||_&&p&&l(p)?(i===null&&(i=new yl(t)),v=g?i.fromEquirectangular(d):i.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,n.set(d,v),d.addEventListener("dispose",f),v.texture):null}}}return d}function a(d,m){return m===Uf?d.mapping=Go:m===Ff&&(d.mapping=ml),d}function l(d){let m=0;const g=6;for(let _=0;_<g;_++)d[_]!==void 0&&m++;return m===g}function u(d){const m=d.target;m.removeEventListener("dispose",u);const g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function f(d){const m=d.target;m.removeEventListener("dispose",f);const g=n.get(m);g!==void 0&&(n.delete(m),g.dispose())}function h(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function AT(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Zu("WebGLRenderer: "+i+" extension not supported."),r}}}function bT(t,e,n,i){const r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const v in g.attributes)e.remove(g.attributes[v]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);const _=s.get(g);_&&(e.remove(_),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,n.memory.geometries--}function u(g,_){return r[_.id]!==void 0||(_.addEventListener("dispose",a),r[_.id]=new WeakRef(_),o.register(_,_.id,_),n.memory.geometries++),_}function f(g){const _=g.attributes;for(const v in _)e.update(_[v],t.ARRAY_BUFFER)}function h(g){const _=g.index,v=g.attributes.position;let c=0;if(v===void 0)return;const p=_!==null?_.array.length:v.array.length/3-1,y=v.count>=65535?Jx:Qx,M=new y(Math.ceil(p/3)*6,1),E=M.array;if(_!==null){const x=_.array;c=_.version;for(let S=0,L=0;S<p;S+=3){const A=x[S+0],C=x[S+1],D=x[S+2];E[L++]=A,E[L++]=C,E[L++]=C,E[L++]=D,E[L++]=D,E[L++]=A}}else{c=v.version;for(let x=0,S=0;x<p;x+=3){const L=x+0,A=x+1,C=x+2;E[S++]=L,E[S++]=A,E[S++]=A,E[S++]=C,E[S++]=C,E[S++]=L}}M.version=c;const w=s.get(g);w&&e.remove(w),s.set(g,M)}function d(g){const _=s.get(g);if(_){const v=g.index;v!==null&&_.version<v.version&&h(g)}else h(g);return s.get(g)}function m(){for(const g in r){const _=r[g].deref();_!==void 0&&l(_)}}return{get:u,update:f,getWireframeAttribute:d,dispose:m}}function RT(t,e,n){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,d){t.drawElements(i,d,s,h*o),n.update(d,i,1)}function u(h,d,m){m!==0&&(t.drawElementsInstanced(i,d,s,h*o,m),n.update(d,i,m))}function f(h,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,m);let _=0;for(let v=0;v<m;v++)_+=d[v];n.update(_,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function CT(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:Lt("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function PT(t,e,n){const i=new WeakMap,r=new $t;function s(o,a,l){const u=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let A=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",A)};var m=A;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,c=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),v===!0&&(M=3);let E=a.attributes.position.count*M,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const x=new Float32Array(E*w*4*h),S=new $x(x,E,w,h);S.type=ki,S.needsUpdate=!0;const L=M*4;for(let C=0;C<h;C++){const D=c[C],N=p[C],P=y[C],V=E*w*4*C;for(let J=0;J<D.count;J++){const G=J*L;g===!0&&(r.fromBufferAttribute(D,J),x[V+G+0]=r.x,x[V+G+1]=r.y,x[V+G+2]=r.z,x[V+G+3]=0),_===!0&&(r.fromBufferAttribute(N,J),x[V+G+4]=r.x,x[V+G+5]=r.y,x[V+G+6]=r.z,x[V+G+7]=0),v===!0&&(r.fromBufferAttribute(P,J),x[V+G+8]=r.x,x[V+G+9]=r.y,x[V+G+10]=r.z,x[V+G+11]=P.itemSize===4?r.w:1)}}d={count:h,texture:S,size:new Ke(E,w)},i.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let g=0;for(let v=0;v<u.length;v++)g+=u[v];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(t,"morphTargetBaseInfluence",_),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function LT(t,e,n,i,r){let s=new WeakMap;function o(u){const f=r.render.frame,h=u.geometry,d=e.get(u,h);if(s.get(d)!==f&&(e.update(d),s.set(d,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==f&&(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,t.ARRAY_BUFFER),s.set(u,f))),u.isSkinnedMesh){const m=u.skeleton;s.get(m)!==f&&(m.update(),s.set(m,f))}return d}function a(){s=new WeakMap}function l(u){const f=u.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:o,dispose:a}}const IT={[c0]:"LINEAR_TONE_MAPPING",[f0]:"REINHARD_TONE_MAPPING",[d0]:"CINEON_TONE_MAPPING",[Qc]:"ACES_FILMIC_TONE_MAPPING",[p0]:"AGX_TONE_MAPPING",[m0]:"NEUTRAL_TONE_MAPPING",[h0]:"CUSTOM_TONE_MAPPING"};function DT(t,e,n,i,r,s){const o=new Gn(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const f=new tn;f.setAttribute("position",new At([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new At([0,2,0,0,2,0],2));const h=new s1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new $e(f,h),m=new P0(-1,1,1,-1,0,1);let g=null,_=null,v=!1,c,p=null,y=[],M=!1;this.setSize=function(E,w){o.setSize(E,w),a!==null&&a.setSize(E,w),l!==null&&l.setSize(E,w);for(let x=0;x<y.length;x++){const S=y[x];S.setSize&&S.setSize(E,w)}},this.setEffects=function(E){y=E,M=y.length>0&&y[0].isRenderPass===!0;const w=o.width,x=o.height;y.length>0&&a===null&&(a=new Gn(w,x,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),l=new Gn(w,x,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&y.some(L=>L.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&u===null&&(u=new Xo(w,x),s===!0&&(u.format=Jr,u.type=Vo)),o.dispose(),o.depthTexture=S?u:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let L=0;L<y.length;L++){const A=y[L];A.setSize&&A.setSize(w,x),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(u)}},this.begin=function(E,w){if(v||E.toneMapping===yr&&y.length===0)return!1;if(p=w,w!==null){const x=w.width,S=w.height;(o.width!==x||o.height!==S)&&this.setSize(x,S)}return M===!1&&E.setRenderTarget(o),c=E.toneMapping,E.toneMapping=yr,!0},this.hasRenderPass=function(){return M},this.end=function(E,w){E.toneMapping=c,v=!0;let x=o,S=a;for(let L=0;L<y.length;L++){const A=y[L];A.enabled!==!1&&(A.render(E,S,x,w),A.needsSwap!==!1&&(x=S,S=S===a?l:a))}if(g!==E.outputColorSpace||_!==E.toneMapping){g=E.outputColorSpace,_=E.toneMapping,h.defines={},St.getTransfer(g)===Dt&&(h.defines.SRGB_TRANSFER="");const L=IT[_];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(p),E.render(d,m),p=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),f.dispose(),h.dispose()}}const h1=new Nn,p1=new Xo(1,1),m1=new n1(1),g1=new $x,v1=new QS,_1=new t1,zg=[],kg=[],Bg=new Float32Array(16),Hg=new Float32Array(9),Gg=new Float32Array(4);function na(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=zg[r];if(s===void 0&&(s=new Float32Array(r),zg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function fn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function dn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function ef(t,e){let n=kg[e];n===void 0&&(n=new Int32Array(e),kg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function NT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function UT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(fn(n,e))return;t.uniform2fv(this.addr,e),dn(n,e)}}function FT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(fn(n,e))return;t.uniform3fv(this.addr,e),dn(n,e)}}function OT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(fn(n,e))return;t.uniform4fv(this.addr,e),dn(n,e)}}function zT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(fn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),dn(n,e)}else{if(fn(n,i))return;Gg.set(i),t.uniformMatrix2fv(this.addr,!1,Gg),dn(n,i)}}function kT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(fn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),dn(n,e)}else{if(fn(n,i))return;Hg.set(i),t.uniformMatrix3fv(this.addr,!1,Hg),dn(n,i)}}function BT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(fn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),dn(n,e)}else{if(fn(n,i))return;Bg.set(i),t.uniformMatrix4fv(this.addr,!1,Bg),dn(n,i)}}function HT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function GT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(fn(n,e))return;t.uniform2iv(this.addr,e),dn(n,e)}}function VT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(fn(n,e))return;t.uniform3iv(this.addr,e),dn(n,e)}}function WT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(fn(n,e))return;t.uniform4iv(this.addr,e),dn(n,e)}}function XT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function YT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(fn(n,e))return;t.uniform2uiv(this.addr,e),dn(n,e)}}function qT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(fn(n,e))return;t.uniform3uiv(this.addr,e),dn(n,e)}}function $T(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(fn(n,e))return;t.uniform4uiv(this.addr,e),dn(n,e)}}function tf(t){return t.version===0&&(t.compareFunction=Yx,t.needsUpdate=!0),t}function KT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=tf(p1):s=h1,n.setTexture2D(e||s,r)}function ZT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||v1,r)}function QT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=tf(m1):s=_1,n.setTextureCube(e||s,r)}function JT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||g1,r)}function jT(t){switch(t){case 5126:return NT;case 35664:return UT;case 35665:return FT;case 35666:return OT;case 35674:return zT;case 35675:return kT;case 35676:return BT;case 5124:case 35670:return HT;case 35667:case 35671:return GT;case 35668:case 35672:return VT;case 35669:case 35673:return WT;case 5125:return XT;case 36294:return YT;case 36295:return qT;case 36296:return $T;case 35678:case 36198:case 36298:case 36306:case 35682:return KT;case 35679:case 36299:case 36307:return ZT;case 35680:case 36300:case 36308:case 36293:return QT;case 36289:case 36303:case 36311:case 36292:return JT}}function eA(t,e){t.uniform1fv(this.addr,e)}function tA(t,e){const n=na(e,this.size,2);t.uniform2fv(this.addr,n)}function nA(t,e){const n=na(e,this.size,3);t.uniform3fv(this.addr,n)}function iA(t,e){const n=na(e,this.size,4);t.uniform4fv(this.addr,n)}function rA(t,e){const n=na(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function sA(t,e){const n=na(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function oA(t,e){const n=na(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function aA(t,e){t.uniform1iv(this.addr,e)}function lA(t,e){t.uniform2iv(this.addr,e)}function uA(t,e){t.uniform3iv(this.addr,e)}function cA(t,e){t.uniform4iv(this.addr,e)}function fA(t,e){t.uniform1uiv(this.addr,e)}function dA(t,e){t.uniform2uiv(this.addr,e)}function hA(t,e){t.uniform3uiv(this.addr,e)}function pA(t,e){t.uniform4uiv(this.addr,e)}function mA(t,e,n){const i=this.cache,r=e.length,s=ef(n,r);fn(i,s)||(t.uniform1iv(this.addr,s),dn(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=tf(p1):o=h1;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||o,s[a])}function gA(t,e,n){const i=this.cache,r=e.length,s=ef(n,r);fn(i,s)||(t.uniform1iv(this.addr,s),dn(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||v1,s[o])}function vA(t,e,n){const i=this.cache,r=e.length,s=ef(n,r);fn(i,s)||(t.uniform1iv(this.addr,s),dn(i,s));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=tf(m1):o=_1;for(let a=0;a!==r;++a)n.setTextureCube(e[a]||o,s[a])}function _A(t,e,n){const i=this.cache,r=e.length,s=ef(n,r);fn(i,s)||(t.uniform1iv(this.addr,s),dn(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||g1,s[o])}function xA(t){switch(t){case 5126:return eA;case 35664:return tA;case 35665:return nA;case 35666:return iA;case 35674:return rA;case 35675:return sA;case 35676:return oA;case 5124:case 35670:return aA;case 35667:case 35671:return lA;case 35668:case 35672:return uA;case 35669:case 35673:return cA;case 5125:return fA;case 36294:return dA;case 36295:return hA;case 36296:return pA;case 35678:case 36198:case 36298:case 36306:case 35682:return mA;case 35679:case 36299:case 36307:return gA;case 35680:case 36300:case 36308:case 36293:return vA;case 36289:case 36303:case 36311:case 36292:return _A}}class MA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=jT(n.type)}}class yA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=xA(n.type)}}class SA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const cd=/(\w+)(\])?(\[|\.)?/g;function Vg(t,e){t.seq.push(e),t.map[e.id]=e}function wA(t,e,n){const i=t.name,r=i.length;for(cd.lastIndex=0;;){const s=cd.exec(i),o=cd.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){Vg(n,u===void 0?new MA(a,t,e):new yA(a,t,e));break}else{let h=n.map[a];h===void 0&&(h=new SA(a),Vg(n,h)),n=h}}}class Qu{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(n,o),l=e.getUniformLocation(n,a.name);wA(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function Wg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const EA=37297;let TA=0;function AA(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const Xg=new ut;function bA(t){St._getMatrix(Xg,St.workingColorSpace,t);const e=`mat3( ${Xg.elements.map(n=>n.toFixed(4))} )`;switch(St.getTransfer(t)){case Rc:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return st("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Yg(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+AA(t.getShaderSource(e),a)}else return s}function RA(t,e){const n=bA(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const CA={[c0]:"Linear",[f0]:"Reinhard",[d0]:"Cineon",[Qc]:"ACESFilmic",[p0]:"AgX",[m0]:"Neutral",[h0]:"Custom"};function PA(t,e){const n=CA[e];return n===void 0?(st("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const yu=new z;function LA(){St.getLuminanceCoefficients(yu);const t=yu.x.toFixed(4),e=yu.y.toFixed(4),n=yu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function IA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ua).join(`
`)}function DA(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function NA(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function Ua(t){return t!==""}function qg(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $g(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const UA=/^[ \t]*#include +<([\w\d./]+)>/gm;function ap(t){return t.replace(UA,FA)}function FA(t,e){const n=ht[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ap(n)}const OA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kg(t){return t.replace(OA,zA)}function zA(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Zg(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const kA={[Xu]:"SHADOWMAP_TYPE_PCF",[Na]:"SHADOWMAP_TYPE_VSM"};function BA(t){return kA[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const HA={[ml]:"ENVMAP_MODE_REFRACTION"};function GA(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":HA[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const VA={[Zc]:"ENVMAP_BLENDING_MULTIPLY",[TS]:"ENVMAP_BLENDING_MIX",[AS]:"ENVMAP_BLENDING_ADD"};function WA(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":VA[t.combine]||"ENVMAP_BLENDING_NONE"}function XA(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=BA(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=GA(n),h=WA(n),d=IA(n),m=DA(s),g=r.createProgram();let _,v,c=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Ua).join(`
`),_.length>0&&(_+=`
`),v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Ua).join(`
`),v.length>0&&(v+=`
`)):(_=[Zg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ua).join(`
`),v=[Zg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",n.envMap?"#define "+h:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==yr?"#define TONE_MAPPING":"",n.toneMapping!==yr?ht.tonemapping_pars_fragment:"",n.toneMapping!==yr?PA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,RA("linearToOutputTexel",n.outputColorSpace),LA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ua).join(`
`)),o=ap(o),o=qg(o,n),o=$g(o,n),a=ap(a),a=qg(a,n),a=$g(a,n),o=Kg(o),a=Kg(a),n.isRawShaderMaterial!==!0&&(c=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,v=["#define varying in",n.glslVersion===eg?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===eg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const p=c+_+o,y=c+v+a,M=Wg(r,r.VERTEX_SHADER,p),E=Wg(r,r.FRAGMENT_SHADER,y);r.attachShader(g,M),r.attachShader(g,E),n.index0AttributeName!==void 0?r.bindAttribLocation(g,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function w(A){if(t.debug.checkShaderErrors){const C=r.getProgramInfoLog(g)||"",D=r.getShaderInfoLog(M)||"",N=r.getShaderInfoLog(E)||"",P=C.trim(),V=D.trim(),J=N.trim();let G=!0,W=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(G=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,g,M,E);else{const k=Yg(r,M,"vertex"),F=Yg(r,E,"fragment");Lt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+k+`
`+F)}else P!==""?st("WebGLProgram: Program Info Log:",P):(V===""||J==="")&&(W=!1);W&&(A.diagnostics={runnable:G,programLog:P,vertexShader:{log:V,prefix:_},fragmentShader:{log:J,prefix:v}})}r.deleteShader(M),r.deleteShader(E),x=new Qu(r,g),S=NA(r,g)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let L=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(g,EA)),L},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=TA++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=E,this}let YA=0;class qA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new $A(e),n.set(e,i)),i}}class $A{constructor(e){this.id=YA++,this.code=e,this.usedTimes=0}}function KA(t){return t===ks||t===Tc||t===Ac}function ZA(t,e,n,i,r,s){const o=new Kx,a=new qA,l=new Set,u=[],f=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,S,L,A,C,D){const N=A.fog,P=C.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=e.get(x.envMap||V,J),W=d[x.type];let k=i.precision;x.precision!==null&&(k=i.getMaxPrecision(x.precision),k!==x.precision&&st("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));const F=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,q=F!==void 0?F.length:0;let he=0;P.morphAttributes.position!==void 0&&(he=1),P.morphAttributes.normal!==void 0&&(he=2),P.morphAttributes.color!==void 0&&(he=3);let ue,Y,ne,fe;if(W){const Ee=Ji[W];ue=Ee.vertexShader,Y=Ee.fragmentShader}else{ue=x.vertexShader,Y=x.fragmentShader;const Ee=a.getVertexShaderStage(x),Qe=a.getFragmentShaderStage(x);a.update(x,Ee,Qe),ne=Ee.id,fe=Qe.id}const me=t.getRenderTarget(),ve=t.state.buffers.depth.getReversed(),Ce=C.isInstancedMesh===!0,Xe=C.isBatchedMesh===!0,ae=!!x.map,ye=!!x.matcap,De=!!G,Me=De&&G.isPMREMTexture===!0,Ue=!!x.aoMap,Re=!!x.lightMap,ce=!!x.bumpMap&&x.wireframe===!1,Fe=!!x.normalMap,nt=!!x.displacementMap,tt=!!x.emissiveMap,et=!!x.metalnessMap,Et=!!x.roughnessMap,Pt=x.anisotropy>0,X=x.clearcoat>0,kt=x.diffuseRoughness>0,ft=x.dispersion>0,Tt=x.retroreflectivity>0,be=x.iridescence>0,mt=x.sheen>0,ke=x.transmission>0,Ze=Pt&&!!x.anisotropyMap,R=X&&!!x.clearcoatMap,T=X&&!!x.clearcoatNormalMap,K=X&&!!x.clearcoatRoughnessMap,_e=kt&&!!x.diffuseRoughnessMap,I=be&&!!x.iridescenceMap,j=be&&!!x.iridescenceThicknessMap,oe=mt&&!!x.sheenColorMap,Z=mt&&!!x.sheenRoughnessMap,Q=!!x.specularMap,ge=!!x.specularColorMap,U=!!x.specularIntensityMap,se=ke&&!!x.transmissionMap,ie=ke&&!!x.thicknessMap,we=!!x.gradientMap,Se=!!x.alphaMap,O=x.alphaTest>0,ee=!!x.alphaHash,pe=!!x.extensions;let $=yr;x.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&($=t.toneMapping);const xe=Me?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Be={shaderID:W,shaderType:x.type,shaderName:x.name,vertexShader:ue,fragmentShader:Y,defines:x.defines,customVertexShaderID:ne,customFragmentShaderID:fe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:Xe,batchingColor:Xe&&C._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&C.instanceColor!==null,instancingMorph:Ce&&C.morphTexture!==null,outputColorSpace:me===null?t.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ae,matcap:ye,envMap:De,envMapMode:De&&G.mapping,envMapPMREM:Me,envMapMaxLod:Me?xe.length-1:null,envMapSize:Me?xe[0].width:null,aoMap:Ue,lightMap:Re,bumpMap:ce,normalMap:Fe,displacementMap:nt,emissiveMap:tt,normalMapObjectSpace:Fe&&x.normalMapType===CS,normalMapTangentSpace:Fe&&x.normalMapType===Wo,packedNormalMap:Fe&&x.normalMapType===Wo&&KA(x.normalMap.format),metalnessMap:et,roughnessMap:Et,anisotropy:Pt,anisotropyMap:Ze,clearcoat:X,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:K,diffuseRoughness:kt,diffuseRoughnessMap:_e,dispersion:ft,retroreflection:Tt,iridescence:be,iridescenceMap:I,iridescenceThicknessMap:j,sheen:mt,sheenColorMap:oe,sheenRoughnessMap:Z,specularMap:Q,specularColorMap:ge,specularIntensityMap:U,transmission:ke,transmissionMap:se,thicknessMap:ie,gradientMap:we,opaque:x.transparent===!1&&x.blending===Ka&&x.alphaToCoverage===!1,alphaMap:Se,alphaTest:O,alphaHash:ee,combine:x.combine,mapUv:ae&&m(x.map.channel),aoMapUv:Ue&&m(x.aoMap.channel),lightMapUv:Re&&m(x.lightMap.channel),bumpMapUv:ce&&m(x.bumpMap.channel),normalMapUv:Fe&&m(x.normalMap.channel),displacementMapUv:nt&&m(x.displacementMap.channel),emissiveMapUv:tt&&m(x.emissiveMap.channel),metalnessMapUv:et&&m(x.metalnessMap.channel),roughnessMapUv:Et&&m(x.roughnessMap.channel),anisotropyMapUv:Ze&&m(x.anisotropyMap.channel),clearcoatMapUv:R&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&m(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&m(x.diffuseRoughnessMap.channel),iridescenceMapUv:I&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:j&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&m(x.sheenRoughnessMap.channel),specularMapUv:Q&&m(x.specularMap.channel),specularColorMapUv:ge&&m(x.specularColorMap.channel),specularIntensityMapUv:U&&m(x.specularIntensityMap.channel),transmissionMapUv:se&&m(x.transmissionMap.channel),thicknessMapUv:ie&&m(x.thicknessMap.channel),alphaMapUv:Se&&m(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Fe||Pt),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!P.attributes.uv&&(ae||Se),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&Fe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ve,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:he,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:t.shadowMap.enabled&&L.length>0,shadowMapType:t.shadowMap.type,toneMapping:$,decodeVideoTexture:ae&&x.map.isVideoTexture===!0&&St.getTransfer(x.map.colorSpace)===Dt,decodeVideoTextureEmissive:tt&&x.emissiveMap.isVideoTexture===!0&&St.getTransfer(x.emissiveMap.colorSpace)===Dt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Zn,flipSided:x.side===Dn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:pe&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&x.extensions.multiDraw===!0||Xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function _(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const L in x.defines)S.push(L),S.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(v(S,x),c(S,x),S.push(t.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function v(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function c(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function p(x){const S=d[x.type];let L;if(S){const A=Ji[S];L=Ml.clone(A.uniforms)}else L=x.uniforms;return L}function y(x,S){let L=f.get(S);return L!==void 0?++L.usedTimes:(L=new XA(t,S,x,r),u.push(L),f.set(S,L)),L}function M(x){if(--x.usedTimes===0){const S=u.indexOf(x);u[S]=u[u.length-1],u.pop(),f.delete(x.cacheKey),x.destroy()}}function E(x){a.remove(x)}function w(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:p,acquireProgram:y,releaseProgram:M,releaseShaderCache:E,programs:u,dispose:w}}function QA(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function JA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Qg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Jg(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function a(d,m,g,_,v,c){let p=t[e];return p===void 0?(p={id:d.id,object:d,geometry:m,material:g,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:v,group:c},t[e]=p):(p.id=d.id,p.object=d,p.geometry=m,p.material=g,p.materialVariant=o(d),p.groupOrder=_,p.renderOrder=d.renderOrder,p.z=v,p.group=c),e++,p}function l(d,m,g,_,v,c,p){p.reversedDepth===!0&&(v=-v);const y=a(d,m,g,_,v,c);g.transmission>0?i.push(y):g.transparent===!0?r.push(y):n.push(y)}function u(d,m,g,_,v,c){const p=a(d,m,g,_,v,c);g.transmission>0?i.unshift(p):g.transparent===!0?r.unshift(p):n.unshift(p)}function f(d,m){n.length>1&&n.sort(d||JA),i.length>1&&i.sort(m||Qg),r.length>1&&r.sort(m||Qg)}function h(){for(let d=e,m=t.length;d<m;d++){const g=t[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:h,sort:f}}function jA(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new Jg,t.set(i,[o])):r>=s.length?(o=new Jg,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function eb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new z,color:new He};break;case"SpotLight":n={position:new z,direction:new z,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new z,color:new He,distance:0,decay:0};break;case"HemisphereLight":n={direction:new z,skyColor:new He,groundColor:new He};break;case"RectAreaLight":n={color:new He,position:new z,halfWidth:new z,halfHeight:new z};break}return t[e.id]=n,n}}}function tb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let nb=0;function ib(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function rb(t){const e=new eb,n=tb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new z);const r=new z,s=new Nt,o=new Nt;function a(u){let f=0,h=0,d=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let m=0,g=0,_=0,v=0,c=0,p=0,y=0,M=0,E=0,w=0,x=0,S=0,L=0,A=0;u.sort(ib);for(let D=0,N=u.length;D<N;D++){const P=u[D],V=P.color,J=P.intensity,G=P.distance;let W=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ks?W=P.shadow.map.texture:W=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)f+=V.r*J,h+=V.g*J,d+=V.b*J;else if(P.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(P.sh.coefficients[k],J);A++}else if(P.isSunLight){const k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const F=P.shadow,q=n.get(P);q.shadowIntensity=F.intensity,q.shadowBias=F.bias,q.shadowNormalBias=F.normalBias,q.shadowRadius=F.radius,q.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),i.sunShadow[g]=q,i.sunShadowMap[g]=W;const he=F.getViewportCount();for(let ue=0;ue<he;ue++)i.sunShadowMatrix[_+ue]=F.getMatrix(ue),i.sunShadowCascade[_+ue]=F._cascadeData[ue];_+=he,g++}i.sun[m]=k,m++}else if(P.isDirectionalLight){const k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const F=P.shadow,q=n.get(P);q.shadowIntensity=F.intensity,q.shadowBias=F.bias,q.shadowNormalBias=F.normalBias,q.shadowRadius=F.radius,q.shadowMapSize=F.mapSize,i.directionalShadow[v]=q,i.directionalShadowMap[v]=W,i.directionalShadowMatrix[v]=P.shadow.matrix,E++}i.directional[v]=k,v++}else if(P.isSpotLight){const k=e.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(V).multiplyScalar(J),k.distance=G,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,i.spot[p]=k;const F=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,F.updateMatrices(P),P.castShadow&&L++),i.spotLightMatrix[p]=F.matrix,P.castShadow){const q=n.get(P);q.shadowIntensity=F.intensity,q.shadowBias=F.bias,q.shadowNormalBias=F.normalBias,q.shadowRadius=F.radius,q.shadowMapSize=F.mapSize,i.spotShadow[p]=q,i.spotShadowMap[p]=W,x++}p++}else if(P.isRectAreaLight){const k=e.get(P);k.color.copy(V).multiplyScalar(J),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),i.rectArea[y]=k,y++}else if(P.isPointLight){const k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){const F=P.shadow,q=n.get(P);q.shadowIntensity=F.intensity,q.shadowBias=F.bias,q.shadowNormalBias=F.normalBias,q.shadowRadius=F.radius,q.shadowMapSize=F.mapSize,q.shadowCameraNear=F.camera.near,q.shadowCameraFar=F.camera.far,i.pointShadow[c]=q,i.pointShadowMap[c]=W,i.pointShadowMatrix[c]=P.shadow.matrix,w++}i.point[c]=k,c++}else if(P.isHemisphereLight){const k=e.get(P);k.skyColor.copy(P.color).multiplyScalar(J),k.groundColor.copy(P.groundColor).multiplyScalar(J),i.hemi[M]=k,M++}}y>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ze.LTC_FLOAT_1,i.rectAreaLTC2=ze.LTC_FLOAT_2):(i.rectAreaLTC1=ze.LTC_HALF_1,i.rectAreaLTC2=ze.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=d;const C=i.hash;(C.sunLength!==m||C.directionalLength!==v||C.pointLength!==c||C.spotLength!==p||C.rectAreaLength!==y||C.hemiLength!==M||C.numSunShadows!==g||C.numDirectionalShadows!==E||C.numPointShadows!==w||C.numSpotShadows!==x||C.numSpotMaps!==S||C.numLightProbes!==A)&&(i.sun.length=m,i.directional.length=v,i.spot.length=p,i.rectArea.length=y,i.point.length=c,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=A,C.sunLength=m,C.directionalLength=v,C.pointLength=c,C.spotLength=p,C.rectAreaLength=y,C.hemiLength=M,C.numSunShadows=g,C.numDirectionalShadows=E,C.numPointShadows=w,C.numSpotShadows=x,C.numSpotMaps=S,C.numLightProbes=A,i.version=nb++)}function l(u,f){let h=0,d=0,m=0,g=0,_=0,v=0;const c=f.matrixWorldInverse;for(let p=0,y=u.length;p<y;p++){const M=u[p];if(M.isSunLight){const E=i.sun[h];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(c),h++}else if(M.isDirectionalLight){const E=i.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(c),d++}else if(M.isSpotLight){const E=i.spot[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(c),E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(c),g++}else if(M.isRectAreaLight){const E=i.rectArea[_];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(c),o.identity(),s.copy(M.matrixWorld),s.premultiply(c),o.extractRotation(s),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){const E=i.point[m];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(c),m++}else if(M.isHemisphereLight){const E=i.hemi[v];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(c),v++}}}return{setup:a,setupView:l,state:i}}function jg(t){const e=new rb(t),n=[],i=[],r=[];function s(h){f.camera=h,n.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):n.push(h)}function a(h){i.push(h)}function l(){e.setup(n),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function u(h){e.setupView(n,h)}const f={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function sb(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new jg(t),e.set(r,[a])):s>=o.length?(a=new jg(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const ob=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ab=`uniform sampler2D shadow_pass;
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
}`,lb=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],ub=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],ev=new Nt,wa=new z,fd=new z;function cb(t,e,n){let i=new xl;const r=new Ke,s=new Ke,o=new $t,a=new ww,l=new Ew,u={},f=n.maxTextureSize,h={[zs]:Dn,[Dn]:zs,[Zn]:Zn},d=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:ob,fragmentShader:ab}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const g=new tn;g.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new $e(g,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xu;let c=this.type;this.render=function(w,x,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||w.length===0)return;this.type===Nx&&(st("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xu);const L=t.getRenderTarget(),A=t.getActiveCubeFace(),C=t.getActiveMipmapLevel(),D=t.state;D.setBlending(Is),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const N=c!==this.type;N&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(V=>V.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,V=w.length;P<V;P++){const J=w[P],G=J.shadow;if(G===void 0){st("WebGLShadowMap:",J,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const W=G.getFrameExtents();r.multiply(W),s.copy(G.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/W.x),r.x=s.x*W.x,G.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/W.y),r.y=s.y*W.y,G.mapSize.y=s.y));const k=t.state.buffers.depth.getReversed();if(G.camera._reversedDepth=k,G.map===null||N===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Na){if(J.isPointLight){st("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Gn(r.x,r.y,{format:ks,type:Hn,minFilter:jn,magFilter:jn,generateMipmaps:!1}),G.map.texture.name=J.name+".shadowMap",G.map.depthTexture=new Xo(r.x,r.y,ki),G.map.depthTexture.name=J.name+".shadowMapDepth",G.map.depthTexture.format=fs,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=yn,G.map.depthTexture.magFilter=yn}else J.isPointLight?(G.map=new L0(r.x),G.map.depthTexture=new n1(r.x,rr)):(G.map=new Gn(r.x,r.y),G.map.depthTexture=new Xo(r.x,r.y,rr)),G.map.depthTexture.name=J.name+".shadowMap",G.map.depthTexture.format=fs,this.type===Xu?(G.map.depthTexture.compareFunction=k?Xx:Wx,G.map.depthTexture.minFilter=jn,G.map.depthTexture.magFilter=jn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=yn,G.map.depthTexture.magFilter=yn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==r.x||G.map.height!==r.y)&&G.map.setSize(r.x,r.y);const F=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();J.isPointLight!==!0&&G.updateMatrices(J,S);const q=G.camera.layers.mask&4294967294?G.camera.layers:S.layers;for(let he=0;he<F;he++){const ue=G.getCamera(he);if(J.isPointLight){const Y=G.camera,ne=G.matrix,fe=J.distance||Y.far;fe!==Y.far&&(Y.far=fe,Y.updateProjectionMatrix()),wa.setFromMatrixPosition(J.matrixWorld),Y.position.copy(wa),fd.copy(Y.position),fd.add(lb[he]),Y.up.copy(ub[he]),Y.lookAt(fd),Y.updateMatrixWorld(),ne.makeTranslation(-wa.x,-wa.y,-wa.z),ev.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),G._frustum.setFromProjectionMatrix(ev,Y.coordinateSystem,Y.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)t.setRenderTarget(G.map,he),t.clear();else{he===0&&(t.setRenderTarget(G.map),t.clear());const Y=G.getViewport(he);o.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),D.viewport(o)}i=G.getFrustum(he),M(x,S,ue,J,q,this.type)}G.isPointLightShadow!==!0&&this.type===Na&&p(G,S),G.needsUpdate=!1}c=this.type,v.needsUpdate=!1,t.setRenderTarget(L,A,C)};function p(w,x){const S=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null?w.mapPass=new Gn(r.x,r.y,{format:ks,type:Hn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(x,null,S,d,_,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(x,null,S,m,_,null)}function y(w,x,S,L){let A=null;const C=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)A=C;else if(A=S.isPointLight===!0?l:a,t.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const D=A.uuid,N=x.uuid;let P=u[D];P===void 0&&(P={},u[D]=P);let V=P[N];V===void 0&&(V=A.clone(),P[N]=V,x.addEventListener("dispose",E)),A=V}if(A.visible=x.visible,A.wireframe=x.wireframe,L===Na?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:h[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const D=t.properties.get(A);D.light=S}return A}function M(w,x,S,L,A,C){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===Na)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const P=e.update(w),V=w.material;if(Array.isArray(V)){const J=P.groups;for(let G=0,W=J.length;G<W;G++){const k=J[G],F=V[k.materialIndex];if(F&&F.visible){const q=y(w,F,L,C);w.onBeforeShadow(t,w,x,S,P,q,k),t.renderBufferDirect(S,null,P,q,w,k),w.onAfterShadow(t,w,x,S,P,q,k)}}}else if(V.visible){const J=y(w,V,L,C);w.onBeforeShadow(t,w,x,S,P,J,null),t.renderBufferDirect(S,null,P,J,w,null),w.onAfterShadow(t,w,x,S,P,J,null)}}const N=w.children;for(let P=0,V=N.length;P<V;P++)M(N[P],x,S,L,A,C)}function E(w){w.target.removeEventListener("dispose",E);for(const S in u){const L=u[S],A=w.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}}function fb(t,e){function n(){let U=!1;const se=new $t;let ie=null;const we=new $t(0,0,0,0);return{setMask:function(Se){ie!==Se&&!U&&(t.colorMask(Se,Se,Se,Se),ie=Se)},setLocked:function(Se){U=Se},setClear:function(Se,O,ee,pe,$){$===!0&&(Se*=pe,O*=pe,ee*=pe),se.set(Se,O,ee,pe),we.equals(se)===!1&&(t.clearColor(Se,O,ee,pe),we.copy(se))},reset:function(){U=!1,ie=null,we.set(-1,0,0,0)}}}function i(){let U=!1,se=!1,ie=null,we=null,Se=null;return{setReversed:function(O){if(se!==O){const ee=e.get("EXT_clip_control");O?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),se=O;const pe=Se;Se=null,this.setClear(pe)}},getReversed:function(){return se},setTest:function(O){O?ve(t.DEPTH_TEST):Ce(t.DEPTH_TEST)},setMask:function(O){ie!==O&&!U&&(t.depthMask(O),ie=O)},setFunc:function(O){if(se&&(O=HS[O]),we!==O){switch(O){case xh:t.depthFunc(t.NEVER);break;case Mh:t.depthFunc(t.ALWAYS);break;case yh:t.depthFunc(t.LESS);break;case pl:t.depthFunc(t.LEQUAL);break;case Sh:t.depthFunc(t.EQUAL);break;case wh:t.depthFunc(t.GEQUAL);break;case Eh:t.depthFunc(t.GREATER);break;case Th:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}we=O}},setLocked:function(O){U=O},setClear:function(O){Se!==O&&(Se=O,se&&(O=1-O),t.clearDepth(O))},reset:function(){U=!1,ie=null,we=null,Se=null,se=!1}}}function r(){let U=!1,se=null,ie=null,we=null,Se=null,O=null,ee=null,pe=null,$=null;return{setTest:function(xe){U||(xe?ve(t.STENCIL_TEST):Ce(t.STENCIL_TEST))},setMask:function(xe){se!==xe&&!U&&(t.stencilMask(xe),se=xe)},setFunc:function(xe,Be,Ee){(ie!==xe||we!==Be||Se!==Ee)&&(t.stencilFunc(xe,Be,Ee),ie=xe,we=Be,Se=Ee)},setOp:function(xe,Be,Ee){(O!==xe||ee!==Be||pe!==Ee)&&(t.stencilOp(xe,Be,Ee),O=xe,ee=Be,pe=Ee)},setLocked:function(xe){U=xe},setClear:function(xe){$!==xe&&(t.clearStencil(xe),$=xe)},reset:function(){U=!1,se=null,ie=null,we=null,Se=null,O=null,ee=null,pe=null,$=null}}}const s=new n,o=new i,a=new r;let l={};const u=new WeakMap;let f={},h={},d={},m=new WeakMap,g=[],_=null,v=!1,c=null,p=null,y=null,M=null,E=null,w=null,x=null,S=new He(0,0,0),L=0,A=!1,C=null,D=null,N=null,P=null,V=null;const J=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,W=0;const k=t.getParameter(t.VERSION);k.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(k)[1]),G=W>=1):k.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),G=W>=2);let F=null,q={};const he=t.getParameter(t.SCISSOR_BOX),ue=t.getParameter(t.VIEWPORT),Y=new $t().fromArray(he),ne=new $t().fromArray(ue);function fe(U,se,ie,we){const Se=new Uint8Array(4),O=t.createTexture();t.bindTexture(U,O),t.texParameteri(U,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(U,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ee=0;ee<ie;ee++)U===t.TEXTURE_3D||U===t.TEXTURE_2D_ARRAY?t.texImage3D(se,0,t.RGBA,1,1,we,0,t.RGBA,t.UNSIGNED_BYTE,Se):t.texImage2D(se+ee,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Se);return O}const me={};me[t.TEXTURE_2D]=fe(t.TEXTURE_2D,t.TEXTURE_2D,1),me[t.TEXTURE_CUBE_MAP]=fe(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[t.TEXTURE_2D_ARRAY]=fe(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),me[t.TEXTURE_3D]=fe(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(t.DEPTH_TEST),o.setFunc(pl),ce(!1),Fe(Qm),ve(t.CULL_FACE),Ue(Is);function ve(U){f[U]!==!0&&(t.enable(U),f[U]=!0)}function Ce(U){f[U]!==!1&&(t.disable(U),f[U]=!1)}function Xe(U,se){return d[U]!==se?(t.bindFramebuffer(U,se),d[U]=se,U===t.DRAW_FRAMEBUFFER&&(d[t.FRAMEBUFFER]=se),U===t.FRAMEBUFFER&&(d[t.DRAW_FRAMEBUFFER]=se),!0):!1}function ae(U,se){let ie=g,we=!1;if(U){ie=m.get(se),ie===void 0&&(ie=[],m.set(se,ie));const Se=U.textures;if(ie.length!==Se.length||ie[0]!==t.COLOR_ATTACHMENT0){for(let O=0,ee=Se.length;O<ee;O++)ie[O]=t.COLOR_ATTACHMENT0+O;ie.length=Se.length,we=!0}}else ie[0]!==t.BACK&&(ie[0]=t.BACK,we=!0);we&&t.drawBuffers(ie)}function ye(U){return _!==U?(t.useProgram(U),_=U,!0):!1}const De={[ho]:t.FUNC_ADD,[lS]:t.FUNC_SUBTRACT,[uS]:t.FUNC_REVERSE_SUBTRACT};De[cS]=t.MIN,De[fS]=t.MAX;const Me={[dS]:t.ZERO,[hS]:t.ONE,[pS]:t.SRC_COLOR,[Ux]:t.SRC_ALPHA,[MS]:t.SRC_ALPHA_SATURATE,[_S]:t.DST_COLOR,[gS]:t.DST_ALPHA,[mS]:t.ONE_MINUS_SRC_COLOR,[Fx]:t.ONE_MINUS_SRC_ALPHA,[xS]:t.ONE_MINUS_DST_COLOR,[vS]:t.ONE_MINUS_DST_ALPHA,[yS]:t.CONSTANT_COLOR,[SS]:t.ONE_MINUS_CONSTANT_COLOR,[wS]:t.CONSTANT_ALPHA,[ES]:t.ONE_MINUS_CONSTANT_ALPHA};function Ue(U,se,ie,we,Se,O,ee,pe,$,xe){if(U===Is){v===!0&&(Ce(t.BLEND),v=!1);return}if(v===!1&&(ve(t.BLEND),v=!0),U!==aS){if(U!==c||xe!==A){if((p!==ho||E!==ho)&&(t.blendEquation(t.FUNC_ADD),p=ho,E=ho),xe)switch(U){case Ka:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ec:t.blendFunc(t.ONE,t.ONE);break;case Jm:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case jm:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Lt("WebGLState: Invalid blending: ",U);break}else switch(U){case Ka:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ec:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Jm:Lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jm:Lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Lt("WebGLState: Invalid blending: ",U);break}y=null,M=null,w=null,x=null,S.set(0,0,0),L=0,c=U,A=xe}return}Se=Se||se,O=O||ie,ee=ee||we,(se!==p||Se!==E)&&(t.blendEquationSeparate(De[se],De[Se]),p=se,E=Se),(ie!==y||we!==M||O!==w||ee!==x)&&(t.blendFuncSeparate(Me[ie],Me[we],Me[O],Me[ee]),y=ie,M=we,w=O,x=ee),(pe.equals(S)===!1||$!==L)&&(t.blendColor(pe.r,pe.g,pe.b,$),S.copy(pe),L=$),c=U,A=!1}function Re(U,se){U.side===Zn?Ce(t.CULL_FACE):ve(t.CULL_FACE);let ie=U.side===Dn;se&&(ie=!ie),ce(ie),U.blending===Ka&&U.transparent===!1?Ue(Is):Ue(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const we=U.stencilWrite;a.setTest(we),we&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),tt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ve(t.SAMPLE_ALPHA_TO_COVERAGE):Ce(t.SAMPLE_ALPHA_TO_COVERAGE)}function ce(U){C!==U&&(U?t.frontFace(t.CW):t.frontFace(t.CCW),C=U)}function Fe(U){U!==sS?(ve(t.CULL_FACE),U!==D&&(U===Qm?t.cullFace(t.BACK):U===oS?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ce(t.CULL_FACE),D=U}function nt(U){U!==N&&(G&&t.lineWidth(U),N=U)}function tt(U,se,ie){U?(ve(t.POLYGON_OFFSET_FILL),(P!==se||V!==ie)&&(P=se,V=ie,o.getReversed()&&(se=-se,ie=-ie),t.polygonOffset(se,ie))):Ce(t.POLYGON_OFFSET_FILL)}function et(U){U?ve(t.SCISSOR_TEST):Ce(t.SCISSOR_TEST)}function Et(U){U===void 0&&(U=t.TEXTURE0+J-1),F!==U&&(t.activeTexture(U),F=U)}function Pt(U,se,ie){ie===void 0&&(F===null?ie=t.TEXTURE0+J-1:ie=F);let we=q[ie];we===void 0&&(we={type:void 0,texture:void 0},q[ie]=we),(we.type!==U||we.texture!==se)&&(F!==ie&&(t.activeTexture(ie),F=ie),t.bindTexture(U,se||me[U]),we.type=U,we.texture=se)}function X(){const U=q[F];U!==void 0&&U.type!==void 0&&(t.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function kt(){try{t.compressedTexImage2D(...arguments)}catch(U){Lt("WebGLState:",U)}}function ft(){try{t.compressedTexImage3D(...arguments)}catch(U){Lt("WebGLState:",U)}}function Tt(){try{t.texSubImage2D(...arguments)}catch(U){Lt("WebGLState:",U)}}function be(){try{t.texSubImage3D(...arguments)}catch(U){Lt("WebGLState:",U)}}function mt(){try{t.compressedTexSubImage2D(...arguments)}catch(U){Lt("WebGLState:",U)}}function ke(){try{t.compressedTexSubImage3D(...arguments)}catch(U){Lt("WebGLState:",U)}}function Ze(){try{t.texStorage2D(...arguments)}catch(U){Lt("WebGLState:",U)}}function R(){try{t.texStorage3D(...arguments)}catch(U){Lt("WebGLState:",U)}}function T(){try{t.texImage2D(...arguments)}catch(U){Lt("WebGLState:",U)}}function K(){try{t.texImage3D(...arguments)}catch(U){Lt("WebGLState:",U)}}function _e(U){return h[U]!==void 0?h[U]:t.getParameter(U)}function I(U,se){h[U]!==se&&(t.pixelStorei(U,se),h[U]=se)}function j(U){Y.equals(U)===!1&&(t.scissor(U.x,U.y,U.z,U.w),Y.copy(U))}function oe(U){ne.equals(U)===!1&&(t.viewport(U.x,U.y,U.z,U.w),ne.copy(U))}function Z(U,se){let ie=u.get(se);ie===void 0&&(ie=new WeakMap,u.set(se,ie));let we=ie.get(U);we===void 0&&(we=t.getUniformBlockIndex(se,U.name),t.uniformBlockBinding(se,we,we),ie.set(U,we))}function Q(U,se,ie){const Se=u.get(se).get(U);l[Se]!==ie&&(t.bindBufferBase(t.UNIFORM_BUFFER,Se,ie),l[Se]=ie)}function ge(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),f={},h={},F=null,q={},d={},l={},m=new WeakMap,g=[],_=null,v=!1,c=null,p=null,y=null,M=null,E=null,w=null,x=null,S=new He(0,0,0),L=0,A=!1,C=null,D=null,N=null,P=null,V=null,Y.set(0,0,t.canvas.width,t.canvas.height),ne.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ve,disable:Ce,bindFramebuffer:Xe,drawBuffers:ae,useProgram:ye,setBlending:Ue,setMaterial:Re,setFlipSided:ce,setCullFace:Fe,setLineWidth:nt,setPolygonOffset:tt,setScissorTest:et,activeTexture:Et,bindTexture:Pt,unbindTexture:X,compressedTexImage2D:kt,compressedTexImage3D:ft,texImage2D:T,texImage3D:K,pixelStorei:I,getParameter:_e,updateUBOMapping:Z,uniformBlockBinding:Q,texStorage2D:Ze,texStorage3D:R,texSubImage2D:Tt,texSubImage3D:be,compressedTexSubImage2D:mt,compressedTexSubImage3D:ke,scissor:j,viewport:oe,reset:ge}}function db(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ke,f=new WeakMap,h=new Set;let d;const m=new WeakMap,g=new Set,_=new FinalizationRegistry(R=>g.delete(R));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function c(R,T){return v?new OffscreenCanvas(R,T):Cc("canvas")}function p(R,T,K){let _e=1;const I=Ze(R);if((I.width>K||I.height>K)&&(_e=K/Math.max(I.width,I.height)),_e<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const j=Math.floor(_e*I.width),oe=Math.floor(_e*I.height);d===void 0&&(d=c(j,oe));const Z=T?c(j,oe):d;return Z.width=j,Z.height=oe,Z.getContext("2d").drawImage(R,0,0,j,oe),st("WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+j+"x"+oe+")."),Z}else return"data"in R&&st("WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),R;return R}function y(R){return R.generateMipmaps}function M(R){t.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?t.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function w(R,T,K,_e,I,j=!1){if(R!==null){if(t[R]!==void 0)return t[R];st("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let oe;_e&&(oe=e.get("EXT_texture_norm16"),oe||st("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=T;if(T===t.RED&&(K===t.FLOAT&&(Z=t.R32F),K===t.HALF_FLOAT&&(Z=t.R16F),K===t.UNSIGNED_BYTE&&(Z=t.R8),K===t.UNSIGNED_SHORT&&oe&&(Z=oe.R16_EXT),K===t.SHORT&&oe&&(Z=oe.R16_SNORM_EXT)),T===t.RED_INTEGER&&(K===t.UNSIGNED_BYTE&&(Z=t.R8UI),K===t.UNSIGNED_SHORT&&(Z=t.R16UI),K===t.UNSIGNED_INT&&(Z=t.R32UI),K===t.BYTE&&(Z=t.R8I),K===t.SHORT&&(Z=t.R16I),K===t.INT&&(Z=t.R32I)),T===t.RG&&(K===t.FLOAT&&(Z=t.RG32F),K===t.HALF_FLOAT&&(Z=t.RG16F),K===t.UNSIGNED_BYTE&&(Z=t.RG8),K===t.UNSIGNED_SHORT&&oe&&(Z=oe.RG16_EXT),K===t.SHORT&&oe&&(Z=oe.RG16_SNORM_EXT)),T===t.RG_INTEGER&&(K===t.UNSIGNED_BYTE&&(Z=t.RG8UI),K===t.UNSIGNED_SHORT&&(Z=t.RG16UI),K===t.UNSIGNED_INT&&(Z=t.RG32UI),K===t.BYTE&&(Z=t.RG8I),K===t.SHORT&&(Z=t.RG16I),K===t.INT&&(Z=t.RG32I)),T===t.RGB_INTEGER&&(K===t.UNSIGNED_BYTE&&(Z=t.RGB8UI),K===t.UNSIGNED_SHORT&&(Z=t.RGB16UI),K===t.UNSIGNED_INT&&(Z=t.RGB32UI),K===t.BYTE&&(Z=t.RGB8I),K===t.SHORT&&(Z=t.RGB16I),K===t.INT&&(Z=t.RGB32I)),T===t.RGBA_INTEGER&&(K===t.UNSIGNED_BYTE&&(Z=t.RGBA8UI),K===t.UNSIGNED_SHORT&&(Z=t.RGBA16UI),K===t.UNSIGNED_INT&&(Z=t.RGBA32UI),K===t.BYTE&&(Z=t.RGBA8I),K===t.SHORT&&(Z=t.RGBA16I),K===t.INT&&(Z=t.RGBA32I)),T===t.RGB&&(K===t.UNSIGNED_SHORT&&oe&&(Z=oe.RGB16_EXT),K===t.SHORT&&oe&&(Z=oe.RGB16_SNORM_EXT),K===t.UNSIGNED_INT_5_9_9_9_REV&&(Z=t.RGB9_E5),K===t.UNSIGNED_INT_10F_11F_11F_REV&&(Z=t.R11F_G11F_B10F)),T===t.RGBA){const Q=j?Rc:St.getTransfer(I);K===t.FLOAT&&(Z=t.RGBA32F),K===t.HALF_FLOAT&&(Z=t.RGBA16F),K===t.UNSIGNED_BYTE&&(Z=Q===Dt?t.SRGB8_ALPHA8:t.RGBA8),K===t.UNSIGNED_SHORT&&oe&&(Z=oe.RGBA16_EXT),K===t.SHORT&&oe&&(Z=oe.RGBA16_SNORM_EXT),K===t.UNSIGNED_SHORT_4_4_4_4&&(Z=t.RGBA4),K===t.UNSIGNED_SHORT_5_5_5_1&&(Z=t.RGB5_A1)}return(Z===t.R16F||Z===t.R32F||Z===t.RG16F||Z===t.RG32F||Z===t.RGBA16F||Z===t.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(R,T){let K;return R?T===null||T===rr||T===Vo?K=t.DEPTH24_STENCIL8:T===ki?K=t.DEPTH32F_STENCIL8:T===vl&&(K=t.DEPTH24_STENCIL8,st("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===rr||T===Vo?K=t.DEPTH_COMPONENT24:T===ki?K=t.DEPTH_COMPONENT32F:T===vl&&(K=t.DEPTH_COMPONENT16),K}function S(R,T){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==yn&&R.minFilter!==jn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function L(R){const T=new WeakRef(R);i.get(R).__ref=T,g.add(T),_.register(R,T,T)}function A(R){const T=i.get(R).__ref;T!==void 0&&(g.delete(T),_.unregister(T))}function C(R){N(R.target)}function D(R){P(R.target)}function N(R){R.removeEventListener("dispose",C),A(R),J(R),R.isVideoTexture&&f.delete(R),R.isHTMLTexture&&h.delete(R)}function P(R){R.removeEventListener("dispose",D),A(R),W(R)}function V(){for(const R of g){const T=R.deref();T!==void 0&&(T.isRenderTarget===!0?P(T):N(T))}g.clear(),h.clear()}function J(R){const T=i.get(R);if(T.__webglInit===void 0)return;const K=R.source,_e=m.get(K);if(_e){const I=_e[T.__cacheKey];I.usedTimes--,I.usedTimes===0&&G(R),Object.keys(_e).length===0&&m.delete(K)}i.remove(R)}function G(R){const T=i.get(R);t.deleteTexture(T.__webglTexture);const K=R.source,_e=m.get(K);delete _e[T.__cacheKey],o.memory.textures--}function W(R){const T=i.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();const K=R.depthTexture;if(K&&K.renderTarget===R&&N(K),R.isWebGLCubeRenderTarget)for(let I=0;I<6;I++){if(Array.isArray(T.__webglFramebuffer[I]))for(let j=0;j<T.__webglFramebuffer[I].length;j++)t.deleteFramebuffer(T.__webglFramebuffer[I][j]);else t.deleteFramebuffer(T.__webglFramebuffer[I]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[I])}else{if(Array.isArray(T.__webglFramebuffer))for(let I=0;I<T.__webglFramebuffer.length;I++)t.deleteFramebuffer(T.__webglFramebuffer[I]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let I=0;I<T.__webglColorRenderbuffer.length;I++)T.__webglColorRenderbuffer[I]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[I]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const _e=R.textures;for(let I=0,j=_e.length;I<j;I++){const oe=i.get(_e[I]);oe.__webglTexture&&(t.deleteTexture(oe.__webglTexture),o.memory.textures--),i.remove(_e[I])}i.remove(R)}let k=0;function F(){k=0}function q(){return k}function he(R){k=R}function ue(){const R=k;return R>=r.maxTextures&&st("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),k+=1,R}function Y(R){const T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function ne(R,T){const K=i.get(R);if(R.isVideoTexture&&mt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&K.__version!==R.version){const _e=R.image;if(_e===null)st("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)st("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(K,R,T);return}}else R.isExternalTexture&&(K.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,K.__webglTexture,t.TEXTURE0+T)}function fe(R,T){const K=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){Re(K,R,T);return}else R.isExternalTexture&&(K.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,K.__webglTexture,t.TEXTURE0+T)}function me(R,T){const K=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){Re(K,R,T);return}n.bindTexture(t.TEXTURE_3D,K.__webglTexture,t.TEXTURE0+T)}function ve(R,T){const K=i.get(R);if(R.version>0&&K.__version!==R.version){ce(K,R,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,K.__webglTexture,t.TEXTURE0+T)}const Ce={[gl]:t.REPEAT,[_r]:t.CLAMP_TO_EDGE,[Ah]:t.MIRRORED_REPEAT},Xe={[yn]:t.NEAREST,[bS]:t.NEAREST_MIPMAP_NEAREST,[Kl]:t.NEAREST_MIPMAP_LINEAR,[jn]:t.LINEAR,[Of]:t.LINEAR_MIPMAP_NEAREST,[Qr]:t.LINEAR_MIPMAP_LINEAR},ae={[LS]:t.NEVER,[Yx]:t.ALWAYS,[IS]:t.LESS,[Wx]:t.LEQUAL,[DS]:t.EQUAL,[Xx]:t.GEQUAL,[NS]:t.GREATER,[US]:t.NOTEQUAL};function ye(R,T){if(T.type===ki&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===jn||T.magFilter===Of||T.magFilter===Kl||T.magFilter===Qr||T.minFilter===jn||T.minFilter===Of||T.minFilter===Kl||T.minFilter===Qr)&&st("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(R,t.TEXTURE_WRAP_S,Ce[T.wrapS]),t.texParameteri(R,t.TEXTURE_WRAP_T,Ce[T.wrapT]),(R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)&&t.texParameteri(R,t.TEXTURE_WRAP_R,Ce[T.wrapR]),t.texParameteri(R,t.TEXTURE_MAG_FILTER,Xe[T.magFilter]),t.texParameteri(R,t.TEXTURE_MIN_FILTER,Xe[T.minFilter]),T.compareFunction&&(t.texParameteri(R,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(R,t.TEXTURE_COMPARE_FUNC,ae[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===yn||T.minFilter!==Kl&&T.minFilter!==Qr||T.type===ki&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");t.texParameterf(R,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function De(R,T){let K=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",C),L(T));const _e=T.source;let I=m.get(_e);I===void 0&&(I={},m.set(_e,I));const j=Y(T);if(j!==R.__cacheKey){I[j]===void 0&&(I[j]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,K=!0),I[j].usedTimes++;const oe=I[R.__cacheKey];oe!==void 0&&(I[R.__cacheKey].usedTimes--,oe.usedTimes===0&&G(T)),R.__cacheKey=j,R.__webglTexture=I[j].texture}return K}function Me(R,T,K){return Math.floor(Math.floor(R/K)/T)}function Ue(R,T,K,_e){const j=R.updateRanges;if(j.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,K,_e,T.data);else{j.sort((U,se)=>U.start-se.start);let oe=0;for(let U=1;U<j.length;U++){const se=j[oe],ie=j[U],we=se.start+se.count,Se=Me(ie.start,T.width,4),O=Me(se.start,T.width,4);ie.start<=we+1&&Se===O&&Me(ie.start+ie.count-1,T.width,4)===Se?se.count=Math.max(se.count,ie.start+ie.count-se.start):(++oe,j[oe]=ie)}j.length=oe+1;const Z=n.getParameter(t.UNPACK_ROW_LENGTH),Q=n.getParameter(t.UNPACK_SKIP_PIXELS),ge=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let U=0,se=j.length;U<se;U++){const ie=j[U],we=Math.floor(ie.start/4),Se=Math.ceil(ie.count/4),O=we%T.width,ee=Math.floor(we/T.width),pe=Se,$=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,O),n.pixelStorei(t.UNPACK_SKIP_ROWS,ee),n.texSubImage2D(t.TEXTURE_2D,0,O,ee,pe,$,K,_e,T.data)}R.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,Z),n.pixelStorei(t.UNPACK_SKIP_PIXELS,Q),n.pixelStorei(t.UNPACK_SKIP_ROWS,ge)}}function Re(R,T,K){let _e=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(_e=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(_e=t.TEXTURE_3D);const I=De(R,T),j=T.source;n.bindTexture(_e,R.__webglTexture,t.TEXTURE0+K);const oe=i.get(j);if(j.version!==oe.__version||I===!0){if(n.activeTexture(t.TEXTURE0+K),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const $=St.getPrimaries(St.workingColorSpace),xe=T.colorSpace===Yr?null:St.getPrimaries(T.colorSpace),Be=T.colorSpace===Yr||$===xe?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment);let Q=p(T.image,!1,r.maxTextureSize);Q=ke(T,Q);const ge=s.convert(T.format,T.colorSpace),U=s.convert(T.type);let se=w(T.internalFormat,ge,U,T.normalized,T.colorSpace,T.isVideoTexture);ye(_e,T);let ie;const we=T.mipmaps,Se=T.isVideoTexture!==!0,O=oe.__version===void 0||I===!0,ee=j.dataReady,pe=S(T,Q);if(T.isDepthTexture)se=x(T.format===Jr,T.type),O&&(Se?n.texStorage2D(t.TEXTURE_2D,1,se,Q.width,Q.height):n.texImage2D(t.TEXTURE_2D,0,se,Q.width,Q.height,0,ge,U,null));else if(T.isDataTexture)if(we.length>0){Se&&O&&n.texStorage2D(t.TEXTURE_2D,pe,se,we[0].width,we[0].height);for(let $=0,xe=we.length;$<xe;$++)ie=we[$],Se?ee&&n.texSubImage2D(t.TEXTURE_2D,$,0,0,ie.width,ie.height,ge,U,ie.data):n.texImage2D(t.TEXTURE_2D,$,se,ie.width,ie.height,0,ge,U,ie.data);T.generateMipmaps=!1}else Se?(O&&n.texStorage2D(t.TEXTURE_2D,pe,se,Q.width,Q.height),ee&&Ue(T,Q,ge,U)):n.texImage2D(t.TEXTURE_2D,0,se,Q.width,Q.height,0,ge,U,Q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Se&&O&&n.texStorage3D(t.TEXTURE_2D_ARRAY,pe,se,we[0].width,we[0].height,Q.depth);for(let $=0,xe=we.length;$<xe;$++)if(ie=we[$],T.format!==er)if(ge!==null)if(Se){if(ee)if(T.layerUpdates.size>0){const Be=Dg(ie.width,ie.height,T.format,T.type);for(const Ee of T.layerUpdates){const Qe=ie.data.subarray(Ee*Be/ie.data.BYTES_PER_ELEMENT,(Ee+1)*Be/ie.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,$,0,0,Ee,ie.width,ie.height,1,ge,Qe)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,$,0,0,0,ie.width,ie.height,Q.depth,ge,ie.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,$,se,ie.width,ie.height,Q.depth,0,ie.data,0,0);else st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?ee&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,$,0,0,0,ie.width,ie.height,Q.depth,ge,U,ie.data):n.texImage3D(t.TEXTURE_2D_ARRAY,$,se,ie.width,ie.height,Q.depth,0,ge,U,ie.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Se&&O&&n.texStorage2D(t.TEXTURE_2D,pe,se,we[0].width,we[0].height);for(let $=0,xe=we.length;$<xe;$++)ie=we[$],T.format!==er?ge!==null?Se?ee&&n.compressedTexSubImage2D(t.TEXTURE_2D,$,0,0,ie.width,ie.height,ge,ie.data):n.compressedTexImage2D(t.TEXTURE_2D,$,se,ie.width,ie.height,0,ie.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?ee&&n.texSubImage2D(t.TEXTURE_2D,$,0,0,ie.width,ie.height,ge,U,ie.data):n.texImage2D(t.TEXTURE_2D,$,se,ie.width,ie.height,0,ge,U,ie.data)}else if(T.isDataArrayTexture)if(Se){if(O&&n.texStorage3D(t.TEXTURE_2D_ARRAY,pe,se,Q.width,Q.height,Q.depth),ee)if(T.layerUpdates.size>0){const $=Dg(Q.width,Q.height,T.format,T.type);for(const xe of T.layerUpdates){const Be=Q.data.subarray(xe*$/Q.data.BYTES_PER_ELEMENT,(xe+1)*$/Q.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,xe,Q.width,Q.height,1,ge,U,Be)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ge,U,Q.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,se,Q.width,Q.height,Q.depth,0,ge,U,Q.data);else if(T.isData3DTexture)Se?(O&&n.texStorage3D(t.TEXTURE_3D,pe,se,Q.width,Q.height,Q.depth),ee&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ge,U,Q.data)):n.texImage3D(t.TEXTURE_3D,0,se,Q.width,Q.height,Q.depth,0,ge,U,Q.data);else if(T.isFramebufferTexture){if(O)if(Se)n.texStorage2D(t.TEXTURE_2D,pe,se,Q.width,Q.height);else{let $=Q.width,xe=Q.height;for(let Be=0;Be<pe;Be++)n.texImage2D(t.TEXTURE_2D,Be,se,$,xe,0,ge,U,null),$>>=1,xe>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in t){const $=t.canvas;if($.hasAttribute("layoutsubtree")||$.setAttribute("layoutsubtree","true"),Q.parentNode!==$){$.appendChild(Q),h.add(T),$.onpaint=xe=>{const Be=xe.changedElements;for(const Ee of h)Be.includes(Ee.image)&&(Ee.needsUpdate=!0)},$.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,Q);else{const Be=t.RGBA,Ee=t.RGBA,Qe=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Be,Ee,Qe,Q)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(we.length>0){if(Se&&O){const $=Ze(we[0]);n.texStorage2D(t.TEXTURE_2D,pe,se,$.width,$.height)}for(let $=0,xe=we.length;$<xe;$++)ie=we[$],Se?ee&&n.texSubImage2D(t.TEXTURE_2D,$,0,0,ge,U,ie):n.texImage2D(t.TEXTURE_2D,$,se,ge,U,ie);T.generateMipmaps=!1}else if(Se){if(O){const $=Ze(Q);n.texStorage2D(t.TEXTURE_2D,pe,se,$.width,$.height)}ee&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ge,U,Q)}else n.texImage2D(t.TEXTURE_2D,0,se,ge,U,Q);y(T)&&T.mipmapsAutoUpdate===!0&&M(_e),oe.__version=j.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function ce(R,T,K){if(T.image.length!==6)return;const _e=De(R,T),I=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,R.__webglTexture,t.TEXTURE0+K);const j=i.get(I);if(I.version!==j.__version||_e===!0){n.activeTexture(t.TEXTURE0+K);const oe=St.getPrimaries(St.workingColorSpace),Z=T.colorSpace===Yr?null:St.getPrimaries(T.colorSpace),Q=T.colorSpace===Yr||oe===Z?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const ge=T.isCompressedTexture||T.image[0].isCompressedTexture,U=T.image[0]&&T.image[0].isDataTexture,se=[];for(let Ee=0;Ee<6;Ee++)!ge&&!U?se[Ee]=p(T.image[Ee],!0,r.maxCubemapSize):se[Ee]=U?T.image[Ee].image:T.image[Ee],se[Ee]=ke(T,se[Ee]);const ie=se[0],we=s.convert(T.format,T.colorSpace),Se=s.convert(T.type);let O=w(T.internalFormat,we,Se,T.normalized,T.colorSpace);const ee=T.isVideoTexture!==!0,pe=j.__version===void 0||_e===!0,$=I.dataReady;let xe=S(T,ie);ye(t.TEXTURE_CUBE_MAP,T);let Be;if(T.isDepthTexture){if(O=x(T.format===Jr,T.type),pe)if(ee)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,O,ie.width,ie.height);else for(let Ee=0;Ee<6;Ee++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,O,ie.width,ie.height,0,we,Se,null)}else if(ge){ee&&pe&&n.texStorage2D(t.TEXTURE_CUBE_MAP,xe,O,ie.width,ie.height);for(let Ee=0;Ee<6;Ee++){Be=se[Ee].mipmaps;for(let Qe=0;Qe<Be.length;Qe++){const at=Be[Qe];T.format!==er?we!==null?ee?$&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe,0,0,at.width,at.height,we,at.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe,O,at.width,at.height,0,at.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?$&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe,0,0,at.width,at.height,we,Se,at.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe,O,at.width,at.height,0,we,Se,at.data)}}}else{if(Be=T.mipmaps,ee&&pe){Be.length>0&&xe++;const Ee=Ze(se[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,xe,O,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(U){ee?$&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,se[Ee].width,se[Ee].height,we,Se,se[Ee].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,O,se[Ee].width,se[Ee].height,0,we,Se,se[Ee].data);for(let Qe=0;Qe<Be.length;Qe++){const bt=Be[Qe].image[Ee].image;ee?$&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe+1,0,0,bt.width,bt.height,we,Se,bt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe+1,O,bt.width,bt.height,0,we,Se,bt.data)}}else{ee?$&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,we,Se,se[Ee]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,O,we,Se,se[Ee]);for(let Qe=0;Qe<Be.length;Qe++){const at=Be[Qe];ee?$&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe+1,0,0,we,Se,at.image[Ee]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe+1,O,we,Se,at.image[Ee])}}}y(T)&&T.mipmapsAutoUpdate===!0&&M(t.TEXTURE_CUBE_MAP),j.__version=I.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Fe(R,T,K,_e,I,j){const oe=s.convert(K.format,K.colorSpace),Z=s.convert(K.type),Q=w(K.internalFormat,oe,Z,K.normalized,K.colorSpace),ge=i.get(T),U=i.get(K);if(U.__renderTarget=T,!ge.__hasExternalTextures){const se=Math.max(1,T.width>>j),ie=Math.max(1,T.height>>j);I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY?n.texImage3D(I,j,Q,se,ie,T.depth,0,oe,Z,null):n.texImage2D(I,j,Q,se,ie,0,oe,Z,null)}n.bindFramebuffer(t.FRAMEBUFFER,R),be(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,_e,I,U.__webglTexture,0,Tt(T)):(I===t.TEXTURE_2D||I>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&I<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,_e,I,U.__webglTexture,j),n.bindFramebuffer(t.FRAMEBUFFER,null)}function nt(R,T,K){if(t.bindRenderbuffer(t.RENDERBUFFER,R),T.depthBuffer){const _e=T.depthTexture,I=_e&&_e.isDepthTexture?_e.type:null,j=x(T.stencilBuffer,I),oe=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;be(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Tt(T),j,T.width,T.height):K?t.renderbufferStorageMultisample(t.RENDERBUFFER,Tt(T),j,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,j,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,oe,t.RENDERBUFFER,R)}else{const _e=T.textures;for(let I=0;I<_e.length;I++){const j=_e[I],oe=s.convert(j.format,j.colorSpace),Z=s.convert(j.type),Q=w(j.internalFormat,oe,Z,j.normalized,j.colorSpace);be(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Tt(T),Q,T.width,T.height):K?t.renderbufferStorageMultisample(t.RENDERBUFFER,Tt(T),Q,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,Q,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function tt(R,T,K){const _e=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const I=i.get(T.depthTexture);I.__renderTarget=T;const j=_e?T.depthTexture.image[0]:T.depthTexture.image;(!I.__webglTexture||j.width!==T.width||j.height!==T.height)&&(j.width=T.width,j.height=T.height,T.depthTexture.needsUpdate=!0),_e?ve(T.depthTexture,0):ne(T.depthTexture,0);const oe=I.__webglTexture,Z=Tt(T),Q=_e?t.TEXTURE_CUBE_MAP_POSITIVE_X+K:t.TEXTURE_2D,ge=T.depthTexture.format===Jr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(T.depthTexture.format===fs)be(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ge,Q,oe,0,Z):t.framebufferTexture2D(t.FRAMEBUFFER,ge,Q,oe,0);else if(T.depthTexture.format===Jr)be(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ge,Q,oe,0,Z):t.framebufferTexture2D(t.FRAMEBUFFER,ge,Q,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(R){const T=i.get(R),K=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){const _e=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),_e){const I=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,_e.removeEventListener("dispose",I)};_e.addEventListener("dispose",I),T.__depthDisposeCallback=I}T.__boundDepthTexture=_e}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(K)for(let _e=0;_e<6;_e++)tt(T.__webglFramebuffer[_e],R,_e);else R.texture.mipmaps.length>0?tt(T.__webglFramebuffer[0],R,0):tt(T.__webglFramebuffer,R,0);else if(K){T.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[_e]),T.__webglDepthbuffer[_e]===void 0)T.__webglDepthbuffer[_e]=t.createRenderbuffer(),nt(T.__webglDepthbuffer[_e],R,!1);else{const I=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,j=T.__webglDepthbuffer[_e];t.bindRenderbuffer(t.RENDERBUFFER,j),t.framebufferRenderbuffer(t.FRAMEBUFFER,I,t.RENDERBUFFER,j)}}else if(R.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),nt(T.__webglDepthbuffer,R,!1);else{const I=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,j=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,j),t.framebufferRenderbuffer(t.FRAMEBUFFER,I,t.RENDERBUFFER,j)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Et(R,T,K){const _e=i.get(R);T!==void 0&&Fe(_e.__webglFramebuffer,R,R.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),K!==void 0&&et(R)}function Pt(R){const T=R.texture,K=i.get(R),_e=i.get(T);R.addEventListener("dispose",D),L(R);const I=R.textures,j=R.isWebGLCubeRenderTarget===!0,oe=I.length>1;if(oe||(_e.__webglTexture===void 0&&(_e.__webglTexture=t.createTexture()),_e.__version=T.version,o.memory.textures++),j){K.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(T.mipmaps.length>0){K.__webglFramebuffer[Z]=[];for(let Q=0;Q<T.mipmaps.length;Q++)K.__webglFramebuffer[Z][Q]=t.createFramebuffer()}else K.__webglFramebuffer[Z]=t.createFramebuffer()}else{if(T.mipmaps.length>0){K.__webglFramebuffer=[];for(let Z=0;Z<T.mipmaps.length;Z++)K.__webglFramebuffer[Z]=t.createFramebuffer()}else K.__webglFramebuffer=t.createFramebuffer();if(oe)for(let Z=0,Q=I.length;Z<Q;Z++){const ge=i.get(I[Z]);ge.__webglTexture===void 0&&(ge.__webglTexture=t.createTexture(),o.memory.textures++)}if(R.samples>0&&be(R)===!1){K.__webglMultisampledFramebuffer=t.createFramebuffer(),K.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Z=0;Z<I.length;Z++){const Q=I[Z];K.__webglColorRenderbuffer[Z]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,K.__webglColorRenderbuffer[Z]);const ge=s.convert(Q.format,Q.colorSpace),U=s.convert(Q.type),se=w(Q.internalFormat,ge,U,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),ie=Tt(R);t.renderbufferStorageMultisample(t.RENDERBUFFER,ie,se,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Z,t.RENDERBUFFER,K.__webglColorRenderbuffer[Z])}t.bindRenderbuffer(t.RENDERBUFFER,null),R.depthBuffer&&(K.__webglDepthRenderbuffer=t.createRenderbuffer(),nt(K.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(j){n.bindTexture(t.TEXTURE_CUBE_MAP,_e.__webglTexture),ye(t.TEXTURE_CUBE_MAP,T);for(let Z=0;Z<6;Z++)if(T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)Fe(K.__webglFramebuffer[Z][Q],R,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Q);else Fe(K.__webglFramebuffer[Z],R,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);y(T)?M(t.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}else if(oe){for(let Z=0,Q=I.length;Z<Q;Z++){const ge=I[Z],U=i.get(ge);let se=t.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(se=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(se,U.__webglTexture),ye(se,ge),Fe(K.__webglFramebuffer,R,ge,t.COLOR_ATTACHMENT0+Z,se,0),y(ge)&&M(se)}n.unbindTexture()}else{let Z=t.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(Z,_e.__webglTexture),ye(Z,T),T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)Fe(K.__webglFramebuffer[Q],R,T,t.COLOR_ATTACHMENT0,Z,Q);else Fe(K.__webglFramebuffer,R,T,t.COLOR_ATTACHMENT0,Z,0);y(T)?M(Z):T.mipmaps.length>0&&t.texParameteri(Z,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}R.depthBuffer&&et(R)}function X(R){const T=R.textures;for(let K=0,_e=T.length;K<_e;K++){const I=T[K];if(y(I)&&I.mipmapsAutoUpdate===!0){const j=E(R),oe=i.get(I).__webglTexture;n.bindTexture(j,oe),M(j),n.unbindTexture()}}}const kt=[];function ft(R){if(R.samples>0){if(be(R)===!1){const T=R.textures,K=R.width,_e=R.height;let I=t.COLOR_BUFFER_BIT;const j=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,oe=i.get(R),Z=T.length>1;if(Z)for(let ge=0;ge<T.length;ge++)n.bindFramebuffer(t.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,oe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let ge=0;ge<T.length;ge++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(I|=t.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(I|=t.STENCIL_BUFFER_BIT)),Z){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,oe.__webglColorRenderbuffer[ge]);const U=i.get(T[ge]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,U,0)}t.blitFramebuffer(0,0,K,_e,0,0,K,_e,I,t.NEAREST),l===!0&&(kt.length=0,kt.push(t.COLOR_ATTACHMENT0+ge),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&kt.push(j),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,kt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Z)for(let ge=0;ge<T.length;ge++){n.bindFramebuffer(t.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.RENDERBUFFER,oe.__webglColorRenderbuffer[ge]);const U=i.get(T[ge]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,oe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.TEXTURE_2D,U,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const T=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function Tt(R){return Math.min(r.maxSamples,R.samples)}function be(R){const T=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function mt(R){const T=o.render.frame;f.get(R)!==T&&(f.set(R,T),R.update())}function ke(R,T){const K=R.colorSpace,_e=R.format,I=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||K!==bc&&K!==Yr&&(St.getTransfer(K)===Dt?(_e!==er||I!==ci)&&st("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Lt("WebGLTextures: Unsupported texture color space:",K)),T}function Ze(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=ue,this.resetTextureUnits=F,this.getTextureUnits=q,this.setTextureUnits=he,this.setTexture2D=ne,this.setTexture2DArray=fe,this.setTexture3D=me,this.setTextureCube=ve,this.rebindTextures=Et,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Fe,this.useMultisampledRTT=be,this.dispose=V}function hb(t,e){function n(i,r=Yr){let s;const o=St.getTransfer(r);if(i===ci)return t.UNSIGNED_BYTE;if(i===v0)return t.UNSIGNED_SHORT_4_4_4_4;if(i===_0)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Bx)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Hx)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===zx)return t.BYTE;if(i===kx)return t.SHORT;if(i===vl)return t.UNSIGNED_SHORT;if(i===g0)return t.INT;if(i===rr)return t.UNSIGNED_INT;if(i===ki)return t.FLOAT;if(i===Hn)return t.HALF_FLOAT;if(i===Gx)return t.ALPHA;if(i===Vx)return t.RGB;if(i===er)return t.RGBA;if(i===fs)return t.DEPTH_COMPONENT;if(i===Jr)return t.DEPTH_STENCIL;if(i===x0)return t.RED;if(i===M0)return t.RED_INTEGER;if(i===ks)return t.RG;if(i===y0)return t.RG_INTEGER;if(i===S0)return t.RGBA_INTEGER;if(i===Yu||i===qu||i===$u||i===Ku)if(o===Dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Yu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$u)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ku)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Yu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$u)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ku)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bh||i===Rh||i===Ch||i===Ph)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===bh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ch)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ph)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Lh||i===Ih||i===Dh||i===Nh||i===Uh||i===Tc||i===Fh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Lh||i===Ih)return o===Dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Dh)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Nh)return s.COMPRESSED_R11_EAC;if(i===Uh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Tc)return s.COMPRESSED_RG11_EAC;if(i===Fh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Oh||i===zh||i===kh||i===Bh||i===Hh||i===Gh||i===Vh||i===Wh||i===Xh||i===Yh||i===qh||i===$h||i===Kh||i===Zh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Oh)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zh)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kh)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bh)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hh)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gh)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vh)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wh)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xh)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yh)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qh)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$h)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kh)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zh)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qh||i===Jh||i===jh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Qh)return o===Dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ep||i===tp||i===Ac||i===np)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ep)return s.COMPRESSED_RED_RGTC1_EXT;if(i===tp)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ac)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===np)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vo?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const pb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mb=`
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

}`;class gb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new i1(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new In({vertexShader:pb,fragmentShader:mb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new $e(new br(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class vb extends Ws{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,f=null,h=null,d=null,m=null,g=null;const _=typeof XRWebGLBinding<"u",v=new gb,c={},p=n.getContextAttributes();let y=null,M=null;const E=[],w=[],x=new Ke;let S=null,L=null;const A=new ui;A.viewport=new $t;const C=new ui;C.viewport=new $t;const D=[A,C],N=new bw;let P=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ne=E[Y];return ne===void 0&&(ne=new Yf,E[Y]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Y){let ne=E[Y];return ne===void 0&&(ne=new Yf,E[Y]=ne),ne.getGripSpace()},this.getHand=function(Y){let ne=E[Y];return ne===void 0&&(ne=new Yf,E[Y]=ne),ne.getHandSpace()};function J(Y){const ne=w.indexOf(Y.inputSource);if(ne===-1)return;const fe=E[ne];fe!==void 0&&(fe.update(Y.inputSource,Y.frame,u||o),fe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){r.removeEventListener("select",J),r.removeEventListener("selectstart",J),r.removeEventListener("selectend",J),r.removeEventListener("squeeze",J),r.removeEventListener("squeezestart",J),r.removeEventListener("squeezeend",J),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",W);for(let Y=0;Y<E.length;Y++){const ne=w[Y];ne!==null&&(w[Y]=null,E[Y].disconnect(ne))}P=null,V=null,v.reset();for(const Y in c)delete c[Y];if(e.setRenderTarget(y),m=null,d=null,h=null,r=null,M=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),L!==null){const Y=L.camera;Y.fov=L.fov,Y.zoom=L.zoom,Y.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&st("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&st("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(Y){u=Y},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(r,n)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",J),r.addEventListener("selectstart",J),r.addEventListener("selectend",J),r.addEventListener("squeeze",J),r.addEventListener("squeezestart",J),r.addEventListener("squeezeend",J),r.addEventListener("end",G),r.addEventListener("inputsourceschange",W),p.xrCompatible!==!0&&await n.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,me=null,ve=null;p.depth&&(ve=p.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,fe=p.stencil?Jr:fs,me=p.stencil?Vo:rr);const Ce={colorFormat:n.RGBA8,depthFormat:ve,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Ce),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Gn(d.textureWidth,d.textureHeight,{format:er,type:ci,depthTexture:new Xo(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const fe={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,n,fe),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Gn(m.framebufferWidth,m.framebufferHeight,{format:er,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),ue.setContext(r),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W(Y){for(let ne=0;ne<Y.removed.length;ne++){const fe=Y.removed[ne],me=w.indexOf(fe);me>=0&&(w[me]=null,E[me].disconnect(fe))}for(let ne=0;ne<Y.added.length;ne++){const fe=Y.added[ne];let me=w.indexOf(fe);if(me===-1){for(let Ce=0;Ce<E.length;Ce++)if(Ce>=w.length){w.push(fe),me=Ce;break}else if(w[Ce]===null){w[Ce]=fe,me=Ce;break}if(me===-1)break}const ve=E[me];ve&&ve.connect(fe)}}function k(Y,ne){ne===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ne.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let ne=Y.near,fe=Y.far;v.texture!==null&&(v.depthNear>0&&(ne=v.depthNear),v.depthFar>0&&(fe=v.depthFar)),N.near=C.near=A.near=ne,N.far=C.far=A.far=fe,(P!==N.near||V!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,V=N.far),N.layers.mask=Y.layers.mask|6,A.layers.mask=N.layers.mask&-5,C.layers.mask=N.layers.mask&-3;const me=Y.parent,ve=N.cameras;k(N,me);for(let Ce=0;Ce<ve.length;Ce++)k(ve[Ce],me);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),L===null&&Y.isPerspectiveCamera&&(L={camera:Y,fov:Y.fov,zoom:Y.zoom}),F(Y,N,me)};function F(Y,ne,fe){fe===null?Y.matrix.copy(ne.matrixWorld):(Y.matrix.copy(fe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ne.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ip*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(N)},this.getCameraTexture=function(Y){return c[Y]};let q=null;function he(Y,ne){if(f=ne.getViewerPose(u||o),g=ne,f!==null){const fe=f.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let me=!1;fe.length!==N.cameras.length&&(N.cameras.length=0,me=!0);for(let ae=0;ae<fe.length;ae++){const ye=fe[ae];let De=null;if(m!==null)De=m.getViewport(ye);else{const Ue=h.getViewSubImage(d,ye);De=Ue.viewport,ae===0&&(e.setRenderTargetTextures(M,Ue.colorTexture,Ue.depthStencilTexture),e.setRenderTarget(M))}let Me=D[ae];Me===void 0&&(Me=new ui,Me.layers.enable(ae),Me.viewport=new $t,D[ae]=Me),Me.matrix.fromArray(ye.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(ye.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(De.x,De.y,De.width,De.height),ae===0&&(N.matrix.copy(Me.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),me===!0&&N.cameras.push(Me)}const ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const ae=h.getDepthInformation(fe[0]);ae&&ae.isValid&&ae.texture&&v.init(ae,r.renderState)}if(ve&&ve.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let ae=0;ae<fe.length;ae++){const ye=fe[ae].camera;if(ye){let De=c[ye];De||(De=new i1,c[ye]=De);const Me=h.getCameraImage(ye);De.sourceTexture=Me}}}}for(let fe=0;fe<E.length;fe++){const me=w[fe],ve=E[fe];me!==null&&ve!==void 0&&ve.update(me,ne,u||o)}q&&q(Y,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),g=null}const ue=new u1;ue.setAnimationLoop(he),this.setAnimationLoop=function(Y){q=Y},this.dispose=function(){}}}const _b=new Nt,x1=new ut;x1.set(-1,0,0,0,1,0,0,0,1);function xb(t,e){function n(v,c){v.matrixAutoUpdate===!0&&v.updateMatrix(),c.value.copy(v.matrix)}function i(v,c){c.color.getRGB(v.fogColor.value,r1(t)),c.isFog?(v.fogNear.value=c.near,v.fogFar.value=c.far):c.isFogExp2&&(v.fogDensity.value=c.density)}function r(v,c,p,y,M){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?s(v,c):c.isMeshLambertMaterial?(s(v,c),c.envMap&&(v.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(s(v,c),h(v,c)):c.isMeshPhongMaterial?(s(v,c),f(v,c),c.envMap&&(v.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(s(v,c),d(v,c),c.isMeshPhysicalMaterial&&m(v,c,M)):c.isMeshMatcapMaterial?(s(v,c),g(v,c)):c.isMeshDepthMaterial?s(v,c):c.isMeshDistanceMaterial?(s(v,c),_(v,c)):c.isMeshNormalMaterial?s(v,c):c.isLineBasicMaterial?(o(v,c),c.isLineDashedMaterial&&a(v,c)):c.isPointsMaterial?l(v,c,p,y):c.isSpriteMaterial?u(v,c):c.isShadowMaterial?(v.color.value.copy(c.color),v.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function s(v,c){v.opacity.value=c.opacity,c.color&&v.diffuse.value.copy(c.color),c.emissive&&v.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(v.map.value=c.map,n(c.map,v.mapTransform)),c.alphaMap&&(v.alphaMap.value=c.alphaMap,n(c.alphaMap,v.alphaMapTransform)),c.bumpMap&&(v.bumpMap.value=c.bumpMap,n(c.bumpMap,v.bumpMapTransform),v.bumpScale.value=c.bumpScale,c.side===Dn&&(v.bumpScale.value*=-1)),c.normalMap&&(v.normalMap.value=c.normalMap,n(c.normalMap,v.normalMapTransform),v.normalScale.value.copy(c.normalScale),c.side===Dn&&v.normalScale.value.negate()),c.displacementMap&&(v.displacementMap.value=c.displacementMap,n(c.displacementMap,v.displacementMapTransform),v.displacementScale.value=c.displacementScale,v.displacementBias.value=c.displacementBias),c.emissiveMap&&(v.emissiveMap.value=c.emissiveMap,n(c.emissiveMap,v.emissiveMapTransform)),c.specularMap&&(v.specularMap.value=c.specularMap,n(c.specularMap,v.specularMapTransform)),c.alphaTest>0&&(v.alphaTest.value=c.alphaTest);const p=e.get(c),y=p.envMap,M=p.envMapRotation;y&&(v.envMap.value=y,v.envMapRotation.value.setFromMatrix4(_b.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(x1),v.reflectivity.value=c.reflectivity,v.ior.value=c.ior,v.refractionRatio.value=c.refractionRatio),c.lightMap&&(v.lightMap.value=c.lightMap,v.lightMapIntensity.value=c.lightMapIntensity,n(c.lightMap,v.lightMapTransform)),c.aoMap&&(v.aoMap.value=c.aoMap,v.aoMapIntensity.value=c.aoMapIntensity,n(c.aoMap,v.aoMapTransform))}function o(v,c){v.diffuse.value.copy(c.color),v.opacity.value=c.opacity,c.map&&(v.map.value=c.map,n(c.map,v.mapTransform))}function a(v,c){v.dashSize.value=c.dashSize,v.totalSize.value=c.dashSize+c.gapSize,v.scale.value=c.scale}function l(v,c,p,y){v.diffuse.value.copy(c.color),v.opacity.value=c.opacity,v.size.value=c.size*p,v.scale.value=y*.5,c.map&&(v.map.value=c.map,n(c.map,v.uvTransform)),c.alphaMap&&(v.alphaMap.value=c.alphaMap,n(c.alphaMap,v.alphaMapTransform)),c.alphaTest>0&&(v.alphaTest.value=c.alphaTest)}function u(v,c){v.diffuse.value.copy(c.color),v.opacity.value=c.opacity,v.rotation.value=c.rotation,c.map&&(v.map.value=c.map,n(c.map,v.mapTransform)),c.alphaMap&&(v.alphaMap.value=c.alphaMap,n(c.alphaMap,v.alphaMapTransform)),c.alphaTest>0&&(v.alphaTest.value=c.alphaTest)}function f(v,c){v.specular.value.copy(c.specular),v.shininess.value=Math.max(c.shininess,1e-4)}function h(v,c){c.gradientMap&&(v.gradientMap.value=c.gradientMap)}function d(v,c){v.metalness.value=c.metalness,c.metalnessMap&&(v.metalnessMap.value=c.metalnessMap,n(c.metalnessMap,v.metalnessMapTransform)),v.roughness.value=c.roughness,c.roughnessMap&&(v.roughnessMap.value=c.roughnessMap,n(c.roughnessMap,v.roughnessMapTransform)),c.envMap&&(v.envMapIntensity.value=c.envMapIntensity)}function m(v,c,p){v.ior.value=c.ior,c.diffuseRoughness>0&&(v.diffuseRoughness.value=c.diffuseRoughness,c.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=c.diffuseRoughnessMap,n(c.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),c.sheen>0&&(v.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),v.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(v.sheenColorMap.value=c.sheenColorMap,n(c.sheenColorMap,v.sheenColorMapTransform)),c.sheenRoughnessMap&&(v.sheenRoughnessMap.value=c.sheenRoughnessMap,n(c.sheenRoughnessMap,v.sheenRoughnessMapTransform))),c.clearcoat>0&&(v.clearcoat.value=c.clearcoat,v.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(v.clearcoatMap.value=c.clearcoatMap,n(c.clearcoatMap,v.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,n(c.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(v.clearcoatNormalMap.value=c.clearcoatNormalMap,n(c.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===Dn&&v.clearcoatNormalScale.value.negate())),c.dispersion>0&&(v.dispersion.value=c.dispersion),c.retroreflectivity>0&&(v.retroreflectivity.value=c.retroreflectivity),c.iridescence>0&&(v.iridescence.value=c.iridescence,v.iridescenceIOR.value=c.iridescenceIOR,v.iridescenceThicknessMinimum.value=c.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=c.iridescenceThicknessMaximum,c.iridescenceMap&&(v.iridescenceMap.value=c.iridescenceMap,n(c.iridescenceMap,v.iridescenceMapTransform)),c.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=c.iridescenceThicknessMap,n(c.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),c.transmission>0&&(v.transmission.value=c.transmission,v.transmissionSamplerMap.value=p.texture,v.transmissionSamplerSize.value.set(p.width,p.height),c.transmissionMap&&(v.transmissionMap.value=c.transmissionMap,n(c.transmissionMap,v.transmissionMapTransform)),v.thickness.value=c.thickness,c.thicknessMap&&(v.thicknessMap.value=c.thicknessMap,n(c.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=c.attenuationDistance,v.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(v.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(v.anisotropyMap.value=c.anisotropyMap,n(c.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=c.specularIntensity,v.specularColor.value.copy(c.specularColor),c.specularColorMap&&(v.specularColorMap.value=c.specularColorMap,n(c.specularColorMap,v.specularColorMapTransform)),c.specularIntensityMap&&(v.specularIntensityMap.value=c.specularIntensityMap,n(c.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,c){c.matcap&&(v.matcap.value=c.matcap)}function _(v,c){const p=e.get(c).light;v.referencePosition.value.setFromMatrixPosition(p.matrixWorld),v.nearDistance.value=p.shadow.camera.near,v.farDistance.value=p.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Mb(t,e,n,i){let r={},s={};function o(p,y){const M=y.program;i.uniformBlockBinding(p,M,r[p.id])}function a(p,y){let M=r[p.id];M===void 0&&(g(p),M=l(p),r[p.id]=M,p.addEventListener("dispose",v));const E=y.program;i.updateUBOMapping(p,E);const w=e.render.frame;s[p.id]!==w&&(u(p),s[p.id]=w)}function l(p){const y=t.createBuffer(),M=p.__size,E=p.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,M,E),t.bindBuffer(t.UNIFORM_BUFFER,null),y}function u(p){const y=r[p.id],M=p.uniforms,E=p.__cache;t.bindBuffer(t.UNIFORM_BUFFER,y);for(let w=0,x=M.length;w<x;w++){const S=M[w];if(Array.isArray(S))for(let L=0,A=S.length;L<A;L++)f(S[L],w,L,E);else f(S,w,0,E)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(p,y,M,E){if(d(p,y,M,E)===!0){const w=p.__offset,x=p.value;if(Array.isArray(x)){let S=0;for(let L=0;L<x.length;L++){const A=x[L],C=_(A,!0);h(A,p.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,p.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,w,p.__data)}}function h(p,y,M){typeof p=="number"||typeof p=="boolean"?y[M]=p:p.isMatrix3?(y[M]=p.elements[0],y[M+1]=p.elements[1],y[M+2]=p.elements[2],y[M+3]=0,y[M+4]=p.elements[3],y[M+5]=p.elements[4],y[M+6]=p.elements[5],y[M+7]=0,y[M+8]=p.elements[6],y[M+9]=p.elements[7],y[M+10]=p.elements[8],y[M+11]=0):ArrayBuffer.isView(p)?y.set(p.subarray(0,y.length-M),M):p.toArray(y,M)}function d(p,y,M,E){const w=p.value,x=y+"_"+M;if(Array.isArray(w)){E[x]===void 0&&(E[x]=[]);const S=E[x];let L=!1;for(let A=0;A<w.length;A++)m(w[A],S,A)===!0&&(L=!0);return L}return m(w,E,x)}function m(p,y,M){if(y[M]===void 0)return typeof p=="number"||typeof p=="boolean"?y[M]=p:ArrayBuffer.isView(p)?y[M]=p.slice():y[M]=p.clone(),!0;{const E=y[M];if(typeof p=="number"||typeof p=="boolean"){if(E!==p)return y[M]=p,!0}else{if(ArrayBuffer.isView(p))return!0;if(E.equals(p)===!1)return E.copy(p),!0}}return!1}function g(p){const y=p.uniforms;let M=0;const E=16;for(let x=0,S=y.length;x<S;x++){const L=Array.isArray(y[x])?y[x]:[y[x]];for(let A=0,C=L.length;A<C;A++){const D=L[A],N=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(y[x])||Array.isArray(D.value);let V=M;for(let G=0,W=N.length;G<W;G++){const k=N[G],F=_(k,P),q=M%E,he=q%F.boundary,ue=q+he;M+=he,ue!==0&&E-ue<F.storage&&(M+=E-ue),G===0&&(V=M),M+=F.storage}const J=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new J((M-V)/Float32Array.BYTES_PER_ELEMENT),D.__offset=V}}const w=M%E;return w>0&&(M+=E-w),p.__size=M,p.__cache={},this}function _(p,y){const M={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(M.boundary=4,M.storage=4):p.isVector2?(M.boundary=8,M.storage=8):p.isVector3||p.isColor?(M.boundary=16,M.storage=12):p.isVector4?(M.boundary=16,M.storage=16):p.isMatrix3?(M.boundary=16,M.storage=48):p.isMatrix4?(M.boundary=16,M.storage=64):p.isTexture?st("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(p)?(M.boundary=16,M.storage=p.byteLength):st("WebGLRenderer: Unsupported uniform value type.",p),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function v(p){const y=p.target;y.removeEventListener("dispose",v),t.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function c(){for(const p in r)t.deleteBuffer(r[p]);r={},s={}}return{bind:o,update:a,dispose:c}}const yb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let $i=null;function Sb(){return $i===null&&($i=new jx(yb,16,16,ks,Hn),$i.name="DFG_LUT",$i.minFilter=jn,$i.magFilter=jn,$i.wrapS=_r,$i.wrapT=_r,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}class wb{constructor(e={}){const{canvas:n=kS(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:m=ci}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const _=m,v=new Set([S0,y0,M0]),c=new Set([ci,rr,vl,Vo,v0,_0]),p=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let E=null,w=null;const x=[],S=[];let L=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let C=!1,D=null,N=null,P=null,V=null;this._outputColorSpace=qt;let J=0,G=0,W=null,k=-1,F=null;const q=new $t,he=new $t;let ue=null;const Y=new He(0);let ne=0,fe=n.width,me=n.height,ve=1,Ce=null,Xe=null;const ae=new $t(0,0,fe,me),ye=new $t(0,0,fe,me);let De=!1;const Me=new xl,Ue=new R0;let Re=!1,ce=!1;const Fe=new Nt,nt=new z,tt=new $t,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Et=!1;function Pt(){return W===null?ve:1}let X=i;function kt(b,H){return n.getContext(b,H)}let ft,Tt,be,mt,ke,Ze,R,T,K,_e,I,j,oe,Z,Q,ge,U,se,ie,we,Se,O,ee;try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${u0}`),n.addEventListener("webglcontextlost",xe,!1),n.addEventListener("webglcontextrestored",Be,!1),n.addEventListener("webglcontextcreationerror",Ee,!1),X===null){const H="webgl2";if(X=kt(H,b),X===null)throw kt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pe()}catch(b){throw n.removeEventListener("webglcontextlost",xe,!1),n.removeEventListener("webglcontextrestored",Be,!1),n.removeEventListener("webglcontextcreationerror",Ee,!1),Lt("WebGLRenderer: "+b.message),b}function pe(){ft=new AT(X),ft.init(),Se=new hb(X,ft),Tt=new mT(X,ft,e,Se),be=new fb(X,ft),Tt.reversedDepthBuffer&&d&&be.buffers.depth.setReversed(!0),N=X.createFramebuffer(),P=X.createFramebuffer(),V=X.createFramebuffer(),mt=new CT(X),ke=new QA,Ze=new db(X,ft,be,ke,Tt,Se,mt),R=new TT(A),T=new Lw(X),O=new hT(X,T),K=new bT(X,T,mt,O),_e=new LT(X,K,T,O,mt),se=new PT(X,Tt,Ze),Q=new gT(ke),I=new ZA(A,R,ft,Tt,O,Q),j=new xb(A,ke),oe=new jA,Z=new sb(ft),U=new dT(A,R,be,_e,g,l),ge=new cb(A,_e,Tt),ee=new Mb(X,mt,Tt,be),ie=new pT(X,ft,mt),we=new RT(X,ft,mt),mt.programs=I.programs,A.capabilities=Tt,A.extensions=ft,A.properties=ke,A.renderLists=oe,A.shadowMap=ge,A.state=be,A.info=mt}_!==ci&&(L=new DT(_,n.width,n.height,a,r,s));const $=new vb(A,X);this.xr=$,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const b=ft.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=ft.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(b){b!==void 0&&(ve=b,this.setSize(fe,me,!1))},this.getSize=function(b){return b.set(fe,me)},this.setSize=function(b,H,le=!0){if($.isPresenting){st("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=b,me=H,n.width=Math.floor(b*ve),n.height=Math.floor(H*ve),le===!0&&(n.style.width=b+"px",n.style.height=H+"px"),L!==null&&L.setSize(n.width,n.height),this.setViewport(0,0,b,H)},this.getDrawingBufferSize=function(b){return b.set(fe*ve,me*ve).floor()},this.setDrawingBufferSize=function(b,H,le){fe=b,me=H,ve=le,n.width=Math.floor(b*le),n.height=Math.floor(H*le),this.setViewport(0,0,b,H)},this.setEffects=function(b){if(_===ci){Lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let H=0;H<b.length;H++)if(b[H].isOutputPass===!0){st("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(q)},this.getViewport=function(b){return b.copy(ae)},this.setViewport=function(b,H,le,te){b.isVector4?ae.set(b.x,b.y,b.z,b.w):ae.set(b,H,le,te),be.viewport(q.copy(ae).multiplyScalar(Pt()).round())},this.getScissor=function(b){return b.copy(ye)},this.setScissor=function(b,H,le,te){b.isVector4?ye.set(b.x,b.y,b.z,b.w):ye.set(b,H,le,te),be.scissor(he.copy(ye).multiplyScalar(Pt()).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(b){be.setScissorTest(De=b)},this.setOpaqueSort=function(b){Ce=b},this.setTransparentSort=function(b){Xe=b},this.getClearColor=function(b){return b.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(b=!0,H=!0,le=!0){let te=0;if(b){let re=!1;if(W!==null){const Le=W.texture.format;re=v.has(Le)}if(re){const Le=W.texture.type,Ge=c.has(Le),Pe=U.getClearColor(),Oe=U.getClearAlpha(),qe=Pe.r,lt=Pe.g,gt=Pe.b;Ge?(p[0]=qe,p[1]=lt,p[2]=gt,p[3]=Oe,X.clearBufferuiv(X.COLOR,0,p)):(y[0]=qe,y[1]=lt,y[2]=gt,y[3]=Oe,X.clearBufferiv(X.COLOR,0,y))}else te|=X.COLOR_BUFFER_BIT}H&&(te|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(te|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&X.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),D=b},this.dispose=function(){n.removeEventListener("webglcontextlost",xe,!1),n.removeEventListener("webglcontextrestored",Be,!1),n.removeEventListener("webglcontextcreationerror",Ee,!1),U.dispose(),oe.dispose(),Z.dispose(),Ze.dispose(),ke.dispose(),R.dispose(),_e.dispose(),K.dispose(),O.dispose(),ee.dispose(),I.dispose(),$.dispose(),$.removeEventListener("sessionstart",xi),$.removeEventListener("sessionend",Mi),Qt.stop()};function xe(b){b.preventDefault(),ng("WebGLRenderer: Context Lost."),C=!0}function Be(){ng("WebGLRenderer: Context Restored."),C=!1;const b=mt.autoReset,H=ge.enabled,le=ge.autoUpdate,te=ge.needsUpdate,re=ge.type;pe(),mt.autoReset=b,ge.enabled=H,ge.autoUpdate=le,ge.needsUpdate=te,ge.type=re}function Ee(b){Lt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Qe(b){const H=b.target;H.removeEventListener("dispose",Qe),at(H)}function at(b){bt(b),ke.remove(b)}function bt(b){const H=ke.get(b).programs;H!==void 0&&(H.forEach(function(le){I.releaseProgram(le)}),b.isShaderMaterial&&I.releaseShaderCache(b))}this.renderBufferDirect=function(b,H,le,te,re,Le){H===null&&(H=et);const Ge=re.isMesh&&re.matrixWorld.determinantAffine()<0,Pe=oa(b,H,le,te,re);be.setMaterial(te,Ge);let Oe=le.index,qe=1;if(te.wireframe===!0){if(Oe=K.getWireframeAttribute(le),Oe===void 0)return;qe=2}const lt=le.drawRange,gt=le.attributes.position;let Ve=lt.start*qe,vt=(lt.start+lt.count)*qe;Le!==null&&(Ve=Math.max(Ve,Le.start*qe),vt=Math.min(vt,(Le.start+Le.count)*qe)),Oe!==null?(Ve=Math.max(Ve,0),vt=Math.min(vt,Oe.count)):gt!=null&&(Ve=Math.max(Ve,0),vt=Math.min(vt,gt.count));const Xt=vt-Ve;if(Xt<0||Xt===1/0)return;O.setup(re,te,Pe,le,Oe);let Ut,yt=ie;if(Oe!==null&&(Ut=T.get(Oe),yt=we,yt.setIndex(Ut)),re.isMesh)te.wireframe===!0?(be.setLineWidth(te.wireframeLinewidth*Pt()),yt.setMode(X.LINES)):yt.setMode(X.TRIANGLES);else if(re.isLine){let sn=te.linewidth;sn===void 0&&(sn=1),be.setLineWidth(sn*Pt()),re.isLineSegments?yt.setMode(X.LINES):re.isLineLoop?yt.setMode(X.LINE_LOOP):yt.setMode(X.LINE_STRIP)}else re.isPoints?yt.setMode(X.POINTS):re.isSprite&&yt.setMode(X.TRIANGLES);if(re.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))yt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{const sn=re._multiDrawStarts,Ye=re._multiDrawCounts,xn=re._multiDrawCount,B=Oe?T.get(Oe).bytesPerElement:1,de=ke.get(te).currentProgram.getUniforms();for(let Te=0;Te<xn;Te++)de.setValue(X,"_gl_DrawID",Te),yt.render(sn[Te]/B,Ye[Te])}else if(re.isInstancedMesh)yt.renderInstances(Ve,Xt,re.count);else if(le.isInstancedBufferGeometry){const sn=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Ye=Math.min(le.instanceCount,sn);yt.renderInstances(Ve,Xt,Ye)}else yt.render(Ve,Xt)};function Ot(b,H,le,te){D!==null&&b.isNodeMaterial&&D.setObject(te,b),Re===!0&&Q.setState(b,le,!1),b.transparent===!0&&b.side===Zn&&b.forceSinglePass===!1?(b.side=Dn,b.needsUpdate=!0,Lr(b,H,te),b.side=zs,b.needsUpdate=!0,Lr(b,H,te),b.side=Zn):Lr(b,H,te)}this.compile=function(b,H,le=null){le===null&&(le=b),D!==null&&D.renderStart(b,H,le),w=Z.get(le),w.init(H),S.push(w),le.traverseVisible(function(re){re.isLight&&re.layers.test(H.layers)&&(w.pushLight(re),re.castShadow&&w.pushShadow(re))}),b!==le&&b.traverseVisible(function(re){re.isLight&&re.layers.test(H.layers)&&(w.pushLight(re),re.castShadow&&w.pushShadow(re))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),ce=this.localClippingEnabled,Re=Q.init(this.clippingPlanes,ce),Re===!0&&Q.setGlobalState(this.clippingPlanes,H),D!==null&&ge.render(w.state.shadowsArray,le,H);const te=new Set;return b.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;const Le=re.material;if(Le)if(Array.isArray(Le))for(let Ge=0;Ge<Le.length;Ge++){const Pe=Le[Ge];Ot(Pe,le,H,re),te.add(Pe)}else Ot(Le,le,H,re),te.add(Le)}),w=S.pop(),D!==null&&D.renderEnd(),te},this.compileAsync=function(b,H,le=null){const te=this.compile(b,H,le);return new Promise(re=>{function Le(){if(te.forEach(function(Ge){const Oe=ke.get(Ge).currentProgram;(Oe===void 0||Oe.isReady())&&te.delete(Ge)}),te.size===0){re(b);return}setTimeout(Le,10)}ft.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let hn=null;function vn(b){hn&&hn(b)}function xi(){Qt.stop()}function Mi(){Qt.start()}const Qt=new u1;Qt.setAnimationLoop(vn),typeof self<"u"&&Qt.setContext(self),this.setAnimationLoop=function(b){hn=b,$.setAnimationLoop(b),b===null?Qt.stop():Qt.start()},$.addEventListener("sessionstart",xi),$.addEventListener("sessionend",Mi),this.render=function(b,H){if(H!==void 0&&H.isCamera!==!0){Lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(b,H);const le=$.enabled===!0&&$.isPresenting===!0,te=L!==null&&(W===null||le)&&L.begin(A,W);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&($.cameraAutoUpdate===!0&&$.updateCamera(H),H=$.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,H,W),w=Z.get(b,S.length),w.init(H),w.state.textureUnits=Ze.getTextureUnits(),S.push(w),Fe.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Ue.setFromArrayCamera(H):Me.setFromProjectionMatrix(Fe,Bi,H.reversedDepth),ce=this.localClippingEnabled,Re=Q.init(this.clippingPlanes,ce),E=oe.get(b,x.length),E.init(),x.push(E),this.info.render.frame++,$.enabled===!0&&$.isPresenting===!0){const Ge=A.xr.getDepthSensingMesh();Ge!==null&&_n(Ge,H,-1/0,A.sortObjects)}_n(b,H,0,A.sortObjects),E.finish(),D!==null&&D.updateLights(w.state.lightsArray),A.sortObjects===!0&&E.sort(Ce,Xe),Et=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Et&&U.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),Re===!0&&Q.beginShadows();const re=w.state.shadowsArray;if(ge.render(re,b,H),Re===!0&&Q.endShadows(),(te&&L.hasRenderPass())===!1){const Ge=E.opaque,Pe=E.transmissive;if(w.setupLights(),H.isArrayCamera){const Oe=H.cameras;if(Pe.length>0)for(let qe=0,lt=Oe.length;qe<lt;qe++){const gt=Oe[qe];$n(Ge,Pe,b,gt)}Et&&U.render(b);for(let qe=0,lt=Oe.length;qe<lt;qe++){const gt=Oe[qe];qn(E,b,gt,gt.viewport)}}else Pe.length>0&&$n(Ge,Pe,b,H),Et&&U.render(b),qn(E,b,H)}W!==null&&G===0&&(Ze.updateMultisampleRenderTarget(W),Ze.updateRenderTargetMipmap(W)),te&&L.end(A),b.isScene===!0&&b.onAfterRender(A,b,H),O.resetDefaultState(),k=-1,F=null,S.pop(),S.length>0?(w=S[S.length-1],Ze.setTextureUnits(w.state.textureUnits),Re===!0&&Q.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,D!==null&&D.renderEnd()};function _n(b,H,le,te){if(b.visible===!1)return;if(b.layers.test(H.layers)){if(b.isGroup)le=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(H);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){const Ge=H.isArrayCamera?Ue:Me;if(!b.frustumCulled||b.intersectsFrustum(Ge)){te&&tt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Fe);const Pe=_e.update(b),Oe=b.material;Oe.visible&&E.push(b,Pe,Oe,le,tt.z,null,H)}}else if(b.isMesh||b.isLine||b.isPoints){const Ge=H.isArrayCamera?Ue:Me;if(!b.frustumCulled||b.intersectsFrustum(Ge)){const Pe=_e.update(b),Oe=b.material;if(te&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),tt.copy(b.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),tt.copy(Pe.boundingSphere.center)),tt.applyMatrix4(b.matrixWorld).applyMatrix4(Fe)),Array.isArray(Oe)){const qe=Pe.groups;for(let lt=0,gt=qe.length;lt<gt;lt++){const Ve=qe[lt],vt=Oe[Ve.materialIndex];vt&&vt.visible&&E.push(b,Pe,vt,le,tt.z,Ve,H)}}else Oe.visible&&E.push(b,Pe,Oe,le,tt.z,null,H)}}}const Le=b.children;for(let Ge=0,Pe=Le.length;Ge<Pe;Ge++)_n(Le[Ge],H,le,te)}function qn(b,H,le,te){const{opaque:re,transmissive:Le,transparent:Ge}=b;w.setupLightsView(le),Re===!0&&Q.setGlobalState(A.clippingPlanes,le),te&&be.viewport(q.copy(te)),re.length>0&&ri(re,H,le),Le.length>0&&ri(Le,H,le),Ge.length>0&&ri(Ge,H,le),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function $n(b,H,le,te){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[te.id]===void 0){const Ve=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[te.id]=new Gn(1,1,{generateMipmaps:!0,type:Ve?Hn:ci,minFilter:Qr,samples:Math.max(4,Tt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}const Le=w.state.transmissionRenderTarget[te.id],Ge=te.viewport||q;Le.setSize(Ge.z*A.transmissionResolutionScale,Ge.w*A.transmissionResolutionScale);const Pe=A.getRenderTarget(),Oe=A.getActiveCubeFace(),qe=A.getActiveMipmapLevel();A.setRenderTarget(Le),A.getClearColor(Y),ne=A.getClearAlpha(),ne<1&&A.setClearColor(16777215,.5),A.clear(),Et&&U.render(le);const lt=A.toneMapping;A.toneMapping=yr;const gt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),w.setupLightsView(te),Re===!0&&Q.setGlobalState(A.clippingPlanes,te),ri(b,le,te),Ze.updateMultisampleRenderTarget(Le),Ze.updateRenderTargetMipmap(Le),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let vt=0,Xt=H.length;vt<Xt;vt++){const Ut=H[vt],{object:yt,geometry:sn,material:Ye,group:xn}=Ut;if(Ye.side===Zn&&yt.layers.test(te.layers)){const B=Ye.side;Ye.side=Dn,Ye.needsUpdate=!0,or(yt,le,te,sn,Ye,xn),Ye.side=B,Ye.needsUpdate=!0,Ve=!0}}Ve===!0&&(Ze.updateMultisampleRenderTarget(Le),Ze.updateRenderTargetMipmap(Le))}A.setRenderTarget(Pe,Oe,qe),A.setClearColor(Y,ne),gt!==void 0&&(te.viewport=gt),A.toneMapping=lt}function ri(b,H,le){const te=H.isScene===!0?H.overrideMaterial:null;for(let re=0,Le=b.length;re<Le;re++){const Ge=b[re],{object:Pe,geometry:Oe,group:qe}=Ge;let lt=Ge.material;lt.allowOverride===!0&&te!==null&&(lt=te),Pe.layers.test(le.layers)&&or(Pe,H,le,Oe,lt,qe)}}function or(b,H,le,te,re,Le){D!==null&&re.isNodeMaterial&&D.setObject(b,re),b.onBeforeRender(A,H,le,te,re,Le),b.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),re.onBeforeRender(A,H,le,te,b,Le),re.transparent===!0&&re.side===Zn&&re.forceSinglePass===!1?(re.side=Dn,re.needsUpdate=!0,A.renderBufferDirect(le,H,te,re,b,Le),re.side=zs,re.needsUpdate=!0,A.renderBufferDirect(le,H,te,re,b,Le),re.side=Zn):A.renderBufferDirect(le,H,te,re,b,Le),b.onAfterRender(A,H,le,te,re,Le)}function Ys(b){let H=0;for(const le of b)le.texture!==null&&H++;return H}function Lr(b,H,le){H.isScene!==!0&&(H=et);const te=ke.get(b),re=w.state.lights,Le=w.state.shadowsArray,Ge=re.state.version,Pe=I.getParameters(b,re.state,Le,H,le,w.state.lightProbeGridArray),Oe=I.getProgramCacheKey(Pe);let qe=te.programs;te.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?H.environment:null,te.fog=H.fog;const lt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;te.envMap=R.get(b.envMap||te.environment,lt),te.envMapRotation=te.environment!==null&&b.envMap===null?H.environmentRotation:b.envMapRotation,qe===void 0&&(b.addEventListener("dispose",Qe),qe=new Map,te.programs=qe,te.programVariants=new Map);let gt=qe.get(Oe);if(gt!==void 0){if(te.currentProgram===gt&&te.lightsStateVersion===Ge)return sa(b,Pe),gt}else Pe.uniforms=I.getUniforms(b),D!==null&&b.isNodeMaterial&&D.build(b,le,Pe),b.onBeforeCompile(Pe,A),gt=I.acquireProgram(Pe,Oe),qe.set(Oe,gt),te.uniforms=Pe.uniforms;const Ve=te.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ve.clippingPlanes=Q.uniform),sa(b,Pe),te.needsLights=af(b),te.lightsStateVersion=Ge,te.needsLights&&(Ve.ambientLightColor.value=re.state.ambient,Ve.lightProbe.value=re.state.probe,Ve.sunLights.value=re.state.sun,Ve.sunLightShadows.value=re.state.sunShadow,Ve.directionalLights.value=re.state.directional,Ve.directionalLightShadows.value=re.state.directionalShadow,Ve.spotLights.value=re.state.spot,Ve.spotLightShadows.value=re.state.spotShadow,Ve.rectAreaLights.value=re.state.rectArea,Ve.ltc_1.value=re.state.rectAreaLTC1,Ve.ltc_2.value=re.state.rectAreaLTC2,Ve.pointLights.value=re.state.point,Ve.pointLightShadows.value=re.state.pointShadow,Ve.hemisphereLights.value=re.state.hemi,Ve.sunShadowMatrix.value=re.state.sunShadowMatrix,Ve.sunShadowCascade.value=re.state.sunShadowCascade,Ve.directionalShadowMatrix.value=re.state.directionalShadowMatrix,Ve.spotLightMatrix.value=re.state.spotLightMatrix,Ve.spotLightMap.value=re.state.spotLightMap,Ve.pointShadowMatrix.value=re.state.pointShadowMatrix),te.numLightProbeGrids=Ys(w.state.lightProbeGridArray),te.currentProgram=gt,te.uniformsList=null,gt}function sf(b,H,le,te,re){const Le=ke.get(b),Ge=Le.currentProgram.id+","+te+","+re;let Pe=Le.programVariants.get(Ge);return Pe===void 0?(Pe=Lr(b,H,le),Le.programVariants.set(Ge,Pe)):(Le.currentProgram=Pe,Le.uniformsList=null,Le.outputColorSpace=te,Le.toneMapping=re),Pe}function Cl(b){if(b.uniformsList===null){const H=b.currentProgram.getUniforms();b.uniformsList=Qu.seqWithValue(H.seq,b.uniforms)}return b.uniformsList}function sa(b,H){const le=ke.get(b);le.outputColorSpace=H.outputColorSpace,le.batching=H.batching,le.batchingColor=H.batchingColor,le.instancing=H.instancing,le.instancingColor=H.instancingColor,le.instancingMorph=H.instancingMorph,le.skinning=H.skinning,le.morphTargets=H.morphTargets,le.morphNormals=H.morphNormals,le.morphColors=H.morphColors,le.morphTargetsCount=H.morphTargetsCount,le.numClippingPlanes=H.numClippingPlanes,le.numIntersection=H.numClipIntersection,le.vertexAlphas=H.vertexAlphas,le.vertexTangents=H.vertexTangents,le.toneMapping=H.toneMapping}function oa(b,H,le,te,re){H.isScene!==!0&&(H=et),Ze.resetTextureUnits();const Le=H.fog,Ge=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?H.environment:null,Pe=W===null?A.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:St.workingColorSpace,Oe=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,qe=R.get(te.envMap||Ge,Oe),lt=te.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,gt=!!le.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Ve=!!le.morphAttributes.position,vt=!!le.morphAttributes.normal,Xt=!!le.morphAttributes.color;let Ut=yr;te.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ut=A.toneMapping);const yt=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,sn=yt!==void 0?yt.length:0,Ye=ke.get(te),xn=w.state.lights;if(Re===!0&&(ce===!0||b!==F)){const je=b===F&&te.id===k;Q.setState(te,b,je)}let B=!1,de=!1;te.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==xn.state.version||re.isBatchedMesh&&Ye.batching===!1||!re.isBatchedMesh&&Ye.batching===!0||re.isBatchedMesh&&Ye.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&Ye.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&Ye.instancing===!1||!re.isInstancedMesh&&Ye.instancing===!0||re.isSkinnedMesh&&Ye.skinning===!1||!re.isSkinnedMesh&&Ye.skinning===!0||re.isInstancedMesh&&Ye.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&Ye.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&Ye.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&Ye.instancingMorph===!1&&re.morphTexture!==null||Ye.envMap!==qe||te.fog===!0&&Ye.fog!==Le||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Q.numPlanes||Ye.numIntersection!==Q.numIntersection)||Ye.vertexAlphas!==lt||Ye.vertexTangents!==gt||Ye.morphTargets!==Ve||Ye.morphNormals!==vt||Ye.morphColors!==Xt||Ye.morphTargetsCount!==sn||Ye.numLightProbeGrids!==Ys(w.state.lightProbeGridArray)?B=!0:(Ye.outputColorSpace!==Pe||Ye.toneMapping!==Ut)&&(de=!0):(B=!0,Ye.__version=te.version);let Te=Ye.currentProgram;(B===!0||de===!0)&&(Te=de===!0?sf(te,H,re,Pe,Ut):Lr(te,H,re),D&&te.isNodeMaterial&&D.onUpdateProgram(te,Te,Ye));let Ie=!1,it=!1,_t=!1;const Je=Te.getUniforms(),ct=Ye.uniforms;if(be.useProgram(Te.program)&&(Ie=!0,it=!0,_t=!0),te.id!==k&&(k=te.id,it=!0),Ie||F!==b){be.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Je.setValue(X,"projectionMatrix",b.projectionMatrix),Je.setValue(X,"viewMatrix",b.matrixWorldInverse);const xt=Je.map.cameraPosition;xt!==void 0&&xt.setValue(X,nt.setFromMatrixPosition(b.matrixWorld)),Tt.logarithmicDepthBuffer&&Je.setValue(X,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Je.setValue(X,"isOrthographic",b.isOrthographicCamera===!0),F!==b&&(F=b,it=!0,_t=!0)}if(Ye.needsLights&&(xn.state.sunShadowMap.length>0&&Je.setValue(X,"sunShadowMap",xn.state.sunShadowMap,Ze),xn.state.directionalShadowMap.length>0&&Je.setValue(X,"directionalShadowMap",xn.state.directionalShadowMap,Ze),xn.state.spotShadowMap.length>0&&Je.setValue(X,"spotShadowMap",xn.state.spotShadowMap,Ze),xn.state.pointShadowMap.length>0&&Je.setValue(X,"pointShadowMap",xn.state.pointShadowMap,Ze)),re.isSkinnedMesh){Je.setOptional(X,re,"bindMatrix"),Je.setOptional(X,re,"bindMatrixInverse");const je=re.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Je.setValue(X,"boneTexture",je.boneTexture,Ze))}re.isBatchedMesh&&(Je.setOptional(X,re,"batchingTexture"),Je.setValue(X,"batchingTexture",re._matricesTexture,Ze),Je.setOptional(X,re,"batchingIdTexture"),Je.setValue(X,"batchingIdTexture",re._indirectTexture,Ze),Je.setOptional(X,re,"batchingColorTexture"),re._colorsTexture!==null&&Je.setValue(X,"batchingColorTexture",re._colorsTexture,Ze));const Gt=le.morphAttributes;if((Gt.position!==void 0||Gt.normal!==void 0||Gt.color!==void 0)&&se.update(re,le,Te),(it||Ye.receiveShadow!==re.receiveShadow)&&(Ye.receiveShadow=re.receiveShadow,Je.setValue(X,"receiveShadow",re.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&H.environment!==null&&(ct.envMapIntensity.value=H.environmentIntensity),ct.dfgLUT!==void 0&&(ct.dfgLUT.value=Sb()),it){if(Je.setValue(X,"toneMappingExposure",A.toneMappingExposure),Ye.needsLights&&of(ct,_t),Le&&te.fog===!0&&j.refreshFogUniforms(ct,Le),j.refreshMaterialUniforms(ct,te,ve,me,w.state.transmissionRenderTarget[b.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){const je=M;let xt=0;for(const Rt of w.state.lightProbeGridArray)Rt.texture!==null&&(je.textures[xt]=Rt.texture,je.min[xt]=Rt.boundingBox.min,je.max[xt]=Rt.boundingBox.max,je.resolution[xt]=Rt.resolution,xt++);for(const Rt in je)je[Rt].length=xt;ct.probesSH.value=je.textures,ct.probesMin.value=je.min,ct.probesMax.value=je.max,ct.probesResolution.value=je.resolution}Qu.upload(X,Cl(Ye),ct,Ze)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Qu.upload(X,Cl(Ye),ct,Ze),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Je.setValue(X,"center",re.center),Je.setValue(X,"modelViewMatrix",re.modelViewMatrix),Je.setValue(X,"normalMatrix",re.normalMatrix),Je.setValue(X,"modelMatrix",re.matrixWorld),te.uniformsGroups!==void 0){const je=te.uniformsGroups;for(let xt=0,Rt=je.length;xt<Rt;xt++){const si=je[xt];ee.update(si,Te),ee.bind(si,Te)}}return Te}function of(b,H){b.ambientLightColor.needsUpdate=H,b.lightProbe.needsUpdate=H,b.sunLights.needsUpdate=H,b.sunLightShadows.needsUpdate=H,b.directionalLights.needsUpdate=H,b.directionalLightShadows.needsUpdate=H,b.pointLights.needsUpdate=H,b.pointLightShadows.needsUpdate=H,b.spotLights.needsUpdate=H,b.spotLightShadows.needsUpdate=H,b.rectAreaLights.needsUpdate=H,b.hemisphereLights.needsUpdate=H}function af(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(b,H,le){const te=ke.get(b);te.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),ke.get(b.texture).__webglTexture=H,ke.get(b.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:le,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,H){const le=ke.get(b);le.__webglFramebuffer=H,le.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(b,H=0,le=0){W=b,J=H,G=le;let te=null,re=!1,Le=!1;if(b){const Pe=ke.get(b);if(Pe.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(X.FRAMEBUFFER,Pe.__webglFramebuffer),q.copy(b.viewport),he.copy(b.scissor),ue=b.scissorTest,be.viewport(q),be.scissor(he),be.setScissorTest(ue),k=-1;return}else if(Pe.__webglFramebuffer===void 0)Ze.setupRenderTarget(b);else if(Pe.__hasExternalTextures)Ze.rebindTextures(b,ke.get(b.texture).__webglTexture,ke.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const lt=b.depthTexture;if(Pe.__boundDepthTexture!==lt){if(lt!==null&&ke.has(lt)&&(b.width!==lt.image.width||b.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(b)}}const Oe=b.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Le=!0);const qe=ke.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(qe[H])?te=qe[H][le]:te=qe[H],re=!0):b.samples>0&&Ze.useMultisampledRTT(b)===!1?te=ke.get(b).__webglMultisampledFramebuffer:Array.isArray(qe)?te=qe[le]:te=qe,q.copy(b.viewport),he.copy(b.scissor),ue=b.scissorTest}else q.copy(ae).multiplyScalar(ve).floor(),he.copy(ye).multiplyScalar(ve).floor(),ue=De;if(le!==0&&(te=N),be.bindFramebuffer(X.FRAMEBUFFER,te)&&be.drawBuffers(b,te),be.viewport(q),be.scissor(he),be.setScissorTest(ue),re){const Pe=ke.get(b.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+H,Pe.__webglTexture,le)}else if(Le){const Pe=H;for(let Oe=0;Oe<b.textures.length;Oe++){const qe=ke.get(b.textures[Oe]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Oe,qe.__webglTexture,le,Pe)}}else if(b!==null&&le!==0){const Pe=ke.get(b.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Pe.__webglTexture,le)}k=-1};function Pl(b){const H=ke.get(b);return(H.__readFormat!==b.format||H.__readType!==b.type)&&(H.__readFormat=b.format,H.__readType=b.type,H.__formatReadable=Tt.textureFormatReadable(b.format),H.__typeReadable=Tt.textureTypeReadable(b.type)),H}this.readRenderTargetPixels=function(b,H,le,te,re,Le,Ge,Pe=0){if(!(b&&b.isWebGLRenderTarget)){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ge!==void 0&&(Oe=Oe[Ge],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){be.bindFramebuffer(X.FRAMEBUFFER,Oe);try{const qe=b.textures[Pe],lt=qe.format,gt=qe.type;b.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Pe);const Ve=Pl(qe);if(Ve.__formatReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=b.width-te&&le>=0&&le<=b.height-re&&X.readPixels(H,le,te,re,Se.convert(lt),Se.convert(gt),Le)}finally{const qe=W!==null?ke.get(W).__webglFramebuffer:null;be.bindFramebuffer(X.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(b,H,le,te,re,Le,Ge,Pe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ge!==void 0&&(Oe=Oe[Ge],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if(H>=0&&H<=b.width-te&&le>=0&&le<=b.height-re){be.bindFramebuffer(X.FRAMEBUFFER,Oe);const qe=b.textures[Pe],lt=qe.format,gt=qe.type;b.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Pe);const Ve=Pl(qe);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const vt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,vt),X.bufferData(X.PIXEL_PACK_BUFFER,Le.byteLength,X.STREAM_READ),X.readPixels(H,le,te,re,Se.convert(lt),Se.convert(gt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);const Xt=W!==null?ke.get(W).__webglFramebuffer:null;be.bindFramebuffer(X.FRAMEBUFFER,Xt);const Ut=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await BS(X,Ut,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,vt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Le),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(vt),X.deleteSync(Ut),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,H=null,le=0){const te=Math.pow(2,-le),re=Math.floor(b.image.width*te),Le=Math.floor(b.image.height*te),Ge=H!==null?H.x:0,Pe=H!==null?H.y:0;Ze.setTexture2D(b,0),X.copyTexSubImage2D(X.TEXTURE_2D,le,0,0,Ge,Pe,re,Le),be.unbindTexture()},this.copyTextureToTexture=function(b,H,le=null,te=null,re=0,Le=0){let Ge,Pe,Oe,qe,lt,gt,Ve,vt,Xt;const Ut=b.isCompressedTexture?b.mipmaps[Le]:b.image;if(le!==null)Ge=le.max.x-le.min.x,Pe=le.max.y-le.min.y,Oe=le.isBox3?le.max.z-le.min.z:1,qe=le.min.x,lt=le.min.y,gt=le.isBox3?le.min.z:0;else{const Je=Math.pow(2,-re);Ge=Math.floor(Ut.width*Je),Pe=Math.floor(Ut.height*Je),b.isDataArrayTexture?Oe=Ut.depth:b.isData3DTexture?Oe=Math.floor(Ut.depth*Je):Oe=1,qe=0,lt=0,gt=0}te!==null?(Ve=te.x,vt=te.y,Xt=te.z):(Ve=0,vt=0,Xt=0);const yt=Se.convert(H.format),sn=Se.convert(H.type);let Ye;H.isData3DTexture?(Ze.setTexture3D(H,0),Ye=X.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ze.setTexture2DArray(H,0),Ye=X.TEXTURE_2D_ARRAY):(Ze.setTexture2D(H,0),Ye=X.TEXTURE_2D),be.activeTexture(X.TEXTURE0),be.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,H.flipY),be.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),be.pixelStorei(X.UNPACK_ALIGNMENT,H.unpackAlignment);const xn=be.getParameter(X.UNPACK_ROW_LENGTH),B=be.getParameter(X.UNPACK_IMAGE_HEIGHT),de=be.getParameter(X.UNPACK_SKIP_PIXELS),Te=be.getParameter(X.UNPACK_SKIP_ROWS),Ie=be.getParameter(X.UNPACK_SKIP_IMAGES);be.pixelStorei(X.UNPACK_ROW_LENGTH,Ut.width),be.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ut.height),be.pixelStorei(X.UNPACK_SKIP_PIXELS,qe),be.pixelStorei(X.UNPACK_SKIP_ROWS,lt),be.pixelStorei(X.UNPACK_SKIP_IMAGES,gt);const it=b.isDataArrayTexture||b.isData3DTexture,_t=H.isDataArrayTexture||H.isData3DTexture;if(b.isDepthTexture){const Je=ke.get(b),ct=ke.get(H),Gt=ke.get(Je.__renderTarget),je=ke.get(ct.__renderTarget);be.bindFramebuffer(X.READ_FRAMEBUFFER,Gt.__webglFramebuffer),be.bindFramebuffer(X.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let xt=0;xt<Oe;xt++)it&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ke.get(b).__webglTexture,re,gt+xt),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ke.get(H).__webglTexture,Le,Xt+xt)),X.blitFramebuffer(qe,lt,qe+Ge,lt+Pe,Ve,vt,Ve+Ge,vt+Pe,X.DEPTH_BUFFER_BIT,X.NEAREST);be.bindFramebuffer(X.READ_FRAMEBUFFER,null),be.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(re!==0||b.isRenderTargetTexture||ke.has(b)){const Je=ke.get(b),ct=ke.get(H);be.bindFramebuffer(X.READ_FRAMEBUFFER,P),be.bindFramebuffer(X.DRAW_FRAMEBUFFER,V);for(let Gt=0;Gt<Oe;Gt++)it?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Je.__webglTexture,re,gt+Gt):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Je.__webglTexture,re),_t?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ct.__webglTexture,Le,Xt+Gt):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,ct.__webglTexture,Le),re!==0?X.blitFramebuffer(qe,lt,qe+Ge,lt+Pe,Ve,vt,Ve+Ge,vt+Pe,X.COLOR_BUFFER_BIT,X.NEAREST):_t?X.copyTexSubImage3D(Ye,Le,Ve,vt,Xt+Gt,qe,lt,Ge,Pe):X.copyTexSubImage2D(Ye,Le,Ve,vt,qe,lt,Ge,Pe);be.bindFramebuffer(X.READ_FRAMEBUFFER,null),be.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else _t?b.isDataTexture||b.isData3DTexture?X.texSubImage3D(Ye,Le,Ve,vt,Xt,Ge,Pe,Oe,yt,sn,Ut.data):H.isCompressedArrayTexture?X.compressedTexSubImage3D(Ye,Le,Ve,vt,Xt,Ge,Pe,Oe,yt,Ut.data):X.texSubImage3D(Ye,Le,Ve,vt,Xt,Ge,Pe,Oe,yt,sn,Ut):b.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Le,Ve,vt,Ge,Pe,yt,sn,Ut.data):b.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Le,Ve,vt,Ut.width,Ut.height,yt,Ut.data):X.texSubImage2D(X.TEXTURE_2D,Le,Ve,vt,Ge,Pe,yt,sn,Ut);be.pixelStorei(X.UNPACK_ROW_LENGTH,xn),be.pixelStorei(X.UNPACK_IMAGE_HEIGHT,B),be.pixelStorei(X.UNPACK_SKIP_PIXELS,de),be.pixelStorei(X.UNPACK_SKIP_ROWS,Te),be.pixelStorei(X.UNPACK_SKIP_IMAGES,Ie),Le===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&X.generateMipmap(Ye),be.unbindTexture()},this.initRenderTarget=function(b){ke.get(b).__webglFramebuffer===void 0&&Ze.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ze.setTextureCube(b,0):b.isData3DTexture?Ze.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ze.setTexture2DArray(b,0):Ze.setTexture2D(b,0),be.unbindTexture()},this.resetState=function(){J=0,G=0,W=null,be.reset(),O.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),n.unpackColorSpace=St._getUnpackColorSpace()}}const Ju={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ia{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Eb=new P0(-1,1,1,-1,0,1);class Tb extends tn{constructor(){super(),this.setAttribute("position",new At([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new At([0,2,0,0,2,0],2))}}const Ab=new Tb;class I0{constructor(e){this._mesh=new $e(Ab,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Eb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class M1 extends ia{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof In?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ml.clone(e.uniforms),this.material=new In({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new I0(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class tv extends ia{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class bb extends ia{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Rb{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new Ke);this._width=i.width,this._height=i.height,n=new Gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Hn}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new M1(Ju),this.copyPass.material.blending=Is,this.timer=new Rw}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}tv!==void 0&&(o instanceof tv?i=!0:o instanceof bb&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new Ke);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Cb extends ia{constructor(e,n,i=null,r=null,s=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new He}render(e,n,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const Pb={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new He(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ko extends ia{constructor(e,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Ke(e.x,e.y):new Ke(256,256),this.clearColor=new He(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Gn(s,o,{type:Hn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const h=new Gn(s,o,{type:Hn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+f,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new Gn(s,o,{type:Hn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}const a=Pb;this.highPassUniforms=Ml.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new In({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Ke(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ml.clone(Ju.uniforms),this.blendMaterial=new In({uniforms:this.copyUniforms,vertexShader:Ju.vertexShader,fragmentShader:Ju.fragmentShader,premultipliedAlpha:!0,blending:Ec,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new He,this._oldClearAlpha=1,this._basic=new Bs,this._fsQuad=new I0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Ke(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,n,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ko.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ko.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const n=[],i=e/3;for(let o=0;o<e;o++)n.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=n[o],l=o+1<e?n[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new In({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ke(.5,.5)},direction:{value:new Ke(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new In({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Ko.BlurDirectionX=new Ke(1,0);Ko.BlurDirectionY=new Ke(0,1);const Su={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Lb extends ia{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ml.clone(Su.uniforms),this.material=new s1({name:Su.name,uniforms:this.uniforms,vertexShader:Su.vertexShader,fragmentShader:Su.fragmentShader}),this._fsQuad=new I0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},St.getTransfer(this._outputColorSpace)===Dt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===c0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===f0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===d0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Qc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===p0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===m0?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===h0&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Zo=[{name:"Titanium White",short:"white",r:.96,g:.95,b:.91,strength:1.1},{name:"Cadmium Yellow",short:"yellow",r:.96,g:.76,b:.11,strength:1},{name:"Yellow Ochre",short:"ochre",r:.79,g:.53,b:.18,strength:1},{name:"Alizarin Crimson",short:"crimson",r:.68,g:.13,b:.22,strength:1},{name:"Van Dyke Brown",short:"brown",r:.34,g:.21,b:.13,strength:.8},{name:"Sap Green",short:"green",r:.27,g:.46,b:.17,strength:1},{name:"Phthalo Blue",short:"blue",r:.11,g:.3,b:.6,strength:.9},{name:"Midnight Black",short:"black",r:.11,g:.12,b:.17,strength:.55}],Ib=t=>Math.pow(t,2.2),Db=t=>Math.pow(Math.max(0,t),1/2.2);function Nb(t){let e=0;const n=[0,0,0],i=[0,0,0];if(t.forEach((s,o)=>{if(s<=0)return;const a=Zo[o],l=s*a.strength;e+=l,[a.r,a.g,a.b].forEach((u,f)=>{const h=Ib(u);n[f]+=h*l,i[f]+=Math.log(h+.012)*l})}),e<=0)return{...lp};const r=[0,1,2].map(s=>Db(n[s]/e*.4+(Math.exp(i[s]/e)-.012)*.6));return{r:r[0],g:r[1],b:r[2]}}const lp={r:.8,g:.84,b:.84};function y1(t){const e=Math.max(t.r,t.g,t.b),n=Math.min(t.r,t.g,t.b),i=(e+n)/2,r=e-n;if(r<1e-4)return{h:0,s:0,l:i};const s=r/(1-Math.abs(2*i-1));let o=0;return e===t.r?o=(t.g-t.b)/r%6:e===t.g?o=(t.b-t.r)/r+2:o=(t.r-t.g)/r+4,o*=60,{h:o<0?o+360:o,s,l:i}}function nv(t){const{h:e,s:n,l:i}=y1(t);return i>.86?"Snow white":i<.15?"Deep midnight":n<.14?i>.6?"Morning mist":"Storm grey":e<14||e>=342?i>.62?"Dusk rose":i>.3?"Barn red":"Old mahogany":e<34?i>.62?"Peach":i>.32?"Autumn orange":"Warm bark":e<46?i>.62?"Soft wheat":i>.32?"Honey":"Umber":e<64?i>.68?"Butter":i>.3?"Sunny yellow":"Olive":e<105?i>.55?"Spring leaf":i>.27?"Meadow green":"Deep moss":e<165?i>.5?"Soft sage":"Evergreen":e<200?i>.5?"Lake mist":"Blue spruce":e<250?i>.55?"Summer sky":i>.25?"Mountain blue":"Night blue":e<300?i>.5?"Lilac":"Plum":i>.5?"Wild rose":"Berry"}const mi=(t,e=1,n=1)=>`rgba(${Math.round(Math.min(1,t.r*n)*255)}, ${Math.round(Math.min(1,t.g*n)*255)}, ${Math.round(Math.min(1,t.b*n)*255)}, ${e})`,Sn=(t,e,n)=>({r:t.r+(e.r-t.r)*n,g:t.g+(e.g-t.g)*n,b:t.b+(e.b-t.b)*n}),jt=(t,e,n)=>{const i=Math.min(1,Math.max(0,(n-t)/(e-t)));return i*i*(3-2*i)},an={x:-12,d:90,rx:38,rd:23,level:-8.45},Hs=(t,e)=>{const n=Math.atan2(-e-an.d,t-an.x),i=1+.09*Math.sin(n*3+1)+.05*Math.sin(n*5);return Math.hypot((t-an.x)/an.rx,(-e-an.d)/an.rd)/i},Ub=(t,e)=>Math.sin(t*.061+e*.023)*Math.cos(e*.048-t*.019)+.45*Math.sin(t*.13-e*.09+1.7);function di(t,e){const n=-e,i=Math.abs(t);let r=-.45-2.3*jt(5,17,n)-4.1*jt(14,58,n)-1.1*jt(50,88,n);r+=Ub(t,n)*(.45*jt(9,24,n)+5*jt(125,260,n)),r+=21*jt(125,330,n)+9*jt(38,150,i)*jt(-10,60,n),r+=(Math.sin(t*.021+.6)+Math.sin(t*.047))*5*jt(170,320,n),r+=3.5*jt(9,40,-n);const s=Hs(t,e);if(s<1.5){const o=an.level+.35;r+=(o-r)*jt(1.5,1.06,s),r-=1.8*jt(1.06,.8,s)}return r}const Vt={x:-.2,y:1.6,z:-.7},ei={wide:1.2,low:-.3,tall:.8},up=["tree","cloud","mountain","cabin","flowers"];function Fb(t){const{h:e,s:n,l:i}=y1(t);return i>.74||n<.16&&i>.5?"birch":e>66&&e<285||i<.2||n<.16?"spruce":"maple"}function Ob(t,e){let n=-9,i=300,r=8;for(let s=8;s<335;s+=.35+s*.022){const o=(di(Vt.x+t*s,Vt.z-s)-Vt.y)/s;if(o>=e){let a=r,l=s;for(let u=0;u<8;u+=1){const f=(a+l)/2;(di(Vt.x+t*f,Vt.z-f)-Vt.y)/f>=e?l=f:a=f}return l}o>n&&(n=o,i=s),r=s}return i}function nf(t){const e=(t.u-.5)*ei.wide,n=ei.low+t.v*ei.tall,i=Fb(t.colour);if(t.kind==="mountain"){const h=Math.min(.4,Math.max(.12,n)),d=390+h*260,m=h*d+Vt.y;return{x:Vt.x+e*d,y:0,z:Vt.z-d,d,tall:m,wide:m*(.95+t.size*.75),species:i,afloat:!1}}if(t.kind==="cloud"){const h=Math.max(.15,n),d=330+t.seed%7*6;return{x:Vt.x+e*d,y:Vt.y+h*d,z:Vt.z-d,d,tall:d*(.075+t.size*.11),wide:d*(.15+t.size*.22),species:i,afloat:!1}}const r=Math.max(13,Ob(e,n)),s=Vt.x+e*r,o=Vt.z-r,a=Hs(s,o)<1.02,l=a?an.level+.12:di(s,o),u=Math.min(2.6,Math.max(.72,Math.pow(r/36,.5)));if(t.kind==="cabin"){const h=(3.4+t.size*2.4)*u;return{x:s,y:l,z:o,d:r,tall:h,wide:h*1.35,species:i,afloat:a}}if(t.kind==="flowers"){const h=(1.8+t.size*2.6)*u;return{x:s,y:l,z:o,d:r,tall:.55*u*(.8+t.size*.5),wide:h,species:i,afloat:a}}const f=(4.6+t.size*6.2)*u*(i==="spruce"?1.12:.92);return{x:s,y:l,z:o,d:r,tall:f,wide:f*(i==="spruce"?.5:i==="maple"?.86:.56),species:i,afloat:a}}function Yn(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function Vn(t,e,n,i,r){const s=new Float32Array(t*t),o=Yn(r);let a=.5,l=0,u=e,f=n;for(let h=0;h<i;h+=1){const d=new Float32Array(u*f);for(let m=0;m<d.length;m+=1)d[m]=o();for(let m=0;m<t;m+=1){const g=m/t*f,_=Math.floor(g)%f,v=(_+1)%f;let c=g-Math.floor(g);c=c*c*(3-2*c);for(let p=0;p<t;p+=1){const y=p/t*u,M=Math.floor(y)%u,E=(M+1)%u;let w=y-Math.floor(y);w=w*w*(3-2*w);const x=d[_*u+M],S=d[_*u+E],L=d[v*u+M],A=d[v*u+E];s[m*t+p]+=a*(x+(S-x)*w+(L-x)*c+(x-S-L+A)*w*c)}}l+=a,a*=.5,u*=2,f*=2}for(let h=0;h<s.length;h+=1)s[h]/=l;return s}function tr(t){return t.getContext("2d")}function D0(t,e,n=!0){const i=new Jc(t);return e&&(i.wrapS=gl,i.wrapT=gl),n&&(i.colorSpace=qt),i.anisotropy=8,i}function Pr(t,e,n,i=!0){const r=t.canvas2d(e,e),s=tr(r),o=s.createImageData(e,e);for(let a=0;a<e;a+=1)for(let l=0;l<e;l+=1){const u=a*e+l,f=n(l,a,u);o.data[u*4]=f[0],o.data[u*4+1]=f[1],o.data[u*4+2]=f[2],o.data[u*4+3]=255}return s.putImageData(o,0,0),D0(r,!0,i)}const rf=(t,e,n,i=1)=>[(t[0]+(e[0]-t[0])*n)*i,(t[1]+(e[1]-t[1])*n)*i,(t[2]+(e[2]-t[2])*n)*i];function as(t,e,n,i,r=9){const o=Vn(512,1,5,3,e),a=Vn(512,5,90,3,e+5),l=Vn(512,3,4,3,e+9);return Pr(t,512,(u,f,h)=>{const d=.5+.5*Math.sin(f/512*Math.PI*2*r+o[h]*7),m=Math.min(1,Math.pow(d,3)*.36+(1-a[h])*.62);return rf(n,i,m,.8+l[h]*.4)})}function zb(t,e,n,i,r=6){const o=Vn(512,4,80,3,e),a=Vn(512,1,6,3,e+3),l=Yn(e+7),u=Array.from({length:r},()=>.8+l()*.34),f=Array.from({length:r},()=>Math.floor(l()*512));return Pr(t,512,(h,d,m)=>{const g=Math.floor(d/512*r),_=d/512*r-g,v=_<.03||_>.975||Math.abs(h-f[g])<2,c=Math.pow(.5+.5*Math.sin(_*9+a[m]*8+g*2.4),3);return rf(n,i,Math.min(1,c*.3+(1-o[m])*.6),v?.3:u[g])})}function S1(t,e){const r=Yn(e),s=Array.from({length:6*6},()=>[r(),r(),r()]),o=Vn(512,12,12,4,e+2);return Pr(t,512,(a,l,u)=>{const f=a/512*6,h=l/512*6;let d=9,m=9,g=0;for(let c=-1;c<=1;c+=1)for(let p=-1;p<=1;p+=1){const y=Math.floor(f)+p,M=Math.floor(h)+c,E=s[(M+6)%6*6+(y+6)%6],w=Math.hypot(y+.15+E[0]*.7-f,(M+.15+E[1]*.7-h)*1.25);w<d?(m=d,d=w,g=E[2]):w<m&&(m=w)}const _=Math.min(1,(m-d)/.16),v=g>.6?[150,140,128]:g>.3?[124,119,116]:[140,122,104];return rf([62,56,50],v,_*_*(3-2*_),.68+o[u]*.6)})}function Za(t,e){const i=Vn(512,5,5,5,e),r=Vn(512,70,70,2,e+4);return Pr(t,512,(s,o,a)=>{const l=.62+i[a]*.24+(r[a]-.5)*.6;return[255*l,255*l*.99,240*l]})}function ra(t,e){const i=Vn(256,14,14,3,e),r=Vn(256,60,60,2,e+4);return Pr(t,256,(s,o,a)=>{const l=Math.min(1,.5+Math.pow(i[a],1.4)*.6+(r[a]-.4)*.55);return[255*l,255*l,248*l]})}function kb(t,e){const i=Vn(256,4,4,3,e),r=Vn(256,80,80,1,e+1);return Pr(t,256,(s,o,a)=>{const l=.95+(r[a]-.5)*.04,u=(i[a]-.5)*.12;return[255*Math.min(1,l+u*.3),255*(l-u),255*(l-u)]})}function w1(t,e){const i=Vn(512,60,6,3,e),r=Yn(e),s=Array.from({length:80},()=>.7+r()*.5);return Pr(t,512,(o,a,l)=>{const u=Math.floor(a/512*8),f=a/512*8-u,h=o/512*10+u%2*.5,d=Math.floor(h)%10,m=h-Math.floor(h)<.05||f<.08;return rf([112,84,62],[66,50,40],1-i[l],(m?.4:s[u*10+d])*(.75+f*.35))})}function N0(t,e,n=64){const r=Vn(256,5,5,4,e);return Pr(t,256,(s,o,a)=>{const l=Math.sin(s/256*Math.PI*2*n),u=Math.sin(o/256*Math.PI*2*n),f=.72+.1*l*u+.06*l+(r[a]-.5)*.34;return[255*f,255*f,255*f]})}function Bb(t,e){const i=Vn(256,6,18,4,e);return Pr(t,256,(r,s,o)=>{const a=i[s*256+(r+1)%256]-i[o],l=i[(s+1)%256*256+r]-i[o];return[128+a*900,128+l*900,235]},!1)}function Hb(t){const n=t.canvas2d(512,512),i=tr(n),r=["#5b2f2a","#8d3f33","#d9b46f","#35554f","#e3d2ac","#8d3f33","#35554f","#c98f4c","#5b2f2a","#e3d2ac","#8d3f33"];r.forEach((o,a)=>{i.fillStyle=o,i.beginPath(),i.arc(512/2,512/2,512/2*(1-a/r.length),0,Math.PI*2),i.fill()});const s=Yn(41);for(let o=0;o<5200;o+=1){const a=Math.sqrt(s())*512*.495,l=s()*Math.PI*2,u=512/2+Math.cos(l)*a,f=512/2+Math.sin(l)*a;i.strokeStyle=s()>.5?"rgba(255, 240, 210, 0.13)":"rgba(20, 10, 6, 0.2)",i.lineWidth=2,i.beginPath(),i.moveTo(u,f),i.lineTo(u+Math.cos(l+1.1)*9,f+Math.sin(l+1.1)*9),i.stroke()}return D0(n,!1)}function Gb(t,e){const n=t.canvas2d(512,256),i=tr(n),r=Yn(e),s=Array.from({length:6},(a,l)=>({x:105+l*60+r()*24,h:(40+r()*74)*(1-Math.abs(l-2.5)*.17)}));for(let a=0;a<420;a+=1){const l=s[Math.floor(r()*s.length)],u=r(),f=11+r()*25*(1-u*.4),h=l.x+(r()-.5)*82*(1-u*.6),d=184-u*l.h-r()*8,m=Math.floor(188+u*67),g=i.createRadialGradient(h-f*.2,d-f*.3,0,h,d,f);g.addColorStop(0,`rgba(${m}, ${m}, ${Math.min(255,m+8)}, 0.5)`),g.addColorStop(.55,`rgba(${m}, ${m}, ${Math.min(255,m+8)}, 0.24)`),g.addColorStop(1,`rgba(${m}, ${m}, ${Math.min(255,m+8)}, 0)`),i.fillStyle=g,i.fillRect(h-f,d-f,f*2,f*2)}i.globalCompositeOperation="destination-out";const o=i.createLinearGradient(0,172,0,212);return o.addColorStop(0,"rgba(0, 0, 0, 0)"),o.addColorStop(1,"rgba(0, 0, 0, 1)"),i.fillStyle=o,i.fillRect(0,172,512,84),D0(n,!1)}function Vb(t){const e=new A0,n=new dt(20,24,12),i=new Float32Array(n.attributes.position.count*3);for(let l=0;l<n.attributes.position.count;l+=1){const u=Math.min(1,Math.max(0,n.attributes.position.getY(l)/40+.5)),f=u>.5;i[l*3]=f?.55-(u-.5)*.5:.2+u*.3,i[l*3+1]=f?.66-(u-.5)*.4:.15+u*.35,i[l*3+2]=f?.78:.08+u*.4}n.setAttribute("color",new cn(i,3)),e.add(new $e(n,new Bs({side:Dn,vertexColors:!0})));const r=new Bs;r.color.setRGB(7,6,4.5);const s=new $e(new dt(2.4,12,8),r);s.position.set(7,11,-9),e.add(s);const o=new yl(t.renderer),a=o.fromScene(e,.04).texture;return o.dispose(),a}const Wb=12,Xb=13,Yb=1.35;function qb(t,e,n,i){const r=ra(t,77),s=new ot({color:12158019,roughness:.42,bumpMap:r,bumpScale:.3,emissive:3809288,emissiveIntensity:.25}),o=new ot({color:6242342,roughness:.95,bumpMap:r,bumpScale:1}),a=new dt(.016,14,10).scale(1,1.3,1),l=new dt(.0175,14,6,0,Math.PI*2,0,1.4),u=new pt(.0022,.0028,.01,6),f=()=>{const _=new It,v=new $e(a,s),c=new $e(l,o);c.position.y=.005;const p=new $e(u,o);return p.position.y=.025,_.add(v,c,p),_},h=[];for(let _=0;_<Xb;_+=1){const v=_*2.4,c=.022*Math.sqrt(_),p=f();p.position.set(i.x+Math.cos(v)*c,.845+(.03-c*.25),i.z+Math.sin(v)*c),p.rotation.set(.8*Math.sin(v),v,.6*Math.cos(v)),p.visible=!1,e.add(p),h.push(p)}const d=[];let m=4;const g=_=>{e.remove(_.group),d.splice(d.indexOf(_),1)};return{model:f,bowl(_){h.forEach((v,c)=>{v.visible=c<_})},get lying(){return d.length},update(_,v,c,p){let y=null;if(m-=_*p,m<=0&&(m=6+Math.random()*5,c.length>0&&d.length<Wb)){const M=c[Math.floor(Math.random()*c.length)];for(let E=0;E<6&&!y;E+=1){const w=Math.random()*Math.PI*2,x=.9+M.wide*(.25+Math.random()*.3),S=M.x+Math.cos(w)*x,L=M.z+Math.sin(w)*x;if(Hs(S,L)<1.15||L>-7)continue;const A=di(S,L),C=f();C.scale.setScalar(3),C.position.set(S,A+.04,L),C.rotation.set(1.3,Math.random()*6,0),e.add(C),d.push({group:C,x:S,y:A,z:L,age:0,glint:Math.random()}),y=new z(S,A,L)}}for(const M of d){M.age+=_;const E=Math.min(1,M.age/.7),w=E<1?(1-E*E)*3.2:0,x=M.age>.7&&M.age<1.1?Math.sin((M.age-.7)/.4*Math.PI)*.12:0;M.group.position.y=M.y+.04+w+x,M.glint-=_,M.glint<=0&&(M.glint=.55+Math.random()*.4,n.add({x:M.x+(Math.random()-.5)*.2,y:M.y+.15,z:M.z+(Math.random()-.5)*.2,vy:.45,life:1.4,size:.09,grow:-.04,r:2.4,g:1.7,b:.6,alpha:.75,wander:.2})),M.group.rotation.y+=_*.4*Math.sin(v+M.x)}return y},gather(_,v){const c=[];for(const p of d.slice())p.age<.8||Math.hypot(p.x-_,p.z-v)>Yb||(c.push(new z(p.x,p.y,p.z)),g(p));return c},nearest(_,v){let c=null,p=1/0;for(const y of d){const M=Math.hypot(y.x-_,y.z-v);M<p&&(p=M,c=y)}return c?new z(c.x,c.y,c.z):null},clear(){for(const _ of d.slice())g(_);m=4}}}const Ai=960,hi=640;function $b(t){const i=[],r=[];for(let u=0;u<100;u+=1)for(let f=0;f<150;f+=1){const h=((f+.5)/150-.5)*ei.wide,d=ei.low+(1-(u+.5)/100)*ei.tall;let m=-1;if(d<.13){for(let g=8;g<335;g+=.8+g*.035)if((di(Vt.x+h*g,Vt.z-g)-Vt.y)/g>=d){m=g;break}}if(r.push(m>0),m<0){const g=Math.min(1,Math.max(0,d/.5));i.push(Sn({r:.97,g:.91,b:.8},{r:.62,g:.77,b:.88},Math.pow(g,.8)))}else Hs(Vt.x+h*m,Vt.z-m)<1?i.push({r:.62,g:.78,b:.86}):i.push(Sn({r:.72,g:.76,b:.5},{r:.7,g:.78,b:.79},Math.pow(Math.min(1,m/300),.6)))}const s={sky:t.canvas2d(Ai,hi),land:t.canvas2d(Ai,hi)},o=Yn(77),a=tr(s.sky);a.fillStyle="#e9e7da",a.fillRect(0,0,Ai,hi);const l=tr(s.land);for(const u of[0,1]){const f=u===0?a:l;f.lineCap="round";for(const[h,d,m]of[[900,74,26],[1900,38,11],[3600,18,6]])for(let g=0;g<h;g+=1){const _=Math.floor(o()*150),v=Math.floor(o()*100),c=v*150+_;if(u===1&&!r[c]||u===0&&r[c]&&o()>.2||u===1&&m>7&&v>2&&!r[c-150*(m>12?3:1)])continue;const p=u===0?-.25+o()*.5:-.12+o()*.24,y=(_+o())/150*Ai,M=(v+o())/100*hi;f.strokeStyle=mi(i[c],u===0?.4:.8,.95+o()*.1),f.lineWidth=m*(.6+o()*.7),f.beginPath(),f.moveTo(y-Math.cos(p)*d*.5,M-Math.sin(p)*d*.5),f.lineTo(y+Math.cos(p)*d*.5,M+Math.sin(p)*d*.5),f.stroke()}}return s}const Rr=Ai/ei.wide,ls={r:1,g:.99,b:.95},Qo={r:.12,g:.14,b:.24};function Si(t,e,n,i,r,s,o,a=0){t.strokeStyle=e,t.lineWidth=Math.max(.8,n),t.beginPath(),t.moveTo(i,r),t.quadraticCurveTo((i+s)/2,(r+o)/2+a,s,o),t.stroke()}function Kb(t,e,n,i,r,s){const o=n.tall/n.d*Rr,a=n.wide/n.d*Rr/2,l=e.colour;if(n.species==="spruce"){Si(t,"rgba(66, 48, 36, 0.95)",o*.035,i,r,i,r-o*.9);const m=Math.round(Math.min(17,Math.max(6,o/9)));for(let g=0;g<=m;g+=1){const _=g/m,v=r-o*(1-_*.88),c=a*(.06+.94*Math.pow(_,.9));for(let p=0;p<9;p+=1){const y=p%2===0?1:-1,M=c*(.55+s()*.5),E=y>0?s()*.3:0,w=E>0?Sn(l,ls,E):Sn(l,Qo,.12+s()*.38);Si(t,mi(w,.9),o*.022+.8,i+y*c*.06,v+s()*3,i+y*M,v+M*.34+s()*4,-M*.12)}}return}const u=n.species==="birch",f=u?"rgba(236, 232, 222, 0.98)":"rgba(92, 64, 46, 0.98)",h=(s()-.5)*a*.3;if(Si(t,f,o*(u?.045:.065),i,r,i+h,r-o*.62),Si(t,f,o*.026,i+h*.5,r-o*.36,i+a*.5,r-o*.68),Si(t,f,o*.026,i+h*.4,r-o*.3,i-a*.5,r-o*.62),u)for(let m=0;m<6;m+=1)Si(t,"rgba(50, 46, 44, 0.8)",1.2,i-o*.016,r-o*(.08+m*.08),i+o*.012,r-o*(.085+m*.08));const d=Math.round(Math.min(230,70+o*.8));for(let m=0;m<d;m+=1){const g=s()*Math.PI*2,_=Math.sqrt(s()),v=Math.cos(g)*_*a,c=Math.sin(g)*_*o*.34,p=v/a*.35-c/(o*.34)*.6,y=m/d,M=p*y>.05?Sn(l,ls,Math.min(.45,p*y*.7)):Sn(l,Qo,Math.min(.5,(1-y)*.4+Math.max(0,-p)*.25)),E=o*.035+s()*3;Si(t,mi(M,.85),o*.03+1,i+h+v,r-o*.66+c,i+h+v+E*Math.cos(g),r-o*.66+c+E*.6)}}function Zb(t,e,n,i,r,s){const o=n.wide/n.d*Rr,a=n.tall/n.d*Rr;for(let l=0;l<110;l+=1){const u=s(),f=(s()+s()-1)*o*.5*(1-u*.35),h=a*.32-u*a*.85*(1-Math.abs(f/o)*1.3),d=o*(.045+s()*.075),m=Sn(Sn(e.colour,{r:.6,g:.68,b:.78},(1-u)*.4),ls,u*.45),g=t.createRadialGradient(i+f,r+h,0,i+f,r+h,d);g.addColorStop(0,mi(m,.52)),g.addColorStop(.6,mi(m,.24)),g.addColorStop(1,mi(m,0)),t.fillStyle=g,t.fillRect(i+f-d,r+h-d,d*2,d*2)}}function Qb(t,e,n,i,r){const s=hi*(1-((n.tall-Vt.y)/n.d-ei.low)/ei.tall),o=hi*(1-(.02-ei.low)/ei.tall),a=n.wide/n.d*Rr,l=o-s,u=_=>{const v=[];for(let c=1;c<=9;c+=1){const p=c/9;v.push([i+_*a*Math.pow(p,1.12)+(r()-.5)*a*.05,s+l*p+(r()-.5)*l*.05])}return v},f=u(-1),h=u(1),d=[[i,s]];for(let _=1;_<=8;_+=1)d.push([i+Math.sin(_*1.9+e.seed)*a*.07+a*.03*_,s+l*_/8]);const m=(_,v)=>{t.fillStyle=v,t.beginPath(),t.moveTo(i,s);for(const[c,p]of _)t.lineTo(c,p);for(let c=d.length-1;c>=0;c-=1)t.lineTo(d[c][0],d[c][1]);t.closePath(),t.fill()};m(f,mi(Sn(e.colour,Qo,.36))),m(h,mi(Sn(e.colour,ls,.12)));for(let _=0;_<130;_+=1){const v=Math.pow(r(),.8)*.96,c=r()>.42?1:-1,p=d[Math.min(8,Math.floor(v*8))][0]+c*r()*.83*a*Math.pow(v,1.12),y=s+l*v+2,M=l*(.05+r()*.11),E=v<.32+r()*.34,w=E?c>0?ls:{r:.72,g:.8,b:.92}:Sn(e.colour,c>0?ls:Qo,r()*.38);Si(t,mi(w,E?.88:.45),2+r()*l*.022,p,y,p+c*M*.62,y+M)}const g=t.createLinearGradient(0,o-l*.42,0,o);g.addColorStop(0,"rgba(236, 232, 220, 0)"),g.addColorStop(1,"rgba(236, 232, 220, 0.75)"),t.fillStyle=g,t.beginPath(),t.moveTo(i-a*.62,o-l*.42),t.lineTo(i+a*.62,o-l*.42),t.lineTo(i+a,o+12),t.lineTo(i-a,o+12),t.fill()}function Jb(t,e,n,i,r,s){const o=n.tall/n.d*Rr,a=n.wide/n.d*Rr,l=o*.5,u=a*.38,f=i-a/2;for(let h=0;h<9;h+=1){const d=r-l*(h+.5)/9;Si(t,`rgba(${Math.round(118+s()*24)}, ${Math.round(82+s()*18)}, 54, 1)`,l/8,f,d,f+u,d),Si(t,`rgba(${Math.round(150+s()*26)}, ${Math.round(108+s()*20)}, 70, 1)`,l/8,f+u,d,f+a,d)}t.fillStyle="#6e4a33",t.beginPath(),t.moveTo(f,r-l),t.lineTo(f+u/2,r-o),t.lineTo(f+u,r-l),t.fill(),t.fillStyle="#8b8178",t.fillRect(f+a*.7,r-o*1.16,a*.09,o*.4),t.fillStyle=mi(e.colour),t.beginPath(),t.moveTo(f+u/2,r-o),t.lineTo(f+u+a*.03,r-l*.94),t.lineTo(f+a*1.05,r-l*.94),t.lineTo(f+a-u*.42,r-o),t.fill();for(let h=0;h<14;h+=1){const d=s(),m=f+u*.6+s()*a*.55+d*u*.3;Si(t,mi(Sn(e.colour,s()>.5?ls:Qo,.3),.7),Math.max(1,o*.02),m,r-o+d*o*.4,m+a*.05,r-o+d*o*.4+o*.08)}t.fillStyle="#3b2a20",t.fillRect(f+u*.34,r-l*.66,u*.3,l*.66),t.fillStyle="#ffd98a",t.fillRect(f+u+a*.18,r-l*.66,a*.12,l*.3),t.fillRect(f+u+a*.38,r-l*.66,a*.12,l*.3)}function jb(t,e,n,i,r,s){const o=n.wide/n.d*Rr,a=n.tall/n.d*Rr;for(let l=0;l<46;l+=1){const u=i+(s()+s()-1)*o*.5,f=r+(s()-.5)*o*.16,h=a*(.5+s()*.6);Si(t,"rgba(84, 118, 58, 0.75)",1.2,u,f,u+(s()-.5)*3,f-h),t.fillStyle=mi(Sn(e.colour,s()>.35?ls:Qo,s()*.32),.95),t.beginPath(),t.ellipse(u,f-h,1.5+o*.018,1.2+o*.014,s()*3,0,Math.PI*2),t.fill()}}const iv=t=>t.kind==="cloud"||t.kind==="mountain";function E1(t,e){const n=e.map(i=>({dab:i,place:nf(i)})).sort((i,r)=>r.place.d-i.place.d);return[{wash:t.sky},...n.filter(i=>iv(i.dab)),{wash:t.land},...n.filter(i=>!iv(i.dab))]}function ju(t,e){t.save(),t.scale(t.canvas.width/Ai,t.canvas.height/hi),t.lineCap="round",t.lineJoin="round";for(const n of e){if("wash"in n){t.drawImage(n.wash,0,0,Ai,hi);continue}const{dab:i,place:r}=n,s=((r.x-Vt.x)/r.d/ei.wide+.5)*Ai,o=hi*(1-((r.y-Vt.y)/r.d-ei.low)/ei.tall),a=Yn(i.seed*131+7);i.kind==="tree"?Kb(t,i,r,s,o,a):i.kind==="cloud"?Zb(t,i,r,s,o,a):i.kind==="mountain"?Qb(t,i,r,s,a):i.kind==="cabin"?Jb(t,i,r,s,o,a):jb(t,i,r,s,o,a)}t.restore()}const e3=(t,e,n)=>ju(tr(t),E1(e,n));function t3(t,e,n){const i=t.canvas2d(Ai,hi),r=t.canvas2d(Ai,hi);return{begin(s,o){const a=E1(n,[...s,o]),l=a.findIndex(u=>"dab"in u&&u.dab===o);ju(tr(i),a.slice(0,l)),tr(r).clearRect(0,0,Ai,hi),ju(tr(r),a.slice(l+1))},draw(s){const o=tr(e);o.drawImage(i,0,0,e.width,e.height),ju(o,[{dab:s,place:nf(s)}]),o.drawImage(r,0,0,e.width,e.height)}}}const T1="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",ao=t=>T1.charAt(Math.max(0,Math.min(63,Math.round(t)))),dd=6,hd=20,n3=t=>t.map(e=>ao(up.indexOf(e.kind)*8+Math.round(e.size*7))+ao(e.u*63)+ao(e.v*63)+ao(e.colour.r*63)+ao(e.colour.g*63)+ao(e.colour.b*63)).join("");function i3(t){const e=[];for(let n=0;n+dd<=t.length;n+=dd){const i=[0,1,2,3,4,5].map(s=>T1.indexOf(t.charAt(n+s))),r=Math.floor(i[0]/8);i.some(s=>s<0)||r>=up.length||e.push({kind:up[r],size:i[0]%8/7,u:i[1]/63,v:i[2]/63,colour:{r:i[3]/63,g:i[4]/63,b:i[5]/63},seed:n/dd+1})}return e}const cp=3,fp=4;function U0(t){const e=t.store.get("days");return typeof e=="number"&&Number.isFinite(e)?Math.max(0,Math.floor(e)):0}function r3(t,e){const n=U0(t),i=n%cp,r=e.slice(-hd*fp);for(let s=0;s<fp;s+=1)t.store.set(`wall${i}${s}`,n3(r.slice(s*hd,(s+1)*hd)));t.store.set("days",n+1)}function s3(t){const e=U0(t),n=[];for(let i=1;i<=Math.min(cp,e);i+=1){const r=(e-i)%cp,s=[];for(let o=0;o<fp;o+=1){const a=t.store.get(`wall${r}${o}`);typeof a=="string"&&s.push(...i3(a))}n.push(s)}return n}const A1=t=>t.map(([e,n,i,r,s,o,a],l)=>({kind:e,u:n,v:i,size:r,colour:{r:s,g:o,b:a},seed:l*3+2})),o3=()=>A1([["mountain",.66,.8,.7,.4,.45,.58],["mountain",.42,.63,.5,.45,.46,.56],["cloud",.3,.86,.6,.97,.92,.88],["cloud",.86,.9,.3,.97,.88,.84],["tree",.16,.1,.8,.2,.38,.2],["tree",.27,.19,.5,.25,.44,.22],["tree",.07,.17,.5,.2,.36,.24],["tree",.86,.12,.7,.86,.5,.16],["tree",.76,.2,.4,.9,.62,.2],["tree",.95,.2,.6,.24,.4,.2],["tree",.6,.24,.3,.88,.86,.72],["cabin",.48,.17,.4,.6,.22,.2],["flowers",.36,.08,.6,.86,.4,.56],["flowers",.62,.07,.5,.95,.78,.25]]),a3=()=>A1([["cloud",.62,.84,.8,.96,.8,.76],["cloud",.24,.9,.4,.96,.86,.8],["mountain",.36,.76,.8,.46,.42,.55],["mountain",.7,.6,.6,.4,.42,.55],["tree",.82,.24,.5,.2,.34,.3],["tree",.9,.2,.7,.18,.32,.24],["tree",.7,.25,.3,.24,.4,.3],["cabin",.3,.2,.7,.42,.28,.2],["tree",.12,.12,.9,.18,.34,.18],["tree",.2,.17,.6,.22,.4,.2],["tree",.94,.08,1,.14,.28,.2],["flowers",.5,.08,.8,.9,.72,.3],["flowers",.7,.05,.6,.8,.3,.34]]),l3=146.83,ys=t=>l3*Math.pow(2,t/12),pd=[[0,7,12,16,19],[-3,4,9,12,16],[-7,0,5,9,14],[-5,2,7,11,14]],lo=[12,14,16,19,21,24,26,28];function u3(t){const{ctx:e,out:n}=t.audio,i=e.createBuffer(2,Math.floor(e.sampleRate*2.4),e.sampleRate);for(let C=0;C<2;C+=1){const D=i.getChannelData(C);for(let N=0;N<D.length;N+=1)D[N]=(Math.random()*2-1)*Math.pow(1-N/D.length,3.4)}const r=e.createConvolver();r.buffer=i;const s=e.createGain();s.gain.value=.26,r.connect(s).connect(n);const o=e.createBuffer(1,e.sampleRate*3,e.sampleRate),a=o.getChannelData(0);for(let C=0;C<a.length;C+=1)a[C]=Math.random()*2-1;const l=(C,D,N)=>{const P=e.createBufferSource();P.buffer=o,P.loop=!0;const V=e.createBiquadFilter();V.type=C,V.frequency.value=D,V.Q.value=N;const J=e.createGain();return J.gain.value=0,P.connect(V).connect(J).connect(n),P.start(),{gain:J,filter:V}},u=l("lowpass",420,.4),f=l("bandpass",2400,.5),h=l("lowpass",240,.6),d=l("bandpass",3200,.35),m=l("lowpass",900,.5),g=l("bandpass",3100,.8),_=(C,D,N,P,V="triangle",J=.6,G=1)=>{const W=e.createOscillator();W.type=V,W.frequency.setValueAtTime(C,D),G!==1&&W.frequency.exponentialRampToValueAtTime(C*G,D+N*.8);const k=e.createGain();if(k.gain.setValueAtTime(1e-4,D),k.gain.exponentialRampToValueAtTime(P,D+Math.min(.012,N*.2)),k.gain.exponentialRampToValueAtTime(1e-4,D+N),W.connect(k),k.connect(n),J>0){const F=e.createGain();F.gain.value=J,k.connect(F).connect(r)}W.start(D),W.stop(D+N+.05)},v=(C,D,N)=>{_(ys(C),D,2.6,N,"triangle",.8),_(ys(C)*2.001,D,1.1,N*.32,"sine",.6),_(ys(C)*3,D,.35,N*.13,"sine",.4)},c=(C,D,N,P,V,J="bandpass",G=1)=>{const W=e.createBufferSource();W.buffer=o;const k=e.createBiquadFilter();k.type=J,k.frequency.setValueAtTime(N,C),G!==1&&k.frequency.exponentialRampToValueAtTime(N*G,C+D),k.Q.value=P;const F=e.createGain();F.gain.setValueAtTime(1e-4,C),F.gain.exponentialRampToValueAtTime(V,C+D*.15),F.gain.exponentialRampToValueAtTime(1e-4,C+D),W.connect(k).connect(F),F.connect(n),W.start(C,Math.random()*2,D+.05)};let p=0,y=1.5,M=2,E=0,w=3,x=1,S=.4,L=0,A=0;return{update(C,D){L+=C;const N=e.currentTime,P=.6+.4*Math.sin(L*.23)*Math.sin(L*.071+1);u.gain.gain.setTargetAtTime((.02+D.outside*.07)*P,N,.4),f.gain.gain.setTargetAtTime((.002+D.outside*.012)*P,N,.5),h.gain.gain.setTargetAtTime(.012+D.fire*.075,N,.3);const V=D.rain??0;d.gain.gain.setTargetAtTime(V*(.012+D.outside*.05),N,.6),m.gain.gain.setTargetAtTime(V*.05*(1-D.outside*.7),N,.6),g.gain.gain.setTargetAtTime(D.brush*(.03+.02*Math.sin(L*21)),N,.04),S-=C,S<=0&&(S=.06+Math.random()*.5,D.fire>.05&&c(N,.03+Math.random()*.03,1600+Math.random()*2600,2,.05*D.fire*Math.random())),y-=C,y<=0&&(y=7.2,p=(p+1)%pd.length,pd[p].slice(0,3).forEach((G,W)=>{_(ys(G),N+W*.05,7.6,.017,"sine",.5),v(G-0,N+W*.16,.034)}),E=0),M-=C,M<=0&&(M=[.6,.6,1.2,.6,1.8][E%5],E+=1,Math.random()<.72&&v(pd[p][Math.floor(Math.random()*5)]+(Math.random()<.5?12:0),N,.026+Math.random()*.014));const J=Math.max(0,(D.day-.78)/.22);if(w-=C,w<=0&&(w=1.6+Math.random()*6,Math.random()>J)){const G=2300+Math.random()*1700,W=2+Math.floor(Math.random()*4);for(let k=0;k<W;k+=1)_(G*(1+Math.random()*.12),N+k*(.11+Math.random()*.05),.09,.007+D.outside*.012,"sine",.5,.8+Math.random()*.5)}if(x-=C,x<=0&&(x=.75+Math.random()*.4,J>.1))for(let G=0;G<3;G+=1)_(4350,N+G*.055,.04,.006*J*(.5+D.outside),"sine",.2)},play(C,D=0){const N=e.currentTime;if(C==="dip")c(N,.16,900,1.4,.12,"lowpass",.5),v(lo[D%lo.length],N,.05);else if(C==="pick")c(N,.05,2200,2,.1),_(620,N,.08,.05,"triangle",.3);else if(C==="rinse")for(let P=0;P<6;P+=1)c(N+P*.13,.16,700+P%2*500,1.5,.12,"bandpass",1.6),_(500+Math.random()*500,N+P*.13,.07,.025,"sine",.3,1.8);else if(C==="shake")for(let P=0;P<9;P+=1)c(N+P*.085,.05,1300,1.2,.17),_(170,N+P*.085,.05,.08,"triangle",.2,.7);else if(C==="set")[0,2,4].forEach((P,V)=>v(lo[(D+P)%lo.length],N+V*.085,.05));else if(C==="big")_(ys(-12),N,2.6,.13,"sine",.8),c(N,1.8,180,.6,.12,"lowpass",.5),[0,7,12,16].forEach((P,V)=>v(P,N+.2+V*.12,.05));else if(C==="chirp")for(let P=0;P<3;P+=1)_(1500+P*130,N+P*.1,.07,.04,"triangle",.4,1.35);else if(C==="crunch")for(let P=0;P<16;P+=1)c(N+P*.26+Math.random()*.05,.04,2700,1.6,.075);else C==="nut"?(_(880,N,.05,.06,"triangle",.3),_(1180,N+.05,.05,.05,"triangle",.3)):C==="step"?(A=1-A,c(N,.09,210+A*45,1,.16,"lowpass",.6)):C==="grass"?c(N,.15,1500+Math.random()*700,.7,.028):C==="creak"?(_(150,N,.5,.02,"sawtooth",.4,1.3),_(96,N,.3,.06,"sine",.3)):C==="voice"?[0,1,2].forEach(P=>_(ys(-9+[0,2,-1][(P+D)%3]),N+P*.17,.2,.028,"sine",.5,.94)):C==="gather"?(c(N,.12,1800,.8,.05),[0,4,7].forEach((P,V)=>v(lo[(D+P)%lo.length]+12,N+V*.06,.04))):C==="drop"?(_(700,N,.04,.025,"triangle",.3),_(520,N+.14,.04,.018,"triangle",.3)):C==="plant"?(c(N,.35,260,.8,.08,"lowpass",.5),[0,5,9,12,17].forEach((P,V)=>v(P,N+.15+V*.1,.05))):C==="aim"?([12,16,19,24].forEach((P,V)=>v(P,N+V*.11,.06)),_(ys(24),N+.44,1.4,.02,"sine",.5)):(c(N,.1,500,1,.2,"lowpass"),[0,4,7,12,16,19,24].forEach((P,V)=>v(P,N+.25+V*.16,.06)))}}}function Qn(t,e=!1){const n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),r=new Set(Object.keys(t[0].morphAttributes)),s={},o={},a=t[0].morphTargetsRelative,l=new tn;l.morphTargetsRelative=a;let u=0;for(let f=0;f<t.length;++f){const h=t[f];let d=0,m=0;if(n!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in h.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(h.attributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in h.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==t[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(h.morphAttributes[g]),m++}if(m!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(n)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,g,f),u+=g}}if(n){let f=0;const h=[];for(let d=0;d<t.length;++d){const m=t[d].index;for(let g=0;g<m.count;++g)h.push(m.getX(g)+f);f+=t[d].attributes.position.count}l.setIndex(h)}for(const f in s){const h=rv(s[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,h)}for(const f in o){const h=o[f][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let d=0;d<h;++d){const m=[];for(let _=0;_<o[f].length;++_)m.push(o[f][_][d]);const g=rv(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(g)}}}return l}function rv(t){let e,n,i,r=-1,s=0;for(let u=0;u<t.length;++u){const f=t[u];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=f.itemSize),n!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*n}const o=new e(s),a=new cn(o,n,i);let l=0;for(let u=0;u<t.length;++u){const f=t[u];if(f.isInterleavedBufferAttribute){const h=l/n;for(let d=0,m=f.count;d<m;d++)for(let g=0;g<n;g++){const _=f.getComponent(d,g);a.setComponent(d+h,g,_)}}else o.set(f.array,l);l+=f.count*n}return r!==void 0&&(a.gpuType=r),a}const sv=3.08,Ea=5.38,Ta=.44,Pn={x0:-2.7,x1:2.7,y0:.76,y1:2.96},Fn={x0:3.2,x1:4.35,y1:2.24},Ic={wide:1.5,tall:1},Qi={x:3.4,z:.5,yaw:.647},$r={x:-3.62,z:-2.72,yaw:.92},uo={x:2,y:.83,z:-3.7};function rt(t,e,n,i=.6){const r=new Vi(t,e,n),s=r.attributes.uv,o=[[n,e],[n,e],[t,n],[t,n],[t,e],[t,e]];for(let a=0;a<s.count;a+=1){const[l,u]=o[Math.floor(a/4)],f=s.getX(a)*l*i,h=s.getY(a)*u*i;l>=u?s.setXY(a,f,h):s.setXY(a,h,f)}return r}function Ss(t,e,n){const i=new pt(e,e,t,12,1),r=i.attributes.uv;for(let s=0;s<r.count;s+=1)r.setXY(s,r.getY(s)*t*.32+n,r.getX(s)*.6+n*1.7);return i.rotateZ(Math.PI/2)}function c3(t,e,n){const i=Yn(303),r=as(t,1,[214,164,104],[138,90,52],5),s=zb(t,2,[176,126,82],[96,62,40],6),o=as(t,3,[136,92,60],[66,42,28],6),a=as(t,4,[226,192,142],[160,118,74],5),l=S1(t,5),u=w1(t,6),f=N0(t,7),h=ra(t,10),d=(I,j,oe,Z=16777215)=>new ot({map:I,bumpMap:I,bumpScale:j,roughness:oe,color:Z,envMapIntensity:.5}),m={log:d(r,2,.78),floor:d(s,2,.6),dark:d(o,1.5,.62),pale:d(a,1,.55),stone:d(l,5,.9),roof:d(u,3,.9),white:d(f,1,.85,15788248),red:d(f,1,.8,10242612),green:d(f,1,.75,4155996),ochre:d(f,1,.75,13210954),blue:d(f,1,.75,4483215),leaf:d(h,2,.8,6262597),clay:d(f,1,.9,11561290),soot:d(l,2,1,3814190),iron:d(f,.5,.5,3355706)},g=new Map,_=(I,j,oe,Z,Q,ge=0,U=0,se=0)=>{ge!==0&&j.rotateX(ge),se!==0&&j.rotateZ(se),U!==0&&j.rotateY(U),j.translate(oe,Z,Q);const ie=g.get(I);ie?ie.push(j):g.set(I,[j])},v=.28;for(let I=0;I<11;I+=1){const j=.14+I*v,oe=.158;let Z=-5.35;const Q=[];j>Pn.y0&&j<Pn.y1&&Q.push([Pn.x0,Pn.x1]),j<Fn.y1&&Q.push([Fn.x0,Fn.x1]);for(const[ge,U]of[...Q,[5.35,0]])_("log",Ss(ge-Z,oe,i()),(ge+Z)/2,j,-4),Z=U;_("log",Ss(10.7,oe,i()),0,j,4);for(const ge of[-5,5])_("log",Ss(8.7,oe,i()),ge,j+.14,0,0,Math.PI/2)}for(const I of[-5,5])_("log",Ss(8.7,.158,i()),I,0,0,0,Math.PI/2);for(let I=0;I<8;I+=1){const j=sv+.14+I*v,oe=(Ea-.2-j)/Ta;if(oe<.3)break;for(const Z of[-4,4])_("log",Ss(oe*2,.158,i()),0,j,Z)}_("floor",rt(10.1,.2,8.1,.45),0,-.1,0),_("floor",rt(10.6,.16,1.9,.45),0,-.09,-4.9);for(const I of[-5,-2.5,0,2.5,5])_("dark",rt(.2,.7,.2),I,-.45,-5.7);_("dark",rt(10.4,.5,8.4),0,-.42,0);const c=Math.atan(Ta);for(const I of[-1,1]){_("pale",rt(6.46,.06,10.4,.4),I*2.95,Ea-2.95*Ta,-.6,0,0,-I*c),_("roof",rt(6.6,.1,10.7,.4),I*2.95,Ea-2.95*Ta+.09,-.6,0,0,-I*c);for(let j=0;j<6;j+=1)_("dark",rt(6.2,.14,.12),I*2.8,Ea-2.8*Ta-.1,-3.2+j*1.3,0,0,-I*c)}_("dark",rt(.2,.24,10.2),0,Ea-.2,-.6);for(const I of[-1.9,1.6])_("dark",rt(9.7,.2,.2),0,sv-.02,I);const p=(Pn.x0+Pn.x1)/2,y=Pn.x1-Pn.x0,M=Pn.y1-Pn.y0;for(const I of[Pn.x0+.04,Pn.x1-.04])_("pale",rt(.12,M,.36),I,Pn.y0+M/2,-4);_("pale",rt(y+.2,.12,.36),p,Pn.y1,-4),_("pale",rt(y+.3,.07,.62),p,Pn.y0+.03,-3.86);for(const I of[-.98,.98])_("pale",rt(.045,M,.06),I,Pn.y0+M/2,-4.02);for(const I of[Fn.x0+.03,Fn.x1-.03])_("pale",rt(.1,Fn.y1,.36),I,Fn.y1/2,-4);_("pale",rt(Fn.x1-Fn.x0+.1,.12,.36),(Fn.x0+Fn.x1)/2,Fn.y1+.02,-4),_("red",rt(.95,2.1,.06),Fn.x1+.42,1.08,-4.42,0,-.35);for(const I of[-.82,.82])_("stone",rt(.62,1.2,.86),I,.6,3.6);_("stone",rt(2.26,4.7,.8),0,3.5,3.64),_("stone",rt(2.6,.12,1.5),0,.06,3.1),_("stone",rt(1.5,1.7,.9),0,6,3.7),_("soot",rt(1.04,1.2,.1),0,.7,3.8);for(const I of[-.5,.5])_("soot",rt(.03,1.1,.66),I,.62,3.5);_("dark",rt(2.5,.13,.4),0,1.34,3.12);for(let I=0;I<4;I+=1)_("dark",Ss(.7,.055,i()),(I-1.5)*.04,.17+I%2*.09,3.5+I*.08,0,.3-I*.2);for(let I=0;I<11;I+=1)_("dark",Ss(.5,.065,i()),1.65+I%4*.14+(I>3?.07:0),.08+Math.floor(I/4)*.125,3.45,0,Math.PI/2);for(const[I,j,oe]of[[-1,"clay",.22],[1.02,"green",.18]])_(j,new pt(.07,.055,oe,14),I,1.4+oe/2,3.12);const E=new ot({color:3149832,map:l,emissive:16734744,emissiveIntensity:1.6,roughness:1}),w=new $e(new dt(.34,14,6).scale(1,.22,.5),E);w.position.set(0,.14,3.55),e.add(w);const x=new ot({color:2756612,map:h,emissive:16742940,emissiveIntensity:1.5,transparent:!0,opacity:.6,roughness:1}),S=Array.from({length:6},(I,j)=>{const oe=new $e(new qo([[1e-4,0],[.045,.015],[.066,.055],[.058,.11],[.034,.165],[.012,.205],[1e-4,.225]].map(([Z,Q])=>new Ke(Z,Q)),10),x);return oe.position.set((j-2.5)*.085,.16,3.55+j%2*.07),e.add(oe),oe}),L=(I,j,oe)=>{_("dark",rt(oe,.05,.72,1),I,.775,j);for(const Z of[-1,1])for(const Q of[-1,1])_("dark",rt(.06,.76,.06),I+Z*(oe/2-.08),.38,j+Q*.29);_("dark",rt(oe-.1,.04,.6),I,.24,j)};L(.34,-1.82,1.06),L(1.46,-1.82,.98);for(let I=0;I<6;I+=1){const j=["red","blue","ochre","white","green","iron"][I];_(j,new pt(.05,.05,.13,14),-.02+I*.13,.325,-1.8+I%2*.1)}_("white",rt(.34,.012,.26),1.02+.12,.807,-1.56,0,.3);const A=new It;A.position.set(.34,.92,-1.78),A.rotation.x=.42;const C=new $e(new pt(.5,.5,.018,48).scale(1,1,.64),m.pale);C.castShadow=!0,C.receiveShadow=!0,A.add(C),e.add(A),A.updateMatrixWorld(!0);const D=new dt(.052,20,12),N=D.attributes.position;for(let I=0;I<N.count;I+=1){const j=N.getX(I),oe=N.getY(I),Z=N.getZ(I),Q=Math.atan2(Z,j),ge=1+.16*Math.sin(Q*3+oe*60)+.06*Math.sin(Q*7);N.setXYZ(I,j*ge,Math.max(0,oe)*.62+(oe>.044?.014:0),Z*ge)}D.computeVertexNormals();const P=Zo.map((I,j)=>{const oe=Math.PI*(.97-j/(Zo.length-1)*.94),Z=new ot({map:f,roughness:.28,envMapIntensity:.8});Z.color.setRGB(I.r,I.g,I.b,qt);const Q=new $e(D,Z);return Q.position.set(Math.cos(oe)*.41,.008,.06-Math.sin(oe)*.27),Q.rotation.y=j*1.3,A.add(Q),A.localToWorld(Q.position.clone())}),V=new ot({map:f,roughness:.25,envMapIntensity:.8,color:14206884}),J=new $e(D.clone().scale(2.3,.35,1.5),V);J.position.set(0,.008,.12),A.add(J),_("pale",rt(.82,.07,.12,1),1.46,.835,-2.02);const G=n().map((I,j)=>(I.group.position.set(1.46+(j-2)*.16,1.17,-2.02),I.group.rotation.set(Math.PI+.06,j*.9,(j-2)*.04),I.group.scale.setScalar(1.05),e.add(I.group),{model:I,at:new z(1.46+(j-2)*.16,1.08,-2.02)})),W=new z(1.24,.88,-1.66),k=new $e(new pt(.085,.078,.18,24,1,!0),new ot({color:14675696,map:f,transparent:!0,opacity:.3,roughness:.08,side:Zn}));k.position.set(W.x,.89,W.z);const F=new ot({color:12573924,map:f,transparent:!0,opacity:.86,roughness:.08}),q=new $e(new pt(.078,.074,.12,24),F);q.position.set(W.x,.862,W.z),e.add(q,k);const he=new z(1.72,.86,-1.64);_("clay",new qo([[1e-4,0],[.07,.004],[.115,.05],[.125,.075],[.112,.072],[.06,.022],[1e-4,.02]].map(([I,j])=>new Ke(I,j)),24),he.x,.8,he.z);const ue=(I,j,oe,Z,Q)=>{const ge=Math.sin(oe),U=Math.cos(oe),se=($,xe)=>[I+$*U+xe*ge,j-$*ge+xe*U];for(const $ of[-1,1]){const[xe,Be]=se($*.3,-.06);_("pale",rt(.05,Q,.035),xe,Q/2,Be,-.05,oe,-$*.09)}const[ie,we]=se(0,-.42);_("pale",rt(.05,Q*.93,.035),ie,Q*.45,we,.34,oe);const[Se,O]=se(0,.03);_("pale",rt(1,.045,.1),Se,Z,O,0,oe);const[ee,pe]=se(0,-.05);_("pale",rt(.6,.05,.03),ee,Q*.8,pe,0,oe)},Y=new z(-1.32,1.42,-2.2),ne=.24;ue(Y.x-.012,Y.z-.05,ne,.89,2.05);const fe=new z(-4.22,1.42,-1.86),me=1.32;ue(fe.x-.05,fe.z,me,1.08,1.95);const ve=(I,j,oe)=>{const Z=new It,Q=new ot({roughness:.62,bumpMap:f,bumpScale:.6,envMapIntensity:.4}),ge=new $e(new br(I,j),Q);ge.position.z=.021,ge.receiveShadow=!0;const U=new $e(rt(I,j,.04),m.white);U.castShadow=!0;const se=new It,ie=Qn([rt(I+.16,.08,.07).translate(0,j/2+.035,0),rt(I+.16,.08,.07).translate(0,-j/2-.035,0),rt(.08,j,.07).translate(I/2+.035,0,0),rt(.08,j,.07).translate(-I/2-.035,0,0)]),we=new $e(ie,m.dark);return we.castShadow=!0,se.add(we),se.visible=oe,Z.add(ge,U,se),e.add(Z),{group:Z,material:Q,frame:se}},Ce=ve(Ic.wide,Ic.tall,!1),Xe=new Pi().setFromEuler(new Xi(-.05,ne,0,"YXZ")),ae=ve(.84,.56,!1);ae.group.position.copy(fe),ae.group.rotation.set(-.05,me,0,"YXZ");const ye=[2.75,1.45,.15].map(I=>{const j=ve(.93,.62,!0);return j.group.position.set(-4.79,1.78,I),j.group.rotation.y=Math.PI/2,j.group.visible=!1,j}),De=new $e(new Yo(1.75,56).rotateX(-Math.PI/2),new ot({map:Hb(t),bumpMap:f,bumpScale:2,roughness:.97,envMapIntensity:.2}));De.position.set(.1,.012,.75),De.receiveShadow=!0,e.add(De);for(const I of[1.15,1.65])_("dark",rt(.28,.045,1.9),4.7,I,2.3);for(let I=0;I<11;I+=1){const j=["red","green","ochre","blue","white"][I%5],oe=.2+i()*.1;_(j,rt(.17,oe,.045),4.68,1.18+oe/2,1.5+I*.058,I===10?.18:0)}for(let I=0;I<4;I+=1)_(["ochre","blue","clay","green"][I],new pt(.055,.055,.14,14),4.68,1.745,1.6+I*.16);const Me=(I,j,oe,Z)=>{_("clay",new pt(.11*Z,.08*Z,.17*Z,16),I,j+.085*Z,oe);for(let Q=0;Q<12;Q+=1){const ge=new dt(.05*Z,8,6).scale(.75,3.4,.22).translate(0,.15*Z,0);_("leaf",ge,I,j+.16*Z,oe,.35+Q%3*.28,Q*2.4)}};Me(4.68,1.19,2.85,.95),Me(-2.35,.83,-3.72,.8),Me(-4.5,0,3.5,2.1),_("dark",rt(.5,.45,.5),2.45,.225,1.05),_("white",new pt(.045,.038,.1,16),2.42,.5,1.02),_("white",new No(.028,.007,6,14),2.47,.5,1.02);for(const[I,j]of g){const oe=Qn(j.map(Q=>(Q.index,Q))),Z=new $e(oe,m[I]);Z.castShadow=!0,Z.receiveShadow=!0,e.add(Z)}const Ue=new It,Re=[rt(.56,.045,.54).translate(0,.42,0)];for(const I of[-.25,.25])Re.push(rt(.045,.72,.045).rotateX(-.16).translate(I,.8,.31),rt(.045,.4,.045).translate(I,.24,-.22),rt(.045,.4,.045).translate(I,.24,.22),rt(.05,.035,.52).translate(I,.66,.02),rt(.04,.26,.04).translate(I,.54,-.2)),Re.push(new No(1.1,.024,6,20,.86).rotateZ(-Math.PI/2-.43).rotateY(Math.PI/2).translate(I,1.125,0));for(let I=0;I<5;I+=1)Re.push(rt(.035,.6,.02).rotateX(-.16).translate(-.17+I*.085,.8,.315));Re.push(rt(.56,.1,.035).rotateX(-.16).translate(0,1.13,.37));const ce=new $e(Qn(Re),m.dark),Fe=new $e(new dt(.27,20,10).scale(1,.2,.95).translate(0,.47,0),m.red);for(const I of[ce,Fe])I.castShadow=!0,I.receiveShadow=!0,Ue.add(I);Ue.position.set(Qi.x,0,Qi.z),Ue.rotation.order="YXZ",Ue.rotation.y=Qi.yaw,e.add(Ue);const nt=t.canvas2d(256,256),tt=nt.getContext("2d");if(tt){tt.fillStyle="#f3ead6",tt.fillRect(0,0,256,256),tt.translate(128,128);for(let I=0;I<12;I+=1)tt.rotate(Math.PI/6),tt.fillStyle="#3a2b20",tt.fillRect(-4,-108,8,I%3===2?26:14)}const et=new Jc(nt);et.colorSpace=qt;const Et=new It,Pt=new $e(new Yo(.15,32),new ot({map:et,roughness:.6}));Pt.position.z=.03;const X=new $e(new No(.155,.02,10,32),m.dark);X.position.z=.025;const kt=(I,j)=>{const oe=new $e(rt(j,I,.006).translate(0,I/2-.012,0),m.iron);return oe.position.z=.038,Et.add(oe),oe},ft=kt(.08,.014),Tt=kt(.12,.009);Et.add(Pt,X),Et.position.set(2.95,1.98,-3.83),e.add(Et);const be=new $e(new pt(.07,.24,.2,24,1,!0),new ot({color:3495247,map:f,side:Zn,roughness:.5}));be.position.set(.4,2.5,-.6);const mt=new ot({color:16773328,map:f,emissive:16763e3,emissiveIntensity:.4}),ke=new $e(new dt(.06,14,10),mt);ke.position.set(.4,2.42,-.6);const Ze=new $e(new pt(.006,.006,2.4,6),m.iron);Ze.position.set(.4,3.8,-.6);const R=new ud(16760696,0,9,1.7);R.position.set(.4,2.3,-.6);const T=new ud(16747068,6,8,1.8);T.position.set(0,.75,2.85);const K=new ud(16777215,4,9,1.6);return K.position.set(-.3,1.9,-2.7),e.add(be,ke,Ze,R,T,K),{solids:[{x0:-5.4,x1:Fn.x0,z0:-4.2,z1:-3.6},{x0:Fn.x1,x1:5.4,z0:-4.2,z1:-3.8},{x0:-5.4,x1:-4.8,z0:-4.2,z1:4.3},{x0:4.8,x1:5.4,z0:-4.2,z1:4.3},{x0:-5.4,x1:5.4,z0:3.8,z1:4.3},{x0:-1.3,x1:1.3,z0:2.5,z1:4},{x0:1.4,x1:2.4,z0:3.1,z1:4},{x0:-.2,x1:1.96,z0:-2.18,z1:-1.46},{x0:-1.85,x1:-.75,z0:-2.75,z1:-2.1},{x0:-4.6,x1:-3.95,z0:-2.3,z1:-1.4},{x0:-4.05,x1:-3.2,z0:-3.1,z1:-2.35},{x0:3.05,x1:3.75,z0:.15,z1:.9},{x0:4.5,x1:5,z0:1.3,z1:3.3},{x0:2.2,x1:2.7,z0:.8,z1:1.3},{x0:-5,x1:-4.2,z0:3.1,z1:4}],gallery:ye,pigments:P,puddle:V,rack:G,chair:Ue,canvas:{group:Ce.group,material:Ce.material,frame:Ce.frame,easel:{position:Y,turn:Xe},wall:{position:new z(0,2.13,3.2),turn:new Pi().setFromAxisAngle(new z(0,1,0),Math.PI)}},bobCanvas:ae.material,water:{at:W,material:F},bowl:he,fire:new z(0,.6,3.1),update(I,j,oe,Z){const Q=.84+.1*Math.sin(I*9.3)+.06*Math.sin(I*23+1);S.forEach((U,se)=>{U.scale.set(1+.2*Math.sin(I*6+se),.72+.34*Math.sin(I*(7+se*.7)+se*2)+(se===2||se===3?.35:0),1),U.rotation.z=Math.sin(I*5+se*1.7)*.16}),E.emissiveIntensity=1.2+Q*.7,T.intensity=(5+oe*8)*Q,R.intensity=oe*15,mt.emissiveIntensity=.3+oe*4,K.intensity=11*(1-oe*.74);const ge=7+j*12.5;ft.rotation.z=-(ge/12)*Math.PI*2,Tt.rotation.z=-(ge%1)*Math.PI*2,Ue.rotation.x=Math.sin(I*1.5)*.055*Z}}}function f3(t,e){const n=N0(t,70,60);n.repeat.set(3,3);const i=kb(t,71),r=ra(t,72),s=(F,q=.9)=>new ot({color:F,map:n,bumpMap:n,bumpScale:1,roughness:q,envMapIntensity:.4}),o=s(11126493),a=s(4151420),l=s(16052196),u=s(6111019,.6),f=new ot({color:15775632,map:i,roughness:.58,envMapIntensity:.4}),h=new ot({color:10907463,map:r,bumpMap:r,bumpScale:2,roughness:.95,envMapIntensity:.3}),d=new ot({color:11566165,map:r,bumpMap:r,bumpScale:2,roughness:.95,envMapIntensity:.3}),m=new ot({color:16184042,map:i,roughness:.3}),g=new ot({color:3033694,map:i,roughness:.2}),_=new ot({color:11888463,map:i,roughness:.6}),v=new It;v.position.set($r.x,0,$r.z),v.rotation.y=$r.yaw;const c=(F,q,he,ue=0,Y=0,ne=0)=>{const fe=new $e(F,q);return fe.position.set(ue,Y,ne),fe.castShadow=!0,fe.receiveShadow=!0,he.add(fe),fe};for(const F of[-1,1])c(new pt(.105,.085,.86,16),a,v,F*.105,.5,0).rotation.z=F*.03,c(new dt(.1,14,8,0,Math.PI*2,0,Math.PI/2).scale(.85,.95,1.6),u,v,F*.125,0,.05);const p=new It;p.position.y=.92,v.add(p),c(new qo([[1e-4,-.06],[.185,-.05],[.198,.02],[.186,.16],[.21,.36],[.215,.46],[.17,.56],[.07,.61],[1e-4,.615]].map(([F,q])=>new Ke(F,q)),28).scale(1,1,.68),o,p),c(new pt(.193,.193,.045,28).scale(1,1,.69),u,p,0,.015,0),c(new dt(.02,10,8).scale(1.3,1,.5),m,p,0,.015,.135),c(new ds(.066,.17,3).rotateX(Math.PI).scale(1,1,.3),l,p,0,.49,.128).rotation.x=-.32;for(const F of[-1,1])c(new Vi(.1,.055,.016),o,p,F*.062,.565,.103).rotation.set(-.5,F*.35,F*.75),c(new Vi(.1,.1,.012),o,p,F*.1,.34,.141).rotation.set(-.04,F*.3,0);for(let F=0;F<4;F+=1)c(new dt(.0085,8,6),m,p,0,.09+F*.09,.133+F*.004);const y=new It;y.position.set(0,.6,0),p.add(y),c(new pt(.056,.062,.12,16),f,y,0,.03,0);const M=new It;M.position.y=.19,y.add(M),c(new dt(.124,36,28).scale(.86,1.14,.98),f,M),c(new xr(.0125,.048,6,14).rotateX(-.3),f,M,0,.01,.1235),c(new dt(.02,18,12).scale(1,.82,1),f,M,0,-.022,.133);for(const F of[-1,1])c(new dt(.0115,12,8).scale(1,.8,1),f,M,F*.0155,-.0245,.1265),c(new dt(.034,18,12).scale(1,.72,.5),f,M,F*.052,-.02,.0955);const E=[],w=[];for(const F of[-1,1]){const q=new It;q.position.set(F*.042,.03,.1),q.rotation.y=F*.24,M.add(q),c(new dt(.0195,20,14).scale(1.12,.86,.8),m,q),w.push(c(new dt(.0105,16,10).scale(1,1,.4),g,q,-F*.0015,-.001,.0134)),c(new dt(.0032,8,6),m,q,.0035,.0035,.0172),E.push(c(new dt(.0208,20,12,0,Math.PI*2,0,Math.PI*.42).scale(1.13,.9,.84),f,q)),c(new xr(.0062,.036,4,10).rotateZ(Math.PI/2-F*.2),h,M,F*.045,.068,.1085).rotation.y=F*.35}const x=Yn(8),S=(F,q)=>Qn(Array.from({length:F},(he,ue)=>{const[Y,ne,fe,me]=q(ue),ve=new ta(me,1),Ce=ve.attributes.position;for(let Xe=0;Xe<Ce.count;Xe+=1){const ae=1+.1*Math.sin(Ce.getX(Xe)*160+ue)*Math.sin(Ce.getY(Xe)*160+ue*2);Ce.setXYZ(Xe,Ce.getX(Xe)*ae,Ce.getY(Xe)*ae,Ce.getZ(Xe)*ae)}return ve.computeVertexNormals(),ve.translate(Y,ne,fe)}));c(S(300,F=>{const q=1-F/299*1.72,he=F*2.39996,ue=Math.sqrt(Math.max(0,1-q*q)),Y=Math.cos(he)*ue,ne=Math.sin(he)*ue,fe=ne>.2&&q<.42&&Math.abs(Y)<.74,me=fe?.05:.187+x()*.02;return[Y*me*1.02,.075+q*me,-.036+ne*me*(fe?.2:.95),fe?.03:.034+x()*.012]}),h,M),c(new dt(.18,20,16).scale(1,1,.72),h,M,0,.09,-.075);const L=new It;M.add(L),c(S(96,F=>{const he=(F/95-.5)*2.9,ue=F%4,Y=Math.cos(he)*.052;return[Math.sin(he)*(.1-ue*.005),-.034-Y-ue*.017*Math.cos(he),Math.cos(he)*(.114-ue*.012)-.002,.0165+x()*.006]}),d,L);for(const F of[-1,1])c(new xr(.012,.042,4,10).rotateZ(Math.PI/2+F*.42),d,M,F*.025,-.046,.123);c(new No(.03,.0062,8,16,2.1).rotateZ(-Math.PI/2-1.05),_,L,0,-.037,.123);const A=F=>{const q=new It;q.position.set(F*.2,.5,0),q.rotation.order="ZXY",p.add(q),c(new dt(.075,14,10),o,q),c(new pt(.066,.055,.29,14),o,q,0,-.14,0);const he=new It;he.position.y=-.28,q.add(he),c(new dt(.056,12,8),o,he),c(new pt(.06,.06,.055,14),o,he,0,-.05,0),c(new pt(.043,.03,.23,12),f,he,0,-.14,0);const ue=new It;ue.position.y=-.275,he.add(ue),c(new dt(.043,14,10).scale(.8,1.05,.6),f,ue);for(let Y=0;Y<4;Y+=1)c(new xr(.0095,.04,3,8),f,ue,-.024+Y*.016,-.052,.012).rotation.x=-.5;return{shoulder:q,elbow:he,hand:ue}},C=A(-1),D=A(1);e.group.rotation.set(.5,0,0),e.group.position.set(-.05,-.2,.03),e.tip.color.set(4156218),C.hand.add(e.group);const N=new It;c(new pt(.19,.19,.01,28).scale(1.25,1,.85),new ot({map:as(t,73,[206,160,108],[130,90,56],4),roughness:.5}),N),Zo.forEach((F,q)=>{const he=new ot({map:i,roughness:.3});he.color.setRGB(F.r,F.g,F.b,qt);const ue=.3+q*.52;c(new dt(.021,10,8).scale(1.2,.5,1),he,N,Math.cos(ue)*.18,.008,Math.sin(ue)*.115)}),N.position.set(.05,-.05,.12),D.hand.add(N);const P=new z;let V=0,J=0,G=0,W=2,k=0;return{group:v,update(F,{clock:q,talking:he,waving:ue,guest:Y}){const ne=1-Math.exp(-F*3.2);G+=((he||ue?1:0)-G)*ne,k+=((ue?1:0)-k)*ne,p.rotation.z=Math.sin(q*.7)*.012,p.scale.y=1+Math.sin(q*1.7)*.004,P.copy(Y),v.worldToLocal(P);const fe=Math.max(-1.25,Math.min(1.25,Math.atan2(P.x,P.z))),me=-.72*(1-G)+fe*G;V+=(me-V)*ne,J+=((he?Math.sin(q*3.1)*.05:.1)-.02-J)*ne,y.rotation.y=V*.55,M.rotation.y=V*.5,M.rotation.x=J,M.rotation.z=Math.sin(q*.5)*.03+G*.05,p.rotation.y=-.22*(1-G)+.05*G,L.position.y=he?-Math.max(0,Math.sin(q*11)*Math.sin(q*4.3))*.011:0,W-=F,W<-.13&&(W=1.8+Math.random()*3.6);const ve=W<0;for(const ye of E)ye.rotation.x=ve?1.15:.3;for(const ye of w)ye.visible=!ve;const Ce=1-G*.75,Xe=Math.sin(q*5.2)*.045*Math.max(0,Math.sin(q*.55+.4))*Ce,ae=Math.sin(q*.9)*.16*Ce;C.shoulder.rotation.set(-.5+Xe,0,-.78+ae*.5),C.elbow.rotation.set(-.72+Xe*2,0,-.34+ae),D.shoulder.rotation.set(-.42*(1-k)-.3*k,0,.14*(1-k)+2.35*k),D.elbow.rotation.set(-1.12*(1-k),0,k*(.35+Math.sin(q*6)*.3)),D.hand.rotation.set(1.5*(1-k),0,0),N.visible=k<.3}}}const hr=[{kind:"tree",name:"Fan brush",paints:"trees",short:"Trees"},{kind:"cloud",name:"Big round brush",paints:"clouds",short:"Clouds"},{kind:"mountain",name:"Palette knife",paints:"mountains",short:"Mountain"},{kind:"cabin",name:"Liner brush",paints:"a little cabin",short:"Cabin"},{kind:"flowers",name:"Filbert brush",paints:"flowers",short:"Flowers"}];function d3(t){const e=as(t,15,[214,170,112],[130,88,52],4),n=N0(t,19,48),i=new ot({color:13225168,map:n,metalness:.85,roughness:.32}),r=[10242612,14266986,4010280,3495247,6965894].map(a=>new ot({color:a,map:e,roughness:.42})),s=(a,l)=>new qo([[a*.8,0],[a*1.35,.03],[a*1.1,.08],[a*.62,.17],[a*.4,.24],[1e-4,.245]].map(([u,f])=>new Ke(u,f+l)),12),o=(a,l)=>{if(a===0){const u=new pt(.012,.047,.055,22,3).scale(1,1,.2),f=u.attributes.position;for(let h=0;h<f.count;h+=1){const d=f.getX(h);f.getY(h)<-.02&&f.setY(h,f.getY(h)+d*d*9+.004*Math.sin(d*900))}return u.computeVertexNormals(),[new $e(u.translate(0,.0275,0),l),new $e(new pt(.008,.012,.045,12).translate(0,.077,0),i)]}if(a===1)return[new $e(new dt(.026,16,12).scale(1,1.35,1).translate(0,.034,0),l),new $e(new pt(.014,.021,.05,14).translate(0,.082,0),i)];if(a===2){const u=new pt(.02,.002,.085,4,1).scale(1,1,.09).translate(0,.0425,0),f=new pt(.013,.003,.05,4,1).scale(1,1,.2).translate(0,.028,0);return[new $e(u,i),new $e(f,l),new $e(new pt(.004,.004,.03,8).translate(0,.095,0),i)]}return a===3?[new $e(new pt(.0055,8e-4,.05,10).translate(0,.025,0),l),new $e(new pt(.005,.006,.05,10).translate(0,.075,0),i)]:[new $e(new dt(.018,14,10).scale(1,1.75,.42).translate(0,.031,0),l),new $e(new pt(.009,.014,.05,12).scale(1,1,.7).translate(0,.08,0),i)]};return()=>hr.map((a,l)=>{const u=new ot({color:14206884,map:n,bumpMap:n,roughness:.7}),f=new It;for(const h of o(l,u))f.add(h);f.add(new $e(s(l===1?.013:l===3?.006:.009,.1),r[l]));for(const h of f.children)h.castShadow=!0;return{group:f,tip:u}})}const b1={welcome:["Hello, friend. Come on in. The light is lovely this morning, and that canvas is all yours."],back:["Good to see you again. Same window, brand new day. What shall we put out there?","There you are. I hung your last one up. Shall we make it some company?"],dip:["A little paint goes a long way. Add another colour if you feel like it.","That is a fine colour to start with. Now find a spot on the canvas that wants it."],mixed:["Look at that. You made a colour nobody has used before.","Two colours sat down together and got along. That is all mixing is.","I would hang a whole wall in that colour."],spruce:["There he is. An evergreen, standing up straight in your valley.","A tree gets lonely. Give him a neighbour whenever you like.","Hold the brush there a little longer and he grows up tall."],maple:["Oh, that one has autumn in it already. Warm paint makes a round, leafy tree.","I can almost hear the leaves on that one."],birch:["A pale birch. Those are the trees that catch the light first.","Soft and silvery. He looks shy. I like him."],cloud:["Clouds have the easiest job in the world. They just float along.","Let that one drift. It knows where it is going.","Big, soft and in no hurry. Just like the afternoon."],mountain:["Now that is a mountain. He has been waiting out there all night for you.","Every valley likes something big to lean on."],cabin:["Somebody lives there now. Look, they have lit the stove.","A small house and a warm window. That is plenty."],flowers:["Flowers do not need a reason. Put them anywhere.","The meadow is wearing its good clothes today."],afloat:["Out on the water? Then it gets an island. There are no mistakes here."],misty:["No paint on the brush, so you made mist. I call that a discovery.","Pale as morning. Leave it. It is lovely."],wash:["Swish it round, shake it off. A clean brush is a new idea.","Best part of the job, that.","All clean. Now it can be any colour in the world."],squirrel:["We have company on the sill. There are acorns in the bowl, if you have a minute.","He is back. Hungry little fella. He plants what he does not eat, you know.","Look who is back at the window."],fed:["You have made a friend for life.","Listen to that. Happiest sound in the cabin.","He will tell all the others about you."],deer:["Hush a moment. A deer has come out to see your trees."],sit:["Good idea. Put your feet up and let the day go by."],hello:["It is good to have somebody to paint with.","You are doing fine. Better than fine.","If your arm gets tired, that chair by the window is a good one.","I start in one corner and see where it wants to go. No plan at all.","Yellow in the blue makes green. White in anything makes morning."],quiet:["Take all the time you like. The valley is not going anywhere.","Sometimes I just stand here and look. That counts as painting.","There is no wrong place to put a tree.","If it surprises you, keep it.","You can walk out among them, you know. The door is open.","Try a bit of white in that. See how soft it goes.","Your painting is your own country. You decide who lives there."],outside:["Go on, have a walk. You made all this."],noon:["Half the day still to come. No rush at all."],late:["The light is going gold. Good time for one more thing."],sunset:["There goes the sun. Let us find a place on the wall for that painting."],hang:["Look at that. Somebody ought to be proud, and I think it is both of us."],drop:["Did you hear that? One of your trees just let go of an acorn. Look for the glint out there.","Another acorn down in the grass. Trees are generous like that."],gather:["There you go. Pop it in your pocket; it will be in the bowl when you get back.","Good eye. That squirrel is going to love you.","One more for the bowl."],empty:["The bowl is empty. Your trees drop acorns out in the valley, if you fancy a walk."],planted:["Look out there. He buried it, and up comes a brand new tree. A tree you never painted.","He planted another. Pretty soon the whole valley will be his garden.","That is how forests happen. One acorn at a time."],rain:["Hear that on the roof? Those clouds you painted are watering everything.","A little rain. The trees have been waiting for this all morning."],rainbow:["Look at that. A rainbow over your valley. You earned that one."],bloom:["The rain woke up the wildflowers. Every one of them is out there because of your clouds."],sprinkle:["Just a sprinkle. A few painted clouds and the rain comes properly."],sprout:["Even a little rain wakes a few wildflowers. Look out there."],aim:["Well, look at you go.","That is a fine thing to have done today.","I knew you had that in you."],mist:["Morning mist. It will burn off. Everything shows itself in its own time."],blank:["A quiet sky and an empty meadow. That is a painting too."]},ov=new Map;function av(t,e=0){const n=ov.get(t)??e;ov.set(t,n+1);const i=b1[t];return i[n%i.length]}const h3=t=>b1[t].length;class p3{constructor(e){this.most=e,this.live=[],this.geometry=new tn,this.uniforms={uScale:{value:500}},this.position=new cn(new Float32Array(e*3),3),this.tint=new cn(new Float32Array(e*4),4),this.size=new cn(new Float32Array(e),1),this.geometry.setAttribute("position",this.position),this.geometry.setAttribute("tint",this.tint),this.geometry.setAttribute("size",this.size);const n=new In({uniforms:this.uniforms,transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 tint; attribute float size; uniform float uScale; varying vec4 vTint; void main() { vTint = tint; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_PointSize = min(220.0, size * uScale / max(0.1, -p.z)); gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec4 vTint; void main() { float d = length(gl_PointCoord - 0.5) * 2.0; float a = smoothstep(1.0, 0.1, d) * vTint.a; if (a < 0.004) discard; gl_FragColor = vec4(vTint.rgb, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});this.points=new vw(this.geometry,n),this.points.frustumCulled=!1,this.points.renderOrder=5}add(e){this.live.length>=this.most&&this.live.shift(),this.live.push({vx:0,vy:0,vz:0,grow:0,alpha:1,fall:0,wander:0,...e,age:0})}clear(){this.live.length=0}update(e,n,i){this.uniforms.uScale.value=n/(2*Math.tan(i*Math.PI/360));let r=0;for(let s=0;s<this.live.length;s+=1){const o=this.live[s];if(o.age+=e,o.age>=o.life)continue;o.vy-=o.fall*e,o.wander>0&&(o.vx+=(Math.random()-.5)*o.wander*e,o.vy+=(Math.random()-.5)*o.wander*e,o.vz+=(Math.random()-.5)*o.wander*e),o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e;const a=o.age/o.life,l=Math.min(1,a*6)*Math.min(1,(1-a)*2.5);this.position.setXYZ(r,o.x,o.y,o.z),this.tint.setXYZW(r,o.r,o.g,o.b,o.alpha*l),this.size.setX(r,o.size+o.grow*o.age),this.live[r]=o,r+=1}this.live.length=r,this.geometry.setDrawRange(0,r),this.position.needsUpdate=!0,this.tint.needsUpdate=!0,this.size.needsUpdate=!0}}const dr='ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',kr="#fbf3e2",md="rgba(30, 21, 14, 0.74)",dp=Math.PI*2,lv="#e0913f",Aa=22;function ba(t,e,n,i,r,s){t.beginPath(),t.roundRect(e,n,i,r,s),t.fill()}function wu(t,e,n,i,r){t.beginPath(),t.arc(e,n,i,-Math.PI/2,-Math.PI/2+dp*r),t.stroke()}function Eu(t,e,n){if(t.measureText(e).width<=n)return e;let i=e;for(;i.length>3&&t.measureText(`${i}...`).width>n;)i=i.slice(0,-1);return`${i.trimEnd()}...`}function m3(t){var e;(e=t.getContext("2d"))==null||e.clearRect(0,0,t.width,t.height)}function g3(t,e,n){const i=t.getContext("2d");if(!i)return;const{width:r,height:s,free:o,shape:a}=e;if(i.clearRect(0,0,r,s),n.dim>0&&(i.fillStyle=`rgba(16, 11, 8, ${n.dim.toFixed(3)})`,i.fillRect(0,0,r,s),n.dim>.6))return;const l=a==="wide"?20:12,u=o.right-o.left-l*2,f=o.bottom-o.top,h=Math.min(214,u),d=52;let m=o.top;if(n.brush&&f>d+70&&u>150){const g=a==="wide"?o.right-l-h:o.left+l,_=o.top+(a==="wide"?l:8);m=_+d,i.fillStyle=md,ba(i,g,_,h,d,14);const v=g+27,c=_+d/2;i.fillStyle=mi(n.brush.colour),i.beginPath(),i.arc(v,c,14,0,dp),i.fill(),i.lineWidth=3,i.strokeStyle="rgba(251, 243, 226, 0.24)",wu(i,v,c,18.5,1),n.brush.load>.01&&(i.strokeStyle=kr,wu(i,v,c,18.5,Math.min(1,n.brush.load))),i.textAlign="left",i.textBaseline="middle",i.fillStyle=kr,i.font=`600 15px ${dr}`,i.fillText(Eu(i,n.brush.name,h-66),g+54,c-9),i.font=`400 13px ${dr}`,i.fillText(Eu(i,n.brush.paint,h-66),g+54,c+10)}if(n.aims){const g=Math.min(236,u),_=30+n.aims.length*Aa+6,v=a!=="wide"&&u>520,c=a==="wide"||!v,p=v||a==="wide"?o.right-l-g:o.left+l,y=c?n.brush?m+8:o.top+(a==="wide"?l:8):o.top+8;y+_+(c&&a!=="wide"?60:0)<=o.bottom&&g>150&&(c&&a!=="wide"&&(m=y+_),i.fillStyle=md,ba(i,p,y,g,_,14),i.textAlign="left",i.textBaseline="middle",i.fillStyle=kr,i.font=`600 15px ${dr}`,i.fillText("Aims for today",p+14,y+17),n.aims.forEach((M,E)=>{const w=y+30+E*Aa+Aa/2;M.glow>0&&(i.fillStyle=`rgba(224, 145, 63, ${(M.glow*.45).toFixed(3)})`,ba(i,p+6,w-Aa/2+1,g-12,Aa-2,9));const x=p+22;i.lineWidth=2,i.strokeStyle=M.done?lv:"rgba(251, 243, 226, 0.55)",i.fillStyle=lv,i.beginPath(),i.arc(x,w,7,0,dp),M.done?i.fill():i.stroke(),M.done&&(i.strokeStyle="#2a1d13",i.lineCap="round",i.beginPath(),i.moveTo(x-3.5,w+.2),i.lineTo(x-1,w+2.8),i.lineTo(x+3.6,w-2.6),i.stroke()),i.font=`600 13px ${dr}`;const S=i.measureText(M.count).width;i.textAlign="right",i.fillStyle=kr,i.fillText(M.done?"Done":M.count,p+g-14,w+.5),i.textAlign="left",i.font=`400 13px ${dr}`,i.fillStyle=kr,i.fillText(Eu(i,M.text,g-54-S),p+36,w+.5)}))}if(n.growing!==null&&(i.lineWidth=4,i.lineCap="round",i.strokeStyle="rgba(30, 21, 14, 0.5)",wu(i,r/2,s/2,26,1),i.strokeStyle=kr,wu(i,r/2,s/2,26,Math.max(.03,n.growing))),n.prompt){i.font=`600 13px ${dr}`;const g=Math.max(26,i.measureText(n.prompt.key).width+14);i.font=`500 15px ${dr}`;const _=Eu(i,n.prompt.text,Math.max(60,u-g-34)),v=g+i.measureText(_).width+28,c=36,p=Math.min(o.right-l-v/2,Math.max(o.left+l+v/2,r/2)),y=Math.min(o.bottom-c-6,n.low?o.bottom:Math.max(m+8,s/2+42));if(y>m&&y+c<=o.bottom){const M=p-v/2;i.fillStyle=md,ba(i,M,y,v,c,18),i.fillStyle=kr,ba(i,M+6,y+6,g,c-12,12),i.fillStyle="#2a1d13",i.font=`600 13px ${dr}`,i.textAlign="center",i.textBaseline="middle",i.fillText(n.prompt.key,M+6+g/2,y+c/2+.5),i.fillStyle=kr,i.font=`500 15px ${dr}`,i.textAlign="left",i.fillText(_,M+g+14,y+c/2+.5)}}}const co=(t,e,n,i,r,s,o,a)=>({t,zenith:new He(e),middle:new He(n),horizon:new He(i),sun:new He(r),bright:s,ambient:o,lamp:a}),Tu=[co(0,3111636,9225454,16507839,16768168,2.9,1.05,.25),co(.16,2060242,7649518,13625846,16772299,3.5,1.2,0),co(.5,1532872,6466794,12772600,16774368,3.7,1.25,0),co(.72,2385596,9419744,16769192,16766092,3.6,1.15,.1),co(.88,3166372,15769988,16757586,16752714,3.2,1.05,.55),co(1,2830206,14178428,16747068,16741428,2.4,.95,1)],v3=new He(8161428),gd=new He(12896973);function _3(t,e){const n={uZenith:{value:new He},uMiddle:{value:new He},uHorizon:{value:new He},uSun:{value:new He},uDirection:{value:new z(0,1,0)},uTime:{value:0},uLate:{value:0}},i=new In({uniforms:n,side:Dn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`}),r=new $e(new dt(1e3,40,24),i);r.frustumCulled=!1,r.renderOrder=-10,e.add(r);const s=new T0(16777215,.00165);e.fog=s;const o=new sp(16777215,3);o.castShadow=!0;const a=t.quality==="high"?4096:2048;o.shadow.mapSize.set(a,a),o.shadow.camera.left=-34,o.shadow.camera.right=34,o.shadow.camera.top=34,o.shadow.camera.bottom=-34,o.shadow.camera.near=1,o.shadow.camera.far=170,o.shadow.bias=-4e-4,o.shadow.normalBias=.035,e.add(o,o.target);const l=new o1(16777215,7168064,1);e.add(l);const u={zenith:new He,horizon:new He,sun:new He,bright:1,ambient:1,lamp:0},f=new z,h=new z;return{light:u,sunDirection:f,set(d,m,g,_={gloom:0,mist:0}){let v=0;for(;v<Tu.length-2&&d>Tu[v+1].t;)v+=1;const c=Tu[v],p=Tu[v+1],y=Math.min(1,Math.max(0,(d-c.t)/(p.t-c.t)));u.zenith.copy(c.zenith).lerp(p.zenith,y),u.horizon.copy(c.horizon).lerp(p.horizon,y),u.sun.copy(c.sun).lerp(p.sun,y),u.bright=c.bright+(p.bright-c.bright)*y,u.ambient=c.ambient+(p.ambient-c.ambient)*y,u.lamp=c.lamp+(p.lamp-c.lamp)*y;const M=_.gloom;u.zenith.lerp(v3,M*.75),u.horizon.lerp(gd,M*.6),u.sun.lerp(gd,M*.5),u.bright*=1-M*.6,u.ambient*=1-M*.15,u.lamp=Math.min(1,u.lamp+M*.35);const E=(38+d*136.5)*Math.PI/180;f.set(.5-d*.34,Math.sin(E),Math.cos(E)).normalize(),n.uZenith.value.copy(u.zenith),n.uMiddle.value.copy(c.middle).lerp(p.middle,y).lerp(gd,_.gloom*.7),n.uHorizon.value.copy(u.horizon),n.uSun.value.copy(u.sun),n.uDirection.value.copy(f),n.uTime.value=m,n.uLate.value=Math.max(0,(d-.68)/.32),r.position.copy(g),s.color.copy(u.horizon).lerp(n.uMiddle.value,.45),s.density=.00165*(1+_.gloom*3.5+_.mist*4),o.color.copy(u.sun),o.intensity=u.bright,l.color.copy(u.zenith).lerp(u.horizon,.5),l.intensity=u.ambient,h.set(Math.round(g.x/8)*8,-1,Math.min(-10,Math.round((g.z-12)/8)*8)),o.target.position.copy(h),o.position.copy(h).addScaledVector(f,90)}}}const fo=[.1,.32,.54,.74,.9],x3=42;function M3(t,e){const n=ra(t,120),i=new ot({color:11887919,map:n,bumpMap:n,bumpScale:1.5,roughness:.95}),r=new ot({color:15916996,map:n,roughness:.95}),s=new ot({color:1511694,map:n,roughness:.2}),o=new ot({color:12618309,map:n,roughness:.6}),a=new It,l=(M,E,w,x,S,L)=>{const A=new $e(M,E);return A.position.set(x,S,L),A.castShadow=!0,w.add(A),A},u=new It;a.add(u),l(new dt(.055,18,14).scale(.9,1.25,1),i,u,0,.066,0),l(new dt(.042,14,12).scale(.85,1.3,.7),r,u,0,.066,.026);for(const M of[-1,1])l(new dt(.03,12,8).scale(.7,1.1,1.2),i,u,M*.042,.034,.014),l(new dt(.014,10,6).scale(1,.6,2),i,u,M*.034,.008,.042);const f=new It;f.position.set(0,.148,.026),u.add(f),l(new dt(.038,18,14).scale(.92,.92,1.1),i,f,0,0,0),l(new dt(.02,12,8).scale(1,.8,1.1),r,f,0,-.012,.03),l(new dt(.0055,8,6),s,f,0,-.004,.052);for(const M of[-1,1])l(new dt(.0078,10,8),s,f,M*.025,.009,.026),l(new ds(.011,.036,8),i,f,M*.02,.043,-.006).rotation.z=-M*.22;const h=new It;h.position.set(0,.092,.05),u.add(h);for(const M of[-1,1])l(new xr(.0085,.034,4,8).rotateX(1.1),i,h,M*.018,0,0);const d=l(new dt(.015,10,8).scale(1,1.3,1),o,h,0,.006,.024),m=new It;m.position.set(0,.03,-.045),u.add(m);const g=[[0,0,0,.018],[0,.03,-.038,.027],[0,.08,-.052,.035],[0,.135,-.046,.039],[0,.185,-.042,.036],[0,.222,-.062,.026],[0,.236,-.088,.013]];for(let M=0;M<24;M+=1){const E=M/23*(g.length-1),w=Math.min(g.length-2,Math.floor(E)),x=E-w,S=[0,1,2,3].map(L=>g[w][L]+(g[w+1][L]-g[w][L])*x);l(new dt(S[3],12,9).scale(.82,1,1),i,m,S[0],S[1],S[2])}a.scale.setScalar(1.35),a.visible=!1,e.add(a);const _=new z(uo.x,uo.y+.12,uo.z);let v="away",c=0,p=0,y=!1;return{get mood(){return v},at:_,reset(){v="away",c=0,p=0,y=!1,a.visible=!1},feed(){v="eating",c=0,y=!0},update(M,E,w){if(c+=M,v==="away"&&p<fo.length&&w>=fo[p]&&(p+=1,v="coming",c=0,y=!1),v==="coming"&&c>2.2&&(v="waiting",c=0),v==="eating"&&c>5&&(v=p>=fo.length?"asleep":"leaving",c=0),v==="waiting"&&(c>x3||p<fo.length&&w>fo[p]-.04)&&(v="leaving",c=0),v==="waiting"&&p>=fo.length&&c>14&&(v="asleep",c=0),v==="leaving"&&c>2.2&&(v="away",c=0),a.visible=v!=="away",!a.visible)return v;const x=v==="coming"?1-c/2.2:v==="leaving"?c/2.2:0,S=x>0?Math.abs(Math.sin(c*7.2))*.07:0;a.position.set(uo.x+x*.5,uo.y+S-Math.max(0,x-.6)*.9,uo.z-x*1.5),a.rotation.y=v==="coming"?.1:v==="leaving"?Math.PI-.3:-.35+Math.sin(E*.4)*.25;const L=v==="asleep";return u.scale.y+=((L?.62:1+Math.sin(E*5)*.012)-u.scale.y)*Math.min(1,M*3),f.rotation.set(L?.8:v==="eating"?.25+Math.sin(E*22)*.05:Math.sin(E*1.3)*.12,L?.5:Math.sin(E*.9)*Math.sin(E*.37)*.7,0),h.position.y=v==="eating"?.112:.092,d.visible=v==="eating",d.scale.setScalar(v==="eating"?Math.max(.2,1-c/5.5):1),m.rotation.x=L?.9:(y?.12:.05)*Math.sin(E*3.4)+Math.sin(E*.8)*.06,v}}}function R1(t,e){const n=t.index?t.toNonIndexed():t,i=n.attributes.position,r=new Float32Array(i.count*3);for(let s=0;s<i.count;s+=1)r.fill(e(i.getX(s),i.getY(s),i.getZ(s)),s*3,s*3+3);return n.setAttribute("color",new cn(r,3)),n}function hp(t,e,n){const i=Yn(9),r=[];for(let s=0;s<t;s+=1){const o=s/(t-1),a=.26*Math.pow(1-o,.82)+.022,l=1.8/t*(1-o*.35),u=new ds(a,l,e,n,!0),f=u.attributes.position,h=i()*3;for(let d=0;d<f.count;d+=1){const m=f.getX(d),g=f.getY(d),_=f.getZ(d),v=.5-g/l,c=Math.atan2(_,m),p=1+v*(.24*Math.sin(c*9+h)+.12*Math.sin(c*5+h*2));f.setXYZ(d,m*p,g-v*v*.045*(1+.6*Math.sin(c*9+h)),_*p)}u.translate(0,.14+o*.78+l*.5,0),u.computeVertexNormals(),r.push(R1(u,(d,m,g)=>.42+.62*Math.min(1,Math.hypot(d,g)/a)+m*.12))}return Qn(r)}const C1={value:0};function Fa(t,e){return t.onBeforeCompile=n=>{n.uniforms.uBreeze=C1,n.vertexShader=`uniform float uBreeze;
${n.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
        float swayPhase = instanceMatrix[3].x * 0.35 + instanceMatrix[3].z * 0.22;
        float swayUp = position.y * position.y * ${e.toFixed(4)};
        transformed.x += (sin(uBreeze * 1.3 + swayPhase) + 0.4 * sin(uBreeze * 3.1 + swayPhase * 2.0)) * swayUp;
        transformed.z += cos(uBreeze * 1.1 + swayPhase) * swayUp * 0.5;
      #endif`)},t}function y3(t,e){const n=t.quality,i=Yn(2024),r=n==="low"?90:150,s=n==="low"?110:180,o=new br(1,1,r,s),a=o.attributes.position,l=o.attributes.uv,u=new Float32Array(a.count*3),f=new He(8825662),h=new He(11773526),d=new He(5210688),m=new He(5601626),g=new He(12166524),_=new He;for(let ue=0;ue<a.count;ue+=1){const Y=a.getX(ue)*2,ne=.5+a.getY(ue),fe=Y*60+Y*Y*Y*330,me=32-ne*118-ne*ne*ne*400;a.setXYZ(ue,fe,di(fe,me),me),l.setXY(ue,fe/13+me*.012,me/13-fe*.009);const ve=.5+.28*Math.sin(fe*.09+me*.05)+.25*Math.sin(me*.13-fe*.06+2);_.copy(f).lerp(h,jt(.45,1,ve)*.6).lerp(d,jt(.45,0,ve)*.6),_.lerp(m,jt(90,260,-me)*.75),_.lerp(g,jt(1.16,1,Hs(fe,me))*.8),u[ue*3]=_.r,u[ue*3+1]=_.g,u[ue*3+2]=_.b}o.setAttribute("color",new cn(u,3)),o.computeVertexNormals();const v=Za(t,12),c=new $e(o,new ot({map:v,bumpMap:v,bumpScale:.6,vertexColors:!0,roughness:.96,envMapIntensity:.35}));c.receiveShadow=!0,e.add(c);const p=Bb(t,5);p.repeat.set(7,5);const y=new ot({color:2062509,roughness:.16,metalness:.1,normalMap:p,envMapIntensity:1});y.normalScale.set(.35,.35);const M=new $e(new Yo(1,64).rotateX(-Math.PI/2),y);M.scale.set(an.rx*1.2,1,an.rd*1.2),M.position.set(an.x,an.level,-90),M.receiveShadow=!0,e.add(M);const E=[];for(let ue=0;ue<7;ue+=1){const Y=new br(.075,1,1,1).translate(0,.5,0),ne=Y.attributes.position;for(let fe=0;fe<ne.count;fe+=1){const me=ne.getY(fe);ne.setX(fe,ne.getX(fe)*(1-me*.85)),ne.setZ(fe,me*me*.35)}Y.scale(1,.6+i()*.5,1).rotateY(ue/7*Math.PI*2).translate(Math.cos(ue*2.4)*.16,0,Math.sin(ue*2.4)*.16),E.push(Y)}const w=Qn(E),x=Array.from(w.index?w.index.array:[]),S=[];for(let ue=0;ue<x.length;ue+=3)S.push(x[ue],x[ue+2],x[ue+1]);w.setIndex([...x,...S]);const L=w.attributes.normal;for(let ue=0;ue<L.count;ue+=1)L.setXYZ(ue,0,1,0);const A=ra(t,8),C=n==="high"?6500:n==="medium"?3600:1100,D=new qr(w,Fa(new ot({map:A,roughness:.9,envMapIntensity:.3}),.09),C),N=new Nt,P=new Pi,V=new z(0,1,0);let J=0;for(let ue=0;ue<C*3&&J<C;ue+=1){const Y=6.6+Math.pow(i(),1.6)*62,ne=(i()-.5)*(26+Y*1.35);if(Hs(ne,-Y)<1.08)continue;const fe=(.24+i()*.3)*(1+Y*.012);N.compose(new z(ne,di(ne,-Y)-.03,-Y),P.setFromAxisAngle(V,i()*6.28),new z(1,fe,1)),D.setMatrixAt(J,N),_.copy(f).lerp(i()>.5?h:d,i()*.7).multiplyScalar(1.35),D.setColorAt(J,_),J+=1}D.count=J,D.receiveShadow=!0,D.frustumCulled=!1,e.add(D);const G=new ta(1,3),W=G.attributes.position;for(let ue=0;ue<W.count;ue+=1){const Y=W.getX(ue),ne=W.getY(ue),fe=W.getZ(ue),me=1+.16*Math.sin(Y*4+1)*Math.cos(fe*3.4)+.12*Math.sin(ne*5+Y*3);W.setXYZ(ue,Y*me,ne*me*.66,fe*me)}G.computeVertexNormals();const k=S1(t,77),F=new qr(G,new ot({map:Za(t,60),bumpMap:k,bumpScale:.6,color:10327690,roughness:.9}),46);for(let ue=0;ue<46;ue+=1){let Y=0,ne=0;if(ue<26){const me=ue/26*Math.PI*2;Y=an.x+Math.cos(me)*an.rx*(1.05+i()*.16),ne=-90+Math.sin(me)*an.rd*(1.05+i()*.2)}else Y=(i()>.5?1:-1)*(6+i()*26),ne=-10-i()*50;const fe=.35+i()*1;N.compose(new z(Y,di(Y,ne)+fe*.1,ne),P.setFromAxisAngle(V,i()*6.28),new z(fe,fe*(.7+i()*.5),fe)),F.setMatrixAt(ue,N)}F.castShadow=!0,F.receiveShadow=!0,e.add(F);const q=(ue,Y)=>{const ne=new qr(ue?hp(8,13,2):hp(5,9,1),new ot({map:A,color:ue?5208648:5535834,vertexColors:!0,side:Zn,roughness:1,envMapIntensity:.3}),Y);for(let fe=0;fe<Y;fe+=1){const me=ue?-14-i()*18:150+i()*180,ve=(i()>.5?1:-1)*(ue?i()*62:40+me*.16+Math.pow(i(),.8)*me*.75),Ce=ue?8+i()*6:9+i()*9;N.compose(new z(ve,di(ve,-me)-.4,-me),P.setFromAxisAngle(V,i()*6.28),new z(Ce*.9,Ce*(.95+i()*.4),Ce*.9)),ne.setMatrixAt(fe,N)}ne.frustumCulled=!1,e.add(ne)};q(!0,n==="low"?40:90),q(!1,n==="low"?200:430);const he=new He(2062509);return{update(ue,Y){C1.value=ue,p.offset.set(ue*.006,ue*.011),y.color.copy(he).lerp(Y.horizon,.16)}}}const po={tree:90,cloud:18,mountain:8,cabin:8,flowers:40},S3=new z(0,1,0),ws=1.7;function uv(t,e){const n=Yn(t),i=[],r=e?9:12;for(let s=0;s<r;s+=1){const o=s/(r-1),a=s*2.4,l=(e?.13:.24)*Math.sin(Math.min(1,o*1.15+.12)*Math.PI)+.02,u=(e?.115:.17)*(.8+n()*.45),f=new ta(u,3),h=f.attributes.position,d=n()*6;for(let g=0;g<h.count;g+=1){const _=h.getX(g)/u,v=h.getY(g)/u,c=h.getZ(g)/u,p=1+.13*Math.sin(_*6+d)*Math.sin(v*7+d)+.1*Math.sin(c*11+d*2);h.setXYZ(g,_*u*p,v*u*p*.88,c*u*p)}const m=f.attributes.normal;for(let g=0;g<h.count;g+=1){const _=Math.hypot(h.getX(g),h.getY(g),h.getZ(g))||1;m.setXYZ(g,h.getX(g)/_,h.getY(g)/_,h.getZ(g)/_)}f.translate(Math.cos(a)*l,(e?.4:.44)+o*(e?.5:.42),Math.sin(a)*l),i.push(R1(f,(g,_,v)=>.62+Math.max(0,_-.36)*.75+Math.hypot(g,v)*.4))}return Qn(i)}function vd(t,e,n,i){const r=[new pt(e,t,n,8).translate(0,n/2-.02,0)];if(i)for(let s=0;s<4;s+=1)r.push(new pt(e*.35,e*.6,.32,5).translate(0,.16,0).rotateZ(.75).rotateY(s*1.7).translate(0,n*.55+s*.03,0));return Qn(r)}function w3(t){const i=new pt(1e-4,1,1,84,26,!0),r=i.attributes.position,s=i.attributes.uv;for(let u=0;u<s.count;u+=1)s.setXY(u,s.getX(u)*5,s.getY(u)*1.4+s.getX(u));const o=new Float32Array(r.count*3),a=t.seed*1.7,l=(u,f)=>.5*Math.sin(u*3+a+f*2)+.32*Math.sin(u*7+a*2-f*5)+.2*Math.sin(u*13+a*3+f*9)+.12*Math.sin(u*29+f*23+a);for(let u=0;u<r.count;u+=1){const f=r.getX(u),h=r.getZ(u),d=r.getY(u)+.5,m=1-d,g=Math.atan2(h,f),_=l(g,m),v=Math.pow(m,1.18)*(1+_*.2*Math.min(1,m*4)),c=Math.max(0,d+_*.075*Math.min(1,m*3)*(1-m*.6));r.setXYZ(u,Math.cos(g)*v,c,Math.sin(g)*v);const p=c>.52+_*.17+.06*Math.sin(g*17+a),y=p?{r:.96,g:.97,b:1}:Sn(t.colour,{r:.32,g:.36,b:.42},.22),M=p?1:.72+_*.24,E=new He().setRGB(y.r*M,y.g*M,y.b*M,qt);o[u*3]=E.r,o[u*3+1]=E.g,o[u*3+2]=E.b}return i.setAttribute("color",new cn(o,3)),i.computeVertexNormals(),i}function E3(){const t=[new xr(.22,.62,5,12).rotateX(Math.PI/2).translate(0,.98,0),new xr(.09,.42,4,8).rotateX(.6).translate(0,1.32,.52),new dt(.12,10,8).scale(.8,.85,1.5).translate(0,1.6,.74),new ds(.05,.2,6).rotateZ(.9).translate(-.14,1.7,.62),new ds(.05,.2,6).rotateZ(-.9).translate(.14,1.7,.62),new dt(.08,8,6).translate(0,1.08,-.55)];for(const[e,n]of[[-.13,.36],[.13,.36],[-.13,-.34],[.13,-.34]])t.push(new pt(.055,.03,.86,6).translate(e,.43,n));return Qn(t.map(e=>e.index?e.toNonIndexed():e))}function T3(t,e,n){const i=[],r=ra(t,21),s=as(t,33,[150,118,88],[70,50,38],14),o=as(t,35,[240,236,226],[96,90,84],3),a=(ae,ye,De,Me)=>{const Ue=new qr(ae,Fa(new ot({map:r,bumpMap:r,bumpScale:.7,vertexColors:!0,roughness:.88,side:Zn,envMapIntensity:.4}),Me),po.tree),Re=new qr(ye,Fa(new ot({map:De,bumpMap:De,bumpScale:1,roughness:.92,envMapIntensity:.4}),Me),po.tree);for(const ce of[Ue,Re])ce.castShadow=!0,ce.receiveShadow=!0,ce.frustumCulled=!1,ce.count=0,e.add(ce);return Ue.setColorAt(0,new He(1,1,1)),{crown:Ue,stem:Re,used:0}},l={spruce:a(hp(9,18,3),vd(.026,.008,.9,!1),s,.018),maple:a(uv(4,!1),vd(.042,.02,.58,!0),s,.014),birch:a(uv(6,!0),vd(.022,.011,.7,!0),o,.026)},u=Yn(55),f=[],h=[];for(let ae=0;ae<34;ae+=1){const ye=u()*6.28,De=Math.sqrt(u())*.5,Me=.55+u()*.45;f.push(new ta(.024+u()*.016,1).scale(1,.62,1).translate(Math.cos(ye)*De,Me,Math.sin(ye)*De)),h.push(new ds(.008,Me,4).translate(Math.cos(ye)*De,Me/2,Math.sin(ye)*De))}const d=new qr(Qn(f),Fa(new ot({map:r,roughness:.75}),.03),po.flowers),m=new qr(Qn(h),Fa(new ot({map:r,color:6261308,roughness:.9}),.03),po.flowers);d.setColorAt(0,new He(1,1,1));const g=new qr(new dt(1,20,8,0,Math.PI*2,0,Math.PI/2),new ot({map:Za(t,90),color:8820556,roughness:.95}),40);for(const ae of[d,m,g])ae.frustumCulled=!1,ae.receiveShadow=!0,ae.castShadow=!0,ae.count=0,e.add(ae);const _=[3,8,14].map(ae=>Gb(t,ae)),v=new br(1,1),c=[],p=Za(t,44),y=new ot({map:p,bumpMap:p,bumpScale:2.5,vertexColors:!0,roughness:.92,envMapIntensity:.4}),M=[],E=as(t,61,[176,128,84],[86,56,38],9),w=w1(t,62),x=new ot({map:E,bumpMap:E,bumpScale:3,roughness:.85}),S=new ot({color:4864550,map:r,emissive:16757850,emissiveIntensity:.3,roughness:.4}),L=Qn([...Array.from({length:7},(ae,ye)=>new pt(.042,.042,1.06,8).rotateZ(Math.PI/2).translate(0,.04+ye*.076,.36)),...Array.from({length:7},(ae,ye)=>new pt(.042,.042,1.06,8).rotateZ(Math.PI/2).translate(0,.04+ye*.076,-.36)),...Array.from({length:7},(ae,ye)=>new pt(.042,.042,.82,8).rotateX(Math.PI/2).translate(.47,.078+ye*.076,0)),...Array.from({length:7},(ae,ye)=>new pt(.042,.042,.82,8).rotateX(Math.PI/2).translate(-.47,.078+ye*.076,0)),new pt(1e-4,.51,.42,4,1).rotateY(Math.PI/4).scale(1.3,1,1).translate(0,.76,0),new Vi(.14,.5,.14).translate(.27,.92,-.08)]),A=Qn([1,-1].map(ae=>new Vi(1.24,.05,.66).rotateX(ae*.78).translate(0,.78,ae*.235))),C=Qn([[-.28,.41],[.28,.41],[-.28,-.41],[.28,-.41]].map(([ae,ye])=>new Vi(.17,.17,.02).translate(ae,.32,ye))),D=[],N=new tn;N.setAttribute("position",new cn(new Float32Array([0,0,.16,0,0,-.12,.62,0,-.1,0,0,.16,.62,0,-.1,.44,0,.1]),3)),N.setAttribute("uv",new cn(new Float32Array(12),2)),N.computeVertexNormals();const P=new ot({color:3752010,map:r,side:Zn,roughness:.9}),V=Array.from({length:7},(ae,ye)=>{const De=new It,Me=new $e(N,P),Ue=new $e(N,P);return Ue.scale.x=-1,De.add(Me,Ue),De.scale.setScalar(1.5),De.visible=!1,e.add(De),{group:De,right:Me,left:Ue,phase:ye*.9}}),J=Za(t,91),G=new ot({map:J,color:11105868,roughness:.95}),W=E3(),k=[[9,27,.6],[11.5,29,-.9],[7.6,31,2.2]].map(([ae,ye,De],Me)=>{const Ue=new $e(W,G);return Ue.castShadow=!0,Ue.scale.setScalar(Me===2?.62:.95),Ue.position.set(ae,di(ae,-ye),-ye),Ue.visible=!1,e.add(Ue),{mesh:Ue,x:ae,d:ye,face:De,here:0}}),F=new Nt,q=new Pi,he=new z,ue=new z,Y=new He,ne=new He;let fe=0;const me=ae=>{const ye=Math.min(1,ae/ws);return ye>=1?1:1-Math.pow(1-ye,3)*Math.cos(ye*5.5)},ve=ae=>{const{place:ye,dab:De}=ae,Me=Math.max(.02,me(ae.age));if(q.setFromAxisAngle(S3,De.seed*2.4),he.set(ye.x,ye.y-.05,ye.z),De.kind==="tree"){const Ue=ye.species==="spruce"?ye.wide/ye.tall/.5:1;ue.set(ye.tall*Me*Ue,ye.tall*Me,ye.tall*Me*Ue),F.compose(he,q,ue);const Re=l[ye.species];Re.crown.setMatrixAt(ae.slot,F),Re.stem.setMatrixAt(ae.slot,F),Re.crown.instanceMatrix.needsUpdate=!0,Re.stem.instanceMatrix.needsUpdate=!0}else ue.set(ye.wide*Me,ye.tall*Me,ye.wide*Me*.8),F.compose(he,q,ue),d.setMatrixAt(ae.slot,F),m.setMatrixAt(ae.slot,F),d.instanceMatrix.needsUpdate=!0,m.instanceMatrix.needsUpdate=!0},Ce=()=>{i.length=0;for(const ae of[l.spruce,l.maple,l.birch])ae.used=0,ae.crown.count=0,ae.stem.count=0;d.count=0,m.count=0,g.count=0;for(const ae of c)e.remove(ae.mesh),ae.material.dispose();for(const ae of M)e.remove(ae.mesh),ae.mesh.geometry.dispose();for(const ae of D)e.remove(ae.group),ae.roof.dispose();c.length=0,M.length=0,D.length=0},Xe=(ae,ye=!1)=>{const De=i.filter(Re=>Re.dab.kind===ae.kind);if(De.length>=po[ae.kind]){const Re=i.filter(ce=>ce!==De[0]);Ce();for(const ce of Re)Xe(ce.dab,!0)}const Me=nf(ae),Ue={dab:ae,place:Me,age:ye?ws:0,slot:0};if(i.push(Ue),Y.setRGB(ae.colour.r,ae.colour.g,ae.colour.b,qt),ae.kind==="tree"){const Re=l[Me.species];Ue.slot=Re.used,Re.used+=1,Re.crown.count=Re.used,Re.stem.count=Re.used,Re.crown.setColorAt(Ue.slot,Y.clone().multiplyScalar(Me.species==="spruce"?2:1.6)),Re.crown.instanceColor&&(Re.crown.instanceColor.needsUpdate=!0),ve(Ue)}else if(ae.kind==="flowers")Ue.slot=d.count,d.count+=1,m.count+=1,d.setColorAt(Ue.slot,Y.clone().multiplyScalar(1.5)),d.instanceColor&&(d.instanceColor.needsUpdate=!0),ve(Ue);else if(ae.kind==="cloud"){const Re=new Bs({map:_[ae.seed%_.length],transparent:!0,depthWrite:!1,fog:!1}),ce=new $e(v,Re);ce.position.set(Me.x,Me.y,Me.z),ce.scale.set(Me.wide*1.25,Me.tall*1.25,1),ce.renderOrder=1,e.add(ce),c.push({item:Ue,mesh:ce,material:Re,base:Y.clone()})}else if(ae.kind==="mountain"){const Re=new $e(w3(ae),y);Re.position.set(Me.x,0,Me.z),e.add(Re),M.push({item:Ue,mesh:Re})}else{const Re=new It,ce=new ot({map:w,bumpMap:w,bumpScale:2,roughness:.85});ce.color.copy(Y).multiplyScalar(2.1);for(const[nt,tt]of[[L,x],[C,S]]){const et=new $e(nt,tt);et.castShadow=!0,et.receiveShadow=!0,Re.add(et)}const Fe=new $e(A,ce);Fe.castShadow=!0,Re.add(Fe),Re.position.set(Me.x,Me.y,Me.z),Re.rotation.y=Math.atan2(Vt.x-Me.x,Vt.z-Me.z)+(ae.seed%2===0?.45:-.45),e.add(Re),D.push({item:Ue,group:Re,roof:ce})}return Me.afloat&&g.count<40&&(F.compose(he.set(Me.x,an.level-.25,Me.z),q.identity(),ue.set(Me.wide*.75,.55,Me.wide*.6)),g.setMatrixAt(g.count,F),g.count+=1,g.instanceMatrix.needsUpdate=!0),Me};return{add:Xe,clear(){Ce();for(const ae of k)ae.here=0},get deer(){return fe},trees(){const ae=[];for(const{dab:ye,place:De,age:Me}of i)ye.kind==="tree"&&Me>=ws&&!De.afloat&&ae.push(De);return ae},blocks(ae,ye){const De=[];for(const{dab:Me,place:Ue,age:Re}of i)Me.kind!=="tree"&&Me.kind!=="cabin"||Math.abs(Ue.x-ae)>9||Math.abs(Ue.z-ye)>9||Re<.4||De.push({x:Ue.x,z:Ue.z,r:Me.kind==="tree"?Ue.tall*.035+.12:Ue.wide*.62});return De},update(ae,ye,De,Me){let Ue=0;for(const ce of i)ce.dab.kind==="tree"&&(Ue+=1),!(ce.age>=ws)&&(ce.age+=ae,(ce.dab.kind==="tree"||ce.dab.kind==="flowers")&&ve(ce));const Re=Math.max(0,(De-.68)/.32);ne.setRGB(1.18,1.18,1.18).lerp(Me.sun,.12+Re*.75).multiplyScalar(1-Re*.12);for(const ce of c){const Fe=Math.min(1,ce.item.age/ws);ce.material.opacity=Fe,ce.material.color.copy(ce.base).lerp(Y.setRGB(1,1,1),.3).multiply(ne),ce.mesh.position.x=ce.item.place.x+Math.sin(ye*.012+ce.item.dab.seed)*9-Math.sin(ce.item.dab.seed)*9,ce.mesh.scale.set(ce.item.place.wide*1.25*(.6+.4*Fe),ce.item.place.tall*1.25*(.6+.4*Fe),1)}for(const ce of M){const Fe=1-Math.pow(1-Math.min(1,ce.item.age/ws),3);ce.mesh.scale.set(ce.item.place.wide,ce.item.place.tall*Math.max(.01,Fe),ce.item.place.wide*.55)}S.emissiveIntensity=.25+Re*2.6;for(const ce of D){const Fe=Math.max(.02,me(ce.item.age)),nt=ce.item.place.tall/1.15;if(ce.group.scale.setScalar(nt*Fe),ce.item.age>=ws&&Math.random()<ae*2.4){const tt=ce.group.rotation.y;n.add({x:ce.item.place.x+Math.cos(tt)*.27*nt,y:ce.item.place.y+1.2*nt,z:ce.item.place.z-Math.sin(tt)*.27*nt,vx:.13*nt,vy:.17*nt,vz:0,life:7,size:.2*nt,grow:.13*nt,r:.16+Me.horizon.r*.5*Me.ambient,g:.16+Me.horizon.g*.5*Me.ambient,b:.17+Me.horizon.b*.5*Me.ambient,alpha:.17,wander:.5})}}V.forEach((ce,Fe)=>{if(ce.group.visible=Ue>=3&&Fe<Math.min(V.length,Ue-1)&&De<.97,!ce.group.visible)return;const nt=ye*.085+ce.phase*.16+Fe%2*.1,tt=34+Math.sin(ye*.06+ce.phase)*9,et=Math.cos(nt)*tt*1.35,Et=-62+Math.sin(nt)*tt;ce.group.position.set(et,7+Math.sin(ye*.21+ce.phase)*2.6,Et),ce.group.rotation.y=Math.atan2(-Math.sin(nt)*1.35,Math.cos(nt));const Pt=Math.sin(ye*7+ce.phase*3)*(.35+.3*Math.sin(ye*.6+ce.phase));ce.right.rotation.z=Pt,ce.left.rotation.z=-Pt}),fe=0,k.forEach((ce,Fe)=>{const nt=Ue>=6+Fe*2;if(ce.here=Math.min(1,Math.max(0,ce.here+(nt?ae:-ae)*.12)),ce.mesh.visible=ce.here>.01,!ce.mesh.visible)return;fe+=1;const tt=ce.here<1,et=(1-ce.here)*26,Et=ce.x+et;ce.mesh.position.set(Et,di(Et,-ce.d)+(tt?Math.abs(Math.sin(ye*5+Fe))*.06:0),-ce.d),ce.mesh.rotation.y=tt?-Math.PI/2:ce.face+Math.sin(ye*.13+Fe*2)*.7,ce.mesh.rotation.x=tt?0:Math.max(0,Math.sin(ye*.19+Fe*2.1))*.2})}}}const Oa={from:.42,full:.46,ease:.53,to:.57},Au={from:.55,full:.6,ease:.68,to:.74},cv=(t,e)=>Math.abs(t)<5.7&&e>-6.3&&e<4.7;function A3(t,e){const n=t.quality==="low"?360:t.quality==="medium"?700:1e3,i=new Float32Array(n*3),r=new Float32Array(n),s=new Float32Array(n*6);for(let y=0;y<n;y+=1)i[y*3]=Math.random()*2-1,i[y*3+1]=Math.random(),i[y*3+2]=Math.random()*2-1,r[y]=9+Math.random()*3;const o=new tn,a=new cn(s,3);a.setUsage(OS),o.setAttribute("position",a);const l=new e1({color:13950436,transparent:!0,opacity:0,depthWrite:!1}),u=new mw(o,l);u.frustumCulled=!1,u.visible=!1,e.add(u);const f=512,h=t.canvas2d(f,f/2),d=h.getContext("2d");if(d){const y=["#b04aa0","#4d5fd0","#3aa6d8","#55b84a","#f2d23c","#f29a38","#e2463c"],M=d.createRadialGradient(f/2,f/2,f*.36,f/2,f/2,f*.5);M.addColorStop(0,"rgba(0,0,0,0)"),y.forEach((E,w)=>M.addColorStop(.12+w/(y.length-1)*.76,E)),M.addColorStop(1,"rgba(0,0,0,0)"),d.fillStyle=M,d.fillRect(0,0,f,f/2)}const m=new Jc(h);m.colorSpace=qt;const g=new Bs({map:m,transparent:!0,opacity:0,blending:Ec,depthWrite:!1,fog:!1}),_=new $e(new br(1,.5).translate(0,.25,0),g);_.scale.setScalar(560),_.position.set(70,-60,-330),_.rotation.y=-.18,_.renderOrder=0,_.visible=!1,e.add(_);let v=0,c=0,p=0;return{get rain(){return v},get bow(){return c},update(y,M,E,w){p+=y;const x=Math.min(1,.3+E*.14);if(v=jt(Oa.from,Oa.full,M)*(1-jt(Oa.ease,Oa.to,M))*x,c=jt(Au.from,Au.full,M)*(1-jt(Au.ease,Au.to,M)),_.visible=c>.01,g.opacity=c*.42,u.visible=v>.01,!u.visible)return;l.opacity=.14+v*.3;const S=w.z<-6.3||!cv(w.x,w.z),L=w.x,A=S?w.z:w.z-15,C=S?13:12,D=Math.floor(n*(.25+v*.75));for(let N=0;N<n;N+=1){const P=N*6,V=L+i[N*3]*C,J=A+i[N*3+2]*C;let G=w.y+12-(i[N*3+1]*18+p*r[N])%18;(N>=D||cv(V,J))&&(G=-1e3),s[P]=V,s[P+1]=G,s[P+2]=J,s[P+3]=V-.06,s[P+4]=G-.45,s[P+5]=J+.03}a.needsUpdate=!0}}}const b3=390,R3=1.8,C3=300,_d=3,fv=[{r:.22,g:.42,b:.2},{r:.16,g:.36,b:.3},{r:.62,g:.4,b:.14},{r:.3,g:.5,b:.18}],dv=[{r:.95,g:.55,b:.7},{r:.98,g:.85,b:.3},{r:.96,g:.95,b:.9},{r:.62,g:.45,b:.85},{r:.95,g:.45,b:.3}],P3=new Set(["planted","drop","gather","squirrel"]),Ki=[{text:"Paint a tree, cloud, peak and cabin",goal:4},{text:"Mix three colours",goal:3},{text:"Gather six acorns",goal:6},{text:"Squirrel plants two trees",goal:2}],bu=1.62,Br={x:-.42,z:.2,yaw:.02,pitch:-.15},L3=9,hv=6,xd={r:.86,g:.79,b:.66};function I3(t){const e=new A0,n=new ui(62,16/9,.05,1300);t.renderer.toneMappingExposure=.92,e.environment=Vb(t),e.environmentIntensity=.7;const i=_3(t,e),r=y3(t,e),s=new p3(t.quality==="low"?160:420);e.add(s.points);const o=T3(t,e,s),a=d3(t),l=c3(t,e,a),u=f3(t,a()[0]);e.add(u.group);const f=M3(t,e),h=u3(t),d=qb(t,e,s,l.bowl),m=A3(t,e),g=$b(t),_=(B,de)=>{const Te=t.canvas2d(Ai*de,hi*de),Ie=new Jc(Te);Ie.colorSpace=qt,Ie.anisotropy=8,B.map=Ie,B.emissive.set(16777215),B.emissiveMap=Ie,B.emissiveIntensity=.36;let it=null;return{draw(_t){e3(Te,g,_t),Ie.needsUpdate=!0},begin(_t,Je){it=it??t3(t,Te,g),it.begin(_t,Je)},live(_t){it==null||it.draw(_t),Ie.needsUpdate=!0}}},v=_(l.canvas.material,1),c=_(l.bobCanvas,.6),p=l.gallery.map(B=>_(B.material,.5)),y=a3();let M=-1;const E=()=>{const B=s3(t);l.gallery.forEach((de,Te)=>{de.group.visible=Te<B.length,de.group.visible&&p[Te].draw(B[Te])})},w=a(),x=new It;for(const B of w)x.add(B.group);e.add(x);const S=d.model();e.add(S);const L=new z(0,1,0),A=new z(Br.x,0,Br.z),C=new z,D=new z,N=new z,P=new z,V=new z,J=new z,G=new z,W=new z,k=new z,F=new z,q=new Pi,he=new Pi,ue=new z,Y=new Ke,ne=Yn(Math.floor(performance.now())+11),fe=[...l.pigments.map((B,de)=>({kind:"pigment",index:de,at:B,radius:.07,reach:3.5})),...l.rack.map(({at:B},de)=>({kind:"brush",index:de,at:B,radius:.085,reach:3.5})),{kind:"water",at:l.water.at,radius:.11,reach:3.5},{kind:"bowl",at:l.bowl,radius:.13,reach:3.5},{kind:"squirrel",at:f.at,radius:.26,reach:3.2},{kind:"chair",at:new z(Qi.x,.75,Qi.z),radius:.5,reach:2.8},{kind:"bob",at:new z($r.x,1.6,$r.z),radius:.36,reach:3.6}],me=()=>hr.map(()=>({parts:Zo.map(()=>0),load:0}));let ve=[],Ce=me(),Xe=0,ae=Br.yaw,ye=Br.pitch,De=bu,Me=0,Ue=0,Re=0,ce=0,Fe=0,nt=!1,tt=!1,et=-1,Et=!1,Pt=0,X=0,kt=0,ft=0,Tt=0,be=0,mt=new Set,ke=new Set,Ze=new Set,R=0,T=20,K=-1,_e=0,I={u:0,v:0,seed:1},j=0,oe=0,Z=0,Q=0,ge=0,U=0,se="away",ie=_d,we=0,Se=0,O=-1,ee=0,pe=Ki.map(()=>!1),$=Ki.map(()=>0),xe={r:.75,g:.86,b:.89};const Be=B=>Nb(B.parts),Ee=B=>B.load<=0?lp:Sn(lp,Be(B),Math.min(1,.35+B.load*2.2)),Qe=B=>ve.reduce((de,Te)=>de+(Te.kind===B?1:0),0),at=(B,de=!1)=>{if(!de&&R>.6)return;const Te=av(B,P3.has(B)?0:Math.floor(ne()*h3(B))),Ie=2.4+Te.length*.055;t.hud.say(`Bob: ${Te}`,Ie),R=Ie-.8,T=22+ne()*12,h.play("voice",Math.floor(ne()*3)),Ze.add(B)},bt=B=>{Ze.has(B)||at(B,!0)},Ot=()=>{w.forEach((Te,Ie)=>{const it=Ce[Ie],_t=it.load>0?Sn(xd,Be(it),Math.min(1,.4+it.load)):xd;Te.tip.color.setRGB(_t.r,_t.g,_t.b,qt),l.rack[Ie].model.tip.color.copy(Te.tip.color),Te.group.visible=Ie===Xe,l.rack[Ie].model.group.visible=Ie!==Xe});const B=Ce[Xe],de=B.load>0?Be(B):{r:.8,g:.68,b:.5};l.puddle.color.setRGB(de.r,de.g,de.b,qt)},hn=B=>{xe=B,l.water.material.color.setRGB(B.r,B.g,B.b,qt)},vn=(B,de)=>{W.copy(B),Z=de},xi=B=>{Xe=B,h.play("pick"),Ot()},Mi=B=>{const de=Ce[Xe];de.load<=0&&de.parts.fill(0),de.parts[B]+=1;const Te=de.parts.reduce((Ie,it)=>Ie+it,0);if(Te>hv&&(de.parts=de.parts.map(Ie=>Ie*hv/Te)),de.load=1,Tt+=1,vn(l.pigments[B],.34),h.play("dip",B),Ot(),de.parts.filter(Ie=>Ie>.2).length>1){const Ie=nv(Be(de));mt.has(Ie)||(mt.add(Ie),Pt+=15,mt.size===1?bt("mixed"):ne()<.3&&at("mixed"))}else Tt===1&&bt("dip")},Qt=()=>{const B=Ce[Xe];B.load>0&&(hn(Sn(xe,Be(B),.3)),ft+=1,ft<=10&&(Pt+=5),(ft===1||ne()<.4)&&at("wash",ft===1)),B.parts.fill(0),B.load=0,ge=.85,Q=0,vn(l.water.at,.85),h.play("rinse"),Ot()},_n=B=>({kind:hr[Xe].kind,u:I.u,v:I.v,size:_e,colour:B,seed:I.seed}),qn=()=>{const B=Ce[Xe],de=hr[Xe].kind,Te=Ee(B),Ie=je=>Math.min(1,Math.max(0,je+(ne()-.5)*.05)),it=_n({r:Ie(Te.r),g:Ie(Te.g),b:Ie(Te.b)}),_t=Qe(de)>=po[de];_t&&ve.splice(ve.findIndex(je=>je.kind===de),1),ve.push(it);const Je=o.add(it);_t?v.draw(ve):v.live(it);const ct=B.load<=0;B.load=Math.max(0,B.load-1/L3),B.load<.01&&(B.load=0),Ot(),Pt+=10+(ke.has(de)?0:40),ke.add(de),h.play(de==="mountain"?"big":"set",ve.length*2+Xe);for(let je=0;je<16;je+=1)s.add({x:G.x+(ne()-.5)*.1,y:G.y+(ne()-.5)*.1,z:G.z+.03,vx:(ne()-.5)*.3,vy:ne()*.25,vz:ne()*.2,life:.9,size:.012,r:Te.r*1.3,g:Te.g*1.3,b:Te.b*1.3,fall:.3}),Je.d<200&&s.add({x:Je.x+(ne()-.5)*Je.wide,y:Je.y+ne()*Je.tall,z:Je.z+.5,vy:.5,life:1.6+ne(),size:Je.d*.006,r:1.5,g:1.35,b:.9,alpha:.7,wander:3});const Gt=ct?"misty":Je.afloat?"afloat":de==="tree"?Je.species:de;Ze.has(Gt)?ne()<.16&&at(Gt):at(Gt,!0)},$n=()=>{nt=!0,C.set(0,0,0),ae=Qi.yaw,ye=-.02,h.play("creak"),at("sit",!0)},ri=()=>{nt=!1,A.set(Qi.x-.75,0,Qi.z-.2),h.play("creak")},or=(B,de,Te,Ie,it=.4)=>{for(let _t=0;_t<Te;_t+=1)s.add({x:B.x+(ne()-.5)*de,y:B.y+ne()*de,z:B.z+(ne()-.5)*de,vx:(ne()-.5)*it,vy:ne()*it+it*.5,vz:(ne()-.5)*it,life:1+ne()*.8,size:Math.max(.012,de*.12),r:Ie.r,g:Ie.g,b:Ie.b,alpha:.85,wander:de*.3})},Ys=new z,Lr=(B,de,Te)=>{for(let Ie=0;Ie<12;Ie+=1){const it={kind:B,u:.1+ne()*.8,v:.03+ne()*.2,size:Te,colour:de,seed:Math.floor(ne()*900)+1},_t=nf(it);if(!_t.afloat&&_t.d<75)return it}return null},sf=()=>{const B=Lr("tree",fv[Math.floor(ne()*fv.length)],.2+ne()*.45);if(!B)return;const de=o.add(B);Se+=1,Pt+=40,or(Ys.set(de.x,de.y+.4,de.z),de.tall*.5,40,{r:1.6,g:2,b:.9},1.2),h.play("plant"),at("planted",Se===1)},Cl=()=>{const B=Math.min(7,2+Qe("cloud"));for(let de=0;de<B;de+=1){const Te=Lr("flowers",dv[Math.floor(ne()*dv.length)],.3+ne()*.5);if(!Te)continue;const Ie=o.add(Te);or(Ys.set(Ie.x,Ie.y+.2,Ie.z),Ie.wide*.5,14,{r:2,g:1.6,b:1.8},.6)}ee=B,h.play("plant"),at(Qe("cloud")>0?"bloom":"sprout",!0)},sa=()=>[["tree","cloud","mountain","cabin"].filter(B=>ke.has(B)).length,mt.size,we,Se],oa=()=>pe.filter(B=>B).length,of=()=>{const B=sa();Ki.forEach((de,Te)=>{if(pe[Te]||B[Te]<de.goal)return;pe[Te]=!0,$[Te]=1,Pt+=100,h.play("aim");const Ie=`Aim met: ${de.text}. Bob: ${av("aim")}`;t.hud.say(Ie,4.5),R=4,or(Ys.copy(n.position).addScaledVector(D,1.1),.7,30,{r:2.4,g:1.6,b:.5},.5)})},af=B=>{if(B.kind==="pigment")Mi(B.index);else if(B.kind==="brush")xi(B.index);else if(B.kind==="water")Qt();else if(B.kind==="bowl")ie>0?(tt=!tt,h.play("nut"),vn(l.bowl,.3)):at("empty",!0);else if(B.kind==="chair")$n();else if(B.kind==="bob")at("hello",!0);else if(f.mood==="waiting"){if(h.play("chirp"),ie<=0){at("empty",!0);return}tt=!1,ie-=1,kt+=1,Pt+=30,f.feed(),O=8,h.play("crunch"),or(f.at,.12,14,{r:1.8,g:1.3,b:.6}),at("fed",!0)}},Pl=B=>{if(B.kind==="pigment"){const de=Ce[Xe];return`${de.load>0&&de.parts.some((Te,Ie)=>Te>0&&Ie!==B.index)?"Mix in":"Dip in"} ${Zo[B.index].name}`}return B.kind==="brush"?`${hr[B.index].name}: ${hr[B.index].paints}`:B.kind==="water"?Ce[Xe].load>0?"Wash the brush":"Swish a clean brush":B.kind==="bowl"?tt?"Put the acorn back":ie>0?`Take an acorn (${ie} in the bowl)`:"Empty: trees outside drop acorns":B.kind==="chair"?"Sit and watch the day go by":B.kind==="bob"?"Chat with Bob":ie>0?"Give it an acorn to plant":"Say hello. It would like an acorn"},b=()=>{const B=l.canvas.group;if(B.worldToLocal(J.copy(n.position)),B.worldToLocal(V.copy(n.position).add(D)).sub(J),J.z<.03||V.z>-.05)return null;const de=(.022-J.z)/V.z,Te=(J.x+V.x*de)/Ic.wide+.5,Ie=(J.y+V.y*de)/Ic.tall+.5;return de>3.8||Te<.01||Te>.99||Ie<.01||Ie>.99?null:{u:Te,v:Ie,d:de}},H=B=>{let de=null,Te=1;for(const Ie of fe){if(Ie.kind==="brush"&&Ie.index===Xe||Ie.kind==="squirrel"&&f.mood!=="waiting")continue;V.copy(Ie.at).sub(n.position);const it=V.length();if(it>Ie.reach||it>B)continue;const _t=Math.acos(Math.min(1,V.dot(D)/it))/(Math.atan(Ie.radius/it)+.022);_t<Te&&(Te=_t,de=Ie)}return de},le=(B,de)=>Math.abs(B)<5.35&&de>-5.86&&de<4.3?0:di(B,de),te=(B,de)=>{const Te=A.z<-4.2||Math.abs(A.x)>5.3||A.z>4.3,Ie=Te?4.3:2.5,it=1-Math.exp(-B*9);C.x+=((-Math.sin(ae)*de.move.y+Math.cos(ae)*de.move.x)*Ie-C.x)*it,C.z+=((-Math.cos(ae)*de.move.y-Math.sin(ae)*de.move.x)*Ie-C.z)*it;const _t=A.x,Je=A.z;A.x+=C.x*B,A.z+=C.z*B;const ct=.27;for(const je of l.solids){const xt=Math.max(je.x0,Math.min(je.x1,A.x)),Rt=Math.max(je.z0,Math.min(je.z1,A.z)),si=A.x-xt,aa=A.z-Rt,Ir=Math.hypot(si,aa);if(Ir>=ct)continue;if(Ir>1e-4){A.x=xt+si/Ir*ct,A.z=Rt+aa/Ir*ct;continue}const Ll=[A.x-je.x0,je.x1-A.x,A.z-je.z0,je.z1-A.z],lf=Math.min(...Ll);lf===Ll[0]?A.x=je.x0-ct:lf===Ll[1]?A.x=je.x1+ct:lf===Ll[2]?A.z=je.z0-ct:A.z=je.z1+ct}if(Te){for(const xt of o.blocks(A.x,A.z)){const Rt=Math.hypot(A.x-xt.x,A.z-xt.z)||.01;Rt<xt.r+ct&&(A.x=xt.x+(A.x-xt.x)/Rt*(xt.r+ct),A.z=xt.z+(A.z-xt.z)/Rt*(xt.r+ct))}const je=Hs(A.x,A.z);je<1.12&&(A.x=an.x+(A.x-an.x)*1.12/je,A.z=-90+(A.z+an.d)*1.12/je),A.x=Math.max(-36,Math.min(36,A.x)),A.z=Math.max(-66,Math.min(9,A.z))}const Gt=Math.hypot(A.x-_t,A.z-Je);if(be+=Gt,Me+=Gt,Ue+=Gt*4.4,Me>(Te?1.15:.82)&&(Me=0,h.play(Te&&A.z<-5.86?"grass":"step")),A.z<-12&&bt("outside"),Te)for(const je of d.gather(A.x,A.z))ie+=1,we+=1,Pt+=10,h.play("gather",we),or(je.setY(je.y+.2),.4,22,{r:2.4,g:1.7,b:.6},.9),we===1?at("gather",!0):R<=.6&&(t.hud.say(`Acorn gathered. ${ie} for the squirrel`,2.2),R=1.6)},re=()=>{if(et>=0)return"The day is done";if(nt)return"Watch the valley";if(tt&&f.mood==="waiting")return"Offer the squirrel its acorn";const B=Qe("tree");if(Tt===0&&ve.length===0)return"Dip your brush in a colour";if(B===0)return Xe===0?"Dab a tree on your canvas":"Fan brush: dab a tree";if(B<3)return`Give that tree a friend: ${B} of 3`;if(f.mood==="waiting"&&kt===0)return ie>0?"Give the squirrel an acorn":"Gather an acorn for the squirrel";if(Qe("cloud")===0)return"Round brush: float a cloud";if(we===0&&d.lying>0)return"Out the door: gather a fallen acorn";if(m.rain>.15)return"Listen to the rain on the roof";if(Qe("mountain")===0)return"Palette knife: raise a mountain";if(mt.size===0)return"Mix two colours on one brush";if(Qe("cabin")===0)return"Liner brush: build a cabin";if(ft===0)return"Wash your brush in the jar";if(m.bow>.4)return"Look out: a rainbow";const de=Ki.findIndex((Te,Ie)=>!pe[Ie]);return de>=0&&Fe<.9?`Aim: ${Ki[de].text.toLowerCase()}`:Fe>.86?"Enjoy the last of the light":"Paint whatever makes you smile"},Le=()=>{const B=Math.floor((7+Fe*12.5)*6+.001)*10,de=Math.floor(B/60);return`${(de+11)%12+1}:${String(B%60).padStart(2,"0")} ${de<12?"am":"pm"}`},Ge=(B,de)=>{const Te=et<0&&!Et&&!nt;if(x.visible=Te,S.visible=Te&&tt,!Te)return;N.crossVectors(D,L).normalize(),P.crossVectors(N,D);const Ie=n.aspect<.8?.55:1,it=t.reducedMotion?0:.006,_t=Math.sin(Ue*.5)*it,Je=Math.abs(Math.cos(Ue*.5))*it,ct=Q>0&&!t.reducedMotion?Math.sin(Re*74)*.018:0;k.copy(n.position).addScaledVector(D,.52).addScaledVector(N,.2*Ie+_t+ct).addScaledVector(P,-.105-Je);const Gt=Z>0||de;if(oe+=((Gt?1:0)-oe)*(1-Math.exp(-B*(Gt?15:11))),Z>0&&(G.copy(W),G.y+=.02),x.position.copy(k).lerp(G,oe),K>=0){const je=.012+_e*.02;x.position.addScaledVector(N,Math.sin(Re*15)*je).addScaledVector(P,Math.cos(Re*19)*je)}else ge>0?(x.position.x+=Math.sin(Re*15)*.03*oe,x.position.z+=Math.cos(Re*15)*.03*oe):de&&Z<=0&&x.position.addScaledVector(D,-.05*oe);F.set(0,0,0).addScaledVector(D,-.55).addScaledVector(N,.32).addScaledVector(P,-.76).normalize(),q.setFromUnitVectors(L,F),F.set(0,0,0).addScaledVector(D,-.62).addScaledVector(N,.52).addScaledVector(P,Z>0?.5:-.46).normalize(),he.setFromUnitVectors(L,F),x.quaternion.copy(q).slerp(he,oe),x.scale.setScalar(1+oe*.5),S.visible&&S.position.copy(n.position).addScaledVector(D,.42).addScaledVector(N,-.17*Ie-_t).addScaledVector(P,-.12-Je)},Pe=B=>{Re+=B,m.update(B,Fe,Qe("cloud"),n.position),i.set(Fe,Re,n.position,{gloom:m.rain*.9,mist:1-jt(.03,.13,Fe)}),r.update(Re,i.light),o.update(B,Re,Fe,i.light),l.update(Re,Fe,i.light.lamp,nt?1:.1),R=Math.max(0,R-B),u.update(B,{clock:Re,talking:R>0,waving:et>=0||Et,guest:n.position});const de=Math.floor(Fe*15);if(de!==M&&(M=de,c.draw(y.slice(0,de))),n.position.z>-5&&Math.random()<B*34&&s.add({x:(Math.random()-.5)*.5,y:.2+Math.random()*.08,z:3.42+Math.random()*.12,vx:(Math.random()-.5)*.12,vy:.55+Math.random()*.5,life:.45+Math.random()*.35,size:.17,grow:-.12,r:1.7,g:.42+Math.random()*.4,b:.06,alpha:.6}),Math.random()<B*5&&s.add({x:(Math.random()-.5)*5,y:.5+Math.random()*2,z:-3.4+Math.random()*4,vx:.02,vy:-.01,life:7,size:.009,r:1.1,g:1,b:.8,alpha:.4*i.light.bright/3,wander:.05}),Fe>.84&&Math.random()<B*14){const Te=9+Math.random()*26,Ie=(Math.random()-.5)*(12+Te*1.2);s.add({x:Ie,y:di(Ie,-Te)+.4+Math.random()*1.6,z:-Te,life:4,size:.1,r:3,g:2.6,b:.8,alpha:.9,wander:2.4})}t.renderer.getDrawingBufferSize(Y),s.update(B,Y.y,n.fov)},Oe=()=>n.position.z<-4?1:Math.max(.12,.5-Math.hypot(n.position.x,n.position.z+3.6)*.09),qe=()=>Math.max(0,1-Math.hypot(n.position.x,n.position.z-3.2)/7)*(n.position.z<-4?.1:1),lt=()=>{const{group:B,easel:de,frame:Te}=l.canvas;B.position.copy(de.position),B.quaternion.copy(de.turn),B.updateMatrixWorld(!0),Te.visible=!1},gt=()=>{Et=!0,X=1,r3(t,ve);const B=ve.length;t.end({won:!0,title:B>0?"Your painting is on the wall":"A quiet day by the window",reason:B===0?"You kept Bob company and watched the rain go by. The valley will be here tomorrow.":`The sun is down, the fire is warm, and ${B===1?"the thing you painted is":B===2?"both things you painted are":`all ${B} things you painted are`} still out there in the valley${Se>0?", with the squirrel's trees":""}.`,results:[{label:"Happy little trees",value:String(Qe("tree"))},{label:"Clouds, peaks, cabins",value:`${Qe("cloud")}, ${Qe("mountain")}, ${Qe("cabin")}`},{label:"Colours mixed",value:String(mt.size)},{label:"Acorns gathered",value:String(we)},{label:"Trees the squirrel grew",value:`${Se} from ${kt} acorn${kt===1?"":"s"}`},{label:"Aims for the day",value:`${oa()} of ${Ki.length}`}]})},Ve=()=>{const B=n.aspect<.9;n.position.set(-.3,1.68,B?-1.2:-.9),ue.set(U*(B?0:1.65),1.86-U*(B?1.1:.05),3.2),n.lookAt(ue)},vt=B=>{const de=et;et+=B;const{group:Te,easel:Ie,wall:it,frame:_t}=l.canvas;if(de<3.2&&et>=3.2&&(nt=!1,u.group.position.set(-1.8,0,2.3),u.group.rotation.y=2.7,at(ve.length>0?"hang":"blank",!0),_t.visible=!0),et>=3.2){const Je=t.reducedMotion?1:Math.min(1,Math.max(0,(et-3.6)/3)),ct=Je*Je*(3-2*Je);Te.position.lerpVectors(Ie.position,it.position,ct),Te.position.x+=Math.sin(ct*Math.PI)*.5,Te.position.y+=Math.sin(ct*Math.PI)*.35,Te.quaternion.slerpQuaternions(Ie.turn,it.turn,ct),de<6.4&&et>=6.4&&h.play("hang"),U=0,Ve()}X=Math.max(X,.96+Math.min(.039,et*.0044)),et>=9&&gt()},Xt=B=>{nt?(n.position.set(Qi.x-.02,1.16+(t.reducedMotion?0:Math.sin(Re*1.5)*.012),Qi.z),De=bu):(De+=(le(A.x,A.z)+bu-De)*(1-Math.exp(-B*9)),n.position.set(A.x,De+(t.reducedMotion?0:Math.sin(Ue)*.013),A.z)),n.rotation.set(ye,ae,0,"YXZ"),n.updateMatrixWorld(!0),n.getWorldDirection(D)},Ut=()=>{const B=t.reducedMotion?0:Math.sin(Re*.09)*.18;n.aspect<.9?(n.position.set(-.3+B,1.75,2.1),ue.set(-1.5+B,.85,-4)):(n.position.set(1.7+B,1.62,1.75),ue.set(-3.3+B,1.42,-3.2)),n.lookAt(ue)};let yt=null,sn="";const xn={scene:e,camera:n,render:B=>{if(t.quality==="low"){B.render(e,n);return}if(B.getDrawingBufferSize(Y),!yt){const Te=new Gn(Y.x,Y.y,{type:Hn,samples:t.quality==="high"?4:0});yt=new Rb(B,Te),yt.addPass(new Cb(e,n)),yt.addPass(new M1(new In({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D tDiffuse; varying vec2 vUv; float hold(float c) { return c > 0.0 ? min(c, 6.0) : 0.0; } void main() { vec4 c = texture2D(tDiffuse, vUv); gl_FragColor = vec4(hold(c.r), hold(c.g), hold(c.b), 1.0); }"}))),yt.addPass(new Ko(new Ke(Y.x/2,Y.y/2),.32,.6,1.15)),yt.addPass(new Lb)}const de=`${Y.x}x${Y.y}`;de!==sn&&(sn=de,yt.setSize(Y.x,Y.y)),yt.render()},start(){ve=[],Ce=me(),mt=new Set,ke=new Set,Ze=new Set,Xe=0,ae=Br.yaw,ye=Br.pitch,De=bu,Me=0,ce=0,Fe=0,nt=!1,tt=!1,et=-1,Et=!1,Pt=0,X=0,kt=0,ft=0,Tt=0,be=0,K=-1,oe=0,Z=0,Q=0,ge=0,U=0,M=-1,ie=_d,we=0,Se=0,O=-1,ee=0,pe=Ki.map(()=>!1),$=Ki.map(()=>0),d.clear(),A.set(Br.x,0,Br.z),C.set(0,0,0),hn({r:.75,g:.86,b:.89}),u.group.position.set($r.x,0,$r.z),u.group.rotation.y=$r.yaw,o.clear(),s.clear(),f.reset(),se="away",lt(),E(),v.draw(ve),Ot(),t.hud.crosshair(!0),Xt(1),at(U0(t)>0?"back":"welcome",!0)},update(B,de){ce+=B,et<0&&(Fe=Math.min(1,Fe+B/b3*(nt?R3:1),ce/C3)),X=Math.max(X,Fe*.96);let Te=null,Ie=!1;const it=de.device==="touch"?"Use":de.device==="gamepad"?"X":"E",_t=de.device==="touch"?"Paint":de.device==="gamepad"?"RT":"Click";if(et<3.2&&(ce>.25&&(ae-=de.look.x,ye=Math.max(-1.35,Math.min(1.35,ye+de.look.y))),nt?(Math.hypot(de.move.x,de.move.y)>.3||de.pressed("use"))&&ri():te(B,de),Xt(B)),et<0&&Fe>=1)K>=0&&(K=-1,qn()),et=0,tt=!1,at("sunset",!0),t.hud.crosshair(!1);else if(et>=0){if(vt(B),Et)return}else if(nt)Te={key:it,text:"Get up"};else if(K>=0)K+=B,_e=Math.min(1,Math.max(0,(K-.14)/1.5)),Ie=!0,j-=B,j<=0&&(j=.09,v.live(_n(Ee(Ce[Xe])))),!de.held("primary")&&!de.held("use")&&(K=-1,qn());else{const Rt=b(),si=H(Rt?Rt.d:99),aa=de.pressed("primary")||de.pressed("use");if(si)Te={key:it,text:Pl(si)},aa&&af(si);else if(Rt){const Ir=hr[Xe];Ie=!0,G.copy(n.position).addScaledVector(D,Rt.d),Te={key:_t,text:ve.length<3?`Hold to grow ${Ir.kind==="tree"?"a tree":Ir.paints}`:`Paint ${Ir.paints}`},aa&&(K=0,_e=0,j=0,I={u:Rt.u,v:Rt.v,seed:Math.floor(ne()*900)+1},v.begin(ve,_n(Ee(Ce[Xe]))))}K<0&&de.pressed("secondary")&&xi((Xe+1)%hr.length)}Z=Math.max(0,Z-B),ge>0&&(ge-=B,ge<=0&&(Q=.75,h.play("shake"))),Q>0&&(Q-=B,Math.random()<B*60&&s.add({x:k.x,y:k.y,z:k.z,vx:(Math.random()-.5)*1.6,vy:Math.random(),vz:(Math.random()-.5)*1.6,life:.6,size:.008,r:xe.r,g:xe.g,b:xe.b,fall:5})),Ge(B,Ie),Pe(B);const Je=f.update(B,Re,Fe);if(Je==="waiting"&&se!=="waiting"&&et<0&&(h.play("chirp"),nt||at(ie>0?"squirrel":"empty")),se=Je,et<0){const Rt=d.update(B,Re,o.trees(),1+m.rain*4);Rt&&(or(Rt.setY(Rt.y+.3),.5,8,{r:2.2,g:1.6,b:.6},.5),Ze.has("drop")||at("drop",!0),n.position.z<-5&&h.play("drop")),O>0&&(O-=B,O<=0&&sf()),m.rain>.12&&!Ze.has("rain")&&!Ze.has("sprinkle")&&at(Qe("cloud")>0?"rain":"sprinkle",!0),ee===0&&Fe>=Oa.to&&Cl(),m.bow>.5&&bt("rainbow"),Fe>.02&&Fe<.08&&bt("mist"),of(),o.deer>0&&bt("deer"),Fe>.5&&bt("noon"),Fe>.84&&bt("late"),T-=B,T<=0&&at("quiet")}h.update(B,{day:Fe,outside:Oe(),fire:qe(),brush:K>=0?1:0,rain:m.rain}),d.bowl(ie-(tt?1:0));const ct=t.hud;ct.objective(re()),ct.counter("time","Time",Le()),ct.counter("acorns","Acorns",String(ie)),ct.counter("aims","Aims",`${oa()} of ${Ki.length}`);const Gt=sa();$=$.map(Rt=>Math.max(0,Rt-B/3));const je=Ki.map((Rt,si)=>({text:Rt.text,count:`${Math.min(Rt.goal,Gt[si])}/${Rt.goal}`,done:pe[si],glow:$[si]})),xt=Ce[Xe];g3(ct.canvas,ct.layout(),{prompt:Te,low:nt,growing:K>=0?_e:null,brush:nt||et>=0?null:{name:hr[Xe].name,colour:xt.load>0?Ee(xt):xd,paint:xt.load>0?nv(Be(xt)):"Clean, no paint",load:xt.load},aims:et<0&&!nt?je:null,dim:et<0?0:et<3.2?Math.max(0,Math.min(1,(et-2)/1.1)):Math.max(0,1-(et-3.3)/1.1)})},idle(B){Et?(U=t.reducedMotion?1:U+(1-U)*(1-Math.exp(-B*1.6)),Ve()):Ut(),x.visible=!1,S.visible=!1,Pe(B),f.update(B,Re,Fe),h.update(B,{day:Fe,outside:.3,fire:qe(),brush:0,rain:m.rain}),m3(t.hud.canvas)},snapshot(){return{score:Math.max(0,Math.floor(Pt)),progress:X,health:1,stats:{painted:ve.length,trees:Qe("tree"),clouds:Qe("cloud"),mountains:Qe("mountain"),cabins:Qe("cabin"),flowers:Qe("flowers"),coloursMixed:mt.size,brushesWashed:ft,squirrelFed:kt,acornsCarried:tt?1:0,acorns:ie,acornsGathered:we,acornsLying:d.lying,treesPlanted:Se,wildflowers:ee,aimsMet:oa(),rain:Math.round(m.rain*100),rainbow:Math.round(m.bow*100),paintOnBrush:Math.round(Ce[Xe].load*100),metresWalked:Math.round(be),daySeconds:Math.round(ce)}}},resize(B,de){const Te=B/Math.max(1,de);n.fov=Te<.8?76:Te>1.95?54:62,n.updateProjectionMatrix()}};for(const B of o3())ve.push(B),o.add(B,!0);return v.draw(ve),lt(),E(),Ot(),d.bowl(_d+4),Fe=.64,Ut(),xn}const D3={title:"Happy Little Trees",tagline:"Paint it, and it grows outside.",briefing:"Spend a day painting beside Bob Ross. Dab your canvas and each tree, cloud and cabin appears in the valley; gather the acorns your trees drop and the squirrel plants more. There are no mistakes.",theme:{accent:"#e0913f",ink:"#fbf3e2",surface:"#2a1d13"},actions:{primary:"Paint",use:"Use",secondary:"Brush"},setup:I3},N3=["primary","secondary","jump","dash","use"],pv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],mv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Ru={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},U3={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Md=56,F3=.16;class O3{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Md);this.stickVector={x:s/a*(l/Md),y:-o/a*(l/Md)};const u=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var d,m;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const g of n)Ru[g]&&a.add(Ru[g]);for(const g of this.tapped)Ru[g]&&a.add(Ru[g]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const g of l){if(!g||!g.connected)continue;const _=E=>Math.abs(g.axes[E]??0)>F3?g.axes[E]:0,v=_(0),c=_(1),p=_(2),y=_(3);let M=v!==0||c!==0||p!==0||y!==0;i+=v,r-=c,s+=p*2.6*e,o-=y*1.8*e;for(const[E,w]of Object.entries(U3))(d=g.buttons[Number(E)])!=null&&d.pressed&&(a.add(w),M=!0);(m=g.buttons[9])!=null&&m.pressed&&(u=!0),M&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const f=Math.hypot(i,r);f>1&&(i/=f,r/=f);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const z3=[],yd={items:z3},gv=yd==null?void 0:yd.items,F0=(Array.isArray(gv)?gv:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),k3=new Set(F0.map(t=>t.id)),vv=F0.some(t=>t.kind==="coin"),Cu={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},B3={low:1,medium:1.5,high:2},H3={low:1e6,medium:16e5,high:16e5},pp=new Set,On=t=>(t&&pp.size<4e3&&pp.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...pp],writable:!1,configurable:!1});function Ne(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function G3(t,e){var Se;await j1();let n={...Cu},i={},r=0;try{const O=JSON.parse(Tn.loadSaved()||"{}");if(O&&typeof O=="object"){const ee=O.settings||{};n={volume:typeof ee.volume=="number"?Math.min(1,Math.max(0,ee.volume)):Cu.volume,sensitivity:typeof ee.sensitivity=="number"?Math.min(3,Math.max(.2,ee.sensitivity)):Cu.sensitivity,invertY:ee.invertY===!0,quality:["low","medium","high"].includes(ee.quality)?ee.quality:Cu.quality,reducedMotion:typeof ee.reducedMotion=="boolean"?ee.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},O.store&&typeof O.store=="object"&&(i=O.store),typeof O.best=="number"&&Number.isFinite(O.best)&&(r=Math.max(0,Math.floor(O.best)))}}catch{}const s=()=>Tn.save(JSON.stringify({settings:n,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=Ne("canvas",{id:"toki-view",tabindex:0}),f=Ne("canvas",{id:"toki-hud-canvas"}),h=Ne("div",{class:"toki-objective"}),d=Ne("div",{class:"toki-meters"}),m=Ne("div",{class:"toki-counters"}),g=Ne("div",{class:"toki-say",role:"status"}),_=Ne("div",{class:"toki-crosshair",hidden:!0}),v=Ne("div",{class:"toki-say-room"},[g]),c=Ne("div",{id:"toki-hud"},[h,d,m,v,_]),p=Ne("div",{class:"toki-safe"}),y=Ne("div",{class:"toki-stick",hidden:!0},[Ne("div",{class:"toki-knob"})]),M=Ne("div",{class:"toki-touch-buttons",hidden:!0}),E=Ne("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Et()}),w=Ne("div",{id:"toki-screen",hidden:!0}),x=Ne("div",{id:"toki-shell"},[u,f,c,y,M,E,w,p]);x.style.setProperty("--accent",t.theme.accent),x.style.setProperty("--ink",t.theme.ink),x.style.setProperty("--surface",t.theme.surface),e.replaceChildren(x),document.title=t.title;const S=new wb({canvas:u,antialias:n.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=n.quality!=="low",S.shadowMap.type=Nx,S.toneMapping=Qc,S.info.autoReset=!1;let L=1,A=0,C=!1;const D=()=>{const O=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),ee=Math.sqrt(H3[n.quality]/O),pe=Math.min(window.devicePixelRatio||1,B3[n.quality],ee)*L;Math.abs(pe-S.getPixelRatio())>.01&&S.setPixelRatio(pe)};D();const N=new AudioContext,P=N.createGain(),V=N.createAnalyser();V.fftSize=512,P.gain.value=n.volume,P.connect(V),V.connect(N.destination);const J=new Float32Array(V.fftSize);let G=0;const W=new Map,k=new Map;let F=0,q=null,he=!1;const ue=[],Y=()=>{const O=x.getBoundingClientRect(),ee=e.clientWidth||1,pe=e.clientHeight||1,$=$n=>{const ri=$n.getBoundingClientRect();return ri.width<1||ri.height<1?null:Object.freeze({left:Math.floor(ri.left-O.left),top:Math.floor(ri.top-O.top),right:Math.ceil(ri.right-O.left),bottom:Math.ceil(ri.bottom-O.top)})},xe=window.getComputedStyle(p),Be=$n=>Math.max(0,Math.round(parseFloat($n)||0)),Ee=Object.freeze({top:Be(xe.paddingTop),right:Be(xe.paddingRight),bottom:Be(xe.paddingBottom),left:Be(xe.paddingLeft)}),Qe=window.getComputedStyle(x).getPropertyValue("--toki-shape").trim(),at=$(h),bt=$(d),Ot=$(m),hn=$(v),vn=$(M),xi=$(E);let Mi=Ee.left,Qt=Ee.top,_n=ee-Ee.right,qn=pe-Ee.bottom;for(const $n of[at,xi,Ot,bt,hn])$n&&($n.top+$n.bottom<pe?Qt=Math.max(Qt,$n.bottom):qn=Math.min(qn,$n.top));return vn&&vn.top<qn&&vn.bottom>Qt&&((vn.left-Mi)*(qn-Qt)>=(_n-Mi)*(vn.top-Qt)?_n=Math.min(_n,vn.left):qn=vn.top),_n=Math.max(Mi,_n),qn=Math.max(Qt,qn),Object.freeze({width:ee,height:pe,shape:Qe==="upright"||Qe==="short"?Qe:"wide",touch:!E.hidden,inset:Ee,objective:at,meters:bt,counters:Ot,say:hn,actions:vn,pause:xi,free:Object.freeze({left:Mi,top:Qt,right:_n,bottom:qn})})},ne={layout(){return q??(q=Y())},onLayout(O){typeof O=="function"&&ue.length<8&&ue.push(O)},objective(O){h.textContent!==O&&(q=null),h.textContent=On(O),h.hidden=!O},meter(O,ee,pe){let $=W.get(O);if(pe===null){$==null||$.row.remove(),W.delete(O),q=null;return}if(!$){q=null;const xe=Ne("div",{class:"toki-meter-fill"}),Be=Ne("div",{class:"toki-meter"},[Ne("span",{text:On(ee)}),Ne("div",{class:"toki-meter-track"},[xe])]);d.append(Be),$={row:Be,fill:xe},W.set(O,$)}$.fill.style.width=`${Math.round(Math.min(1,Math.max(0,pe))*100)}%`},counter(O,ee,pe){let $=k.get(O);if(pe===null){$==null||$.row.remove(),k.delete(O),q=null;return}if(!$){q=null;const xe=Ne("strong"),Be=Ne("div",{class:"toki-counter"},[Ne("span",{text:On(ee)}),xe]);m.append(Be),$={row:Be,value:xe},k.set(O,$)}$.value.textContent!==pe&&(($.value.textContent||"").length!==pe.length&&(q=null),$.value.textContent=On(pe))},say(O,ee=4){g.textContent=On(O),g.hidden=!O,q=null,window.clearTimeout(F),O&&(F=window.setTimeout(()=>{g.hidden=!0,q=null},ee*1e3))},crosshair(O){_.hidden=!O},canvas:f},fe=()=>{var O;ne.objective("");for(const ee of[...W.keys()])ne.meter(ee,"",null);for(const ee of[...k.keys()])ne.counter(ee,"",null);ne.say(""),ne.crosshair(!1),(O=f.getContext("2d"))==null||O.clearRect(0,0,f.width,f.height)};let me=a?"preview":"title",ve=!1,Ce={title:"",reason:"",results:[],newBest:!1};const Xe=(O,ee)=>typeof O=="string"||typeof O=="number"?String(O).replace(/\s+/g," ").trim().slice(0,ee):"",ae={renderer:S,audio:{ctx:N,out:P},hud:ne,owns:O=>k3.has(O)&&Tn.owns(O),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(O,ee){const pe=document.createElement("canvas");return pe.width=Math.max(1,Math.min(4096,Math.floor(O))),pe.height=Math.max(1,Math.min(4096,Math.floor(ee))),pe},end(O){if(me!=="playing")return;me="ended",ve=!!(O!=null&&O.won),De.releaseAll(),Re();const ee=Math.max(0,Math.floor(ce.snapshot().score||0)),pe=(Array.isArray(O==null?void 0:O.results)?O.results:[]).slice(0,6).map(xe=>({label:Xe(xe==null?void 0:xe.label,24),value:Xe(xe==null?void 0:xe.value,24)})).filter(xe=>xe.label&&xe.value),$=ee>r;$&&(r=ee,s()),Ce={title:Xe(O==null?void 0:O.title,40),reason:Xe(O==null?void 0:O.reason,160),results:pe,newBest:$},Tn.gameOver(ee,ve),_e("ended")},store:{get:O=>i[O],set(O,ee){O.length>32||Object.keys(i).length>=16&&!(O in i)||(i[O]=typeof ee=="string"?ee.slice(0,120):ee,s())}}};if(a){const O=(o.get("preview")||"").split(",").filter(Boolean);Tn.setOwnedForPreview(O),c.hidden=!0;const ee=new A0;ee.background=new He(1645345),ee.add(new o1(14673663,2105898,1.1));const pe=new sp(16777215,2.4);pe.position.set(3,5,4),pe.castShadow=!0,ee.add(pe);const $=new sp(10467327,1.2);$.position.set(-4,2,-3),ee.add($);const xe=new $e(new Yo(1.6,48),new ot({color:2369070,roughness:.9}));xe.rotation.x=-Math.PI/2,xe.receiveShadow=!0,ee.add(xe);const Be=t.preview?t.preview(ae,O):new It,Ee=new gs().setFromObject(Be),Qe=Ee.getSize(new z),at=Ee.getCenter(new z),bt=1.5/Math.max(Qe.x,Qe.y,Qe.z,.001),Ot=new It;Be.position.sub(at),Ot.add(Be),Ot.scale.setScalar(bt),Ot.position.y=Qe.y*bt/2+.02,ee.add(Ot);const hn=new ui(38,1,.1,50);hn.position.set(2.1,1.5,2.6),hn.lookAt(0,.7,0);const vn=()=>{const Qt=e.clientWidth||1,_n=e.clientHeight||1;S.setSize(Qt,_n,!1),hn.aspect=Qt/_n,hn.updateProjectionMatrix()};new ResizeObserver(vn).observe(e),vn();let xi=0;const Mi=Qt=>{l||(Ot.rotation.y=Qt*6e-4),S.info.reset(),S.render(ee,hn),xi+=1,Tn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:xi,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:Iu,audioPeak:0,camera:[hn.position.x,hn.position.y,hn.position.z],yaw:0,pitch:0,device:"keyboard"}),xi===3&&Tn.ready(),window.requestAnimationFrame(Mi)};window.requestAnimationFrame(Mi);return}const ye=N3.filter(O=>typeof t.actions[O]=="string"),De=new O3({surface:u,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{me==="playing"?Et():me==="paused"&&ft==="pause"&&Pt()},onTouch:()=>{Tt=!0,be()},onStick:O=>{y.hidden=!O,O&&(y.style.left=`${O.x}px`,y.style.top=`${O.y}px`,y.firstElementChild.style.transform=`translate(${O.dx}px, ${O.dy}px)`)}});for(const O of ye){const ee=Ne("button",{type:"button",class:`toki-touch toki-touch-${O}`,text:On(t.actions[O])}),pe=$=>xe=>{xe.preventDefault(),De.setTouchAction(O,$)};ee.addEventListener("pointerdown",pe(!0));for(const $ of["pointerup","pointercancel","pointerleave"])ee.addEventListener($,pe(!1));M.append(ee)}let Me=!1;const Ue=()=>{var O;if(De.device==="keyboard")try{const ee=u.requestPointerLock();(O=ee==null?void 0:ee.catch)==null||O.call(ee,()=>{})}catch{}},Re=()=>{document.pointerLockElement&&document.exitPointerLock(),Me=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?Me=!0:Me&&me==="playing"&&(Me=!1,Et())}),document.addEventListener("visibilitychange",()=>{document.hidden&&me==="playing"&&Et()}),u.addEventListener("pointerdown",O=>{window.focus(),me==="playing"&&O.pointerType==="mouse"&&Ue()});const ce=t.setup(ae),Fe={};for(const O of t.options||[])Fe[O.id]=((Se=O.choices[0])==null?void 0:Se.id)??"";let nt=0,tt=0;const et=()=>{fe(),De.releaseAll(),ce.start({...Fe}),nt=0,tt=0,G=0,me="playing",_e(null),N.resume(),Tn.gameplayStart(),Ue(),C=!1,A=0},Et=()=>{me==="playing"&&(me="paused",De.releaseAll(),Re(),N.suspend(),_e("pause"))},Pt=()=>{me==="paused"&&(me="playing",_e(null),N.resume(),Ue())},X=()=>{fe(),me="title",N.resume(),_e("title")};Tn.onPause(()=>Et()),Tn.onContinue(()=>{me!=="ended"||ve||!vv||!ce.resume||(De.releaseAll(),ce.resume(),me="playing",_e(null),N.resume())}),window.addEventListener("keydown",O=>{O.code!=="Enter"||O.repeat||ft!=="title"&&ft!=="ended"&&ft!=="pause"||(O.preventDefault(),ft==="pause"?Pt():et())});const kt=O=>{var ee;O&&(window.parent===window||(ee=navigator.userActivation)!=null&&ee.hasBeenActive)&&O.focus({preventScroll:!0})};let ft=null,Tt=!1;function be(){const O=Tt&&ft===null;M.hidden===O&&(q=null,he=!0),M.hidden=!O,E.hidden=!O}let mt="title";const ke=(O,ee,pe,$=!1)=>Ne("button",{id:O,type:"button",class:$?"toki-button toki-primary":"toki-button",text:ee,onclick:pe}),Ze=(O,ee,pe,$)=>Ne("div",{class:"toki-field"},[Ne("span",{class:"toki-label",text:O}),Ne("div",{class:"toki-segmented",role:"group","aria-label":O},ee.map(xe=>Ne("button",{type:"button",class:"toki-segment","aria-pressed":String(pe()===xe.id),text:xe.label,onclick:()=>{$(xe.id),_e(ft)}})))]),R=(O,ee,pe,$,xe,Be)=>{const Ee=Ne("input",{type:"range",min:ee,max:pe,step:$,value:xe,"aria-label":O,oninput:()=>{Be(Number(Ee.value)),s()}});return Ne("label",{class:"toki-field"},[Ne("span",{class:"toki-label",text:O}),Ee])},T=(O,ee,pe)=>{const $=Ne("input",{type:"checkbox","aria-label":O,oninput:()=>{pe($.checked),s()}});return $.checked=ee,Ne("label",{class:"toki-field toki-toggle"},[Ne("span",{class:"toki-label",text:O}),$])},K=()=>F0.length>0&&Tn.hasStore()?ke("toki-store","Store",()=>Tn.openStore()):null;function _e(O){if(ft=O,be(),w.hidden=O===null,w.dataset.screen=O??"",c.hidden=me!=="playing"&&me!=="paused",q=null,O===null){w.replaceChildren(),kt(u);return}let ee;if(O==="title")ee=Ne("div",{class:"toki-panel toki-title"},[Ne("h1",{text:On(t.title)}),Ne("p",{class:"toki-tagline",text:On(t.tagline)}),Ne("p",{class:"toki-briefing",text:On(t.briefing)}),...(t.options||[]).map(pe=>Ze(On(pe.label),pe.choices.map($=>({id:$.id,label:On($.label)})),()=>Fe[pe.id],$=>{Fe[pe.id]=$})),Ne("div",{class:"toki-row"},[ke("toki-play","Play",et,!0),K(),ke("toki-settings","Settings",()=>{mt="title",_e("settings")}),ke("toki-controls","Controls",()=>{mt="title",_e("controls")})])]);else if(O==="pause")ee=Ne("div",{class:"toki-panel"},[Ne("h2",{text:"Paused"}),Ne("div",{class:"toki-column"},[ke("toki-resume","Resume",Pt,!0),K(),ke("toki-settings","Settings",()=>{mt="pause",_e("settings")}),ke("toki-controls","Controls",()=>{mt="pause",_e("controls")}),ke("toki-restart","Restart",et),ke("toki-title","Quit to title",X)])]);else if(O==="ended"){const pe=Math.max(0,Math.floor(ce.snapshot().score||0)),$=xe=>xe.toLocaleString("en-US");ee=Ne("div",{class:`toki-panel toki-ended ${ve?"toki-won":"toki-lost"}`},[Ne("p",{class:"toki-tagline",text:ve?"Run complete":"Run over"}),Ne("h2",{text:On(Ce.title)||(ve?"You made it":"Not this time")}),Ce.reason?Ne("p",{class:"toki-briefing",text:On(Ce.reason)}):null,Ne("div",{class:"toki-scoreline"},[Ne("div",{class:"toki-score"},[Ne("span",{class:"toki-label",text:"Score"}),Ne("strong",{text:$(pe)})]),Ne("div",{class:"toki-score toki-best"},[Ne("span",{class:"toki-label",text:Ce.newBest?"New best":"Best"}),Ne("strong",{text:$(Math.max(r,pe))})])]),Ce.results.length?Ne("dl",{class:"toki-results"},Ce.results.flatMap(xe=>[Ne("dt",{text:On(xe.label)}),Ne("dd",{text:On(xe.value)})])):null,Ne("div",{class:"toki-row"},[ke("toki-again","Play again",et,!0),!ve&&vv&&ce.resume&&Tn.hasContinue()?ke("toki-continue","Continue",()=>Tn.offerContinue()):null,K(),ke("toki-title","Title",X)])])}else if(O==="settings")ee=Ne("div",{class:"toki-panel"},[Ne("h2",{text:"Settings"}),R("Volume",0,1,.05,n.volume,pe=>{n.volume=pe,P.gain.value=pe}),R("Look sensitivity",.2,3,.1,n.sensitivity,pe=>{n.sensitivity=pe}),T("Invert look up and down",n.invertY,pe=>{n.invertY=pe}),Ze("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,pe=>{n.quality=pe,S.shadowMap.enabled=pe!=="low",L=1,C=!1,A=0,D(),s()}),T("Reduce motion",n.reducedMotion,pe=>{n.reducedMotion=pe}),Ne("div",{class:"toki-row"},[ke("toki-back","Back",()=>_e(mt),!0)])]);else{const pe=[["Move",pv[0][1],"Left stick"],["Look",pv[1][1],"Right stick"],...ye.map($=>[t.actions[$],mv[$].keyboard,mv[$].controller]),["Pause","Esc or P","Start"]];ee=Ne("div",{class:"toki-panel"},[Ne("h2",{text:"Controls"}),Ne("table",{class:"toki-table"},[Ne("thead",{},[Ne("tr",{},[Ne("th",{text:""}),Ne("th",{text:"Keyboard and mouse"}),Ne("th",{text:"Controller"})])]),Ne("tbody",{},pe.map(([$,xe,Be])=>Ne("tr",{},[Ne("th",{text:$}),Ne("td",{text:xe}),Ne("td",{text:Be})])))]),Ne("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ne("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ne("div",{class:"toki-row"},[ke("toki-back","Back",()=>_e(mt),!0)])])}w.replaceChildren(ee),w.scrollTop=0,kt(ee.querySelector(".toki-primary"))}const I=()=>{var pe;const O=e.clientWidth||1,ee=e.clientHeight||1;D(),S.setSize(O,ee,!1),ce.camera.aspect=O/ee,ce.camera.updateProjectionMatrix(),f.width=O,f.height=ee,q=null,he=!0,(pe=ce.resize)==null||pe.call(ce,O,ee)};new ResizeObserver(I).observe(e),I();const j=new z,oe=new z;let Z=Iu;const Q=()=>{const O=ce.scene,ee={...Iu,environment:O.environment!==null,fog:O.fog!==null,post:typeof ce.render=="function"};return O.traverseVisible(pe=>{if(pe instanceof jc){ee.lights+=1,pe.castShadow&&(ee.shadowLights+=1);return}if(!(pe instanceof $e))return;ee.meshes+=1,pe.castShadow&&(ee.casters+=1);const $=Array.isArray(pe.material)?pe.material[0]:pe.material;$&&($ instanceof ot?(ee.lit+=1,($.map||$.bumpMap||$.normalMap||$.roughnessMap)&&(ee.textured+=1),($.bumpMap||$.normalMap)&&(ee.relief+=1),(ee.environment||$.envMap)&&(ee.reflecting+=1)):$ instanceof Sw||$ instanceof yw||$ instanceof Rg?(ee.lit+=1,($.map||$.bumpMap||$.normalMap)&&(ee.textured+=1),($.bumpMap||$.normalMap)&&(ee.relief+=1),!($ instanceof Rg)&&$.envMap&&(ee.reflecting+=1)):$ instanceof Bs?ee.unlit+=1:ee.custom+=1)}),ee},ge=[];let U=performance.now(),se=0,ie=0;const we=O=>{var at;const ee=(O-U)/1e3;U=O;const pe=Math.min(Math.max(ee,0),1/20);if(ie+=1,he){he=!1;const bt=ne.layout();for(const Ot of ue)Ot(bt)}me==="playing"?(De.beginFrame(pe),ce.update(pe,De),nt+=1,tt+=pe):(me==="title"||me==="ended")&&((at=ce.idle)==null||at.call(ce,pe)),S.info.reset(),ce.render?ce.render(S):S.render(ce.scene,ce.camera);const $=ee>.25;me!=="paused"&&!$&&(ge.push(ee),ge.length>90&&ge.shift());const xe=ge.reduce((bt,Ot)=>bt+Ot,0)/Math.max(1,ge.length),Be=xe>0?1/xe:0;if(ie%6===0&&N.state==="running"){V.getFloatTimeDomainData(J);let bt=0;for(let Ot=0;Ot<J.length;Ot+=1)bt+=J[Ot]*J[Ot];G=Math.max(G,Math.sqrt(bt/J.length))}if($)se=0;else if(me!=="paused"&&ge.length>=45&&!C){if(A>0)Be<A*1.1&&(C=!0,L=1,D(),ge.length=0),A=0,se=0;else if(se=Be<50?se+ee:0,se>1.5&&L>.5){const bt=L===1;bt&&(A=Be),L=Math.max(.5,L*(bt?.7:.85)),D(),se=0,ge.length=0}}(ie===2||ie%60===0)&&(Z=Q());const Ee=ce.snapshot();ce.camera.getWorldPosition(oe),ce.camera.getWorldDirection(j);const Qe={phase:me,score:Math.max(0,Math.floor(Ee.score||0)),progress:Math.min(1,Math.max(0,Ee.progress||0)),health:Math.min(1,Math.max(0,Ee.health??1)),stats:Ee.stats||{},tick:nt,runSeconds:tt,fps:Be,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:Z,audioPeak:G,camera:[oe.x,oe.y,oe.z],yaw:Math.atan2(j.x,j.z),pitch:Math.asin(Math.max(-1,Math.min(1,j.y))),device:De.device};Tn.report(Qe),ie===2&&Tn.ready(),window.requestAnimationFrame(we)};_e("title"),window.requestAnimationFrame(we)}function V3(){const t=za.useRef(null),e=za.useRef(!1);return za.useEffect(()=>{e.current||!t.current||(e.current=!0,G3(D3,t.current))},[]),Cv.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}Dx(document.getElementById("root")).render(Cv.jsx(V3,{}));
