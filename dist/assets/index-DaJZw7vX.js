(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const i of l)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function t(l){const i={};return l.integrity&&(i.integrity=l.integrity),l.referrerPolicy&&(i.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?i.credentials="include":l.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(l){if(l.ep)return;l.ep=!0;const i=t(l);fetch(l.href,i)}})();function lc(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Qs={exports:{}},br={},Ys={exports:{}},N={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kt=Symbol.for("react.element"),ic=Symbol.for("react.portal"),oc=Symbol.for("react.fragment"),sc=Symbol.for("react.strict_mode"),ac=Symbol.for("react.profiler"),uc=Symbol.for("react.provider"),cc=Symbol.for("react.context"),dc=Symbol.for("react.forward_ref"),fc=Symbol.for("react.suspense"),pc=Symbol.for("react.memo"),vc=Symbol.for("react.lazy"),jo=Symbol.iterator;function hc(e){return e===null||typeof e!="object"?null:(e=jo&&e[jo]||e["@@iterator"],typeof e=="function"?e:null)}var Ks={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Xs=Object.assign,Gs={};function rt(e,n,t){this.props=e,this.context=n,this.refs=Gs,this.updater=t||Ks}rt.prototype.isReactComponent={};rt.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};rt.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Zs(){}Zs.prototype=rt.prototype;function Bi(e,n,t){this.props=e,this.context=n,this.refs=Gs,this.updater=t||Ks}var Ui=Bi.prototype=new Zs;Ui.constructor=Bi;Xs(Ui,rt.prototype);Ui.isPureReactComponent=!0;var Ro=Array.isArray,Js=Object.prototype.hasOwnProperty,Ai={current:null},qs={key:!0,ref:!0,__self:!0,__source:!0};function bs(e,n,t){var r,l={},i=null,o=null;if(n!=null)for(r in n.ref!==void 0&&(o=n.ref),n.key!==void 0&&(i=""+n.key),n)Js.call(n,r)&&!qs.hasOwnProperty(r)&&(l[r]=n[r]);var s=arguments.length-2;if(s===1)l.children=t;else if(1<s){for(var a=Array(s),c=0;c<s;c++)a[c]=arguments[c+2];l.children=a}if(e&&e.defaultProps)for(r in s=e.defaultProps,s)l[r]===void 0&&(l[r]=s[r]);return{$$typeof:Kt,type:e,key:i,ref:o,props:l,_owner:Ai.current}}function gc(e,n){return{$$typeof:Kt,type:e.type,key:n,ref:e.ref,props:e.props,_owner:e._owner}}function Hi(e){return typeof e=="object"&&e!==null&&e.$$typeof===Kt}function mc(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var Fo=/\/+/g;function yl(e,n){return typeof e=="object"&&e!==null&&e.key!=null?mc(""+e.key):n.toString(36)}function mr(e,n,t,r,l){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(i){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case Kt:case ic:o=!0}}if(o)return o=e,l=l(o),e=r===""?"."+yl(o,0):r,Ro(l)?(t="",e!=null&&(t=e.replace(Fo,"$&/")+"/"),mr(l,n,t,"",function(c){return c})):l!=null&&(Hi(l)&&(l=gc(l,t+(!l.key||o&&o.key===l.key?"":(""+l.key).replace(Fo,"$&/")+"/")+e)),n.push(l)),1;if(o=0,r=r===""?".":r+":",Ro(e))for(var s=0;s<e.length;s++){i=e[s];var a=r+yl(i,s);o+=mr(i,n,t,a,l)}else if(a=hc(e),typeof a=="function")for(e=a.call(e),s=0;!(i=e.next()).done;)i=i.value,a=r+yl(i,s++),o+=mr(i,n,t,a,l);else if(i==="object")throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.");return o}function er(e,n,t){if(e==null)return e;var r=[],l=0;return mr(e,r,"","",function(i){return n.call(t,i,l++)}),r}function yc(e){if(e._status===-1){var n=e._result;n=n(),n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var oe={current:null},yr={transition:null},wc={ReactCurrentDispatcher:oe,ReactCurrentBatchConfig:yr,ReactCurrentOwner:Ai};function ea(){throw Error("act(...) is not supported in production builds of React.")}N.Children={map:er,forEach:function(e,n,t){er(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return er(e,function(){n++}),n},toArray:function(e){return er(e,function(n){return n})||[]},only:function(e){if(!Hi(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};N.Component=rt;N.Fragment=oc;N.Profiler=ac;N.PureComponent=Bi;N.StrictMode=sc;N.Suspense=fc;N.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=wc;N.act=ea;N.cloneElement=function(e,n,t){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Xs({},e.props),l=e.key,i=e.ref,o=e._owner;if(n!=null){if(n.ref!==void 0&&(i=n.ref,o=Ai.current),n.key!==void 0&&(l=""+n.key),e.type&&e.type.defaultProps)var s=e.type.defaultProps;for(a in n)Js.call(n,a)&&!qs.hasOwnProperty(a)&&(r[a]=n[a]===void 0&&s!==void 0?s[a]:n[a])}var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){s=Array(a);for(var c=0;c<a;c++)s[c]=arguments[c+2];r.children=s}return{$$typeof:Kt,type:e.type,key:l,ref:i,props:r,_owner:o}};N.createContext=function(e){return e={$$typeof:cc,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:uc,_context:e},e.Consumer=e};N.createElement=bs;N.createFactory=function(e){var n=bs.bind(null,e);return n.type=e,n};N.createRef=function(){return{current:null}};N.forwardRef=function(e){return{$$typeof:dc,render:e}};N.isValidElement=Hi;N.lazy=function(e){return{$$typeof:vc,_payload:{_status:-1,_result:e},_init:yc}};N.memo=function(e,n){return{$$typeof:pc,type:e,compare:n===void 0?null:n}};N.startTransition=function(e){var n=yr.transition;yr.transition={};try{e()}finally{yr.transition=n}};N.unstable_act=ea;N.useCallback=function(e,n){return oe.current.useCallback(e,n)};N.useContext=function(e){return oe.current.useContext(e)};N.useDebugValue=function(){};N.useDeferredValue=function(e){return oe.current.useDeferredValue(e)};N.useEffect=function(e,n){return oe.current.useEffect(e,n)};N.useId=function(){return oe.current.useId()};N.useImperativeHandle=function(e,n,t){return oe.current.useImperativeHandle(e,n,t)};N.useInsertionEffect=function(e,n){return oe.current.useInsertionEffect(e,n)};N.useLayoutEffect=function(e,n){return oe.current.useLayoutEffect(e,n)};N.useMemo=function(e,n){return oe.current.useMemo(e,n)};N.useReducer=function(e,n,t){return oe.current.useReducer(e,n,t)};N.useRef=function(e){return oe.current.useRef(e)};N.useState=function(e){return oe.current.useState(e)};N.useSyncExternalStore=function(e,n,t){return oe.current.useSyncExternalStore(e,n,t)};N.useTransition=function(){return oe.current.useTransition()};N.version="18.3.1";Ys.exports=N;var Nt=Ys.exports;const kc=lc(Nt);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xc=Nt,Sc=Symbol.for("react.element"),Ec=Symbol.for("react.fragment"),Cc=Object.prototype.hasOwnProperty,_c=xc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Pc={key:!0,ref:!0,__self:!0,__source:!0};function na(e,n,t){var r,l={},i=null,o=null;t!==void 0&&(i=""+t),n.key!==void 0&&(i=""+n.key),n.ref!==void 0&&(o=n.ref);for(r in n)Cc.call(n,r)&&!Pc.hasOwnProperty(r)&&(l[r]=n[r]);if(e&&e.defaultProps)for(r in n=e.defaultProps,n)l[r]===void 0&&(l[r]=n[r]);return{$$typeof:Sc,type:e,key:i,ref:o,props:l,_owner:_c.current}}br.Fragment=Ec;br.jsx=na;br.jsxs=na;Qs.exports=br;var $l=Qs.exports,Ql={},ta={exports:{}},me={},ra={exports:{}},la={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(E,T){var z=E.length;E.push(T);e:for(;0<z;){var W=z-1>>>1,X=E[W];if(0<l(X,T))E[W]=T,E[z]=X,z=W;else break e}}function t(E){return E.length===0?null:E[0]}function r(E){if(E.length===0)return null;var T=E[0],z=E.pop();if(z!==T){E[0]=z;e:for(var W=0,X=E.length,qt=X>>>1;W<qt;){var hn=2*(W+1)-1,ml=E[hn],gn=hn+1,bt=E[gn];if(0>l(ml,z))gn<X&&0>l(bt,ml)?(E[W]=bt,E[gn]=z,W=gn):(E[W]=ml,E[hn]=z,W=hn);else if(gn<X&&0>l(bt,z))E[W]=bt,E[gn]=z,W=gn;else break e}}return T}function l(E,T){var z=E.sortIndex-T.sortIndex;return z!==0?z:E.id-T.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var a=[],c=[],h=1,v=null,p=3,y=!1,w=!1,k=!1,F=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,u=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function f(E){for(var T=t(c);T!==null;){if(T.callback===null)r(c);else if(T.startTime<=E)r(c),T.sortIndex=T.expirationTime,n(a,T);else break;T=t(c)}}function g(E){if(k=!1,f(E),!w)if(t(a)!==null)w=!0,hl(S);else{var T=t(c);T!==null&&gl(g,T.startTime-E)}}function S(E,T){w=!1,k&&(k=!1,d(P),P=-1),y=!0;var z=p;try{for(f(T),v=t(a);v!==null&&(!(v.expirationTime>T)||E&&!_e());){var W=v.callback;if(typeof W=="function"){v.callback=null,p=v.priorityLevel;var X=W(v.expirationTime<=T);T=e.unstable_now(),typeof X=="function"?v.callback=X:v===t(a)&&r(a),f(T)}else r(a);v=t(a)}if(v!==null)var qt=!0;else{var hn=t(c);hn!==null&&gl(g,hn.startTime-T),qt=!1}return qt}finally{v=null,p=z,y=!1}}var C=!1,_=null,P=-1,V=5,L=-1;function _e(){return!(e.unstable_now()-L<V)}function ot(){if(_!==null){var E=e.unstable_now();L=E;var T=!0;try{T=_(!0,E)}finally{T?st():(C=!1,_=null)}}else C=!1}var st;if(typeof u=="function")st=function(){u(ot)};else if(typeof MessageChannel<"u"){var Do=new MessageChannel,rc=Do.port2;Do.port1.onmessage=ot,st=function(){rc.postMessage(null)}}else st=function(){F(ot,0)};function hl(E){_=E,C||(C=!0,st())}function gl(E,T){P=F(function(){E(e.unstable_now())},T)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(E){E.callback=null},e.unstable_continueExecution=function(){w||y||(w=!0,hl(S))},e.unstable_forceFrameRate=function(E){0>E||125<E?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):V=0<E?Math.floor(1e3/E):5},e.unstable_getCurrentPriorityLevel=function(){return p},e.unstable_getFirstCallbackNode=function(){return t(a)},e.unstable_next=function(E){switch(p){case 1:case 2:case 3:var T=3;break;default:T=p}var z=p;p=T;try{return E()}finally{p=z}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(E,T){switch(E){case 1:case 2:case 3:case 4:case 5:break;default:E=3}var z=p;p=E;try{return T()}finally{p=z}},e.unstable_scheduleCallback=function(E,T,z){var W=e.unstable_now();switch(typeof z=="object"&&z!==null?(z=z.delay,z=typeof z=="number"&&0<z?W+z:W):z=W,E){case 1:var X=-1;break;case 2:X=250;break;case 5:X=1073741823;break;case 4:X=1e4;break;default:X=5e3}return X=z+X,E={id:h++,callback:T,priorityLevel:E,startTime:z,expirationTime:X,sortIndex:-1},z>W?(E.sortIndex=z,n(c,E),t(a)===null&&E===t(c)&&(k?(d(P),P=-1):k=!0,gl(g,z-W))):(E.sortIndex=X,n(a,E),w||y||(w=!0,hl(S))),E},e.unstable_shouldYield=_e,e.unstable_wrapCallback=function(E){var T=p;return function(){var z=p;p=T;try{return E.apply(this,arguments)}finally{p=z}}}})(la);ra.exports=la;var Tc=ra.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zc=Nt,ge=Tc;function m(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var ia=new Set,Lt={};function Nn(e,n){Zn(e,n),Zn(e+"Capture",n)}function Zn(e,n){for(Lt[e]=n,e=0;e<n.length;e++)ia.add(n[e])}var We=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Yl=Object.prototype.hasOwnProperty,Nc=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Oo={},Bo={};function Lc(e){return Yl.call(Bo,e)?!0:Yl.call(Oo,e)?!1:Nc.test(e)?Bo[e]=!0:(Oo[e]=!0,!1)}function Mc(e,n,t,r){if(t!==null&&t.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return r?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Ic(e,n,t,r){if(n===null||typeof n>"u"||Mc(e,n,t,r))return!0;if(r)return!1;if(t!==null)switch(t.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function se(e,n,t,r,l,i,o){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=r,this.attributeNamespace=l,this.mustUseProperty=t,this.propertyName=e,this.type=n,this.sanitizeURL=i,this.removeEmptyString=o}var b={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){b[e]=new se(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];b[n]=new se(n,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){b[e]=new se(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){b[e]=new se(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){b[e]=new se(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){b[e]=new se(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){b[e]=new se(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){b[e]=new se(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){b[e]=new se(e,5,!1,e.toLowerCase(),null,!1,!1)});var Vi=/[\-:]([a-z])/g;function Wi(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(Vi,Wi);b[n]=new se(n,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(Vi,Wi);b[n]=new se(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(Vi,Wi);b[n]=new se(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){b[e]=new se(e,1,!1,e.toLowerCase(),null,!1,!1)});b.xlinkHref=new se("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){b[e]=new se(e,1,!1,e.toLowerCase(),null,!0,!0)});function $i(e,n,t,r){var l=b.hasOwnProperty(n)?b[n]:null;(l!==null?l.type!==0:r||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(Ic(n,t,l,r)&&(t=null),r||l===null?Lc(n)&&(t===null?e.removeAttribute(n):e.setAttribute(n,""+t)):l.mustUseProperty?e[l.propertyName]=t===null?l.type===3?!1:"":t:(n=l.attributeName,r=l.attributeNamespace,t===null?e.removeAttribute(n):(l=l.type,t=l===3||l===4&&t===!0?"":""+t,r?e.setAttributeNS(r,n,t):e.setAttribute(n,t))))}var Ke=zc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,nr=Symbol.for("react.element"),In=Symbol.for("react.portal"),Dn=Symbol.for("react.fragment"),Qi=Symbol.for("react.strict_mode"),Kl=Symbol.for("react.profiler"),oa=Symbol.for("react.provider"),sa=Symbol.for("react.context"),Yi=Symbol.for("react.forward_ref"),Xl=Symbol.for("react.suspense"),Gl=Symbol.for("react.suspense_list"),Ki=Symbol.for("react.memo"),Ge=Symbol.for("react.lazy"),aa=Symbol.for("react.offscreen"),Uo=Symbol.iterator;function at(e){return e===null||typeof e!="object"?null:(e=Uo&&e[Uo]||e["@@iterator"],typeof e=="function"?e:null)}var A=Object.assign,wl;function gt(e){if(wl===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);wl=n&&n[1]||""}return`
`+wl+e}var kl=!1;function xl(e,n){if(!e||kl)return"";kl=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(c){var r=c}Reflect.construct(e,[],n)}else{try{n.call()}catch(c){r=c}e.call(n.prototype)}else{try{throw Error()}catch(c){r=c}e()}}catch(c){if(c&&r&&typeof c.stack=="string"){for(var l=c.stack.split(`
`),i=r.stack.split(`
`),o=l.length-1,s=i.length-1;1<=o&&0<=s&&l[o]!==i[s];)s--;for(;1<=o&&0<=s;o--,s--)if(l[o]!==i[s]){if(o!==1||s!==1)do if(o--,s--,0>s||l[o]!==i[s]){var a=`
`+l[o].replace(" at new "," at ");return e.displayName&&a.includes("<anonymous>")&&(a=a.replace("<anonymous>",e.displayName)),a}while(1<=o&&0<=s);break}}}finally{kl=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?gt(e):""}function Dc(e){switch(e.tag){case 5:return gt(e.type);case 16:return gt("Lazy");case 13:return gt("Suspense");case 19:return gt("SuspenseList");case 0:case 2:case 15:return e=xl(e.type,!1),e;case 11:return e=xl(e.type.render,!1),e;case 1:return e=xl(e.type,!0),e;default:return""}}function Zl(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Dn:return"Fragment";case In:return"Portal";case Kl:return"Profiler";case Qi:return"StrictMode";case Xl:return"Suspense";case Gl:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case sa:return(e.displayName||"Context")+".Consumer";case oa:return(e._context.displayName||"Context")+".Provider";case Yi:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ki:return n=e.displayName||null,n!==null?n:Zl(e.type)||"Memo";case Ge:n=e._payload,e=e._init;try{return Zl(e(n))}catch{}}return null}function jc(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Zl(n);case 8:return n===Qi?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function cn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ua(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Rc(e){var n=ua(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),r=""+e[n];if(!e.hasOwnProperty(n)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var l=t.get,i=t.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return l.call(this)},set:function(o){r=""+o,i.call(this,o)}}),Object.defineProperty(e,n,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function tr(e){e._valueTracker||(e._valueTracker=Rc(e))}function ca(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),r="";return e&&(r=ua(e)?e.checked?"true":"false":e.value),e=r,e!==t?(n.setValue(e),!0):!1}function Nr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Jl(e,n){var t=n.checked;return A({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function Ao(e,n){var t=n.defaultValue==null?"":n.defaultValue,r=n.checked!=null?n.checked:n.defaultChecked;t=cn(n.value!=null?n.value:t),e._wrapperState={initialChecked:r,initialValue:t,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function da(e,n){n=n.checked,n!=null&&$i(e,"checked",n,!1)}function ql(e,n){da(e,n);var t=cn(n.value),r=n.type;if(t!=null)r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?bl(e,n.type,t):n.hasOwnProperty("defaultValue")&&bl(e,n.type,cn(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function Ho(e,n,t){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var r=n.type;if(!(r!=="submit"&&r!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,t||n===e.value||(e.value=n),e.defaultValue=n}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function bl(e,n,t){(n!=="number"||Nr(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var mt=Array.isArray;function $n(e,n,t,r){if(e=e.options,n){n={};for(var l=0;l<t.length;l++)n["$"+t[l]]=!0;for(t=0;t<e.length;t++)l=n.hasOwnProperty("$"+e[t].value),e[t].selected!==l&&(e[t].selected=l),l&&r&&(e[t].defaultSelected=!0)}else{for(t=""+cn(t),n=null,l=0;l<e.length;l++){if(e[l].value===t){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}n!==null||e[l].disabled||(n=e[l])}n!==null&&(n.selected=!0)}}function ei(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(m(91));return A({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Vo(e,n){var t=n.value;if(t==null){if(t=n.children,n=n.defaultValue,t!=null){if(n!=null)throw Error(m(92));if(mt(t)){if(1<t.length)throw Error(m(93));t=t[0]}n=t}n==null&&(n=""),t=n}e._wrapperState={initialValue:cn(t)}}function fa(e,n){var t=cn(n.value),r=cn(n.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),n.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),r!=null&&(e.defaultValue=""+r)}function Wo(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function pa(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ni(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?pa(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var rr,va=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,t,r,l){MSApp.execUnsafeLocalFunction(function(){return e(n,t,r,l)})}:e}(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(rr=rr||document.createElement("div"),rr.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=rr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function Mt(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var kt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Fc=["Webkit","ms","Moz","O"];Object.keys(kt).forEach(function(e){Fc.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),kt[n]=kt[e]})});function ha(e,n,t){return n==null||typeof n=="boolean"||n===""?"":t||typeof n!="number"||n===0||kt.hasOwnProperty(e)&&kt[e]?(""+n).trim():n+"px"}function ga(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var r=t.indexOf("--")===0,l=ha(t,n[t],r);t==="float"&&(t="cssFloat"),r?e.setProperty(t,l):e[t]=l}}var Oc=A({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ti(e,n){if(n){if(Oc[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(m(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(m(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(m(61))}if(n.style!=null&&typeof n.style!="object")throw Error(m(62))}}function ri(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var li=null;function Xi(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ii=null,Qn=null,Yn=null;function $o(e){if(e=Zt(e)){if(typeof ii!="function")throw Error(m(280));var n=e.stateNode;n&&(n=ll(n),ii(e.stateNode,e.type,n))}}function ma(e){Qn?Yn?Yn.push(e):Yn=[e]:Qn=e}function ya(){if(Qn){var e=Qn,n=Yn;if(Yn=Qn=null,$o(e),n)for(e=0;e<n.length;e++)$o(n[e])}}function wa(e,n){return e(n)}function ka(){}var Sl=!1;function xa(e,n,t){if(Sl)return e(n,t);Sl=!0;try{return wa(e,n,t)}finally{Sl=!1,(Qn!==null||Yn!==null)&&(ka(),ya())}}function It(e,n){var t=e.stateNode;if(t===null)return null;var r=ll(t);if(r===null)return null;t=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(m(231,n,typeof t));return t}var oi=!1;if(We)try{var ut={};Object.defineProperty(ut,"passive",{get:function(){oi=!0}}),window.addEventListener("test",ut,ut),window.removeEventListener("test",ut,ut)}catch{oi=!1}function Bc(e,n,t,r,l,i,o,s,a){var c=Array.prototype.slice.call(arguments,3);try{n.apply(t,c)}catch(h){this.onError(h)}}var xt=!1,Lr=null,Mr=!1,si=null,Uc={onError:function(e){xt=!0,Lr=e}};function Ac(e,n,t,r,l,i,o,s,a){xt=!1,Lr=null,Bc.apply(Uc,arguments)}function Hc(e,n,t,r,l,i,o,s,a){if(Ac.apply(this,arguments),xt){if(xt){var c=Lr;xt=!1,Lr=null}else throw Error(m(198));Mr||(Mr=!0,si=c)}}function Ln(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,n.flags&4098&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}function Sa(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function Qo(e){if(Ln(e)!==e)throw Error(m(188))}function Vc(e){var n=e.alternate;if(!n){if(n=Ln(e),n===null)throw Error(m(188));return n!==e?null:e}for(var t=e,r=n;;){var l=t.return;if(l===null)break;var i=l.alternate;if(i===null){if(r=l.return,r!==null){t=r;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===t)return Qo(l),e;if(i===r)return Qo(l),n;i=i.sibling}throw Error(m(188))}if(t.return!==r.return)t=l,r=i;else{for(var o=!1,s=l.child;s;){if(s===t){o=!0,t=l,r=i;break}if(s===r){o=!0,r=l,t=i;break}s=s.sibling}if(!o){for(s=i.child;s;){if(s===t){o=!0,t=i,r=l;break}if(s===r){o=!0,r=i,t=l;break}s=s.sibling}if(!o)throw Error(m(189))}}if(t.alternate!==r)throw Error(m(190))}if(t.tag!==3)throw Error(m(188));return t.stateNode.current===t?e:n}function Ea(e){return e=Vc(e),e!==null?Ca(e):null}function Ca(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=Ca(e);if(n!==null)return n;e=e.sibling}return null}var _a=ge.unstable_scheduleCallback,Yo=ge.unstable_cancelCallback,Wc=ge.unstable_shouldYield,$c=ge.unstable_requestPaint,$=ge.unstable_now,Qc=ge.unstable_getCurrentPriorityLevel,Gi=ge.unstable_ImmediatePriority,Pa=ge.unstable_UserBlockingPriority,Ir=ge.unstable_NormalPriority,Yc=ge.unstable_LowPriority,Ta=ge.unstable_IdlePriority,el=null,Fe=null;function Kc(e){if(Fe&&typeof Fe.onCommitFiberRoot=="function")try{Fe.onCommitFiberRoot(el,e,void 0,(e.current.flags&128)===128)}catch{}}var Le=Math.clz32?Math.clz32:Zc,Xc=Math.log,Gc=Math.LN2;function Zc(e){return e>>>=0,e===0?32:31-(Xc(e)/Gc|0)|0}var lr=64,ir=4194304;function yt(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Dr(e,n){var t=e.pendingLanes;if(t===0)return 0;var r=0,l=e.suspendedLanes,i=e.pingedLanes,o=t&268435455;if(o!==0){var s=o&~l;s!==0?r=yt(s):(i&=o,i!==0&&(r=yt(i)))}else o=t&~l,o!==0?r=yt(o):i!==0&&(r=yt(i));if(r===0)return 0;if(n!==0&&n!==r&&!(n&l)&&(l=r&-r,i=n&-n,l>=i||l===16&&(i&4194240)!==0))return n;if(r&4&&(r|=t&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=r;0<n;)t=31-Le(n),l=1<<t,r|=e[t],n&=~l;return r}function Jc(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function qc(e,n){for(var t=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes;0<i;){var o=31-Le(i),s=1<<o,a=l[o];a===-1?(!(s&t)||s&r)&&(l[o]=Jc(s,n)):a<=n&&(e.expiredLanes|=s),i&=~s}}function ai(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function za(){var e=lr;return lr<<=1,!(lr&4194240)&&(lr=64),e}function El(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function Xt(e,n,t){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-Le(n),e[n]=t}function bc(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var l=31-Le(t),i=1<<l;n[l]=0,r[l]=-1,e[l]=-1,t&=~i}}function Zi(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var r=31-Le(t),l=1<<r;l&n|e[r]&n&&(e[r]|=n),t&=~l}}var I=0;function Na(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var La,Ji,Ma,Ia,Da,ui=!1,or=[],nn=null,tn=null,rn=null,Dt=new Map,jt=new Map,Je=[],ed="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ko(e,n){switch(e){case"focusin":case"focusout":nn=null;break;case"dragenter":case"dragleave":tn=null;break;case"mouseover":case"mouseout":rn=null;break;case"pointerover":case"pointerout":Dt.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":jt.delete(n.pointerId)}}function ct(e,n,t,r,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:n,domEventName:t,eventSystemFlags:r,nativeEvent:i,targetContainers:[l]},n!==null&&(n=Zt(n),n!==null&&Ji(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),e)}function nd(e,n,t,r,l){switch(n){case"focusin":return nn=ct(nn,e,n,t,r,l),!0;case"dragenter":return tn=ct(tn,e,n,t,r,l),!0;case"mouseover":return rn=ct(rn,e,n,t,r,l),!0;case"pointerover":var i=l.pointerId;return Dt.set(i,ct(Dt.get(i)||null,e,n,t,r,l)),!0;case"gotpointercapture":return i=l.pointerId,jt.set(i,ct(jt.get(i)||null,e,n,t,r,l)),!0}return!1}function ja(e){var n=wn(e.target);if(n!==null){var t=Ln(n);if(t!==null){if(n=t.tag,n===13){if(n=Sa(t),n!==null){e.blockedOn=n,Da(e.priority,function(){Ma(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function wr(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=ci(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);li=r,t.target.dispatchEvent(r),li=null}else return n=Zt(t),n!==null&&Ji(n),e.blockedOn=t,!1;n.shift()}return!0}function Xo(e,n,t){wr(e)&&t.delete(n)}function td(){ui=!1,nn!==null&&wr(nn)&&(nn=null),tn!==null&&wr(tn)&&(tn=null),rn!==null&&wr(rn)&&(rn=null),Dt.forEach(Xo),jt.forEach(Xo)}function dt(e,n){e.blockedOn===n&&(e.blockedOn=null,ui||(ui=!0,ge.unstable_scheduleCallback(ge.unstable_NormalPriority,td)))}function Rt(e){function n(l){return dt(l,e)}if(0<or.length){dt(or[0],e);for(var t=1;t<or.length;t++){var r=or[t];r.blockedOn===e&&(r.blockedOn=null)}}for(nn!==null&&dt(nn,e),tn!==null&&dt(tn,e),rn!==null&&dt(rn,e),Dt.forEach(n),jt.forEach(n),t=0;t<Je.length;t++)r=Je[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<Je.length&&(t=Je[0],t.blockedOn===null);)ja(t),t.blockedOn===null&&Je.shift()}var Kn=Ke.ReactCurrentBatchConfig,jr=!0;function rd(e,n,t,r){var l=I,i=Kn.transition;Kn.transition=null;try{I=1,qi(e,n,t,r)}finally{I=l,Kn.transition=i}}function ld(e,n,t,r){var l=I,i=Kn.transition;Kn.transition=null;try{I=4,qi(e,n,t,r)}finally{I=l,Kn.transition=i}}function qi(e,n,t,r){if(jr){var l=ci(e,n,t,r);if(l===null)Dl(e,n,r,Rr,t),Ko(e,r);else if(nd(l,e,n,t,r))r.stopPropagation();else if(Ko(e,r),n&4&&-1<ed.indexOf(e)){for(;l!==null;){var i=Zt(l);if(i!==null&&La(i),i=ci(e,n,t,r),i===null&&Dl(e,n,r,Rr,t),i===l)break;l=i}l!==null&&r.stopPropagation()}else Dl(e,n,r,null,t)}}var Rr=null;function ci(e,n,t,r){if(Rr=null,e=Xi(r),e=wn(e),e!==null)if(n=Ln(e),n===null)e=null;else if(t=n.tag,t===13){if(e=Sa(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return Rr=e,null}function Ra(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Qc()){case Gi:return 1;case Pa:return 4;case Ir:case Yc:return 16;case Ta:return 536870912;default:return 16}default:return 16}}var be=null,bi=null,kr=null;function Fa(){if(kr)return kr;var e,n=bi,t=n.length,r,l="value"in be?be.value:be.textContent,i=l.length;for(e=0;e<t&&n[e]===l[e];e++);var o=t-e;for(r=1;r<=o&&n[t-r]===l[i-r];r++);return kr=l.slice(e,1<r?1-r:void 0)}function xr(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function sr(){return!0}function Go(){return!1}function ye(e){function n(t,r,l,i,o){this._reactName=t,this._targetInst=l,this.type=r,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(t=e[s],this[s]=t?t(i):i[s]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?sr:Go,this.isPropagationStopped=Go,this}return A(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=sr)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=sr)},persist:function(){},isPersistent:sr}),n}var lt={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},eo=ye(lt),Gt=A({},lt,{view:0,detail:0}),id=ye(Gt),Cl,_l,ft,nl=A({},Gt,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:no,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ft&&(ft&&e.type==="mousemove"?(Cl=e.screenX-ft.screenX,_l=e.screenY-ft.screenY):_l=Cl=0,ft=e),Cl)},movementY:function(e){return"movementY"in e?e.movementY:_l}}),Zo=ye(nl),od=A({},nl,{dataTransfer:0}),sd=ye(od),ad=A({},Gt,{relatedTarget:0}),Pl=ye(ad),ud=A({},lt,{animationName:0,elapsedTime:0,pseudoElement:0}),cd=ye(ud),dd=A({},lt,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),fd=ye(dd),pd=A({},lt,{data:0}),Jo=ye(pd),vd={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},hd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},gd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function md(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=gd[e])?!!n[e]:!1}function no(){return md}var yd=A({},Gt,{key:function(e){if(e.key){var n=vd[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=xr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?hd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:no,charCode:function(e){return e.type==="keypress"?xr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?xr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),wd=ye(yd),kd=A({},nl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),qo=ye(kd),xd=A({},Gt,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:no}),Sd=ye(xd),Ed=A({},lt,{propertyName:0,elapsedTime:0,pseudoElement:0}),Cd=ye(Ed),_d=A({},nl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Pd=ye(_d),Td=[9,13,27,32],to=We&&"CompositionEvent"in window,St=null;We&&"documentMode"in document&&(St=document.documentMode);var zd=We&&"TextEvent"in window&&!St,Oa=We&&(!to||St&&8<St&&11>=St),bo=" ",es=!1;function Ba(e,n){switch(e){case"keyup":return Td.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ua(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var jn=!1;function Nd(e,n){switch(e){case"compositionend":return Ua(n);case"keypress":return n.which!==32?null:(es=!0,bo);case"textInput":return e=n.data,e===bo&&es?null:e;default:return null}}function Ld(e,n){if(jn)return e==="compositionend"||!to&&Ba(e,n)?(e=Fa(),kr=bi=be=null,jn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Oa&&n.locale!=="ko"?null:n.data;default:return null}}var Md={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ns(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Md[e.type]:n==="textarea"}function Aa(e,n,t,r){ma(r),n=Fr(n,"onChange"),0<n.length&&(t=new eo("onChange","change",null,t,r),e.push({event:t,listeners:n}))}var Et=null,Ft=null;function Id(e){Ja(e,0)}function tl(e){var n=On(e);if(ca(n))return e}function Dd(e,n){if(e==="change")return n}var Ha=!1;if(We){var Tl;if(We){var zl="oninput"in document;if(!zl){var ts=document.createElement("div");ts.setAttribute("oninput","return;"),zl=typeof ts.oninput=="function"}Tl=zl}else Tl=!1;Ha=Tl&&(!document.documentMode||9<document.documentMode)}function rs(){Et&&(Et.detachEvent("onpropertychange",Va),Ft=Et=null)}function Va(e){if(e.propertyName==="value"&&tl(Ft)){var n=[];Aa(n,Ft,e,Xi(e)),xa(Id,n)}}function jd(e,n,t){e==="focusin"?(rs(),Et=n,Ft=t,Et.attachEvent("onpropertychange",Va)):e==="focusout"&&rs()}function Rd(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return tl(Ft)}function Fd(e,n){if(e==="click")return tl(n)}function Od(e,n){if(e==="input"||e==="change")return tl(n)}function Bd(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Ie=typeof Object.is=="function"?Object.is:Bd;function Ot(e,n){if(Ie(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var l=t[r];if(!Yl.call(n,l)||!Ie(e[l],n[l]))return!1}return!0}function ls(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function is(e,n){var t=ls(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=n&&r>=n)return{node:t,offset:n-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=ls(t)}}function Wa(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Wa(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function $a(){for(var e=window,n=Nr();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=Nr(e.document)}return n}function ro(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function Ud(e){var n=$a(),t=e.focusedElem,r=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&Wa(t.ownerDocument.documentElement,t)){if(r!==null&&ro(t)){if(n=r.start,e=r.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var l=t.textContent.length,i=Math.min(r.start,l);r=r.end===void 0?i:Math.min(r.end,l),!e.extend&&i>r&&(l=r,r=i,i=l),l=is(t,i);var o=is(t,r);l&&o&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(n=n.createRange(),n.setStart(l.node,l.offset),e.removeAllRanges(),i>r?(e.addRange(n),e.extend(o.node,o.offset)):(n.setEnd(o.node,o.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Ad=We&&"documentMode"in document&&11>=document.documentMode,Rn=null,di=null,Ct=null,fi=!1;function os(e,n,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;fi||Rn==null||Rn!==Nr(r)||(r=Rn,"selectionStart"in r&&ro(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Ct&&Ot(Ct,r)||(Ct=r,r=Fr(di,"onSelect"),0<r.length&&(n=new eo("onSelect","select",null,n,t),e.push({event:n,listeners:r}),n.target=Rn)))}function ar(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var Fn={animationend:ar("Animation","AnimationEnd"),animationiteration:ar("Animation","AnimationIteration"),animationstart:ar("Animation","AnimationStart"),transitionend:ar("Transition","TransitionEnd")},Nl={},Qa={};We&&(Qa=document.createElement("div").style,"AnimationEvent"in window||(delete Fn.animationend.animation,delete Fn.animationiteration.animation,delete Fn.animationstart.animation),"TransitionEvent"in window||delete Fn.transitionend.transition);function rl(e){if(Nl[e])return Nl[e];if(!Fn[e])return e;var n=Fn[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in Qa)return Nl[e]=n[t];return e}var Ya=rl("animationend"),Ka=rl("animationiteration"),Xa=rl("animationstart"),Ga=rl("transitionend"),Za=new Map,ss="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function fn(e,n){Za.set(e,n),Nn(n,[e])}for(var Ll=0;Ll<ss.length;Ll++){var Ml=ss[Ll],Hd=Ml.toLowerCase(),Vd=Ml[0].toUpperCase()+Ml.slice(1);fn(Hd,"on"+Vd)}fn(Ya,"onAnimationEnd");fn(Ka,"onAnimationIteration");fn(Xa,"onAnimationStart");fn("dblclick","onDoubleClick");fn("focusin","onFocus");fn("focusout","onBlur");fn(Ga,"onTransitionEnd");Zn("onMouseEnter",["mouseout","mouseover"]);Zn("onMouseLeave",["mouseout","mouseover"]);Zn("onPointerEnter",["pointerout","pointerover"]);Zn("onPointerLeave",["pointerout","pointerover"]);Nn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Nn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Nn("onBeforeInput",["compositionend","keypress","textInput","paste"]);Nn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Nn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Nn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var wt="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Wd=new Set("cancel close invalid load scroll toggle".split(" ").concat(wt));function as(e,n,t){var r=e.type||"unknown-event";e.currentTarget=t,Hc(r,n,void 0,e),e.currentTarget=null}function Ja(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],l=r.event;r=r.listeners;e:{var i=void 0;if(n)for(var o=r.length-1;0<=o;o--){var s=r[o],a=s.instance,c=s.currentTarget;if(s=s.listener,a!==i&&l.isPropagationStopped())break e;as(l,s,c),i=a}else for(o=0;o<r.length;o++){if(s=r[o],a=s.instance,c=s.currentTarget,s=s.listener,a!==i&&l.isPropagationStopped())break e;as(l,s,c),i=a}}}if(Mr)throw e=si,Mr=!1,si=null,e}function j(e,n){var t=n[mi];t===void 0&&(t=n[mi]=new Set);var r=e+"__bubble";t.has(r)||(qa(n,e,2,!1),t.add(r))}function Il(e,n,t){var r=0;n&&(r|=4),qa(t,e,r,n)}var ur="_reactListening"+Math.random().toString(36).slice(2);function Bt(e){if(!e[ur]){e[ur]=!0,ia.forEach(function(t){t!=="selectionchange"&&(Wd.has(t)||Il(t,!1,e),Il(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[ur]||(n[ur]=!0,Il("selectionchange",!1,n))}}function qa(e,n,t,r){switch(Ra(n)){case 1:var l=rd;break;case 4:l=ld;break;default:l=qi}t=l.bind(null,n,t,e),l=void 0,!oi||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(n,t,{capture:!0,passive:l}):e.addEventListener(n,t,!0):l!==void 0?e.addEventListener(n,t,{passive:l}):e.addEventListener(n,t,!1)}function Dl(e,n,t,r,l){var i=r;if(!(n&1)&&!(n&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===l||s.nodeType===8&&s.parentNode===l)break;if(o===4)for(o=r.return;o!==null;){var a=o.tag;if((a===3||a===4)&&(a=o.stateNode.containerInfo,a===l||a.nodeType===8&&a.parentNode===l))return;o=o.return}for(;s!==null;){if(o=wn(s),o===null)return;if(a=o.tag,a===5||a===6){r=i=o;continue e}s=s.parentNode}}r=r.return}xa(function(){var c=i,h=Xi(t),v=[];e:{var p=Za.get(e);if(p!==void 0){var y=eo,w=e;switch(e){case"keypress":if(xr(t)===0)break e;case"keydown":case"keyup":y=wd;break;case"focusin":w="focus",y=Pl;break;case"focusout":w="blur",y=Pl;break;case"beforeblur":case"afterblur":y=Pl;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":y=Zo;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":y=sd;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":y=Sd;break;case Ya:case Ka:case Xa:y=cd;break;case Ga:y=Cd;break;case"scroll":y=id;break;case"wheel":y=Pd;break;case"copy":case"cut":case"paste":y=fd;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":y=qo}var k=(n&4)!==0,F=!k&&e==="scroll",d=k?p!==null?p+"Capture":null:p;k=[];for(var u=c,f;u!==null;){f=u;var g=f.stateNode;if(f.tag===5&&g!==null&&(f=g,d!==null&&(g=It(u,d),g!=null&&k.push(Ut(u,g,f)))),F)break;u=u.return}0<k.length&&(p=new y(p,w,null,t,h),v.push({event:p,listeners:k}))}}if(!(n&7)){e:{if(p=e==="mouseover"||e==="pointerover",y=e==="mouseout"||e==="pointerout",p&&t!==li&&(w=t.relatedTarget||t.fromElement)&&(wn(w)||w[$e]))break e;if((y||p)&&(p=h.window===h?h:(p=h.ownerDocument)?p.defaultView||p.parentWindow:window,y?(w=t.relatedTarget||t.toElement,y=c,w=w?wn(w):null,w!==null&&(F=Ln(w),w!==F||w.tag!==5&&w.tag!==6)&&(w=null)):(y=null,w=c),y!==w)){if(k=Zo,g="onMouseLeave",d="onMouseEnter",u="mouse",(e==="pointerout"||e==="pointerover")&&(k=qo,g="onPointerLeave",d="onPointerEnter",u="pointer"),F=y==null?p:On(y),f=w==null?p:On(w),p=new k(g,u+"leave",y,t,h),p.target=F,p.relatedTarget=f,g=null,wn(h)===c&&(k=new k(d,u+"enter",w,t,h),k.target=f,k.relatedTarget=F,g=k),F=g,y&&w)n:{for(k=y,d=w,u=0,f=k;f;f=Mn(f))u++;for(f=0,g=d;g;g=Mn(g))f++;for(;0<u-f;)k=Mn(k),u--;for(;0<f-u;)d=Mn(d),f--;for(;u--;){if(k===d||d!==null&&k===d.alternate)break n;k=Mn(k),d=Mn(d)}k=null}else k=null;y!==null&&us(v,p,y,k,!1),w!==null&&F!==null&&us(v,F,w,k,!0)}}e:{if(p=c?On(c):window,y=p.nodeName&&p.nodeName.toLowerCase(),y==="select"||y==="input"&&p.type==="file")var S=Dd;else if(ns(p))if(Ha)S=Od;else{S=Rd;var C=jd}else(y=p.nodeName)&&y.toLowerCase()==="input"&&(p.type==="checkbox"||p.type==="radio")&&(S=Fd);if(S&&(S=S(e,c))){Aa(v,S,t,h);break e}C&&C(e,p,c),e==="focusout"&&(C=p._wrapperState)&&C.controlled&&p.type==="number"&&bl(p,"number",p.value)}switch(C=c?On(c):window,e){case"focusin":(ns(C)||C.contentEditable==="true")&&(Rn=C,di=c,Ct=null);break;case"focusout":Ct=di=Rn=null;break;case"mousedown":fi=!0;break;case"contextmenu":case"mouseup":case"dragend":fi=!1,os(v,t,h);break;case"selectionchange":if(Ad)break;case"keydown":case"keyup":os(v,t,h)}var _;if(to)e:{switch(e){case"compositionstart":var P="onCompositionStart";break e;case"compositionend":P="onCompositionEnd";break e;case"compositionupdate":P="onCompositionUpdate";break e}P=void 0}else jn?Ba(e,t)&&(P="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(P="onCompositionStart");P&&(Oa&&t.locale!=="ko"&&(jn||P!=="onCompositionStart"?P==="onCompositionEnd"&&jn&&(_=Fa()):(be=h,bi="value"in be?be.value:be.textContent,jn=!0)),C=Fr(c,P),0<C.length&&(P=new Jo(P,e,null,t,h),v.push({event:P,listeners:C}),_?P.data=_:(_=Ua(t),_!==null&&(P.data=_)))),(_=zd?Nd(e,t):Ld(e,t))&&(c=Fr(c,"onBeforeInput"),0<c.length&&(h=new Jo("onBeforeInput","beforeinput",null,t,h),v.push({event:h,listeners:c}),h.data=_))}Ja(v,n)})}function Ut(e,n,t){return{instance:e,listener:n,currentTarget:t}}function Fr(e,n){for(var t=n+"Capture",r=[];e!==null;){var l=e,i=l.stateNode;l.tag===5&&i!==null&&(l=i,i=It(e,t),i!=null&&r.unshift(Ut(e,i,l)),i=It(e,n),i!=null&&r.push(Ut(e,i,l))),e=e.return}return r}function Mn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function us(e,n,t,r,l){for(var i=n._reactName,o=[];t!==null&&t!==r;){var s=t,a=s.alternate,c=s.stateNode;if(a!==null&&a===r)break;s.tag===5&&c!==null&&(s=c,l?(a=It(t,i),a!=null&&o.unshift(Ut(t,a,s))):l||(a=It(t,i),a!=null&&o.push(Ut(t,a,s)))),t=t.return}o.length!==0&&e.push({event:n,listeners:o})}var $d=/\r\n?/g,Qd=/\u0000|\uFFFD/g;function cs(e){return(typeof e=="string"?e:""+e).replace($d,`
`).replace(Qd,"")}function cr(e,n,t){if(n=cs(n),cs(e)!==n&&t)throw Error(m(425))}function Or(){}var pi=null,vi=null;function hi(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var gi=typeof setTimeout=="function"?setTimeout:void 0,Yd=typeof clearTimeout=="function"?clearTimeout:void 0,ds=typeof Promise=="function"?Promise:void 0,Kd=typeof queueMicrotask=="function"?queueMicrotask:typeof ds<"u"?function(e){return ds.resolve(null).then(e).catch(Xd)}:gi;function Xd(e){setTimeout(function(){throw e})}function jl(e,n){var t=n,r=0;do{var l=t.nextSibling;if(e.removeChild(t),l&&l.nodeType===8)if(t=l.data,t==="/$"){if(r===0){e.removeChild(l),Rt(n);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=l}while(t);Rt(n)}function ln(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function fs(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(n===0)return e;n--}else t==="/$"&&n++}e=e.previousSibling}return null}var it=Math.random().toString(36).slice(2),Re="__reactFiber$"+it,At="__reactProps$"+it,$e="__reactContainer$"+it,mi="__reactEvents$"+it,Gd="__reactListeners$"+it,Zd="__reactHandles$"+it;function wn(e){var n=e[Re];if(n)return n;for(var t=e.parentNode;t;){if(n=t[$e]||t[Re]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=fs(e);e!==null;){if(t=e[Re])return t;e=fs(e)}return n}e=t,t=e.parentNode}return null}function Zt(e){return e=e[Re]||e[$e],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function On(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(m(33))}function ll(e){return e[At]||null}var yi=[],Bn=-1;function pn(e){return{current:e}}function R(e){0>Bn||(e.current=yi[Bn],yi[Bn]=null,Bn--)}function D(e,n){Bn++,yi[Bn]=e.current,e.current=n}var dn={},re=pn(dn),ce=pn(!1),Cn=dn;function Jn(e,n){var t=e.type.contextTypes;if(!t)return dn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===n)return r.__reactInternalMemoizedMaskedChildContext;var l={},i;for(i in t)l[i]=n[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=l),l}function de(e){return e=e.childContextTypes,e!=null}function Br(){R(ce),R(re)}function ps(e,n,t){if(re.current!==dn)throw Error(m(168));D(re,n),D(ce,t)}function ba(e,n,t){var r=e.stateNode;if(n=n.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var l in r)if(!(l in n))throw Error(m(108,jc(e)||"Unknown",l));return A({},t,r)}function Ur(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||dn,Cn=re.current,D(re,e),D(ce,ce.current),!0}function vs(e,n,t){var r=e.stateNode;if(!r)throw Error(m(169));t?(e=ba(e,n,Cn),r.__reactInternalMemoizedMergedChildContext=e,R(ce),R(re),D(re,e)):R(ce),D(ce,t)}var Ue=null,il=!1,Rl=!1;function eu(e){Ue===null?Ue=[e]:Ue.push(e)}function Jd(e){il=!0,eu(e)}function vn(){if(!Rl&&Ue!==null){Rl=!0;var e=0,n=I;try{var t=Ue;for(I=1;e<t.length;e++){var r=t[e];do r=r(!0);while(r!==null)}Ue=null,il=!1}catch(l){throw Ue!==null&&(Ue=Ue.slice(e+1)),_a(Gi,vn),l}finally{I=n,Rl=!1}}return null}var Un=[],An=0,Ar=null,Hr=0,we=[],ke=0,_n=null,Ae=1,He="";function mn(e,n){Un[An++]=Hr,Un[An++]=Ar,Ar=e,Hr=n}function nu(e,n,t){we[ke++]=Ae,we[ke++]=He,we[ke++]=_n,_n=e;var r=Ae;e=He;var l=32-Le(r)-1;r&=~(1<<l),t+=1;var i=32-Le(n)+l;if(30<i){var o=l-l%5;i=(r&(1<<o)-1).toString(32),r>>=o,l-=o,Ae=1<<32-Le(n)+l|t<<l|r,He=i+e}else Ae=1<<i|t<<l|r,He=e}function lo(e){e.return!==null&&(mn(e,1),nu(e,1,0))}function io(e){for(;e===Ar;)Ar=Un[--An],Un[An]=null,Hr=Un[--An],Un[An]=null;for(;e===_n;)_n=we[--ke],we[ke]=null,He=we[--ke],we[ke]=null,Ae=we[--ke],we[ke]=null}var he=null,ve=null,O=!1,Ne=null;function tu(e,n){var t=xe(5,null,null,0);t.elementType="DELETED",t.stateNode=n,t.return=e,n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)}function hs(e,n){switch(e.tag){case 5:var t=e.type;return n=n.nodeType!==1||t.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,he=e,ve=ln(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,he=e,ve=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(t=_n!==null?{id:Ae,overflow:He}:null,e.memoizedState={dehydrated:n,treeContext:t,retryLane:1073741824},t=xe(18,null,null,0),t.stateNode=n,t.return=e,e.child=t,he=e,ve=null,!0):!1;default:return!1}}function wi(e){return(e.mode&1)!==0&&(e.flags&128)===0}function ki(e){if(O){var n=ve;if(n){var t=n;if(!hs(e,n)){if(wi(e))throw Error(m(418));n=ln(t.nextSibling);var r=he;n&&hs(e,n)?tu(r,t):(e.flags=e.flags&-4097|2,O=!1,he=e)}}else{if(wi(e))throw Error(m(418));e.flags=e.flags&-4097|2,O=!1,he=e}}}function gs(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;he=e}function dr(e){if(e!==he)return!1;if(!O)return gs(e),O=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!hi(e.type,e.memoizedProps)),n&&(n=ve)){if(wi(e))throw ru(),Error(m(418));for(;n;)tu(e,n),n=ln(n.nextSibling)}if(gs(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(m(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(n===0){ve=ln(e.nextSibling);break e}n--}else t!=="$"&&t!=="$!"&&t!=="$?"||n++}e=e.nextSibling}ve=null}}else ve=he?ln(e.stateNode.nextSibling):null;return!0}function ru(){for(var e=ve;e;)e=ln(e.nextSibling)}function qn(){ve=he=null,O=!1}function oo(e){Ne===null?Ne=[e]:Ne.push(e)}var qd=Ke.ReactCurrentBatchConfig;function pt(e,n,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(m(309));var r=t.stateNode}if(!r)throw Error(m(147,e));var l=r,i=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===i?n.ref:(n=function(o){var s=l.refs;o===null?delete s[i]:s[i]=o},n._stringRef=i,n)}if(typeof e!="string")throw Error(m(284));if(!t._owner)throw Error(m(290,e))}return e}function fr(e,n){throw e=Object.prototype.toString.call(n),Error(m(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function ms(e){var n=e._init;return n(e._payload)}function lu(e){function n(d,u){if(e){var f=d.deletions;f===null?(d.deletions=[u],d.flags|=16):f.push(u)}}function t(d,u){if(!e)return null;for(;u!==null;)n(d,u),u=u.sibling;return null}function r(d,u){for(d=new Map;u!==null;)u.key!==null?d.set(u.key,u):d.set(u.index,u),u=u.sibling;return d}function l(d,u){return d=un(d,u),d.index=0,d.sibling=null,d}function i(d,u,f){return d.index=f,e?(f=d.alternate,f!==null?(f=f.index,f<u?(d.flags|=2,u):f):(d.flags|=2,u)):(d.flags|=1048576,u)}function o(d){return e&&d.alternate===null&&(d.flags|=2),d}function s(d,u,f,g){return u===null||u.tag!==6?(u=Vl(f,d.mode,g),u.return=d,u):(u=l(u,f),u.return=d,u)}function a(d,u,f,g){var S=f.type;return S===Dn?h(d,u,f.props.children,g,f.key):u!==null&&(u.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===Ge&&ms(S)===u.type)?(g=l(u,f.props),g.ref=pt(d,u,f),g.return=d,g):(g=zr(f.type,f.key,f.props,null,d.mode,g),g.ref=pt(d,u,f),g.return=d,g)}function c(d,u,f,g){return u===null||u.tag!==4||u.stateNode.containerInfo!==f.containerInfo||u.stateNode.implementation!==f.implementation?(u=Wl(f,d.mode,g),u.return=d,u):(u=l(u,f.children||[]),u.return=d,u)}function h(d,u,f,g,S){return u===null||u.tag!==7?(u=En(f,d.mode,g,S),u.return=d,u):(u=l(u,f),u.return=d,u)}function v(d,u,f){if(typeof u=="string"&&u!==""||typeof u=="number")return u=Vl(""+u,d.mode,f),u.return=d,u;if(typeof u=="object"&&u!==null){switch(u.$$typeof){case nr:return f=zr(u.type,u.key,u.props,null,d.mode,f),f.ref=pt(d,null,u),f.return=d,f;case In:return u=Wl(u,d.mode,f),u.return=d,u;case Ge:var g=u._init;return v(d,g(u._payload),f)}if(mt(u)||at(u))return u=En(u,d.mode,f,null),u.return=d,u;fr(d,u)}return null}function p(d,u,f,g){var S=u!==null?u.key:null;if(typeof f=="string"&&f!==""||typeof f=="number")return S!==null?null:s(d,u,""+f,g);if(typeof f=="object"&&f!==null){switch(f.$$typeof){case nr:return f.key===S?a(d,u,f,g):null;case In:return f.key===S?c(d,u,f,g):null;case Ge:return S=f._init,p(d,u,S(f._payload),g)}if(mt(f)||at(f))return S!==null?null:h(d,u,f,g,null);fr(d,f)}return null}function y(d,u,f,g,S){if(typeof g=="string"&&g!==""||typeof g=="number")return d=d.get(f)||null,s(u,d,""+g,S);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case nr:return d=d.get(g.key===null?f:g.key)||null,a(u,d,g,S);case In:return d=d.get(g.key===null?f:g.key)||null,c(u,d,g,S);case Ge:var C=g._init;return y(d,u,f,C(g._payload),S)}if(mt(g)||at(g))return d=d.get(f)||null,h(u,d,g,S,null);fr(u,g)}return null}function w(d,u,f,g){for(var S=null,C=null,_=u,P=u=0,V=null;_!==null&&P<f.length;P++){_.index>P?(V=_,_=null):V=_.sibling;var L=p(d,_,f[P],g);if(L===null){_===null&&(_=V);break}e&&_&&L.alternate===null&&n(d,_),u=i(L,u,P),C===null?S=L:C.sibling=L,C=L,_=V}if(P===f.length)return t(d,_),O&&mn(d,P),S;if(_===null){for(;P<f.length;P++)_=v(d,f[P],g),_!==null&&(u=i(_,u,P),C===null?S=_:C.sibling=_,C=_);return O&&mn(d,P),S}for(_=r(d,_);P<f.length;P++)V=y(_,d,P,f[P],g),V!==null&&(e&&V.alternate!==null&&_.delete(V.key===null?P:V.key),u=i(V,u,P),C===null?S=V:C.sibling=V,C=V);return e&&_.forEach(function(_e){return n(d,_e)}),O&&mn(d,P),S}function k(d,u,f,g){var S=at(f);if(typeof S!="function")throw Error(m(150));if(f=S.call(f),f==null)throw Error(m(151));for(var C=S=null,_=u,P=u=0,V=null,L=f.next();_!==null&&!L.done;P++,L=f.next()){_.index>P?(V=_,_=null):V=_.sibling;var _e=p(d,_,L.value,g);if(_e===null){_===null&&(_=V);break}e&&_&&_e.alternate===null&&n(d,_),u=i(_e,u,P),C===null?S=_e:C.sibling=_e,C=_e,_=V}if(L.done)return t(d,_),O&&mn(d,P),S;if(_===null){for(;!L.done;P++,L=f.next())L=v(d,L.value,g),L!==null&&(u=i(L,u,P),C===null?S=L:C.sibling=L,C=L);return O&&mn(d,P),S}for(_=r(d,_);!L.done;P++,L=f.next())L=y(_,d,P,L.value,g),L!==null&&(e&&L.alternate!==null&&_.delete(L.key===null?P:L.key),u=i(L,u,P),C===null?S=L:C.sibling=L,C=L);return e&&_.forEach(function(ot){return n(d,ot)}),O&&mn(d,P),S}function F(d,u,f,g){if(typeof f=="object"&&f!==null&&f.type===Dn&&f.key===null&&(f=f.props.children),typeof f=="object"&&f!==null){switch(f.$$typeof){case nr:e:{for(var S=f.key,C=u;C!==null;){if(C.key===S){if(S=f.type,S===Dn){if(C.tag===7){t(d,C.sibling),u=l(C,f.props.children),u.return=d,d=u;break e}}else if(C.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===Ge&&ms(S)===C.type){t(d,C.sibling),u=l(C,f.props),u.ref=pt(d,C,f),u.return=d,d=u;break e}t(d,C);break}else n(d,C);C=C.sibling}f.type===Dn?(u=En(f.props.children,d.mode,g,f.key),u.return=d,d=u):(g=zr(f.type,f.key,f.props,null,d.mode,g),g.ref=pt(d,u,f),g.return=d,d=g)}return o(d);case In:e:{for(C=f.key;u!==null;){if(u.key===C)if(u.tag===4&&u.stateNode.containerInfo===f.containerInfo&&u.stateNode.implementation===f.implementation){t(d,u.sibling),u=l(u,f.children||[]),u.return=d,d=u;break e}else{t(d,u);break}else n(d,u);u=u.sibling}u=Wl(f,d.mode,g),u.return=d,d=u}return o(d);case Ge:return C=f._init,F(d,u,C(f._payload),g)}if(mt(f))return w(d,u,f,g);if(at(f))return k(d,u,f,g);fr(d,f)}return typeof f=="string"&&f!==""||typeof f=="number"?(f=""+f,u!==null&&u.tag===6?(t(d,u.sibling),u=l(u,f),u.return=d,d=u):(t(d,u),u=Vl(f,d.mode,g),u.return=d,d=u),o(d)):t(d,u)}return F}var bn=lu(!0),iu=lu(!1),Vr=pn(null),Wr=null,Hn=null,so=null;function ao(){so=Hn=Wr=null}function uo(e){var n=Vr.current;R(Vr),e._currentValue=n}function xi(e,n,t){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===t)break;e=e.return}}function Xn(e,n){Wr=e,so=Hn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&n&&(ue=!0),e.firstContext=null)}function Ee(e){var n=e._currentValue;if(so!==e)if(e={context:e,memoizedValue:n,next:null},Hn===null){if(Wr===null)throw Error(m(308));Hn=e,Wr.dependencies={lanes:0,firstContext:e}}else Hn=Hn.next=e;return n}var kn=null;function co(e){kn===null?kn=[e]:kn.push(e)}function ou(e,n,t,r){var l=n.interleaved;return l===null?(t.next=t,co(n)):(t.next=l.next,l.next=t),n.interleaved=t,Qe(e,r)}function Qe(e,n){e.lanes|=n;var t=e.alternate;for(t!==null&&(t.lanes|=n),t=e,e=e.return;e!==null;)e.childLanes|=n,t=e.alternate,t!==null&&(t.childLanes|=n),t=e,e=e.return;return t.tag===3?t.stateNode:null}var Ze=!1;function fo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function su(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Ve(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function on(e,n,t){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,M&2){var l=r.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),r.pending=n,Qe(e,t)}return l=r.interleaved,l===null?(n.next=n,co(r)):(n.next=l.next,l.next=n),r.interleaved=n,Qe(e,t)}function Sr(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194240)!==0)){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Zi(e,t)}}function ys(e,n){var t=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var l=null,i=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};i===null?l=i=o:i=i.next=o,t=t.next}while(t!==null);i===null?l=i=n:i=i.next=n}else l=i=n;t={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}function $r(e,n,t,r){var l=e.updateQueue;Ze=!1;var i=l.firstBaseUpdate,o=l.lastBaseUpdate,s=l.shared.pending;if(s!==null){l.shared.pending=null;var a=s,c=a.next;a.next=null,o===null?i=c:o.next=c,o=a;var h=e.alternate;h!==null&&(h=h.updateQueue,s=h.lastBaseUpdate,s!==o&&(s===null?h.firstBaseUpdate=c:s.next=c,h.lastBaseUpdate=a))}if(i!==null){var v=l.baseState;o=0,h=c=a=null,s=i;do{var p=s.lane,y=s.eventTime;if((r&p)===p){h!==null&&(h=h.next={eventTime:y,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var w=e,k=s;switch(p=n,y=t,k.tag){case 1:if(w=k.payload,typeof w=="function"){v=w.call(y,v,p);break e}v=w;break e;case 3:w.flags=w.flags&-65537|128;case 0:if(w=k.payload,p=typeof w=="function"?w.call(y,v,p):w,p==null)break e;v=A({},v,p);break e;case 2:Ze=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,p=l.effects,p===null?l.effects=[s]:p.push(s))}else y={eventTime:y,lane:p,tag:s.tag,payload:s.payload,callback:s.callback,next:null},h===null?(c=h=y,a=v):h=h.next=y,o|=p;if(s=s.next,s===null){if(s=l.shared.pending,s===null)break;p=s,s=p.next,p.next=null,l.lastBaseUpdate=p,l.shared.pending=null}}while(!0);if(h===null&&(a=v),l.baseState=a,l.firstBaseUpdate=c,l.lastBaseUpdate=h,n=l.shared.interleaved,n!==null){l=n;do o|=l.lane,l=l.next;while(l!==n)}else i===null&&(l.shared.lanes=0);Tn|=o,e.lanes=o,e.memoizedState=v}}function ws(e,n,t){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var r=e[n],l=r.callback;if(l!==null){if(r.callback=null,r=t,typeof l!="function")throw Error(m(191,l));l.call(r)}}}var Jt={},Oe=pn(Jt),Ht=pn(Jt),Vt=pn(Jt);function xn(e){if(e===Jt)throw Error(m(174));return e}function po(e,n){switch(D(Vt,n),D(Ht,e),D(Oe,Jt),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:ni(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=ni(n,e)}R(Oe),D(Oe,n)}function et(){R(Oe),R(Ht),R(Vt)}function au(e){xn(Vt.current);var n=xn(Oe.current),t=ni(n,e.type);n!==t&&(D(Ht,e),D(Oe,t))}function vo(e){Ht.current===e&&(R(Oe),R(Ht))}var B=pn(0);function Qr(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Fl=[];function ho(){for(var e=0;e<Fl.length;e++)Fl[e]._workInProgressVersionPrimary=null;Fl.length=0}var Er=Ke.ReactCurrentDispatcher,Ol=Ke.ReactCurrentBatchConfig,Pn=0,U=null,Y=null,G=null,Yr=!1,_t=!1,Wt=0,bd=0;function ee(){throw Error(m(321))}function go(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!Ie(e[t],n[t]))return!1;return!0}function mo(e,n,t,r,l,i){if(Pn=i,U=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Er.current=e===null||e.memoizedState===null?rf:lf,e=t(r,l),_t){i=0;do{if(_t=!1,Wt=0,25<=i)throw Error(m(301));i+=1,G=Y=null,n.updateQueue=null,Er.current=of,e=t(r,l)}while(_t)}if(Er.current=Kr,n=Y!==null&&Y.next!==null,Pn=0,G=Y=U=null,Yr=!1,n)throw Error(m(300));return e}function yo(){var e=Wt!==0;return Wt=0,e}function je(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return G===null?U.memoizedState=G=e:G=G.next=e,G}function Ce(){if(Y===null){var e=U.alternate;e=e!==null?e.memoizedState:null}else e=Y.next;var n=G===null?U.memoizedState:G.next;if(n!==null)G=n,Y=e;else{if(e===null)throw Error(m(310));Y=e,e={memoizedState:Y.memoizedState,baseState:Y.baseState,baseQueue:Y.baseQueue,queue:Y.queue,next:null},G===null?U.memoizedState=G=e:G=G.next=e}return G}function $t(e,n){return typeof n=="function"?n(e):n}function Bl(e){var n=Ce(),t=n.queue;if(t===null)throw Error(m(311));t.lastRenderedReducer=e;var r=Y,l=r.baseQueue,i=t.pending;if(i!==null){if(l!==null){var o=l.next;l.next=i.next,i.next=o}r.baseQueue=l=i,t.pending=null}if(l!==null){i=l.next,r=r.baseState;var s=o=null,a=null,c=i;do{var h=c.lane;if((Pn&h)===h)a!==null&&(a=a.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),r=c.hasEagerState?c.eagerState:e(r,c.action);else{var v={lane:h,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};a===null?(s=a=v,o=r):a=a.next=v,U.lanes|=h,Tn|=h}c=c.next}while(c!==null&&c!==i);a===null?o=r:a.next=s,Ie(r,n.memoizedState)||(ue=!0),n.memoizedState=r,n.baseState=o,n.baseQueue=a,t.lastRenderedState=r}if(e=t.interleaved,e!==null){l=e;do i=l.lane,U.lanes|=i,Tn|=i,l=l.next;while(l!==e)}else l===null&&(t.lanes=0);return[n.memoizedState,t.dispatch]}function Ul(e){var n=Ce(),t=n.queue;if(t===null)throw Error(m(311));t.lastRenderedReducer=e;var r=t.dispatch,l=t.pending,i=n.memoizedState;if(l!==null){t.pending=null;var o=l=l.next;do i=e(i,o.action),o=o.next;while(o!==l);Ie(i,n.memoizedState)||(ue=!0),n.memoizedState=i,n.baseQueue===null&&(n.baseState=i),t.lastRenderedState=i}return[i,r]}function uu(){}function cu(e,n){var t=U,r=Ce(),l=n(),i=!Ie(r.memoizedState,l);if(i&&(r.memoizedState=l,ue=!0),r=r.queue,wo(pu.bind(null,t,r,e),[e]),r.getSnapshot!==n||i||G!==null&&G.memoizedState.tag&1){if(t.flags|=2048,Qt(9,fu.bind(null,t,r,l,n),void 0,null),Z===null)throw Error(m(349));Pn&30||du(t,n,l)}return l}function du(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=U.updateQueue,n===null?(n={lastEffect:null,stores:null},U.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function fu(e,n,t,r){n.value=t,n.getSnapshot=r,vu(n)&&hu(e)}function pu(e,n,t){return t(function(){vu(n)&&hu(e)})}function vu(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!Ie(e,t)}catch{return!0}}function hu(e){var n=Qe(e,1);n!==null&&Me(n,e,1,-1)}function ks(e){var n=je();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:$t,lastRenderedState:e},n.queue=e,e=e.dispatch=tf.bind(null,U,e),[n.memoizedState,e]}function Qt(e,n,t,r){return e={tag:e,create:n,destroy:t,deps:r,next:null},n=U.updateQueue,n===null?(n={lastEffect:null,stores:null},U.updateQueue=n,n.lastEffect=e.next=e):(t=n.lastEffect,t===null?n.lastEffect=e.next=e:(r=t.next,t.next=e,e.next=r,n.lastEffect=e)),e}function gu(){return Ce().memoizedState}function Cr(e,n,t,r){var l=je();U.flags|=e,l.memoizedState=Qt(1|n,t,void 0,r===void 0?null:r)}function ol(e,n,t,r){var l=Ce();r=r===void 0?null:r;var i=void 0;if(Y!==null){var o=Y.memoizedState;if(i=o.destroy,r!==null&&go(r,o.deps)){l.memoizedState=Qt(n,t,i,r);return}}U.flags|=e,l.memoizedState=Qt(1|n,t,i,r)}function xs(e,n){return Cr(8390656,8,e,n)}function wo(e,n){return ol(2048,8,e,n)}function mu(e,n){return ol(4,2,e,n)}function yu(e,n){return ol(4,4,e,n)}function wu(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function ku(e,n,t){return t=t!=null?t.concat([e]):null,ol(4,4,wu.bind(null,n,e),t)}function ko(){}function xu(e,n){var t=Ce();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&go(n,r[1])?r[0]:(t.memoizedState=[e,n],e)}function Su(e,n){var t=Ce();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&go(n,r[1])?r[0]:(e=e(),t.memoizedState=[e,n],e)}function Eu(e,n,t){return Pn&21?(Ie(t,n)||(t=za(),U.lanes|=t,Tn|=t,e.baseState=!0),n):(e.baseState&&(e.baseState=!1,ue=!0),e.memoizedState=t)}function ef(e,n){var t=I;I=t!==0&&4>t?t:4,e(!0);var r=Ol.transition;Ol.transition={};try{e(!1),n()}finally{I=t,Ol.transition=r}}function Cu(){return Ce().memoizedState}function nf(e,n,t){var r=an(e);if(t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null},_u(e))Pu(n,t);else if(t=ou(e,n,t,r),t!==null){var l=ie();Me(t,e,r,l),Tu(t,n,r)}}function tf(e,n,t){var r=an(e),l={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(_u(e))Pu(n,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=n.lastRenderedReducer,i!==null))try{var o=n.lastRenderedState,s=i(o,t);if(l.hasEagerState=!0,l.eagerState=s,Ie(s,o)){var a=n.interleaved;a===null?(l.next=l,co(n)):(l.next=a.next,a.next=l),n.interleaved=l;return}}catch{}finally{}t=ou(e,n,l,r),t!==null&&(l=ie(),Me(t,e,r,l),Tu(t,n,r))}}function _u(e){var n=e.alternate;return e===U||n!==null&&n===U}function Pu(e,n){_t=Yr=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function Tu(e,n,t){if(t&4194240){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Zi(e,t)}}var Kr={readContext:Ee,useCallback:ee,useContext:ee,useEffect:ee,useImperativeHandle:ee,useInsertionEffect:ee,useLayoutEffect:ee,useMemo:ee,useReducer:ee,useRef:ee,useState:ee,useDebugValue:ee,useDeferredValue:ee,useTransition:ee,useMutableSource:ee,useSyncExternalStore:ee,useId:ee,unstable_isNewReconciler:!1},rf={readContext:Ee,useCallback:function(e,n){return je().memoizedState=[e,n===void 0?null:n],e},useContext:Ee,useEffect:xs,useImperativeHandle:function(e,n,t){return t=t!=null?t.concat([e]):null,Cr(4194308,4,wu.bind(null,n,e),t)},useLayoutEffect:function(e,n){return Cr(4194308,4,e,n)},useInsertionEffect:function(e,n){return Cr(4,2,e,n)},useMemo:function(e,n){var t=je();return n=n===void 0?null:n,e=e(),t.memoizedState=[e,n],e},useReducer:function(e,n,t){var r=je();return n=t!==void 0?t(n):n,r.memoizedState=r.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},r.queue=e,e=e.dispatch=nf.bind(null,U,e),[r.memoizedState,e]},useRef:function(e){var n=je();return e={current:e},n.memoizedState=e},useState:ks,useDebugValue:ko,useDeferredValue:function(e){return je().memoizedState=e},useTransition:function(){var e=ks(!1),n=e[0];return e=ef.bind(null,e[1]),je().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,t){var r=U,l=je();if(O){if(t===void 0)throw Error(m(407));t=t()}else{if(t=n(),Z===null)throw Error(m(349));Pn&30||du(r,n,t)}l.memoizedState=t;var i={value:t,getSnapshot:n};return l.queue=i,xs(pu.bind(null,r,i,e),[e]),r.flags|=2048,Qt(9,fu.bind(null,r,i,t,n),void 0,null),t},useId:function(){var e=je(),n=Z.identifierPrefix;if(O){var t=He,r=Ae;t=(r&~(1<<32-Le(r)-1)).toString(32)+t,n=":"+n+"R"+t,t=Wt++,0<t&&(n+="H"+t.toString(32)),n+=":"}else t=bd++,n=":"+n+"r"+t.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},lf={readContext:Ee,useCallback:xu,useContext:Ee,useEffect:wo,useImperativeHandle:ku,useInsertionEffect:mu,useLayoutEffect:yu,useMemo:Su,useReducer:Bl,useRef:gu,useState:function(){return Bl($t)},useDebugValue:ko,useDeferredValue:function(e){var n=Ce();return Eu(n,Y.memoizedState,e)},useTransition:function(){var e=Bl($t)[0],n=Ce().memoizedState;return[e,n]},useMutableSource:uu,useSyncExternalStore:cu,useId:Cu,unstable_isNewReconciler:!1},of={readContext:Ee,useCallback:xu,useContext:Ee,useEffect:wo,useImperativeHandle:ku,useInsertionEffect:mu,useLayoutEffect:yu,useMemo:Su,useReducer:Ul,useRef:gu,useState:function(){return Ul($t)},useDebugValue:ko,useDeferredValue:function(e){var n=Ce();return Y===null?n.memoizedState=e:Eu(n,Y.memoizedState,e)},useTransition:function(){var e=Ul($t)[0],n=Ce().memoizedState;return[e,n]},useMutableSource:uu,useSyncExternalStore:cu,useId:Cu,unstable_isNewReconciler:!1};function Te(e,n){if(e&&e.defaultProps){n=A({},n),e=e.defaultProps;for(var t in e)n[t]===void 0&&(n[t]=e[t]);return n}return n}function Si(e,n,t,r){n=e.memoizedState,t=t(r,n),t=t==null?n:A({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var sl={isMounted:function(e){return(e=e._reactInternals)?Ln(e)===e:!1},enqueueSetState:function(e,n,t){e=e._reactInternals;var r=ie(),l=an(e),i=Ve(r,l);i.payload=n,t!=null&&(i.callback=t),n=on(e,i,l),n!==null&&(Me(n,e,l,r),Sr(n,e,l))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var r=ie(),l=an(e),i=Ve(r,l);i.tag=1,i.payload=n,t!=null&&(i.callback=t),n=on(e,i,l),n!==null&&(Me(n,e,l,r),Sr(n,e,l))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=ie(),r=an(e),l=Ve(t,r);l.tag=2,n!=null&&(l.callback=n),n=on(e,l,r),n!==null&&(Me(n,e,r,t),Sr(n,e,r))}};function Ss(e,n,t,r,l,i,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,o):n.prototype&&n.prototype.isPureReactComponent?!Ot(t,r)||!Ot(l,i):!0}function zu(e,n,t){var r=!1,l=dn,i=n.contextType;return typeof i=="object"&&i!==null?i=Ee(i):(l=de(n)?Cn:re.current,r=n.contextTypes,i=(r=r!=null)?Jn(e,l):dn),n=new n(t,i),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=sl,e.stateNode=n,n._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=i),n}function Es(e,n,t,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,r),n.state!==e&&sl.enqueueReplaceState(n,n.state,null)}function Ei(e,n,t,r){var l=e.stateNode;l.props=t,l.state=e.memoizedState,l.refs={},fo(e);var i=n.contextType;typeof i=="object"&&i!==null?l.context=Ee(i):(i=de(n)?Cn:re.current,l.context=Jn(e,i)),l.state=e.memoizedState,i=n.getDerivedStateFromProps,typeof i=="function"&&(Si(e,n,i,t),l.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(n=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),n!==l.state&&sl.enqueueReplaceState(l,l.state,null),$r(e,t,l,r),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function nt(e,n){try{var t="",r=n;do t+=Dc(r),r=r.return;while(r);var l=t}catch(i){l=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:n,stack:l,digest:null}}function Al(e,n,t){return{value:e,source:null,stack:t??null,digest:n??null}}function Ci(e,n){try{console.error(n.value)}catch(t){setTimeout(function(){throw t})}}var sf=typeof WeakMap=="function"?WeakMap:Map;function Nu(e,n,t){t=Ve(-1,t),t.tag=3,t.payload={element:null};var r=n.value;return t.callback=function(){Gr||(Gr=!0,ji=r),Ci(e,n)},t}function Lu(e,n,t){t=Ve(-1,t),t.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var l=n.value;t.payload=function(){return r(l)},t.callback=function(){Ci(e,n)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(t.callback=function(){Ci(e,n),typeof r!="function"&&(sn===null?sn=new Set([this]):sn.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})}),t}function Cs(e,n,t){var r=e.pingCache;if(r===null){r=e.pingCache=new sf;var l=new Set;r.set(n,l)}else l=r.get(n),l===void 0&&(l=new Set,r.set(n,l));l.has(t)||(l.add(t),e=xf.bind(null,e,n,t),n.then(e,e))}function _s(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function Ps(e,n,t,r,l){return e.mode&1?(e.flags|=65536,e.lanes=l,e):(e===n?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(n=Ve(-1,1),n.tag=2,on(t,n,1))),t.lanes|=1),e)}var af=Ke.ReactCurrentOwner,ue=!1;function le(e,n,t,r){n.child=e===null?iu(n,null,t,r):bn(n,e.child,t,r)}function Ts(e,n,t,r,l){t=t.render;var i=n.ref;return Xn(n,l),r=mo(e,n,t,r,i,l),t=yo(),e!==null&&!ue?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~l,Ye(e,n,l)):(O&&t&&lo(n),n.flags|=1,le(e,n,r,l),n.child)}function zs(e,n,t,r,l){if(e===null){var i=t.type;return typeof i=="function"&&!zo(i)&&i.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(n.tag=15,n.type=i,Mu(e,n,i,r,l)):(e=zr(t.type,null,r,n,n.mode,l),e.ref=n.ref,e.return=n,n.child=e)}if(i=e.child,!(e.lanes&l)){var o=i.memoizedProps;if(t=t.compare,t=t!==null?t:Ot,t(o,r)&&e.ref===n.ref)return Ye(e,n,l)}return n.flags|=1,e=un(i,r),e.ref=n.ref,e.return=n,n.child=e}function Mu(e,n,t,r,l){if(e!==null){var i=e.memoizedProps;if(Ot(i,r)&&e.ref===n.ref)if(ue=!1,n.pendingProps=r=i,(e.lanes&l)!==0)e.flags&131072&&(ue=!0);else return n.lanes=e.lanes,Ye(e,n,l)}return _i(e,n,t,r,l)}function Iu(e,n,t){var r=n.pendingProps,l=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(n.mode&1))n.memoizedState={baseLanes:0,cachePool:null,transitions:null},D(Wn,pe),pe|=t;else{if(!(t&1073741824))return e=i!==null?i.baseLanes|t:t,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,D(Wn,pe),pe|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:t,D(Wn,pe),pe|=r}else i!==null?(r=i.baseLanes|t,n.memoizedState=null):r=t,D(Wn,pe),pe|=r;return le(e,n,l,t),n.child}function Du(e,n){var t=n.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(n.flags|=512,n.flags|=2097152)}function _i(e,n,t,r,l){var i=de(t)?Cn:re.current;return i=Jn(n,i),Xn(n,l),t=mo(e,n,t,r,i,l),r=yo(),e!==null&&!ue?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~l,Ye(e,n,l)):(O&&r&&lo(n),n.flags|=1,le(e,n,t,l),n.child)}function Ns(e,n,t,r,l){if(de(t)){var i=!0;Ur(n)}else i=!1;if(Xn(n,l),n.stateNode===null)_r(e,n),zu(n,t,r),Ei(n,t,r,l),r=!0;else if(e===null){var o=n.stateNode,s=n.memoizedProps;o.props=s;var a=o.context,c=t.contextType;typeof c=="object"&&c!==null?c=Ee(c):(c=de(t)?Cn:re.current,c=Jn(n,c));var h=t.getDerivedStateFromProps,v=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";v||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(s!==r||a!==c)&&Es(n,o,r,c),Ze=!1;var p=n.memoizedState;o.state=p,$r(n,r,o,l),a=n.memoizedState,s!==r||p!==a||ce.current||Ze?(typeof h=="function"&&(Si(n,t,h,r),a=n.memoizedState),(s=Ze||Ss(n,t,s,r,p,a,c))?(v||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(n.flags|=4194308)):(typeof o.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=a),o.props=r,o.state=a,o.context=c,r=s):(typeof o.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{o=n.stateNode,su(e,n),s=n.memoizedProps,c=n.type===n.elementType?s:Te(n.type,s),o.props=c,v=n.pendingProps,p=o.context,a=t.contextType,typeof a=="object"&&a!==null?a=Ee(a):(a=de(t)?Cn:re.current,a=Jn(n,a));var y=t.getDerivedStateFromProps;(h=typeof y=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(s!==v||p!==a)&&Es(n,o,r,a),Ze=!1,p=n.memoizedState,o.state=p,$r(n,r,o,l);var w=n.memoizedState;s!==v||p!==w||ce.current||Ze?(typeof y=="function"&&(Si(n,t,y,r),w=n.memoizedState),(c=Ze||Ss(n,t,c,r,p,w,a)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,w,a),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,w,a)),typeof o.componentDidUpdate=="function"&&(n.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof o.componentDidUpdate!="function"||s===e.memoizedProps&&p===e.memoizedState||(n.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&p===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=w),o.props=r,o.state=w,o.context=a,r=c):(typeof o.componentDidUpdate!="function"||s===e.memoizedProps&&p===e.memoizedState||(n.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&p===e.memoizedState||(n.flags|=1024),r=!1)}return Pi(e,n,t,r,i,l)}function Pi(e,n,t,r,l,i){Du(e,n);var o=(n.flags&128)!==0;if(!r&&!o)return l&&vs(n,t,!1),Ye(e,n,i);r=n.stateNode,af.current=n;var s=o&&typeof t.getDerivedStateFromError!="function"?null:r.render();return n.flags|=1,e!==null&&o?(n.child=bn(n,e.child,null,i),n.child=bn(n,null,s,i)):le(e,n,s,i),n.memoizedState=r.state,l&&vs(n,t,!0),n.child}function ju(e){var n=e.stateNode;n.pendingContext?ps(e,n.pendingContext,n.pendingContext!==n.context):n.context&&ps(e,n.context,!1),po(e,n.containerInfo)}function Ls(e,n,t,r,l){return qn(),oo(l),n.flags|=256,le(e,n,t,r),n.child}var Ti={dehydrated:null,treeContext:null,retryLane:0};function zi(e){return{baseLanes:e,cachePool:null,transitions:null}}function Ru(e,n,t){var r=n.pendingProps,l=B.current,i=!1,o=(n.flags&128)!==0,s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:(l&2)!==0),s?(i=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),D(B,l&1),e===null)return ki(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(n.mode&1?e.data==="$!"?n.lanes=8:n.lanes=1073741824:n.lanes=1,null):(o=r.children,e=r.fallback,i?(r=n.mode,i=n.child,o={mode:"hidden",children:o},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=o):i=cl(o,r,0,null),e=En(e,r,t,null),i.return=n,e.return=n,i.sibling=e,n.child=i,n.child.memoizedState=zi(t),n.memoizedState=Ti,e):xo(n,o));if(l=e.memoizedState,l!==null&&(s=l.dehydrated,s!==null))return uf(e,n,o,r,s,l,t);if(i){i=r.fallback,o=n.mode,l=e.child,s=l.sibling;var a={mode:"hidden",children:r.children};return!(o&1)&&n.child!==l?(r=n.child,r.childLanes=0,r.pendingProps=a,n.deletions=null):(r=un(l,a),r.subtreeFlags=l.subtreeFlags&14680064),s!==null?i=un(s,i):(i=En(i,o,t,null),i.flags|=2),i.return=n,r.return=n,r.sibling=i,n.child=r,r=i,i=n.child,o=e.child.memoizedState,o=o===null?zi(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},i.memoizedState=o,i.childLanes=e.childLanes&~t,n.memoizedState=Ti,r}return i=e.child,e=i.sibling,r=un(i,{mode:"visible",children:r.children}),!(n.mode&1)&&(r.lanes=t),r.return=n,r.sibling=null,e!==null&&(t=n.deletions,t===null?(n.deletions=[e],n.flags|=16):t.push(e)),n.child=r,n.memoizedState=null,r}function xo(e,n){return n=cl({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function pr(e,n,t,r){return r!==null&&oo(r),bn(n,e.child,null,t),e=xo(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function uf(e,n,t,r,l,i,o){if(t)return n.flags&256?(n.flags&=-257,r=Al(Error(m(422))),pr(e,n,o,r)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(i=r.fallback,l=n.mode,r=cl({mode:"visible",children:r.children},l,0,null),i=En(i,l,o,null),i.flags|=2,r.return=n,i.return=n,r.sibling=i,n.child=r,n.mode&1&&bn(n,e.child,null,o),n.child.memoizedState=zi(o),n.memoizedState=Ti,i);if(!(n.mode&1))return pr(e,n,o,null);if(l.data==="$!"){if(r=l.nextSibling&&l.nextSibling.dataset,r)var s=r.dgst;return r=s,i=Error(m(419)),r=Al(i,r,void 0),pr(e,n,o,r)}if(s=(o&e.childLanes)!==0,ue||s){if(r=Z,r!==null){switch(o&-o){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=l&(r.suspendedLanes|o)?0:l,l!==0&&l!==i.retryLane&&(i.retryLane=l,Qe(e,l),Me(r,e,l,-1))}return To(),r=Al(Error(m(421))),pr(e,n,o,r)}return l.data==="$?"?(n.flags|=128,n.child=e.child,n=Sf.bind(null,e),l._reactRetry=n,null):(e=i.treeContext,ve=ln(l.nextSibling),he=n,O=!0,Ne=null,e!==null&&(we[ke++]=Ae,we[ke++]=He,we[ke++]=_n,Ae=e.id,He=e.overflow,_n=n),n=xo(n,r.children),n.flags|=4096,n)}function Ms(e,n,t){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),xi(e.return,n,t)}function Hl(e,n,t,r,l){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:l}:(i.isBackwards=n,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=t,i.tailMode=l)}function Fu(e,n,t){var r=n.pendingProps,l=r.revealOrder,i=r.tail;if(le(e,n,r.children,t),r=B.current,r&2)r=r&1|2,n.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ms(e,t,n);else if(e.tag===19)Ms(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(D(B,r),!(n.mode&1))n.memoizedState=null;else switch(l){case"forwards":for(t=n.child,l=null;t!==null;)e=t.alternate,e!==null&&Qr(e)===null&&(l=t),t=t.sibling;t=l,t===null?(l=n.child,n.child=null):(l=t.sibling,t.sibling=null),Hl(n,!1,l,t,i);break;case"backwards":for(t=null,l=n.child,n.child=null;l!==null;){if(e=l.alternate,e!==null&&Qr(e)===null){n.child=l;break}e=l.sibling,l.sibling=t,t=l,l=e}Hl(n,!0,t,null,i);break;case"together":Hl(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function _r(e,n){!(n.mode&1)&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function Ye(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),Tn|=n.lanes,!(t&n.childLanes))return null;if(e!==null&&n.child!==e.child)throw Error(m(153));if(n.child!==null){for(e=n.child,t=un(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=un(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function cf(e,n,t){switch(n.tag){case 3:ju(n),qn();break;case 5:au(n);break;case 1:de(n.type)&&Ur(n);break;case 4:po(n,n.stateNode.containerInfo);break;case 10:var r=n.type._context,l=n.memoizedProps.value;D(Vr,r._currentValue),r._currentValue=l;break;case 13:if(r=n.memoizedState,r!==null)return r.dehydrated!==null?(D(B,B.current&1),n.flags|=128,null):t&n.child.childLanes?Ru(e,n,t):(D(B,B.current&1),e=Ye(e,n,t),e!==null?e.sibling:null);D(B,B.current&1);break;case 19:if(r=(t&n.childLanes)!==0,e.flags&128){if(r)return Fu(e,n,t);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),D(B,B.current),r)break;return null;case 22:case 23:return n.lanes=0,Iu(e,n,t)}return Ye(e,n,t)}var Ou,Ni,Bu,Uu;Ou=function(e,n){for(var t=n.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Ni=function(){};Bu=function(e,n,t,r){var l=e.memoizedProps;if(l!==r){e=n.stateNode,xn(Oe.current);var i=null;switch(t){case"input":l=Jl(e,l),r=Jl(e,r),i=[];break;case"select":l=A({},l,{value:void 0}),r=A({},r,{value:void 0}),i=[];break;case"textarea":l=ei(e,l),r=ei(e,r),i=[];break;default:typeof l.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Or)}ti(t,r);var o;t=null;for(c in l)if(!r.hasOwnProperty(c)&&l.hasOwnProperty(c)&&l[c]!=null)if(c==="style"){var s=l[c];for(o in s)s.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Lt.hasOwnProperty(c)?i||(i=[]):(i=i||[]).push(c,null));for(c in r){var a=r[c];if(s=l!=null?l[c]:void 0,r.hasOwnProperty(c)&&a!==s&&(a!=null||s!=null))if(c==="style")if(s){for(o in s)!s.hasOwnProperty(o)||a&&a.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in a)a.hasOwnProperty(o)&&s[o]!==a[o]&&(t||(t={}),t[o]=a[o])}else t||(i||(i=[]),i.push(c,t)),t=a;else c==="dangerouslySetInnerHTML"?(a=a?a.__html:void 0,s=s?s.__html:void 0,a!=null&&s!==a&&(i=i||[]).push(c,a)):c==="children"?typeof a!="string"&&typeof a!="number"||(i=i||[]).push(c,""+a):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Lt.hasOwnProperty(c)?(a!=null&&c==="onScroll"&&j("scroll",e),i||s===a||(i=[])):(i=i||[]).push(c,a))}t&&(i=i||[]).push("style",t);var c=i;(n.updateQueue=c)&&(n.flags|=4)}};Uu=function(e,n,t,r){t!==r&&(n.flags|=4)};function vt(e,n){if(!O)switch(e.tailMode){case"hidden":n=e.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function ne(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,r=0;if(n)for(var l=e.child;l!==null;)t|=l.lanes|l.childLanes,r|=l.subtreeFlags&14680064,r|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)t|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=t,n}function df(e,n,t){var r=n.pendingProps;switch(io(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ne(n),null;case 1:return de(n.type)&&Br(),ne(n),null;case 3:return r=n.stateNode,et(),R(ce),R(re),ho(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(dr(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,Ne!==null&&(Oi(Ne),Ne=null))),Ni(e,n),ne(n),null;case 5:vo(n);var l=xn(Vt.current);if(t=n.type,e!==null&&n.stateNode!=null)Bu(e,n,t,r,l),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!r){if(n.stateNode===null)throw Error(m(166));return ne(n),null}if(e=xn(Oe.current),dr(n)){r=n.stateNode,t=n.type;var i=n.memoizedProps;switch(r[Re]=n,r[At]=i,e=(n.mode&1)!==0,t){case"dialog":j("cancel",r),j("close",r);break;case"iframe":case"object":case"embed":j("load",r);break;case"video":case"audio":for(l=0;l<wt.length;l++)j(wt[l],r);break;case"source":j("error",r);break;case"img":case"image":case"link":j("error",r),j("load",r);break;case"details":j("toggle",r);break;case"input":Ao(r,i),j("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},j("invalid",r);break;case"textarea":Vo(r,i),j("invalid",r)}ti(t,i),l=null;for(var o in i)if(i.hasOwnProperty(o)){var s=i[o];o==="children"?typeof s=="string"?r.textContent!==s&&(i.suppressHydrationWarning!==!0&&cr(r.textContent,s,e),l=["children",s]):typeof s=="number"&&r.textContent!==""+s&&(i.suppressHydrationWarning!==!0&&cr(r.textContent,s,e),l=["children",""+s]):Lt.hasOwnProperty(o)&&s!=null&&o==="onScroll"&&j("scroll",r)}switch(t){case"input":tr(r),Ho(r,i,!0);break;case"textarea":tr(r),Wo(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=Or)}r=l,n.updateQueue=r,r!==null&&(n.flags|=4)}else{o=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=pa(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=o.createElement(t,{is:r.is}):(e=o.createElement(t),t==="select"&&(o=e,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):e=o.createElementNS(e,t),e[Re]=n,e[At]=r,Ou(e,n,!1,!1),n.stateNode=e;e:{switch(o=ri(t,r),t){case"dialog":j("cancel",e),j("close",e),l=r;break;case"iframe":case"object":case"embed":j("load",e),l=r;break;case"video":case"audio":for(l=0;l<wt.length;l++)j(wt[l],e);l=r;break;case"source":j("error",e),l=r;break;case"img":case"image":case"link":j("error",e),j("load",e),l=r;break;case"details":j("toggle",e),l=r;break;case"input":Ao(e,r),l=Jl(e,r),j("invalid",e);break;case"option":l=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},l=A({},r,{value:void 0}),j("invalid",e);break;case"textarea":Vo(e,r),l=ei(e,r),j("invalid",e);break;default:l=r}ti(t,l),s=l;for(i in s)if(s.hasOwnProperty(i)){var a=s[i];i==="style"?ga(e,a):i==="dangerouslySetInnerHTML"?(a=a?a.__html:void 0,a!=null&&va(e,a)):i==="children"?typeof a=="string"?(t!=="textarea"||a!=="")&&Mt(e,a):typeof a=="number"&&Mt(e,""+a):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(Lt.hasOwnProperty(i)?a!=null&&i==="onScroll"&&j("scroll",e):a!=null&&$i(e,i,a,o))}switch(t){case"input":tr(e),Ho(e,r,!1);break;case"textarea":tr(e),Wo(e);break;case"option":r.value!=null&&e.setAttribute("value",""+cn(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?$n(e,!!r.multiple,i,!1):r.defaultValue!=null&&$n(e,!!r.multiple,r.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=Or)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return ne(n),null;case 6:if(e&&n.stateNode!=null)Uu(e,n,e.memoizedProps,r);else{if(typeof r!="string"&&n.stateNode===null)throw Error(m(166));if(t=xn(Vt.current),xn(Oe.current),dr(n)){if(r=n.stateNode,t=n.memoizedProps,r[Re]=n,(i=r.nodeValue!==t)&&(e=he,e!==null))switch(e.tag){case 3:cr(r.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&cr(r.nodeValue,t,(e.mode&1)!==0)}i&&(n.flags|=4)}else r=(t.nodeType===9?t:t.ownerDocument).createTextNode(r),r[Re]=n,n.stateNode=r}return ne(n),null;case 13:if(R(B),r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(O&&ve!==null&&n.mode&1&&!(n.flags&128))ru(),qn(),n.flags|=98560,i=!1;else if(i=dr(n),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(m(318));if(i=n.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(m(317));i[Re]=n}else qn(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;ne(n),i=!1}else Ne!==null&&(Oi(Ne),Ne=null),i=!0;if(!i)return n.flags&65536?n:null}return n.flags&128?(n.lanes=t,n):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(n.child.flags|=8192,n.mode&1&&(e===null||B.current&1?K===0&&(K=3):To())),n.updateQueue!==null&&(n.flags|=4),ne(n),null);case 4:return et(),Ni(e,n),e===null&&Bt(n.stateNode.containerInfo),ne(n),null;case 10:return uo(n.type._context),ne(n),null;case 17:return de(n.type)&&Br(),ne(n),null;case 19:if(R(B),i=n.memoizedState,i===null)return ne(n),null;if(r=(n.flags&128)!==0,o=i.rendering,o===null)if(r)vt(i,!1);else{if(K!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(o=Qr(e),o!==null){for(n.flags|=128,vt(i,!1),r=o.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),n.subtreeFlags=0,r=t,t=n.child;t!==null;)i=t,e=r,i.flags&=14680066,o=i.alternate,o===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,e=o.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return D(B,B.current&1|2),n.child}e=e.sibling}i.tail!==null&&$()>tt&&(n.flags|=128,r=!0,vt(i,!1),n.lanes=4194304)}else{if(!r)if(e=Qr(o),e!==null){if(n.flags|=128,r=!0,t=e.updateQueue,t!==null&&(n.updateQueue=t,n.flags|=4),vt(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!O)return ne(n),null}else 2*$()-i.renderingStartTime>tt&&t!==1073741824&&(n.flags|=128,r=!0,vt(i,!1),n.lanes=4194304);i.isBackwards?(o.sibling=n.child,n.child=o):(t=i.last,t!==null?t.sibling=o:n.child=o,i.last=o)}return i.tail!==null?(n=i.tail,i.rendering=n,i.tail=n.sibling,i.renderingStartTime=$(),n.sibling=null,t=B.current,D(B,r?t&1|2:t&1),n):(ne(n),null);case 22:case 23:return Po(),r=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(n.flags|=8192),r&&n.mode&1?pe&1073741824&&(ne(n),n.subtreeFlags&6&&(n.flags|=8192)):ne(n),null;case 24:return null;case 25:return null}throw Error(m(156,n.tag))}function ff(e,n){switch(io(n),n.tag){case 1:return de(n.type)&&Br(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return et(),R(ce),R(re),ho(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 5:return vo(n),null;case 13:if(R(B),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(m(340));qn()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return R(B),null;case 4:return et(),null;case 10:return uo(n.type._context),null;case 22:case 23:return Po(),null;case 24:return null;default:return null}}var vr=!1,te=!1,pf=typeof WeakSet=="function"?WeakSet:Set,x=null;function Vn(e,n){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(r){H(e,n,r)}else t.current=null}function Li(e,n,t){try{t()}catch(r){H(e,n,r)}}var Is=!1;function vf(e,n){if(pi=jr,e=$a(),ro(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var l=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{t.nodeType,i.nodeType}catch{t=null;break e}var o=0,s=-1,a=-1,c=0,h=0,v=e,p=null;n:for(;;){for(var y;v!==t||l!==0&&v.nodeType!==3||(s=o+l),v!==i||r!==0&&v.nodeType!==3||(a=o+r),v.nodeType===3&&(o+=v.nodeValue.length),(y=v.firstChild)!==null;)p=v,v=y;for(;;){if(v===e)break n;if(p===t&&++c===l&&(s=o),p===i&&++h===r&&(a=o),(y=v.nextSibling)!==null)break;v=p,p=v.parentNode}v=y}t=s===-1||a===-1?null:{start:s,end:a}}else t=null}t=t||{start:0,end:0}}else t=null;for(vi={focusedElem:e,selectionRange:t},jr=!1,x=n;x!==null;)if(n=x,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,x=e;else for(;x!==null;){n=x;try{var w=n.alternate;if(n.flags&1024)switch(n.tag){case 0:case 11:case 15:break;case 1:if(w!==null){var k=w.memoizedProps,F=w.memoizedState,d=n.stateNode,u=d.getSnapshotBeforeUpdate(n.elementType===n.type?k:Te(n.type,k),F);d.__reactInternalSnapshotBeforeUpdate=u}break;case 3:var f=n.stateNode.containerInfo;f.nodeType===1?f.textContent="":f.nodeType===9&&f.documentElement&&f.removeChild(f.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(m(163))}}catch(g){H(n,n.return,g)}if(e=n.sibling,e!==null){e.return=n.return,x=e;break}x=n.return}return w=Is,Is=!1,w}function Pt(e,n,t){var r=n.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&e)===e){var i=l.destroy;l.destroy=void 0,i!==void 0&&Li(n,t,i)}l=l.next}while(l!==r)}}function al(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var t=n=n.next;do{if((t.tag&e)===e){var r=t.create;t.destroy=r()}t=t.next}while(t!==n)}}function Mi(e){var n=e.ref;if(n!==null){var t=e.stateNode;switch(e.tag){case 5:e=t;break;default:e=t}typeof n=="function"?n(e):n.current=e}}function Au(e){var n=e.alternate;n!==null&&(e.alternate=null,Au(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[Re],delete n[At],delete n[mi],delete n[Gd],delete n[Zd])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Hu(e){return e.tag===5||e.tag===3||e.tag===4}function Ds(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Hu(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ii(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.nodeType===8?t.parentNode.insertBefore(e,n):t.insertBefore(e,n):(t.nodeType===8?(n=t.parentNode,n.insertBefore(e,t)):(n=t,n.appendChild(e)),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=Or));else if(r!==4&&(e=e.child,e!==null))for(Ii(e,n,t),e=e.sibling;e!==null;)Ii(e,n,t),e=e.sibling}function Di(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.insertBefore(e,n):t.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Di(e,n,t),e=e.sibling;e!==null;)Di(e,n,t),e=e.sibling}var J=null,ze=!1;function Xe(e,n,t){for(t=t.child;t!==null;)Vu(e,n,t),t=t.sibling}function Vu(e,n,t){if(Fe&&typeof Fe.onCommitFiberUnmount=="function")try{Fe.onCommitFiberUnmount(el,t)}catch{}switch(t.tag){case 5:te||Vn(t,n);case 6:var r=J,l=ze;J=null,Xe(e,n,t),J=r,ze=l,J!==null&&(ze?(e=J,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):J.removeChild(t.stateNode));break;case 18:J!==null&&(ze?(e=J,t=t.stateNode,e.nodeType===8?jl(e.parentNode,t):e.nodeType===1&&jl(e,t),Rt(e)):jl(J,t.stateNode));break;case 4:r=J,l=ze,J=t.stateNode.containerInfo,ze=!0,Xe(e,n,t),J=r,ze=l;break;case 0:case 11:case 14:case 15:if(!te&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){l=r=r.next;do{var i=l,o=i.destroy;i=i.tag,o!==void 0&&(i&2||i&4)&&Li(t,n,o),l=l.next}while(l!==r)}Xe(e,n,t);break;case 1:if(!te&&(Vn(t,n),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(s){H(t,n,s)}Xe(e,n,t);break;case 21:Xe(e,n,t);break;case 22:t.mode&1?(te=(r=te)||t.memoizedState!==null,Xe(e,n,t),te=r):Xe(e,n,t);break;default:Xe(e,n,t)}}function js(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new pf),n.forEach(function(r){var l=Ef.bind(null,e,r);t.has(r)||(t.add(r),r.then(l,l))})}}function Pe(e,n){var t=n.deletions;if(t!==null)for(var r=0;r<t.length;r++){var l=t[r];try{var i=e,o=n,s=o;e:for(;s!==null;){switch(s.tag){case 5:J=s.stateNode,ze=!1;break e;case 3:J=s.stateNode.containerInfo,ze=!0;break e;case 4:J=s.stateNode.containerInfo,ze=!0;break e}s=s.return}if(J===null)throw Error(m(160));Vu(i,o,l),J=null,ze=!1;var a=l.alternate;a!==null&&(a.return=null),l.return=null}catch(c){H(l,n,c)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Wu(n,e),n=n.sibling}function Wu(e,n){var t=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Pe(n,e),De(e),r&4){try{Pt(3,e,e.return),al(3,e)}catch(k){H(e,e.return,k)}try{Pt(5,e,e.return)}catch(k){H(e,e.return,k)}}break;case 1:Pe(n,e),De(e),r&512&&t!==null&&Vn(t,t.return);break;case 5:if(Pe(n,e),De(e),r&512&&t!==null&&Vn(t,t.return),e.flags&32){var l=e.stateNode;try{Mt(l,"")}catch(k){H(e,e.return,k)}}if(r&4&&(l=e.stateNode,l!=null)){var i=e.memoizedProps,o=t!==null?t.memoizedProps:i,s=e.type,a=e.updateQueue;if(e.updateQueue=null,a!==null)try{s==="input"&&i.type==="radio"&&i.name!=null&&da(l,i),ri(s,o);var c=ri(s,i);for(o=0;o<a.length;o+=2){var h=a[o],v=a[o+1];h==="style"?ga(l,v):h==="dangerouslySetInnerHTML"?va(l,v):h==="children"?Mt(l,v):$i(l,h,v,c)}switch(s){case"input":ql(l,i);break;case"textarea":fa(l,i);break;case"select":var p=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!i.multiple;var y=i.value;y!=null?$n(l,!!i.multiple,y,!1):p!==!!i.multiple&&(i.defaultValue!=null?$n(l,!!i.multiple,i.defaultValue,!0):$n(l,!!i.multiple,i.multiple?[]:"",!1))}l[At]=i}catch(k){H(e,e.return,k)}}break;case 6:if(Pe(n,e),De(e),r&4){if(e.stateNode===null)throw Error(m(162));l=e.stateNode,i=e.memoizedProps;try{l.nodeValue=i}catch(k){H(e,e.return,k)}}break;case 3:if(Pe(n,e),De(e),r&4&&t!==null&&t.memoizedState.isDehydrated)try{Rt(n.containerInfo)}catch(k){H(e,e.return,k)}break;case 4:Pe(n,e),De(e);break;case 13:Pe(n,e),De(e),l=e.child,l.flags&8192&&(i=l.memoizedState!==null,l.stateNode.isHidden=i,!i||l.alternate!==null&&l.alternate.memoizedState!==null||(Co=$())),r&4&&js(e);break;case 22:if(h=t!==null&&t.memoizedState!==null,e.mode&1?(te=(c=te)||h,Pe(n,e),te=c):Pe(n,e),De(e),r&8192){if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!h&&e.mode&1)for(x=e,h=e.child;h!==null;){for(v=x=h;x!==null;){switch(p=x,y=p.child,p.tag){case 0:case 11:case 14:case 15:Pt(4,p,p.return);break;case 1:Vn(p,p.return);var w=p.stateNode;if(typeof w.componentWillUnmount=="function"){r=p,t=p.return;try{n=r,w.props=n.memoizedProps,w.state=n.memoizedState,w.componentWillUnmount()}catch(k){H(r,t,k)}}break;case 5:Vn(p,p.return);break;case 22:if(p.memoizedState!==null){Fs(v);continue}}y!==null?(y.return=p,x=y):Fs(v)}h=h.sibling}e:for(h=null,v=e;;){if(v.tag===5){if(h===null){h=v;try{l=v.stateNode,c?(i=l.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(s=v.stateNode,a=v.memoizedProps.style,o=a!=null&&a.hasOwnProperty("display")?a.display:null,s.style.display=ha("display",o))}catch(k){H(e,e.return,k)}}}else if(v.tag===6){if(h===null)try{v.stateNode.nodeValue=c?"":v.memoizedProps}catch(k){H(e,e.return,k)}}else if((v.tag!==22&&v.tag!==23||v.memoizedState===null||v===e)&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===e)break e;for(;v.sibling===null;){if(v.return===null||v.return===e)break e;h===v&&(h=null),v=v.return}h===v&&(h=null),v.sibling.return=v.return,v=v.sibling}}break;case 19:Pe(n,e),De(e),r&4&&js(e);break;case 21:break;default:Pe(n,e),De(e)}}function De(e){var n=e.flags;if(n&2){try{e:{for(var t=e.return;t!==null;){if(Hu(t)){var r=t;break e}t=t.return}throw Error(m(160))}switch(r.tag){case 5:var l=r.stateNode;r.flags&32&&(Mt(l,""),r.flags&=-33);var i=Ds(e);Di(e,i,l);break;case 3:case 4:var o=r.stateNode.containerInfo,s=Ds(e);Ii(e,s,o);break;default:throw Error(m(161))}}catch(a){H(e,e.return,a)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function hf(e,n,t){x=e,$u(e)}function $u(e,n,t){for(var r=(e.mode&1)!==0;x!==null;){var l=x,i=l.child;if(l.tag===22&&r){var o=l.memoizedState!==null||vr;if(!o){var s=l.alternate,a=s!==null&&s.memoizedState!==null||te;s=vr;var c=te;if(vr=o,(te=a)&&!c)for(x=l;x!==null;)o=x,a=o.child,o.tag===22&&o.memoizedState!==null?Os(l):a!==null?(a.return=o,x=a):Os(l);for(;i!==null;)x=i,$u(i),i=i.sibling;x=l,vr=s,te=c}Rs(e)}else l.subtreeFlags&8772&&i!==null?(i.return=l,x=i):Rs(e)}}function Rs(e){for(;x!==null;){var n=x;if(n.flags&8772){var t=n.alternate;try{if(n.flags&8772)switch(n.tag){case 0:case 11:case 15:te||al(5,n);break;case 1:var r=n.stateNode;if(n.flags&4&&!te)if(t===null)r.componentDidMount();else{var l=n.elementType===n.type?t.memoizedProps:Te(n.type,t.memoizedProps);r.componentDidUpdate(l,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=n.updateQueue;i!==null&&ws(n,i,r);break;case 3:var o=n.updateQueue;if(o!==null){if(t=null,n.child!==null)switch(n.child.tag){case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}ws(n,o,t)}break;case 5:var s=n.stateNode;if(t===null&&n.flags&4){t=s;var a=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":a.autoFocus&&t.focus();break;case"img":a.src&&(t.src=a.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var c=n.alternate;if(c!==null){var h=c.memoizedState;if(h!==null){var v=h.dehydrated;v!==null&&Rt(v)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(m(163))}te||n.flags&512&&Mi(n)}catch(p){H(n,n.return,p)}}if(n===e){x=null;break}if(t=n.sibling,t!==null){t.return=n.return,x=t;break}x=n.return}}function Fs(e){for(;x!==null;){var n=x;if(n===e){x=null;break}var t=n.sibling;if(t!==null){t.return=n.return,x=t;break}x=n.return}}function Os(e){for(;x!==null;){var n=x;try{switch(n.tag){case 0:case 11:case 15:var t=n.return;try{al(4,n)}catch(a){H(n,t,a)}break;case 1:var r=n.stateNode;if(typeof r.componentDidMount=="function"){var l=n.return;try{r.componentDidMount()}catch(a){H(n,l,a)}}var i=n.return;try{Mi(n)}catch(a){H(n,i,a)}break;case 5:var o=n.return;try{Mi(n)}catch(a){H(n,o,a)}}}catch(a){H(n,n.return,a)}if(n===e){x=null;break}var s=n.sibling;if(s!==null){s.return=n.return,x=s;break}x=n.return}}var gf=Math.ceil,Xr=Ke.ReactCurrentDispatcher,So=Ke.ReactCurrentOwner,Se=Ke.ReactCurrentBatchConfig,M=0,Z=null,Q=null,q=0,pe=0,Wn=pn(0),K=0,Yt=null,Tn=0,ul=0,Eo=0,Tt=null,ae=null,Co=0,tt=1/0,Be=null,Gr=!1,ji=null,sn=null,hr=!1,en=null,Zr=0,zt=0,Ri=null,Pr=-1,Tr=0;function ie(){return M&6?$():Pr!==-1?Pr:Pr=$()}function an(e){return e.mode&1?M&2&&q!==0?q&-q:qd.transition!==null?(Tr===0&&(Tr=za()),Tr):(e=I,e!==0||(e=window.event,e=e===void 0?16:Ra(e.type)),e):1}function Me(e,n,t,r){if(50<zt)throw zt=0,Ri=null,Error(m(185));Xt(e,t,r),(!(M&2)||e!==Z)&&(e===Z&&(!(M&2)&&(ul|=t),K===4&&qe(e,q)),fe(e,r),t===1&&M===0&&!(n.mode&1)&&(tt=$()+500,il&&vn()))}function fe(e,n){var t=e.callbackNode;qc(e,n);var r=Dr(e,e===Z?q:0);if(r===0)t!==null&&Yo(t),e.callbackNode=null,e.callbackPriority=0;else if(n=r&-r,e.callbackPriority!==n){if(t!=null&&Yo(t),n===1)e.tag===0?Jd(Bs.bind(null,e)):eu(Bs.bind(null,e)),Kd(function(){!(M&6)&&vn()}),t=null;else{switch(Na(r)){case 1:t=Gi;break;case 4:t=Pa;break;case 16:t=Ir;break;case 536870912:t=Ta;break;default:t=Ir}t=qu(t,Qu.bind(null,e))}e.callbackPriority=n,e.callbackNode=t}}function Qu(e,n){if(Pr=-1,Tr=0,M&6)throw Error(m(327));var t=e.callbackNode;if(Gn()&&e.callbackNode!==t)return null;var r=Dr(e,e===Z?q:0);if(r===0)return null;if(r&30||r&e.expiredLanes||n)n=Jr(e,r);else{n=r;var l=M;M|=2;var i=Ku();(Z!==e||q!==n)&&(Be=null,tt=$()+500,Sn(e,n));do try{wf();break}catch(s){Yu(e,s)}while(!0);ao(),Xr.current=i,M=l,Q!==null?n=0:(Z=null,q=0,n=K)}if(n!==0){if(n===2&&(l=ai(e),l!==0&&(r=l,n=Fi(e,l))),n===1)throw t=Yt,Sn(e,0),qe(e,r),fe(e,$()),t;if(n===6)qe(e,r);else{if(l=e.current.alternate,!(r&30)&&!mf(l)&&(n=Jr(e,r),n===2&&(i=ai(e),i!==0&&(r=i,n=Fi(e,i))),n===1))throw t=Yt,Sn(e,0),qe(e,r),fe(e,$()),t;switch(e.finishedWork=l,e.finishedLanes=r,n){case 0:case 1:throw Error(m(345));case 2:yn(e,ae,Be);break;case 3:if(qe(e,r),(r&130023424)===r&&(n=Co+500-$(),10<n)){if(Dr(e,0)!==0)break;if(l=e.suspendedLanes,(l&r)!==r){ie(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=gi(yn.bind(null,e,ae,Be),n);break}yn(e,ae,Be);break;case 4:if(qe(e,r),(r&4194240)===r)break;for(n=e.eventTimes,l=-1;0<r;){var o=31-Le(r);i=1<<o,o=n[o],o>l&&(l=o),r&=~i}if(r=l,r=$()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*gf(r/1960))-r,10<r){e.timeoutHandle=gi(yn.bind(null,e,ae,Be),r);break}yn(e,ae,Be);break;case 5:yn(e,ae,Be);break;default:throw Error(m(329))}}}return fe(e,$()),e.callbackNode===t?Qu.bind(null,e):null}function Fi(e,n){var t=Tt;return e.current.memoizedState.isDehydrated&&(Sn(e,n).flags|=256),e=Jr(e,n),e!==2&&(n=ae,ae=t,n!==null&&Oi(n)),e}function Oi(e){ae===null?ae=e:ae.push.apply(ae,e)}function mf(e){for(var n=e;;){if(n.flags&16384){var t=n.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var l=t[r],i=l.getSnapshot;l=l.value;try{if(!Ie(i(),l))return!1}catch{return!1}}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function qe(e,n){for(n&=~Eo,n&=~ul,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var t=31-Le(n),r=1<<t;e[t]=-1,n&=~r}}function Bs(e){if(M&6)throw Error(m(327));Gn();var n=Dr(e,0);if(!(n&1))return fe(e,$()),null;var t=Jr(e,n);if(e.tag!==0&&t===2){var r=ai(e);r!==0&&(n=r,t=Fi(e,r))}if(t===1)throw t=Yt,Sn(e,0),qe(e,n),fe(e,$()),t;if(t===6)throw Error(m(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,yn(e,ae,Be),fe(e,$()),null}function _o(e,n){var t=M;M|=1;try{return e(n)}finally{M=t,M===0&&(tt=$()+500,il&&vn())}}function zn(e){en!==null&&en.tag===0&&!(M&6)&&Gn();var n=M;M|=1;var t=Se.transition,r=I;try{if(Se.transition=null,I=1,e)return e()}finally{I=r,Se.transition=t,M=n,!(M&6)&&vn()}}function Po(){pe=Wn.current,R(Wn)}function Sn(e,n){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,Yd(t)),Q!==null)for(t=Q.return;t!==null;){var r=t;switch(io(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Br();break;case 3:et(),R(ce),R(re),ho();break;case 5:vo(r);break;case 4:et();break;case 13:R(B);break;case 19:R(B);break;case 10:uo(r.type._context);break;case 22:case 23:Po()}t=t.return}if(Z=e,Q=e=un(e.current,null),q=pe=n,K=0,Yt=null,Eo=ul=Tn=0,ae=Tt=null,kn!==null){for(n=0;n<kn.length;n++)if(t=kn[n],r=t.interleaved,r!==null){t.interleaved=null;var l=r.next,i=t.pending;if(i!==null){var o=i.next;i.next=l,r.next=o}t.pending=r}kn=null}return e}function Yu(e,n){do{var t=Q;try{if(ao(),Er.current=Kr,Yr){for(var r=U.memoizedState;r!==null;){var l=r.queue;l!==null&&(l.pending=null),r=r.next}Yr=!1}if(Pn=0,G=Y=U=null,_t=!1,Wt=0,So.current=null,t===null||t.return===null){K=1,Yt=n,Q=null;break}e:{var i=e,o=t.return,s=t,a=n;if(n=q,s.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){var c=a,h=s,v=h.tag;if(!(h.mode&1)&&(v===0||v===11||v===15)){var p=h.alternate;p?(h.updateQueue=p.updateQueue,h.memoizedState=p.memoizedState,h.lanes=p.lanes):(h.updateQueue=null,h.memoizedState=null)}var y=_s(o);if(y!==null){y.flags&=-257,Ps(y,o,s,i,n),y.mode&1&&Cs(i,c,n),n=y,a=c;var w=n.updateQueue;if(w===null){var k=new Set;k.add(a),n.updateQueue=k}else w.add(a);break e}else{if(!(n&1)){Cs(i,c,n),To();break e}a=Error(m(426))}}else if(O&&s.mode&1){var F=_s(o);if(F!==null){!(F.flags&65536)&&(F.flags|=256),Ps(F,o,s,i,n),oo(nt(a,s));break e}}i=a=nt(a,s),K!==4&&(K=2),Tt===null?Tt=[i]:Tt.push(i),i=o;do{switch(i.tag){case 3:i.flags|=65536,n&=-n,i.lanes|=n;var d=Nu(i,a,n);ys(i,d);break e;case 1:s=a;var u=i.type,f=i.stateNode;if(!(i.flags&128)&&(typeof u.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(sn===null||!sn.has(f)))){i.flags|=65536,n&=-n,i.lanes|=n;var g=Lu(i,s,n);ys(i,g);break e}}i=i.return}while(i!==null)}Gu(t)}catch(S){n=S,Q===t&&t!==null&&(Q=t=t.return);continue}break}while(!0)}function Ku(){var e=Xr.current;return Xr.current=Kr,e===null?Kr:e}function To(){(K===0||K===3||K===2)&&(K=4),Z===null||!(Tn&268435455)&&!(ul&268435455)||qe(Z,q)}function Jr(e,n){var t=M;M|=2;var r=Ku();(Z!==e||q!==n)&&(Be=null,Sn(e,n));do try{yf();break}catch(l){Yu(e,l)}while(!0);if(ao(),M=t,Xr.current=r,Q!==null)throw Error(m(261));return Z=null,q=0,K}function yf(){for(;Q!==null;)Xu(Q)}function wf(){for(;Q!==null&&!Wc();)Xu(Q)}function Xu(e){var n=Ju(e.alternate,e,pe);e.memoizedProps=e.pendingProps,n===null?Gu(e):Q=n,So.current=null}function Gu(e){var n=e;do{var t=n.alternate;if(e=n.return,n.flags&32768){if(t=ff(t,n),t!==null){t.flags&=32767,Q=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{K=6,Q=null;return}}else if(t=df(t,n,pe),t!==null){Q=t;return}if(n=n.sibling,n!==null){Q=n;return}Q=n=e}while(n!==null);K===0&&(K=5)}function yn(e,n,t){var r=I,l=Se.transition;try{Se.transition=null,I=1,kf(e,n,t,r)}finally{Se.transition=l,I=r}return null}function kf(e,n,t,r){do Gn();while(en!==null);if(M&6)throw Error(m(327));t=e.finishedWork;var l=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(m(177));e.callbackNode=null,e.callbackPriority=0;var i=t.lanes|t.childLanes;if(bc(e,i),e===Z&&(Q=Z=null,q=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||hr||(hr=!0,qu(Ir,function(){return Gn(),null})),i=(t.flags&15990)!==0,t.subtreeFlags&15990||i){i=Se.transition,Se.transition=null;var o=I;I=1;var s=M;M|=4,So.current=null,vf(e,t),Wu(t,e),Ud(vi),jr=!!pi,vi=pi=null,e.current=t,hf(t),$c(),M=s,I=o,Se.transition=i}else e.current=t;if(hr&&(hr=!1,en=e,Zr=l),i=e.pendingLanes,i===0&&(sn=null),Kc(t.stateNode),fe(e,$()),n!==null)for(r=e.onRecoverableError,t=0;t<n.length;t++)l=n[t],r(l.value,{componentStack:l.stack,digest:l.digest});if(Gr)throw Gr=!1,e=ji,ji=null,e;return Zr&1&&e.tag!==0&&Gn(),i=e.pendingLanes,i&1?e===Ri?zt++:(zt=0,Ri=e):zt=0,vn(),null}function Gn(){if(en!==null){var e=Na(Zr),n=Se.transition,t=I;try{if(Se.transition=null,I=16>e?16:e,en===null)var r=!1;else{if(e=en,en=null,Zr=0,M&6)throw Error(m(331));var l=M;for(M|=4,x=e.current;x!==null;){var i=x,o=i.child;if(x.flags&16){var s=i.deletions;if(s!==null){for(var a=0;a<s.length;a++){var c=s[a];for(x=c;x!==null;){var h=x;switch(h.tag){case 0:case 11:case 15:Pt(8,h,i)}var v=h.child;if(v!==null)v.return=h,x=v;else for(;x!==null;){h=x;var p=h.sibling,y=h.return;if(Au(h),h===c){x=null;break}if(p!==null){p.return=y,x=p;break}x=y}}}var w=i.alternate;if(w!==null){var k=w.child;if(k!==null){w.child=null;do{var F=k.sibling;k.sibling=null,k=F}while(k!==null)}}x=i}}if(i.subtreeFlags&2064&&o!==null)o.return=i,x=o;else e:for(;x!==null;){if(i=x,i.flags&2048)switch(i.tag){case 0:case 11:case 15:Pt(9,i,i.return)}var d=i.sibling;if(d!==null){d.return=i.return,x=d;break e}x=i.return}}var u=e.current;for(x=u;x!==null;){o=x;var f=o.child;if(o.subtreeFlags&2064&&f!==null)f.return=o,x=f;else e:for(o=u;x!==null;){if(s=x,s.flags&2048)try{switch(s.tag){case 0:case 11:case 15:al(9,s)}}catch(S){H(s,s.return,S)}if(s===o){x=null;break e}var g=s.sibling;if(g!==null){g.return=s.return,x=g;break e}x=s.return}}if(M=l,vn(),Fe&&typeof Fe.onPostCommitFiberRoot=="function")try{Fe.onPostCommitFiberRoot(el,e)}catch{}r=!0}return r}finally{I=t,Se.transition=n}}return!1}function Us(e,n,t){n=nt(t,n),n=Nu(e,n,1),e=on(e,n,1),n=ie(),e!==null&&(Xt(e,1,n),fe(e,n))}function H(e,n,t){if(e.tag===3)Us(e,e,t);else for(;n!==null;){if(n.tag===3){Us(n,e,t);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(sn===null||!sn.has(r))){e=nt(t,e),e=Lu(n,e,1),n=on(n,e,1),e=ie(),n!==null&&(Xt(n,1,e),fe(n,e));break}}n=n.return}}function xf(e,n,t){var r=e.pingCache;r!==null&&r.delete(n),n=ie(),e.pingedLanes|=e.suspendedLanes&t,Z===e&&(q&t)===t&&(K===4||K===3&&(q&130023424)===q&&500>$()-Co?Sn(e,0):Eo|=t),fe(e,n)}function Zu(e,n){n===0&&(e.mode&1?(n=ir,ir<<=1,!(ir&130023424)&&(ir=4194304)):n=1);var t=ie();e=Qe(e,n),e!==null&&(Xt(e,n,t),fe(e,t))}function Sf(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),Zu(e,t)}function Ef(e,n){var t=0;switch(e.tag){case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(t=l.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(m(314))}r!==null&&r.delete(n),Zu(e,t)}var Ju;Ju=function(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps||ce.current)ue=!0;else{if(!(e.lanes&t)&&!(n.flags&128))return ue=!1,cf(e,n,t);ue=!!(e.flags&131072)}else ue=!1,O&&n.flags&1048576&&nu(n,Hr,n.index);switch(n.lanes=0,n.tag){case 2:var r=n.type;_r(e,n),e=n.pendingProps;var l=Jn(n,re.current);Xn(n,t),l=mo(null,n,r,e,l,t);var i=yo();return n.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,de(r)?(i=!0,Ur(n)):i=!1,n.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,fo(n),l.updater=sl,n.stateNode=l,l._reactInternals=n,Ei(n,r,e,t),n=Pi(null,n,r,!0,i,t)):(n.tag=0,O&&i&&lo(n),le(null,n,l,t),n=n.child),n;case 16:r=n.elementType;e:{switch(_r(e,n),e=n.pendingProps,l=r._init,r=l(r._payload),n.type=r,l=n.tag=_f(r),e=Te(r,e),l){case 0:n=_i(null,n,r,e,t);break e;case 1:n=Ns(null,n,r,e,t);break e;case 11:n=Ts(null,n,r,e,t);break e;case 14:n=zs(null,n,r,Te(r.type,e),t);break e}throw Error(m(306,r,""))}return n;case 0:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:Te(r,l),_i(e,n,r,l,t);case 1:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:Te(r,l),Ns(e,n,r,l,t);case 3:e:{if(ju(n),e===null)throw Error(m(387));r=n.pendingProps,i=n.memoizedState,l=i.element,su(e,n),$r(n,r,null,t);var o=n.memoizedState;if(r=o.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},n.updateQueue.baseState=i,n.memoizedState=i,n.flags&256){l=nt(Error(m(423)),n),n=Ls(e,n,r,t,l);break e}else if(r!==l){l=nt(Error(m(424)),n),n=Ls(e,n,r,t,l);break e}else for(ve=ln(n.stateNode.containerInfo.firstChild),he=n,O=!0,Ne=null,t=iu(n,null,r,t),n.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(qn(),r===l){n=Ye(e,n,t);break e}le(e,n,r,t)}n=n.child}return n;case 5:return au(n),e===null&&ki(n),r=n.type,l=n.pendingProps,i=e!==null?e.memoizedProps:null,o=l.children,hi(r,l)?o=null:i!==null&&hi(r,i)&&(n.flags|=32),Du(e,n),le(e,n,o,t),n.child;case 6:return e===null&&ki(n),null;case 13:return Ru(e,n,t);case 4:return po(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=bn(n,null,r,t):le(e,n,r,t),n.child;case 11:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:Te(r,l),Ts(e,n,r,l,t);case 7:return le(e,n,n.pendingProps,t),n.child;case 8:return le(e,n,n.pendingProps.children,t),n.child;case 12:return le(e,n,n.pendingProps.children,t),n.child;case 10:e:{if(r=n.type._context,l=n.pendingProps,i=n.memoizedProps,o=l.value,D(Vr,r._currentValue),r._currentValue=o,i!==null)if(Ie(i.value,o)){if(i.children===l.children&&!ce.current){n=Ye(e,n,t);break e}}else for(i=n.child,i!==null&&(i.return=n);i!==null;){var s=i.dependencies;if(s!==null){o=i.child;for(var a=s.firstContext;a!==null;){if(a.context===r){if(i.tag===1){a=Ve(-1,t&-t),a.tag=2;var c=i.updateQueue;if(c!==null){c=c.shared;var h=c.pending;h===null?a.next=a:(a.next=h.next,h.next=a),c.pending=a}}i.lanes|=t,a=i.alternate,a!==null&&(a.lanes|=t),xi(i.return,t,n),s.lanes|=t;break}a=a.next}}else if(i.tag===10)o=i.type===n.type?null:i.child;else if(i.tag===18){if(o=i.return,o===null)throw Error(m(341));o.lanes|=t,s=o.alternate,s!==null&&(s.lanes|=t),xi(o,t,n),o=i.sibling}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===n){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}le(e,n,l.children,t),n=n.child}return n;case 9:return l=n.type,r=n.pendingProps.children,Xn(n,t),l=Ee(l),r=r(l),n.flags|=1,le(e,n,r,t),n.child;case 14:return r=n.type,l=Te(r,n.pendingProps),l=Te(r.type,l),zs(e,n,r,l,t);case 15:return Mu(e,n,n.type,n.pendingProps,t);case 17:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:Te(r,l),_r(e,n),n.tag=1,de(r)?(e=!0,Ur(n)):e=!1,Xn(n,t),zu(n,r,l),Ei(n,r,l,t),Pi(null,n,r,!0,e,t);case 19:return Fu(e,n,t);case 22:return Iu(e,n,t)}throw Error(m(156,n.tag))};function qu(e,n){return _a(e,n)}function Cf(e,n,t,r){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function xe(e,n,t,r){return new Cf(e,n,t,r)}function zo(e){return e=e.prototype,!(!e||!e.isReactComponent)}function _f(e){if(typeof e=="function")return zo(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Yi)return 11;if(e===Ki)return 14}return 2}function un(e,n){var t=e.alternate;return t===null?(t=xe(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function zr(e,n,t,r,l,i){var o=2;if(r=e,typeof e=="function")zo(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case Dn:return En(t.children,l,i,n);case Qi:o=8,l|=8;break;case Kl:return e=xe(12,t,n,l|2),e.elementType=Kl,e.lanes=i,e;case Xl:return e=xe(13,t,n,l),e.elementType=Xl,e.lanes=i,e;case Gl:return e=xe(19,t,n,l),e.elementType=Gl,e.lanes=i,e;case aa:return cl(t,l,i,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case oa:o=10;break e;case sa:o=9;break e;case Yi:o=11;break e;case Ki:o=14;break e;case Ge:o=16,r=null;break e}throw Error(m(130,e==null?e:typeof e,""))}return n=xe(o,t,n,l),n.elementType=e,n.type=r,n.lanes=i,n}function En(e,n,t,r){return e=xe(7,e,r,n),e.lanes=t,e}function cl(e,n,t,r){return e=xe(22,e,r,n),e.elementType=aa,e.lanes=t,e.stateNode={isHidden:!1},e}function Vl(e,n,t){return e=xe(6,e,null,n),e.lanes=t,e}function Wl(e,n,t){return n=xe(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function Pf(e,n,t,r,l){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=El(0),this.expirationTimes=El(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=El(0),this.identifierPrefix=r,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function No(e,n,t,r,l,i,o,s,a){return e=new Pf(e,n,t,s,a),n===1?(n=1,i===!0&&(n|=8)):n=0,i=xe(3,null,null,n),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},fo(i),e}function Tf(e,n,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:In,key:r==null?null:""+r,children:e,containerInfo:n,implementation:t}}function bu(e){if(!e)return dn;e=e._reactInternals;e:{if(Ln(e)!==e||e.tag!==1)throw Error(m(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(de(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(m(171))}if(e.tag===1){var t=e.type;if(de(t))return ba(e,t,n)}return n}function ec(e,n,t,r,l,i,o,s,a){return e=No(t,r,!0,e,l,i,o,s,a),e.context=bu(null),t=e.current,r=ie(),l=an(t),i=Ve(r,l),i.callback=n??null,on(t,i,l),e.current.lanes=l,Xt(e,l,r),fe(e,r),e}function dl(e,n,t,r){var l=n.current,i=ie(),o=an(l);return t=bu(t),n.context===null?n.context=t:n.pendingContext=t,n=Ve(i,o),n.payload={element:e},r=r===void 0?null:r,r!==null&&(n.callback=r),e=on(l,n,o),e!==null&&(Me(e,l,o,i),Sr(e,l,o)),o}function qr(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function As(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function Lo(e,n){As(e,n),(e=e.alternate)&&As(e,n)}function zf(){return null}var nc=typeof reportError=="function"?reportError:function(e){console.error(e)};function Mo(e){this._internalRoot=e}fl.prototype.render=Mo.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(m(409));dl(e,n,null,null)};fl.prototype.unmount=Mo.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;zn(function(){dl(null,e,null,null)}),n[$e]=null}};function fl(e){this._internalRoot=e}fl.prototype.unstable_scheduleHydration=function(e){if(e){var n=Ia();e={blockedOn:null,target:e,priority:n};for(var t=0;t<Je.length&&n!==0&&n<Je[t].priority;t++);Je.splice(t,0,e),t===0&&ja(e)}};function Io(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function pl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Hs(){}function Nf(e,n,t,r,l){if(l){if(typeof r=="function"){var i=r;r=function(){var c=qr(o);i.call(c)}}var o=ec(n,r,e,0,null,!1,!1,"",Hs);return e._reactRootContainer=o,e[$e]=o.current,Bt(e.nodeType===8?e.parentNode:e),zn(),o}for(;l=e.lastChild;)e.removeChild(l);if(typeof r=="function"){var s=r;r=function(){var c=qr(a);s.call(c)}}var a=No(e,0,!1,null,null,!1,!1,"",Hs);return e._reactRootContainer=a,e[$e]=a.current,Bt(e.nodeType===8?e.parentNode:e),zn(function(){dl(n,a,t,r)}),a}function vl(e,n,t,r,l){var i=t._reactRootContainer;if(i){var o=i;if(typeof l=="function"){var s=l;l=function(){var a=qr(o);s.call(a)}}dl(n,o,e,l)}else o=Nf(t,n,e,l,r);return qr(o)}La=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var t=yt(n.pendingLanes);t!==0&&(Zi(n,t|1),fe(n,$()),!(M&6)&&(tt=$()+500,vn()))}break;case 13:zn(function(){var r=Qe(e,1);if(r!==null){var l=ie();Me(r,e,1,l)}}),Lo(e,1)}};Ji=function(e){if(e.tag===13){var n=Qe(e,134217728);if(n!==null){var t=ie();Me(n,e,134217728,t)}Lo(e,134217728)}};Ma=function(e){if(e.tag===13){var n=an(e),t=Qe(e,n);if(t!==null){var r=ie();Me(t,e,n,r)}Lo(e,n)}};Ia=function(){return I};Da=function(e,n){var t=I;try{return I=e,n()}finally{I=t}};ii=function(e,n,t){switch(n){case"input":if(ql(e,t),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<t.length;n++){var r=t[n];if(r!==e&&r.form===e.form){var l=ll(r);if(!l)throw Error(m(90));ca(r),ql(r,l)}}}break;case"textarea":fa(e,t);break;case"select":n=t.value,n!=null&&$n(e,!!t.multiple,n,!1)}};wa=_o;ka=zn;var Lf={usingClientEntryPoint:!1,Events:[Zt,On,ll,ma,ya,_o]},ht={findFiberByHostInstance:wn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Mf={bundleType:ht.bundleType,version:ht.version,rendererPackageName:ht.rendererPackageName,rendererConfig:ht.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Ke.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Ea(e),e===null?null:e.stateNode},findFiberByHostInstance:ht.findFiberByHostInstance||zf,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var gr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!gr.isDisabled&&gr.supportsFiber)try{el=gr.inject(Mf),Fe=gr}catch{}}me.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Lf;me.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Io(n))throw Error(m(200));return Tf(e,n,null,t)};me.createRoot=function(e,n){if(!Io(e))throw Error(m(299));var t=!1,r="",l=nc;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(l=n.onRecoverableError)),n=No(e,1,!1,null,null,t,!1,r,l),e[$e]=n.current,Bt(e.nodeType===8?e.parentNode:e),new Mo(n)};me.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(m(188)):(e=Object.keys(e).join(","),Error(m(268,e)));return e=Ea(n),e=e===null?null:e.stateNode,e};me.flushSync=function(e){return zn(e)};me.hydrate=function(e,n,t){if(!pl(n))throw Error(m(200));return vl(null,e,n,!0,t)};me.hydrateRoot=function(e,n,t){if(!Io(e))throw Error(m(405));var r=t!=null&&t.hydratedSources||null,l=!1,i="",o=nc;if(t!=null&&(t.unstable_strictMode===!0&&(l=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),n=ec(n,null,e,1,t??null,l,!1,i,o),e[$e]=n.current,Bt(e),r)for(e=0;e<r.length;e++)t=r[e],l=t._getVersion,l=l(t._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[t,l]:n.mutableSourceEagerHydrationData.push(t,l);return new fl(n)};me.render=function(e,n,t){if(!pl(n))throw Error(m(200));return vl(null,e,n,!1,t)};me.unmountComponentAtNode=function(e){if(!pl(e))throw Error(m(40));return e._reactRootContainer?(zn(function(){vl(null,null,e,!1,function(){e._reactRootContainer=null,e[$e]=null})}),!0):!1};me.unstable_batchedUpdates=_o;me.unstable_renderSubtreeIntoContainer=function(e,n,t,r){if(!pl(t))throw Error(m(200));if(e==null||e._reactInternals===void 0)throw Error(m(38));return vl(e,n,t,!1,r)};me.version="18.3.1-next-f1338f8080-20240426";function tc(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(tc)}catch(e){console.error(e)}}tc(),ta.exports=me;var If=ta.exports,Vs=If;Ql.createRoot=Vs.createRoot,Ql.hydrateRoot=Vs.hydrateRoot;const Df="modulepreload",jf=function(e){return"/"+e},Ws={},Rf=function(n,t,r){let l=Promise.resolve();if(t&&t.length>0){document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),s=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));l=Promise.allSettled(t.map(a=>{if(a=jf(a),a in Ws)return;Ws[a]=!0;const c=a.endsWith(".css"),h=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${a}"]${h}`))return;const v=document.createElement("link");if(v.rel=c?"stylesheet":Df,c||(v.as="script"),v.crossOrigin="",v.href=a,s&&v.setAttribute("nonce",s),document.head.appendChild(v),c)return new Promise((p,y)=>{v.addEventListener("load",p),v.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${a}`)))})}))}function i(o){const s=new Event("vite:preloadError",{cancelable:!0});if(s.payload=o,window.dispatchEvent(s),!s.defaultPrevented)throw o}return l.then(o=>{for(const s of o||[])s.status==="rejected"&&i(s.reason);return n().catch(i)})},$s=`<!DOCTYPE html>\r
<html lang="en">\r
\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>Wudi. | Organize Your Tasks, Together or Alone.</title>\r
    <meta name="description"\r
        content="WUDI helps you manage daily tasks, set priorities, and collaborate with your team — all in one clean, simple app.">\r
\r
    <!-- Google Fonts: Inter -->\r
    <link rel="preconnect" href="https://fonts.googleapis.com">\r
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\r
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">\r
\r
    <link rel="stylesheet" href="style.css">\r
    \r
    <!-- Favicon -->\r
    <link rel="icon" type="image/svg+xml" href="assets/favicon.svg">\r
</head>\r
\r
<body>\r
    <!-- WUDI Loader Overlay -->\r
    <div id="wudi-loader">\r
        <style>\r
            #wudi-loader {\r
                --loader-bg: #1C1B2E;\r
                --loader-cream: #F5EFE8;\r
                --loader-red: #D94040;\r
                --loader-beige: #EDE8E1;\r
                --loader-gray: rgba(245,239,232,0.3);\r
                \r
                position: fixed;\r
                top: 0; left: 0; width: 100vw; height: 100vh;\r
                z-index: 99999;\r
                display: flex;\r
                flex-direction: column;\r
                align-items: center;\r
                justify-content: center;\r
                overflow: hidden;\r
                pointer-events: all;\r
            }\r
            \r
            /* Ambient background */\r
            #wudi-loader .loader-ambient {\r
                position: absolute; top: 0; left: 0; width: 100%; height: 100%;\r
                z-index: 1; pointer-events: none;\r
            }\r
            #wudi-loader .loader-noise {\r
                position: absolute; top: 0; left: 0; width: 100%; height: 100%;\r
                opacity: 0.03; pointer-events: none; mix-blend-mode: overlay;\r
            }\r
            #wudi-loader .loader-gradient {\r
                position: absolute; top: -20%; right: -10%; width: 1200px; height: 1200px;\r
                background: radial-gradient(circle, rgba(217,64,64,0.07) 0%, transparent 60%);\r
                border-radius: 50%;\r
                animation: loaderDrift 6s ease-in-out infinite alternate;\r
            }\r
            @keyframes loaderDrift {\r
                0% { transform: translate(0, 0); }\r
                33% { transform: translate(30px, -20px); }\r
                66% { transform: translate(-20px, 10px); }\r
                100% { transform: translate(0, 0); }\r
            }\r
            \r
            #wudi-loader .corner-accents {\r
                position: absolute; top: 40px; left: 40px; width: 60px; height: 60px;\r
                border-top: 1px solid rgba(245,239,232,0.06); border-left: 1px solid rgba(245,239,232,0.06);\r
            }\r
            #wudi-loader .corner-accents-br {\r
                position: absolute; bottom: 40px; right: 40px; width: 60px; height: 60px;\r
                border-bottom: 1px solid rgba(245,239,232,0.06); border-right: 1px solid rgba(245,239,232,0.06);\r
            }\r
\r
            /* Split Panels */\r
            #wudi-loader .panel-top, #wudi-loader .panel-bottom {\r
                position: absolute; left: 0; width: 100%; height: 50vh;\r
                background: var(--loader-bg); z-index: 2;\r
                transition: transform 0.6s cubic-bezier(0.76, 0, 0.24, 1);\r
            }\r
            #wudi-loader .panel-top { top: 0; transform: translateY(-100%); }\r
            #wudi-loader .panel-bottom { bottom: 0; transform: translateY(100%); }\r
            \r
            /* Loader Content container */\r
            #wudi-loader .loader-content {\r
                position: relative; z-index: 10; display: flex; flex-direction: column; align-items: center;\r
                transition: transform 0.7s cubic-bezier(0.55, 0, 1, 0.45), opacity 0.7s cubic-bezier(0.55, 0, 1, 0.45), filter 0.7s ease;\r
            }\r
            \r
            /* Logo */\r
            #wudi-loader .loader-logo {\r
                display: flex; align-items: baseline; justify-content: center;\r
                font-family: 'Inter', sans-serif; font-weight: 800; font-size: 96px;\r
                letter-spacing: -4px; color: var(--loader-cream);\r
                transition: transform 0.6s ease-in-out;\r
            }\r
            @media (max-width: 768px) { #wudi-loader .loader-logo { font-size: 64px; } }\r
            \r
            #wudi-loader .logo-char {\r
                opacity: 0; transform: translateY(40px) scale(0.8); filter: blur(8px);\r
                transition: all 0.5s cubic-bezier(0.22, 1, 0.36, 1);\r
            }\r
            #wudi-loader .logo-dot {\r
                color: var(--loader-red); transform: scale(0); opacity: 0;\r
                transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.6s ease, opacity 0.1s;\r
                border-radius: 50%;\r
            }\r
            \r
            /* Tagline */\r
            #wudi-loader .loader-tagline {\r
                font-family: 'Inter', sans-serif; font-size: 14px; text-transform: uppercase;\r
                letter-spacing: 12px; color: rgba(245,239,232,0.5);\r
                margin-top: 8px; opacity: 0;\r
                transition: all 0.8s cubic-bezier(0.22, 1, 0.36, 1);\r
            }\r
            \r
            /* Progress Bar */\r
            #wudi-loader .loader-progress-wrap {\r
                margin-top: 32px; width: 180px; height: 1.5px;\r
                background: rgba(245,239,232,0.1); border-radius: 2px;\r
                position: relative; overflow: visible; opacity: 0;\r
                transition: opacity 0.2s ease;\r
            }\r
            @media (max-width: 768px) { #wudi-loader .loader-progress-wrap { width: 120px; } }\r
            #wudi-loader .loader-progress-fill {\r
                position: absolute; top: 0; left: 0; height: 100%; width: 0%;\r
                background: linear-gradient(90deg, var(--loader-red), var(--loader-cream));\r
                border-radius: 2px;\r
                transition: width 0.1s linear; /* updated by JS */\r
            }\r
            #wudi-loader .loader-progress-glow {\r
                position: absolute; top: 50%; right: 0; width: 2px; height: 2px;\r
                transform: translate(50%, -50%);\r
                box-shadow: 0 0 8px 2px rgba(217,64,64,0.8); border-radius: 50%;\r
            }\r
            #wudi-loader .loader-progress-glow-bg {\r
                position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);\r
                width: 0; height: 0; background: radial-gradient(circle, rgba(217,64,64,0.15) 0%, transparent 70%);\r
                border-radius: 50%; opacity: 0; transition: width 0.3s ease, height 0.3s ease, opacity 0.3s ease;\r
                pointer-events: none;\r
            }\r
            \r
            /* Floating Task Cards */\r
            #wudi-loader .loader-card {\r
                position: absolute; background: rgba(237,232,225,0.06); border: 1px solid rgba(237,232,225,0.08);\r
                border-radius: 12px; opacity: 0; transition: opacity 0.8s ease, transform 0.7s ease;\r
                display: flex; flex-direction: column; justify-content: center; padding: 0 12px; gap: 4px;\r
            }\r
            #wudi-loader .loader-card .c-dot { width: 4px; height: 4px; background: var(--loader-red); border-radius: 50%; margin-bottom: 2px; }\r
            #wudi-loader .loader-card .c-line { height: 2px; background: rgba(245,239,232,0.15); border-radius: 1px; }\r
            #wudi-loader .loader-card .c-line.l1 { width: 60%; }\r
            #wudi-loader .loader-card .c-line.l2 { width: 40%; }\r
            \r
            #wudi-loader .lc-1 { width: 120px; height: 48px; top: 50%; left: 50%; margin: -120px 0 0 -180px; transform: rotate(-8deg); animation: lc1Float 3.5s ease-in-out infinite; }\r
            #wudi-loader .lc-2 { width: 100px; height: 40px; top: 50%; left: 50%; margin: 20px 0 0 140px; transform: rotate(5deg); animation: lc2Float 4s ease-in-out infinite; }\r
            #wudi-loader .lc-3 { width: 80px; height: 32px; top: 50%; left: 50%; margin: 90px 0 0 -100px; transform: rotate(-3deg); animation: lc3Float 5s ease-in-out infinite; }\r
            @media (max-width: 768px) { #wudi-loader .loader-card { display: none; } }\r
            \r
            @keyframes lc1Float { 0%, 100% { margin-top: -120px; } 50% { margin-top: -128px; } }\r
            @keyframes lc2Float { 0%, 100% { margin-top: 20px; } 50% { margin-top: 28px; } }\r
            @keyframes lc3Float { 0%, 100% { margin-top: 90px; } 50% { margin-top: 84px; } }\r
            \r
            /* Ripple Circles */\r
            #wudi-loader .loader-ripple {\r
                position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);\r
                border-radius: 50%; pointer-events: none; opacity: 0; width: 0; height: 0;\r
            }\r
            \r
            /* Flash */\r
            #wudi-loader .loader-flash {\r
                position: absolute; top: 0; left: 0; width: 100%; height: 100%;\r
                background: #fff; z-index: 20; pointer-events: none; opacity: 0;\r
                transition: opacity 0.25s ease;\r
            }\r
            \r
            /* Reduced Motion */\r
            @media (prefers-reduced-motion: reduce) {\r
                #wudi-loader .logo-char, #wudi-loader .logo-dot, #wudi-loader .loader-tagline, \r
                #wudi-loader .loader-progress-wrap, #wudi-loader .loader-content, \r
                #wudi-loader .panel-top, #wudi-loader .panel-bottom {\r
                    transition: opacity 0.5s ease !important;\r
                    transform: none !important; filter: none !important;\r
                }\r
                #wudi-loader .loader-gradient, #wudi-loader .loader-card, #wudi-loader .loader-ripple, #wudi-loader .loader-flash {\r
                    display: none !important;\r
                }\r
            }\r
        </style>\r
\r
        <div class="loader-ambient">\r
            <svg class="loader-noise" xmlns="http://www.w3.org/2000/svg">\r
                <filter id="noiseFilter"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch"/></filter>\r
                <rect width="100%" height="100%" filter="url(#noiseFilter)" />\r
            </svg>\r
            <div class="loader-gradient"></div>\r
            <div class="corner-accents"></div>\r
            <div class="corner-accents-br"></div>\r
        </div>\r
\r
        <div class="panel-top" id="wl-pt"></div>\r
        <div class="panel-bottom" id="wl-pb"></div>\r
\r
        <div class="loader-ripple" id="wl-r1"></div>\r
        <div class="loader-ripple" id="wl-r2"></div>\r
        <div class="loader-ripple" id="wl-r3"></div>\r
        \r
        <div class="loader-card lc-1"><div class="c-dot"></div><div class="c-line l1"></div><div class="c-line l2"></div></div>\r
        <div class="loader-card lc-2"><div class="c-dot"></div><div class="c-line l1"></div><div class="c-line l2"></div></div>\r
        <div class="loader-card lc-3"><div class="c-dot"></div><div class="c-line l1"></div><div class="c-line l2"></div></div>\r
\r
        <div class="loader-content" id="wl-content">\r
            <div class="loader-logo" id="wl-logo">\r
                <span class="logo-char" id="wl-c1">W</span>\r
                <span class="logo-char" id="wl-c2">u</span>\r
                <span class="logo-char" id="wl-c3">d</span>\r
                <span class="logo-char" id="wl-c4">i</span>\r
                <span class="logo-dot" id="wl-dot">.</span>\r
            </div>\r
            <div class="loader-tagline" id="wl-tag">What U Do It</div>\r
            <div class="loader-progress-wrap" id="wl-pwrap">\r
                <div class="loader-progress-fill" id="wl-pfill">\r
                    <div class="loader-progress-glow"></div>\r
                </div>\r
                <div class="loader-progress-glow-bg" id="wl-pglow"></div>\r
            </div>\r
        </div>\r
        \r
        <div class="loader-flash" id="wl-flash"></div>\r
\r
        <script>\r
            (function() {\r
                const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;\r
                const isVisited = sessionStorage.getItem('wudi-visited') === 'true';\r
                \r
                const loader = document.getElementById('wudi-loader');\r
                const pTop = document.getElementById('wl-pt');\r
                const pBot = document.getElementById('wl-pb');\r
                const content = document.getElementById('wl-content');\r
                const chars = [document.getElementById('wl-c1'), document.getElementById('wl-c2'), document.getElementById('wl-c3'), document.getElementById('wl-c4')];\r
                const dot = document.getElementById('wl-dot');\r
                const logo = document.getElementById('wl-logo');\r
                const tag = document.getElementById('wl-tag');\r
                const pwrap = document.getElementById('wl-pwrap');\r
                const pfill = document.getElementById('wl-pfill');\r
                const pglow = document.getElementById('wl-pglow');\r
                const flash = document.getElementById('wl-flash');\r
                const cards = document.querySelectorAll('#wudi-loader .loader-card');\r
                const ripples = [document.getElementById('wl-r1'), document.getElementById('wl-r2'), document.getElementById('wl-r3')];\r
                \r
                document.body.style.overflow = 'hidden'; // lock scroll\r
                \r
                const t = (fn, delay) => setTimeout(fn, delay);\r
                \r
                function endSequence() {\r
                    t(() => {\r
                        loader.style.pointerEvents = 'none';\r
                        loader.style.display = 'none';\r
                        document.body.style.overflow = '';\r
                        document.body.classList.add('wudi-loaded');\r
                        sessionStorage.setItem('wudi-visited', 'true');\r
                        document.body.dispatchEvent(new Event('wudi-loaded-event'));\r
                    }, 3200);\r
                }\r
\r
                if (isReduced || isVisited) {\r
                    // Quick entrance\r
                    t(() => { pTop.style.transform = 'translateY(0)'; pBot.style.transform = 'translateY(0)'; }, 0);\r
                    t(() => { \r
                        chars.forEach(c => { c.style.opacity = '1'; c.style.transform = 'translateY(0) scale(1)'; c.style.filter = 'blur(0)'; });\r
                        dot.style.opacity = '1'; dot.style.transform = 'scale(1)'; \r
                    }, 100);\r
                    \r
                    // Quick exit\r
                    t(() => { content.style.opacity = '0'; }, 800);\r
                    t(() => { pTop.style.transform = 'translateY(-100%)'; pBot.style.transform = 'translateY(100%)'; }, 900);\r
                    \r
                    t(() => {\r
                        loader.style.pointerEvents = 'none';\r
                        loader.style.display = 'none';\r
                        document.body.style.overflow = '';\r
                        document.body.classList.add('wudi-loaded');\r
                        sessionStorage.setItem('wudi-visited', 'true');\r
                        document.body.dispatchEvent(new Event('wudi-loaded-event'));\r
                    }, 1500);\r
                    return;\r
                }\r
                \r
                // PHASE 1: BACKGROUND REVEAL\r
                t(() => { pTop.style.transform = 'translateY(0)'; pBot.style.transform = 'translateY(0)'; }, 0);\r
                \r
                // PHASE 2: LOGO BUILD\r
                chars.forEach((c, i) => {\r
                    t(() => { c.style.opacity = '1'; c.style.transform = 'translateY(0) scale(1)'; c.style.filter = 'blur(0)'; }, 400 + i * 120);\r
                });\r
                \r
                t(() => { \r
                    dot.style.opacity = '1'; \r
                    dot.style.transform = 'scale(1.4)';\r
                    dot.style.boxShadow = '0 0 20px rgba(217,64,64,0.6)';\r
                    t(() => { dot.style.transform = 'scale(1)'; }, 150);\r
                    t(() => { dot.style.boxShadow = '0 0 0px transparent'; }, 600);\r
                }, 900);\r
                \r
                t(() => { logo.style.transform = 'scale(1.03)'; t(() => { logo.style.transform = 'scale(1)'; }, 300); }, 1050);\r
                \r
                // PHASE 3: TAGLINE & PROGRESS\r
                t(() => { tag.style.opacity = '1'; tag.style.letterSpacing = '5px'; }, 1100);\r
                \r
                t(() => { \r
                    pwrap.style.opacity = '1';\r
                    \r
                    // Progress Fill Animation\r
                    let start = performance.now();\r
                    function step(now) {\r
                        let elapsed = now - start;\r
                        if (elapsed > 900) { pfill.style.width = '100%'; return; }\r
                        \r
                        let progress = 0;\r
                        if (elapsed <= 300) progress = (elapsed / 300) * 30; // fast ease-out conceptually\r
                        else if (elapsed <= 700) progress = 30 + ((elapsed - 300) / 400) * 45; // medium linear\r
                        else progress = 75 + ((elapsed - 700) / 200) * 20; // slow ease-in conceptually\r
                        \r
                        pfill.style.width = \`\${progress}%\`;\r
                        requestAnimationFrame(step);\r
                    }\r
                    requestAnimationFrame(step);\r
                }, 1300);\r
                \r
                t(() => { cards.forEach(c => { c.style.opacity = '0.6'; }); }, 1400);\r
                \r
                // PHASE 4: COMPLETION PULSE\r
                t(() => {\r
                    pwrap.style.opacity = '0';\r
                    pglow.style.width = '160px'; pglow.style.height = '160px'; pglow.style.opacity = '1';\r
                    t(() => { pglow.style.opacity = '0'; }, 300);\r
                    \r
                    tag.style.opacity = '0'; tag.style.transform = 'translateY(-10px)';\r
                    \r
                    logo.style.transform = 'scale(1.08)'; \r
                    dot.style.filter = 'brightness(1.5)';\r
                    t(() => { logo.style.transform = 'scale(0.95)'; }, 200);\r
                    t(() => { logo.style.transform = 'scale(1)'; dot.style.filter = 'brightness(1)'; }, 400);\r
                }, 2200);\r
                \r
                t(() => {\r
                    ripples.forEach((r, i) => {\r
                        t(() => {\r
                            r.style.opacity = '0.8';\r
                            r.style.border = \`1px solid rgba(245,239,232,\${[0.25, 0.15, 0.08][i]})\`;\r
                            r.style.transition = 'width 0.7s ease-out, height 0.7s ease-out, opacity 0.7s ease-out';\r
                            r.style.width = '300px'; r.style.height = '300px'; r.style.opacity = '0';\r
                        }, i * 60);\r
                    });\r
                }, 2300);\r
                \r
                // PHASE 5: EXIT SEQUENCE\r
                t(() => {\r
                    content.style.transform = 'scale(8)';\r
                    content.style.filter = 'blur(20px)';\r
                    content.style.opacity = '0';\r
                    cards.forEach(c => { c.style.opacity = '0'; c.style.transform = 'translateY(-20px)'; });\r
                }, 2600);\r
                \r
                t(() => {\r
                    pTop.style.transform = 'translateY(-100%)';\r
                    pBot.style.transform = 'translateY(100%)';\r
                    \r
                    t(() => { flash.style.opacity = '0.15'; t(() => { flash.style.opacity = '0'; }, 250); }, 60);\r
                }, 2700);\r
                \r
                endSequence();\r
                \r
            })();\r
        <\/script>\r
    </div>\r
\r
    <!-- Custom Cursor -->\r
    <div class="cursor-trail-container" id="cursor-trail-container"></div>\r
    <div class="cursor-outer" id="cursor-outer"><span class="cursor-text">Click</span></div>\r
    <div class="cursor-inner" id="cursor-inner"></div>\r
\r
    <!-- Section 1: Sticky Nav -->\r
    <nav class="navbar" id="navbar">\r
        <div class="nav-content">\r
            <div class="logo">Wudi<span>.</span></div>\r
            <div class="nav-links">\r
                <a href="#features" class="nav-link">Features</a>\r
                <a href="#how-it-works" class="nav-link">How It Works</a>\r
                <a href="#team" class="nav-link">Team</a>\r
                <a href="#download" class="nav-link">Download</a>\r
            </div>\r
            <a href="#download" class="btn btn-dark nav-btn">Get Started</a>\r
        </div>\r
    </nav>\r
\r
    <!-- Section 2: Hero Section -->\r
    <section class="hero" id="hero">\r
        <div class="hero-bg-blob"></div>\r
        <div class="hero-bg-dots"></div>\r
\r
        <div class="hero-content">\r
            <div class="hero-left">\r
                <div class="badge animate-on-load delay-1">✦ Productivity App</div>\r
                <h1 class="hero-title">\r
                    <div class="line-wrap"><span class="line animate-clip delay-2">Organize Your Tasks,</span></div>\r
                    <div class="line-wrap"><span class="line animate-clip delay-3">Together or <span\r
                                class="hover-color-pulse">Alone.</span></span></div>\r
                </h1>\r
                <p class="hero-sub animate-fade delay-4">\r
                    WUDI helps you manage daily tasks, set priorities, and collaborate with your team — all in one\r
                    clean, simple app.\r
                </p>\r
                <div class="hero-actions animate-fade-up delay-5">\r
                    <a href="#download" class="btn btn-dark btn-lg hover-arrow-btn">\r
                        Download App <span class="arrow-icon">→</span>\r
                    </a>\r
                    <a href="#how-it-works" class="btn btn-outline btn-lg slide-fill-btn">\r
                        See How It Works <span class="arrow-slide">→</span>\r
                    </a>\r
                </div>\r
                <div class="social-proof animate-fade delay-6">\r
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#E8A838"\r
                        stroke="#E8A838" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"\r
                        style="margin-right:4px; vertical-align: text-bottom;">\r
                        <polygon\r
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />\r
                    </svg> Trusted by 10,000+ productive users\r
                </div>\r
            </div>\r
\r
            <div class="hero-right">\r
                <!-- Parallax Wrapper -->\r
                <div class="hero-parallax parallax-phone">\r
                    <!-- Phone Mockup Container -->\r
                    <div class="phone-mockup animate-phone delay-p" id="hero-phone">\r
                        <div class="phone-bezel">\r
                            <div class="dynamic-island"></div>\r
\r
                            <!-- WUDI Home Screen Content -->\r
                            <div class="screen-content bg-cream">\r
                                <div class="screen-header">\r
                                    <div class="greeting">Hello, Firas!</div>\r
                                    <div class="avatar"></div>\r
                                </div>\r
\r
                                <div class="calendar-strip">\r
                                    <div class="cal-day active"><span>Mon</span><strong>12</strong></div>\r
                                    <div class="cal-day"><span>Tue</span><strong>13</strong></div>\r
                                    <div class="cal-day"><span>Wed</span><strong>14</strong></div>\r
                                    <div class="cal-day"><span>Thu</span><strong>15</strong></div>\r
                                    <div class="cal-day"><span>Fri</span><strong>16</strong></div>\r
                                </div>\r
\r
                                <div class="section-title">Focus Today</div>\r
                                <div class="focus-card">\r
                                    <div class="priority-badge high">! High Priority</div>\r
                                    <div class="task-name">Finalisasi UI/UX</div>\r
                                    <div class="task-time">13:00 - 14:00 PM</div>\r
                                </div>\r
\r
                                <div class="section-title mt-4">Today Task</div>\r
                                <div class="task-list">\r
                                    <div class="task-item">\r
                                        <div class="checkbox"></div>\r
                                        <div class="t-info">\r
                                            <div class="t-name">Daily Scrum 1</div>\r
                                            <div class="t-time">1:00 PM</div>\r
                                        </div>\r
                                        <div class="priority-badge-sm high">! High</div>\r
                                    </div>\r
                                    <div class="task-item">\r
                                        <div class="checkbox"></div>\r
                                        <div class="t-info">\r
                                            <div class="t-name">Meeting Client</div>\r
                                            <div class="t-time">3:00 PM</div>\r
                                        </div>\r
                                        <div class="priority-badge-sm med">! Med</div>\r
                                    </div>\r
                                </div>\r
\r
                                <div class="fab-btn">+</div>\r
                                <div class="bottom-nav">\r
                                    <div class="nav-item active">Home</div>\r
                                    <div class="nav-item">Calendar</div>\r
                                    <div class="nav-item">Teams</div>\r
                                </div>\r
                            </div>\r
                        </div>\r
                    </div>\r
\r
                    <!-- Floating Elements -->\r
                    <div class="floating-card card-1 delay-f1">\r
                        <div class="f-icon"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"\r
                                viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"\r
                                stroke-linecap="round" stroke-linejoin="round">\r
                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />\r
                                <polyline points="22 4 12 14.01 9 11.01" />\r
                            </svg></div>\r
                        <div class="f-text">Daily Scrum 2</div>\r
                        <div class="f-badge"><svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"\r
                                viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"\r
                                stroke-linecap="round" stroke-linejoin="round"\r
                                style="margin-right: 4px; vertical-align: middle;">\r
                                <circle cx="12" cy="12" r="10" />\r
                            </svg> High Priority</div>\r
                    </div>\r
                    <div class="floating-card card-2 delay-f2">\r
                        <div class="f-icon"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"\r
                                viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"\r
                                stroke-linecap="round" stroke-linejoin="round">\r
                                <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />\r
                                <line x1="16" x2="16" y1="2" y2="6" />\r
                                <line x1="8" x2="8" y1="2" y2="6" />\r
                                <line x1="3" x2="21" y1="10" y2="10" />\r
                                <path d="M8 14h.01" />\r
                                <path d="M12 14h.01" />\r
                                <path d="M16 14h.01" />\r
                                <path d="M8 18h.01" />\r
                                <path d="M12 18h.01" />\r
                                <path d="M16 18h.01" />\r
                            </svg></div>\r
                        <div class="f-text">Focus Today<br><span>13:00–14:00 PM</span></div>\r
                    </div>\r
                </div>\r
            </div>\r
        </div>\r
    </section>\r
\r
    <!-- Section 3: Stats Bar -->\r
    <section class="stats-bar scroll-trigger">\r
        <div class="stat-item">\r
            <div class="stat-num" data-target="10000" data-suffix="K+">0</div>\r
            <div class="stat-label">Users</div>\r
        </div>\r
        <div class="stat-divider"></div>\r
        <div class="stat-item">\r
            <div class="stat-num" data-target="50000" data-suffix="K+">0</div>\r
            <div class="stat-label">Tasks Done</div>\r
        </div>\r
        <div class="stat-divider"></div>\r
        <div class="stat-item">\r
            <div class="stat-num" data-target="99" data-suffix="%">0</div>\r
            <div class="stat-label">Satisfaction</div>\r
        </div>\r
        <div class="stat-divider"></div>\r
        <div class="stat-item">\r
            <div class="stat-num" data-target="1" data-suffix=" Platforms">0</div>\r
            <div class="stat-label">Android</div>\r
        </div>\r
    </section>\r
\r
    <!-- Section 4: Features Grid -->\r
    <section class="features" id="features">\r
        <div class="section-header scroll-trigger">\r
            <h2 class="h2-title clip-reveal">Everything You Need to Stay Productive</h2>\r
            <p class="sub-title fade-up">WUDI brings personal focus and team collaboration into one seamless experience.\r
            </p>\r
        </div>\r
\r
        <div class="features-grid">\r
            <!-- Card 1 -->\r
            <div class="feature-card scroll-trigger-stagger">\r
                <div class="f-icon-lg">\r
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none"\r
                        stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">\r
                        <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />\r
                        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />\r
                        <path d="M12 11h4" />\r
                        <path d="M12 16h4" />\r
                        <path d="M8 11h.01" />\r
                        <path d="M8 16h.01" />\r
                    </svg>\r
                </div>\r
                <h3>Personal Task List</h3>\r
                <p>Create and organize your daily tasks with custom priorities</p>\r
            </div>\r
            <!-- Card 2 -->\r
            <div class="feature-card scroll-trigger-stagger">\r
                <div class="f-icon-lg">\r
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none"\r
                        stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">\r
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />\r
                        <circle cx="9" cy="7" r="4" />\r
                        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />\r
                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />\r
                    </svg>\r
                </div>\r
                <h3>Team Collaboration</h3>\r
                <p>Invite members, assign tasks, track team progress</p>\r
            </div>\r
            <!-- Card 3 -->\r
            <div class="feature-card scroll-trigger-stagger">\r
                <div class="f-icon-lg">\r
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none"\r
                        stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">\r
                        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />\r
                    </svg>\r
                </div>\r
                <h3>Priority Levels</h3>\r
                <p>Color-coded High, Medium, Low badges keep you focused</p>\r
            </div>\r
            <!-- Card 4 -->\r
            <div class="feature-card scroll-trigger-stagger">\r
                <div class="f-icon-lg">\r
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none"\r
                        stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">\r
                        <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />\r
                        <line x1="16" x2="16" y1="2" y2="6" />\r
                        <line x1="8" x2="8" y1="2" y2="6" />\r
                        <line x1="3" x2="21" y1="10" y2="10" />\r
                        <path d="M8 14h.01" />\r
                        <path d="M12 14h.01" />\r
                        <path d="M16 14h.01" />\r
                        <path d="M8 18h.01" />\r
                        <path d="M12 18h.01" />\r
                        <path d="M16 18h.01" />\r
                    </svg>\r
                </div>\r
                <h3>Calendar View</h3>\r
                <p>See your full week and manage time visually</p>\r
            </div>\r
            <!-- Card 5 -->\r
            <div class="feature-card scroll-trigger-stagger">\r
                <div class="f-icon-lg">\r
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none"\r
                        stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">\r
                        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />\r
                        <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />\r
                    </svg>\r
                </div>\r
                <h3>Smart Reminders</h3>\r
                <p>Get notified before deadlines sneak up on you</p>\r
            </div>\r
            <!-- Card 6 -->\r
            <div class="feature-card scroll-trigger-stagger">\r
                <div class="f-icon-lg">\r
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none"\r
                        stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">\r
                        <circle cx="11" cy="11" r="8" />\r
                        <path d="m21 21-4.3-4.3" />\r
                    </svg>\r
                </div>\r
                <h3>Quick Search</h3>\r
                <p>Find any task or team instantly</p>\r
            </div>\r
        </div>\r
    </section>\r
\r
    <!-- Section 5: How It Works (Zigzag) -->\r
    <section class="how-it-works" id="how-it-works">\r
        <div class="section-header scroll-trigger">\r
            <h2 class="h2-title clip-reveal">Simple. Powerful. Beautiful.</h2>\r
            <p class="sub-title fade-up">Three steps to a more productive you.</p>\r
        </div>\r
\r
        <div class="steps-container">\r
            <!-- Vertical Line -->\r
            <div class="progress-line-container">\r
                <div class="progress-line" id="progress-line"></div>\r
                <div class="progress-node node-1"></div>\r
                <div class="progress-node node-2"></div>\r
                <div class="progress-node node-3"></div>\r
            </div>\r
\r
            <!-- Step 1 -->\r
            <div class="step-row" id="step-1">\r
                <div class="step-text scroll-left">\r
                    <div class="step-number">01</div>\r
                    <h2>Create Your Account</h2>\r
                    <p>Sign up in seconds with just your name, email, and password. Your productivity journey starts\r
                        here.</p>\r
                </div>\r
                <div class="step-phone scroll-right">\r
                    <div class="auth-phone-group">\r
                        <div class="phone-mockup phone-left parallax-sm">\r
                            <div class="phone-bezel">\r
                                <div class="dynamic-island"></div>\r
                                <div class="screen-content bg-cream" style="padding-top: 20px;">\r
                                    <div class="auth-logo gradient-logo">Wudi<span class="dot" style="color:var(--accent-red)">.</span></div>\r
                                    <p class="auth-sub">Sign in to continue your productivity<br>journey with FocusFlow.</p>\r
\r
                                    <div class="auth-inputs">\r
                                        <div class="auth-input light">\r
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>\r
                                            <span class="placeholder">Enter Your Email</span>\r
                                        </div>\r
                                        <div class="auth-input light">\r
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>\r
                                            <span class="placeholder">Enter Your Password</span>\r
                                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-left:auto; opacity:0.5;"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>\r
                                        </div>\r
                                    </div>\r
                                    <div class="auth-forgot">Forgot Password?</div>\r
\r
                                    <div class="btn-mockup dark" style="margin-top: 12px; height: 44px; border-radius: 12px;">Login</div>\r
                                    <div class="auth-switch">Don't Have An Account? <strong>Sign-Up</strong></div>\r
                                </div>\r
                            </div>\r
                        </div>\r
\r
                        <div class="phone-mockup phone-right parallax-sm">\r
                            <div class="phone-bezel">\r
                                <div class="dynamic-island"></div>\r
                                <div class="screen-content bg-cream" style="padding-top: 20px;">\r
                                    <div class="auth-logo gradient-logo">Wudi<span class="dot" style="color:var(--accent-red)">.</span></div>\r
                                    <p class="auth-sub">Start your journey to better productivity<br>with FocusFlow.</p>\r
\r
                                    <div class="auth-inputs">\r
                                        <div class="auth-input dark">\r
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>\r
                                            <span class="placeholder">Enter Your Fullname</span>\r
                                        </div>\r
                                        <div class="auth-input dark">\r
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>\r
                                            <span class="placeholder">Enter Your Email</span>\r
                                        </div>\r
                                        <div class="auth-input dark">\r
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>\r
                                            <span class="placeholder">Create Your Password</span>\r
                                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-left:auto; opacity:0.5;"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>\r
                                        </div>\r
                                    </div>\r
\r
                                    <div class="btn-mockup btn-auth-light" style="margin-top: 16px; height: 44px; border-radius: 12px; box-shadow: 0 4px 10px rgba(0,0,0,0.1);">Sign-Up</div>\r
                                    <div class="auth-switch">Already Have An Account? <strong>Login</strong></div>\r
                                </div>\r
                            </div>\r
                        </div>\r
                    </div>\r
                </div>\r
            </div>\r
\r
            <!-- Step 2 -->\r
            <div class="step-row reverse" id="step-2">\r
                <div class="step-text scroll-right">\r
                    <div class="step-number">02</div>\r
                    <h2>Add Tasks & Set Priorities</h2>\r
                    <p>Create personal tasks or team tasks. Set due dates, times, and priority levels — High, Medium, or\r
                        Low.</p>\r
                </div>\r
                <div class="step-phone scroll-left">\r
                    <div class="phone-mockup parallax-sm">\r
                        <div class="phone-bezel">\r
                            <div class="dynamic-island"></div>\r
                            <div class="screen-content bg-cream">\r
                                <div class="screen-header-left">\r
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="back-icon"><polyline points="15 18 9 12 15 6"></polyline></svg>\r
                                    <span class="title-center">Create New Task</span>\r
                                </div>\r
                                <div class="input-group">\r
                                    <div class="lbl">Task Title</div>\r
                                    <div class="input-mockup">Enter task name...</div>\r
                                </div>\r
                                <div class="input-group">\r
                                    <div class="lbl">Description</div>\r
                                    <div class="input-mockup area">Write details about your task here...</div>\r
                                </div>\r
                                <div class="flex-row">\r
                                    <div class="input-group" style="flex:1;">\r
                                        <div class="lbl">Due Date</div>\r
                                        <div class="input-mockup"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg> Oct 24, 2023</div>\r
                                    </div>\r
                                    <div class="input-group" style="flex:1;">\r
                                        <div class="lbl">Time</div>\r
                                        <div class="input-mockup"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> 10:00 AM</div>\r
                                    </div>\r
                                </div>\r
                                <div class="input-group mt-2">\r
                                    <div class="lbl" style="text-align:center;">Priority</div>\r
                                    <div class="flex-row">\r
                                        <div class="badge-mockup prio"><div class="dot-prio red">!</div> High</div>\r
                                        <div class="badge-mockup prio"><div class="dot-prio yellow">!</div> Medium</div>\r
                                        <div class="badge-mockup prio"><div class="dot-prio green"><svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="6" x2="20" y2="6"></line><line x1="4" y1="18" x2="20" y2="18"></line></svg></div> Low</div>\r
                                    </div>\r
                                </div>\r
                                <div class="btn-mockup dark mt-4" style="border-radius:12px; height:44px;">Create Task</div>\r
                            </div>\r
                        </div>\r
                    </div>\r
                </div>\r
            </div>\r
\r
            <!-- Step 3 -->\r
            <div class="step-row" id="step-3">\r
                <div class="step-text scroll-left">\r
                    <div class="step-number">03</div>\r
                    <h2>Collaborate with Your Team</h2>\r
                    <p>Invite members to your project team, assign tasks, track progress bars, and achieve goals\r
                        together.</p>\r
                </div>\r
                <div class="step-phone scroll-right">\r
                    <div class="phone-mockup parallax-sm">\r
                        <div class="phone-bezel">\r
                            <div class="dynamic-island"></div>\r
                            <div class="screen-content bg-cream">\r
                                <div class="screen-header text-center" style="font-size:18px;">Project Team</div>\r
                                <div class="search-bar">\r
                                    <span>Search</span>\r
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>\r
                                </div>\r
                                \r
                                <div class="section-title-row mt-4">\r
                                    <span class="title">Invitation Pending</span>\r
                                    <span class="badge-pill">2 New</span>\r
                                </div>\r
                                <div class="invite-card">\r
                                    <div class="icon-box"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg></div>\r
                                    <div class="info">\r
                                        <strong>Marketing Strategy</strong>\r
                                        <span>Invited by Firas.</span>\r
                                    </div>\r
                                    <div class="actions">\r
                                        <div class="btn-icon x"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></div>\r
                                        <div class="btn-icon check"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg></div>\r
                                    </div>\r
                                </div>\r
                                <div class="invite-card">\r
                                    <div class="icon-box"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg></div>\r
                                    <div class="info">\r
                                        <strong>Frontend Devs</strong>\r
                                        <span>Invited by Aqila.</span>\r
                                    </div>\r
                                    <div class="actions">\r
                                        <div class="btn-icon x"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></div>\r
                                        <div class="btn-icon check"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg></div>\r
                                    </div>\r
                                </div>\r
                                \r
                                <div class="section-title-row mt-4">\r
                                    <span class="title">Tim Project</span>\r
                                </div>\r
                                <div class="team-card-lg">\r
                                    <div class="tc-header">\r
                                        <div class="icon-box"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="4"></circle><line x1="4.93" y1="4.93" x2="9.17" y2="9.17"></line><line x1="14.83" y1="14.83" x2="19.07" y2="19.07"></line><line x1="14.83" y1="9.17" x2="19.07" y2="4.93"></line><line x1="14.83" y1="9.17" x2="18.36" y2="5.64"></line><line x1="4.93" y1="19.07" x2="9.17" y2="14.83"></line></svg></div>\r
                                        <div class="info">\r
                                            <strong>Design Team</strong>\r
                                            <span>App Redesign Q3</span>\r
                                        </div>\r
                                        <div class="dots"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg></div>\r
                                    </div>\r
                                    <div class="tc-footer">\r
                                        <div class="avatars-overlap">\r
                                            <div class="av"></div><div class="av"></div><div class="av"></div>\r
                                            <div class="av-more">+4</div>\r
                                        </div>\r
                                        <div class="percent">75%</div>\r
                                    </div>\r
                                    <div class="progress-bar-mockup"><div class="fill" style="width: 75%"></div></div>\r
                                </div>\r
                                <div class="team-card-lg">\r
                                    <div class="tc-header">\r
                                        <div class="icon-box"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg></div>\r
                                        <div class="info">\r
                                            <strong>Development Squad</strong>\r
                                            <span>API Integration</span>\r
                                        </div>\r
                                        <div class="dots"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg></div>\r
                                    </div>\r
                                    <div class="tc-footer">\r
                                        <div class="avatars-overlap">\r
                                            <div class="av"></div><div class="av"></div>\r
                                            <div class="av-more">+2</div>\r
                                        </div>\r
                                        <div class="percent">32%</div>\r
                                    </div>\r
                                    <div class="progress-bar-mockup"><div class="fill" style="width: 32%"></div></div>\r
                                </div>\r
                                \r
                                <div class="custom-bottom-nav">\r
                                    <div class="nav-item"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path></svg>Home</div>\r
                                    <div class="nav-item"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>Calendar</div>\r
                                    <div class="nav-fab"><div class="fab-inner">+</div><span>Create Task<br>Individu</span></div>\r
                                    <div class="nav-item"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="20" y1="8" x2="20" y2="14"></line><line x1="23" y1="11" x2="17" y2="11"></line></svg>Create Team</div>\r
                                    <div class="nav-item active"><div class="bg"></div><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>Project Team</div>\r
                                </div>\r
                            </div>\r
                        </div>\r
                    </div>\r
                </div>\r
            </div>\r
        </div>\r
    </section>\r
\r
    <!-- Section 6: Dark Feature Highlight -->\r
    <section class="dark-feature">\r
        <div class="bg-circles">\r
            <div class="circle-right"></div>\r
            <div class="circle-left"></div>\r
        </div>\r
\r
        <div class="df-content">\r
            <div class="df-left">\r
                <div class="badge-outline scroll-fade">✦ Task Detail</div>\r
                <h2 class="h2-white scroll-clip">Know exactly what to do, and when.</h2>\r
                <p class="df-body scroll-up">Tap any task to see full details — priority level, time, description, and\r
                    quick actions to delete or edit.</p>\r
\r
                <ul class="checkpoints">\r
                    <li class="scroll-left-stagger"><span class="check">✓</span> View task priority and scheduled time\r
                    </li>\r
                    <li class="scroll-left-stagger"><span class="check">✓</span> Read full task description</li>\r
                    <li class="scroll-left-stagger"><span class="check">✓</span> Delete or edit tasks instantly</li>\r
                </ul>\r
\r
                <a href="#download" class="btn btn-white btn-lg mt-4 scroll-scale">Try It Free →</a>\r
            </div>\r
\r
            <div class="df-right phone-group">\r
                <!-- Phone 1: Today Task -->\r
                <div class="phone-mockup phone-left scroll-up-delay-1">\r
                    <div class="phone-bezel dark-mode">\r
                        <div class="dynamic-island"></div>\r
                        <div class="screen-content bg-dark">\r
                            <div class="screen-header-left">\r
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="back-icon"><polyline points="15 18 9 12 15 6"></polyline></svg>\r
                                <span class="title-center">Today Task</span>\r
                            </div>\r
                            \r
                            <div class="tabs-mockup mt-4">\r
                                <div class="tab active">Individu</div>\r
                                <div class="tab">Team</div>\r
                            </div>\r
                            \r
                            <div class="task-list mt-4">\r
                                <div class="task-item-large">\r
                                    <div class="checkbox"></div>\r
                                    <div class="t-info">\r
                                        <div class="t-name">Daily Scrum 2</div>\r
                                        <div class="t-meta"><span class="badge-sm high">! High Priority</span> 1:00 PM</div>\r
                                        <div class="t-desc">Description : Meet bersama team melalui zoom membahas blabla</div>\r
                                    </div>\r
                                </div>\r
                                <div class="task-item-large">\r
                                    <div class="checkbox"></div>\r
                                    <div class="t-info">\r
                                        <div class="t-name">UI / UX</div>\r
                                        <div class="t-meta"><span class="badge-sm med">! Medium</span> 1:00 PM</div>\r
                                        <div class="t-desc">Description : Diskusi terkait ui ux project pdbl</div>\r
                                    </div>\r
                                </div>\r
                                <div class="task-item-large">\r
                                    <div class="checkbox"></div>\r
                                    <div class="t-info">\r
                                        <div class="t-name">Bahasa Indonesia</div>\r
                                        <div class="t-meta"><span class="badge-sm low"><svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="6" x2="20" y2="6"></line><line x1="4" y1="18" x2="20" y2="18"></line></svg> Low</span> 1:00 PM</div>\r
                                        <div class="t-desc">Description : Tugas Bahasa indonesia essay</div>\r
                                    </div>\r
                                </div>\r
                            </div>\r
                            <div class="fab-btn-mockup">+</div>\r
                        </div>\r
                    </div>\r
                </div>\r
\r
                <!-- Phone 2: Task Detail -->\r
                <div class="phone-mockup phone-right scroll-up-delay-2">\r
                    <div class="phone-bezel">\r
                        <div class="dynamic-island"></div>\r
                        <div class="screen-content bg-cream popup-mockup-wrapper" style="padding:0; overflow:hidden;">\r
                            <div class="faded-tasks" style="padding: 20px 16px;">\r
                                <div class="screen-header-left opacity-50">\r
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="back-icon"><polyline points="15 18 9 12 15 6"></polyline></svg>\r
                                    <span class="title-center">Today Task</span>\r
                                </div>\r
                                <div class="tabs-mockup mt-4 opacity-50">\r
                                    <div class="tab active">Individu</div>\r
                                    <div class="tab">Team</div>\r
                                </div>\r
                                <div class="task-list mt-4 opacity-50">\r
                                    <div class="task-item-large"><div class="checkbox"></div><div class="t-info"><div class="t-name">Daily Scrum 2</div><div class="t-meta"><span class="badge-sm high">! High Priority</span> 1:00 PM</div><div class="t-desc">Description : Meet bersama team melalui zoom...</div></div></div>\r
                                    <div class="task-item-large"><div class="checkbox"></div><div class="t-info"><div class="t-name">UI / UX</div><div class="t-meta"><span class="badge-sm med">! Medium</span> 1:00 PM</div><div class="t-desc">Description : Diskusi terkait ui ux project...</div></div></div>\r
                                </div>\r
                            </div>\r
                            \r
                            <div class="popup-bottom-sheet">\r
                                <div class="drag-handle"></div>\r
                                <h3 class="popup-title">Daily Scrum 2</h3>\r
                                <div class="badge-pill high mb-4">! High Priority</div>\r
                                \r
                                <div class="time-row mt-4">\r
                                    <div class="icon-circle"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg></div>\r
                                    <div class="time-text">\r
                                        <div class="lbl">TIME</div>\r
                                        <div class="val">1:00 PM</div>\r
                                    </div>\r
                                </div>\r
                                \r
                                <div class="desc-label mt-4">Description</div>\r
                                <div class="desc-box">Meet bersama team melalui zoom membahas bllabla</div>\r
                                \r
                                <div class="flex-row bottom-actions-sheet">\r
                                    <div class="btn-mockup red" style="margin-top:0;"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:6px;"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg> Delete</div>\r
                                    <div class="btn-mockup dark" style="margin-top:0;"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:6px;"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg> Edit</div>\r
                                </div>\r
                            </div>\r
                        </div>\r
                    </div>\r
                </div>\r
            </div>\r
        </div>\r
    </section>\r
\r
    <!-- Section 7: Team Highlight -->\r
    <section class="team-highlight" id="team">\r
        <div class="section-header scroll-trigger">\r
            <h2 class="h2-title clip-words">Built for Teams, Designed for Individuals.</h2>\r
            <p class="sub-title fade-up">Whether flying solo or leading a squad, WUDI adapts to you.</p>\r
        </div>\r
\r
        <div class="large-phone-container scroll-trigger">\r
            <div class="phone-mockup large-phone">\r
                <div class="phone-bezel">\r
                    <div class="dynamic-island"></div>\r
                    <div class="screen-content bg-cream">\r
                        <div class="screen-header text-center">Project Team</div>\r
                        <div class="invitation-card mt-2">\r
                            <div class="t-name">Marketing Strategy</div>\r
                            <div class="flex-row">\r
                                <div class="btn-mockup sm outline">Decline</div>\r
                                <div class="btn-mockup sm dark">Accept</div>\r
                            </div>\r
                        </div>\r
                        <div class="team-card mt-4">\r
                            <div class="t-name">Design Team</div>\r
                            <div class="progress-bar-mockup">\r
                                <div class="fill" style="width: 75%"></div>\r
                            </div>\r
                            <div class="avatars-overlap mt-2">\r
                                <div class="av"></div>\r
                                <div class="av"></div>\r
                                <div class="av"></div>\r
                            </div>\r
                        </div>\r
                    </div>\r
                </div>\r
            </div>\r
\r
            <div class="feature-pills">\r
                <div class="pill scroll-up-stagger" style="display:flex;align-items:center;"><svg\r
                        xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"\r
                        stroke="#5BAD72" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"\r
                        style="margin-right:8px;">\r
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />\r
                        <polyline points="22 4 12 14.01 9 11.01" />\r
                    </svg> Invite Members</div>\r
                <div class="pill scroll-up-stagger" style="display:flex;align-items:center;"><svg\r
                        xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"\r
                        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"\r
                        style="margin-right:8px;">\r
                        <path d="M3 3v18h18" />\r
                        <rect width="4" height="7" x="7" y="10" rx="1" />\r
                        <rect width="4" height="12" x="15" y="5" rx="1" />\r
                    </svg> Track Progress</div>\r
                <div class="pill scroll-up-stagger" style="display:flex;align-items:center;"><svg\r
                        xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"\r
                        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"\r
                        style="margin-right:8px;">\r
                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />\r
                        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />\r
                    </svg> Project Teams</div>\r
            </div>\r
        </div>\r
    </section>\r
\r
    <!-- Section 8: Testimonials -->\r
    <section class="testimonials">\r
        <div class="section-header scroll-trigger">\r
            <h2 class="h2-title clip-reveal">Loved by productive people</h2>\r
        </div>\r
\r
        <div class="testi-grid">\r
            <div class="testi-card scroll-trigger-stagger">\r
                <div class="stars">★★★★★</div>\r
                <p class="quote">"WUDI completely changed how I manage my daily tasks. The priority system is a game\r
                    changer!"</p>\r
                <div class="author">\r
                    <div class="av"></div>\r
                    <div class="a-info">\r
                        <strong>Firas A.</strong>\r
                        <span>Product Manager</span>\r
                    </div>\r
                </div>\r
            </div>\r
\r
            <div class="testi-card scroll-trigger-stagger">\r
                <div class="stars">★★★★★</div>\r
                <p class="quote">"Finally an app that lets me collaborate with my team AND manage personal tasks in one\r
                    place."</p>\r
                <div class="author">\r
                    <div class="av"></div>\r
                    <div class="a-info">\r
                        <strong>Aqila R.</strong>\r
                        <span>UI/UX Designer</span>\r
                    </div>\r
                </div>\r
            </div>\r
\r
            <div class="testi-card scroll-trigger-stagger">\r
                <div class="stars">★★★★★</div>\r
                <p class="quote">"The interface is so clean and warm. I actually enjoy opening my to-do list now!"</p>\r
                <div class="author">\r
                    <div class="av"></div>\r
                    <div class="a-info">\r
                        <strong>Rafi M.</strong>\r
                        <span>Software Developer</span>\r
                    </div>\r
                </div>\r
            </div>\r
        </div>\r
    </section>\r
\r
    <!-- Section 9: CTA -->\r
    <section class="cta-section" id="download">\r
        <div class="cta-bg-cards">\r
            <div class="abstract-card c1"></div>\r
            <div class="abstract-card c2"></div>\r
            <div class="abstract-card c3"></div>\r
            <div class="abstract-card c4"></div>\r
            <div class="abstract-card c5"></div>\r
        </div>\r
\r
        <div class="cta-content scroll-trigger">\r
            <div class="logo-huge scroll-scale">Wudi<span>.</span></div>\r
            <h2 class="h2-white clip-reveal">Start Getting Things Done — Today.</h2>\r
            <p class="cta-body fade-up">Download WUDI for free and take control of your tasks and teams.</p>\r
\r
            <div class="cta-buttons flex-row fade-up-stagger">\r
                <a href="https://play.google.com/store/apps/details?id=com.pdbl.wudi&pcampaignid=web_share"\r
                    target="_blank" rel="noopener noreferrer" class="btn btn-white btn-lg hover-glow">\r
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"\r
                        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"\r
                        style="margin-right:8px;">\r
                        <polygon points="5 3 19 12 5 21 5 3" />\r
                    </svg>\r
                    Google Play\r
                </a>\r
            </div>\r
\r
            <p class="cta-small fade-up">Free to download. No credit card required.</p>\r
        </div>\r
    </section>\r
\r
    <!-- Footer -->\r
    <footer class="footer scroll-trigger">\r
        <div class="footer-top">\r
            <div class="f-left">\r
                <div class="logo">Wudi<span>.</span></div>\r
                <p>Organize Your Tasks,<br>Together or Alone.</p>\r
            </div>\r
            <div class="f-right">\r
                <div class="f-col fade-up-stagger">\r
                    <strong>Product</strong>\r
                    <a href="#features">Features</a>\r
                    <a href="#how-it-works">How It Works</a>\r
                    <a href="#download">Download</a>\r
                </div>\r
                <div class="f-col fade-up-stagger">\r
                    <strong>Company</strong>\r
                    <a href="#">About Us</a>\r
                    <a href="#">Careers</a>\r
                    <a href="#">Contact</a>\r
                </div>\r
                <div class="f-col fade-up-stagger">\r
                    <strong>Legal</strong>\r
                    <a href="#">Privacy Policy</a>\r
                    <a href="#">Terms of Service</a>\r
                </div>\r
            </div>\r
        </div>\r
        <div class="footer-bottom">\r
            <p>&copy; 2026 WUDI. All rights reserved.</p>\r
        </div>\r
    </footer>\r
\r
    <script src="script.js"><\/script>\r
</body>\r
\r
</html>`;function Ff(){const e=Nt.useRef(!1);let n=$s;const t=$s.match(/<body[^>]*>([\s\S]*?)<\/body>/i);return t&&(n=t[1]),n=n.replace(/<script[^>]*src=["']script\.js["'][^>]*><\/script>/gi,""),Nt.useEffect(()=>{e.current||(e.current=!0,Rf(()=>import("./script-C3ArXHxV.js"),[]).then(()=>{setTimeout(()=>{document.body.dispatchEvent(new Event("wudi-loaded-event"))},50)}).catch(r=>console.error("Failed to load script",r)))},[]),$l.jsx("div",{dangerouslySetInnerHTML:{__html:n}})}Ql.createRoot(document.getElementById("root")).render($l.jsx(kc.StrictMode,{children:$l.jsx(Ff,{})}));
