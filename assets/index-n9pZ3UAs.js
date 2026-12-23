(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const h of u.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function r(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var zd={exports:{}},Ml={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zv;function p1(){if(zv)return Ml;zv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,l,u){var h=null;if(u!==void 0&&(h=""+u),l.key!==void 0&&(h=""+l.key),"key"in l){u={};for(var d in l)d!=="key"&&(u[d]=l[d])}else u=l;return l=u.ref,{$$typeof:o,type:r,key:h,ref:l!==void 0?l:null,props:u}}return Ml.Fragment=e,Ml.jsx=i,Ml.jsxs=i,Ml}var Pv;function m1(){return Pv||(Pv=1,zd.exports=p1()),zd.exports}var Ut=m1(),Pd={exports:{}},de={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Iv;function g1(){if(Iv)return de;Iv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),y=Symbol.iterator;function E(X){return X===null||typeof X!="object"?null:(X=y&&X[y]||X["@@iterator"],typeof X=="function"?X:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,S={};function L(X,Y,gt){this.props=X,this.context=Y,this.refs=S,this.updater=gt||R}L.prototype.isReactComponent={},L.prototype.setState=function(X,Y){if(typeof X!="object"&&typeof X!="function"&&X!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,X,Y,"setState")},L.prototype.forceUpdate=function(X){this.updater.enqueueForceUpdate(this,X,"forceUpdate")};function N(){}N.prototype=L.prototype;function A(X,Y,gt){this.props=X,this.context=Y,this.refs=S,this.updater=gt||R}var P=A.prototype=new N;P.constructor=A,M(P,L.prototype),P.isPureReactComponent=!0;var k=Array.isArray;function B(){}var G={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function C(X,Y,gt){var pt=gt.ref;return{$$typeof:o,type:X,key:Y,ref:pt!==void 0?pt:null,props:gt}}function F(X,Y){return C(X.type,Y,X.props)}function ct(X){return typeof X=="object"&&X!==null&&X.$$typeof===o}function dt(X){var Y={"=":"=0",":":"=2"};return"$"+X.replace(/[=:]/g,function(gt){return Y[gt]})}var vt=/\/+/g;function St(X,Y){return typeof X=="object"&&X!==null&&X.key!=null?dt(""+X.key):Y.toString(36)}function K(X){switch(X.status){case"fulfilled":return X.value;case"rejected":throw X.reason;default:switch(typeof X.status=="string"?X.then(B,B):(X.status="pending",X.then(function(Y){X.status==="pending"&&(X.status="fulfilled",X.value=Y)},function(Y){X.status==="pending"&&(X.status="rejected",X.reason=Y)})),X.status){case"fulfilled":return X.value;case"rejected":throw X.reason}}throw X}function ut(X,Y,gt,pt,j){var I=typeof X;(I==="undefined"||I==="boolean")&&(X=null);var O=!1;if(X===null)O=!0;else switch(I){case"bigint":case"string":case"number":O=!0;break;case"object":switch(X.$$typeof){case o:case e:O=!0;break;case _:return O=X._init,ut(O(X._payload),Y,gt,pt,j)}}if(O)return j=j(X),O=pt===""?"."+St(X,0):pt,k(j)?(gt="",O!=null&&(gt=O.replace(vt,"$&/")+"/"),ut(j,Y,gt,"",function(U){return U})):j!=null&&(ct(j)&&(j=F(j,gt+(j.key==null||X&&X.key===j.key?"":(""+j.key).replace(vt,"$&/")+"/")+O)),Y.push(j)),1;O=0;var V=pt===""?".":pt+":";if(k(X))for(var Q=0;Q<X.length;Q++)pt=X[Q],I=V+St(pt,Q),O+=ut(pt,Y,gt,I,j);else if(Q=E(X),typeof Q=="function")for(X=Q.call(X),Q=0;!(pt=X.next()).done;)pt=pt.value,I=V+St(pt,Q++),O+=ut(pt,Y,gt,I,j);else if(I==="object"){if(typeof X.then=="function")return ut(K(X),Y,gt,pt,j);throw Y=String(X),Error("Objects are not valid as a React child (found: "+(Y==="[object Object]"?"object with keys {"+Object.keys(X).join(", ")+"}":Y)+"). If you meant to render a collection of children, use an array instead.")}return O}function tt(X,Y,gt){if(X==null)return X;var pt=[],j=0;return ut(X,pt,"","",function(I){return Y.call(gt,I,j++)}),pt}function rt(X){if(X._status===-1){var Y=X._result,gt=Y();gt.then(function(pt){(X._status===0||X._status===-1)&&(X._status=1,X._result=pt,gt.status===void 0&&(gt.status="fulfilled",gt.value=pt))},function(pt){(X._status===0||X._status===-1)&&(X._status=2,X._result=pt,gt.status===void 0&&(gt.status="rejected",gt.reason=pt))}),X._status===-1&&(X._status=0,X._result=gt)}if(X._status===1)return X._result.default;throw X._result}var wt=typeof reportError=="function"?reportError:function(X){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Y=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof X=="object"&&X!==null&&typeof X.message=="string"?String(X.message):String(X),error:X});if(!window.dispatchEvent(Y))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",X);return}console.error(X)};function At(X){var Y=G.T,gt={};gt.types=Y!==null?Y.types:null,G.T=gt;try{var pt=X(),j=G.S;j!==null&&j(gt,pt),typeof pt=="object"&&pt!==null&&typeof pt.then=="function"&&pt.then(B,wt)}catch(I){wt(I)}finally{Y!==null&&gt.types!==null&&(Y.types=gt.types),G.T=Y}}function Ht(X){var Y=G.T;if(Y!==null){var gt=Y.types;gt===null?Y.types=[X]:gt.indexOf(X)===-1&&gt.push(X)}else At(Ht.bind(null,X))}var $t={map:tt,forEach:function(X,Y,gt){tt(X,function(){Y.apply(this,arguments)},gt)},count:function(X){var Y=0;return tt(X,function(){Y++}),Y},toArray:function(X){return tt(X,function(Y){return Y})||[]},only:function(X){if(!ct(X))throw Error("React.Children.only expected to receive a single React element child.");return X}};return de.Activity=g,de.Children=$t,de.Component=L,de.Fragment=i,de.Profiler=l,de.PureComponent=A,de.StrictMode=r,de.Suspense=p,de.ViewTransition=x,de.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=G,de.__COMPILER_RUNTIME={__proto__:null,c:function(X){return G.H.useMemoCache(X)}},de.addTransitionType=Ht,de.cache=function(X){return function(){return X.apply(null,arguments)}},de.cacheSignal=function(){return null},de.cloneElement=function(X,Y,gt){if(X==null)throw Error("The argument must be a React element, but you passed "+X+".");var pt=M({},X.props),j=X.key;if(Y!=null)for(I in Y.key!==void 0&&(j=""+Y.key),Y)!D.call(Y,I)||I==="key"||I==="__self"||I==="__source"||I==="ref"&&Y.ref===void 0||(pt[I]=Y[I]);var I=arguments.length-2;if(I===1)pt.children=gt;else if(1<I){for(var O=Array(I),V=0;V<I;V++)O[V]=arguments[V+2];pt.children=O}return C(X.type,j,pt)},de.createContext=function(X){return X={$$typeof:h,_currentValue:X,_currentValue2:X,_threadCount:0,Provider:null,Consumer:null},X.Provider=X,X.Consumer={$$typeof:u,_context:X},X},de.createElement=function(X,Y,gt){var pt,j={},I=null;if(Y!=null)for(pt in Y.key!==void 0&&(I=""+Y.key),Y)D.call(Y,pt)&&pt!=="key"&&pt!=="__self"&&pt!=="__source"&&(j[pt]=Y[pt]);var O=arguments.length-2;if(O===1)j.children=gt;else if(1<O){for(var V=Array(O),Q=0;Q<O;Q++)V[Q]=arguments[Q+2];j.children=V}if(X&&X.defaultProps)for(pt in O=X.defaultProps,O)j[pt]===void 0&&(j[pt]=O[pt]);return C(X,I,j)},de.createRef=function(){return{current:null}},de.forwardRef=function(X){return{$$typeof:d,render:X}},de.isValidElement=ct,de.lazy=function(X){return{$$typeof:_,_payload:{_status:-1,_result:X},_init:rt}},de.memo=function(X,Y){return{$$typeof:m,type:X,compare:Y===void 0?null:Y}},de.startTransition=At,de.unstable_useCacheRefresh=function(){return G.H.useCacheRefresh()},de.use=function(X){return G.H.use(X)},de.useActionState=function(X,Y,gt){return G.H.useActionState(X,Y,gt)},de.useCallback=function(X,Y){return G.H.useCallback(X,Y)},de.useContext=function(X){return G.H.useContext(X)},de.useDebugValue=function(){},de.useDeferredValue=function(X,Y){return G.H.useDeferredValue(X,Y)},de.useEffect=function(X,Y){return G.H.useEffect(X,Y)},de.useEffectEvent=function(X){return G.H.useEffectEvent(X)},de.useId=function(){return G.H.useId()},de.useImperativeHandle=function(X,Y,gt){return G.H.useImperativeHandle(X,Y,gt)},de.useInsertionEffect=function(X,Y){return G.H.useInsertionEffect(X,Y)},de.useLayoutEffect=function(X,Y){return G.H.useLayoutEffect(X,Y)},de.useMemo=function(X,Y){return G.H.useMemo(X,Y)},de.useOptimistic=function(X,Y){return G.H.useOptimistic(X,Y)},de.useReducer=function(X,Y,gt){return G.H.useReducer(X,Y,gt)},de.useRef=function(X){return G.H.useRef(X)},de.useState=function(X){return G.H.useState(X)},de.useSyncExternalStore=function(X,Y,gt){return G.H.useSyncExternalStore(X,Y,gt)},de.useTransition=function(){return G.H.useTransition()},de.version="19.3.1",de}var Bv;function cm(){return Bv||(Bv=1,Pd.exports=g1()),Pd.exports}var Yr=cm(),Id={exports:{}},El={},Bd={exports:{}},Fd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fv;function _1(){return Fv||(Fv=1,(function(o){function e(K,ut){var tt=K.length;K.push(ut);t:for(;0<tt;){var rt=tt-1>>>1,wt=K[rt];if(0<l(wt,ut))K[rt]=ut,K[tt]=wt,tt=rt;else break t}}function i(K){return K.length===0?null:K[0]}function r(K){if(K.length===0)return null;var ut=K[0],tt=K.pop();if(tt!==ut){K[0]=tt;t:for(var rt=0,wt=K.length,At=wt>>>1;rt<At;){var Ht=2*(rt+1)-1,$t=K[Ht],X=Ht+1,Y=K[X];if(0>l($t,tt))X<wt&&0>l(Y,$t)?(K[rt]=Y,K[X]=tt,rt=X):(K[rt]=$t,K[Ht]=tt,rt=Ht);else if(X<wt&&0>l(Y,tt))K[rt]=Y,K[X]=tt,rt=X;else break t}}return ut}function l(K,ut){var tt=K.sortIndex-ut.sortIndex;return tt!==0?tt:K.id-ut.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],m=[],_=1,g=null,x=3,y=!1,E=!1,R=!1,M=!1,S=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function A(K){for(var ut=i(m);ut!==null;){if(ut.callback===null)r(m);else if(ut.startTime<=K)r(m),ut.sortIndex=ut.expirationTime,e(p,ut);else break;ut=i(m)}}function P(K){if(R=!1,A(K),!E)if(i(p)!==null)E=!0,k||(k=!0,ct());else{var ut=i(m);ut!==null&&St(P,ut.startTime-K)}}var k=!1,B=-1,G=5,D=-1;function C(){return M?!0:!(o.unstable_now()-D<G)}function F(){if(M=!1,k){var K=o.unstable_now();D=K;var ut=!0;try{t:{E=!1,R&&(R=!1,L(B),B=-1),y=!0;var tt=x;try{e:{for(A(K),g=i(p);g!==null&&!(g.expirationTime>K&&C());){var rt=g.callback;if(typeof rt=="function"){g.callback=null,x=g.priorityLevel;var wt=rt(g.expirationTime<=K);if(K=o.unstable_now(),typeof wt=="function"){g.callback=wt,A(K),ut=!0;break e}g===i(p)&&r(p),A(K)}else r(p);g=i(p)}if(g!==null)ut=!0;else{var At=i(m);At!==null&&St(P,At.startTime-K),ut=!1}}break t}finally{g=null,x=tt,y=!1}ut=void 0}}finally{ut?ct():k=!1}}}var ct;if(typeof N=="function")ct=function(){N(F)};else if(typeof MessageChannel<"u"){var dt=new MessageChannel,vt=dt.port2;dt.port1.onmessage=F,ct=function(){vt.postMessage(null)}}else ct=function(){S(F,0)};function St(K,ut){B=S(function(){K(o.unstable_now())},ut)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(K){K.callback=null},o.unstable_forceFrameRate=function(K){0>K||125<K?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):G=0<K?Math.floor(1e3/K):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(K){switch(x){case 1:case 2:case 3:var ut=3;break;default:ut=x}var tt=x;x=ut;try{return K()}finally{x=tt}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(K,ut){switch(K){case 1:case 2:case 3:case 4:case 5:break;default:K=3}var tt=x;x=K;try{return ut()}finally{x=tt}},o.unstable_scheduleCallback=function(K,ut,tt){var rt=o.unstable_now();switch(typeof tt=="object"&&tt!==null?(tt=tt.delay,tt=typeof tt=="number"&&0<tt?rt+tt:rt):tt=rt,K){case 1:var wt=-1;break;case 2:wt=250;break;case 5:wt=1073741823;break;case 4:wt=1e4;break;default:wt=5e3}return wt=tt+wt,K={id:_++,callback:ut,priorityLevel:K,startTime:tt,expirationTime:wt,sortIndex:-1},tt>rt?(K.sortIndex=tt,e(m,K),i(p)===null&&K===i(m)&&(R?(L(B),B=-1):R=!0,St(P,tt-rt))):(K.sortIndex=wt,e(p,K),E||y||(E=!0,k||(k=!0,ct()))),K},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(K){var ut=x;return function(){var tt=x;x=ut;try{return K.apply(this,arguments)}finally{x=tt}}}})(Fd)),Fd}var Hv;function v1(){return Hv||(Hv=1,Bd.exports=_1()),Bd.exports}var Hd={exports:{}},Ln={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Gv;function x1(){if(Gv)return Ln;Gv=1;var o=cm();function e(_){var g="https://react.dev/errors/"+_;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)g+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+_+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(_,g,x){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:y==null?null:y===h?h:""+y,children:_,containerInfo:g,implementation:x}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,g){if(_==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Ln.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Ln.browser=function(_){return{$$typeof:u,_reason:_}},Ln.createPortal=function(_,g){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(e(299));return d(_,g,null,x)},Ln.flushSync=function(_){var g=p.T,x=r.p;try{if(p.T=null,r.p=2,_)return _()}finally{p.T=g,r.p=x,r.d.f()}},Ln.preconnect=function(_,g){typeof _=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,r.d.C(_,g))},Ln.prefetchDNS=function(_){typeof _=="string"&&r.d.D(_)},Ln.preinit=function(_,g){if(typeof _=="string"&&g&&typeof g.as=="string"){var x=g.as,y=m(x,g.crossOrigin),E=typeof g.integrity=="string"?g.integrity:void 0,R=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;x==="style"?r.d.S(_,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:y,integrity:E,fetchPriority:R}):x==="script"&&r.d.X(_,{crossOrigin:y,integrity:E,fetchPriority:R,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Ln.preinitModule=function(_,g){if(typeof _=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var x=m(g.as,g.crossOrigin);r.d.M(_,{crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&r.d.M(_)},Ln.preload=function(_,g){if(typeof _=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var x=g.as,y=m(x,g.crossOrigin);r.d.L(_,x,{crossOrigin:y,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Ln.preloadModule=function(_,g){if(typeof _=="string")if(g){var x=m(g.as,g.crossOrigin);r.d.m(_,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else r.d.m(_)},Ln.requestFormReset=function(_){r.d.r(_)},Ln.unstable_batchedUpdates=function(_,g){return _(g)},Ln.useFormState=function(_,g,x){return p.H.useFormState(_,g,x)},Ln.useFormStatus=function(){return p.H.useHostTransitionStatus()},Ln.version="19.3.1",Ln}var Vv;function S1(){if(Vv)return Hd.exports;Vv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Hd.exports=x1(),Hd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kv;function y1(){if(kv)return El;kv=1;var o=v1(),e=cm(),i=S1();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(u(t)!==t)throw Error(r(188))}function m(t){var n=t.alternate;if(!n){if(n=u(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(s=c.return,s!==null){a=s;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return p(c),t;if(f===s)return p(c),n;f=f.sibling}throw Error(r(188))}if(a.return!==s.return)a=c,s=f;else{for(var v=!1,T=c.child;T;){if(T===a){v=!0,a=c,s=f;break}if(T===s){v=!0,s=c,a=f;break}T=T.sibling}if(!v){for(T=f.child;T;){if(T===a){v=!0,a=f,s=c;break}if(T===s){v=!0,s=f,a=c;break}T=T.sibling}if(!v)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function _(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=_(t),n!==null)return n;t=t.sibling}return null}function g(t,n,a,s,c,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,c,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&g(t.child,n,a,s,c,f))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function y(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=x(t);return a===null||R(n,t,a.child,{foundSelf:!1}),n}function R(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&R(t,n,a.child,s))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var S=null,L=null;function N(t,n,a){return t===a?!0:t===n?(S=t,!0):!1}function A(t,n,a){return t===a?(L=t,!1):t===n?(L!==null&&(S=t),!0):!1}function P(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function k(t,n,a){for(var s=0,c=t;c;c=a(c))s++;c=0;for(var f=n;f;f=a(f))c++;for(;0<s-c;)t=a(t),s--;for(;0<c-s;)n=a(n),c--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var B=Object.assign,G=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),ct=Symbol.for("react.strict_mode"),dt=Symbol.for("react.profiler"),vt=Symbol.for("react.consumer"),St=Symbol.for("react.context"),K=Symbol.for("react.forward_ref"),ut=Symbol.for("react.suspense"),tt=Symbol.for("react.suspense_list"),rt=Symbol.for("react.memo"),wt=Symbol.for("react.lazy"),At=Symbol.for("react.activity"),Ht=Symbol.for("react.legacy_hidden"),$t=Symbol.for("react.memo_cache_sentinel"),X=Symbol.for("react.view_transition"),Y=Symbol.for("react.recoverable"),gt=Symbol.iterator;function pt(t){return t===null||typeof t!="object"?null:(t=gt&&t[gt]||t["@@iterator"],typeof t=="function"?t:null)}var j=Symbol.for("react.client.reference");function I(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===j?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case F:return"Fragment";case dt:return"Profiler";case ct:return"StrictMode";case ut:return"Suspense";case tt:return"SuspenseList";case At:return"Activity";case X:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case St:return t.displayName||"Context";case vt:return(t._context.displayName||"Context")+".Consumer";case K:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case rt:return n=t.displayName||null,n!==null?n:I(t.type)||"Memo";case wt:n=t._payload,t=t._init;try{return I(t(n))}catch{}}return null}var O=Array.isArray,V=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,U={pending:!1,data:null,method:null,action:null},xt=[],q=-1;function Ct(t){return{current:t}}function ft(t){0>q||(t.current=xt[q],xt[q]=null,q--)}function Et(t,n){q++,xt[q]=t.current,t.current=n}var Rt=Ct(null),Wt=Ct(null),le=Ct(null),pe=Ct(null);function z(t,n){switch(Et(le,n),Et(Wt,t),Et(Rt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?X_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=X_(n),t=Y_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ft(Rt),Et(Rt,t)}function b(){ft(Rt),ft(Wt),ft(le)}function ot(t){var n=t.memoizedState;n!==null&&(js._currentValue=n.memoizedState,Et(pe,t)),n=Rt.current;var a=Y_(n,t.type);n!==a&&(Et(Wt,t),Et(Rt,a))}function yt(t){Wt.current===t&&(ft(Rt),ft(Wt)),pe.current===t&&(ft(pe),js._currentValue=U)}var Nt,Mt;function Kt(t){if(Nt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Nt=n&&n[1]||"",Mt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Nt+t+Mt}var It=!1;function ee(t,n){if(!t||It)return"";It=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var bt=function(){throw Error()};if(Object.defineProperty(bt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(bt,[])}catch(Gt){var J=Gt}Reflect.construct(t,[],bt)}else{try{bt.call()}catch(Gt){J=Gt}bt=!1;try{var lt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),bt=!0,new t}finally{bt&&(lt!==void 0?Object.defineProperty(t.prototype,"props",lt):delete t.prototype.props)}}}else{try{throw Error()}catch(Gt){J=Gt}(bt=t())&&typeof bt.catch=="function"&&bt.catch(function(){})}}catch(Gt){if(Gt&&J&&typeof Gt.stack=="string")return[Gt.stack,J.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=s.DetermineComponentFrameRoot(),v=f[0],T=f[1];if(v&&T){var H=v.split(`
`),et=T.split(`
`);for(c=s=0;s<H.length&&!H[s].includes("DetermineComponentFrameRoot");)s++;for(;c<et.length&&!et[c].includes("DetermineComponentFrameRoot");)c++;if(s===H.length||c===et.length)for(s=H.length-1,c=et.length-1;1<=s&&0<=c&&H[s]!==et[c];)c--;for(;1<=s&&0<=c;s--,c--)if(H[s]!==et[c]){if(s!==1||c!==1)do if(s--,c--,0>c||H[s]!==et[c]){var ht=`
`+H[s].replace(" at new "," at ");return t.displayName&&ht.includes("<anonymous>")&&(ht=ht.replace("<anonymous>",t.displayName)),ht}while(1<=s&&0<=c);break}}}finally{It=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Kt(a):""}function ie(t,n){switch(t.tag){case 26:case 27:case 5:return Kt(t.type);case 16:return Kt("Lazy");case 13:return t.child!==n&&n!==null?Kt("Suspense Fallback"):Kt("Suspense");case 19:return Kt("SuspenseList");case 0:case 15:return ee(t.type,!1);case 11:return ee(t.type.render,!1);case 1:return ee(t.type,!0);case 31:return Kt("Activity");case 30:return Kt("ViewTransition");default:return""}}function zt(t){try{var n="",a=null;do n+=ie(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var Vt=Object.prototype.hasOwnProperty,ue=o.unstable_scheduleCallback,ne=o.unstable_cancelCallback,kt=o.unstable_shouldYield,ge=o.unstable_requestPaint,Z=o.unstable_now,Pt=o.unstable_getCurrentPriorityLevel,Ft=o.unstable_ImmediatePriority,Zt=o.unstable_UserBlockingPriority,Lt=o.unstable_NormalPriority,Dt=o.unstable_LowPriority,te=o.unstable_IdlePriority,me=o.log,We=o.unstable_setDisableYieldValue,Re=null,an=null;function vn(t){if(typeof me=="function"&&We(t),an&&typeof an.setStrictMode=="function")try{an.setStrictMode(Re,t)}catch{}}var On=Math.clz32?Math.clz32:Wl,ca=Math.log,No=Math.LN2;function Wl(t){return t>>>=0,t===0?32:31-(ca(t)/No|0)|0}var yr=256,ua=262144,Mr=4194304;function mi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Er(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var c=0,f=t.suspendedLanes,v=t.pingedLanes;t=t.warmLanes;var T=s&134217727;return T!==0?(s=T&~f,s!==0?c=mi(s):(v&=T,v!==0?c=mi(v):a||(a=T&~t,a!==0&&(c=mi(a))))):(T=s&~f,T!==0?c=mi(T):v!==0?c=mi(v):a||(a=s&~t,a!==0&&(c=mi(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function Oa(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function jl(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-On(a),c=1<<s;n|=t[s],a&=~c}return n}function cf(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Zl(){var t=Mr;return Mr<<=1,(Mr&62914560)===0&&(Mr=4194304),t}function Lo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Tr(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function uf(t,n,a,s,c,f){var v=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var T=t.entanglements,H=t.expirationTimes,et=t.hiddenUpdates;for(a=v&~a;0<a;){var ht=31-On(a),bt=1<<ht;T[ht]=0,H[ht]=-1;var J=et[ht];if(J!==null)for(et[ht]=null,ht=0;ht<J.length;ht++){var lt=J[ht];lt!==null&&(lt.lane&=-536870913)}a&=~bt}s!==0&&w(t,s,0),f!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=f&~(v&~n))}function w(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-On(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function nt(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-On(a),c=1<<s;c&n|t[s]&n&&(t[s]|=n),a&=~c}}function mt(t,n){var a=n&-n;return a=(a&42)!==0?1:_t(a),(a&(t.suspendedLanes|n))!==0?0:a}function _t(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function it(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Ot(){var t=Q.p;return t!==0?t:(t=window.event,t===void 0?32:Cv(t.type))}function Xt(t,n){var a=Q.p;try{return Q.p=t,n()}finally{Q.p=a}}var qt=Math.random().toString(36).slice(2),Bt="__reactFiber$"+qt,Qt="__reactProps$"+qt,oe="__reactContainer$"+qt,re="__reactEvents$"+qt,Te="__reactListeners$"+qt,He="__reactHandles$"+qt,tn="__reactResources$"+qt,Ie="__reactMarker$"+qt,Le="__reactLoad$"+qt;function se(t){delete t[Bt],delete t[Qt],delete t[Te],delete t[He]}function Be(t){var n;if(n=t[Bt])return n;for(var a=t.parentNode;a;){if(n=a[oe]||a[Bt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=lv(t);t!==null;){if(a=t[Bt])return a;t=lv(t)}return n}t=a,a=t.parentNode}return null}function Me(t){if(t=t[Bt]||t[oe]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function xn(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function ni(t){var n=t[tn];return n||(n=t[tn]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Oe(t){t[Ie]=!0}function za(t){t[Le]=void 0}var Qe=new Set,Gn={};function fn(t,n){sn(t,n),sn(t+"Capture",n)}function sn(t,n){for(Gn[t]=n,t=0;t<n.length;t++)Qe.add(n[t])}var zn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),fs={},Xi={};function LS(t){return Vt.call(Xi,t)?!0:Vt.call(fs,t)?!1:zn.test(t)?Xi[t]=!0:(fs[t]=!0,!1)}var ze=!1;function Dm(){var t=ze;return ze=!1,t}function Kl(t,n,a){if(LS(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Ql(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function fa(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function ii(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Um(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function OS(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var c=s.get,f=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(v){a=""+v,f.call(this,v)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(v){a=""+v},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function ff(t){if(!t._valueTracker){var n=Um(t)?"checked":"value";t._valueTracker=OS(t,n,""+t[n])}}function Nm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=Um(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var zS=/[\n"\\]/g;function gi(t){return t.replace(zS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function hf(t,n,a,s,c,f,v,T){t.name="",v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?t.type=v:t.removeAttribute("type"),n!=null?v==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ii(n)):t.value!==""+ii(n)&&(t.value=""+ii(n)):v!=="submit"&&v!=="reset"||t.removeAttribute("value"),n!=null?v==="number"&&t.value==n?df(t,ii(t.value)):df(t,ii(n)):a!=null?df(t,ii(a)):s!=null&&t.removeAttribute("value"),c==null&&f!=null&&(t.defaultChecked=!!f),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?t.name=""+ii(T):t.removeAttribute("name")}function Lm(t,n,a,s,c,f,v,T){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){ff(t);return}a=a!=null?""+ii(a):"",n=n!=null?""+ii(n):a,T||n===t.value||(t.value=n),t.defaultValue=n}s=s??c,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=T?t.checked:!!s,t.defaultChecked=!!s,v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(t.name=v),ff(t)}function df(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function hs(t,n,a,s){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&s&&(t[a].defaultSelected=!0)}else{for(a=""+ii(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,s&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function Om(t,n,a){if(n!=null&&(n=""+ii(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ii(a):""}function zm(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(O(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ii(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),ff(t)}function ds(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var PS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Pm(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||PS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Im(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",ze=!0);for(var c in n)s=n[c],n.hasOwnProperty(c)&&a[c]!==s&&(Pm(t,c,s),ze=!0)}else for(var f in n)n.hasOwnProperty(f)&&Pm(t,f,n[f])}function pf(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var IS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),BS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Jl(t){return BS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Yi(){}var mf=null;function gf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ps=null,ms=null;function Bm(t){var n=Me(t);if(n&&(t=n.stateNode)){var a=t[Qt]||null;t:switch(t=n.stateNode,n.type){case"input":if(hf(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+gi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var c=s[Qt]||null;if(!c)throw Error(r(90));hf(s,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&Nm(s)}break t;case"textarea":Om(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&hs(t,!!a.multiple,n,!1)}}}var _f=!1;function Fm(t,n,a){if(_f)return t(n,a);_f=!0;try{var s=t(n);return s}finally{if(_f=!1,(ps!==null||ms!==null)&&(Jc(),ps&&(n=ps,t=ms,ms=ps=null,Bm(n),t)))for(n=0;n<t.length;n++)Bm(t[n])}}function Oo(t,n){var a=t.stateNode;if(a===null)return null;var s=a[Qt]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var ha=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),vf=!1;if(ha)try{var zo={};Object.defineProperty(zo,"passive",{get:function(){vf=!0}}),window.addEventListener("test",zo,zo),window.removeEventListener("test",zo,zo)}catch{vf=!1}var Pa=null,xf=null,$l=null;function Hm(){if($l)return $l;var t,n=xf,a=n.length,s,c="value"in Pa?Pa.value:Pa.textContent,f=c.length;for(t=0;t<a&&n[t]===c[t];t++);var v=a-t;for(s=1;s<=v&&n[a-s]===c[f-s];s++);return $l=c.slice(t,1<s?1-s:void 0)}function tc(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function ec(){return!0}function Gm(){return!1}function Vn(t){function n(a,s,c,f,v){this._reactName=a,this._targetInst=c,this.type=s,this.nativeEvent=f,this.target=v,this.currentTarget=null;for(var T in t)t.hasOwnProperty(T)&&(a=t[T],this[T]=a?a(f):f[T]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?ec:Gm,this.isPropagationStopped=Gm,this}return B(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=ec)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=ec)},persist:function(){},isPersistent:ec}),n}var Ia={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},nc=Vn(Ia),Po=B({},Ia,{view:0,detail:0}),FS=Vn(Po),Sf,yf,Io,ic=B({},Po,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ef,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Io&&(Io&&t.type==="mousemove"?(Sf=t.screenX-Io.screenX,yf=t.screenY-Io.screenY):yf=Sf=0,Io=t),Sf)},movementY:function(t){return"movementY"in t?t.movementY:yf}}),Vm=Vn(ic),HS=B({},ic,{dataTransfer:0}),GS=Vn(HS),VS=B({},Po,{relatedTarget:0}),Mf=Vn(VS),kS=B({},Ia,{animationName:0,elapsedTime:0,pseudoElement:0}),XS=Vn(kS),YS=B({},Ia,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),qS=Vn(YS),WS=B({},Ia,{data:0}),km=Vn(WS),jS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ZS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},KS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function QS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=KS[t])?!!n[t]:!1}function Ef(){return QS}var JS=B({},Po,{key:function(t){if(t.key){var n=jS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=tc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?ZS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ef,charCode:function(t){return t.type==="keypress"?tc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?tc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),$S=Vn(JS),ty=B({},ic,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Xm=Vn(ty),ey=B({},Ia,{submitter:0}),ny=Vn(ey),iy=B({},Po,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ef}),ay=Vn(iy),ry=B({},Ia,{propertyName:0,elapsedTime:0,pseudoElement:0}),sy=Vn(ry),oy=B({},ic,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),ly=Vn(oy),cy=B({},Ia,{newState:0,oldState:0,source:0}),uy=Vn(cy),fy=[9,13,27,32],Tf=ha&&"CompositionEvent"in window,Bo=null;ha&&"documentMode"in document&&(Bo=document.documentMode);var hy=ha&&"TextEvent"in window&&!Bo,Ym=ha&&(!Tf||Bo&&8<Bo&&11>=Bo),qm=" ",Wm=!1;function jm(t,n){switch(t){case"keyup":return fy.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Zm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var gs=!1;function dy(t,n){switch(t){case"compositionend":return Zm(n);case"keypress":return n.which!==32?null:(Wm=!0,qm);case"textInput":return t=n.data,t===qm&&Wm?null:t;default:return null}}function py(t,n){if(gs)return t==="compositionend"||!Tf&&jm(t,n)?(t=Hm(),$l=xf=Pa=null,gs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Ym&&n.locale!=="ko"?null:n.data;default:return null}}var my={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Km(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!my[t.type]:n==="textarea"}function Qm(t,n,a,s){ps?ms?ms.push(s):ms=[s]:ps=s,n=au(n,"onChange"),0<n.length&&(a=new nc("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var Fo=null,Ho=null;function gy(t){B_(t,0)}function ac(t){var n=xn(t);if(Nm(n))return t}function Jm(t,n){if(t==="change")return n}var $m=!1;if(ha){var bf;if(ha){var Af="oninput"in document;if(!Af){var tg=document.createElement("div");tg.setAttribute("oninput","return;"),Af=typeof tg.oninput=="function"}bf=Af}else bf=!1;$m=bf&&(!document.documentMode||9<document.documentMode)}function eg(){Fo&&(Fo.detachEvent("onpropertychange",ng),Ho=Fo=null)}function ng(t){if(t.propertyName==="value"&&ac(Ho)){var n=[];Qm(n,Ho,t,gf(t)),Fm(gy,n)}}function _y(t,n,a){t==="focusin"?(eg(),Fo=n,Ho=a,Fo.attachEvent("onpropertychange",ng)):t==="focusout"&&eg()}function vy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ac(Ho)}function xy(t,n){if(t==="click")return ac(n)}function Sy(t,n){if(t==="input"||t==="change")return ac(n)}function yy(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ai=typeof Object.is=="function"?Object.is:yy;function Go(t,n){if(ai(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var c=a[s];if(!Vt.call(n,c)||!ai(t[c],n[c]))return!1}return!0}function Rf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function ig(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function ag(t,n){var a=ig(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=ig(a)}}function rg(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?rg(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function sg(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Rf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Rf(t.document)}return n}function Cf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var My=ha&&"documentMode"in document&&11>=document.documentMode,_s=null,wf=null,Vo=null,Df=!1;function og(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Df||_s==null||_s!==Rf(s)||(s=_s,"selectionStart"in s&&Cf(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Vo&&Go(Vo,s)||(Vo=s,s=au(wf,"onSelect"),0<s.length&&(n=new nc("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=_s)))}function br(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var vs={animationend:br("Animation","AnimationEnd"),animationiteration:br("Animation","AnimationIteration"),animationstart:br("Animation","AnimationStart"),transitionrun:br("Transition","TransitionRun"),transitionstart:br("Transition","TransitionStart"),transitioncancel:br("Transition","TransitionCancel"),transitionend:br("Transition","TransitionEnd")},Uf={},lg={};ha&&(lg=document.createElement("div").style,"AnimationEvent"in window||(delete vs.animationend.animation,delete vs.animationiteration.animation,delete vs.animationstart.animation),"TransitionEvent"in window||delete vs.transitionend.transition);function Ar(t){if(Uf[t])return Uf[t];if(!vs[t])return t;var n=vs[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in lg)return Uf[t]=n[a];return t}var cg=Ar("animationend"),ug=Ar("animationiteration"),fg=Ar("animationstart"),Ey=Ar("transitionrun"),Ty=Ar("transitionstart"),by=Ar("transitioncancel"),hg=Ar("transitionend"),dg=new Map,Nf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Nf.push("scrollEnd");function Ui(t,n){dg.set(t,n),fn(n,[t])}var Ay=0;function da(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=zi.identifierPrefix;var a=Ay++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function pg(t){if(t==null||typeof t=="string")return t;var n=null,a=Bs;if(a!==null)for(var s=0;s<a.length;s++){var c=t[a[s]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function pa(t,n){return t=pg(t),n=pg(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var rc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},_i=[],xs=0,Lf=0;function sc(){for(var t=xs,n=Lf=xs=0;n<t;){var a=_i[n];_i[n++]=null;var s=_i[n];_i[n++]=null;var c=_i[n];_i[n++]=null;var f=_i[n];if(_i[n++]=null,s!==null&&c!==null){var v=s.pending;v===null?c.next=c:(c.next=v.next,v.next=c),s.pending=c}f!==0&&mg(a,c,f)}}function oc(t,n,a,s){_i[xs++]=t,_i[xs++]=n,_i[xs++]=a,_i[xs++]=s,Lf|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function Of(t,n,a,s){return oc(t,n,a,s),lc(t)}function Rr(t,n){return oc(t,null,null,n),lc(t)}function mg(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var c=!1,f=t.return;f!==null;)f.childLanes|=a,s=f.alternate,s!==null&&(s.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(c=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,c&&n!==null&&(c=31-On(a),t=f.hiddenUpdates,s=t[c],s===null?t[c]=[n]:s.push(n),n.lane=a|536870912),f):null}function lc(t){if(50<ul)throw ul=0,Qc=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Ss={};function Ry(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zn(t,n,a,s){return new Ry(t,n,a,s)}function zf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ma(t,n){var a=t.alternate;return a===null?(a=Zn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function gg(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function cc(t,n,a,s,c,f){var v=0;if(s=t,typeof s=="function")zf(s)&&(v=1);else if(typeof s=="string")v=e1(t,a,Rt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case At:return t=Zn(31,a,n,c),t.elementType=At,t.lanes=f,t;case F:return Cr(a.children,c,f,n);case ct:v=8,c|=24;break;case dt:return t=Zn(12,a,n,c|2),t.elementType=dt,t.lanes=f,t;case ut:return t=Zn(13,a,n,c),t.elementType=ut,t.lanes=f,t;case tt:return t=Zn(19,a,n,c),t.elementType=tt,t.lanes=f,t;case Ht:case X:return t=c|32,t=Zn(30,a,n,t),t.elementType=X,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case St:v=10;break t;case vt:v=9;break t;case K:v=11;break t;case rt:v=14;break t;case wt:v=16,s=null;break t}v=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=Zn(v,a,n,c),n.elementType=t,n.type=s,n.lanes=f,n}function Cr(t,n,a,s){return t=Zn(7,t,s,n),t.lanes=a,t}function Pf(t,n,a){return t=Zn(6,t,null,n),t.lanes=a,t}function _g(t){var n=Zn(18,null,null,0);return n.stateNode=t,n}function If(t,n,a){return n=Zn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var vg=new WeakMap;function vi(t,n){if(typeof t=="object"&&t!==null){var a=vg.get(t);return a!==void 0?a:(n={value:t,source:n,stack:zt(n)},vg.set(t,n),n)}return{value:t,source:n,stack:zt(n)}}var ys=[],Ms=0,uc=null,ko=0,xi=[],Si=0,Ba=null,qi=1,Wi="";function ga(t,n){ys[Ms++]=ko,ys[Ms++]=uc,uc=t,ko=n}function xg(t,n,a){xi[Si++]=qi,xi[Si++]=Wi,xi[Si++]=Ba,Ba=t;var s=qi;t=Wi;var c=32-On(s)-1;s&=~(1<<c),a+=1;var f=32-On(n)+c;if(30<f){var v=c-c%5;f=(s&(1<<v)-1).toString(32),s>>=v,c-=v,qi=1<<32-On(n)+c|a<<c|s,Wi=f+t}else qi=1<<f|a<<c|s,Wi=t}function fc(t){t.return!==null&&(ga(t,1),xg(t,1,0))}function Bf(t){for(;t===uc;)uc=ys[--Ms],ys[Ms]=null,ko=ys[--Ms],ys[Ms]=null;for(;t===Ba;)Ba=xi[--Si],xi[Si]=null,Wi=xi[--Si],xi[Si]=null,qi=xi[--Si],xi[Si]=null}function Sg(t,n){xi[Si++]=qi,xi[Si++]=Wi,xi[Si++]=Ba,qi=n.id,Wi=n.overflow,Ba=t}var Tn=null,Je=null,Ee=!1,Fa=null,yi=!1,Ff=Error(r(519));function Ha(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Xo(vi(n,t)),Ff}function yg(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[Bt]=t,n[Qt]=s,a){case"dialog":Ae("cancel",n),Ae("close",n);break;case"iframe":case"object":case"embed":Ae("load",n);break;case"video":case"audio":for(a=0;a<hl.length;a++)Ae(hl[a],n);break;case"source":Ae("error",n);break;case"img":case"image":case"link":Ae("error",n),Ae("load",n);break;case"details":Ae("toggle",n);break;case"input":Ae("invalid",n),Lm(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":Ae("invalid",n);break;case"textarea":Ae("invalid",n),zm(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||V_(n.textContent,a)?(s.popover!=null&&(Ae("beforetoggle",n),Ae("toggle",n)),s.onScroll!=null&&Ae("scroll",n),s.onScrollEnd!=null&&Ae("scrollend",n),s.onClick!=null&&(n.onclick=Yi),n=!0):n=!1,n||Ha(t,!0)}function hc(t){for(Tn=t.return;Tn;)switch(Tn.tag){case 5:case 31:case 13:yi=!1;return;case 27:case 3:yi=!0;return;default:Tn=Tn.return}}function Es(t){if(t!==Tn)return!1;if(!Ee)return hc(t),Ee=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||md(t.type,t.memoizedProps)),a=!a),a&&Je&&Ha(t),hc(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Je=ov(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Je=ov(t)}else n===27?(n=Je,nr(t.type)?(t=Td,Td=null,Je=t):Je=n):Je=Tn?Ei(t.stateNode.nextSibling):null;return!0}function wr(){Je=Tn=null,Ee=!1}function Hf(){var t=Fa;return t!==null&&(Jn===null?Jn=t:Jn.push.apply(Jn,t),Fa=null),t}function Xo(t){Fa===null?Fa=[t]:Fa.push(t)}var Gf=Ct(null),Dr=null,_a=null;function Ga(t,n,a){Et(Gf,n._currentValue),n._currentValue=a}function va(t){t._currentValue=Gf.current,ft(Gf)}function dc(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function Vf(t,n,a,s){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var f=c.dependencies;if(f!==null){var v=c.child;f=f.firstContext;t:for(;f!==null;){var T=f;f=c;for(var H=0;H<n.length;H++)if(T.context===n[H]){f.lanes|=a,T=f.alternate,T!==null&&(T.lanes|=a),dc(f.return,a,t),s||(v=null);break t}f=T.next}}else if(c.tag===18){if(v=c.return,v===null)throw Error(r(341));v.lanes|=a,f=v.alternate,f!==null&&(f.lanes|=a),dc(v,a,t),v=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,v=c.alternate,v!==null&&(v.lanes|=a),dc(c.return,a,t),v=c.child,v=v!==null?v.sibling:null):v=c.child;if(v!==null)v.return=c;else for(v=c;v!==null;){if(v===t){v=null;break}if(c=v.sibling,c!==null){c.return=v.return,v=c;break}v=v.return}c=v}}function Ur(t,n,a,s){t=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var v=c.alternate;if(v===null)throw Error(r(387));if(v=v.memoizedProps,v!==null){var T=c.type;ai(c.pendingProps.value,v.value)||(t!==null?t.push(T):t=[T])}}else if(c===pe.current){if(v=c.alternate,v===null)throw Error(r(387));v.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(js):t=[js])}c=c.return}return t!==null&&Vf(n,t,a,s),n.flags|=262144,t!==null}function pc(t){for(t=t.firstContext;t!==null;){if(!ai(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Nr(t){Dr=t,_a=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Cn(t){return Mg(Dr,t)}function mc(t,n){return Dr===null&&Nr(t),Mg(t,n)}function Mg(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},_a===null){if(t===null)throw Error(r(308));_a=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else _a=_a.next=n;return a}var Cy=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},wy=o.unstable_scheduleCallback,Dy=o.unstable_NormalPriority,hn={$$typeof:St,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function kf(){return{controller:new Cy,data:new Map,refCount:0}}function Yo(t){t.refCount--,t.refCount===0&&wy(Dy,function(){t.controller.abort()})}function Eg(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var qo=null;function Uy(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Wo=null,Xf=0,Lr=0,Ts=null;function Ny(t,n){if(Wo===null){var a=Wo=[];Xf=0,Lr=sd(),Ts={status:"pending",value:void 0,then:function(s){a.push(s)}}}return Xf++,n.then(Tg,Tg),n}function Tg(){if(--Xf===0&&(qo=null,Wo!==null)){Ts!==null&&(Ts.status="fulfilled");var t=Wo;Wo=null,Lr=0,Ts=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Ly(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(s.status="rejected",s.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),s}var bg=V.S;V.S=function(t,n){if(__=Z(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Ny(t,n),qo!==null)for(var a=Vs;a!==null;)Eg(a,qo),a=a.next;if(a=t.types,a!==null){for(var s=Vs;s!==null;)Eg(s,a),s=s.next;if(Lr!==0){s=qo,s===null&&(s=qo=[]);for(var c=0;c<a.length;c++){var f=a[c];s.indexOf(f)===-1&&s.push(f)}}}bg!==null&&bg(t,n)};var Or=Ct(null);function Yf(){var t=Or.current;return t!==null?t:Ke.pooledCache}function gc(t,n){n===null?Et(Or,Or.current):Et(Or,n.pool)}function Ag(){var t=Yf();return t===null?null:{parent:hn._currentValue,pool:t}}var bs=Error(r(460)),qf=Error(r(474)),_c=Error(r(542)),vc={then:function(){}};function Rg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Cg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Yi,Yi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Dg(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Yi,Yi);else{if(t=Ke,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=s}},function(s){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Dg(t),t}throw Pr=n,bs}}function zr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Pr=a,bs):a}}var Pr=null;function wg(){if(Pr===null)throw Error(r(459));var t=Pr;return Pr=null,t}function Dg(t){if(t===bs||t===_c)throw Error(r(483))}var As=null,jo=0;function xc(t){var n=jo;return jo+=1,As===null&&(As=[]),Cg(As,t,n)}function Va(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Sc(t,n){throw n.$$typeof===G?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Ug(t){function n($,W){if(t){var at=$.deletions;at===null?($.deletions=[W],$.flags|=16):at.push(W)}}function a($,W){if(!t)return null;for(;W!==null;)n($,W),W=W.sibling;return null}function s($){for(var W=new Map;$!==null;)$.key===null?W.set($.index,$):W.set($.key,$),$=$.sibling;return W}function c($,W){return $=ma($,W),$.index=0,$.sibling=null,$}function f($,W,at){return $.index=at,t?(at=$.alternate,at!==null?(at=at.index,at<W?($.flags|=2,W):at):($.flags|=134217730,W)):($.flags|=1048576,W)}function v($){return t&&$.alternate===null&&($.flags|=134217730),$}function T($,W,at,Tt){return W===null||W.tag!==6?(W=Pf(at,$.mode,Tt),W.return=$,W):(W=c(W,at),W.return=$,W)}function H($,W,at,Tt){var jt=at.type;return jt===F?($=ht($,W,at.props.children,Tt,at.key),Va($,at),$):W!==null&&(W.elementType===jt||typeof jt=="object"&&jt!==null&&jt.$$typeof===wt&&zr(jt)===W.type)?(W=c(W,at.props),Va(W,at),W.return=$,W):(W=cc(at.type,at.key,at.props,null,$.mode,Tt),Va(W,at),W.return=$,W)}function et($,W,at,Tt){return W===null||W.tag!==4||W.stateNode.containerInfo!==at.containerInfo||W.stateNode.implementation!==at.implementation?(W=If(at,$.mode,Tt),W.return=$,W):(W=c(W,at.children||[]),W.return=$,W)}function ht($,W,at,Tt,jt){return W===null||W.tag!==7?(W=Cr(at,$.mode,Tt,jt),W.return=$,W):(W=c(W,at),W.return=$,W)}function bt($,W,at){if(typeof W=="string"&&W!==""||typeof W=="number"||typeof W=="bigint")return W=Pf(""+W,$.mode,at),W.return=$,W;if(typeof W=="object"&&W!==null){switch(W.$$typeof){case D:return at=cc(W.type,W.key,W.props,null,$.mode,at),Va(at,W),at.return=$,at;case C:return W=If(W,$.mode,at),W.return=$,W;case wt:return W=zr(W),bt($,W,at)}if(O(W)||pt(W))return W=Cr(W,$.mode,at,null),W.return=$,W;if(typeof W.then=="function")return bt($,xc(W),at);if(W.$$typeof===St)return bt($,mc($,W),at);Sc($,W)}return null}function J($,W,at,Tt){var jt=W!==null?W.key:null;if(typeof at=="string"&&at!==""||typeof at=="number"||typeof at=="bigint")return jt!==null?null:T($,W,""+at,Tt);if(typeof at=="object"&&at!==null){switch(at.$$typeof){case D:return at.key===jt?H($,W,at,Tt):null;case C:return at.key===jt?et($,W,at,Tt):null;case wt:return at=zr(at),J($,W,at,Tt)}if(O(at)||pt(at))return jt!==null?null:ht($,W,at,Tt,null);if(typeof at.then=="function")return J($,W,xc(at),Tt);if(at.$$typeof===St)return J($,W,mc($,at),Tt);Sc($,at)}return null}function lt($,W,at,Tt,jt){if(typeof Tt=="string"&&Tt!==""||typeof Tt=="number"||typeof Tt=="bigint")return $=$.get(at)||null,T(W,$,""+Tt,jt);if(typeof Tt=="object"&&Tt!==null){switch(Tt.$$typeof){case D:return $=$.get(Tt.key===null?at:Tt.key)||null,H(W,$,Tt,jt);case C:return $=$.get(Tt.key===null?at:Tt.key)||null,et(W,$,Tt,jt);case wt:return Tt=zr(Tt),lt($,W,at,Tt,jt)}if(O(Tt)||pt(Tt))return $=$.get(at)||null,ht(W,$,Tt,jt,null);if(typeof Tt.then=="function")return lt($,W,at,xc(Tt),jt);if(Tt.$$typeof===St)return lt($,W,at,mc(W,Tt),jt);Sc(W,Tt)}return null}function Gt($,W,at,Tt){for(var jt=null,we=null,ae=W,fe=W=0,mn=null;ae!==null&&fe<at.length;fe++){ae.index>fe?(mn=ae,ae=null):mn=ae.sibling;var Ne=J($,ae,at[fe],Tt);if(Ne===null){ae===null&&(ae=mn);break}t&&ae&&Ne.alternate===null&&n($,ae),W=f(Ne,W,fe),we===null?jt=Ne:we.sibling=Ne,we=Ne,ae=mn}if(fe===at.length)return a($,ae),Ee&&ga($,fe),jt;if(ae===null){for(;fe<at.length;fe++)ae=bt($,at[fe],Tt),ae!==null&&(W=f(ae,W,fe),we===null?jt=ae:we.sibling=ae,we=ae);return Ee&&ga($,fe),jt}for(ae=s(ae);fe<at.length;fe++)mn=lt(ae,$,fe,at[fe],Tt),mn!==null&&(t&&(Ne=mn.alternate,Ne!==null&&ae.delete(Ne.key===null?fe:Ne.key)),W=f(mn,W,fe),we===null?jt=mn:we.sibling=mn,we=mn);return t&&ae.forEach(function(or){return n($,or)}),Ee&&ga($,fe),jt}function Jt($,W,at,Tt){if(at==null)throw Error(r(151));for(var jt=null,we=null,ae=W,fe=W=0,mn=null,Ne=at.next();ae!==null&&!Ne.done;fe++,Ne=at.next()){ae.index>fe?(mn=ae,ae=null):mn=ae.sibling;var or=J($,ae,Ne.value,Tt);if(or===null){ae===null&&(ae=mn);break}t&&ae&&or.alternate===null&&n($,ae),W=f(or,W,fe),we===null?jt=or:we.sibling=or,we=or,ae=mn}if(Ne.done)return a($,ae),Ee&&ga($,fe),jt;if(ae===null){for(;!Ne.done;fe++,Ne=at.next())Ne=bt($,Ne.value,Tt),Ne!==null&&(W=f(Ne,W,fe),we===null?jt=Ne:we.sibling=Ne,we=Ne);return Ee&&ga($,fe),jt}for(ae=s(ae);!Ne.done;fe++,Ne=at.next())Ne=lt(ae,$,fe,Ne.value,Tt),Ne!==null&&(t&&(mn=Ne.alternate,mn!==null&&ae.delete(mn.key===null?fe:mn.key)),W=f(Ne,W,fe),we===null?jt=Ne:we.sibling=Ne,we=Ne);return t&&ae.forEach(function(d1){return n($,d1)}),Ee&&ga($,fe),jt}function xe($,W,at,Tt){if(typeof at=="object"&&at!==null&&at.type===F&&at.key===null&&at.props.ref===void 0&&(at=at.props.children),typeof at=="object"&&at!==null){switch(at.$$typeof){case D:t:{for(var jt=at.key;W!==null;){if(W.key===jt){if(jt=at.type,jt===F){if(W.tag===7){a($,W.sibling),Tt=c(W,at.props.children),Va(Tt,at),Tt.return=$,$=Tt;break t}}else if(W.elementType===jt||typeof jt=="object"&&jt!==null&&jt.$$typeof===wt&&zr(jt)===W.type){a($,W.sibling),Tt=c(W,at.props),Va(Tt,at),Tt.return=$,$=Tt;break t}a($,W);break}else n($,W);W=W.sibling}at.type===F?(Tt=Cr(at.props.children,$.mode,Tt,at.key),Va(Tt,at),Tt.return=$,$=Tt):(Tt=cc(at.type,at.key,at.props,null,$.mode,Tt),Va(Tt,at),Tt.return=$,$=Tt)}return v($);case C:t:{for(jt=at.key;W!==null;){if(W.key===jt)if(W.tag===4&&W.stateNode.containerInfo===at.containerInfo&&W.stateNode.implementation===at.implementation){a($,W.sibling),Tt=c(W,at.children||[]),Tt.return=$,$=Tt;break t}else{a($,W);break}else n($,W);W=W.sibling}Tt=If(at,$.mode,Tt),Tt.return=$,$=Tt}return v($);case wt:return at=zr(at),xe($,W,at,Tt)}if(O(at))return Gt($,W,at,Tt);if(pt(at)){if(jt=pt(at),typeof jt!="function")throw Error(r(150));return at=jt.call(at),Jt($,W,at,Tt)}if(typeof at.then=="function")return xe($,W,xc(at),Tt);if(at.$$typeof===St)return xe($,W,mc($,at),Tt);Sc($,at)}return typeof at=="string"&&at!==""||typeof at=="number"||typeof at=="bigint"?(at=""+at,W!==null&&W.tag===6?(a($,W.sibling),Tt=c(W,at),Tt.return=$,$=Tt):(a($,W),Tt=Pf(at,$.mode,Tt),Tt.return=$,$=Tt),v($)):a($,W)}return function($,W,at,Tt){try{jo=0;var jt=xe($,W,at,Tt);return As=null,jt}catch(ae){if(ae===bs||ae===_c)throw ae;var we=Zn(29,ae,null,$.mode);return we.lanes=Tt,we.return=$,we}finally{}}}var Ir=Ug(!0),Ng=Ug(!1),ka=!1;function Wf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function jf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Xa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ya(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Fe&2)!==0){var c=s.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),s.pending=n,n=lc(t),mg(t,null,a),n}return oc(t,s,n,a),lc(t)}function Zo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,nt(t,a)}}function Zf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var v={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=v:f=f.next=v,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:s.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Kf=!1;function Ko(){if(Kf){var t=Ts;if(t!==null)throw t}}function Qo(t,n,a,s){Kf=!1;var c=t.updateQueue;ka=!1;var f=c.firstBaseUpdate,v=c.lastBaseUpdate,T=c.shared.pending;if(T!==null){c.shared.pending=null;var H=T,et=H.next;H.next=null,v===null?f=et:v.next=et,v=H;var ht=t.alternate;ht!==null&&(ht=ht.updateQueue,T=ht.lastBaseUpdate,T!==v&&(T===null?ht.firstBaseUpdate=et:T.next=et,ht.lastBaseUpdate=H))}if(f!==null){var bt=c.baseState;v=0,ht=et=H=null,T=f;do{var J=T.lane&-536870913,lt=J!==T.lane;if(lt?(Ce&J)===J:(s&J)===J){J!==0&&J===Lr&&(Kf=!0),ht!==null&&(ht=ht.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});t:{var Gt=t,Jt=T;J=n;var xe=a;switch(Jt.tag){case 1:if(Gt=Jt.payload,typeof Gt=="function"){bt=Gt.call(xe,bt,J);break t}bt=Gt;break t;case 3:Gt.flags=Gt.flags&-65537|128;case 0:if(Gt=Jt.payload,J=typeof Gt=="function"?Gt.call(xe,bt,J):Gt,J==null)break t;bt=B({},bt,J);break t;case 2:ka=!0}}J=T.callback,J!==null&&(t.flags|=64,lt&&(t.flags|=8192),lt=c.callbacks,lt===null?c.callbacks=[J]:lt.push(J))}else lt={lane:J,tag:T.tag,payload:T.payload,callback:T.callback,next:null},ht===null?(et=ht=lt,H=bt):ht=ht.next=lt,v|=J;if(T=T.next,T===null){if(T=c.shared.pending,T===null)break;lt=T,T=lt.next,lt.next=null,c.lastBaseUpdate=lt,c.shared.pending=null}}while(!0);ht===null&&(H=bt),c.baseState=H,c.firstBaseUpdate=et,c.lastBaseUpdate=ht,f===null&&(c.shared.lanes=0),Ja|=v,t.lanes=v,t.memoizedState=bt}}function Lg(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function Og(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Lg(a[t],n)}var qa=Ct(null),yc=Ct(0);function zg(t,n){t=Ea,Et(yc,t),Et(qa,n),Ea=t|n.baseLanes}function Qf(){Et(yc,Ea),Et(qa,qa.current)}function Jf(){Ea=yc.current,ft(qa),ft(yc)}var wn=Ct(null),Pn=null;function Wa(t){var n=t.alternate;Et(Dn,Dn.current&1),Et(wn,t),Pn===null&&(n===null||qa.current!==null||n.memoizedState!==null)&&(Pn=t)}function $f(t){Et(Dn,Dn.current),Et(wn,t),Pn===null&&(Pn=t)}function Pg(t){t.tag===22?(Et(Dn,Dn.current),Et(wn,t),Pn===null&&(Pn=t)):ja()}function ja(){Et(Dn,Dn.current),Et(wn,wn.current)}function ri(t){ft(wn),Pn===t&&(Pn=null),ft(Dn)}var Dn=Ct(0);function Jo(t,n){Et(wn,wn.current),Et(Dn,n)}function th(t){ft(Dn),ft(wn),Pn===t&&(Pn=null)}function Mc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Md(a)||Ed(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var xa=0,ve=null,je=null,dn=null,Ec=!1,Rs=!1,Br=!1,Tc=0,$o=0,Cs=null,Oy=0;function on(){throw Error(r(321))}function eh(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ai(t[a],n[a]))return!1;return!0}function nh(t,n,a,s,c,f){return xa=f,ve=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,V.H=t===null||t.memoizedState===null?x0:S0,Br=!1,f=a(s,c),Br=!1,Rs&&(f=Bg(n,a,s,c)),Ig(t),f}function Ig(t){V.H=Uc;var n=je!==null&&je.next!==null;if(xa=0,dn=je=ve=null,Ec=!1,$o=0,Cs=null,n)throw Error(r(300));t===null||pn||(t=t.dependencies,t!==null&&pc(t)&&(pn=!0))}function Bg(t,n,a,s){ve=t;var c=0;do{if(Rs&&(Cs=null),$o=0,Rs=!1,25<=c)throw Error(r(301));if(c+=1,dn=je=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}V.H=Vy,f=n(a,s)}while(Rs);return f}function zy(){var t=V.H,n=t.useState()[0];return n=typeof n.then=="function"?tl(n):n,t=t.useState()[0],(je!==null?je.memoizedState:null)!==t&&(ve.flags|=1024),n}function ih(){var t=Tc!==0;return Tc=0,t}function ah(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function rh(t){if(Ec){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Ec=!1}xa=0,dn=je=ve=null,Rs=!1,$o=Tc=0,Cs=null}function kn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return dn===null?ve.memoizedState=dn=t:dn=dn.next=t,dn}function un(){if(je===null){var t=ve.alternate;t=t!==null?t.memoizedState:null}else t=je.next;var n=dn===null?ve.memoizedState:dn.next;if(n!==null)dn=n,je=t;else{if(t===null)throw ve.alternate===null?Error(r(467)):Error(r(310));je=t,t={memoizedState:je.memoizedState,baseState:je.baseState,baseQueue:je.baseQueue,queue:je.queue,next:null},dn===null?ve.memoizedState=dn=t:dn=dn.next=t}return dn}function bc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function tl(t){var n=$o;return $o+=1,Cs===null&&(Cs=[]),t=Cg(Cs,t,n),n=ve,(dn===null?n.memoizedState:dn.next)===null&&(n=n.alternate,V.H=n===null||n.memoizedState===null?x0:S0),t}function Ac(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return tl(t);if(t.$$typeof===Y)return;if(t.$$typeof===St)return Cn(t)}throw Error(r(438,String(t)))}function sh(t){var n=null,a=ve.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=ve.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=bc(),ve.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=$t;return n.index++,a}function Sa(t,n){return typeof n=="function"?n(t):n}function Rc(t){var n=un();return oh(n,je,t)}function oh(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var c=t.baseQueue,f=s.pending;if(f!==null){if(c!==null){var v=c.next;c.next=f.next,f.next=v}n.baseQueue=c=f,s.pending=null}if(f=t.baseState,c===null)t.memoizedState=f;else{n=c.next;var T=v=null,H=null,et=n,ht=!1;do{var bt=et.lane&-536870913;if(bt!==et.lane?(Ce&bt)===bt:(xa&bt)===bt){var J=et.revertLane;if(J===0)H!==null&&(H=H.next={lane:0,revertLane:0,gesture:null,action:et.action,hasEagerState:et.hasEagerState,eagerState:et.eagerState,next:null}),bt===Lr&&(ht=!0);else if((xa&J)===J){et=et.next,J===Lr&&(ht=!0);continue}else bt={lane:0,revertLane:et.revertLane,gesture:null,action:et.action,hasEagerState:et.hasEagerState,eagerState:et.eagerState,next:null},H===null?(T=H=bt,v=f):H=H.next=bt,ve.lanes|=J,Ja|=J;bt=et.action,Br&&a(f,bt),f=et.hasEagerState?et.eagerState:a(f,bt)}else J={lane:bt,revertLane:et.revertLane,gesture:et.gesture,action:et.action,hasEagerState:et.hasEagerState,eagerState:et.eagerState,next:null},H===null?(T=H=J,v=f):H=H.next=J,ve.lanes|=bt,Ja|=bt;et=et.next}while(et!==null&&et!==n);if(H===null?v=f:H.next=T,!ai(f,t.memoizedState)&&(pn=!0,ht&&(a=Ts,a!==null)))throw a;t.memoizedState=f,t.baseState=v,t.baseQueue=H,s.lastRenderedState=f}return c===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function lh(t){var n=un(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var v=c=c.next;do f=t(f,v.action),v=v.next;while(v!==c);ai(f,n.memoizedState)||(pn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,s]}function Fg(t,n,a){var s=ve,c=un(),f=Ee;if(f){if(a===void 0)throw Error(r(407));a=a()}else a=n();var v=!ai((je||c).memoizedState,a);if(v&&(c.memoizedState=a,pn=!0),c=c.queue,fh(Vg.bind(null,s,c,t),[t]),t=c.getSnapshot!==n||v||dn!==null&&(dn.memoizedState.tag&1)!==0,ws(t?9:8,{destroy:void 0},Gg.bind(null,s,c,a,n),null),t){if(s.flags|=2048,Ke===null)throw Error(r(349));f||(xa&127)!==0||Hg(s,n,a)}return a}function Hg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=ve.updateQueue,n===null?(n=bc(),ve.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Gg(t,n,a,s){n.value=a,n.getSnapshot=s,kg(n)&&Xg(t)}function Vg(t,n,a){return a(function(){kg(n)&&Xg(t)})}function kg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ai(t,a)}catch{return!0}}function Xg(t){var n=Rr(t,2);n!==null&&$n(n,t,2)}function ch(t){var n=kn();if(typeof t=="function"){var a=t;if(t=a(),Br){vn(!0);try{a()}finally{vn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:t},n}function Yg(t,n,a,s){return t.baseState=a,oh(t,je,typeof s=="function"?s:Sa)}function Py(t,n,a,s,c){if(Dc(t))throw Error(r(485));if(t=n.action,t!==null){var f={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(v){f.listeners.push(v)}};V.T!==null?a(!0):f.isTransition=!1,s(f),a=n.pending,a===null?(f.next=n.pending=f,qg(n,f)):(f.next=a.next,n.pending=a.next=f)}}function qg(t,n){var a=n.action,s=n.payload,c=t.state;if(n.isTransition){var f=V.T,v={};v.types=f!==null?f.types:null,V.T=v;try{var T=a(c,s),H=V.S;H!==null&&H(v,T),Wg(t,n,T)}catch(et){uh(t,n,et)}finally{f!==null&&v.types!==null&&(f.types=v.types),V.T=f}}else try{f=a(c,s),Wg(t,n,f)}catch(et){uh(t,n,et)}}function Wg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){jg(t,n,s)},function(s){return uh(t,n,s)}):jg(t,n,a)}function jg(t,n,a){n.status="fulfilled",n.value=a,Zg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,qg(t,a)))}function uh(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,Zg(n),n=n.next;while(n!==s)}t.action=null}function Zg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Kg(t,n){return n}function Qg(t,n){if(Ee){var a=Ke.formState;if(a!==null){t:{var s=ve;if(Ee){if(Je){e:{for(var c=Je,f=yi;c.nodeType!==8;){if(!f){c=null;break e}if(c=Ei(c.nextSibling),c===null){c=null;break e}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){Je=Ei(c.nextSibling),s=c.data==="F!";break t}}Ha(s)}s=!1}s&&(n=a[0])}}return a=kn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Kg,lastRenderedState:n},a.queue=s,a=g0.bind(null,ve,s),s.dispatch=a,s=ch(!1),f=gh.bind(null,ve,!1,s.queue),s=kn(),c={state:n,dispatch:null,action:t,pending:null},s.queue=c,a=Py.bind(null,ve,c,f,a),c.dispatch=a,s.memoizedState=t,[n,a,!1]}function Jg(t){var n=un();return $g(n,je,t)}function $g(t,n,a){if(n=oh(t,n,Kg)[0],t=Rc(Sa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=tl(n)}catch(v){throw v===bs?_c:v}else s=n;n=un();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(ve.flags|=2048,ws(9,{destroy:void 0},Iy.bind(null,c,a),null)),[s,f,t]}function Iy(t,n){t.action=n}function t0(t){var n=un(),a=je;if(a!==null)return $g(n,a,t);un(),n=n.memoizedState,a=un();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function ws(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=ve.updateQueue,n===null&&(n=bc(),ve.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function e0(){return un().memoizedState}function Cc(t,n,a,s){var c=kn();ve.flags|=t,c.memoizedState=ws(1|n,{destroy:void 0},a,s===void 0?null:s)}function wc(t,n,a,s){var c=un();s=s===void 0?null:s;var f=c.memoizedState.inst;je!==null&&s!==null&&eh(s,je.memoizedState.deps)?c.memoizedState=ws(n,f,a,s):(ve.flags|=t,c.memoizedState=ws(1|n,f,a,s))}function n0(t,n){Cc(8390656,8,t,n)}function fh(t,n){wc(2048,8,t,n)}function By(t){ve.flags|=4;var n=ve.updateQueue;if(n===null)n=bc(),ve.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function i0(t){var n=un().memoizedState;return By({ref:n,nextImpl:t}),function(){if((Fe&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function a0(t,n){return wc(4,2,t,n)}function r0(t,n){return wc(4,4,t,n)}function s0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function o0(t,n,a){a=a!=null?a.concat([t]):null,wc(4,4,s0.bind(null,n,t),a)}function hh(){}function l0(t,n){var a=un();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&eh(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function c0(t,n){var a=un();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&eh(n,s[1]))return s[0];if(s=t(),Br){vn(!0);try{t()}finally{vn(!1)}}return a.memoizedState=[s,n],s}function dh(t,n,a){return a===void 0||(xa&1073741824)!==0&&(Ce&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=x_(),ve.lanes|=t,Ja|=t,a)}function u0(t,n,a,s){return ai(a,n)?a:qa.current!==null?(t=dh(t,a,s),ai(t,n)||(pn=!0),t):(xa&106)===0||(xa&1073741824)!==0&&(Ce&261930)===0?(pn=!0,t.memoizedState=a):(t=x_(),ve.lanes|=t,Ja|=t,n)}function f0(t,n,a,s,c){var f=Q.p;Q.p=f!==0&&8>f?f:8;var v=V.T,T={};T.types=v!==null?v.types:null,V.T=T,gh(t,!1,n,a);try{var H=c(),et=V.S;if(et!==null&&et(T,H),H!==null&&typeof H=="object"&&typeof H.then=="function"){var ht=Ly(H,s);el(t,n,ht,ci(t))}else el(t,n,s,ci(t))}catch(bt){el(t,n,{then:function(){},status:"rejected",reason:bt},ci())}finally{Q.p=f,v!==null&&T.types!==null&&(v.types=T.types),V.T=v}}function Fy(){}function ph(t,n,a,s){if(t.tag!==5)throw Error(r(476));var c=h0(t).queue;f0(t,c,n,U,a===null?Fy:function(){return d0(t),a(s)})}function h0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:U,baseState:U,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:U},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function d0(t){var n=h0(t);n.next===null&&(n=t.alternate.memoizedState),el(t,n.next.queue,{},ci())}function mh(){return Cn(js)}function p0(){return un().memoizedState}function m0(){return un().memoizedState}function Hy(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ci();t=Xa(a);var s=Ya(n,t,a);s!==null&&($n(s,n,a),Zo(s,n,a)),n={cache:kf()},t.payload=n;return}n=n.return}}function Gy(t,n,a){var s=ci();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Dc(t)?_0(n,a):(a=Of(t,n,a,s),a!==null&&($n(a,t,s),v0(a,n,s)))}function g0(t,n,a){var s=ci();el(t,n,a,s)}function el(t,n,a,s){var c={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Dc(t))_0(n,c);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var v=n.lastRenderedState,T=f(v,a);if(c.hasEagerState=!0,c.eagerState=T,ai(T,v))return oc(t,n,c,0),Ke===null&&sc(),!1}catch{}finally{}if(a=Of(t,n,c,s),a!==null)return $n(a,t,s),v0(a,n,s),!0}return!1}function gh(t,n,a,s){if(s={lane:2,revertLane:sd(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},Dc(t)){if(n)throw Error(r(479))}else n=Of(t,a,s,2),n!==null&&$n(n,t,2)}function Dc(t){var n=t.alternate;return t===ve||n!==null&&n===ve}function _0(t,n){Rs=Ec=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function v0(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,nt(t,a)}}var Uc={readContext:Cn,use:Ac,useCallback:on,useContext:on,useEffect:on,useImperativeHandle:on,useLayoutEffect:on,useInsertionEffect:on,useMemo:on,useReducer:on,useRef:on,useState:on,useDebugValue:on,useDeferredValue:on,useTransition:on,useSyncExternalStore:on,useId:on,useHostTransitionStatus:on,useFormState:on,useActionState:on,useOptimistic:on,useMemoCache:on,useCacheRefresh:on,useEffectEvent:on},x0={readContext:Cn,use:Ac,useCallback:function(t,n){return kn().memoizedState=[t,n===void 0?null:n],t},useContext:Cn,useEffect:n0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Cc(4194308,4,s0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Cc(4194308,4,t,n)},useInsertionEffect:function(t,n){Cc(4,2,t,n)},useMemo:function(t,n){var a=kn();n=n===void 0?null:n;var s=t();if(Br){vn(!0);try{t()}finally{vn(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=kn();if(a!==void 0){var c=a(n);if(Br){vn(!0);try{a(n)}finally{vn(!1)}}}else c=n;return s.memoizedState=s.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},s.queue=t,t=t.dispatch=Gy.bind(null,ve,t),[s.memoizedState,t]},useRef:function(t){var n=kn();return t={current:t},n.memoizedState=t},useState:function(t){t=ch(t);var n=t.queue,a=g0.bind(null,ve,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:hh,useDeferredValue:function(t,n){var a=kn();return dh(a,t,n)},useTransition:function(){var t=ch(!1);return t=f0.bind(null,ve,t.queue,!0,!1),kn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=ve,c=kn();if(Ee){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Ke===null)throw Error(r(349));(Ce&127)!==0||Hg(s,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,n0(Vg.bind(null,s,f,t),[t]),s.flags|=2048,ws(9,{destroy:void 0},Gg.bind(null,s,f,a,n),null),a},useId:function(){var t=kn(),n=Ke.identifierPrefix;if(Ee){var a=Wi,s=qi;a=(s&~(1<<32-On(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Tc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=Oy++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:mh,useFormState:Qg,useActionState:Qg,useOptimistic:function(t){var n=kn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=gh.bind(null,ve,!0,a),a.dispatch=n,[t,n]},useMemoCache:sh,useCacheRefresh:function(){return kn().memoizedState=Hy.bind(null,ve)},useEffectEvent:function(t){var n=kn(),a={impl:t};return n.memoizedState=a,function(){if((Fe&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},S0={readContext:Cn,use:Ac,useCallback:l0,useContext:Cn,useEffect:fh,useImperativeHandle:o0,useInsertionEffect:a0,useLayoutEffect:r0,useMemo:c0,useReducer:Rc,useRef:e0,useState:function(){return Rc(Sa)},useDebugValue:hh,useDeferredValue:function(t,n){var a=un();return u0(a,je.memoizedState,t,n)},useTransition:function(){var t=Rc(Sa)[0],n=un().memoizedState;return[typeof t=="boolean"?t:tl(t),n]},useSyncExternalStore:Fg,useId:p0,useHostTransitionStatus:mh,useFormState:Jg,useActionState:Jg,useOptimistic:function(t,n){var a=un();return Yg(a,je,t,n)},useMemoCache:sh,useCacheRefresh:m0,useEffectEvent:i0},Vy={readContext:Cn,use:Ac,useCallback:l0,useContext:Cn,useEffect:fh,useImperativeHandle:o0,useInsertionEffect:a0,useLayoutEffect:r0,useMemo:c0,useReducer:lh,useRef:e0,useState:function(){return lh(Sa)},useDebugValue:hh,useDeferredValue:function(t,n){var a=un();return je===null?dh(a,t,n):u0(a,je.memoizedState,t,n)},useTransition:function(){var t=lh(Sa)[0],n=un().memoizedState;return[typeof t=="boolean"?t:tl(t),n]},useSyncExternalStore:Fg,useId:p0,useHostTransitionStatus:mh,useFormState:t0,useActionState:t0,useOptimistic:function(t,n){var a=un();return je!==null?Yg(a,je,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:sh,useCacheRefresh:m0,useEffectEvent:i0};function _h(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:B({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var vh={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=ci(),c=Xa(s);c.payload=n,a!=null&&(c.callback=a),n=Ya(t,c,s),n!==null&&($n(n,t,s),Zo(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=ci(),c=Xa(s);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=Ya(t,c,s),n!==null&&($n(n,t,s),Zo(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ci(),s=Xa(a);s.tag=2,n!=null&&(s.callback=n),n=Ya(t,s,a),n!==null&&($n(n,t,a),Zo(n,t,a))}};function y0(t,n,a,s,c,f,v){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,f,v):n.prototype&&n.prototype.isPureReactComponent?!Go(a,s)||!Go(c,f):!0}function M0(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&vh.enqueueReplaceState(n,n.state,null)}function Fr(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=B({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function E0(t){rc(t)}function T0(t){console.error(t)}function b0(t){rc(t)}function Nc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function A0(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function xh(t,n,a){return a=Xa(a),a.tag=3,a.payload={element:null},a.callback=function(){Nc(t,n)},a}function R0(t){return t=Xa(t),t.tag=3,t}function C0(t,n,a,s){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=s.value;t.payload=function(){return c(f)},t.callback=function(){A0(n,a,s)}}var v=a.stateNode;v!==null&&typeof v.componentDidCatch=="function"&&(t.callback=function(){A0(n,a,s),typeof c!="function"&&($a===null?$a=new Set([this]):$a.add(this));var T=s.stack;this.componentDidCatch(s.value,{componentStack:T!==null?T:""})})}function ky(t,n,a,s,c){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Ur(n,a,c,!0),a=wn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Pn===null?$c():a.alternate===null&&ln===0&&(ln=3),a.flags&=-257,a.flags|=65536,a.lanes=c,s===vc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),id(t,s,c)),!1;case 22:return a.flags|=65536,s===vc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),id(t,s,c)),!1}throw Error(r(435,a.tag))}return id(t,s,c),$c(),!1}if(Ee)return n=wn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,s!==Ff&&(t=Error(r(422),{cause:s}),Xo(vi(t,a)))):(s!==Ff&&(n=Error(r(423),{cause:s}),Xo(vi(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,s=vi(s,a),c=xh(t.stateNode,s,c),Zf(t,c),ln!==4&&(ln=2)),!1;var f=Error(r(520),{cause:s});if(f=vi(f,a),cl===null?cl=[f]:cl.push(f),ln!==4&&(ln=2),n===null)return!0;s=vi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=xh(a.stateNode,s,t),Zf(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&($a===null||!$a.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=R0(c),C0(c,t,a,s),Zf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Sh=Error(r(461)),pn=!1;function Sn(t,n,a,s){n.child=t===null?Ng(n,null,a,s):Ir(n,t.child,a,s)}function w0(t,n,a,s,c){a=a.render;var f=n.ref;if("ref"in s){var v={};for(var T in s)T!=="ref"&&(v[T]=s[T])}else v=s;return Nr(n),s=nh(t,n,a,v,f,c),T=ih(),t!==null&&!pn?(ah(t,n,c),ya(t,n,c)):(Ee&&T&&fc(n),n.flags|=1,Sn(t,n,s,c),n.child)}function D0(t,n,a,s,c){if(t===null){var f=a.type;return typeof f=="function"&&!zf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,U0(t,n,f,s,c)):(t=cc(a.type,null,s,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!Ch(t,c)){var v=f.memoizedProps;if(a=a.compare,a=a!==null?a:Go,a(v,s)&&t.ref===n.ref)return ya(t,n,c)}return n.flags|=1,t=ma(f,s),t.ref=n.ref,t.return=n,n.child=t}function U0(t,n,a,s,c){if(t!==null){var f=t.memoizedProps;if(Go(f,s)&&t.ref===n.ref)if(pn=!1,n.pendingProps=s=f,Ch(t,c))(t.flags&131072)!==0&&(pn=!0);else return n.lanes=t.lanes,ya(t,n,c)}return yh(t,n,a,s,c)}function N0(t,n,a,s){var c=s.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(s=n.child=t.child,c=0;s!==null;)c=c|s.lanes|s.childLanes,s=s.sibling;s=c&~f}else s=0,n.child=null;return L0(t,n,f,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&gc(n,f!==null?f.cachePool:null),f!==null?zg(n,f):Qf(),Pg(n);else return s=n.lanes=536870912,L0(t,n,f!==null?f.baseLanes|a:a,a,s)}else f!==null?(gc(n,f.cachePool),zg(n,f),ja(),n.memoizedState=null):(t!==null&&gc(n,null),Qf(),ja());return Sn(t,n,c,a),n.child}function nl(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function L0(t,n,a,s,c){var f=Yf();return f=f===null?null:{parent:hn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&gc(n,null),Qf(),Pg(n),t!==null&&Ur(t,n,s,!0),n.childLanes=c,null}function Lc(t,n){return n=Oc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function O0(t,n,a){return Ir(n,t.child,null,a),t=Lc(n,n.pendingProps),t.flags|=2,ri(n),n.memoizedState=null,t}function Xy(t,n,a){var s=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Ee){if(s.mode==="hidden")return t=Lc(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},nl(null,t);if($f(n),(t=Je)?(t=sv(t,yi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ba!==null?{id:qi,overflow:Wi}:null,retryLane:536870912,hydrationErrors:null},a=_g(t),a.return=n,n.child=a,Tn=n,Je=null)):t=null,t===null)throw Ha(n);return n.lanes=536870912,null}return Lc(n,s)}var f=t.memoizedState;if(f!==null){var v=f.dehydrated;if($f(n),c)if(n.flags&256)n.flags&=-257,n=O0(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(pn||Ur(t,n,a,!1),c=(a&t.childLanes)!==0,pn||c){if(qa.current===null){if(s=Ke,s!==null&&(v=mt(s,a),v!==0&&v!==f.retryLane))throw f.retryLane=v,Rr(t,v),$n(s,t,v),Sh;$c()}n=O0(t,n,a)}else t=f.treeContext,Je=Ei(v.nextSibling),Tn=n,Ee=!0,Fa=null,yi=!1,t!==null&&Sg(n,t),n=Lc(n,s),n.flags|=134221824;return n}return t=ma(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Ds(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function yh(t,n,a,s,c){return Nr(n),a=nh(t,n,a,s,void 0,c),s=ih(),t!==null&&!pn?(ah(t,n,c),ya(t,n,c)):(Ee&&s&&fc(n),n.flags|=1,Sn(t,n,a,c),n.child)}function z0(t,n,a,s,c,f){return Nr(n),n.updateQueue=null,a=Bg(n,s,a,c),Ig(t),s=ih(),t!==null&&!pn?(ah(t,n,f),ya(t,n,f)):(Ee&&s&&fc(n),n.flags|=1,Sn(t,n,a,f),n.child)}function P0(t,n,a,s,c){if(Nr(n),n.stateNode===null){var f=Ss,v=a.contextType;typeof v=="object"&&v!==null&&(f=Cn(v)),f=new a(s,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=vh,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=s,f.state=n.memoizedState,f.refs={},Wf(n),v=a.contextType,f.context=typeof v=="object"&&v!==null?Cn(v):Ss,f.state=n.memoizedState,v=a.getDerivedStateFromProps,typeof v=="function"&&(_h(n,a,v,s),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(v=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),v!==f.state&&vh.enqueueReplaceState(f,f.state,null),Qo(n,s,f,c),Ko(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){f=n.stateNode;var T=n.memoizedProps,H=Fr(a,T);f.props=H;var et=f.context,ht=a.contextType;v=Ss,typeof ht=="object"&&ht!==null&&(v=Cn(ht));var bt=a.getDerivedStateFromProps;ht=typeof bt=="function"||typeof f.getSnapshotBeforeUpdate=="function",T=n.pendingProps!==T,ht||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(T||et!==v)&&M0(n,f,s,v),ka=!1;var J=n.memoizedState;f.state=J,Qo(n,s,f,c),Ko(),et=n.memoizedState,T||J!==et||ka?(typeof bt=="function"&&(_h(n,a,bt,s),et=n.memoizedState),(H=ka||y0(n,a,H,s,J,et,v))?(ht||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=et),f.props=s,f.state=et,f.context=v,s=H):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{f=n.stateNode,jf(t,n),v=n.memoizedProps,ht=Fr(a,v),f.props=ht,bt=n.pendingProps,J=f.context,et=a.contextType,H=Ss,typeof et=="object"&&et!==null&&(H=Cn(et)),T=a.getDerivedStateFromProps,(et=typeof T=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(v!==bt||J!==H)&&M0(n,f,s,H),ka=!1,J=n.memoizedState,f.state=J,Qo(n,s,f,c),Ko();var lt=n.memoizedState;v!==bt||J!==lt||ka||t!==null&&t.dependencies!==null&&pc(t.dependencies)?(typeof T=="function"&&(_h(n,a,T,s),lt=n.memoizedState),(ht=ka||y0(n,a,ht,s,J,lt,H)||t!==null&&t.dependencies!==null&&pc(t.dependencies))?(et||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(s,lt,H),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(s,lt,H)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&J===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&J===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=lt),f.props=s,f.state=lt,f.context=H,s=ht):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&J===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&J===t.memoizedState||(n.flags|=1024),s=!1)}return f=s,Ds(t,n),s=(n.flags&128)!==0,f||s?(f=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&s?(n.child=Ir(n,t.child,null,c),n.child=Ir(n,null,a,c)):Sn(t,n,a,c),n.memoizedState=f.state,t=n.child):t=ya(t,n,c),t}function I0(t,n,a,s){return wr(),n.flags|=256,Sn(t,n,a,s),n.child}var Mh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Eh(t){return{baseLanes:t,cachePool:Ag()}}function Th(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=li),t}function B0(t,n,a){var s=n.pendingProps,c=!1,f=(n.flags&128)!==0,v;if((v=f)||(v=t!==null&&t.memoizedState===null?!1:(Dn.current&2)!==0),v&&(c=!0,n.flags&=-129),v=(n.flags&32)!==0,n.flags&=-33,t===null){if(Ee){if(c?Wa(n):ja(),(t=Je)?(t=sv(t,yi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ba!==null?{id:qi,overflow:Wi}:null,retryLane:536870912,hydrationErrors:null},a=_g(t),a.return=n,n.child=a,Tn=n,Je=null)):t=null,t===null)throw Ha(n);return Ed(t)?n.lanes=32:n.lanes=536870912,null}return f=s.children,s=s.fallback,c?(ja(),c=n.mode,f=Oc({mode:"hidden",children:f},c),s=Cr(s,c,a,null),f.return=n,s.return=n,f.sibling=s,n.child=f,s=n.child,s.memoizedState=Eh(a),s.childLanes=Th(t,v,a),n.memoizedState=Mh,nl(null,s)):(Wa(n),bh(n,f))}var T=t.memoizedState;if(T!==null){var H=T.dehydrated;if(H!==null)return Yy(t,n,f,v,s,H,T,a)}return c?(ja(),c=s.fallback,f=n.mode,T=t.child,H=T.sibling,s=ma(T,{mode:"hidden",children:s.children}),s.subtreeFlags=T.subtreeFlags&1206910976,H!==null?c=ma(H,c):(c=Cr(c,f,a,null),c.flags|=2),c.return=n,s.return=n,s.sibling=c,n.child=s,nl(null,s),s=n.child,c=t.child.memoizedState,c===null?c=Eh(a):(f=c.cachePool,f!==null?(T=hn._currentValue,f=f.parent!==T?{parent:T,pool:T}:f):f=Ag(),c={baseLanes:c.baseLanes|a,cachePool:f}),s.memoizedState=c,s.childLanes=Th(t,v,a),n.memoizedState=Mh,nl(t.child,s)):(Wa(n),a=t.child,t=a.sibling,a=ma(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(v=n.deletions,v===null?(n.deletions=[t],n.flags|=16):v.push(t)),n.child=a,n.memoizedState=null,a)}function bh(t,n){return n=Oc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Oc(t,n){return t=Zn(22,t,null,n),t.lanes=0,t}function zc(t,n,a){return Ir(n,t.child,null,a),t=bh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Yy(t,n,a,s,c,f,v,T){if(a)return n.flags&256?(Wa(n),n.flags&=-257,zc(t,n,T)):n.memoizedState!==null?(ja(),n.child=t.child,n.flags|=128,null):(ja(),f=c.fallback,v=n.mode,c=Oc({mode:"visible",children:c.children},v),f=Cr(f,v,T,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,Ir(n,t.child,null,T),c=n.child,c.memoizedState=Eh(T),c.childLanes=Th(t,s,T),n.memoizedState=Mh,nl(null,c));if(Wa(n),Ed(f)){if(s=f.nextSibling&&f.nextSibling.dataset,s)var H=s.dgst;return s=H,s!==""&&(c=Error(r(419)),c.stack="",c.digest=s,Xo({value:c,source:null,stack:null})),zc(t,n,T)}if(pn||Ur(t,n,T,!1),s=(T&t.childLanes)!==0,pn||s){if(qa.current!==null)return zc(t,n,T);if(s=Ke,s!==null&&(c=mt(s,T),c!==0&&c!==v.retryLane))throw v.retryLane=c,Rr(t,c),$n(s,t,c),Sh;return Md(f)||$c(),zc(t,n,T)}return Md(f)?(n.flags|=192,n.child=t.child,null):(t=v.treeContext,Je=Ei(f.nextSibling),Tn=n,Ee=!0,Fa=null,yi=!1,t!==null&&Sg(n,t),n=bh(n,c.children),n.flags|=134221824,n)}function F0(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),dc(t.return,n,a)}function H0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&Mc(a)===null&&(n=t),t=t.sibling}return n}function Pc(t,n,a,s,c,f){var v=t.memoizedState;v===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:c,treeForkCount:f}:(v.isBackwards=n,v.rendering=null,v.renderingStartTime=0,v.last=s,v.tail=a,v.tailMode=c,v.treeForkCount=f)}function Ah(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Rh(t,n,a){var s=n.pendingProps,c=s.revealOrder,f=s.tail;s=s.children;var v=Dn.current;if(n.flags&128)return Jo(n,v),null;var T=(v&2)!==0;if(T?(v=v&1|2,n.flags|=128):v&=1,Jo(n,v),c==="backwards"&&t!==null?(Ah(t),Sn(t,n,s,a),Ah(t)):Sn(t,n,s,a),s=Ee?ko:0,!T&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&F0(t,a,n);else if(t.tag===19)F0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=H0(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,Ah(n)),Pc(n,!0,c,null,f,s);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&Mc(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}Pc(n,!0,a,null,f,s);break;case"together":Pc(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=H0(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Pc(n,!1,c,a,f,s)}return n.child}function G0(t,n,a){var s=n.pendingProps;return Ga(n,n.type,s.value),Sn(t,n,s.children,a),n.child}function ya(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Ja|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Ur(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=ma(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ma(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Ch(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&pc(t)))}function qy(t,n,a){switch(n.tag){case 3:z(n,n.stateNode.containerInfo),Ga(n,hn,t.memoizedState.cache),wr();break;case 27:case 5:ot(n);break;case 4:z(n,n.stateNode.containerInfo);break;case 10:Ga(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,$f(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Wa(n),n.flags|=128,null;s=Ur(t,n,a,!1);var c=n.child.childLanes;return s||(a&c)!==0?B0(t,n,a):(Wa(n),t=ya(t,n,a),t!==null?t.sibling:null)}Wa(n);break;case 19:if(n.flags&128)return Rh(t,n,a);if(c=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Ur(t,n,a,!1),s=(a&n.childLanes)!==0),c){if(s)return Rh(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Jo(n,Dn.current),s)break;return null;case 22:return n.lanes=0,N0(t,n,a,n.pendingProps);case 24:Ga(n,hn,t.memoizedState.cache)}return ya(t,n,a)}function V0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)pn=!0;else{if(!Ch(t,a)&&(n.flags&128)===0)return pn=!1,qy(t,n,a);pn=(t.flags&131072)!==0}else pn=!1,Ee&&(n.flags&1048576)!==0&&xg(n,ko,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=zr(n.elementType),n.type=t,typeof t=="function")zf(t)?(s=Fr(t,s),n.tag=1,n=P0(null,n,t,s,a)):(n.tag=0,n=yh(null,n,t,s,a));else{if(t!=null){var c=t.$$typeof;if(c===K){n.tag=11,n=w0(null,n,t,s,a);break t}else if(c===rt){n.tag=14,n=D0(null,n,t,s,a);break t}else if(c===St){n.tag=10,n.type=t,n=G0(null,n,a);break t}}throw n=I(t)||t,Error(r(306,n,""))}}return n;case 0:return yh(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,c=Fr(s,n.pendingProps),P0(t,n,s,c,a);case 3:t:{if(z(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var f=n.memoizedState;c=f.element,jf(t,n),Qo(n,s,null,a);var v=n.memoizedState;if(s=v.cache,Ga(n,hn,s),s!==f.cache&&Vf(n,[hn],a,!0),Ko(),s=v.element,f.isDehydrated)if(f={element:s,isDehydrated:!1,cache:v.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=I0(t,n,s,a);break t}else if(s!==c){c=vi(Error(r(424)),n),Xo(c),n=I0(t,n,s,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Je=Ei(t.firstChild),Tn=n,Ee=!0,Fa=null,yi=!0,a=Ng(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(wr(),s===c){n=ya(t,n,a);break t}Sn(t,n,s,a)}n=n.child}return n;case 26:return Ds(t,n),t===null?(a=dv(n.type,null,n.pendingProps,null))?n.memoizedState=a:Ee||(n.stateNode=q_(n.type,n.pendingProps,le.current,n)):n.memoizedState=dv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return ot(n),t===null&&Ee&&(s=n.stateNode=cv(n.type,n.pendingProps,le.current),Tn=n,yi=!0,c=Je,nr(n.type)?(Td=c,Je=Ei(s.firstChild)):Je=c),Sn(t,n,n.pendingProps.children,a),Ds(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Ee&&((c=s=Je)&&(s=HM(s,n.type,n.pendingProps,yi),s!==null?(n.stateNode=s,Tn=n,Je=Ei(s.firstChild),yi=!1,c=!0):c=!1),c||Ha(n)),ot(n),c=n.type,f=n.pendingProps,v=t!==null?t.memoizedProps:null,s=f.children,md(c,f)?s=null:v!==null&&md(c,v)&&(n.flags|=32),n.memoizedState!==null&&(c=nh(t,n,zy,null,null,a),js._currentValue=c),Ds(t,n),Sn(t,n,s,a),n.child;case 6:return t===null&&Ee&&((t=a=Je)&&(a=GM(a,n.pendingProps,yi),a!==null?(n.stateNode=a,Tn=n,Je=null,t=!0):t=!1),t||Ha(n)),null;case 13:return B0(t,n,a);case 4:return z(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Ir(n,null,s,a):Sn(t,n,s,a),n.child;case 11:return w0(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,Ds(t,n),Sn(t,n,s,a),n.child;case 8:return Sn(t,n,n.pendingProps.children,a),n.child;case 12:return Sn(t,n,n.pendingProps.children,a),n.child;case 10:return G0(t,n,a);case 9:return c=n.type._context,s=n.pendingProps.children,Nr(n),c=Cn(c),s=s(c),n.flags|=1,Sn(t,n,s,a),n.child;case 14:return D0(t,n,n.type,n.pendingProps,a);case 15:return U0(t,n,n.type,n.pendingProps,a);case 19:return Rh(t,n,a);case 31:return Xy(t,n,a);case 22:return N0(t,n,a,n.pendingProps);case 24:return Nr(n),s=Cn(hn),t===null?(c=Yf(),c===null&&(c=Ke,f=kf(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:s,cache:c},Wf(n),Ga(n,hn,c)):((t.lanes&a)!==0&&(jf(t,n),Qo(n,null,null,a),Ko()),c=t.memoizedState,f=n.memoizedState,c.parent!==s?(c={parent:s,cache:s},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Ga(n,hn,s)):(s=f.cache,Ga(n,hn,s),s!==c.cache&&Vf(n,[hn],a,!0))),Sn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:Ee&&fc(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:Ds(t,n),Sn(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function Ma(t){t.flags|=4}function wh(t,n,a,s,c){var f;if((f=(t.mode&32)!==0)&&(f=a===null?_v(n,s):_v(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(E_())t.flags|=8192;else throw Pr=vc,qf}else t.flags&=-16777217}function k0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!vv(n))if(E_())t.flags|=8192;else throw Pr=vc,qf}function Ic(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Zl():536870912,t.lanes|=n,zs|=n)}function il(t,n){if(!Ee)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function $e(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,s|=c.subtreeFlags&1206910976,s|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,s|=c.subtreeFlags,s|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function Wy(t,n,a){var s=n.pendingProps;switch(Bf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return $e(n),null;case 1:return $e(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),va(hn),b(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Es(n)?Ma(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Hf())),$e(n),null;case 26:var c=n.type,f=n.memoizedState;return t===null?(Ma(n),f!==null?($e(n),k0(n,f)):($e(n),wh(n,c,null,s,a))):f?f!==t.memoizedState?(Ma(n),$e(n),k0(n,f)):($e(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&Ma(n),$e(n),wh(n,c,t,s,a)),null;case 27:if(yt(n),a=le.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&Ma(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return $e(n),n.subtreeFlags&=-33554433,null}t=Rt.current,Es(n)?yg(n):(t=cv(c,s,a),n.stateNode=t,Ma(n))}return $e(n),n.subtreeFlags&=-33554433,null;case 5:if(yt(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&Ma(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return $e(n),n.subtreeFlags&=-33554433,null}if(f=Rt.current,Es(n))yg(n);else{var v=pl(le.current);switch(f){case 1:f=v.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=v.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=v.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=v.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=v.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof s.is=="string"?v.createElement("select",{is:s.is}):v.createElement("select"),s.multiple?f.multiple=!0:s.size&&(f.size=s.size);break;default:f=typeof s.is=="string"?v.createElement(c,{is:s.is}):v.createElement(c)}}f[Bt]=n,f[Qt]=s;t:for(v=n.child;v!==null;){if(v.tag===5||v.tag===6)f.appendChild(v.stateNode);else if(v.tag!==4&&v.tag!==27&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===n)break t;for(;v.sibling===null;){if(v.return===null||v.return===n)break t;v=v.return}v.sibling.return=v.return,v=v.sibling}n.stateNode=f;t:switch(Nn(f,c,s),c){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&Ma(n)}}return $e(n),n.subtreeFlags&=-33554433,wh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&Ma(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=le.current,Es(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,c=Tn,c!==null)switch(c.tag){case 27:case 5:s=c.memoizedProps}t[Bt]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||V_(t.nodeValue,a)),t||Ha(n,!0)}else t=pl(t).createTextNode(s),t[Bt]=n,n.stateNode=t}return $e(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=Es(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Bt]=n}else wr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;$e(n),t=!1}else a=Hf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ri(n),n):(ri(n),null);if((n.flags&128)!==0)throw Error(r(558))}return $e(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=Es(n),s!==null&&s.dehydrated!==null){if(t===null){if(!c)throw Error(r(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(r(317));c[Bt]=n}else wr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;$e(n),c=!1}else c=Hf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(ri(n),n):(ri(n),null)}return ri(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,c=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(c=s.alternate.memoizedState.cachePool.pool),f=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(f=s.memoizedState.cachePool.pool),f!==c&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Ic(n,n.updateQueue),$e(n),null);case 4:return b(),t===null&&ud(n.stateNode.containerInfo),n.flags|=67108864,$e(n),null;case 10:return va(n.type),$e(n),null;case 19:if(th(n),s=n.memoizedState,s===null)return $e(n),null;if(c=(n.flags&128)!==0,f=s.rendering,f===null)if(c)il(s,!1);else{if(ln!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=Mc(t),f!==null){for(n.flags|=128,il(s,!1),t=f.updateQueue,n.updateQueue=t,Ic(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)gg(a,t),a=a.sibling;return Jo(n,Dn.current&1|2),Ee&&ga(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&Z()>Zc&&(n.flags|=128,c=!0,il(s,!1),n.lanes=4194304)}else{if(!c)if(t=Mc(f),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,Ic(n,t),il(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!f.alternate&&!Ee)return $e(n),null}else 2*Z()-s.renderingStartTime>Zc&&a!==536870912&&(n.flags|=128,c=!0,il(s,!1),n.lanes=4194304);s.isBackwards?(f.sibling=n.child,n.child=f):(t=s.last,t!==null?t.sibling=f:n.child=f,s.last=f)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=Z(),t.sibling=null,f=Dn.current,f=c?f&1|2:f&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||Ee?Jo(n,f):(a=f,Et(wn,n),Et(Dn,a),Pn===null&&(Pn=n)),Ee&&ga(n,s.treeForkCount),t}return $e(n),null;case 22:case 23:return ri(n),Jf(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&($e(n),n.subtreeFlags&6&&(n.flags|=8192)):$e(n),a=n.updateQueue,a!==null&&Ic(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&ft(Or),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),va(hn),$e(n),null;case 25:return null;case 30:return n.flags|=33554432,$e(n),null}throw Error(r(156,n.tag))}function jy(t,n){switch(Bf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return va(hn),b(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return yt(n),null;case 31:if(n.memoizedState!==null){if(ri(n),n.alternate===null)throw Error(r(340));wr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ri(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));wr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return th(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return b(),null;case 10:return va(n.type),null;case 22:case 23:return ri(n),Jf(),t!==null&&ft(Or),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return va(hn),null;case 25:return null;default:return null}}function X0(t,n){switch(Bf(n),n.tag){case 3:va(hn),b();break;case 26:case 27:case 5:yt(n);break;case 4:b();break;case 31:n.memoizedState!==null&&ri(n);break;case 13:ri(n);break;case 19:th(n);break;case 10:va(n.type);break;case 22:case 23:ri(n),Jf(),t!==null&&ft(Or);break;case 24:va(hn)}}function al(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var c=s.next;a=c;do{if((a.tag&t)===t){s=void 0;var f=a.create,v=a.inst;s=f(),v.destroy=s}a=a.next}while(a!==c)}}catch(T){Xe(n,n.return,T)}}function Za(t,n,a){try{var s=n.updateQueue,c=s!==null?s.lastEffect:null;if(c!==null){var f=c.next;s=f;do{if((s.tag&t)===t){var v=s.inst,T=v.destroy;if(T!==void 0){v.destroy=void 0,c=n;var H=a,et=T;try{et()}catch(ht){Xe(c,H,ht)}}}s=s.next}while(s!==f)}}catch(ht){Xe(n,n.return,ht)}}function Y0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Og(n,a)}catch(s){Xe(t,t.return,s)}}}function q0(t,n,a){a.props=Fr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){Xe(t,n,s)}}function ji(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var c=t.stateNode,f=da(t.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=$_(f)),s=c.ref;break;case 7:if(t.stateNode===null){var v=new ui(t);g(t.child,!1,BM,v,void 0,void 0),t.stateNode=v}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(T){Xe(t,n,T)}}function Un(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(c){Xe(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Xe(t,n,c)}else a.current=null}function Bc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)rv(t.stateNode,n[a])}function W0(t){for(var n=t.return;n!==null&&(Uh(n)&&rv(t.stateNode,n.stateNode),!Dh(n));)n=n.return}function rl(t){for(var n=t.return;n!==null&&(Uh(n)&&FM(t.stateNode,n.stateNode),!Dh(n));)n=n.return}function Dh(t){return t.tag===5||t.tag===3||t.tag===27}function Uh(t){return t&&t.tag===7&&t.stateNode!==null}function Nh(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(c){Xe(t,t.return,c)}}function Lh(t,n,a){try{var s=t.stateNode;SM(s,t.type,a,n),s[Qt]=n}catch(c){Xe(t,t.return,c)}}function j0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&nr(t.type)||t.tag===4}function Oh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||j0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&nr(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function zh(t,n,a,s){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Yi)),Bc(t,s),ze=!0;else if(c!==4&&(c===27&&(Bc(t,s),s=null,nr(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(zh(t,n,a,s),t=t.sibling;t!==null;)zh(t,n,a,s),t=t.sibling}function Fc(t,n,a,s){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Bc(t,s),ze=!0;else if(c!==4&&(c===27&&(Bc(t,s),s=null,nr(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Fc(t,n,a,s),t=t.sibling;t!==null;)Fc(t,n,a,s),t=t.sibling}function Z0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Nn(n,s,a),n[Bt]=t,n[Qt]=a}catch(f){Xe(t,t.return,f)}}var Hc=!1,si=null;function K0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Hc=!0)}var Zi=null;function Q0(){var t=Zi;return Zi=null,t}var Kn=0;function Us(t,n,a,s,c){return Kn=0,J0(t.child,n,a,s,c)}function J0(t,n,a,s,c){for(var f=!1;t!==null;){if(t.tag===5){var v=t.stateNode;if(s!==null){var T=vd(v);s.push(T),T.view&&(f=!0)}else f||vd(v).view&&(f=!0);Hc=!0,Q_(v,Kn===0?n:n+"_"+Kn,a),Kn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||J0(t.child,n,a,s,c)&&(f=!0));t=t.sibling}return f}function Ki(t,n){for(;t!==null;)t.tag===5?J_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Ki(t.child,n)),t=t.sibling}function Gc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Gc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=pa(n.default,n.share),n!=="none"&&(Us(t,a,n,null,!1)||Ki(t.child,!1))}t=t.sibling}}function Ph(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,c=da(s,a),f=pa(s.default,a.paired?s.share:s.enter);f!=="none"?Us(t,c,f,null,!1)?(Gc(t),a.paired||n||Fs(t,s.onEnter)):Ki(t.child,!1):Gc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ph(t,n),t=t.sibling;else Gc(t)}function Ih(t){if(si!==null&&si.size!==0){var n=si;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var c=n.get(s);if(c!==void 0){var f=pa(a.default,a.share);if(f!=="none"&&(Us(t,s,f,null,!1)?(f=t.stateNode,c.paired=f,f.paired=c,Fs(t,a.onShare)):Ki(t.child,!1)),n.delete(s),n.size===0)break}}}Ih(t)}t=t.sibling}}}function Bh(t){if(t.tag===30){var n=t.memoizedProps,a=da(n,t.stateNode),s=si!==null?si.get(a):void 0,c=pa(n.default,s!==void 0?n.share:n.exit);c!=="none"&&(Us(t,a,c,null,!1)?s!==void 0?(c=t.stateNode,s.paired=c,c.paired=s,si.delete(a),Fs(t,n.onShare)):Fs(t,n.onExit):Ki(t.child,!1)),si!==null&&Ih(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Bh(t),t=t.sibling;else si!==null&&Ih(t)}function $0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=da(n,t.stateNode);n=pa(n.default,n.update),t.flags&=-5,n!=="none"&&Us(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&$0(t);t=t.sibling}}function Fh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Ki(t.child,!1))}Fh(t)}t=t.sibling}}function Vc(t){if(t.tag===30)t.stateNode.paired=null,Ki(t.child,!1),Fh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Vc(t),t=t.sibling;else Fh(t)}function t_(t){for(t=t.child;t!==null;)t.tag===30?Ki(t.child,!1):(t.subtreeFlags&33554432)!==0&&t_(t),t=t.sibling}function Hh(t,n,a,s,c,f,v){for(var T=!1;n!==null;){if(n.tag===5){var H=n.stateNode;if(f!==null&&Kn<f.length){var et=f[Kn],ht=vd(H);(et.view||ht.view)&&(T=!0);var bt;if(bt=(t.flags&4)===0)if(ht.clip)bt=!0;else{bt=et.rect;var J=ht.rect;bt=bt.y!==J.y||bt.x!==J.x||bt.height!==J.height||bt.width!==J.width}bt&&(t.flags|=4),ht.abs?ht=!et.abs:(et=et.rect,ht=ht.rect,ht=et.height!==ht.height||et.width!==ht.width),ht&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Q_(H,Kn===0?a:a+"_"+Kn,c),T&&(t.flags&4)!==0||(Zi===null&&(Zi=[]),Zi.push(H,Kn===0?s:s+"_"+Kn,n.memoizedProps)),Kn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&v?t.flags|=n.flags&32:Hh(t,n.child,a,s,c,f,v)&&(T=!0));n=n.sibling}return T}function e_(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,c=da(a,s),f=pa(a.default,a.update),v;v=t.memoizedState,t.memoizedState=null,s=t;var T=t.child;Kn=0,c=Hh(s,T,c,c,f,v,!1),(t.flags&4)!==0&&c&&Fs(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&e_(t);t=t.sibling}}var bn=!1,Ge=!1,Qi=!1,Gh=!1,n_=typeof WeakSet=="function"?WeakSet:Set,An=null,Ji=!1,sl=!1,kc=!1,Vh=!1;function Zy(t,n,a){if(t=t.containerInfo,dd=Zs,t=sg(t),Cf(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var c=s.getSelection&&s.getSelection();if(c&&c.rangeCount!==0){s=c.anchorNode;var f=c.anchorOffset,v=c.focusNode;c=c.focusOffset;try{s.nodeType,v.nodeType}catch{s=null;break t}var T=0,H=-1,et=-1,ht=0,bt=0,J=t,lt=null;e:for(;;){for(var Gt;J!==s||f!==0&&J.nodeType!==3||(H=T+f),J!==v||c!==0&&J.nodeType!==3||(et=T+c),J.nodeType===3&&(T+=J.nodeValue.length),(Gt=J.firstChild)!==null;)lt=J,J=Gt;for(;;){if(J===t)break e;if(lt===s&&++ht===f&&(H=T),lt===v&&++bt===c&&(et=T),(Gt=J.nextSibling)!==null)break;J=lt,lt=J.parentNode}J=Gt}s=H===-1||et===-1?null:{start:H,end:et}}else s=null}s=s||{start:0,end:0}}else s=null;for(pd={focusedElem:t,selectionRange:s},Zs=!1,a=(a&335544064)===a,An=n,n=a?9270:1024;An!==null;){if(t=An,a&&(s=t.deletions,s!==null))for(f=0;f<s.length;f++)a&&Bh(s[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&K0(t),Xc(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&Bh(s),Xc(a);continue}else if(s!==null&&s.memoizedState!==null){a&&K0(t),Xc(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,An=s):(a&&$0(t),Xc(a))}}si=null}function Xc(t){for(;An!==null;){var n=An,a=t,s=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&s!==null){a=void 0,c=s.memoizedProps,s=s.memoizedState;var f=n.stateNode;try{var v=Fr(n.type,c);a=f.getSnapshotBeforeUpdate(v,s),f.__reactInternalSnapshotBeforeUpdate=a}catch(T){Xe(n,n.return,T)}}break;case 3:if((c&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)yd(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":yd(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=da(s.memoizedProps,s.stateNode),c=n.memoizedProps,c=pa(c.default,c.update),c!=="none"&&Us(s,a,c,s.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,An=s;break}An=n.return}}function i_(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:$i(t,a),s&4&&al(5,a);break;case 1:if($i(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(v){Xe(a,a.return,v)}else{var c=Fr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(v){Xe(a,a.return,v)}}s&64&&Y0(a),s&512&&ji(a,a.return);break;case 3:if($i(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Og(t,n)}catch(v){Xe(a,a.return,v)}}break;case 27:n===null&&s&4&&Z0(a);case 26:case 5:$i(t,a),n===null&&s&4&&Nh(a),s&512&&ji(a,a.return);break;case 12:$i(t,a);break;case 31:$i(t,a),s&4&&o_(t,a);break;case 13:$i(t,a),s&4&&l_(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=oM.bind(null,a),VM(t,a))));break;case 22:if(s=a.memoizedState!==null||bn,!s){var f=n!==null&&n.memoizedState!==null||Ge;n=bn,c=Ge,bn=s,(Ge=f)&&!c?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Oi(t,a,s)):$i(t,a),bn=n,Ge=c}break;case 30:$i(t,a),s&512&&ji(a,a.return);break;case 7:s&512&&ji(a,a.return);default:$i(t,a)}}function kh(t,n){for(t=t.child;t!==null;)a_(t,n),t=t.sibling}function a_(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var c=t.stateNode,f=t.memoizedProps.style,v=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=v==null||typeof v=="boolean"?"":(""+v).trim()}}catch(H){Xe(t,t.return,H)}Xh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,ze=!0}catch(H){Xe(t,t.return,H)}break;case 18:try{var T=t.stateNode;n?K_(T,!0):K_(t.stateNode,!1)}catch(H){Xe(t,t.return,H)}break;case 22:case 23:t.memoizedState===null&&kh(t,n);break;default:kh(t,n)}}function Xh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:a_(a,s);break t;case 22:a.memoizedState===null&&Xh(a,s);break t;default:Xh(a,s)}}t=t.sibling}}function r_(t){var n=t.alternate;n!==null&&(t.alternate=null,r_(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&se(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var nn=null,Qn=!1;function Ni(t,n,a){for(a=a.child;a!==null;)s_(t,n,a),a=a.sibling}function s_(t,n,a){if(an&&typeof an.onCommitFiberUnmount=="function")try{an.onCommitFiberUnmount(Re,a)}catch{}switch(a.tag){case 26:Ge||Un(a,n),Ni(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ge&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ge||Un(a,n),rl(a);var s=nn,c=Qn;nr(a.type)&&(nn=a.stateNode,Qn=!1),Ni(t,n,a),uv(a.stateNode,a.type,a.memoizedProps),nn=s,Qn=c;break;case 5:Ge||Un(a,n),rl(a);case 6:if(a.tag===6&&rl(a),s=nn,c=Qn,nn=null,Ni(t,n,a),nn=s,Qn=c,nn!==null)if(Qn)try{(nn.nodeType===9?nn.body:nn.nodeName==="HTML"?nn.ownerDocument.body:nn).removeChild(a.stateNode),ze=!0}catch(f){Xe(a,n,f)}else try{nn.removeChild(a.stateNode),ze=!0}catch(f){Xe(a,n,f)}break;case 18:nn!==null&&(Qn?(t=nn,Z_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Ks(t)):Z_(nn,a.stateNode));break;case 4:s=nn,c=Qn,nn=a.stateNode.containerInfo,Qn=!0,Ni(t,n,a),nn=s,Qn=c;break;case 0:case 11:case 14:case 15:Za(2,a,n),Ge||Za(4,a,n),Ni(t,n,a);break;case 1:Ge||(Un(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&q0(a,n,s)),Ni(t,n,a);break;case 21:Ni(t,n,a);break;case 22:Ge=(s=Ge)||a.memoizedState!==null,Ni(t,n,a),Ge=s;break;case 30:Un(a,n),Ni(t,n,a);break;case 7:Ge||Un(a,n),Ni(t,n,a);break;default:Ni(t,n,a)}}function o_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Ks(t)}catch(a){Xe(n,n.return,a)}}}function l_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Ks(t)}catch(a){Xe(n,n.return,a)}}function Ky(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new n_),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new n_),n;default:throw Error(r(435,t.tag))}}function Yc(t,n){var a=Ky(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var c=lM.bind(null,t,s);s.then(c,c)}})}function Xn(t,n,a){var s=n.deletions;if(s!==null)for(var c=0;c<s.length;c++){var f=s[c],v=t,T=n,H=T;t:for(;H!==null;){switch(H.tag){case 27:if(nr(H.type)){nn=H.stateNode,Qn=!1;break t}break;case 5:nn=H.stateNode,Qn=!1;break t;case 3:case 4:nn=H.stateNode.containerInfo,Qn=!0;break t}H=H.return}if(nn===null)throw Error(r(160));s_(v,T,f),nn=null,Qn=!1,v=f.alternate,v!==null&&(v.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)c_(n,t,a),n=n.sibling}var Li=null;function c_(t,n,a){var s=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var f=0;f<s.length;f++){var v=s[f];v.ref.impl=v.nextImpl}Xn(n,t,a),Yn(t),c&4&&(Za(3,t,t.return),al(3,t),Za(5,t,t.return));break;case 1:Xn(n,t,a),Yn(t),c&512&&(Ge||s===null||Un(s,s.return)),c&64&&bn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Li,Xn(n,t,a),Yn(t),c&512&&(Ge||s===null||Un(s,s.return)),c&4)if(c=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(bn)t.stateNode=q_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=f.ownerDocument||f;e:switch(n){case"title":s=c.getElementsByTagName("title")[0],(!s||s[Ie]||s[Bt]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=c.createElement(n),c.head.insertBefore(s,c.querySelector("head > title"))),Nn(s,n,a),s[Bt]=t,Oe(s),n=s;break t;case"link":if(f=gv("link","href",c).get(n+(a.href||""))){for(v=0;v<f.length;v++)if(s=f[v],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(v,1);break e}}s=c.createElement(n),Nn(s,n,a),c.head.appendChild(s);break;case"meta":if(f=gv("meta","content",c).get(n+(a.content||""))){for(v=0;v<f.length;v++)if(s=f[v],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(v,1);break e}}s=c.createElement(n),Nn(s,n,a),c.head.appendChild(s);break;default:throw Error(r(468,n))}s[Bt]=t,Oe(s),n=s}t.stateNode=n}else bn||Cd(f,t.type,t.stateNode);else t.stateNode=mv(f,a,t.memoizedProps);else c!==a?(c===null?(n=s.stateNode,n===null||Ge||n.parentNode.removeChild(n)):c.count--,a===null?bn||Cd(f,t.type,t.stateNode):mv(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Lh(t,t.memoizedProps,s.memoizedProps);break;case 27:Xn(n,t,a),Yn(t),c&512&&(Ge||s===null||Un(s,s.return)),s!==null&&c&4&&Lh(t,t.memoizedProps,s.memoizedProps);break;case 5:if(f=Qi,Qi=!1,Xn(n,t,a),Qi=f,Yn(t),c&512&&(Ge||s===null||Un(s,s.return)),t.flags&32){n=t.stateNode;try{ds(n,""),ze=!0}catch(ht){Xe(t,t.return,ht)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,Lh(t,n,s!==null?s.memoizedProps:n)),c&1024&&(Gh=!0);break;case 6:if(Xn(n,t,a),Yn(t),c&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,ze=!0}catch(ht){Xe(t,t.return,ht)}}break;case 3:if(ze=!1,su=null,f=Li,Li=ml(n.containerInfo),Xn(n,t,a),Li=f,Yn(t),c&4&&s!==null&&s.memoizedState.isDehydrated)try{Ks(n.containerInfo)}catch(ht){Xe(t,t.return,ht)}Gh&&(Gh=!1,u_(t)),ze=!1;break;case 4:c=Qi,Qi=bn,s=Dm(),f=Li,Li=ml(t.stateNode.containerInfo),Xn(n,t,a),Yn(t),Li=f,ze&&sl&&(kc=!0),ze=s,Qi=c;break;case 12:Xn(n,t,a),Yn(t);break;case 31:Xn(n,t,a),Yn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Yc(t,n)));break;case 13:Xn(n,t,a),Yn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(jc=Z()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Yc(t,n)));break;case 22:f=t.memoizedState!==null,v=s!==null&&s.memoizedState!==null;var T=bn,H=Ge,et=Qi;bn=T||f,Qi=et||f,Ge=H||v,Xn(n,t,a),Ge=H,Qi=et,bn=T,Yn(t),c&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||s===null||v||bn||Ge||(n=v||Ge,a=bn,s=Ge,bn=f||bn,Ge=n,Ka(t,2),bn=a,Ge=s),!f&&Qi||kh(t,f)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Yc(t,a))));break;case 19:Xn(n,t,a),Yn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Yc(t,n)));break;case 30:c&512&&(Ge||s===null||Un(s,s.return)),c=Dm(),f=sl,v=(a&335544064)===a,T=t.memoizedProps,sl=v&&pa(T.default,T.update)!=="none",Xn(n,t,a),Yn(t),v&&s!==null&&ze&&(t.flags|=4),sl=f,ze=c;break;case 21:break;case 7:c&512&&(Ge||s===null||Un(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:Xn(n,t,a),Yn(t)}}function Yn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(j0(s)){a=s;break}s=s.return}s=null;for(var c=t.return;c!==null;){if(Uh(c)){var f=c.stateNode;s===null?s=[f]:s.push(f)}if(Dh(c))break;c=c.return}var v=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var T=a.stateNode,H=Oh(t);Fc(t,H,T,v);break;case 5:var et=a.stateNode;a.flags&32&&(ds(et,""),a.flags&=-33);var ht=Oh(t);Fc(t,ht,et,v);break;case 3:case 4:var bt=a.stateNode.containerInfo,J=Oh(t);zh(t,J,bt,v);break;default:throw Error(r(161))}}catch(lt){Xe(t,t.return,lt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function u_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;u_(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Zs=!0,n.reset(),Zs=!1),t=t.sibling}}function Ns(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)f_(n,t),n=n.sibling;else e_(n)}function f_(t,n){var a=t.alternate;if(a===null)Ph(t,!1);else switch(t.tag){case 3:if(Vh=Ji=!1,Q0(),Ns(n,t),!Ji&&!kc){if(t=Zi,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var c=t[s+1];J_(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Vh=!0}Zi=null;break;case 5:Ns(n,t);break;case 4:s=Ji,Ji=!1,Ns(n,t),Ji&&(kc=!0),Ji=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Ph(t,!1):Ns(n,t));break;case 30:s=Ji,c=Q0(),Ji=!1,Ns(n,t),Ji&&(t.flags|=4);var f=t.memoizedProps,v=t.stateNode;n=da(f,v),v=da(a.memoizedProps,v);var T=pa(f.default,f.update);T==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,Kn=0,n=Hh(t,a,n,v,T,f,!0),Kn!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Fs(t,t.memoizedProps.onUpdate),Zi=c):c!==null&&(c.push.apply(c,Zi),Zi=c),Ji=(t.flags&32)!==0?!0:s;break;default:Ns(n,t)}}function $i(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)i_(t,n.alternate,n),n=n.sibling}function Ka(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:Za(4,a,a.return),Ka(a,s);break;case 1:Un(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&q0(a,a.return,c),Ka(a,s);break;case 27:(s&2)!==0&&uv(a.stateNode,a.type,a.memoizedProps);case 5:Un(a,a.return),a.tag!==5&&a.tag!==27||rl(a),Ka(a,s);break;case 6:rl(a);break;case 26:Un(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Ge||c.parentNode.removeChild(c),Ka(a,s);break;case 22:a.memoizedState===null&&Ka(a,s);break;case 30:Un(a,a.return),Ka(a,s);break;case 7:Un(a,a.return);default:Ka(a,s)}t=t.sibling}}function Oi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,c=t,f=n,v=f.flags,T=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Oi(c,f,a),al(4,f);break;case 1:if(Oi(c,f,a),s=f,c=s.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(ht){Xe(s,s.return,ht)}if(s=f,c=s.updateQueue,c!==null){var H=s.stateNode;try{var et=c.shared.hiddenCallbacks;if(et!==null)for(c.shared.hiddenCallbacks=null,c=0;c<et.length;c++)Lg(et[c],H)}catch(ht){Xe(s,s.return,ht)}}T&&v&64&&Y0(f),ji(f,f.return);break;case 27:(a&2)!==0&&Z0(f);case 5:f.tag!==5&&f.tag!==27||W0(f),Oi(c,f,a),T&&s===null&&v&4&&Nh(f),ji(f,f.return);break;case 6:W0(f);break;case 26:H=f.stateNode,f.memoizedState!==null||H===null||bn||Cd(ml(H.ownerDocument),f.type,H),Oi(c,f,a),T&&s===null&&v&4&&Nh(f),ji(f,f.return);break;case 12:Oi(c,f,a);break;case 31:Oi(c,f,a),T&&v&4&&o_(c,f);break;case 13:Oi(c,f,a),T&&v&4&&l_(c,f);break;case 22:f.memoizedState===null&&Oi(c,f,a),ji(f,f.return);break;case 30:Oi(c,f,a),ji(f,f.return);break;case 7:ji(f,f.return);default:Oi(c,f,a)}n=n.sibling}}function Yh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Yo(a))}function qh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Yo(t))}function Mi(t,n,a,s){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)h_(t,n,a,s),n=n.sibling;else c&&t_(n)}function h_(t,n,a,s){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Vc(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Mi(t,n,a,s),f&2048&&al(9,n);break;case 1:Mi(t,n,a,s);break;case 3:Mi(t,n,a,s),c&&Vh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Yo(f)));break;case 12:if(f&2048){Mi(t,n,a,s),f=n.stateNode;try{var v=n.memoizedProps,T=v.id,H=v.onPostCommit;typeof H=="function"&&H(T,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(et){Xe(n,n.return,et)}}else Mi(t,n,a,s);break;case 31:Mi(t,n,a,s);break;case 13:Mi(t,n,a,s);break;case 23:break;case 22:v=n.stateNode,T=n.alternate,n.memoizedState!==null?(c&&T!==null&&T.memoizedState===null&&Vc(T),v._visibility&2?Mi(t,n,a,s):ol(t,n)):(c&&T!==null&&T.memoizedState!==null&&Vc(n),v._visibility&2?Mi(t,n,a,s):(v._visibility|=2,Ls(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Yh(T,n);break;case 24:Mi(t,n,a,s),f&2048&&qh(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&(Ki(f.child,!0),Ki(n.child,!0))),Mi(t,n,a,s);break;default:Mi(t,n,a,s)}}function Ls(t,n,a,s,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,v=n,T=a,H=s,et=v.flags;switch(v.tag){case 0:case 11:case 15:Ls(f,v,T,H,c),al(8,v);break;case 23:break;case 22:var ht=v.stateNode;v.memoizedState!==null?ht._visibility&2?Ls(f,v,T,H,c):ol(f,v):(ht._visibility|=2,Ls(f,v,T,H,c)),c&&et&2048&&Yh(v.alternate,v);break;case 24:Ls(f,v,T,H,c),c&&et&2048&&qh(v.alternate,v);break;default:Ls(f,v,T,H,c)}n=n.sibling}}function ol(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,c=s.flags;switch(s.tag){case 22:ol(a,s),c&2048&&Yh(s.alternate,s);break;case 24:ol(a,s),c&2048&&qh(s.alternate,s);break;default:ol(a,s)}n=n.sibling}}var Hr=8192;function Gr(t,n,a){if(t.subtreeFlags&Hr)for(t=t.child;t!==null;)d_(t,n,a),t=t.sibling}function d_(t,n,a){switch(t.tag){case 26:Gr(t,n,a),t.flags&Hr&&(t.memoizedState!==null?n1(a,Li,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Sv(a,t)));break;case 5:Gr(t,n,a),t.flags&Hr&&(t=t.stateNode,(n&335544128)===n&&Sv(a,t));break;case 3:case 4:var s=Li;Li=ml(t.stateNode.containerInfo),Gr(t,n,a),Li=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Hr,Hr=16777216,Gr(t,n,a),Hr=s):Gr(t,n,a));break;case 30:if((t.flags&Hr)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var c=t.stateNode;c.paired=null,si===null&&(si=new Map),si.set(s,c)}Gr(t,n,a);break;default:Gr(t,n,a)}}function p_(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function ll(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];An=s,g_(s,t)}p_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)m_(t),t=t.sibling}function m_(t){switch(t.tag){case 0:case 11:case 15:ll(t),t.flags&2048&&Za(9,t,t.return);break;case 3:ll(t);break;case 12:ll(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,qc(t)):ll(t);break;default:ll(t)}}function qc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];An=s,g_(s,t)}p_(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Za(8,n,n.return),qc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,qc(n));break;default:qc(n)}t=t.sibling}}function g_(t,n){for(;An!==null;){var a=An;switch(a.tag){case 0:case 11:case 15:Za(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Yo(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,An=s;else t:for(a=t;An!==null;){s=An;var c=s.sibling,f=s.return;if(r_(s),s===a){An=null;break t}if(c!==null){c.return=f,An=c;break t}An=f}}}var Qy={getCacheForType:function(t){var n=Cn(hn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Cn(hn).controller.signal}},Jy=typeof WeakMap=="function"?WeakMap:Map,Fe=0,Ke=null,be=null,Ce=0,ke=0,oi=null,Qa=!1,Os=!1,Wh=!1,Ea=0,ln=0,Ja=0,Vr=0,Wc=0,li=0,zs=0,cl=null,Jn=null,jh=!1,jc=0,__=0,Zc=1/0,Kc=null,$a=null,rn=0,zi=null,kr=null,ta=0,Zh=0,Kh=null,v_=null,Ps=null,Is=null,Bs=null,ul=0,Qc=null;function ci(){return(Fe&2)!==0&&Ce!==0?Ce&-Ce:V.T!==null?sd():Ot()}function x_(){if(li===0)if((Ce&536870912)===0||Ee){var t=ua;ua<<=1,(ua&3932160)===0&&(ua=262144),li=t}else li=536870912;return t=wn.current,t!==null&&(t.flags|=32),li}function Fs(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=$_(da(t.memoizedProps,a))),Is===null&&(Is=[]),Is.push(n.bind(null,s))}}function $n(t,n,a){(t===Ke&&(ke===2||ke===9)||t.cancelPendingCommit!==null)&&(Hs(t,0),tr(t,Ce,li,!1)),Tr(t,a),((Fe&2)===0||t!==Ke)&&(t===Ke&&((Fe&2)===0&&(Vr|=a),ln===4&&tr(t,Ce,li,!1)),ea(t))}function S_(t,n,a){if((Fe&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Oa(t,n),c=s?eM(t,n):Jh(t,n,!0),f=s;do{if(c===0){Os&&!s&&tr(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!$y(a)){c=Jh(t,n,!1),f=!1;continue}if(c===2){if(f=n,t.errorRecoveryDisabledLanes&f)var v=0;else v=t.pendingLanes&-536870913,v=v!==0?v:v&536870912?536870912:0;if(v!==0){n=v;t:{var T=t;c=cl;var H=T.current.memoizedState.isDehydrated;if(H&&(Hs(T,v).flags|=256),v=Jh(T,v,!1),v!==2&&v!==6){if(Wh&&!H){T.errorRecoveryDisabledLanes|=f,Vr|=f,c=4;break t}f=Jn,Jn=c,f!==null&&(Jn===null?Jn=f:Jn.push.apply(Jn,f))}c=v}if(f=!1,c!==2)continue}}if(c===1){Hs(t,0),tr(t,n,0,!0);break}t:{switch(s=t,f=c,f){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:tr(s,n,li,!Qa);break t;case 2:Jn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(c=jc+300-Z(),10<c)){if(tr(s,n,li,!Qa),Er(s,0,!0)!==0)break t;ta=n,s.timeoutHandle=_d(y_.bind(null,s,a,Jn,Kc,jh,n,li,Vr,zs,Qa,f,"Throttled",-0,0),c);break t}y_(s,a,Jn,Kc,jh,n,li,Vr,zs,Qa,f,null,-0,0)}}break}while(!0);ea(t)}function y_(t,n,a,s,c,f,v,T,H,et,ht,bt,J,lt){t.timeoutHandle=-1;var Gt=n.subtreeFlags,Jt=(f&335544064)===f;if(bt=null,(Jt||Gt&8192||(Gt&16785408)===16785408)&&(bt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Yi},si=null,d_(n,f,bt),Jt&&(Gt=bt,Jt=t.containerInfo,Jt=(Jt.nodeType===9?Jt:Jt.ownerDocument).__reactViewTransition,Jt!=null&&(Gt.count++,Gt.waitingForViewTransition=!0,Gt=vl.bind(Gt),Jt.finished.then(Gt,Gt))),Gt=(f&62914560)===f?jc-Z():(f&4194048)===f?__-Z():0,Gt=i1(bt,Gt),Gt!==null)){ta=f,t.cancelPendingCommit=Gt(w_.bind(null,t,n,f,a,s,c,v,T,H,et,ht,bt,null,J,lt)),tr(t,f,v,!et);return}w_(t,n,f,a,s,c,v,T,H,et,ht,bt)}function $y(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var c=a[s],f=c.getSnapshot;c=c.value;try{if(!ai(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function tr(t,n,a,s){n=jl(t,n),n&=~Wc,n&=~Vr,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var c=n;0<c;){var f=31-On(c),v=1<<f;s[f]=-1,c&=~v}a!==0&&w(t,a,n)}function Jc(){return(Fe&6)===0?(fl(0),!1):!0}function Qh(){if(be!==null){if(ke===0)var t=be.return;else t=be,_a=Dr=null,rh(t),As=null,jo=0,t=be;for(;t!==null;)X0(t.alternate,t),t=t.return;be=null}}function Hs(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,EM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ta=0,Qh(),Ke=t,be=a=ma(t.current,null),Ce=n,ke=0,oi=null,Qa=!1,Os=Oa(t,n),Wh=!1,zs=li=Wc=Vr=Ja=ln=0,Jn=cl=null,jh=!1,Ea=jl(t,n),sc(),a}function M_(t,n){ve=null,V.H=Uc,n===bs||n===_c?(n=wg(),ke=3):n===qf?(n=wg(),ke=4):ke=n===Sh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,oi=n,be===null&&(ln=1,Nc(t,vi(n,t.current)))}function E_(){var t=wn.current;return t===null?!0:(Ce&4194048)===Ce?Pn===null:(Ce&62914560)===Ce||(Ce&536870912)!==0?t===Pn:!1}function T_(){var t=V.H;return V.H=Uc,t===null?Uc:t}function b_(){var t=V.A;return V.A=Qy,t}function $c(){ln=4,Qa||(Ce&4194048)!==Ce&&wn.current!==null||(Os=!0),(Ja&134217727)===0&&(Vr&134217727)===0||Ke===null||tr(Ke,Ce,li,!1)}function Jh(t,n,a){var s=Fe;Fe|=2;var c=T_(),f=b_();(Ke!==t||Ce!==n)&&(Kc=null,Hs(t,n)),n=!1;var v=ln;t:do try{if(ke!==0&&be!==null){var T=be,H=oi;switch(ke){case 8:Qh(),v=6;break t;case 3:case 2:case 9:case 6:wn.current===null&&(n=!0);var et=ke;if(ke=0,oi=null,Gs(t,T,H,et),a&&Os){v=0;break t}break;default:et=ke,ke=0,oi=null,Gs(t,T,H,et)}}tM(),v=ln;break}catch(ht){M_(t,ht)}while(!0);return n&&t.shellSuspendCounter++,_a=Dr=null,Fe=s,V.H=c,V.A=f,be===null&&(Ke=null,Ce=0,sc()),v}function tM(){for(;be!==null;)A_(be)}function eM(t,n){var a=Fe;Fe|=2;var s=T_(),c=b_();Ke!==t||Ce!==n?(Kc=null,Zc=Z()+500,Hs(t,n)):Os=Oa(t,n);t:do try{if(ke!==0&&be!==null){n=be;var f=oi;e:switch(ke){case 1:ke=0,oi=null,Gs(t,n,f,1);break;case 2:case 9:if(Rg(f)){ke=0,oi=null,R_(n);break}n=function(){ke!==2&&ke!==9||Ke!==t||(ke=7),ea(t)},f.then(n,n);break t;case 3:ke=7;break t;case 4:ke=5;break t;case 7:Rg(f)?(ke=0,oi=null,R_(n)):(ke=0,oi=null,Gs(t,n,f,7));break;case 5:var v=null;switch(be.tag){case 26:v=be.memoizedState;case 5:case 27:var T=be;if(v?vv(v):T.stateNode.complete){ke=0,oi=null;var H=T.sibling;if(H!==null)be=H;else{var et=T.return;et!==null?(be=et,tu(et)):be=null}break e}}ke=0,oi=null,Gs(t,n,f,5);break;case 6:ke=0,oi=null,Gs(t,n,f,6);break;case 8:Qh(),ln=6;break t;default:throw Error(r(462))}}nM();break}catch(ht){M_(t,ht)}while(!0);return _a=Dr=null,V.H=s,V.A=c,Fe=a,be!==null?0:(Ke=null,Ce=0,sc(),ln)}function nM(){for(;be!==null&&!kt();)A_(be)}function A_(t){var n=V0(t.alternate,t,Ea);t.memoizedProps=t.pendingProps,n===null?tu(t):be=n}function R_(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=z0(a,n,n.pendingProps,n.type,void 0,Ce);break;case 11:n=z0(a,n,n.pendingProps,n.type.render,n.ref,Ce);break;case 5:rh(n);var s=n;s===Tn&&(Ee?(hc(s),s.tag===5&&s.stateNode!=null&&(Je=s.stateNode)):(hc(s),Ee=!0));default:X0(a,n),n=be=gg(n,Ea),n=V0(a,n,Ea)}t.memoizedProps=t.pendingProps,n===null?tu(t):be=n}function Gs(t,n,a,s){_a=Dr=null,rh(n),As=null,jo=0;var c=n.return;try{if(ky(t,c,n,a,Ce)){ln=1,Nc(t,vi(a,t.current)),be=null;return}}catch(f){if(c!==null)throw be=c,f;ln=1,Nc(t,vi(a,t.current)),be=null;return}n.flags&32768?(Ee||s===1?t=!0:Os||(Ce&536870912)!==0?t=!1:(Qa=t=!0,(s===2||s===9||s===3||s===6)&&(s=wn.current,s!==null&&s.tag===13&&(s.flags|=16384))),C_(n,t)):tu(n)}function tu(t){var n=t;do{if((n.flags&32768)!==0){C_(n,Qa);return}t=n.return;var a=Wy(n.alternate,n,Ea);if(a!==null){be=a;return}if(n=n.sibling,n!==null){be=n;return}be=n=t}while(n!==null);ln===0&&(ln=5)}function C_(t,n){do{var a=jy(t.alternate,t);if(a!==null){a.flags&=32767,be=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){be=t;return}be=t=a}while(t!==null);ln=6,be=null}function w_(t,n,a,s,c,f,v,T,H,et,ht,bt){t.cancelPendingCommit=null;do eu();while(rn!==0);if((Fe&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===Ke&&(be=Ke=null,Ce=0),kr=n,zi=t,ta=a,Kh=c,v_=s,iM(t,n,a,v,T,H,bt)}}function iM(t,n,a,s,c,f,v){var T=n.lanes|n.childLanes;if(Zh=T,T|=Lf,uf(t,a,T,s,c,f),Is=null,(a&335544064)===a?(Bs=Uy(t),s=10262):(Bs=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,cM(Lt,function(){return nd(),null})):(t.callbackNode=null,t.callbackPriority=0),Hc=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=V.T,V.T=null,c=Q.p,Q.p=2,f=Fe,Fe|=4;try{Zy(t,n,a)}finally{Fe=f,Q.p=c,V.T=s}}rn=1,Hc?Ps=wM(v,t.containerInfo,Bs,$h,td,rM,ed,nd,aM):($h(),td(),ed())}function aM(t){if(rn!==0){var n=zi.onRecoverableError;n(t,{componentStack:null})}}function rM(){rn===3&&(rn=0,f_(kr,zi),rn=4)}function $h(){if(rn===1){rn=0;var t=zi,n=kr,a=ta,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=V.T,V.T=null;var c=Q.p;Q.p=2;var f=Fe;Fe|=4;try{sl=kc=!1,c_(n,t,a),a=pd;var v=sg(t.containerInfo),T=a.focusedElem,H=a.selectionRange;if(v!==T&&T&&T.ownerDocument&&rg(T.ownerDocument.documentElement,T)){if(H!==null&&Cf(T)){var et=H.start,ht=H.end;if(ht===void 0&&(ht=et),"selectionStart"in T)T.selectionStart=et,T.selectionEnd=Math.min(ht,T.value.length);else{var bt=T.ownerDocument||document,J=bt&&bt.defaultView||window;if(J.getSelection){var lt=J.getSelection(),Gt=T.textContent.length,Jt=Math.min(H.start,Gt),xe=H.end===void 0?Jt:Math.min(H.end,Gt);!lt.extend&&Jt>xe&&(v=xe,xe=Jt,Jt=v);var $=ag(T,Jt),W=ag(T,xe);if($&&W&&(lt.rangeCount!==1||lt.anchorNode!==$.node||lt.anchorOffset!==$.offset||lt.focusNode!==W.node||lt.focusOffset!==W.offset)){var at=bt.createRange();at.setStart($.node,$.offset),lt.removeAllRanges(),Jt>xe?(lt.addRange(at),lt.extend(W.node,W.offset)):(at.setEnd(W.node,W.offset),lt.addRange(at))}}}}for(bt=[],lt=T;lt=lt.parentNode;)lt.nodeType===1&&bt.push({element:lt,left:lt.scrollLeft,top:lt.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<bt.length;T++){var Tt=bt[T];Tt.element.scrollLeft=Tt.left,Tt.element.scrollTop=Tt.top}}Zs=!!dd,pd=dd=null}finally{Fe=f,Q.p=c,V.T=s}}t.current=n,rn=2}}function td(){if(rn===2){rn=0;var t=zi,n=kr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=V.T,V.T=null;var s=Q.p;Q.p=2;var c=Fe;Fe|=4;try{i_(t,n.alternate,n)}finally{Fe=c,Q.p=s,V.T=a}}rn=3}}function ed(){if(rn===4||rn===3){rn=0;var t=Ps;Ps=null,ge();var n=zi,a=kr,s=ta,c=v_,f=(s&335544064)===s?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?rn=5:(rn=0,kr=zi=null,D_(n,n.pendingLanes)),f=n.pendingLanes,f===0&&($a=null),it(s),a=a.stateNode,an&&typeof an.onCommitFiberRoot=="function")try{an.onCommitFiberRoot(Re,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=V.T,f=Q.p,Q.p=2,V.T=null;try{for(var v=n.onRecoverableError,T=0;T<c.length;T++){var H=c[T];v(H.value,{componentStack:H.stack})}}finally{V.T=a,Q.p=f}}if(c=Is,v=Bs,Bs=null,c!==null&&(Is=null,v===null&&(v=[]),t!==null))for(H=0;H<c.length;H++)a=(0,c[H])(v),a!==void 0&&t.finished.finally(a);(ta&3)!==0&&eu(),ea(n),f=n.pendingLanes,(s&261930)!==0&&(f&42)!==0?n===Qc?ul++:(ul=0,Qc=n):(ul=0,Qc=null),fl(0)}}function D_(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Yo(n)))}function eu(){return Ps!==null&&(Ps.skipTransition(),Ps=null),$h(),td(),ed(),nd()}function nd(){if(rn!==5)return!1;var t=zi,n=Zh;Zh=0;var a=it(ta),s=V.T,c=Q.p;try{Q.p=32>a?32:a,V.T=null,a=Kh,Kh=null;var f=zi,v=ta;if(rn=0,kr=zi=null,ta=0,(Fe&6)!==0)throw Error(r(331));var T=Fe;if(Fe|=4,m_(f.current),h_(f,f.current,v,a),Fe=T,fl(0,!1),an&&typeof an.onPostCommitFiberRoot=="function")try{an.onPostCommitFiberRoot(Re,f)}catch{}return!0}finally{Q.p=c,V.T=s,D_(t,n)}}function U_(t,n,a){n=vi(a,n),n=xh(t.stateNode,n,2),t=Ya(t,n,2),t!==null&&(Tr(t,2),ea(t))}function Xe(t,n,a){if(t.tag===3)U_(t,t,a);else for(;n!==null;){if(n.tag===3){U_(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&($a===null||!$a.has(s))){t=vi(a,t),a=R0(2),s=Ya(n,a,2),s!==null&&(C0(a,s,n,t),Tr(s,2),ea(s));break}}n=n.return}}function id(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new Jy;var c=new Set;s.set(n,c)}else c=s.get(n),c===void 0&&(c=new Set,s.set(n,c));c.has(a)||(Wh=!0,c.add(a),t=sM.bind(null,t,n,a),n.then(t,t))}function sM(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ke===t&&(Ce&a)===a&&((ln===4||ln===3&&(Ce&62914560)===Ce&&300>Z()-jc)&&(Fe&2)===0?Hs(t,0):Wc|=a,zs===Ce&&(zs=0)),ea(t)}function N_(t,n){n===0&&(n=Zl()),t=Rr(t,n),t!==null&&(Tr(t,n),ea(t))}function oM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),N_(t,a)}function lM(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),N_(t,a)}function cM(t,n){return ue(t,n)}var Vs=null,ks=null,ad=!1,nu=!1,rd=!1,er=0;function ea(t){t!==ks&&t.next===null&&(ks===null?Vs=ks=t:ks=ks.next=t),nu=!0,ad||(ad=!0,fM())}function fl(t,n){if(!rd&&nu){rd=!0;do for(var a=!1,s=Vs;s!==null;){if(t!==0){var c=s.pendingLanes;if(c===0)var f=0;else{var v=s.suspendedLanes,T=s.pingedLanes;f=(1<<31-On(42|t)+1)-1,f&=c&~(v&~T),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,P_(s,f))}else f=Ce,f=Er(s,s===Ke?f:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(f&3)===0||Oa(s,f)||(a=!0,P_(s,f));s=s.next}while(a);rd=!1}}function uM(){L_()}function L_(){nu=ad=!1;var t=0;er!==0&&MM()&&(t=er);for(var n=Z(),a=null,s=Vs;s!==null;){var c=s.next,f=O_(s,n);f===0?(s.next=null,a===null?Vs=c:a.next=c,c===null&&(ks=a)):(a=s,(t!==0||(f&3)!==0)&&(nu=!0)),s=c}rn!==0&&rn!==5||fl(t),er!==0&&(er=0)}function O_(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,c=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var v=31-On(f),T=1<<v,H=c[v];H===-1?((T&a)===0||(T&s)!==0)&&(c[v]=cf(T,n)):H<=n&&(t.expiredLanes|=T),f&=~T}if(n=Ke,a=Ce,a=Er(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(ke===2||ke===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&ne(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Oa(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&ne(s),it(a)){case 2:case 8:a=Zt;break;case 32:a=Lt;break;case 268435456:a=te;break;default:a=Lt}return s=z_.bind(null,t),a=ue(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&ne(s),t.callbackPriority=2,t.callbackNode=null,2}function z_(t,n){if(rn!==0&&rn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(eu()&&t.callbackNode!==a)return null;var s=Ce;return s=Er(t,t===Ke?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(S_(t,s,n),O_(t,Z()),t.callbackNode!=null&&t.callbackNode===a?z_.bind(null,t):null)}function P_(t,n){if(eu())return null;S_(t,n,!0)}function fM(){TM(function(){(Fe&6)!==0?ue(Ft,uM):L_()})}function sd(){if(er===0){var t=Lr;t===0&&(t=yr,yr<<=1,(yr&261888)===0&&(yr=256)),er=t}return er}function I_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Jl(t)}function hM(t,n,a,s,c){if(n==="submit"&&a&&a.stateNode===c){var f=I_((c[Qt]||null).action),v=s.submitter;v&&(n=(n=v[Qt]||null)?I_(n.formAction):v.getAttribute("formAction"),n!==null&&(f=n,v=null));var T=new nc("action","action",null,s,c);t.push({event:T,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(er!==0){var H=new FormData(c,v);ph(a,{pending:!0,data:H,method:c.method,action:f},null,H)}}else typeof f=="function"&&(T.preventDefault(),H=new FormData(c,v),ph(a,{pending:!0,data:H,method:c.method,action:f},f,H))},currentTarget:c}]})}}for(var od=0;od<Nf.length;od++){var ld=Nf[od],dM=ld.toLowerCase(),pM=ld[0].toUpperCase()+ld.slice(1);Ui(dM,"on"+pM)}Ui(cg,"onAnimationEnd"),Ui(ug,"onAnimationIteration"),Ui(fg,"onAnimationStart"),Ui("dblclick","onDoubleClick"),Ui("focusin","onFocus"),Ui("focusout","onBlur"),Ui(Ey,"onTransitionRun"),Ui(Ty,"onTransitionStart"),Ui(by,"onTransitionCancel"),Ui(hg,"onTransitionEnd"),sn("onMouseEnter",["mouseout","mouseover"]),sn("onMouseLeave",["mouseout","mouseover"]),sn("onPointerEnter",["pointerout","pointerover"]),sn("onPointerLeave",["pointerout","pointerover"]),fn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),fn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),fn("onBeforeInput",["compositionend","keypress","textInput","paste"]),fn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),fn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),fn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var hl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),mM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(hl));function B_(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],c=s.event;s=s.listeners;t:{var f=void 0;if(n)for(var v=s.length-1;0<=v;v--){var T=s[v],H=T.instance,et=T.currentTarget;if(T=T.listener,H!==f&&c.isPropagationStopped())break t;f=T,c.currentTarget=et;try{f(c)}catch(ht){rc(ht)}c.currentTarget=null,f=H}else for(v=0;v<s.length;v++){if(T=s[v],H=T.instance,et=T.currentTarget,T=T.listener,H!==f&&c.isPropagationStopped())break t;f=T,c.currentTarget=et;try{f(c)}catch(ht){rc(ht)}c.currentTarget=null,f=H}}}}function Ae(t,n){var a=n[re];a===void 0&&(a=n[re]=new Set);var s=t+"__bubble";a.has(s)||(F_(n,t,2,!1),a.add(s))}function cd(t,n,a){var s=0;n&&(s|=4),F_(a,t,s,n)}var iu="_reactListening"+Math.random().toString(36).slice(2);function ud(t){if(!t[iu]){t[iu]=!0,Qe.forEach(function(a){a!=="selectionchange"&&(mM.has(a)||cd(a,!1,t),cd(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[iu]||(n[iu]=!0,cd("selectionchange",!1,n))}}function F_(t,n,a,s){switch(Cv(n)){case 2:var c=o1;break;case 8:c=l1;break;default:c=Dd}a=c.bind(null,n,a,t),c=void 0,!vf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),s?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function fd(t,n,a,s,c){var f=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var v=s.tag;if(v===3||v===4){var T=s.stateNode.containerInfo;if(T===c)break;if(v===4)for(v=s.return;v!==null;){var H=v.tag;if((H===3||H===4)&&v.stateNode.containerInfo===c)return;v=v.return}for(;T!==null;){if(v=Be(T),v===null)return;if(H=v.tag,H===5||H===6||H===26||H===27){s=f=v;continue t}T=T.parentNode}}s=s.return}Fm(function(){var et=f,ht=gf(a),bt=[];t:{var J=dg.get(t);if(J!==void 0){var lt=nc,Gt=t;switch(t){case"keypress":if(tc(a)===0)break t;case"keydown":case"keyup":lt=$S;break;case"focusin":Gt="focus",lt=Mf;break;case"focusout":Gt="blur",lt=Mf;break;case"beforeblur":case"afterblur":lt=Mf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":lt=Vm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":lt=GS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":lt=ay;break;case cg:case ug:case fg:lt=XS;break;case hg:lt=sy;break;case"scroll":case"scrollend":lt=FS;break;case"wheel":lt=ly;break;case"copy":case"cut":case"paste":lt=qS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":lt=Xm;break;case"submit":lt=ny;break;case"toggle":case"beforetoggle":lt=uy}var Jt=(n&4)!==0,xe=!Jt&&(t==="scroll"||t==="scrollend"),$=Jt?J!==null?J+"Capture":null:J;Jt=[];for(var W=et,at;W!==null;){var Tt=W;if(at=Tt.stateNode,Tt=Tt.tag,Tt!==5&&Tt!==26&&Tt!==27||at===null||$===null||(Tt=Oo(W,$),Tt!=null&&Jt.push(dl(W,Tt,at))),xe)break;W=W.return}0<Jt.length&&(J=new lt(J,Gt,null,a,ht),bt.push({event:J,listeners:Jt}))}}if((n&7)===0){t:{if(lt=t==="mouseover"||t==="pointerover",J=t==="mouseout"||t==="pointerout",lt&&a!==mf&&(Gt=a.relatedTarget||a.fromElement)&&(Be(Gt)||Gt[oe]))break t;(J||lt)&&(Gt=ht.window===ht?ht:(lt=ht.ownerDocument)?lt.defaultView||lt.parentWindow:window,J?(lt=a.relatedTarget||a.toElement,J=et,lt=lt?Be(lt):null,lt!==null&&(xe=u(lt),Jt=lt.tag,lt!==xe||Jt!==5&&Jt!==27&&Jt!==6)&&(lt=null)):(J=null,lt=et),J!==lt&&(Jt=Vm,Tt="onMouseLeave",$="onMouseEnter",W="mouse",(t==="pointerout"||t==="pointerover")&&(Jt=Xm,Tt="onPointerLeave",$="onPointerEnter",W="pointer"),xe=J==null?Gt:xn(J),at=lt==null?Gt:xn(lt),Gt=new Jt(Tt,W+"leave",J,a,ht),Gt.target=xe,Gt.relatedTarget=at,Tt=null,Be(ht)===et&&(Jt=new Jt($,W+"enter",lt,a,ht),Jt.target=at,Jt.relatedTarget=xe,Tt=Jt),xe=Tt,Jt=J&&lt?k(J,lt,gM):null,J!==null&&H_(bt,Gt,J,Jt,!1),lt!==null&&xe!==null&&H_(bt,xe,lt,Jt,!0)))}t:{if(J=et?xn(et):window,lt=J.nodeName&&J.nodeName.toLowerCase(),lt==="select"||lt==="input"&&J.type==="file")var jt=Jm;else if(Km(J))if($m)jt=Sy;else{jt=vy;var we=_y}else lt=J.nodeName,!lt||lt.toLowerCase()!=="input"||J.type!=="checkbox"&&J.type!=="radio"?et&&pf(et.elementType)&&(jt=Jm):jt=xy;if(jt&&(jt=jt(t,et))){Qm(bt,jt,a,ht);break t}we&&we(t,J,et)}switch(we=et?xn(et):window,t){case"focusin":(Km(we)||we.contentEditable==="true")&&(_s=we,wf=et,Vo=null);break;case"focusout":Vo=wf=_s=null;break;case"mousedown":Df=!0;break;case"contextmenu":case"mouseup":case"dragend":Df=!1,og(bt,a,ht);break;case"selectionchange":if(My)break;case"keydown":case"keyup":og(bt,a,ht)}var ae;if(Tf)t:{switch(t){case"compositionstart":var fe="onCompositionStart";break t;case"compositionend":fe="onCompositionEnd";break t;case"compositionupdate":fe="onCompositionUpdate";break t}fe=void 0}else gs?jm(t,a)&&(fe="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(fe="onCompositionStart");fe&&(Ym&&a.locale!=="ko"&&(gs||fe!=="onCompositionStart"?fe==="onCompositionEnd"&&gs&&(ae=Hm()):(Pa=ht,xf="value"in Pa?Pa.value:Pa.textContent,gs=!0)),we=au(et,fe),0<we.length&&(fe=new km(fe,t,null,a,ht),bt.push({event:fe,listeners:we}),ae?fe.data=ae:(ae=Zm(a),ae!==null&&(fe.data=ae)))),(ae=hy?dy(t,a):py(t,a))&&(fe=au(et,"onBeforeInput"),0<fe.length&&(we=new km("onBeforeInput","beforeinput",null,a,ht),bt.push({event:we,listeners:fe}),we.data=ae)),hM(bt,t,et,a,ht)}B_(bt,n)})}function dl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function au(t,n){for(var a=n+"Capture",s=[];t!==null;){var c=t,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=Oo(t,a),c!=null&&s.unshift(dl(t,c,f)),c=Oo(t,n),c!=null&&s.push(dl(t,c,f))),t.tag===3)return s;t=t.return}return[]}function gM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function H_(t,n,a,s,c){for(var f=n._reactName,v=[];a!==null&&a!==s;){var T=a,H=T.alternate,et=T.stateNode;if(T=T.tag,H!==null&&H===s)break;T!==5&&T!==26&&T!==27||et===null||(H=et,c?(et=Oo(a,f),et!=null&&v.unshift(dl(a,et,H))):c||(et=Oo(a,f),et!=null&&v.push(dl(a,et,H)))),a=a.return}v.length!==0&&t.push({event:n,listeners:v})}var _M=/\r\n?/g,vM=/\u0000|\uFFFD/g;function G_(t){return(typeof t=="string"?t:""+t).replace(_M,`
`).replace(vM,"")}function V_(t,n){return n=G_(n),G_(t)===n}function Ye(t,n,a,s,c,f){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||ds(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&ds(t,""+s);else return;break;case"className":Ql(t,"class",s);break;case"tabIndex":Ql(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Ql(t,a,s);break;case"style":Im(t,s,f);return;case"data":if(n!=="object"){Ql(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Jl(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Ye(t,n,"name",c.name,c,null),Ye(t,n,"formEncType",c.formEncType,c,null),Ye(t,n,"formMethod",c.formMethod,c,null),Ye(t,n,"formTarget",c.formTarget,c,null)):(Ye(t,n,"encType",c.encType,c,null),Ye(t,n,"method",c.method,c,null),Ye(t,n,"target",c.target,c,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Jl(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Yi);return;case"onScroll":s!=null&&Ae("scroll",t);return;case"onScrollEnd":s!=null&&Ae("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(c.children!=null)throw Error(r(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=Jl(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":Ae("beforetoggle",t),Ae("toggle",t),Kl(t,"popover",s);break;case"xlinkActuate":fa(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":fa(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":fa(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":fa(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":fa(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":fa(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":fa(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":fa(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":fa(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Kl(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=IS.get(a)||a,Kl(t,a,s);else return}ze=!0}function hd(t,n,a,s,c,f){switch(a){case"style":Im(t,s,f);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(c.children!=null)throw Error(r(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")ds(t,s);else if(typeof s=="number"||typeof s=="bigint")ds(t,""+s);else return;break;case"onScroll":s!=null&&Ae("scroll",t);return;case"onScrollEnd":s!=null&&Ae("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Yi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Gn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=t[Qt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,c),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,s,c);break t}ze=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):Kl(t,a,s)}return}ze=!0}function Nn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ae("error",t),Ae("load",t);var s=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var v=a[f];if(v!=null)switch(f){case"src":s=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ye(t,n,f,v,a,null)}}c&&Ye(t,n,"srcSet",a.srcSet,a,null),s&&Ye(t,n,"src",a.src,a,null);return;case"input":Ae("invalid",t);var T=f=v=c=null,H=null,et=null;for(s in a)if(a.hasOwnProperty(s)){var ht=a[s];if(ht!=null)switch(s){case"name":c=ht;break;case"type":v=ht;break;case"checked":H=ht;break;case"defaultChecked":et=ht;break;case"value":f=ht;break;case"defaultValue":T=ht;break;case"children":case"dangerouslySetInnerHTML":if(ht!=null)throw Error(r(137,n));break;default:Ye(t,n,s,ht,a,null)}}Lm(t,f,T,H,et,v,c,!1);return;case"select":Ae("invalid",t),s=v=f=null;for(c in a)if(a.hasOwnProperty(c)&&(T=a[c],T!=null))switch(c){case"value":f=T;break;case"defaultValue":v=T;break;case"multiple":s=T;default:Ye(t,n,c,T,a,null)}n=f,a=v,t.multiple=!!s,n!=null?hs(t,!!s,n,!1):a!=null&&hs(t,!!s,a,!0);return;case"textarea":Ae("invalid",t),f=c=s=null;for(v in a)if(a.hasOwnProperty(v)&&(T=a[v],T!=null))switch(v){case"value":s=T;break;case"defaultValue":c=T;break;case"children":f=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(r(91));break;default:Ye(t,n,v,T,a,null)}zm(t,s,c,f);return;case"option":for(H in a)if(a.hasOwnProperty(H)&&(s=a[H],s!=null))switch(H){case"selected":t.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:Ye(t,n,H,s,a,null)}return;case"dialog":Ae("beforetoggle",t),Ae("toggle",t),Ae("cancel",t),Ae("close",t);break;case"iframe":case"object":Ae("load",t);break;case"video":case"audio":for(s=0;s<hl.length;s++)Ae(hl[s],t);break;case"image":Ae("error",t),Ae("load",t);break;case"details":Ae("toggle",t);break;case"embed":case"source":case"link":Ae("error",t),Ae("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(et in a)if(a.hasOwnProperty(et)&&(s=a[et],s!=null))switch(et){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ye(t,n,et,s,a,null)}return;default:if(pf(n)){for(ht in a)a.hasOwnProperty(ht)&&(s=a[ht],s!==void 0&&hd(t,n,ht,s,a,void 0));return}}for(T in a)a.hasOwnProperty(T)&&(s=a[T],s!=null&&Ye(t,n,T,s,a,null))}var xM={};function SM(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,v=null,T=null,H=null,et=null,ht=null;for(lt in a){var bt=a[lt];if(a.hasOwnProperty(lt)&&bt!=null)switch(lt){case"checked":break;case"value":break;case"defaultValue":H=bt;default:s.hasOwnProperty(lt)||Ye(t,n,lt,null,s,bt)}}for(var J in s){var lt=s[J];if(bt=a[J],s.hasOwnProperty(J)&&(lt!=null||bt!=null))switch(J){case"type":lt!==bt&&(ze=!0),f=lt;break;case"name":lt!==bt&&(ze=!0),c=lt;break;case"checked":lt!==bt&&(ze=!0),et=lt;break;case"defaultChecked":lt!==bt&&(ze=!0),ht=lt;break;case"value":lt!==bt&&(ze=!0),v=lt;break;case"defaultValue":lt!==bt&&(ze=!0),T=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(r(137,n));break;default:lt!==bt&&Ye(t,n,J,lt,s,bt)}}hf(t,v,T,H,et,ht,f,c);return;case"select":lt=v=T=J=null;for(f in a)if(H=a[f],a.hasOwnProperty(f)&&H!=null)switch(f){case"value":break;case"multiple":lt=H;default:s.hasOwnProperty(f)||Ye(t,n,f,null,s,H)}for(c in s)if(f=s[c],H=a[c],s.hasOwnProperty(c)&&(f!=null||H!=null))switch(c){case"value":f!==H&&(ze=!0),J=f;break;case"defaultValue":f!==H&&(ze=!0),T=f;break;case"multiple":f!==H&&(ze=!0),v=f;default:f!==H&&Ye(t,n,c,f,s,H)}n=T,a=v,s=lt,J!=null?hs(t,!!a,J,!1):!!s!=!!a&&(n!=null?hs(t,!!a,n,!0):hs(t,!!a,a?[]:"",!1));return;case"textarea":lt=J=null;for(T in a)if(c=a[T],a.hasOwnProperty(T)&&c!=null&&!s.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:Ye(t,n,T,null,s,c)}for(v in s)if(c=s[v],f=a[v],s.hasOwnProperty(v)&&(c!=null||f!=null))switch(v){case"value":c!==f&&(ze=!0),J=c;break;case"defaultValue":c!==f&&(ze=!0),lt=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(r(91));break;default:c!==f&&Ye(t,n,v,c,s,f)}Om(t,J,lt);return;case"option":for(var Gt in a)if(J=a[Gt],a.hasOwnProperty(Gt)&&J!=null&&!s.hasOwnProperty(Gt))switch(Gt){case"selected":t.selected=!1;break;default:Ye(t,n,Gt,null,s,J)}for(H in s)if(J=s[H],lt=a[H],s.hasOwnProperty(H)&&J!==lt&&(J!=null||lt!=null))switch(H){case"selected":J!==lt&&(ze=!0),t.selected=J&&typeof J!="function"&&typeof J!="symbol";break;default:Ye(t,n,H,J,s,lt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Jt in a)J=a[Jt],a.hasOwnProperty(Jt)&&J!=null&&!s.hasOwnProperty(Jt)&&Ye(t,n,Jt,null,s,J);for(et in s)if(J=s[et],lt=a[et],s.hasOwnProperty(et)&&J!==lt&&(J!=null||lt!=null))switch(et){case"children":case"dangerouslySetInnerHTML":if(J!=null)throw Error(r(137,n));break;default:Ye(t,n,et,J,s,lt)}return;default:if(pf(n)){for(var xe in a)J=a[xe],a.hasOwnProperty(xe)&&J!==void 0&&!s.hasOwnProperty(xe)&&hd(t,n,xe,void 0,s,J);for(ht in s)J=s[ht],lt=a[ht],!s.hasOwnProperty(ht)||J===lt||J===void 0&&lt===void 0||hd(t,n,ht,J,s,lt);return}}for(var $ in a)J=a[$],a.hasOwnProperty($)&&J!=null&&!s.hasOwnProperty($)&&Ye(t,n,$,null,s,J);for(bt in s)J=s[bt],lt=a[bt],!s.hasOwnProperty(bt)||J===lt||J==null&&lt==null||Ye(t,n,bt,J,s,lt)}function k_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function yM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var c=a[s],f=c.transferSize,v=c.initiatorType,T=c.duration;if(f&&T&&k_(v)){for(v=0,T=c.responseEnd,s+=1;s<a.length;s++){var H=a[s],et=H.startTime;if(et>T)break;var ht=H.transferSize,bt=H.initiatorType;ht&&k_(bt)&&(H=H.responseEnd,v+=ht*(H<T?1:(T-et)/(H-et)))}if(--s,n+=8*(f+v)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var dd=null,pd=null;function pl(t){return t.nodeType===9?t:t.ownerDocument}function X_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Y_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function q_(t,n,a,s){return a=pl(a).createElement(t),a[Bt]=s,a[Qt]=n,Nn(a,t,n),Oe(a),a}function md(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var gd=null;function MM(){var t=window.event;return t&&t.type==="popstate"?t===gd?!1:(gd=t,!0):(gd=null,!1)}var _d=typeof setTimeout=="function"?setTimeout:void 0,EM=typeof clearTimeout=="function"?clearTimeout:void 0,W_=typeof Promise=="function"?Promise:void 0,j_=typeof requestAnimationFrame=="function"?requestAnimationFrame:_d,TM=typeof queueMicrotask=="function"?queueMicrotask:typeof W_<"u"?function(t){return W_.resolve(null).then(t).catch(bM)}:_d;function bM(t){setTimeout(function(){throw t})}function nr(t){return t==="head"}function Z_(t,n){var a=n,s=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(c),Ks(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")bd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,bd(a);for(var f=a.firstChild;f;){var v=f.nextSibling,T=f.nodeName;f[Ie]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=v}}else a==="body"&&bd(t.ownerDocument.body);a=c}while(a);Ks(n)}function K_(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function Q_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var c=s=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function J_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function AM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function vd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return AM(n,a,t)}function RM(t){return t.documentElement.clientHeight}function CM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function wM(t,n,a,s,c,f,v,T,H){var et=n.nodeType===9?n:n.ownerDocument;try{var ht=et.startViewTransition({update:function(){var J=et.defaultView,lt=J.navigation&&J.navigation.transition,Gt=et.fonts.status;s();var Jt=[];if(Gt==="loaded"&&(RM(et),et.fonts.status==="loading"&&Jt.push(et.fonts.ready)),Gt=Jt.length,t!==null)for(var xe=t.suspenseyImages,$=0,W=0;W<xe.length;W++){var at=xe[W];if(!at.complete){var Tt=at.getBoundingClientRect();if(0<Tt.bottom&&0<Tt.right&&Tt.top<J.innerHeight&&Tt.left<J.innerWidth){if($+=xv(at),$>ou){Jt.length=Gt;break}at=new Promise(CM.bind(at)),Jt.push(at)}}}if(0<Jt.length)return J=Promise.race([Promise.all(Jt),new Promise(function(jt){return setTimeout(jt,500)})]).then(c,c),(lt?Promise.allSettled([lt.finished,J]):J).then(f,f);if(c(),lt)return lt.finished.then(f,f);f()},types:a});et.__reactViewTransition=ht;var bt=[];return ht.ready.then(function(){for(var J=et.documentElement.getAnimations({subtree:!0}),lt=0;lt<J.length;lt++){var Gt=J[lt],Jt=Gt.effect,xe=Jt.pseudoElement;if(xe!=null&&xe.startsWith("::view-transition")){bt.push(Gt),Gt=Jt.getKeyframes();for(var $=xe=void 0,W=!0,at=0;at<Gt.length;at++){var Tt=Gt[at],jt=Tt.width;if(xe===void 0)xe=jt;else if(xe!==jt){W=!1;break}if(jt=Tt.height,$===void 0)$=jt;else if($!==jt){W=!1;break}delete Tt.width,delete Tt.height,Tt.transform==="none"&&delete Tt.transform}W&&xe!==void 0&&$!==void 0&&(Jt.setKeyframes(Gt),W=getComputedStyle(Jt.target,Jt.pseudoElement),W.width!==xe||W.height!==$)&&(W=Gt[0],W.width=xe,W.height=$,W=Gt[Gt.length-1],W.width=xe,W.height=$,Jt.setKeyframes(Gt))}}v()},function(J){et.__reactViewTransition===ht&&(et.__reactViewTransition=null);try{if(typeof J=="object"&&J!==null)switch(J.name){case"InvalidStateError":(J.message==="View transition was skipped because document visibility state is hidden."||J.message==="Skipping view transition because document visibility state has become hidden."||J.message==="Skipping view transition because viewport size changed."||J.message==="Transition was aborted because of invalid state")&&(J=null)}J!==null&&H(J)}finally{s(),c(),v()}}),ht.finished.finally(function(){for(var J=0;J<bt.length;J++)bt[J].cancel();et.__reactViewTransition===ht&&(et.__reactViewTransition=null),T()}),ht}catch{return s(),c(),v(),null}}function Xr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Xr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:B({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Xr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===t&&f.pseudoElement===n&&s.push(a[c])}return s},Xr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function $_(t){return{name:t,group:new Xr("group",t),imagePair:new Xr("image-pair",t),old:new Xr("old",t),new:new Xr("new",t)}}function ui(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ui.prototype.addEventListener=function(t,n,a){var s=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(ev(f,t,n,a)===-1){var v=this,T=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(T=function(H){v.removeEventListener(t,n,a),typeof n=="function"?n.call(this,H):n.handleEvent(H)}),s!==null&&(c=v.removeEventListener.bind(v,t,n,a),s.addEventListener("abort",c,{once:!0}),c=s.removeEventListener.bind(s,"abort",c)),s=Xs(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:T,cleanup:c}),g(this._fragmentFiber.child,!1,DM,t,T,s)}this._eventListeners=f}};function DM(t,n,a,s){return M(t).addEventListener(n,a,s),!1}ui.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=ev(s,t,n,a),n!==-1)){var c=s[n];a=c.attachedListener;var f=c.cleanup;c=Xs(c.optionsOrUseCapture),g(this._fragmentFiber.child,!1,UM,t,a,c),s.splice(n,1),f!==null&&f()}};function UM(t,n,a,s){return M(t).removeEventListener(n,a,s),!1}function Xs(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function tv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function ev(t,n,a,s){if(t.length===0)return-1;s=tv(s);for(var c=0;c<t.length;c++){var f=t[c];if(f.type===n&&f.listener===a&&tv(f.optionsOrUseCapture)===s)return c}return-1}ui.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];s.addEventListener(f.type,f.attachedListener,Xs(f.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(c=0;c<a.length;c++)f=a[c],s.removeEventListener(f.type,f.attachedListener,Xs(f.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},ui.prototype.focus=function(t){g(this._fragmentFiber.child,!0,nv,t,void 0,void 0)};function nv(t,n){return t.tag===6?!1:(t=M(t),kM(t,n))}ui.prototype.focusLast=function(t){var n=[];g(this._fragmentFiber.child,!0,xd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!nv(n[a],t);a--);};function xd(t,n){return n.push(t),!1}ui.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=M(t),t=pl(t).activeElement,t!==null&&g(this._fragmentFiber.child,!1,NM,t,void 0,void 0))};function NM(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ui.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),g(this._fragmentFiber.child,!1,LM,t,void 0,void 0)};function LM(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}ui.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),g(this._fragmentFiber.child,!1,OM,t,void 0,void 0);for(var a=n=0;a<Pi.length;a++){var s=Pi[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Pi[n++]=s}Pi.length=n}};function OM(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var Pi=[],Sd=!1;function zM(t,n,a){Pi.push({fragmentInstance:t,observer:n,instance:a}),Sd||(Sd=!0,XM(function(){Sd=!1;var s=Pi;Pi=[];for(var c=0;c<s.length;c++){var f=s[c];f.observer.unobserve(f.instance)}}))}ui.prototype.getClientRects=function(){var t=[];return g(this._fragmentFiber.child,!1,PM,t,void 0,void 0),t};function PM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}ui.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},ui.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,xd,a,void 0,void 0);var s=M(n);if(a.length===0){if(a=s,y(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=s=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),c=M(a[a.length-1]);var f=y(this._fragmentFiber)?n.parentElement:s;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var v=n.compareDocumentPosition(t),T=c.compareDocumentPosition(t),H=v&Node.DOCUMENT_POSITION_CONTAINED_BY||T&Node.DOCUMENT_POSITION_CONTAINED_BY;return T=s&&f&&v&Node.DOCUMENT_POSITION_FOLLOWING&&T&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||f&&c===t||H||T?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!f&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:v,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||IM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function IM(t,n,a,s,c){var f=Be(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;t:{for(f=n,n=x(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=k(a,f,P),n===null?n=!1:(g(n,!0,N,f,a),f=S,S=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===s)&&(n=k(s,f,P),n===null?n=!1:(g(n,!0,A,f,s),f=S,L=S=null,n=f!==null)),n):!1}function iv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ui.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];g(this._fragmentFiber.child,!1,xd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=E(this._fragmentFiber);if(s=a?s[1]||s[0]||x(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=M(s),iv(t,a);return}if(s=M(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var c=n[s];c.tag===6?(c=M(c),iv(c,a)):M(c).scrollIntoView(t),s+=a?-1:1}};function BM(t,n){return t=M(t),av(t,n),!1}function av(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function rv(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var c=a[s];t.addEventListener(c.type,c.attachedListener,Xs(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var v=0,T=0;T<Pi.length;T++){var H=Pi[T];(H.fragmentInstance!==n||H.observer!==f||H.instance!==t)&&(Pi[v++]=H)}Pi.length=v,f.observe(t)}),av(t,n))}function FM(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var c=a[s];t.removeEventListener(c.type,c.attachedListener,Xs(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?zM(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function yd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":yd(a),se(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function HM(t,n,a,s){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Ie])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Ei(t.nextSibling),t===null)break}return null}function GM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ei(t.nextSibling),t===null))return null;return t}function sv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ei(t.nextSibling),t===null))return null;return t}function Md(t){return t.data==="$?"||t.data==="$~"}function Ed(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function VM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function Ei(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Td=null;function ov(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ei(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function lv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function kM(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function XM(t){j_(function(){j_(function(n){return t(n)})})}function cv(t,n,a){switch(n=pl(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function uv(t,n,a){for(var s in a){var c=a[s];a.hasOwnProperty(s)&&c!=null&&Ye(t,n,s,null,xM,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Yi&&(t.onclick=null),se(t)}function bd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);se(t)}var Ti=new Map,fv=new Set;function ml(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Ta=Q.d;Q.d={f:YM,r:qM,D:WM,C:jM,L:ZM,m:KM,X:JM,S:QM,M:$M};function YM(){var t=Ta.f(),n=Jc();return t||n}function qM(t){var n=Me(t);n!==null&&n.tag===5&&n.type==="form"?d0(n):Ta.r(t)}var Ys=typeof document>"u"?null:document;function hv(t,n,a){var s=Ys;if(s&&typeof n=="string"&&n){var c=gi(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),fv.has(c)||(fv.add(c),t={rel:t,crossOrigin:a,href:n},s.querySelector(c)===null&&(n=s.createElement("link"),Nn(n,"link",t),Oe(n),s.head.appendChild(n)))}}function WM(t){Ta.D(t),hv("dns-prefetch",t,null)}function jM(t,n){Ta.C(t,n),hv("preconnect",t,n)}function ZM(t,n,a){Ta.L(t,n,a);var s=Ys;if(s&&t&&n){var c='link[rel="preload"][as="'+gi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+gi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+gi(a.imageSizes)+'"]')):c+='[href="'+gi(t)+'"]';var f=c;switch(n){case"style":f=qs(t);break;case"script":f=Ws(t)}if(!(Ti.has(f)||(t=B({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Ti.set(f,t),s.querySelector(c)!==null||n==="style"&&s.querySelector(gl(f))||n==="script"&&s.querySelector(_l(f))))){var v=s.createElement("link");Nn(v,"link",t),n==="style"&&(v[Le]=!0,v.onload=v.onerror=function(){za(v)}),Oe(v),s.head.appendChild(v)}}}function KM(t,n){Ta.m(t,n);var a=Ys;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+gi(s)+'"][href="'+gi(t)+'"]',f=c;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Ws(t)}if(!Ti.has(f)&&(t=B({rel:"modulepreload",href:t},n),Ti.set(f,t),a.querySelector(c)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(_l(f)))return}s=a.createElement("link"),Nn(s,"link",t),Oe(s),a.head.appendChild(s)}}}function QM(t,n,a){Ta.S(t,n,a);var s=Ys;if(s&&t){var c=ni(s).hoistableStyles,f=qs(t);n=n||"default";var v=c.get(f);if(!v){var T={loading:0,preload:null};if(v=s.querySelector(gl(f)))T.loading=5;else{t=B({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Ti.get(f))&&Ad(t,a);var H=v=s.createElement("link");Oe(H),Nn(H,"link",t),H._p=new Promise(function(et,ht){H.onload=et,H.onerror=ht}),H.addEventListener("load",function(){T.loading|=1}),H.addEventListener("error",function(){T.loading|=2}),T.loading|=4,ru(v,n,s)}v={type:"stylesheet",instance:v,count:1,state:T},c.set(f,v)}}}function JM(t,n){Ta.X(t,n);var a=Ys;if(a&&t){var s=ni(a).hoistableScripts,c=Ws(t),f=s.get(c);f||(f=a.querySelector(_l(c)),f||(t=B({src:t,async:!0},n),(n=Ti.get(c))&&Rd(t,n),f=a.createElement("script"),Oe(f),Nn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(c,f))}}function $M(t,n){Ta.M(t,n);var a=Ys;if(a&&t){var s=ni(a).hoistableScripts,c=Ws(t),f=s.get(c);f||(f=a.querySelector(_l(c)),f||(t=B({src:t,async:!0,type:"module"},n),(n=Ti.get(c))&&Rd(t,n),f=a.createElement("script"),Oe(f),Nn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(c,f))}}function dv(t,n,a,s){var c=(c=le.current)?ml(c):null;if(!c)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=qs(a.href),n=ni(c).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=qs(a.href);var f=ni(c).hoistableStyles,v=f.get(t);if(v||(c=c.ownerDocument||c,v={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,v),(f=c.querySelector(gl(t)))?f._p||(v.instance=f,v.state.loading=5):(f=Ti.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ti.set(t,f)),t1(c,t,f,v.state))),n&&s===null)throw Error(r(528,""));return v}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Ws(a),n=ni(c).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function qs(t){return'href="'+gi(t)+'"'}function gl(t){return'link[rel="stylesheet"]['+t+"]"}function pv(t){return B({},t,{"data-precedence":t.precedence,precedence:null})}function t1(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Le]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Le]=!0,n.onload=n.onerror=za.bind(null,n),Nn(n,"link",a),Oe(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Ws(t){return'[src="'+gi(t)+'"]'}function _l(t){return"script[async]"+t}function mv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+gi(a.href)+'"]');if(s)return n.instance=s,Oe(s),s;var c=B({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),Oe(s),Nn(s,"style",c),ru(s,a.precedence,t),n.instance=s;case"stylesheet":c=qs(a.href);var f=t.querySelector(gl(c));if(f)return n.state.loading|=4,n.instance=f,Oe(f),f;s=pv(a),(c=Ti.get(c))&&Ad(s,c),f=(t.ownerDocument||t).createElement("link"),Oe(f);var v=f;return v._p=new Promise(function(T,H){v.onload=T,v.onerror=H}),Nn(f,"link",s),n.state.loading|=4,ru(f,a.precedence,t),n.instance=f;case"script":return f=Ws(a.src),(c=t.querySelector(_l(f)))?(n.instance=c,Oe(c),c):(s=a,(c=Ti.get(f))&&(s=B({},a),Rd(s,c)),t=t.ownerDocument||t,c=t.createElement("script"),Oe(c),Nn(c,"link",s),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,ru(s,a.precedence,t));return n.instance}function ru(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=s.length?s[s.length-1]:null,f=c,v=0;v<s.length;v++){var T=s[v];if(T.dataset.precedence===n)f=T;else if(f!==c)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Ad(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Rd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var su=null;function gv(t,n,a){if(su===null){var s=new Map,c=su=new Map;c.set(a,s)}else c=su,s=c.get(a),s||(s=new Map,c.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var f=a[c];if(!(f[Ie]||f[Bt]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var v=f.getAttribute(n)||"";v=t+v;var T=s.get(v);T?T.push(f):s.set(v,[f])}}return s}function Cd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function e1(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function _v(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function vv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function xv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Sv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=xv(n),t.suspenseyImages.push(n)),t=a1.bind(t),n.decode().then(t,t))}function n1(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=qs(s.href),f=n.querySelector(gl(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=vl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Oe(f);return}f=n.ownerDocument||n,s=pv(s),(c=Ti.get(c))&&Ad(s,c),f=f.createElement("link"),Oe(f);var v=f;v._p=new Promise(function(T,H){v.onload=T,v.onerror=H}),Nn(f,"link",s),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=vl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var ou=0;function i1(t,n){return t.stylesheets&&t.count===0&&cu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&cu(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&ou===0&&(ou=62500*yM());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&cu(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>ou?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(c)}}:null}function yv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)cu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function vl(){this.count--,yv(this)}function a1(){this.imgCount--,yv(this)}var lu=null;function cu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,lu=new Map,n.forEach(r1,t),lu=null,vl.call(t))}function r1(t,n){if(!(n.state.loading&4)){var a=lu.get(t);if(a)var s=a.get(null);else{a=new Map,lu.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var v=c[f];(v.nodeName==="LINK"||v.getAttribute("media")!=="not all")&&(a.set(v.dataset.precedence,v),s=v)}s&&a.set(null,s)}c=n.instance,v=c.getAttribute("data-precedence"),f=a.get(v)||s,f===s&&a.set(null,c),a.set(v,c),this.count++,s=vl.bind(this),c.addEventListener("load",s),c.addEventListener("error",s),f?f.parentNode.insertBefore(c,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var js={$$typeof:St,Provider:null,Consumer:null,_currentValue:U,_currentValue2:U,_threadCount:0};function s1(t,n,a,s,c,f,v,T,H){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Lo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Lo(0),this.hiddenUpdates=Lo(null),this.identifierPrefix=s,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=v,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=H,this.transitionTypes=null,this.incompleteTransitions=new Map}function Mv(t,n,a,s,c,f,v,T,H,et,ht,bt){return t=new s1(t,n,a,v,H,et,ht,bt,T),n=1,f===!0&&(n|=24),f=Zn(3,null,null,n),t.current=f,f.stateNode=t,n=kf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:s,isDehydrated:a,cache:n},Wf(f),t}function Ev(t){return t?(t=Ss,t):Ss}function Tv(t,n,a,s,c,f){c=Ev(c),s.context===null?s.context=c:s.pendingContext=c,s=Xa(n),s.payload={element:a},f=f===void 0?null:f,f!==null&&(s.callback=f),a=Ya(t,s,n),a!==null&&($n(a,t,n),Zo(a,t,n))}function bv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function wd(t,n){bv(t,n),(t=t.alternate)&&bv(t,n)}function Av(t){if(t.tag===13||t.tag===31){var n=Rr(t,67108864);n!==null&&$n(n,t,67108864),wd(t,67108864)}}function Rv(t){if(t.tag===13||t.tag===31){var n=ci();n=_t(n);var a=Rr(t,n);a!==null&&$n(a,t,n),wd(t,n)}}var Zs=!0;function o1(t,n,a,s){var c=V.T;V.T=null;var f=Q.p;try{Q.p=2,Dd(t,n,a,s)}finally{Q.p=f,V.T=c}}function l1(t,n,a,s){var c=V.T;V.T=null;var f=Q.p;try{Q.p=8,Dd(t,n,a,s)}finally{Q.p=f,V.T=c}}function Dd(t,n,a,s){if(Zs){var c=Ud(s);if(c===null)fd(t,n,s,uu,a),wv(t,s);else if(u1(c,t,n,a,s))s.stopPropagation();else if(wv(t,s),n&4&&-1<c1.indexOf(t)){for(;c!==null;){var f=Me(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var v=mi(f.pendingLanes);if(v!==0){var T=f;for(T.pendingLanes|=2,T.entangledLanes|=2;v;){var H=1<<31-On(v);T.entanglements[1]|=H,v&=~H}ea(f),(Fe&6)===0&&(Zc=Z()+500,fl(0))}}break;case 31:case 13:T=Rr(f,2),T!==null&&$n(T,f,2),Jc(),wd(f,2)}if(f=Ud(s),f===null&&fd(t,n,s,uu,a),f===c)break;c=f}c!==null&&s.stopPropagation()}else fd(t,n,s,null,a)}}function Ud(t){return t=gf(t),Nd(t)}var uu=null;function Nd(t){if(uu=null,t=Be(t),t!==null){var n=u(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return uu=t,null}function Cv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Pt()){case Ft:return 2;case Zt:return 8;case Lt:case Dt:return 32;case te:return 268435456;default:return 32}default:return 32}}var Ld=!1,ir=null,ar=null,rr=null,xl=new Map,Sl=new Map,sr=[],c1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function wv(t,n){switch(t){case"focusin":case"focusout":ir=null;break;case"dragenter":case"dragleave":ar=null;break;case"mouseover":case"mouseout":rr=null;break;case"pointerover":case"pointerout":xl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Sl.delete(n.pointerId)}}function yl(t,n,a,s,c,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:f,targetContainers:[c]},n!==null&&(n=Me(n),n!==null&&Av(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function u1(t,n,a,s,c){switch(n){case"focusin":return ir=yl(ir,t,n,a,s,c),!0;case"dragenter":return ar=yl(ar,t,n,a,s,c),!0;case"mouseover":return rr=yl(rr,t,n,a,s,c),!0;case"pointerover":var f=c.pointerId;return xl.set(f,yl(xl.get(f)||null,t,n,a,s,c)),!0;case"gotpointercapture":return f=c.pointerId,Sl.set(f,yl(Sl.get(f)||null,t,n,a,s,c)),!0}return!1}function Dv(t){var n=Be(t.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Xt(t.priority,function(){Rv(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Xt(t.priority,function(){Rv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function fu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Ud(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);mf=s,a.target.dispatchEvent(s),mf=null}else return n=Me(a),n!==null&&Av(n),t.blockedOn=a,!1;n.shift()}return!0}function Uv(t,n,a){fu(t)&&a.delete(n)}function f1(){Ld=!1,ir!==null&&fu(ir)&&(ir=null),ar!==null&&fu(ar)&&(ar=null),rr!==null&&fu(rr)&&(rr=null),xl.forEach(Uv),Sl.forEach(Uv)}function hu(t,n){t.blockedOn===n&&(t.blockedOn=null,Ld||(Ld=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,f1)))}var du=null;function Nv(t){du!==t&&(du=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){du===t&&(du=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],c=t[n+2];if(typeof s!="function"){if(Nd(s||a)===null)continue;break}var f=Me(a);f!==null&&(t.splice(n,3),n-=3,ph(f,{pending:!0,data:c,method:a.method,action:s},s,c))}}))}function Ks(t){function n(H){return hu(H,t)}ir!==null&&hu(ir,t),ar!==null&&hu(ar,t),rr!==null&&hu(rr,t),xl.forEach(n),Sl.forEach(n);for(var a=0;a<sr.length;a++){var s=sr[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<sr.length&&(a=sr[0],a.blockedOn===null);)Dv(a),a.blockedOn===null&&sr.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var c=a[s],f=a[s+1],v=c[Qt]||null;if(typeof f=="function")v||Nv(a);else if(v){var T=null;if(f&&f.hasAttribute("formAction")){if(c=f,v=f[Qt]||null)T=v.formAction;else if(Nd(c)!==null)continue}else T=v.action;typeof T=="function"?a[s+1]=T:(a.splice(s,3),s-=3),Nv(a)}}}function Lv(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(v){return c=v})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function Od(t){this._internalRoot=t}pu.prototype.render=Od.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=ci();Tv(a,s,t,n,null,null)},pu.prototype.unmount=Od.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Tv(t.current,2,null,t,null,null),Jc(),n[oe]=null}};function pu(t){this._internalRoot=t}pu.prototype.unstable_scheduleHydration=function(t){if(t){var n=Ot();t={blockedOn:null,target:t,priority:n};for(var a=0;a<sr.length&&n!==0&&n<sr[a].priority;a++);sr.splice(a,0,t),a===0&&Dv(t)}};var Ov=e.version;if(Ov!=="19.3.1")throw Error(r(527,Ov,"19.3.1"));Q.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=m(n),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var h1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:V,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var mu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!mu.isDisabled&&mu.supportsFiber)try{Re=mu.inject(h1),an=mu}catch{}}return El.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,s="",c=E0,f=T0,v=b0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(v=n.onRecoverableError)),n=Mv(t,1,!1,null,null,a,s,null,c,f,v,Lv),t[oe]=n.current,ud(t),new Od(n)},El.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var s=!1,c="",f=E0,v=T0,T=b0,H=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(v=a.onCaughtError),a.onRecoverableError!==void 0&&(T=a.onRecoverableError),a.formState!==void 0&&(H=a.formState)),n=Mv(t,1,!0,n,a??null,s,c,H,f,v,T,Lv),n.context=Ev(null),a=n.current,s=ci(),s=_t(s),c=Xa(s),c.callback=null,Ya(a,c,s),a=s,n.current.lanes=a,Tr(n,a),ea(n),t[oe]=n.current,ud(t),new pu(n)},El.version="19.3.1",El}var Xv;function M1(){if(Xv)return Id.exports;Xv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Id.exports=y1(),Id.exports}var E1=M1();const ce=26,T1=4,b1=14,A1=5.5,Zx=-13,vo=5.8,Gd=vo*3,R1=10,Ol=["Forest","Freight yard","Snow pass","Neon city"];function $u(o){const e=Math.floor(Math.max(0,o)/R1);return{level:e,theme:e%Ol.length,name:Ol[e%Ol.length]}}function C1(o,e){const i=vo+Math.max(0,o-Zx)*.017+e*.045;return i<=Gd?i:Gd+vo*Math.log1p((i-Gd)/vo)}function w1(o){const e=o/vo;return{label:(Math.floor(e*10+1e-9)/10).toFixed(1)+"×",progress:100*(e-Math.floor(e))}}const D1=(o,e,i)=>Math.max(e,Math.min(i,o)),tf=o=>(o=D1(o,0,1),o*o*(3-2*o));function Ve(o,e,i=null){const r=(i==null?void 0:i.fork)??T1;i==null||i.check;const l=24.6;if(o<=r||o>=l)return 0;const u=(i==null?void 0:i.peak)??10,h=(i==null?void 0:i.merge)??17,d=o<u?tf((o-r)/(u-r)):o<h?1:1-tf((o-h)/(l-h)),p=(i==null?void 0:i.shape)??0,m=(i==null?void 0:i.mirror)??1,_=p===1?e===m?3.9:6.7:p===2?4.65:p===3?6.1:A1,g=p===2?m*2.15*Math.sin(Math.PI*(o-r)/(l-r))*d:0;return e*_*d+g}function Ii(o,e,i=0){let r=(o^Math.imul(e+101,2654435761)^Math.imul(i+1,2246822507))>>>0;return r=Math.imul(r^r>>>16,2146121005),r=Math.imul(r^r>>>15,2221713035),((r^r>>>16)>>>0)/4294967296}function _r(o,e,i=null){return!(i!=null&&i.high)||e!==i.high||o<=i.fork||o>=24.6?0:2.4*(o<i.peak?tf((o-i.fork)/(i.peak-i.fork)):o<i.merge?1:1-tf((o-i.merge)/(24.6-i.merge)))}function jn(o,e){if(e<0)return null;const i=$u(e),r=Ii(o,e,4),l=e===3||e>=4&&r<.27+i.theme*.035,u=e===2||e>=4&&!l&&r<.45+i.theme*.035,h=e===0?1:Ii(o,e,1)<.5?-1:1,d=e===0?"passenger":["passenger","freight","express","maintenance"][Math.floor(Ii(o,e,2)*4)],p=d==="freight"?2:d==="passenger"?1:0,m={passenger:.82,freight:.73,express:1.04,maintenance:.76}[d],_=e===0?0:e===1?1:Math.floor(Ii(o,e,5)*4),g=[4,3.1,5.6,4.7][_],x=[14,13.2,15.6,14.9][_],y=[10,8.8,11.5,10.4][_],E=[17,18.4,19.1,18][_],R=!l&&e>=6&&Ii(o,e,9)<.23?Ii(o,e,10)<.5?-1:1:0,M=!l&&!u&&!R&&e>=8&&Ii(o,e,11)<.24;return{index:e,stage:i,shape:_,high:R,tunnel:M,cars:p,ratio:m,mirror:Ii(o,e,6)<.5?-1:1,fork:g,check:x,peak:y,merge:E,safe:u?0:h,hazard:l||u?0:-h,risk:l?-h:0,kind:d,cargo:u?Ii(o,e,3)<.5?1:-1:0,cycle:4.2-i.theme*.35+Ii(o,e,7)*.7,offset:Ii(o,e,8)}}function xo(o,e){const i=((e/o.cycle+o.offset)%1+1)%1,r=3.75*Math.cos(i*Math.PI*2);return{phase:i,position:r,blocked:Math.abs(r)<=1.9}}function Yu(o=1){return{seed:o>>>0,d:Zx,time:0,speed:vo,score:0,cleared:0,risky:0,cargo:0,stage:0,dead:!1,reason:"",switches:0,lastSwitchD:-1e9,lateLocks:{},nearMisses:0,selection:-1,target:0,locks:{},lastPass:-1,lastLock:-1,events:[]}}function U1(o){return o.dead?!1:(o.selection*=-1,o.switches++,o.lastSwitchD=o.d,o.events.push({type:"switch",index:o.target,side:o.selection}),!0)}function ia(o,e=o.d){const i=Math.floor(e/ce);return i<0?0:Ve(e-i*ce,o.locks[i]??o.selection,jn(o.seed,i))}function zl(o,e=o.d){const i=Math.floor(e/ce);return i<0?0:_r(e-i*ce,o.locks[i]??o.selection,jn(o.seed,i))}function um(o,e){if(!(e!=null&&e.hazard))return null;const i=e.index*ce+e.check;return{id:e.index,side:e.hazard,d:i+(i-o.d)*e.ratio,cars:e.cars,ratio:e.ratio,kind:e.kind}}function ss(o,e,i){const r=Math.floor(i/ce),l=jn(o.seed,r);if(!l)return{x:0,y:0};const u=r===e.index?e.hazard:l.risk?l.safe:e.hazard;return{x:Ve(i-r*ce,u,l),y:_r(i-r*ce,u,l)}}function Yv(o,e,i){o.dead=!0,o.reason=e,o.events.push({type:"crash",reason:e,index:i})}function N1(o,e){const i=o.d,r=o.time,l=i+o.speed*e;for(let d=Math.max(0,Math.floor(i/ce));d<=Math.floor(l/ce);d++){const p=jn(o.seed,d),m=d*ce+p.fork;i<m&&l>=m&&o.lastLock<d&&(o.locks[d]=o.selection,o.lastLock=d,o.target=d+1,o.lateLocks[d]=o.lastSwitchD>=m-Math.max(2.5,o.speed*.65)&&o.lastSwitchD<m,o.selection=o.locks[d],o.events.push({type:"lock",index:d,side:o.locks[d]}),delete o.locks[d-3],delete o.lateLocks[d-3])}o.d=l,o.time=r+e;const u=Math.floor(o.d/ce);for(let d=Math.max(0,u-1);d<=u+1;d++){const p=jn(o.seed,d),m=um(o,p);if(!(!m||Math.abs(m.d-o.d)>14))for(const _ of[o.d,o.d-3.3]){const g=ia(o,_),x=zl(o,_);for(let y=0;y<=m.cars;y++){const E=m.d+y*3.2;if(Math.abs(E-_)>2.55)continue;const R=ss(o,p,E);if(Math.abs(g-R.x)<1.5&&Math.abs(x-R.y)<1.45){Yv(o,"Oncoming train",d);return}}}}for(let d=Math.max(0,Math.floor(i/ce));d<=Math.floor(l/ce);d++){const p=jn(o.seed,d),m=d*ce+p.check;if(i<m&&l>=m&&o.lastPass<d){const _=o.locks[d]??o.selection,g=r+(m-i)/o.speed,x=p.risk===_;if(p.hazard===_||x&&xo(p,g).blocked){o.d=m-.02,o.time=g,Yv(o,x?"Crossing train":"Oncoming train",d);return}o.lastPass=d;const y=!!p.hazard&&!!o.lateLocks[d],E=x?3:y||p.cargo===_?2:0;o.score+=1+E,o.cleared++,x?o.risky++:y?o.nearMisses++:E&&o.cargo++,o.events.push({type:"clear",score:o.score,bonus:E,timed:x,near:y,index:d})}}const h=$u(u);h.level!==o.stage&&(o.stage=h.level,o.events.push({type:"stage",...h}))}function L1(o,e){if(o.dead||!Number.isFinite(e)||e<=0)return o;o.speed=C1(o.d,o.cleared);let i=Math.min(e,.1),r=Math.min(.012,.42/(o.speed*2.1));for(;i>1e-8&&!o.dead;){const l=Math.min(r,i);N1(o,l),i-=l}return o}function Kx(o){const e=o.getContext("2d");let i=Yu(1),r="ready",l=1,u=1,h=1,d=1,p=1,m=1,_=0,g=[],x=new Map;const y=j=>(x.has(j)||x.set(j,jn(i.seed,j)),x.get(j)),E=(j,I,O=0)=>{let V=Math.sin(j*127.13+I*311.77+O*74.21)*43758.5453;return V-Math.floor(V)},R=(j,I,O)=>Math.max(I,Math.min(j,O));function M(){const j=o.getBoundingClientRect();l=j.width,u=j.height,m=Math.min(devicePixelRatio||1,2),o.width=Math.round(l*m),o.height=Math.round(u*m),h=Math.min(l/23,u/31,35),d=u/57,p=u*.735,e.setTransform(m,0,0,m,0,0)}const S=new ResizeObserver(M);S.observe(o),window.addEventListener("resize",M),M();function L(j,I){return[l/2+j*h,p-(I-i.d)*d]}function N(j,I,O,V,Q,U=1){e.beginPath(),e.arc(j,I,Math.max(.01,O),0,Math.PI*2),e.fillStyle=V,e.fill(),Q&&(e.strokeStyle=Q,e.lineWidth=U,e.stroke())}function A(j,I,O,V,Q,U,xt,q=1){e.beginPath(),e.roundRect(j,I,O,V,Math.max(0,Math.min(Q,O/2,V/2))),e.fillStyle=U,e.fill(),xt&&(e.lineWidth=q,e.strokeStyle=xt,e.stroke())}function P(j,I,O,V,Q,U=1){e.beginPath(),e.moveTo(j,I),e.lineTo(O,V),e.strokeStyle=Q,e.lineWidth=U,e.lineCap="round",e.stroke()}function k(j,I,O,V,Q,U=900){e.font=U+" "+V+"px system-ui,sans-serif",e.fillStyle=Q,e.textAlign="center",e.textBaseline="middle",e.fillText(j,I,O)}function B(j,I,O=0,V=0,Q=ce){const U=y(j);let xt=!0;e.beginPath();for(let ft=V;ft<Q+.001;ft+=.4){const[Et,Rt]=L(Ve(Math.min(ft,Q),I,U)+O,j*ce+Math.min(ft,Q));xt?(e.moveTo(Et,Rt),xt=!1):e.lineTo(Et,Rt)}const[q,Ct]=L(Ve(Q,I,U)+O,j*ce+Q);e.lineTo(q,Ct)}function G(j,I,O,V,Q,U,xt,q=[]){B(j,I,O,V,Q),e.strokeStyle=U,e.lineWidth=xt,e.lineCap="round",e.lineJoin="round",e.setLineDash(q),e.stroke(),e.setLineDash([])}const D=[{base:"#365641",stripe:"#9bbf7d0c",deep:"#203c30",bed:"#6d644d",edge:"#303c32",rail:"#c3c6b0"},{base:"#50504b",stripe:"#c7b28c14",deep:"#313d3b",bed:"#827665",edge:"#363a37",rail:"#d5c7ac"},{base:"#8aa9b2",stripe:"#d9f1f723",deep:"#648390",bed:"#66727a",edge:"#364b58",rail:"#e6f3ef"},{base:"#202a42",stripe:"#6b74a21b",deep:"#141f34",bed:"#42485c",edge:"#111c31",rail:"#9ab9ce"}];function C(j){return D[$u(Math.floor(j/ce)).theme]}function F(j,I,O,V,Q,U,xt){const q=(10+E(U,xt,4)*13)*V;if(Q===1){const Ct=["#b96344","#5c8e88","#c6a255","#6f8091"];if(O>.49){const ft=q*1.7,Et=q*.95,Rt=Ct[Math.floor(E(U,xt,9)*Ct.length)];A(j-ft/2+2,I-Et/2+3,ft,Et,2,"#252c2a90"),A(j-ft/2,I-Et/2,ft,Et,2,Rt,"#333c39",Math.max(1,V));for(let Wt=-3;Wt<=3;Wt++)P(j+Wt*ft/8,I-Et*.4,j+Wt*ft/8,I+Et*.4,"#333e3760",Math.max(1,V));P(j-ft*.43,I-Et*.34,j+ft*.43,I-Et*.34,"#fff0b655",Math.max(1,V))}else P(j-q*.7,I,j+q*.7,I,"#e1ce8660",Math.max(1,V*1.7)),P(j-q*.7,I+3*V,j-q*.7,I-3*V,"#e1ce8660",Math.max(1,V*1.7))}else if(Q===2)if(O>.57){N(j+q*.15,I+q*.2,q*.9,"#41657555");for(let Ct=0;Ct<3;Ct++){const ft=q*(.95-Ct*.21),Et=I-q*.45*Ct;e.beginPath(),e.moveTo(j,Et-ft*1),e.lineTo(j-ft,Et+ft*.52),e.lineTo(j+ft,Et+ft*.52),e.closePath(),e.fillStyle=Ct===0?"#315b66":"#426f7b",e.fill(),e.beginPath(),e.moveTo(j,Et-ft),e.lineTo(j-ft*.52,Et-.18*ft),e.lineTo(j+ft*.43,Et-.08*ft),e.closePath(),e.fillStyle="#e2f2ef",e.fill()}}else A(j-q*.65,I-q*.35,q*1.24,q*.72,q*.22,"#577d8e"),A(j-q*.73,I-q*.48,q*1.2,q*.6,q*.2,"#e1f0ed");else if(Q===3){const Ct=["#304a69","#454568","#2e5663"],ft=E(U,xt,8)>.5?"#79e8de":"#f7a9c8",Et=q*1.62,Rt=q*1.4,Wt=Ct[Math.floor(E(U,xt,9)*3)];A(j-Et/2+4,I-Rt/2+5,Et,Rt,3,"#0c142761"),A(j-Et/2,I-Rt/2,Et,Rt,3,Wt,"#536b91",1),A(j-Et*.33,I-Rt*.29,Et*.66,Rt*.58,2,"#17283e");for(let le=-1;le<=1;le++)P(j-Et*.26,I+le*Rt*.19,j+Et*.26,I+le*Rt*.19,ft,Math.max(1,V));N(j-Et*.36,I-Rt*.36,Math.max(1,V*1.2),ft)}else E(U,xt,8)>.37?(N(j+q*.2,I+q*.4,q*1.04,"#183b2c72"),N(j,I,q,"#254839"),N(j-q*.18,I-q*.18,q*.83,O>.72?"#5b7e43":"#477049"),N(j-q*.45,I-q*.34,q*.43,O>.72?"#77954e":"#5f8a50"),N(j+q*.35,I+q*.17,q*.38,"#385a3c")):(A(j-q*.64,I-q*.33,q*1.2,q*.7,q*.25,"#223b3066"),A(j-q*.7,I-q*.49,q*1.15,q*.65,q*.25,"#82907b"),P(j-q*.47,I-q*.34,j,I-q*.41,"#a7b49b",1.3*V))}function ct(){const j=Math.floor(-l/(2*h))-2,I=-j,O=Math.floor(i.d-26),V=Math.ceil(i.d+59);e.fillStyle=C(i.d).base,e.fillRect(0,0,l,u);for(let q=Math.floor(O/2)*2;q<=V;q+=2){const[,Ct]=L(0,q),ft=C(q);e.fillStyle=ft.base,e.fillRect(0,Ct-d*2,l,d*2+1),E(q,1)>.5&&(e.fillStyle=ft.stripe,e.fillRect(0,Ct-d*2,l,d*2))}const[Q]=L(-9.4,0),[U]=L(9.4,0),xt=e.createLinearGradient(Q,0,U,0);xt.addColorStop(0,"#968b5c00"),xt.addColorStop(.18,"#7c795233"),xt.addColorStop(.5,"#a797642d"),xt.addColorStop(.82,"#7c795233"),xt.addColorStop(1,"#968b5c00"),e.fillStyle=xt,e.fillRect(Q,0,U-Q,u);for(let q=Math.floor(O/3)*3;q<=V;q+=3)for(let Ct=Math.floor(j/3);Ct<=Math.ceil(I/3);Ct++){const ft=Ct*3+(E(Ct,q,1)-.5)*2.4,Et=q+(E(Ct,q,2)-.5)*2.4,[Rt,Wt]=L(ft,Et);if(Rt<-40||Rt>l+40||Wt<-45||Wt>u+45)continue;const le=E(Ct,q,3),pe=R(h/18,.55,1.6),z=$u(Math.floor(Et/ce)).theme,b=y(Math.floor(Et/ce)),ot=(b==null?void 0:b.risk)&&Math.abs(Et-b.index*ce-b.check)<3;if(Math.abs(ft)>(ot?10.25:8.9)&&le>.41)F(Rt,Wt,le,pe,z,Ct,q);else if(le>.55||Math.abs(ft)>9){const yt=z===2?"#e3f7f4a0":z===3?"#7997c159":le>.82?"#a6af6470":"#20382e6e";P(Rt-2*pe,Wt+2*pe,Rt-3*pe,Wt-1*pe,yt,1.25*pe),P(Rt,Wt+2*pe,Rt+1*pe,Wt-3*pe,yt,1.25*pe),P(Rt+2*pe,Wt+2*pe,Rt+4*pe,Wt-1*pe,yt,1.25*pe)}}}function dt(j,I){if(I.risk)return;const O=I.check+1,V=(Ve(O,-1,I)+Ve(O,1,I))/2,[Q,U]=L(V,j*ce+O),xt=R(h/19,.48,1.6),q=I.stage.theme;if(!(U<-45||U>u+45))if(q===0){const Ct=h*.98;e.beginPath(),e.ellipse(Q,U,Ct*1.5,Ct*.72,-.18,0,Math.PI*2),e.fillStyle="#263f34",e.fill(),e.beginPath(),e.ellipse(Q,U-Ct*.07,Ct*1.36,Ct*.62,-.18,0,Math.PI*2),e.fillStyle="#71978b",e.fill(),P(Q-Ct*.78,U-Ct*.12,Q-Ct*.18,U-Ct*.24,"#b0c7a27a",Math.max(1,h*.07)),N(Q+Ct*.66,U-Ct*.1,Ct*.28,"#b7bd88")}else if(q===1){const Ct=h*2.55,ft=d*2.35;A(Q-Ct/2,U-ft/2,Ct,ft,3,"#343e3c","#9b8f74",1.2),A(Q-Ct*.4,U-ft*.36,Ct*.8,ft*.72,2,"#bd9860");for(let Et=-2;Et<=2;Et++)P(Q+Et*Ct*.15,U-ft*.32,Q+Et*Ct*.15,U+ft*.32,"#6f6650",Math.max(1,xt));P(Q-Ct*.37,U-ft*.33,Q+Ct*.37,U-ft*.33,"#f2dca366",1.2)}else q===2?(F(Q-h*.6,U,.82,xt*.76,q,j,4),F(Q+h*.85,U+d*.51,.45,xt*.74,q,j+1,5)):(F(Q,U,.76,xt*.9,q,j,6),N(Q+h*1.15,U-d*.6,h*.13,"#c8f4db"))}function vt(j,I,O,V){e.save(),e.translate(j,I),e.rotate(O),A(-V*.95,-Math.max(1.3,d*.21),V*1.9,Math.max(2.5,d*.42),1.15,"#342f29"),A(-V*.91,-Math.max(1.3,d*.21),V*1.82,Math.max(1.2,d*.18),1,"#8a7960"),e.restore()}function St(){const j=Math.max(0,Math.floor((i.d-23)/ce)),I=Math.ceil((i.d+58)/ce),O=R(h,.01,35);for(let V=j;V<=I;V++)dt(V,y(V));if(i.d<23){const[V,Q]=L(0,-60),[,U]=L(0,0);P(V,Q,V,U,"#364137",O*2.65)}for(let V=j;V<=I;V++)for(const Q of[-1,1])G(V,Q,0,0,ce,D[y(V).stage.theme].edge,O*2.7);if(i.d<23){const[V,Q]=L(0,-60),[,U]=L(0,0);P(V,Q,V,U,"#695f4b",O*2.28)}for(let V=j;V<=I;V++)for(const Q of[-1,1])G(V,Q,0,0,ce,D[y(V).stage.theme].bed,O*2.25);if(i.d<23){const[,V]=L(0,-60),[,Q]=L(0,0);for(let U=-59;U<0;U+=1.2){const[xt,q]=L(0,U);q>u+15||vt(xt,q,0,O)}for(let U of[-.59,.59]){const[xt]=L(U,0);P(xt,V,xt,Q,"#283a32",Math.max(2.4,O*.21)),P(xt-.55,V,xt-.55,Q,"#c1c6ae",Math.max(1,O*.105))}}for(let V=j;V<=I;V++){const Q=y(V);for(let xt=.35;xt<ce;xt+=1.16)for(let q of[-1,1]){if(q===1&&(xt<=Q.fork||xt>=24.6))continue;const[Ct,ft]=L(Ve(xt,q,Q),V*ce+xt),Et=(Ve(xt+.16,q,Q)-Ve(xt-.16,q,Q))*h;ft<-20||ft>u+20||vt(Ct,ft,Math.atan2(Et,.32*d),O)}for(const xt of[-1,1])for(let q of[-.59,.59])G(V,xt,q,0,ce,"#2d3a31",Math.max(2.4,O*.22)),G(V,xt,q-.035,0,ce,D[Q.stage.theme].rail,Math.max(1.1,O*.105));const U=V===i.target?i.selection:i.locks[V];if(U&&V>=i.lastPass){const xt=V===i.target;G(V,U,0,Q.fork+.3,Q.check+2.6,xt?"#f9cc64":"#e1b65d68",Math.max(1.5,O*.15),[Math.max(3,d*.65),Math.max(3,d*.72)])}}for(let V=j;V<=I;V++)Ht(V)}function K(j,I,O,V,Q){const[U,xt]=L(V,Q),q=R(h*.62,5,18),Ct=.6+.4*Math.sin(_*5+j);let ft=U+I*h*1.18;P(ft,xt,ft,xt+q*1.5,"#203d30",Math.max(2,q*.22)),P(U+I*h*.72,xt+q*1.12,ft,xt+q*1.12,"#9d976e",Math.max(2,q*.15)),A(ft-q*.73,xt-q*1.15,q*1.46,q*1.75,q*.3,"#1a3029","#a9b294",Math.max(1,q*.09)),N(ft,xt-q*.25,q*.55,O?"#b0f4a2":"#ff7964",O?"#76b57c":"#a74638",Math.max(1,q*.07)),e.save(),e.globalAlpha=Ct*.27,N(ft,xt-q*.25,q*.78,O?"#b0f4a2":"#fa6d58"),e.restore();const Et=q*.24,Rt=xt-q*.25;O?(P(ft-Et,Rt,ft-Et*.25,Rt+Et*.8,"#224632",Math.max(1.3,q*.13)),P(ft-Et*.25,Rt+Et*.8,ft+Et,Rt-Et,"#224632",Math.max(1.3,q*.13))):(P(ft-Et,Rt-Et,ft+Et,Rt+Et,"#772b25",Math.max(1.3,q*.13)),P(ft+Et,Rt-Et,ft-Et,Rt+Et,"#772b25",Math.max(1.3,q*.13)))}function ut(j,I,O,V,Q,U=!1,xt=!1){e.save(),e.translate(j,I),e.rotate(Q),A(-O*.53+2,-V*.46+3,O*1.13,V,Math.min(O,V)*.18,"#10281e91");for(let q of[-1,1])for(let Ct of[-.31,.24])A(q*O*.5-O*.12,V*Ct,O*.24,V*.21,O*.08,"#172b24","#a0a58d",.7);if(xt){A(-O*.45,-V*.47,O*.9,V*.94,O*.12,"#98703d","#f3c779",1.2),A(-O*.33,-V*.37,O*.66,V*.74,O*.08,"#634c32");for(let q of[-.21,0,.21])P(-O*.3,V*q,O*.3,V*q,"#b99157",Math.max(1,O*.06))}else{A(-O*.47,-V*.49,O*.94,V*.98,O*.16,U?"#a04f40":"#b87920","#2a3d2a",1.5),A(-O*.42,-V*.48,O*.84,V*.87,O*.15,U?"#ed7a56":"#f4c24f",U?"#f9b082":"#fff09d",Math.max(1,O*.065)),A(-O*.31,V*.05,O*.62,V*.31,O*.07,U?"#874638":"#b46e32"),A(-O*.31,-V*.27,O*.62,V*.2,O*.075,"#345b54","#ebefbd",Math.max(.9,O*.048)),A(-O*.23,-V*.25,O*.34,V*.11,O*.05,"#a9d9bd"),N(0,V*.14,O*.19,U?"#6d372c":"#5b6340","#e3d4a4",Math.max(.8,O*.04)),P(-O*.28,-V*.4,O*.28,-V*.4,U?"#eedba7":"#fff0b2",Math.max(1.4,O*.1));for(const q of[-1,1])N(q*O*.26,-V*.39,O*.085,"#fffac5");P(-O*.33,V*.37,O*.33,V*.37,"#374a32",Math.max(1.2,O*.065))}e.restore()}function tt(j,I){const O=um(i,I);if(O)for(let V=0;V<=O.cars;V++){const Q=O.d+V*3.2,U=ss(i,I,Q),[xt,q]=L(U.x,Q);if(q<-75||q>u+75)continue;const Ct=(ss(i,I,Q+.12).x-ss(i,I,Q-.12).x)*h;ut(xt,q,Math.max(12,h*1.5),Math.max(20,d*3.3),Math.PI+Math.atan2(Ct,.24*d),!0,V>0)}}function rt(j,I,O,V){N(j,I,V*1.4,"#f5cf6933"),e.save(),e.translate(j,I),e.rotate(Math.PI/4),A(-V*.65,-V*.65,V*1.3,V*1.3,V*.22,"#f7ce66","#fff0b7",1.4),e.restore(),k(O,j,I,Math.max(9,V*.88),"#523d25")}function wt(j,I){const O=I.risk;if(!O)return;const V=Ve(I.check,O,I),Q=j*ce+I.check,[U,xt]=L(V,Q),q=R(h,5,35),[Ct]=L(V-4.9,Q),[ft]=L(V+4.9,Q),Et=q*.83;P(Ct,xt,ft,xt,"#27353a",Et*1.3);for(let le=Ct+q*.3;le<ft;le+=q*.63)P(le,xt-Et*.46,le,xt+Et*.46,"#897b6c",Math.max(1.3,q*.1));for(let le of[-.29,.29])P(Ct,xt+le*Et,ft,xt+le*Et,"#bec7b4",Math.max(1,q*.08));A(U-q*.98,xt-Et*.72,q*1.96,Et*1.44,1.5,"#5a5d50","#dcbd77",1);for(let le=-2;le<=2;le++)P(U+le*q*.38-2,xt-Et*.48,U+le*q*.38+2,xt-Et*.22,"#efcd83",Math.max(1,q*.055));const Rt=xo(I,i.time),Wt=Math.sin(Rt.phase*Math.PI*2)>0?-Math.PI/2:Math.PI/2;ut(U+Rt.position*h,xt,Math.max(11,h*.93),Math.max(15,h*2.4),Wt,!0)}function At(j,I){const O=I.risk,V=I.fork+(I.check-I.fork)*.61,[Q,U]=L(Ve(V,O,I),j*ce+V),xt=R(h*.9,10,24),q=R(Q+O*h*1.42,xt+3,l-xt-3),Ct=Math.max(0,(j*ce+I.check-i.d)/i.speed),ft=xo(I,i.time+Ct),Et=xo(I,i.time);P(q,U,q,U+xt*1.6,"#283c32",Math.max(2,xt*.18)),P(Q+O*h*.67,U+xt*.9,q,U+xt*.9,"#c6a76b",Math.max(1.2,xt*.13)),N(q,U,xt*1.07,"#202c2b","#f5cb71",Math.max(1.2,xt*.12));for(let z=0;z<48;z++){const b=z/48*2*Math.PI-Math.PI/2,ot=(z+1)/48*2*Math.PI-Math.PI/2;e.beginPath(),e.arc(q,U,xt*.83,b,ot+.015),e.strokeStyle=Math.abs(3.75*Math.cos((z+.5)/48*2*Math.PI))<=1.9?"#f27867":"#a5e6a1",e.lineWidth=Math.max(2,xt*.23),e.stroke()}const Rt=ft.phase*Math.PI*2-Math.PI/2;P(q,U,q+Math.cos(Rt)*xt*.68,U+Math.sin(Rt)*xt*.68,"#fff4d4",Math.max(1.5,xt*.15)),N(q,U,xt*.14,"#fff1c4");const Wt=U-xt*1.6,le=Math.max(27,xt*2.1),pe=Math.max(14,xt*.82);A(q-le/2,Wt-pe/2,le,pe,4,"#eec262","#fff0bd",.8),k("+4",q,Wt,Math.max(10,xt*.65),"#333421"),N(q,U+xt*1.37,Math.max(2.5,xt*.2),Et.blocked?"#ff7964":"#b0f4a2","#1e342c",.7)}function Ht(j){const I=y(j);if(I){I.risk&&wt(j,I);for(const O of[-1,1]){if(I.risk===O){At(j,I);continue}const V=I.fork+(I.check-I.fork)*.61;K(j,O,I.hazard!==O,Ve(V,O,I),j*ce+V)}if(tt(j,I),I.cargo&&i.lastPass<j){const[O,V]=L(Ve(I.check,I.cargo,I),j*ce+I.check);rt(O,V,"+2",R(h*.55,6,18))}if(j===i.target){const[O,V]=L(0,j*ce+I.fork),Q=R(h*.64,6,18);N(O,V,Q*1.35,"#eac05a33","#f5d678",Math.max(1.1,Q*.12)),N(O,V,Q*.75,"#f7cb65","#fff2c5",1.2),P(O-Q*.26*i.selection,V+Q*.3,O+Q*.36*i.selection,V-Q*.32,"#344331",Math.max(2,Q*.22)),N(O-Q*.26*i.selection,V+Q*.3,Q*.14,"#344331");let U=i.selection,xt=I.fork+(I.peak-I.fork)*.55;const[q,Ct]=L(Ve(xt,U,I),j*ce+xt),ft=R(h*.48,4,10);e.beginPath(),e.moveTo(q+U*ft,Ct-ft),e.lineTo(q-U*ft,Ct-ft*.2),e.lineTo(q+U*ft*.12,Ct+ft),e.closePath(),e.fillStyle="#ffd36c",e.fill()}}}function $t(j,I,O,V){for(let Q=0;Q<O;Q++){const U=E(Q,_*100,V==="crash"?2:1)*Math.PI*2,xt=15+E(Q,_,5)*55;g.push({x:j,z:I,vx:Math.cos(U)*xt,vy:Math.sin(U)*xt,dx:0,dy:0,age:0,lifetime:.35+E(Q,_,8)*.55,r:1.5+E(Q,_,9)*3.5,c:V==="crash"?["#ff7863","#f4c968","#394b36"][Q%3]:["#fff8c6","#f6d36c","#b3f1a2"][Q%3]})}}function X(j){for(const I of g){I.age+=j,I.dx+=I.vx*j,I.dy+=I.vy*j,I.vy+=24*j;const[O,V]=L(I.x,I.z);e.globalAlpha=Math.max(0,1-I.age/I.lifetime),N(O+I.dx,V+I.dy,I.r,I.c)}e.globalAlpha=1,g=g.filter(I=>I.age<I.lifetime)}function Y(){function j(q){return Math.atan2((ia(i,q+.1)-ia(i,q-.1))*h,.2*d)}const I=Math.max(12,h*1.5),O=Math.max(20,d*3.3),[V,Q]=L(ia(i,i.d-3.65),i.d-3.65),[U,xt]=L(ia(i),i.d);if(P(U,xt,V,Q,"#283d2c",Math.max(2,h*.15)),ut(V,Q,I*.92,O*.79,j(i.d-3.65),!1,!0),!i.dead&&r!=="paused"){const q=_*2.3%1;N(U+Math.sin(_*3)*2,xt+O*.27+q*14,I*.12*(1+q),"rgba(225,232,194,"+(1-q)*.28+")")}ut(U,xt,I,O,j(i.d),!1)}function gt(j){if(l<2||u<2)return;if(x.size>32){const O=Math.floor(i.d/ce);for(const V of x.keys())V<O-4&&x.delete(V)}e.setTransform(m,0,0,m,0,0),ct(),St(),Y(),X(j);const I=e.createRadialGradient(l/2,u*.5,u*.12,l/2,u*.5,Math.max(l,u)*.69);I.addColorStop(.3,"#0c261d00"),I.addColorStop(1,"#0b241e63"),e.fillStyle=I,e.fillRect(0,0,l,u)}function pt(j,I,O,V){i.seed!==j.seed&&(x.clear(),g=[]),i=j,r=I,_=O,gt(V)}return{draw:pt,burst(j,I,O,V,Q){_=Q,$t(j,I,O,V)},reset(){x.clear(),g=[]},dispose(){S.disconnect(),window.removeEventListener("resize",M)}}}function O1(o=!0){let e=o,i=null;function r(){if(e)try{i??(i=new(window.AudioContext||window.webkitAudioContext)),i.state==="suspended"&&i.resume().catch(()=>{})}catch{}}function l(h,d="sine",p=.065){if(!(!e||!i||i.state!=="running"))for(const[m,_,g]of h){const x=i.createOscillator(),y=i.createGain(),E=i.currentTime+_;x.type=d,x.frequency.setValueAtTime(m,E),y.gain.setValueAtTime(1e-4,E),y.gain.exponentialRampToValueAtTime(p,E+.012),y.gain.exponentialRampToValueAtTime(1e-4,E+g),x.connect(y),y.connect(i.destination),x.start(E),x.stop(E+g+.02)}}function u(h){h==="horn"&&l([[176,0,.18],[235,.04,.18]],"triangle",.05),h==="switch"&&l([[420,0,.055],[570,.035,.055]],"triangle",.042),h==="clear"&&l([[630,0,.1],[820,.075,.11]],"sine",.052),h==="stage"&&l([[392,0,.15],[523,.1,.13],[659,.2,.14],[784,.3,.25]],"triangle",.055),h==="risk"&&l([[440,0,.07],[660,.055,.09],[880,.13,.17]],"triangle",.06),h==="record"&&l([[523,0,.1],[659,.1,.12],[784,.2,.22]],"triangle"),h==="crash"&&l([[150,0,.22],[87,.07,.24]],"triangle",.1)}return{unlock:r,play:u,setEnabled(h){e=h},dispose(){i&&i.state!=="closed"&&i.close().catch(()=>{})}}}const gu=(o,e)=>{try{return localStorage.getItem(o)??e}catch{return e}},_u=(o,e)=>{try{localStorage.setItem(o,String(e))}catch{}},z1=(o,e,i)=>Math.max(e,Math.min(o,i)),P1={mode:"ready",score:0,best:0,stage:1,stageName:"Forest",pace:"1.0×",progress:0,nextSide:"LEFT",kind:"clear",sound:!0,tutorial:!1,riskHint:!1,feedback:"",record:!1,reason:"",risky:0};function I1(o,e,{rendererFactory:i=Kx}={}){let r=Math.max(0,Number(gu("switchyard-rail-best",0))||0),l=gu("switchyard-sound","on")!=="off",u=gu("switchyard-learned","no")==="yes",h=gu("switchyard-timing-learned","no")==="yes",d=Yu(1),p="ready",m=0,_=0,g=!1,x=0,y=0,E=1,R="",M=0,S=0,L=!1,N=0,A=-1;const P=i(o),k=O1(l),B=At=>k.play(At);function G(){if(L)return;const At=jn(d.seed,d.target),Ht=d.selection,$t=At.risk===Ht?"timed":At.hazard===Ht?"blocked":"clear",X=(Ht<0?"LEFT":"RIGHT")+($t==="timed"?" · TIMED +4":$t==="blocked"?" · ONCOMING":At.cargo===Ht?" · CARGO +2":" · CLEAR"),Y=w1(d.speed);e({mode:p,score:d.score,best:r,stage:d.stage+1,stageName:Ol[d.stage%Ol.length],pace:Y.label,progress:Y.progress,nextSide:X,kind:$t,sound:l,tutorial:p==="running"&&!u,riskHint:p==="running"&&!!At.risk&&u&&!h,feedback:R,record:g,reason:d.reason,risky:d.risky})}function D(At){p=At,G()}function C(At){R=At,x=_+1.35}function F(){k.unlock(),d=Yu(E++),P.reset(),g=!1,N=0,A=-1,x=0,R="",m=performance.now(),D("running"),B("switch")}function ct(){d=Yu(E),P.reset(),R="",x=0,D("ready")}function dt(){k.unlock(),p==="ready"?F():p==="running"?(U1(d),u||(u=!0,_u("switchyard-learned","yes")),G()):p==="over"&&_-y>.28&&F()}function vt(){p==="running"?(R="",D("paused")):p==="paused"&&(k.unlock(),m=performance.now(),D("running"))}function St(){l=!l,_u("switchyard-sound",l?"on":"off"),k.setEnabled(l),l&&(k.unlock(),B("switch")),G()}function K(At,Ht){P.burst(ia(d),d.d,At,Ht,_)}function ut(){for(const At of d.events){if(At.type==="switch"&&B("switch"),At.type==="lock"&&jn(d.seed,At.index).risk&&!h&&(h=!0,_u("switchyard-timing-learned","yes")),At.type==="clear"){K(At.timed?20:10,At.bonus?"cargo":"clear");const Ht=d.score>r;if(Ht&&(r=d.score,_u("switchyard-rail-best",r)),At.near){C("+3 · CLOSE SWITCH"),B("risk");const $t=jn(d.seed,d.target);d.target*ce+$t.fork-d.d>d.speed*1.5&&(N=_+.45)}else At.timed?(C("+4 · TIMED CROSSING"),B("risk")):At.bonus?(C("+3 · BONUS CARGO"),B("clear")):Ht&&!g?(C("NEW BEST!"),B("record")):B("clear");Ht&&(g=!0)}At.type==="stage"&&(C("STAGE "+(At.level+1)+" · "+At.name.toUpperCase()),K(22,"cargo"),B("stage")),At.type==="crash"&&(B("crash"),K(26,"crash"),p="crashing",y=_+.48)}d.events.length=0,G()}function tt(At){if(L)return;_=At/1e3;const Ht=m?z1((At-m)/1e3,0,.07):0;if(m=At,p==="running"){L1(d,Ht*(_<N?.65:1));const $t=jn(d.seed,d.target);$t.hazard&&$t.index!==A&&$t.index*ce+$t.fork-d.d<Math.max(15,d.speed*1.5)&&(A=$t.index,B("horn")),d.events.length&&ut(),_>=M&&(G(),M=_+.16)}p==="crashing"&&_>=y&&(y=_,D("over")),x&&_>x&&(R="",x=0,G()),P.draw(d,p,_,p==="paused"?0:Ht),S=requestAnimationFrame(tt)}function rt(At){var Ht,$t,X,Y,gt;if(!(At.repeat||((Ht=At.target)==null?void 0:Ht.id)==="sound"||(X=($t=At.target)==null?void 0:$t.classList)!=null&&X.contains("camera-button")||(gt=(Y=At.target)==null?void 0:Y.classList)!=null&&gt.contains("camera-setting")))if(["Space","ArrowLeft","ArrowRight"].includes(At.code)){if(At.preventDefault(),p==="paused"){vt();return}if(p==="running"&&At.code!=="Space"){const pt=At.code==="ArrowLeft"?-1:1;d.selection!==pt&&dt()}else dt()}else(At.code==="Escape"||At.code==="KeyP")&&(At.preventDefault(),vt())}function wt(){document.hidden&&p==="running"&&vt()}return document.addEventListener("keydown",rt),document.addEventListener("visibilitychange",wt),G(),S=requestAnimationFrame(tt),{start:F,menu:ct,action:dt,pause:vt,toggleSound:St,dispose(){L=!0,cancelAnimationFrame(S),document.removeEventListener("keydown",rt),document.removeEventListener("visibilitychange",wt),P.dispose(),k.dispose()}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const fm="179",B1=0,qv=1,F1=2,Qx=1,H1=2,Da=3,vr=0,ei=1,Ua=2,mr=0,So=1,Wv=2,jv=3,Zv=4,G1=5,ts=100,V1=101,k1=102,X1=103,Y1=104,q1=200,W1=201,j1=202,Z1=203,Mp=204,Ep=205,K1=206,Q1=207,J1=208,$1=209,tE=210,eE=211,nE=212,iE=213,aE=214,Tp=0,bp=1,Ap=2,Eo=3,Rp=4,Cp=5,wp=6,Dp=7,Jx=0,rE=1,sE=2,gr=0,oE=1,lE=2,cE=3,$x=4,uE=5,fE=6,hE=7,tS=300,To=301,bo=302,Up=303,Np=304,sf=306,Lp=1e3,ns=1001,Op=1002,di=1003,dE=1004,vu=1005,aa=1006,Vd=1007,is=1008,oa=1009,eS=1010,nS=1011,Bl=1012,hm=1013,os=1014,ra=1015,Xl=1016,dm=1017,pm=1018,Fl=1020,iS=35902,aS=1021,rS=1022,ki=1023,Hl=1026,Gl=1027,mm=1028,gm=1029,sS=1030,_m=1031,vm=1033,qu=33776,Wu=33777,ju=33778,Zu=33779,zp=35840,Pp=35841,Ip=35842,Bp=35843,Fp=36196,Hp=37492,Gp=37496,Vp=37808,kp=37809,Xp=37810,Yp=37811,qp=37812,Wp=37813,jp=37814,Zp=37815,Kp=37816,Qp=37817,Jp=37818,$p=37819,tm=37820,em=37821,Ku=36492,nm=36494,im=36495,oS=36283,am=36284,rm=36285,sm=36286,pE=3200,mE=3201,lS=0,gE=1,pr="",ti="srgb",Ao="srgb-linear",ef="linear",Ze="srgb",Qs=7680,Kv=519,_E=512,vE=513,xE=514,cS=515,SE=516,yE=517,ME=518,EE=519,om=35044,Qv="300 es",sa=2e3,nf=2001;class Co{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const l=r[e];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let u=0,h=l.length;u<h;u++)l[u].call(this,e);e.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Jv=1234567;const Pl=Math.PI/180,Vl=180/Math.PI;function Na(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(In[o&255]+In[o>>8&255]+In[o>>16&255]+In[o>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[i&63|128]+In[i>>8&255]+"-"+In[i>>16&255]+In[i>>24&255]+In[r&255]+In[r>>8&255]+In[r>>16&255]+In[r>>24&255]).toLowerCase()}function De(o,e,i){return Math.max(e,Math.min(i,o))}function xm(o,e){return(o%e+e)%e}function TE(o,e,i,r,l){return r+(o-e)*(l-r)/(i-e)}function bE(o,e,i){return o!==e?(i-o)/(e-o):0}function Il(o,e,i){return(1-i)*o+i*e}function AE(o,e,i,r){return Il(o,e,1-Math.exp(-i*r))}function RE(o,e=1){return e-Math.abs(xm(o,e*2)-e)}function CE(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function wE(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function DE(o,e){return o+Math.floor(Math.random()*(e-o+1))}function UE(o,e){return o+Math.random()*(e-o)}function NE(o){return o*(.5-Math.random())}function LE(o){o!==void 0&&(Jv=o);let e=Jv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function OE(o){return o*Pl}function zE(o){return o*Vl}function PE(o){return(o&o-1)===0&&o!==0}function IE(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function BE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function FE(o,e,i,r,l){const u=Math.cos,h=Math.sin,d=u(i/2),p=h(i/2),m=u((e+r)/2),_=h((e+r)/2),g=u((e-r)/2),x=h((e-r)/2),y=u((r-e)/2),E=h((r-e)/2);switch(l){case"XYX":o.set(d*_,p*g,p*x,d*m);break;case"YZY":o.set(p*x,d*_,p*g,d*m);break;case"ZXZ":o.set(p*g,p*x,d*_,d*m);break;case"XZX":o.set(d*_,p*E,p*y,d*m);break;case"YXY":o.set(p*y,d*_,p*E,d*m);break;case"ZYZ":o.set(p*E,p*y,d*_,d*m);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function Gi(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function qe(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const HE={DEG2RAD:Pl,RAD2DEG:Vl,generateUUID:Na,clamp:De,euclideanModulo:xm,mapLinear:TE,inverseLerp:bE,lerp:Il,damp:AE,pingpong:RE,smoothstep:CE,smootherstep:wE,randInt:DE,randFloat:UE,randFloatSpread:NE,seededRandom:LE,degToRad:OE,radToDeg:zE,isPowerOfTwo:PE,ceilPowerOfTwo:IE,floorPowerOfTwo:BE,setQuaternionFromProperEuler:FE,normalize:qe,denormalize:Gi};class _e{constructor(e=0,i=0){_e.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=De(this.x,e.x,i.x),this.y=De(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=De(this.x,e,i),this.y=De(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(De(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(De(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),u=this.x-e.x,h=this.y-e.y;return this.x=u*r-h*l+e.x,this.y=u*l+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Yl{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,u,h,d){let p=r[l+0],m=r[l+1],_=r[l+2],g=r[l+3];const x=u[h+0],y=u[h+1],E=u[h+2],R=u[h+3];if(d===0){e[i+0]=p,e[i+1]=m,e[i+2]=_,e[i+3]=g;return}if(d===1){e[i+0]=x,e[i+1]=y,e[i+2]=E,e[i+3]=R;return}if(g!==R||p!==x||m!==y||_!==E){let M=1-d;const S=p*x+m*y+_*E+g*R,L=S>=0?1:-1,N=1-S*S;if(N>Number.EPSILON){const P=Math.sqrt(N),k=Math.atan2(P,S*L);M=Math.sin(M*k)/P,d=Math.sin(d*k)/P}const A=d*L;if(p=p*M+x*A,m=m*M+y*A,_=_*M+E*A,g=g*M+R*A,M===1-d){const P=1/Math.sqrt(p*p+m*m+_*_+g*g);p*=P,m*=P,_*=P,g*=P}}e[i]=p,e[i+1]=m,e[i+2]=_,e[i+3]=g}static multiplyQuaternionsFlat(e,i,r,l,u,h){const d=r[l],p=r[l+1],m=r[l+2],_=r[l+3],g=u[h],x=u[h+1],y=u[h+2],E=u[h+3];return e[i]=d*E+_*g+p*y-m*x,e[i+1]=p*E+_*x+m*g-d*y,e[i+2]=m*E+_*y+d*x-p*g,e[i+3]=_*E-d*g-p*x-m*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,u=e._z,h=e._order,d=Math.cos,p=Math.sin,m=d(r/2),_=d(l/2),g=d(u/2),x=p(r/2),y=p(l/2),E=p(u/2);switch(h){case"XYZ":this._x=x*_*g+m*y*E,this._y=m*y*g-x*_*E,this._z=m*_*E+x*y*g,this._w=m*_*g-x*y*E;break;case"YXZ":this._x=x*_*g+m*y*E,this._y=m*y*g-x*_*E,this._z=m*_*E-x*y*g,this._w=m*_*g+x*y*E;break;case"ZXY":this._x=x*_*g-m*y*E,this._y=m*y*g+x*_*E,this._z=m*_*E+x*y*g,this._w=m*_*g-x*y*E;break;case"ZYX":this._x=x*_*g-m*y*E,this._y=m*y*g+x*_*E,this._z=m*_*E-x*y*g,this._w=m*_*g+x*y*E;break;case"YZX":this._x=x*_*g+m*y*E,this._y=m*y*g+x*_*E,this._z=m*_*E-x*y*g,this._w=m*_*g-x*y*E;break;case"XZY":this._x=x*_*g-m*y*E,this._y=m*y*g-x*_*E,this._z=m*_*E+x*y*g,this._w=m*_*g+x*y*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],u=i[8],h=i[1],d=i[5],p=i[9],m=i[2],_=i[6],g=i[10],x=r+d+g;if(x>0){const y=.5/Math.sqrt(x+1);this._w=.25/y,this._x=(_-p)*y,this._y=(u-m)*y,this._z=(h-l)*y}else if(r>d&&r>g){const y=2*Math.sqrt(1+r-d-g);this._w=(_-p)/y,this._x=.25*y,this._y=(l+h)/y,this._z=(u+m)/y}else if(d>g){const y=2*Math.sqrt(1+d-r-g);this._w=(u-m)/y,this._x=(l+h)/y,this._y=.25*y,this._z=(p+_)/y}else{const y=2*Math.sqrt(1+g-r-d);this._w=(h-l)/y,this._x=(u+m)/y,this._y=(p+_)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(De(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,u=e._z,h=e._w,d=i._x,p=i._y,m=i._z,_=i._w;return this._x=r*_+h*d+l*m-u*p,this._y=l*_+h*p+u*d-r*m,this._z=u*_+h*m+r*p-l*d,this._w=h*_-r*d-l*p-u*m,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const r=this._x,l=this._y,u=this._z,h=this._w;let d=h*e._w+r*e._x+l*e._y+u*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=r,this._y=l,this._z=u,this;const p=1-d*d;if(p<=Number.EPSILON){const y=1-i;return this._w=y*h+i*this._w,this._x=y*r+i*this._x,this._y=y*l+i*this._y,this._z=y*u+i*this._z,this.normalize(),this}const m=Math.sqrt(p),_=Math.atan2(m,d),g=Math.sin((1-i)*_)/m,x=Math.sin(i*_)/m;return this._w=h*g+this._w*x,this._x=r*g+this._x*x,this._y=l*g+this._y*x,this._z=u*g+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),u=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(i),u*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class st{constructor(e=0,i=0,r=0){st.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion($v.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion($v.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[3]*r+u[6]*l,this.y=u[1]*i+u[4]*r+u[7]*l,this.z=u[2]*i+u[5]*r+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,u=e.elements,h=1/(u[3]*i+u[7]*r+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*r+u[8]*l+u[12])*h,this.y=(u[1]*i+u[5]*r+u[9]*l+u[13])*h,this.z=(u[2]*i+u[6]*r+u[10]*l+u[14])*h,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,u=e.x,h=e.y,d=e.z,p=e.w,m=2*(h*l-d*r),_=2*(d*i-u*l),g=2*(u*r-h*i);return this.x=i+p*m+h*g-d*_,this.y=r+p*_+d*m-u*g,this.z=l+p*g+u*_-h*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[4]*r+u[8]*l,this.y=u[1]*i+u[5]*r+u[9]*l,this.z=u[2]*i+u[6]*r+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=De(this.x,e.x,i.x),this.y=De(this.y,e.y,i.y),this.z=De(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=De(this.x,e,i),this.y=De(this.y,e,i),this.z=De(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(De(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,u=e.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-u*d,this.y=u*h-r*p,this.z=r*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return kd.copy(this).projectOnVector(e),this.sub(kd)}reflect(e){return this.sub(kd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(De(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const kd=new st,$v=new Yl;class Se{constructor(e,i,r,l,u,h,d,p,m){Se.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,u,h,d,p,m)}set(e,i,r,l,u,h,d,p,m){const _=this.elements;return _[0]=e,_[1]=l,_[2]=d,_[3]=i,_[4]=u,_[5]=p,_[6]=r,_[7]=h,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,u=this.elements,h=r[0],d=r[3],p=r[6],m=r[1],_=r[4],g=r[7],x=r[2],y=r[5],E=r[8],R=l[0],M=l[3],S=l[6],L=l[1],N=l[4],A=l[7],P=l[2],k=l[5],B=l[8];return u[0]=h*R+d*L+p*P,u[3]=h*M+d*N+p*k,u[6]=h*S+d*A+p*B,u[1]=m*R+_*L+g*P,u[4]=m*M+_*N+g*k,u[7]=m*S+_*A+g*B,u[2]=x*R+y*L+E*P,u[5]=x*M+y*N+E*k,u[8]=x*S+y*A+E*B,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],u=e[3],h=e[4],d=e[5],p=e[6],m=e[7],_=e[8];return i*h*_-i*d*m-r*u*_+r*d*p+l*u*m-l*h*p}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],u=e[3],h=e[4],d=e[5],p=e[6],m=e[7],_=e[8],g=_*h-d*m,x=d*p-_*u,y=m*u-h*p,E=i*g+r*x+l*y;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/E;return e[0]=g*R,e[1]=(l*m-_*r)*R,e[2]=(d*r-l*h)*R,e[3]=x*R,e[4]=(_*i-l*p)*R,e[5]=(l*u-d*i)*R,e[6]=y*R,e[7]=(r*p-m*i)*R,e[8]=(h*i-r*u)*R,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,u,h,d){const p=Math.cos(u),m=Math.sin(u);return this.set(r*p,r*m,-r*(p*h+m*d)+h+e,-l*m,l*p,-l*(-m*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Xd.makeScale(e,i)),this}rotate(e){return this.premultiply(Xd.makeRotation(-e)),this}translate(e,i){return this.premultiply(Xd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Xd=new Se;function uS(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function af(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function GE(){const o=af("canvas");return o.style.display="block",o}const tx={};function yo(o){o in tx||(tx[o]=!0,console.warn(o))}function VE(o,e,i){return new Promise(function(r,l){function u(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:r()}}setTimeout(u,i)})}const ex=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nx=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kE(){const o={enabled:!0,workingColorSpace:Ao,spaces:{},convert:function(l,u,h){return this.enabled===!1||u===h||!u||!h||(this.spaces[u].transfer===Ze&&(l.r=La(l.r),l.g=La(l.g),l.b=La(l.b)),this.spaces[u].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Ze&&(l.r=Mo(l.r),l.g=Mo(l.g),l.b=Mo(l.b))),l},workingToColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},colorSpaceToWorking:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===pr?ef:this.spaces[l].transfer},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,h){return l.copy(this.spaces[u].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,u){return yo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,u)},toWorkingColorSpace:function(l,u){return yo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,u)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[Ao]:{primaries:e,whitePoint:r,transfer:ef,toXYZ:ex,fromXYZ:nx,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:ti},outputColorSpaceConfig:{drawingBufferColorSpace:ti}},[ti]:{primaries:e,whitePoint:r,transfer:Ze,toXYZ:ex,fromXYZ:nx,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:ti}}}),o}const Pe=kE();function La(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Mo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Js;class XE{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Js===void 0&&(Js=af("canvas")),Js.width=e.width,Js.height=e.height;const l=Js.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),r=Js}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=af("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),u=l.data;for(let h=0;h<u.length;h++)u[h]=La(u[h]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(La(i[r]/255)*255):i[r]=La(i[r]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let YE=0;class Sm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:YE++}),this.uuid=Na(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?u.push(Yd(l[h].image)):u.push(Yd(l[h]))}else u=Yd(l);r.url=u}return i||(e.images[this.uuid]=r),r}}function Yd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?XE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let qE=0;const qd=new st;class Hn extends Co{constructor(e=Hn.DEFAULT_IMAGE,i=Hn.DEFAULT_MAPPING,r=ns,l=ns,u=aa,h=is,d=ki,p=oa,m=Hn.DEFAULT_ANISOTROPY,_=pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qE++}),this.uuid=Na(),this.name="",this.source=new Sm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=u,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(qd).x}get height(){return this.source.getSize(qd).y}get depth(){return this.source.getSize(qd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}l&&r&&l.isVector2&&r.isVector2||l&&r&&l.isVector3&&r.isVector3||l&&r&&l.isMatrix3&&r.isMatrix3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lp:e.x=e.x-Math.floor(e.x);break;case ns:e.x=e.x<0?0:1;break;case Op:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lp:e.y=e.y-Math.floor(e.y);break;case ns:e.y=e.y<0?0:1;break;case Op:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=tS;Hn.DEFAULT_ANISOTROPY=1;class cn{constructor(e=0,i=0,r=0,l=1){cn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,u=this.w,h=e.elements;return this.x=h[0]*i+h[4]*r+h[8]*l+h[12]*u,this.y=h[1]*i+h[5]*r+h[9]*l+h[13]*u,this.z=h[2]*i+h[6]*r+h[10]*l+h[14]*u,this.w=h[3]*i+h[7]*r+h[11]*l+h[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,u;const p=e.elements,m=p[0],_=p[4],g=p[8],x=p[1],y=p[5],E=p[9],R=p[2],M=p[6],S=p[10];if(Math.abs(_-x)<.01&&Math.abs(g-R)<.01&&Math.abs(E-M)<.01){if(Math.abs(_+x)<.1&&Math.abs(g+R)<.1&&Math.abs(E+M)<.1&&Math.abs(m+y+S-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const N=(m+1)/2,A=(y+1)/2,P=(S+1)/2,k=(_+x)/4,B=(g+R)/4,G=(E+M)/4;return N>A&&N>P?N<.01?(r=0,l=.707106781,u=.707106781):(r=Math.sqrt(N),l=k/r,u=B/r):A>P?A<.01?(r=.707106781,l=0,u=.707106781):(l=Math.sqrt(A),r=k/l,u=G/l):P<.01?(r=.707106781,l=.707106781,u=0):(u=Math.sqrt(P),r=B/u,l=G/u),this.set(r,l,u,i),this}let L=Math.sqrt((M-E)*(M-E)+(g-R)*(g-R)+(x-_)*(x-_));return Math.abs(L)<.001&&(L=1),this.x=(M-E)/L,this.y=(g-R)/L,this.z=(x-_)/L,this.w=Math.acos((m+y+S-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=De(this.x,e.x,i.x),this.y=De(this.y,e.y,i.y),this.z=De(this.z,e.z,i.z),this.w=De(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=De(this.x,e,i),this.y=De(this.y,e,i),this.z=De(this.z,e,i),this.w=De(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(De(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class WE extends Co{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:aa,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new cn(0,0,e,i),this.scissorTest=!1,this.viewport=new cn(0,0,e,i);const l={width:e,height:i,depth:r.depth},u=new Hn(l);this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=u.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const i={minFilter:aa,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r,this.textures[l].isArrayTexture=this.textures[l].image.depth>1;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Sm(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ls extends WE{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class fS extends Hn{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=di,this.minFilter=di,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class jE extends Hn{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=di,this.minFilter=di,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cs{constructor(e=new st(1/0,1/0,1/0),i=new st(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Bi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Bi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Bi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const u=r.getAttribute("position");if(i===!0&&u!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=u.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Bi):Bi.fromBufferAttribute(u,h),Bi.applyMatrix4(e.matrixWorld),this.expandByPoint(Bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xu.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),xu.copy(r.boundingBox)),xu.applyMatrix4(e.matrixWorld),this.union(xu)}const l=e.children;for(let u=0,h=l.length;u<h;u++)this.expandByObject(l[u],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bi),Bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Tl),Su.subVectors(this.max,Tl),$s.subVectors(e.a,Tl),to.subVectors(e.b,Tl),eo.subVectors(e.c,Tl),lr.subVectors(to,$s),cr.subVectors(eo,to),qr.subVectors($s,eo);let i=[0,-lr.z,lr.y,0,-cr.z,cr.y,0,-qr.z,qr.y,lr.z,0,-lr.x,cr.z,0,-cr.x,qr.z,0,-qr.x,-lr.y,lr.x,0,-cr.y,cr.x,0,-qr.y,qr.x,0];return!Wd(i,$s,to,eo,Su)||(i=[1,0,0,0,1,0,0,0,1],!Wd(i,$s,to,eo,Su))?!1:(yu.crossVectors(lr,cr),i=[yu.x,yu.y,yu.z],Wd(i,$s,to,eo,Su))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ba[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ba[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ba[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ba[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ba[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ba[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ba[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ba[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ba),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ba=[new st,new st,new st,new st,new st,new st,new st,new st],Bi=new st,xu=new cs,$s=new st,to=new st,eo=new st,lr=new st,cr=new st,qr=new st,Tl=new st,Su=new st,yu=new st,Wr=new st;function Wd(o,e,i,r,l){for(let u=0,h=o.length-3;u<=h;u+=3){Wr.fromArray(o,u);const d=l.x*Math.abs(Wr.x)+l.y*Math.abs(Wr.y)+l.z*Math.abs(Wr.z),p=e.dot(Wr),m=i.dot(Wr),_=r.dot(Wr);if(Math.max(-Math.max(p,m,_),Math.min(p,m,_))>d)return!1}return!0}const ZE=new cs,bl=new st,jd=new st;class ql{constructor(e=new st,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):ZE.setFromPoints(e).getCenter(r);let l=0;for(let u=0,h=e.length;u<h;u++)l=Math.max(l,r.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bl.subVectors(e,this.center);const i=bl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(bl,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bl.copy(e.center).add(jd)),this.expandByPoint(bl.copy(e.center).sub(jd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Aa=new st,Zd=new st,Mu=new st,ur=new st,Kd=new st,Eu=new st,Qd=new st;class KE{constructor(e=new st,i=new st(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Aa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Aa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Aa.copy(this.origin).addScaledVector(this.direction,i),Aa.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){Zd.copy(e).add(i).multiplyScalar(.5),Mu.copy(i).sub(e).normalize(),ur.copy(this.origin).sub(Zd);const u=e.distanceTo(i)*.5,h=-this.direction.dot(Mu),d=ur.dot(this.direction),p=-ur.dot(Mu),m=ur.lengthSq(),_=Math.abs(1-h*h);let g,x,y,E;if(_>0)if(g=h*p-d,x=h*d-p,E=u*_,g>=0)if(x>=-E)if(x<=E){const R=1/_;g*=R,x*=R,y=g*(g+h*x+2*d)+x*(h*g+x+2*p)+m}else x=u,g=Math.max(0,-(h*x+d)),y=-g*g+x*(x+2*p)+m;else x=-u,g=Math.max(0,-(h*x+d)),y=-g*g+x*(x+2*p)+m;else x<=-E?(g=Math.max(0,-(-h*u+d)),x=g>0?-u:Math.min(Math.max(-u,-p),u),y=-g*g+x*(x+2*p)+m):x<=E?(g=0,x=Math.min(Math.max(-u,-p),u),y=x*(x+2*p)+m):(g=Math.max(0,-(h*u+d)),x=g>0?u:Math.min(Math.max(-u,-p),u),y=-g*g+x*(x+2*p)+m);else x=h>0?-u:u,g=Math.max(0,-(h*x+d)),y=-g*g+x*(x+2*p)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(Zd).addScaledVector(Mu,x),y}intersectSphere(e,i){Aa.subVectors(e.center,this.origin);const r=Aa.dot(this.direction),l=Aa.dot(Aa)-r*r,u=e.radius*e.radius;if(l>u)return null;const h=Math.sqrt(u-l),d=r-h,p=r+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,u,h,d,p;const m=1/this.direction.x,_=1/this.direction.y,g=1/this.direction.z,x=this.origin;return m>=0?(r=(e.min.x-x.x)*m,l=(e.max.x-x.x)*m):(r=(e.max.x-x.x)*m,l=(e.min.x-x.x)*m),_>=0?(u=(e.min.y-x.y)*_,h=(e.max.y-x.y)*_):(u=(e.max.y-x.y)*_,h=(e.min.y-x.y)*_),r>h||u>l||((u>r||isNaN(r))&&(r=u),(h<l||isNaN(l))&&(l=h),g>=0?(d=(e.min.z-x.z)*g,p=(e.max.z-x.z)*g):(d=(e.max.z-x.z)*g,p=(e.min.z-x.z)*g),r>p||d>l)||((d>r||r!==r)&&(r=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,Aa)!==null}intersectTriangle(e,i,r,l,u){Kd.subVectors(i,e),Eu.subVectors(r,e),Qd.crossVectors(Kd,Eu);let h=this.direction.dot(Qd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;ur.subVectors(this.origin,e);const p=d*this.direction.dot(Eu.crossVectors(ur,Eu));if(p<0)return null;const m=d*this.direction.dot(Kd.cross(ur));if(m<0||p+m>h)return null;const _=-d*ur.dot(Qd);return _<0?null:this.at(_/h,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class en{constructor(e,i,r,l,u,h,d,p,m,_,g,x,y,E,R,M){en.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,u,h,d,p,m,_,g,x,y,E,R,M)}set(e,i,r,l,u,h,d,p,m,_,g,x,y,E,R,M){const S=this.elements;return S[0]=e,S[4]=i,S[8]=r,S[12]=l,S[1]=u,S[5]=h,S[9]=d,S[13]=p,S[2]=m,S[6]=_,S[10]=g,S[14]=x,S[3]=y,S[7]=E,S[11]=R,S[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new en().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,l=1/no.setFromMatrixColumn(e,0).length(),u=1/no.setFromMatrixColumn(e,1).length(),h=1/no.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*u,i[5]=r[5]*u,i[6]=r[6]*u,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,u=e.z,h=Math.cos(r),d=Math.sin(r),p=Math.cos(l),m=Math.sin(l),_=Math.cos(u),g=Math.sin(u);if(e.order==="XYZ"){const x=h*_,y=h*g,E=d*_,R=d*g;i[0]=p*_,i[4]=-p*g,i[8]=m,i[1]=y+E*m,i[5]=x-R*m,i[9]=-d*p,i[2]=R-x*m,i[6]=E+y*m,i[10]=h*p}else if(e.order==="YXZ"){const x=p*_,y=p*g,E=m*_,R=m*g;i[0]=x+R*d,i[4]=E*d-y,i[8]=h*m,i[1]=h*g,i[5]=h*_,i[9]=-d,i[2]=y*d-E,i[6]=R+x*d,i[10]=h*p}else if(e.order==="ZXY"){const x=p*_,y=p*g,E=m*_,R=m*g;i[0]=x-R*d,i[4]=-h*g,i[8]=E+y*d,i[1]=y+E*d,i[5]=h*_,i[9]=R-x*d,i[2]=-h*m,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const x=h*_,y=h*g,E=d*_,R=d*g;i[0]=p*_,i[4]=E*m-y,i[8]=x*m+R,i[1]=p*g,i[5]=R*m+x,i[9]=y*m-E,i[2]=-m,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const x=h*p,y=h*m,E=d*p,R=d*m;i[0]=p*_,i[4]=R-x*g,i[8]=E*g+y,i[1]=g,i[5]=h*_,i[9]=-d*_,i[2]=-m*_,i[6]=y*g+E,i[10]=x-R*g}else if(e.order==="XZY"){const x=h*p,y=h*m,E=d*p,R=d*m;i[0]=p*_,i[4]=-g,i[8]=m*_,i[1]=x*g+R,i[5]=h*_,i[9]=y*g-E,i[2]=E*g-y,i[6]=d*_,i[10]=R*g+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(QE,e,JE)}lookAt(e,i,r){const l=this.elements;return fi.subVectors(e,i),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),fr.crossVectors(r,fi),fr.lengthSq()===0&&(Math.abs(r.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),fr.crossVectors(r,fi)),fr.normalize(),Tu.crossVectors(fi,fr),l[0]=fr.x,l[4]=Tu.x,l[8]=fi.x,l[1]=fr.y,l[5]=Tu.y,l[9]=fi.y,l[2]=fr.z,l[6]=Tu.z,l[10]=fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,u=this.elements,h=r[0],d=r[4],p=r[8],m=r[12],_=r[1],g=r[5],x=r[9],y=r[13],E=r[2],R=r[6],M=r[10],S=r[14],L=r[3],N=r[7],A=r[11],P=r[15],k=l[0],B=l[4],G=l[8],D=l[12],C=l[1],F=l[5],ct=l[9],dt=l[13],vt=l[2],St=l[6],K=l[10],ut=l[14],tt=l[3],rt=l[7],wt=l[11],At=l[15];return u[0]=h*k+d*C+p*vt+m*tt,u[4]=h*B+d*F+p*St+m*rt,u[8]=h*G+d*ct+p*K+m*wt,u[12]=h*D+d*dt+p*ut+m*At,u[1]=_*k+g*C+x*vt+y*tt,u[5]=_*B+g*F+x*St+y*rt,u[9]=_*G+g*ct+x*K+y*wt,u[13]=_*D+g*dt+x*ut+y*At,u[2]=E*k+R*C+M*vt+S*tt,u[6]=E*B+R*F+M*St+S*rt,u[10]=E*G+R*ct+M*K+S*wt,u[14]=E*D+R*dt+M*ut+S*At,u[3]=L*k+N*C+A*vt+P*tt,u[7]=L*B+N*F+A*St+P*rt,u[11]=L*G+N*ct+A*K+P*wt,u[15]=L*D+N*dt+A*ut+P*At,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],u=e[12],h=e[1],d=e[5],p=e[9],m=e[13],_=e[2],g=e[6],x=e[10],y=e[14],E=e[3],R=e[7],M=e[11],S=e[15];return E*(+u*p*g-l*m*g-u*d*x+r*m*x+l*d*y-r*p*y)+R*(+i*p*y-i*m*x+u*h*x-l*h*y+l*m*_-u*p*_)+M*(+i*m*g-i*d*y-u*h*g+r*h*y+u*d*_-r*m*_)+S*(-l*d*_-i*p*g+i*d*x+l*h*g-r*h*x+r*p*_)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],u=e[3],h=e[4],d=e[5],p=e[6],m=e[7],_=e[8],g=e[9],x=e[10],y=e[11],E=e[12],R=e[13],M=e[14],S=e[15],L=g*M*m-R*x*m+R*p*y-d*M*y-g*p*S+d*x*S,N=E*x*m-_*M*m-E*p*y+h*M*y+_*p*S-h*x*S,A=_*R*m-E*g*m+E*d*y-h*R*y-_*d*S+h*g*S,P=E*g*p-_*R*p-E*d*x+h*R*x+_*d*M-h*g*M,k=i*L+r*N+l*A+u*P;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/k;return e[0]=L*B,e[1]=(R*x*u-g*M*u-R*l*y+r*M*y+g*l*S-r*x*S)*B,e[2]=(d*M*u-R*p*u+R*l*m-r*M*m-d*l*S+r*p*S)*B,e[3]=(g*p*u-d*x*u-g*l*m+r*x*m+d*l*y-r*p*y)*B,e[4]=N*B,e[5]=(_*M*u-E*x*u+E*l*y-i*M*y-_*l*S+i*x*S)*B,e[6]=(E*p*u-h*M*u-E*l*m+i*M*m+h*l*S-i*p*S)*B,e[7]=(h*x*u-_*p*u+_*l*m-i*x*m-h*l*y+i*p*y)*B,e[8]=A*B,e[9]=(E*g*u-_*R*u-E*r*y+i*R*y+_*r*S-i*g*S)*B,e[10]=(h*R*u-E*d*u+E*r*m-i*R*m-h*r*S+i*d*S)*B,e[11]=(_*d*u-h*g*u-_*r*m+i*g*m+h*r*y-i*d*y)*B,e[12]=P*B,e[13]=(_*R*l-E*g*l+E*r*x-i*R*x-_*r*M+i*g*M)*B,e[14]=(E*d*l-h*R*l-E*r*p+i*R*p+h*r*M-i*d*M)*B,e[15]=(h*g*l-_*d*l+_*r*p-i*g*p-h*r*x+i*d*x)*B,this}scale(e){const i=this.elements,r=e.x,l=e.y,u=e.z;return i[0]*=r,i[4]*=l,i[8]*=u,i[1]*=r,i[5]*=l,i[9]*=u,i[2]*=r,i[6]*=l,i[10]*=u,i[3]*=r,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),u=1-r,h=e.x,d=e.y,p=e.z,m=u*h,_=u*d;return this.set(m*h+r,m*d-l*p,m*p+l*d,0,m*d+l*p,_*d+r,_*p-l*h,0,m*p-l*d,_*p+l*h,u*p*p+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,u,h){return this.set(1,r,u,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,u=i._x,h=i._y,d=i._z,p=i._w,m=u+u,_=h+h,g=d+d,x=u*m,y=u*_,E=u*g,R=h*_,M=h*g,S=d*g,L=p*m,N=p*_,A=p*g,P=r.x,k=r.y,B=r.z;return l[0]=(1-(R+S))*P,l[1]=(y+A)*P,l[2]=(E-N)*P,l[3]=0,l[4]=(y-A)*k,l[5]=(1-(x+S))*k,l[6]=(M+L)*k,l[7]=0,l[8]=(E+N)*B,l[9]=(M-L)*B,l[10]=(1-(x+R))*B,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;let u=no.set(l[0],l[1],l[2]).length();const h=no.set(l[4],l[5],l[6]).length(),d=no.set(l[8],l[9],l[10]).length();this.determinant()<0&&(u=-u),e.x=l[12],e.y=l[13],e.z=l[14],Fi.copy(this);const m=1/u,_=1/h,g=1/d;return Fi.elements[0]*=m,Fi.elements[1]*=m,Fi.elements[2]*=m,Fi.elements[4]*=_,Fi.elements[5]*=_,Fi.elements[6]*=_,Fi.elements[8]*=g,Fi.elements[9]*=g,Fi.elements[10]*=g,i.setFromRotationMatrix(Fi),r.x=u,r.y=h,r.z=d,this}makePerspective(e,i,r,l,u,h,d=sa,p=!1){const m=this.elements,_=2*u/(i-e),g=2*u/(r-l),x=(i+e)/(i-e),y=(r+l)/(r-l);let E,R;if(p)E=u/(h-u),R=h*u/(h-u);else if(d===sa)E=-(h+u)/(h-u),R=-2*h*u/(h-u);else if(d===nf)E=-h/(h-u),R=-h*u/(h-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=x,m[12]=0,m[1]=0,m[5]=g,m[9]=y,m[13]=0,m[2]=0,m[6]=0,m[10]=E,m[14]=R,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,r,l,u,h,d=sa,p=!1){const m=this.elements,_=2/(i-e),g=2/(r-l),x=-(i+e)/(i-e),y=-(r+l)/(r-l);let E,R;if(p)E=1/(h-u),R=h/(h-u);else if(d===sa)E=-2/(h-u),R=-(h+u)/(h-u);else if(d===nf)E=-1/(h-u),R=-u/(h-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=0,m[12]=x,m[1]=0,m[5]=g,m[9]=0,m[13]=y,m[2]=0,m[6]=0,m[10]=E,m[14]=R,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const no=new st,Fi=new en,QE=new st(0,0,0),JE=new st(1,1,1),fr=new st,Tu=new st,fi=new st,ix=new en,ax=new Yl;class la{constructor(e=0,i=0,r=0,l=la.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,u=l[0],h=l[4],d=l[8],p=l[1],m=l[5],_=l[9],g=l[2],x=l[6],y=l[10];switch(i){case"XYZ":this._y=Math.asin(De(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,y),this._z=Math.atan2(-h,u)):(this._x=Math.atan2(x,m),this._z=0);break;case"YXZ":this._x=Math.asin(-De(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,y),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-g,u),this._z=0);break;case"ZXY":this._x=Math.asin(De(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-g,y),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-De(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(x,y),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(De(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-g,u)):(this._x=0,this._y=Math.atan2(d,y));break;case"XZY":this._z=Math.asin(-De(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,m),this._y=Math.atan2(d,u)):(this._x=Math.atan2(-_,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return ix.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ix,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return ax.setFromEuler(this),this.setFromQuaternion(ax,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}la.DEFAULT_ORDER="XYZ";class hS{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let $E=0;const rx=new st,io=new Yl,Ra=new en,bu=new st,Al=new st,tT=new st,eT=new Yl,sx=new st(1,0,0),ox=new st(0,1,0),lx=new st(0,0,1),cx={type:"added"},nT={type:"removed"},ao={type:"childadded",child:null},Jd={type:"childremoved",child:null};class yn extends Co{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$E++}),this.uuid=Na(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yn.DEFAULT_UP.clone();const e=new st,i=new la,r=new Yl,l=new st(1,1,1);function u(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(u),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new en},normalMatrix:{value:new Se}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=yn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return io.setFromAxisAngle(e,i),this.quaternion.multiply(io),this}rotateOnWorldAxis(e,i){return io.setFromAxisAngle(e,i),this.quaternion.premultiply(io),this}rotateX(e){return this.rotateOnAxis(sx,e)}rotateY(e){return this.rotateOnAxis(ox,e)}rotateZ(e){return this.rotateOnAxis(lx,e)}translateOnAxis(e,i){return rx.copy(e).applyQuaternion(this.quaternion),this.position.add(rx.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(sx,e)}translateY(e){return this.translateOnAxis(ox,e)}translateZ(e){return this.translateOnAxis(lx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ra.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?bu.copy(e):bu.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),Al.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ra.lookAt(Al,bu,this.up):Ra.lookAt(bu,Al,this.up),this.quaternion.setFromRotationMatrix(Ra),l&&(Ra.extractRotation(l.matrixWorld),io.setFromRotationMatrix(Ra),this.quaternion.premultiply(io.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cx),ao.child=e,this.dispatchEvent(ao),ao.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(nT),Jd.child=e,this.dispatchEvent(Jd),Jd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ra.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ra.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ra),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cx),ao.child=e,this.dispatchEvent(ao),ao.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const h=this.children[r].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Al,e,tT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Al,eT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function u(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,_=p.length;m<_;m++){const g=p[m];u(e.shapes,g)}else u(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(u(e.materials,this.material[p]));l.material=d}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(u(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),m=h(e.textures),_=h(e.images),g=h(e.shapes),x=h(e.skeletons),y=h(e.animations),E=h(e.nodes);d.length>0&&(r.geometries=d),p.length>0&&(r.materials=p),m.length>0&&(r.textures=m),_.length>0&&(r.images=_),g.length>0&&(r.shapes=g),x.length>0&&(r.skeletons=x),y.length>0&&(r.animations=y),E.length>0&&(r.nodes=E)}return r.object=l,r;function h(d){const p=[];for(const m in d){const _=d[m];delete _.metadata,p.push(_)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}yn.DEFAULT_UP=new st(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hi=new st,Ca=new st,$d=new st,wa=new st,ro=new st,so=new st,ux=new st,tp=new st,ep=new st,np=new st,ip=new cn,ap=new cn,rp=new cn;class Ci{constructor(e=new st,i=new st,r=new st){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),Hi.subVectors(e,i),l.cross(Hi);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,i,r,l,u){Hi.subVectors(l,i),Ca.subVectors(r,i),$d.subVectors(e,i);const h=Hi.dot(Hi),d=Hi.dot(Ca),p=Hi.dot($d),m=Ca.dot(Ca),_=Ca.dot($d),g=h*m-d*d;if(g===0)return u.set(0,0,0),null;const x=1/g,y=(m*p-d*_)*x,E=(h*_-d*p)*x;return u.set(1-y-E,E,y)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,wa)===null?!1:wa.x>=0&&wa.y>=0&&wa.x+wa.y<=1}static getInterpolation(e,i,r,l,u,h,d,p){return this.getBarycoord(e,i,r,l,wa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,wa.x),p.addScaledVector(h,wa.y),p.addScaledVector(d,wa.z),p)}static getInterpolatedAttribute(e,i,r,l,u,h){return ip.setScalar(0),ap.setScalar(0),rp.setScalar(0),ip.fromBufferAttribute(e,i),ap.fromBufferAttribute(e,r),rp.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(ip,u.x),h.addScaledVector(ap,u.y),h.addScaledVector(rp,u.z),h}static isFrontFacing(e,i,r,l){return Hi.subVectors(r,i),Ca.subVectors(e,i),Hi.cross(Ca).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hi.subVectors(this.c,this.b),Ca.subVectors(this.a,this.b),Hi.cross(Ca).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ci.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ci.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,u){return Ci.getInterpolation(e,this.a,this.b,this.c,i,r,l,u)}containsPoint(e){return Ci.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ci.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,u=this.c;let h,d;ro.subVectors(l,r),so.subVectors(u,r),tp.subVectors(e,r);const p=ro.dot(tp),m=so.dot(tp);if(p<=0&&m<=0)return i.copy(r);ep.subVectors(e,l);const _=ro.dot(ep),g=so.dot(ep);if(_>=0&&g<=_)return i.copy(l);const x=p*g-_*m;if(x<=0&&p>=0&&_<=0)return h=p/(p-_),i.copy(r).addScaledVector(ro,h);np.subVectors(e,u);const y=ro.dot(np),E=so.dot(np);if(E>=0&&y<=E)return i.copy(u);const R=y*m-p*E;if(R<=0&&m>=0&&E<=0)return d=m/(m-E),i.copy(r).addScaledVector(so,d);const M=_*E-y*g;if(M<=0&&g-_>=0&&y-E>=0)return ux.subVectors(u,l),d=(g-_)/(g-_+(y-E)),i.copy(l).addScaledVector(ux,d);const S=1/(M+R+x);return h=R*S,d=x*S,i.copy(r).addScaledVector(ro,h).addScaledVector(so,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const dS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hr={h:0,s:0,l:0},Au={h:0,s:0,l:0};function sp(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Ue{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=ti){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pe.colorSpaceToWorking(this,i),this}setRGB(e,i,r,l=Pe.workingColorSpace){return this.r=e,this.g=i,this.b=r,Pe.colorSpaceToWorking(this,l),this}setHSL(e,i,r,l=Pe.workingColorSpace){if(e=xm(e,1),i=De(i,0,1),r=De(r,0,1),i===0)this.r=this.g=this.b=r;else{const u=r<=.5?r*(1+i):r+i-r*i,h=2*r-u;this.r=sp(h,u,e+1/3),this.g=sp(h,u,e),this.b=sp(h,u,e-1/3)}return Pe.colorSpaceToWorking(this,l),this}setStyle(e,i=ti){function r(u){u!==void 0&&parseFloat(u)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,i);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],h=u.length;if(h===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(u,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=ti){const r=dS[e.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=La(e.r),this.g=La(e.g),this.b=La(e.b),this}copyLinearToSRGB(e){return this.r=Mo(e.r),this.g=Mo(e.g),this.b=Mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ti){return Pe.workingToColorSpace(Bn.copy(this),e),Math.round(De(Bn.r*255,0,255))*65536+Math.round(De(Bn.g*255,0,255))*256+Math.round(De(Bn.b*255,0,255))}getHexString(e=ti){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Pe.workingColorSpace){Pe.workingToColorSpace(Bn.copy(this),i);const r=Bn.r,l=Bn.g,u=Bn.b,h=Math.max(r,l,u),d=Math.min(r,l,u);let p,m;const _=(d+h)/2;if(d===h)p=0,m=0;else{const g=h-d;switch(m=_<=.5?g/(h+d):g/(2-h-d),h){case r:p=(l-u)/g+(l<u?6:0);break;case l:p=(u-r)/g+2;break;case u:p=(r-l)/g+4;break}p/=6}return e.h=p,e.s=m,e.l=_,e}getRGB(e,i=Pe.workingColorSpace){return Pe.workingToColorSpace(Bn.copy(this),i),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=ti){Pe.workingToColorSpace(Bn.copy(this),e);const i=Bn.r,r=Bn.g,l=Bn.b;return e!==ti?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(hr),this.setHSL(hr.h+e,hr.s+i,hr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(hr),e.getHSL(Au);const r=Il(hr.h,Au.h,i),l=Il(hr.s,Au.s,i),u=Il(hr.l,Au.l,i);return this.setHSL(r,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,u=e.elements;return this.r=u[0]*i+u[3]*r+u[6]*l,this.g=u[1]*i+u[4]*r+u[7]*l,this.b=u[2]*i+u[5]*r+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new Ue;Ue.NAMES=dS;let iT=0;class wo extends Co{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:iT++}),this.uuid=Na(),this.name="",this.type="Material",this.blending=So,this.side=vr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mp,this.blendDst=Ep,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qs,this.stencilZFail=Qs,this.stencilZPass=Qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==So&&(r.blending=this.blending),this.side!==vr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Mp&&(r.blendSrc=this.blendSrc),this.blendDst!==Ep&&(r.blendDst=this.blendDst),this.blendEquation!==ts&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Eo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kv&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qs&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Qs&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Qs&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(u){const h=[];for(const d in u){const p=u[d];delete p.metadata,h.push(p)}return h}if(i){const u=l(e.textures),h=l(e.images);u.length>0&&(r.textures=u),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let u=0;u!==l;++u)r[u]=i[u].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class as extends wo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new la,this.combine=Jx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const gn=new st,Ru=new _e;let aT=0;class Di{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:aT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=om,this.updateRanges=[],this.gpuType=ra,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)Ru.fromBufferAttribute(this,i),Ru.applyMatrix3(e),this.setXY(i,Ru.x,Ru.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)gn.fromBufferAttribute(this,i),gn.applyMatrix3(e),this.setXYZ(i,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)gn.fromBufferAttribute(this,i),gn.applyMatrix4(e),this.setXYZ(i,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)gn.fromBufferAttribute(this,i),gn.applyNormalMatrix(e),this.setXYZ(i,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)gn.fromBufferAttribute(this,i),gn.transformDirection(e),this.setXYZ(i,gn.x,gn.y,gn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=Gi(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=qe(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Gi(i,this.array)),i}setX(e,i){return this.normalized&&(i=qe(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Gi(i,this.array)),i}setY(e,i){return this.normalized&&(i=qe(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Gi(i,this.array)),i}setZ(e,i){return this.normalized&&(i=qe(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Gi(i,this.array)),i}setW(e,i){return this.normalized&&(i=qe(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=qe(i,this.array),r=qe(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=qe(i,this.array),r=qe(r,this.array),l=qe(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,u){return e*=this.itemSize,this.normalized&&(i=qe(i,this.array),r=qe(r,this.array),l=qe(l,this.array),u=qe(u,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==om&&(e.usage=this.usage),e}}class pS extends Di{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class mS extends Di{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class _n extends Di{constructor(e,i,r){super(new Float32Array(e),i,r)}}let rT=0;const bi=new en,op=new yn,oo=new st,hi=new cs,Rl=new cs,Rn=new st;class pi extends Co{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rT++}),this.uuid=Na(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(uS(e)?mS:pS)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const u=new Se().getNormalMatrix(e);r.applyNormalMatrix(u),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,i,r){return bi.makeTranslation(e,i,r),this.applyMatrix4(bi),this}scale(e,i,r){return bi.makeScale(e,i,r),this.applyMatrix4(bi),this}lookAt(e){return op.lookAt(e),op.updateMatrix(),this.applyMatrix4(op.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oo).negate(),this.translate(oo.x,oo.y,oo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new _n(r,3))}else{const r=Math.min(e.length,i.count);for(let l=0;l<r;l++){const u=e[l];i.setXYZ(l,u.x,u.y,u.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new st(-1/0,-1/0,-1/0),new st(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const u=i[r];hi.setFromBufferAttribute(u),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ql);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new st,1/0);return}if(e){const r=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),i)for(let u=0,h=i.length;u<h;u++){const d=i[u];Rl.setFromBufferAttribute(d),this.morphTargetsRelative?(Rn.addVectors(hi.min,Rl.min),hi.expandByPoint(Rn),Rn.addVectors(hi.max,Rl.max),hi.expandByPoint(Rn)):(hi.expandByPoint(Rl.min),hi.expandByPoint(Rl.max))}hi.getCenter(r);let l=0;for(let u=0,h=e.count;u<h;u++)Rn.fromBufferAttribute(e,u),l=Math.max(l,r.distanceToSquared(Rn));if(i)for(let u=0,h=i.length;u<h;u++){const d=i[u],p=this.morphTargetsRelative;for(let m=0,_=d.count;m<_;m++)Rn.fromBufferAttribute(d,m),p&&(oo.fromBufferAttribute(e,m),Rn.add(oo)),l=Math.max(l,r.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,u=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Di(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let G=0;G<r.count;G++)d[G]=new st,p[G]=new st;const m=new st,_=new st,g=new st,x=new _e,y=new _e,E=new _e,R=new st,M=new st;function S(G,D,C){m.fromBufferAttribute(r,G),_.fromBufferAttribute(r,D),g.fromBufferAttribute(r,C),x.fromBufferAttribute(u,G),y.fromBufferAttribute(u,D),E.fromBufferAttribute(u,C),_.sub(m),g.sub(m),y.sub(x),E.sub(x);const F=1/(y.x*E.y-E.x*y.y);isFinite(F)&&(R.copy(_).multiplyScalar(E.y).addScaledVector(g,-y.y).multiplyScalar(F),M.copy(g).multiplyScalar(y.x).addScaledVector(_,-E.x).multiplyScalar(F),d[G].add(R),d[D].add(R),d[C].add(R),p[G].add(M),p[D].add(M),p[C].add(M))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let G=0,D=L.length;G<D;++G){const C=L[G],F=C.start,ct=C.count;for(let dt=F,vt=F+ct;dt<vt;dt+=3)S(e.getX(dt+0),e.getX(dt+1),e.getX(dt+2))}const N=new st,A=new st,P=new st,k=new st;function B(G){P.fromBufferAttribute(l,G),k.copy(P);const D=d[G];N.copy(D),N.sub(P.multiplyScalar(P.dot(D))).normalize(),A.crossVectors(k,D);const F=A.dot(p[G])<0?-1:1;h.setXYZW(G,N.x,N.y,N.z,F)}for(let G=0,D=L.length;G<D;++G){const C=L[G],F=C.start,ct=C.count;for(let dt=F,vt=F+ct;dt<vt;dt+=3)B(e.getX(dt+0)),B(e.getX(dt+1)),B(e.getX(dt+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Di(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let x=0,y=r.count;x<y;x++)r.setXYZ(x,0,0,0);const l=new st,u=new st,h=new st,d=new st,p=new st,m=new st,_=new st,g=new st;if(e)for(let x=0,y=e.count;x<y;x+=3){const E=e.getX(x+0),R=e.getX(x+1),M=e.getX(x+2);l.fromBufferAttribute(i,E),u.fromBufferAttribute(i,R),h.fromBufferAttribute(i,M),_.subVectors(h,u),g.subVectors(l,u),_.cross(g),d.fromBufferAttribute(r,E),p.fromBufferAttribute(r,R),m.fromBufferAttribute(r,M),d.add(_),p.add(_),m.add(_),r.setXYZ(E,d.x,d.y,d.z),r.setXYZ(R,p.x,p.y,p.z),r.setXYZ(M,m.x,m.y,m.z)}else for(let x=0,y=i.count;x<y;x+=3)l.fromBufferAttribute(i,x+0),u.fromBufferAttribute(i,x+1),h.fromBufferAttribute(i,x+2),_.subVectors(h,u),g.subVectors(l,u),_.cross(g),r.setXYZ(x+0,_.x,_.y,_.z),r.setXYZ(x+1,_.x,_.y,_.z),r.setXYZ(x+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)Rn.fromBufferAttribute(e,i),Rn.normalize(),e.setXYZ(i,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function e(d,p){const m=d.array,_=d.itemSize,g=d.normalized,x=new m.constructor(p.length*_);let y=0,E=0;for(let R=0,M=p.length;R<M;R++){d.isInterleavedBufferAttribute?y=p[R]*d.data.stride+d.offset:y=p[R]*_;for(let S=0;S<_;S++)x[E++]=m[y++]}return new Di(x,_,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new pi,r=this.index.array,l=this.attributes;for(const d in l){const p=l[d],m=e(p,r);i.setAttribute(d,m)}const u=this.morphAttributes;for(const d in u){const p=[],m=u[d];for(let _=0,g=m.length;_<g;_++){const x=m[_],y=e(x,r);p.push(y)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const p in r){const m=r[p];e.data.attributes[p]=m.toJSON(e.data)}const l={};let u=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],_=[];for(let g=0,x=m.length;g<x;g++){const y=m[g];_.push(y.toJSON(e.data))}_.length>0&&(l[p]=_,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const l=e.attributes;for(const m in l){const _=l[m];this.setAttribute(m,_.clone(i))}const u=e.morphAttributes;for(const m in u){const _=[],g=u[m];for(let x=0,y=g.length;x<y;x++)_.push(g[x].clone(i));this.morphAttributes[m]=_}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let m=0,_=h.length;m<_;m++){const g=h[m];this.addGroup(g.start,g.count,g.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fx=new en,jr=new KE,Cu=new ql,hx=new st,wu=new st,Du=new st,Uu=new st,lp=new st,Nu=new st,dx=new st,Lu=new st;class Fn extends yn{constructor(e=new pi,i=new as){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,u=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(u&&d){Nu.set(0,0,0);for(let p=0,m=u.length;p<m;p++){const _=d[p],g=u[p];_!==0&&(lp.fromBufferAttribute(g,e),h?Nu.addScaledVector(lp,_):Nu.addScaledVector(lp.sub(i),_))}i.add(Nu)}return i}raycast(e,i){const r=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Cu.copy(r.boundingSphere),Cu.applyMatrix4(u),jr.copy(e.ray).recast(e.near),!(Cu.containsPoint(jr.origin)===!1&&(jr.intersectSphere(Cu,hx)===null||jr.origin.distanceToSquared(hx)>(e.far-e.near)**2))&&(fx.copy(u).invert(),jr.copy(e.ray).applyMatrix4(fx),!(r.boundingBox!==null&&jr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,jr)))}_computeIntersections(e,i,r){let l;const u=this.geometry,h=this.material,d=u.index,p=u.attributes.position,m=u.attributes.uv,_=u.attributes.uv1,g=u.attributes.normal,x=u.groups,y=u.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,R=x.length;E<R;E++){const M=x[E],S=h[M.materialIndex],L=Math.max(M.start,y.start),N=Math.min(d.count,Math.min(M.start+M.count,y.start+y.count));for(let A=L,P=N;A<P;A+=3){const k=d.getX(A),B=d.getX(A+1),G=d.getX(A+2);l=Ou(this,S,e,r,m,_,g,k,B,G),l&&(l.faceIndex=Math.floor(A/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,y.start),R=Math.min(d.count,y.start+y.count);for(let M=E,S=R;M<S;M+=3){const L=d.getX(M),N=d.getX(M+1),A=d.getX(M+2);l=Ou(this,h,e,r,m,_,g,L,N,A),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let E=0,R=x.length;E<R;E++){const M=x[E],S=h[M.materialIndex],L=Math.max(M.start,y.start),N=Math.min(p.count,Math.min(M.start+M.count,y.start+y.count));for(let A=L,P=N;A<P;A+=3){const k=A,B=A+1,G=A+2;l=Ou(this,S,e,r,m,_,g,k,B,G),l&&(l.faceIndex=Math.floor(A/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,y.start),R=Math.min(p.count,y.start+y.count);for(let M=E,S=R;M<S;M+=3){const L=M,N=M+1,A=M+2;l=Ou(this,h,e,r,m,_,g,L,N,A),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function sT(o,e,i,r,l,u,h,d){let p;if(e.side===ei?p=r.intersectTriangle(h,u,l,!0,d):p=r.intersectTriangle(l,u,h,e.side===vr,d),p===null)return null;Lu.copy(d),Lu.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(Lu);return m<i.near||m>i.far?null:{distance:m,point:Lu.clone(),object:o}}function Ou(o,e,i,r,l,u,h,d,p,m){o.getVertexPosition(d,wu),o.getVertexPosition(p,Du),o.getVertexPosition(m,Uu);const _=sT(o,e,i,r,wu,Du,Uu,dx);if(_){const g=new st;Ci.getBarycoord(dx,wu,Du,Uu,g),l&&(_.uv=Ci.getInterpolatedAttribute(l,d,p,m,g,new _e)),u&&(_.uv1=Ci.getInterpolatedAttribute(u,d,p,m,g,new _e)),h&&(_.normal=Ci.getInterpolatedAttribute(h,d,p,m,g,new st),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const x={a:d,b:p,c:m,normal:new st,materialIndex:0};Ci.getNormal(wu,Du,Uu,x.normal),_.face=x,_.barycoord=g}return _}class us extends pi{constructor(e=1,i=1,r=1,l=1,u=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:u,depthSegments:h};const d=this;l=Math.floor(l),u=Math.floor(u),h=Math.floor(h);const p=[],m=[],_=[],g=[];let x=0,y=0;E("z","y","x",-1,-1,r,i,e,h,u,0),E("z","y","x",1,-1,r,i,-e,h,u,1),E("x","z","y",1,1,e,r,i,l,h,2),E("x","z","y",1,-1,e,r,-i,l,h,3),E("x","y","z",1,-1,e,i,r,l,u,4),E("x","y","z",-1,-1,e,i,-r,l,u,5),this.setIndex(p),this.setAttribute("position",new _n(m,3)),this.setAttribute("normal",new _n(_,3)),this.setAttribute("uv",new _n(g,2));function E(R,M,S,L,N,A,P,k,B,G,D){const C=A/B,F=P/G,ct=A/2,dt=P/2,vt=k/2,St=B+1,K=G+1;let ut=0,tt=0;const rt=new st;for(let wt=0;wt<K;wt++){const At=wt*F-dt;for(let Ht=0;Ht<St;Ht++){const $t=Ht*C-ct;rt[R]=$t*L,rt[M]=At*N,rt[S]=vt,m.push(rt.x,rt.y,rt.z),rt[R]=0,rt[M]=0,rt[S]=k>0?1:-1,_.push(rt.x,rt.y,rt.z),g.push(Ht/B),g.push(1-wt/G),ut+=1}}for(let wt=0;wt<G;wt++)for(let At=0;At<B;At++){const Ht=x+At+St*wt,$t=x+At+St*(wt+1),X=x+(At+1)+St*(wt+1),Y=x+(At+1)+St*wt;p.push(Ht,$t,Y),p.push($t,X,Y),tt+=6}d.addGroup(y,tt,D),y+=tt,x+=ut}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new us(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ro(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const l=o[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone():Array.isArray(l)?e[i][r]=l.slice():e[i][r]=l}}return e}function Wn(o){const e={};for(let i=0;i<o.length;i++){const r=Ro(o[i]);for(const l in r)e[l]=r[l]}return e}function oT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function gS(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pe.workingColorSpace}const lT={clone:Ro,merge:Wn};var cT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xr extends wo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cT,this.fragmentShader=uT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ro(e.uniforms),this.uniformsGroups=oT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class _S extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=sa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const dr=new st,px=new _e,mx=new _e;class Ri extends _S{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Vl*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Pl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vl*2*Math.atan(Math.tan(Pl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(dr.x,dr.y).multiplyScalar(-e/dr.z),dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(dr.x,dr.y).multiplyScalar(-e/dr.z)}getViewSize(e,i){return this.getViewBounds(e,px,mx),i.subVectors(mx,px)}setViewOffset(e,i,r,l,u,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Pl*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,u=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,m=h.fullHeight;u+=h.offsetX*l/p,i-=h.offsetY*r/m,l*=h.width/p,r*=h.height/m}const d=this.filmOffset;d!==0&&(u+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const lo=-90,co=1;class fT extends yn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ri(lo,co,e,i);l.layers=this.layers,this.add(l);const u=new Ri(lo,co,e,i);u.layers=this.layers,this.add(u);const h=new Ri(lo,co,e,i);h.layers=this.layers,this.add(h);const d=new Ri(lo,co,e,i);d.layers=this.layers,this.add(d);const p=new Ri(lo,co,e,i);p.layers=this.layers,this.add(p);const m=new Ri(lo,co,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,u,h,d,p]=i;for(const m of i)this.remove(m);if(e===sa)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===nf)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,h,d,p,m,_]=this.children,g=e.getRenderTarget(),x=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const R=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,l),e.render(i,u),e.setRenderTarget(r,1,l),e.render(i,h),e.setRenderTarget(r,2,l),e.render(i,d),e.setRenderTarget(r,3,l),e.render(i,p),e.setRenderTarget(r,4,l),e.render(i,m),r.texture.generateMipmaps=R,e.setRenderTarget(r,5,l),e.render(i,_),e.setRenderTarget(g,x,y),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class vS extends Hn{constructor(e=[],i=To,r,l,u,h,d,p,m,_){super(e,i,r,l,u,h,d,p,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hT extends ls{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new vS(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new us(5,5,5),u=new xr({name:"CubemapFromEquirect",uniforms:Ro(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ei,blending:mr});u.uniforms.tEquirect.value=i;const h=new Fn(l,u),d=i.minFilter;return i.minFilter===is&&(i.minFilter=aa),new fT(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,r=!0,l=!0){const u=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,r,l);e.setRenderTarget(u)}}class wi extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const dT={type:"move"};class cp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new st,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new st),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new st,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new st),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,u=null,h=null;const d=this._targetRay,p=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){h=!0;for(const R of e.hand.values()){const M=i.getJointPose(R,r),S=this._getHandJoint(m,R);M!==null&&(S.matrix.fromArray(M.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=M.radius),S.visible=M!==null}const _=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],x=_.position.distanceTo(g.position),y=.02,E=.005;m.inputState.pinching&&x>y+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&x<=y-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(u=i.getPose(e.gripSpace,r),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&u!==null&&(l=u),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(dT)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=u!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new wi;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class ym{constructor(e,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=i,this.far=r}clone(){return new ym(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class pT extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new la,this.environmentIntensity=1,this.environmentRotation=new la,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class mT{constructor(e,i){this.isInterleavedBuffer=!0,this.array=e,this.stride=i,this.count=e!==void 0?e.length/i:0,this.usage=om,this.updateRanges=[],this.version=0,this.uuid=Na()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,i,r){e*=this.stride,r*=i.stride;for(let l=0,u=this.stride;l<u;l++)this.array[e+l]=i.array[r+l];return this}set(e,i=0){return this.array.set(e,i),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Na()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Na()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const qn=new st;class rf{constructor(e,i,r,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=i,this.offset=r,this.normalized=l}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let i=0,r=this.data.count;i<r;i++)qn.fromBufferAttribute(this,i),qn.applyMatrix4(e),this.setXYZ(i,qn.x,qn.y,qn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)qn.fromBufferAttribute(this,i),qn.applyNormalMatrix(e),this.setXYZ(i,qn.x,qn.y,qn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)qn.fromBufferAttribute(this,i),qn.transformDirection(e),this.setXYZ(i,qn.x,qn.y,qn.z);return this}getComponent(e,i){let r=this.array[e*this.data.stride+this.offset+i];return this.normalized&&(r=Gi(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=qe(r,this.array)),this.data.array[e*this.data.stride+this.offset+i]=r,this}setX(e,i){return this.normalized&&(i=qe(i,this.array)),this.data.array[e*this.data.stride+this.offset]=i,this}setY(e,i){return this.normalized&&(i=qe(i,this.array)),this.data.array[e*this.data.stride+this.offset+1]=i,this}setZ(e,i){return this.normalized&&(i=qe(i,this.array)),this.data.array[e*this.data.stride+this.offset+2]=i,this}setW(e,i){return this.normalized&&(i=qe(i,this.array)),this.data.array[e*this.data.stride+this.offset+3]=i,this}getX(e){let i=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(i=Gi(i,this.array)),i}getY(e){let i=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(i=Gi(i,this.array)),i}getZ(e){let i=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(i=Gi(i,this.array)),i}getW(e){let i=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(i=Gi(i,this.array)),i}setXY(e,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(i=qe(i,this.array),r=qe(r,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=r,this}setXYZ(e,i,r,l){return e=e*this.data.stride+this.offset,this.normalized&&(i=qe(i,this.array),r=qe(r,this.array),l=qe(l,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=r,this.data.array[e+2]=l,this}setXYZW(e,i,r,l,u){return e=e*this.data.stride+this.offset,this.normalized&&(i=qe(i,this.array),r=qe(r,this.array),l=qe(l,this.array),u=qe(u,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=r,this.data.array[e+2]=l,this.data.array[e+3]=u,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let r=0;r<this.count;r++){const l=r*this.data.stride+this.offset;for(let u=0;u<this.itemSize;u++)i.push(this.data.array[l+u])}return new Di(new this.array.constructor(i),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new rf(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let r=0;r<this.count;r++){const l=r*this.data.stride+this.offset;for(let u=0;u<this.itemSize;u++)i.push(this.data.array[l+u])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class xS extends wo{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let uo;const Cl=new st,fo=new st,ho=new st,po=new _e,wl=new _e,SS=new en,zu=new st,Dl=new st,Pu=new st,gx=new _e,up=new _e,_x=new _e;class gT extends yn{constructor(e=new xS){if(super(),this.isSprite=!0,this.type="Sprite",uo===void 0){uo=new pi;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new mT(i,5);uo.setIndex([0,1,2,0,2,3]),uo.setAttribute("position",new rf(r,3,0,!1)),uo.setAttribute("uv",new rf(r,2,3,!1))}this.geometry=uo,this.material=e,this.center=new _e(.5,.5),this.count=1}raycast(e,i){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fo.setFromMatrixScale(this.matrixWorld),SS.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ho.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fo.multiplyScalar(-ho.z);const r=this.material.rotation;let l,u;r!==0&&(u=Math.cos(r),l=Math.sin(r));const h=this.center;Iu(zu.set(-.5,-.5,0),ho,h,fo,l,u),Iu(Dl.set(.5,-.5,0),ho,h,fo,l,u),Iu(Pu.set(.5,.5,0),ho,h,fo,l,u),gx.set(0,0),up.set(1,0),_x.set(1,1);let d=e.ray.intersectTriangle(zu,Dl,Pu,!1,Cl);if(d===null&&(Iu(Dl.set(-.5,.5,0),ho,h,fo,l,u),up.set(0,1),d=e.ray.intersectTriangle(zu,Pu,Dl,!1,Cl),d===null))return;const p=e.ray.origin.distanceTo(Cl);p<e.near||p>e.far||i.push({distance:p,point:Cl.clone(),uv:Ci.getInterpolation(Cl,zu,Dl,Pu,gx,up,_x,new _e),face:null,object:this})}copy(e,i){return super.copy(e,i),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Iu(o,e,i,r,l,u){po.subVectors(o,i).addScalar(.5).multiply(r),l!==void 0?(wl.x=u*po.x-l*po.y,wl.y=l*po.x+u*po.y):wl.copy(po),o.copy(e),o.x+=wl.x,o.y+=wl.y,o.applyMatrix4(SS)}class _T extends Hn{constructor(e=null,i=1,r=1,l,u,h,d,p,m=di,_=di,g,x){super(null,h,d,p,m,_,l,u,g,x),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vx extends Di{constructor(e,i,r,l=1){super(e,i,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const mo=new en,xx=new en,Bu=[],Sx=new cs,vT=new en,Ul=new Fn,Nl=new ql;class yS extends Fn{constructor(e,i,r){super(e,i),this.isInstancedMesh=!0,this.instanceMatrix=new vx(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<r;l++)this.setMatrixAt(l,vT)}computeBoundingBox(){const e=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new cs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<i;r++)this.getMatrixAt(r,mo),Sx.copy(e.boundingBox).applyMatrix4(mo),this.boundingBox.union(Sx)}computeBoundingSphere(){const e=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new ql),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<i;r++)this.getMatrixAt(r,mo),Nl.copy(e.boundingSphere).applyMatrix4(mo),this.boundingSphere.union(Nl)}copy(e,i){return super.copy(e,i),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,i){i.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,i){i.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,i){const r=i.morphTargetInfluences,l=this.morphTexture.source.data.data,u=r.length+1,h=e*u+1;for(let d=0;d<r.length;d++)r[d]=l[h+d]}raycast(e,i){const r=this.matrixWorld,l=this.count;if(Ul.geometry=this.geometry,Ul.material=this.material,Ul.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nl.copy(this.boundingSphere),Nl.applyMatrix4(r),e.ray.intersectsSphere(Nl)!==!1))for(let u=0;u<l;u++){this.getMatrixAt(u,mo),xx.multiplyMatrices(r,mo),Ul.matrixWorld=xx,Ul.raycast(e,Bu);for(let h=0,d=Bu.length;h<d;h++){const p=Bu[h];p.instanceId=u,p.object=this,i.push(p)}Bu.length=0}}setColorAt(e,i){this.instanceColor===null&&(this.instanceColor=new vx(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,i){i.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,i){const r=i.morphTargetInfluences,l=r.length+1;this.morphTexture===null&&(this.morphTexture=new _T(new Float32Array(l*this.count),l,this.count,mm,ra));const u=this.morphTexture.source.data.data;let h=0;for(let m=0;m<r.length;m++)h+=r[m];const d=this.geometry.morphTargetsRelative?1:1-h,p=l*e;u[p]=d,u.set(r,p+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const fp=new st,xT=new st,ST=new Se;class Jr{constructor(e=new st(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=fp.subVectors(r,i).cross(xT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(fp),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return u<0||u>1?null:i.copy(e.start).addScaledVector(r,u)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||ST.getNormalMatrix(e),l=this.coplanarPoint(fp).applyMatrix4(e),u=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zr=new ql,yT=new _e(.5,.5),Fu=new st;class Mm{constructor(e=new Jr,i=new Jr,r=new Jr,l=new Jr,u=new Jr,h=new Jr){this.planes=[e,i,r,l,u,h]}set(e,i,r,l,u,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(l),d[4].copy(u),d[5].copy(h),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=sa,r=!1){const l=this.planes,u=e.elements,h=u[0],d=u[1],p=u[2],m=u[3],_=u[4],g=u[5],x=u[6],y=u[7],E=u[8],R=u[9],M=u[10],S=u[11],L=u[12],N=u[13],A=u[14],P=u[15];if(l[0].setComponents(m-h,y-_,S-E,P-L).normalize(),l[1].setComponents(m+h,y+_,S+E,P+L).normalize(),l[2].setComponents(m+d,y+g,S+R,P+N).normalize(),l[3].setComponents(m-d,y-g,S-R,P-N).normalize(),r)l[4].setComponents(p,x,M,A).normalize(),l[5].setComponents(m-p,y-x,S-M,P-A).normalize();else if(l[4].setComponents(m-p,y-x,S-M,P-A).normalize(),i===sa)l[5].setComponents(m+p,y+x,S+M,P+A).normalize();else if(i===nf)l[5].setComponents(p,x,M,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Zr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(e){Zr.center.set(0,0,0);const i=yT.distanceTo(e.center);return Zr.radius=.7071067811865476+i,Zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(Fu.x=l.normal.x>0?e.max.x:e.min.x,Fu.y=l.normal.y>0?e.max.y:e.min.y,Fu.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Fu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class MT extends Hn{constructor(e,i,r,l,u,h,d,p,m){super(e,i,r,l,u,h,d,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class MS extends Hn{constructor(e,i,r=os,l,u,h,d=di,p=di,m,_=Hl,g=1){if(_!==Hl&&_!==Gl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:e,height:i,depth:g};super(x,l,u,h,d,p,_,r,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Em extends pi{constructor(e=1,i=32,r=0,l=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:i,thetaStart:r,thetaLength:l},i=Math.max(3,i);const u=[],h=[],d=[],p=[],m=new st,_=new _e;h.push(0,0,0),d.push(0,0,1),p.push(.5,.5);for(let g=0,x=3;g<=i;g++,x+=3){const y=r+g/i*l;m.x=e*Math.cos(y),m.y=e*Math.sin(y),h.push(m.x,m.y,m.z),d.push(0,0,1),_.x=(h[x]/e+1)/2,_.y=(h[x+1]/e+1)/2,p.push(_.x,_.y)}for(let g=1;g<=i;g++)u.push(g,g+1,0);this.setIndex(u),this.setAttribute("position",new _n(h,3)),this.setAttribute("normal",new _n(d,3)),this.setAttribute("uv",new _n(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Em(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class kl extends pi{constructor(e=1,i=1,r=1,l=32,u=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:r,radialSegments:l,heightSegments:u,openEnded:h,thetaStart:d,thetaLength:p};const m=this;l=Math.floor(l),u=Math.floor(u);const _=[],g=[],x=[],y=[];let E=0;const R=[],M=r/2;let S=0;L(),h===!1&&(e>0&&N(!0),i>0&&N(!1)),this.setIndex(_),this.setAttribute("position",new _n(g,3)),this.setAttribute("normal",new _n(x,3)),this.setAttribute("uv",new _n(y,2));function L(){const A=new st,P=new st;let k=0;const B=(i-e)/r;for(let G=0;G<=u;G++){const D=[],C=G/u,F=C*(i-e)+e;for(let ct=0;ct<=l;ct++){const dt=ct/l,vt=dt*p+d,St=Math.sin(vt),K=Math.cos(vt);P.x=F*St,P.y=-C*r+M,P.z=F*K,g.push(P.x,P.y,P.z),A.set(St,B,K).normalize(),x.push(A.x,A.y,A.z),y.push(dt,1-C),D.push(E++)}R.push(D)}for(let G=0;G<l;G++)for(let D=0;D<u;D++){const C=R[D][G],F=R[D+1][G],ct=R[D+1][G+1],dt=R[D][G+1];(e>0||D!==0)&&(_.push(C,F,dt),k+=3),(i>0||D!==u-1)&&(_.push(F,ct,dt),k+=3)}m.addGroup(S,k,0),S+=k}function N(A){const P=E,k=new _e,B=new st;let G=0;const D=A===!0?e:i,C=A===!0?1:-1;for(let ct=1;ct<=l;ct++)g.push(0,M*C,0),x.push(0,C,0),y.push(.5,.5),E++;const F=E;for(let ct=0;ct<=l;ct++){const vt=ct/l*p+d,St=Math.cos(vt),K=Math.sin(vt);B.x=D*K,B.y=M*C,B.z=D*St,g.push(B.x,B.y,B.z),x.push(0,C,0),k.x=St*.5+.5,k.y=K*.5*C+.5,y.push(k.x,k.y),E++}for(let ct=0;ct<l;ct++){const dt=P+ct,vt=F+ct;A===!0?_.push(vt,vt+1,dt):_.push(vt+1,vt,dt),G+=3}m.addGroup(S,G,A===!0?1:2),S+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kl(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Tm extends kl{constructor(e=1,i=1,r=32,l=1,u=!1,h=0,d=Math.PI*2){super(0,e,i,r,l,u,h,d),this.type="ConeGeometry",this.parameters={radius:e,height:i,radialSegments:r,heightSegments:l,openEnded:u,thetaStart:h,thetaLength:d}}static fromJSON(e){return new Tm(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bm extends pi{constructor(e=[],i=[],r=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:i,radius:r,detail:l};const u=[],h=[];d(l),m(r),_(),this.setAttribute("position",new _n(u,3)),this.setAttribute("normal",new _n(u.slice(),3)),this.setAttribute("uv",new _n(h,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function d(L){const N=new st,A=new st,P=new st;for(let k=0;k<i.length;k+=3)y(i[k+0],N),y(i[k+1],A),y(i[k+2],P),p(N,A,P,L)}function p(L,N,A,P){const k=P+1,B=[];for(let G=0;G<=k;G++){B[G]=[];const D=L.clone().lerp(A,G/k),C=N.clone().lerp(A,G/k),F=k-G;for(let ct=0;ct<=F;ct++)ct===0&&G===k?B[G][ct]=D:B[G][ct]=D.clone().lerp(C,ct/F)}for(let G=0;G<k;G++)for(let D=0;D<2*(k-G)-1;D++){const C=Math.floor(D/2);D%2===0?(x(B[G][C+1]),x(B[G+1][C]),x(B[G][C])):(x(B[G][C+1]),x(B[G+1][C+1]),x(B[G+1][C]))}}function m(L){const N=new st;for(let A=0;A<u.length;A+=3)N.x=u[A+0],N.y=u[A+1],N.z=u[A+2],N.normalize().multiplyScalar(L),u[A+0]=N.x,u[A+1]=N.y,u[A+2]=N.z}function _(){const L=new st;for(let N=0;N<u.length;N+=3){L.x=u[N+0],L.y=u[N+1],L.z=u[N+2];const A=M(L)/2/Math.PI+.5,P=S(L)/Math.PI+.5;h.push(A,1-P)}E(),g()}function g(){for(let L=0;L<h.length;L+=6){const N=h[L+0],A=h[L+2],P=h[L+4],k=Math.max(N,A,P),B=Math.min(N,A,P);k>.9&&B<.1&&(N<.2&&(h[L+0]+=1),A<.2&&(h[L+2]+=1),P<.2&&(h[L+4]+=1))}}function x(L){u.push(L.x,L.y,L.z)}function y(L,N){const A=L*3;N.x=e[A+0],N.y=e[A+1],N.z=e[A+2]}function E(){const L=new st,N=new st,A=new st,P=new st,k=new _e,B=new _e,G=new _e;for(let D=0,C=0;D<u.length;D+=9,C+=6){L.set(u[D+0],u[D+1],u[D+2]),N.set(u[D+3],u[D+4],u[D+5]),A.set(u[D+6],u[D+7],u[D+8]),k.set(h[C+0],h[C+1]),B.set(h[C+2],h[C+3]),G.set(h[C+4],h[C+5]),P.copy(L).add(N).add(A).divideScalar(3);const F=M(P);R(k,C+0,L,F),R(B,C+2,N,F),R(G,C+4,A,F)}}function R(L,N,A,P){P<0&&L.x===1&&(h[N]=L.x-1),A.x===0&&A.z===0&&(h[N]=P/2/Math.PI+.5)}function M(L){return Math.atan2(L.z,-L.x)}function S(L){return Math.atan2(-L.y,Math.sqrt(L.x*L.x+L.z*L.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bm(e.vertices,e.indices,e.radius,e.details)}}class Am extends bm{constructor(e=1,i=0){const r=(1+Math.sqrt(5))/2,l=1/r,u=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-l,-r,0,-l,r,0,l,-r,0,l,r,-l,-r,0,-l,r,0,l,-r,0,l,r,0,-r,0,-l,r,0,-l,-r,0,l,r,0,l],h=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(u,h,e,i),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new Am(e.radius,e.detail)}}class of extends pi{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const u=e/2,h=i/2,d=Math.floor(r),p=Math.floor(l),m=d+1,_=p+1,g=e/d,x=i/p,y=[],E=[],R=[],M=[];for(let S=0;S<_;S++){const L=S*x-h;for(let N=0;N<m;N++){const A=N*g-u;E.push(A,-L,0),R.push(0,0,1),M.push(N/d),M.push(1-S/p)}}for(let S=0;S<p;S++)for(let L=0;L<d;L++){const N=L+m*S,A=L+m*(S+1),P=L+1+m*(S+1),k=L+1+m*S;y.push(N,A,k),y.push(A,P,k)}this.setIndex(y),this.setAttribute("position",new _n(E,3)),this.setAttribute("normal",new _n(R,3)),this.setAttribute("uv",new _n(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new of(e.width,e.height,e.widthSegments,e.heightSegments)}}class Rm extends pi{constructor(e=1,i=32,r=16,l=0,u=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:r,phiStart:l,phiLength:u,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));const p=Math.min(h+d,Math.PI);let m=0;const _=[],g=new st,x=new st,y=[],E=[],R=[],M=[];for(let S=0;S<=r;S++){const L=[],N=S/r;let A=0;S===0&&h===0?A=.5/i:S===r&&p===Math.PI&&(A=-.5/i);for(let P=0;P<=i;P++){const k=P/i;g.x=-e*Math.cos(l+k*u)*Math.sin(h+N*d),g.y=e*Math.cos(h+N*d),g.z=e*Math.sin(l+k*u)*Math.sin(h+N*d),E.push(g.x,g.y,g.z),x.copy(g).normalize(),R.push(x.x,x.y,x.z),M.push(k+A,1-N),L.push(m++)}_.push(L)}for(let S=0;S<r;S++)for(let L=0;L<i;L++){const N=_[S][L+1],A=_[S][L],P=_[S+1][L],k=_[S+1][L+1];(S!==0||h>0)&&y.push(N,A,k),(S!==r-1||p<Math.PI)&&y.push(A,P,k)}this.setIndex(y),this.setAttribute("position",new _n(E,3)),this.setAttribute("normal",new _n(R,3)),this.setAttribute("uv",new _n(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rm(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ET extends wo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lS,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new la,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class TT extends wo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class bT extends wo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ES extends yn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class AT extends ES{constructor(e,i,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const hp=new en,yx=new st,Mx=new st;class RT{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=oa,this.map=null,this.mapPass=null,this.matrix=new en,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mm,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new cn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;yx.setFromMatrixPosition(e.matrixWorld),i.position.copy(yx),Mx.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(Mx),i.updateMatrixWorld(),hp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hp,i.coordinateSystem,i.reversedDepth),i.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(hp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class TS extends _S{constructor(e=-1,i=1,r=1,l=-1,u=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=u,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,u,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=r-e,h=r+e,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=m*this.view.offsetX,h=u+m*this.view.width,d-=_*this.view.offsetY,p=d-_*this.view.height}this.projectionMatrix.makeOrthographic(u,h,d,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class CT extends RT{constructor(){super(new TS(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wT extends ES{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new CT}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class DT extends Ri{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Ex(o,e,i,r){const l=UT(r);switch(i){case aS:return o*e;case mm:return o*e/l.components*l.byteLength;case gm:return o*e/l.components*l.byteLength;case sS:return o*e*2/l.components*l.byteLength;case _m:return o*e*2/l.components*l.byteLength;case rS:return o*e*3/l.components*l.byteLength;case ki:return o*e*4/l.components*l.byteLength;case vm:return o*e*4/l.components*l.byteLength;case qu:case Wu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case ju:case Zu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Pp:case Bp:return Math.max(o,16)*Math.max(e,8)/4;case zp:case Ip:return Math.max(o,8)*Math.max(e,8)/2;case Fp:case Hp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Gp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Vp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case kp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Xp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Yp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case qp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Wp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case jp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Zp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Kp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Qp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Jp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case $p:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case tm:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case em:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Ku:case nm:case im:return Math.ceil(o/4)*Math.ceil(e/4)*16;case oS:case am:return Math.ceil(o/4)*Math.ceil(e/4)*8;case rm:case sm:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function UT(o){switch(o){case oa:case eS:return{byteLength:1,components:1};case Bl:case nS:case Xl:return{byteLength:2,components:1};case dm:case pm:return{byteLength:2,components:4};case os:case hm:case ra:return{byteLength:4,components:1};case iS:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fm}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fm);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function bS(){let o=null,e=!1,i=null,r=null;function l(u,h){i(u,h),r=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(u){i=u},setContext:function(u){o=u}}}function NT(o){const e=new WeakMap;function i(d,p){const m=d.array,_=d.usage,g=m.byteLength,x=o.createBuffer();o.bindBuffer(p,x),o.bufferData(p,m,_),d.onUploadCallback();let y;if(m instanceof Float32Array)y=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)y=o.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?y=o.HALF_FLOAT:y=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)y=o.SHORT;else if(m instanceof Uint32Array)y=o.UNSIGNED_INT;else if(m instanceof Int32Array)y=o.INT;else if(m instanceof Int8Array)y=o.BYTE;else if(m instanceof Uint8Array)y=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)y=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:y,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function r(d,p,m){const _=p.array,g=p.updateRanges;if(o.bindBuffer(m,d),g.length===0)o.bufferSubData(m,0,_);else{g.sort((y,E)=>y.start-E.start);let x=0;for(let y=1;y<g.length;y++){const E=g[x],R=g[y];R.start<=E.start+E.count+1?E.count=Math.max(E.count,R.start+R.count-E.start):(++x,g[x]=R)}g.length=x+1;for(let y=0,E=g.length;y<E;y++){const R=g[y];o.bufferSubData(m,R.start*_.BYTES_PER_ELEMENT,_,R.start,R.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function u(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,i(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,d,p),m.version=d.version}}return{get:l,remove:u,update:h}}var LT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,OT=`#ifdef USE_ALPHAHASH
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
#endif`,zT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,PT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,IT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,BT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,FT=`#ifdef USE_AOMAP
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
#endif`,HT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,GT=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,VT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,XT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,YT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qT=`#ifdef USE_IRIDESCENCE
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
#endif`,WT=`#ifdef USE_BUMPMAP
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
#endif`,jT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ZT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,KT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,QT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,JT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$T=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,eb=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,nb=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,ib=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ab=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,rb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ob=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cb="gl_FragColor = linearToOutputTexel( gl_FragColor );",ub=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,hb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,db=`#ifdef USE_ENVMAP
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
#endif`,pb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,gb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_b=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sb=`#ifdef USE_GRADIENTMAP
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
}`,yb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Eb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tb=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,bb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ab=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Db=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Ub=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Nb=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Lb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ob=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ib=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vb=`#if defined( USE_POINTS_UV )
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
#endif`,kb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jb=`#ifdef USE_MORPHTARGETS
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
#endif`,Zb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Qb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Jb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$b=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,eA=`#ifdef USE_NORMALMAP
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
#endif`,nA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,iA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,aA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,lA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSEDEPTHBUF
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare , distribution.x );
		#endif
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,mA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,gA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,_A=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,vA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xA=`#ifdef USE_SKINNING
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
#endif`,SA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yA=`#ifdef USE_SKINNING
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
#endif`,MA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,EA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,TA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,AA=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,RA=`#ifdef USE_TRANSMISSION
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
#endif`,CA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,UA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const NA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,LA=`uniform sampler2D t2D;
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
}`,OA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zA=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,IA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BA=`#include <common>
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
}`,FA=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSEDEPTHBUF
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
}`,HA=`#define DISTANCE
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
}`,GA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,VA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XA=`uniform float scale;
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
}`,YA=`uniform vec3 diffuse;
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
}`,qA=`#include <common>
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
}`,WA=`uniform vec3 diffuse;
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
}`,jA=`#define LAMBERT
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
}`,ZA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,KA=`#define MATCAP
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
}`,QA=`#define MATCAP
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
}`,JA=`#define NORMAL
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
}`,$A=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,t2=`#define PHONG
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
}`,e2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,n2=`#define STANDARD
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
}`,i2=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,a2=`#define TOON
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
}`,r2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,s2=`uniform float size;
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
}`,o2=`uniform vec3 diffuse;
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
}`,l2=`#include <common>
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
}`,c2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,u2=`uniform float rotation;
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
}`,f2=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:LT,alphahash_pars_fragment:OT,alphamap_fragment:zT,alphamap_pars_fragment:PT,alphatest_fragment:IT,alphatest_pars_fragment:BT,aomap_fragment:FT,aomap_pars_fragment:HT,batching_pars_vertex:GT,batching_vertex:VT,begin_vertex:kT,beginnormal_vertex:XT,bsdfs:YT,iridescence_fragment:qT,bumpmap_pars_fragment:WT,clipping_planes_fragment:jT,clipping_planes_pars_fragment:ZT,clipping_planes_pars_vertex:KT,clipping_planes_vertex:QT,color_fragment:JT,color_pars_fragment:$T,color_pars_vertex:tb,color_vertex:eb,common:nb,cube_uv_reflection_fragment:ib,defaultnormal_vertex:ab,displacementmap_pars_vertex:rb,displacementmap_vertex:sb,emissivemap_fragment:ob,emissivemap_pars_fragment:lb,colorspace_fragment:cb,colorspace_pars_fragment:ub,envmap_fragment:fb,envmap_common_pars_fragment:hb,envmap_pars_fragment:db,envmap_pars_vertex:pb,envmap_physical_pars_fragment:bb,envmap_vertex:mb,fog_vertex:gb,fog_pars_vertex:_b,fog_fragment:vb,fog_pars_fragment:xb,gradientmap_pars_fragment:Sb,lightmap_pars_fragment:yb,lights_lambert_fragment:Mb,lights_lambert_pars_fragment:Eb,lights_pars_begin:Tb,lights_toon_fragment:Ab,lights_toon_pars_fragment:Rb,lights_phong_fragment:Cb,lights_phong_pars_fragment:wb,lights_physical_fragment:Db,lights_physical_pars_fragment:Ub,lights_fragment_begin:Nb,lights_fragment_maps:Lb,lights_fragment_end:Ob,logdepthbuf_fragment:zb,logdepthbuf_pars_fragment:Pb,logdepthbuf_pars_vertex:Ib,logdepthbuf_vertex:Bb,map_fragment:Fb,map_pars_fragment:Hb,map_particle_fragment:Gb,map_particle_pars_fragment:Vb,metalnessmap_fragment:kb,metalnessmap_pars_fragment:Xb,morphinstance_vertex:Yb,morphcolor_vertex:qb,morphnormal_vertex:Wb,morphtarget_pars_vertex:jb,morphtarget_vertex:Zb,normal_fragment_begin:Kb,normal_fragment_maps:Qb,normal_pars_fragment:Jb,normal_pars_vertex:$b,normal_vertex:tA,normalmap_pars_fragment:eA,clearcoat_normal_fragment_begin:nA,clearcoat_normal_fragment_maps:iA,clearcoat_pars_fragment:aA,iridescence_pars_fragment:rA,opaque_fragment:sA,packing:oA,premultiplied_alpha_fragment:lA,project_vertex:cA,dithering_fragment:uA,dithering_pars_fragment:fA,roughnessmap_fragment:hA,roughnessmap_pars_fragment:dA,shadowmap_pars_fragment:pA,shadowmap_pars_vertex:mA,shadowmap_vertex:gA,shadowmask_pars_fragment:_A,skinbase_vertex:vA,skinning_pars_vertex:xA,skinning_vertex:SA,skinnormal_vertex:yA,specularmap_fragment:MA,specularmap_pars_fragment:EA,tonemapping_fragment:TA,tonemapping_pars_fragment:bA,transmission_fragment:AA,transmission_pars_fragment:RA,uv_pars_fragment:CA,uv_pars_vertex:wA,uv_vertex:DA,worldpos_vertex:UA,background_vert:NA,background_frag:LA,backgroundCube_vert:OA,backgroundCube_frag:zA,cube_vert:PA,cube_frag:IA,depth_vert:BA,depth_frag:FA,distanceRGBA_vert:HA,distanceRGBA_frag:GA,equirect_vert:VA,equirect_frag:kA,linedashed_vert:XA,linedashed_frag:YA,meshbasic_vert:qA,meshbasic_frag:WA,meshlambert_vert:jA,meshlambert_frag:ZA,meshmatcap_vert:KA,meshmatcap_frag:QA,meshnormal_vert:JA,meshnormal_frag:$A,meshphong_vert:t2,meshphong_frag:e2,meshphysical_vert:n2,meshphysical_frag:i2,meshtoon_vert:a2,meshtoon_frag:r2,points_vert:s2,points_frag:o2,shadow_vert:l2,shadow_frag:c2,sprite_vert:u2,sprite_frag:f2},Yt={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},na={basic:{uniforms:Wn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Wn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Wn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Wn([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Wn([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Wn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Wn([Yt.points,Yt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Wn([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Wn([Yt.common,Yt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Wn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Wn([Yt.sprite,Yt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distanceRGBA:{uniforms:Wn([Yt.common,Yt.displacementmap,{referencePosition:{value:new st},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distanceRGBA_vert,fragmentShader:ye.distanceRGBA_frag},shadow:{uniforms:Wn([Yt.lights,Yt.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};na.physical={uniforms:Wn([na.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};const Hu={r:0,b:0,g:0},Kr=new la,h2=new en;function d2(o,e,i,r,l,u,h){const d=new Ue(0);let p=u===!0?0:1,m,_,g=null,x=0,y=null;function E(N){let A=N.isScene===!0?N.background:null;return A&&A.isTexture&&(A=(N.backgroundBlurriness>0?i:e).get(A)),A}function R(N){let A=!1;const P=E(N);P===null?S(d,p):P&&P.isColor&&(S(P,1),A=!0);const k=o.xr.getEnvironmentBlendMode();k==="additive"?r.buffers.color.setClear(0,0,0,1,h):k==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||A)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(N,A){const P=E(A);P&&(P.isCubeTexture||P.mapping===sf)?(_===void 0&&(_=new Fn(new us(1,1,1),new xr({name:"BackgroundCubeMaterial",uniforms:Ro(na.backgroundCube.uniforms),vertexShader:na.backgroundCube.vertexShader,fragmentShader:na.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(k,B,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(_)),Kr.copy(A.backgroundRotation),Kr.x*=-1,Kr.y*=-1,Kr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Kr.y*=-1,Kr.z*=-1),_.material.uniforms.envMap.value=P,_.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(h2.makeRotationFromEuler(Kr)),_.material.toneMapped=Pe.getTransfer(P.colorSpace)!==Ze,(g!==P||x!==P.version||y!==o.toneMapping)&&(_.material.needsUpdate=!0,g=P,x=P.version,y=o.toneMapping),_.layers.enableAll(),N.unshift(_,_.geometry,_.material,0,0,null)):P&&P.isTexture&&(m===void 0&&(m=new Fn(new of(2,2),new xr({name:"BackgroundMaterial",uniforms:Ro(na.background.uniforms),vertexShader:na.background.vertexShader,fragmentShader:na.background.fragmentShader,side:vr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=P,m.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,m.material.toneMapped=Pe.getTransfer(P.colorSpace)!==Ze,P.matrixAutoUpdate===!0&&P.updateMatrix(),m.material.uniforms.uvTransform.value.copy(P.matrix),(g!==P||x!==P.version||y!==o.toneMapping)&&(m.material.needsUpdate=!0,g=P,x=P.version,y=o.toneMapping),m.layers.enableAll(),N.unshift(m,m.geometry,m.material,0,0,null))}function S(N,A){N.getRGB(Hu,gS(o)),r.buffers.color.setClear(Hu.r,Hu.g,Hu.b,A,h)}function L(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(N,A=1){d.set(N),p=A,S(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(N){p=N,S(d,p)},render:R,addToRenderList:M,dispose:L}}function p2(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},l=x(null);let u=l,h=!1;function d(C,F,ct,dt,vt){let St=!1;const K=g(dt,ct,F);u!==K&&(u=K,m(u.object)),St=y(C,dt,ct,vt),St&&E(C,dt,ct,vt),vt!==null&&e.update(vt,o.ELEMENT_ARRAY_BUFFER),(St||h)&&(h=!1,A(C,F,ct,dt),vt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(vt).buffer))}function p(){return o.createVertexArray()}function m(C){return o.bindVertexArray(C)}function _(C){return o.deleteVertexArray(C)}function g(C,F,ct){const dt=ct.wireframe===!0;let vt=r[C.id];vt===void 0&&(vt={},r[C.id]=vt);let St=vt[F.id];St===void 0&&(St={},vt[F.id]=St);let K=St[dt];return K===void 0&&(K=x(p()),St[dt]=K),K}function x(C){const F=[],ct=[],dt=[];for(let vt=0;vt<i;vt++)F[vt]=0,ct[vt]=0,dt[vt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:ct,attributeDivisors:dt,object:C,attributes:{},index:null}}function y(C,F,ct,dt){const vt=u.attributes,St=F.attributes;let K=0;const ut=ct.getAttributes();for(const tt in ut)if(ut[tt].location>=0){const wt=vt[tt];let At=St[tt];if(At===void 0&&(tt==="instanceMatrix"&&C.instanceMatrix&&(At=C.instanceMatrix),tt==="instanceColor"&&C.instanceColor&&(At=C.instanceColor)),wt===void 0||wt.attribute!==At||At&&wt.data!==At.data)return!0;K++}return u.attributesNum!==K||u.index!==dt}function E(C,F,ct,dt){const vt={},St=F.attributes;let K=0;const ut=ct.getAttributes();for(const tt in ut)if(ut[tt].location>=0){let wt=St[tt];wt===void 0&&(tt==="instanceMatrix"&&C.instanceMatrix&&(wt=C.instanceMatrix),tt==="instanceColor"&&C.instanceColor&&(wt=C.instanceColor));const At={};At.attribute=wt,wt&&wt.data&&(At.data=wt.data),vt[tt]=At,K++}u.attributes=vt,u.attributesNum=K,u.index=dt}function R(){const C=u.newAttributes;for(let F=0,ct=C.length;F<ct;F++)C[F]=0}function M(C){S(C,0)}function S(C,F){const ct=u.newAttributes,dt=u.enabledAttributes,vt=u.attributeDivisors;ct[C]=1,dt[C]===0&&(o.enableVertexAttribArray(C),dt[C]=1),vt[C]!==F&&(o.vertexAttribDivisor(C,F),vt[C]=F)}function L(){const C=u.newAttributes,F=u.enabledAttributes;for(let ct=0,dt=F.length;ct<dt;ct++)F[ct]!==C[ct]&&(o.disableVertexAttribArray(ct),F[ct]=0)}function N(C,F,ct,dt,vt,St,K){K===!0?o.vertexAttribIPointer(C,F,ct,vt,St):o.vertexAttribPointer(C,F,ct,dt,vt,St)}function A(C,F,ct,dt){R();const vt=dt.attributes,St=ct.getAttributes(),K=F.defaultAttributeValues;for(const ut in St){const tt=St[ut];if(tt.location>=0){let rt=vt[ut];if(rt===void 0&&(ut==="instanceMatrix"&&C.instanceMatrix&&(rt=C.instanceMatrix),ut==="instanceColor"&&C.instanceColor&&(rt=C.instanceColor)),rt!==void 0){const wt=rt.normalized,At=rt.itemSize,Ht=e.get(rt);if(Ht===void 0)continue;const $t=Ht.buffer,X=Ht.type,Y=Ht.bytesPerElement,gt=X===o.INT||X===o.UNSIGNED_INT||rt.gpuType===hm;if(rt.isInterleavedBufferAttribute){const pt=rt.data,j=pt.stride,I=rt.offset;if(pt.isInstancedInterleavedBuffer){for(let O=0;O<tt.locationSize;O++)S(tt.location+O,pt.meshPerAttribute);C.isInstancedMesh!==!0&&dt._maxInstanceCount===void 0&&(dt._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let O=0;O<tt.locationSize;O++)M(tt.location+O);o.bindBuffer(o.ARRAY_BUFFER,$t);for(let O=0;O<tt.locationSize;O++)N(tt.location+O,At/tt.locationSize,X,wt,j*Y,(I+At/tt.locationSize*O)*Y,gt)}else{if(rt.isInstancedBufferAttribute){for(let pt=0;pt<tt.locationSize;pt++)S(tt.location+pt,rt.meshPerAttribute);C.isInstancedMesh!==!0&&dt._maxInstanceCount===void 0&&(dt._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let pt=0;pt<tt.locationSize;pt++)M(tt.location+pt);o.bindBuffer(o.ARRAY_BUFFER,$t);for(let pt=0;pt<tt.locationSize;pt++)N(tt.location+pt,At/tt.locationSize,X,wt,At*Y,At/tt.locationSize*pt*Y,gt)}}else if(K!==void 0){const wt=K[ut];if(wt!==void 0)switch(wt.length){case 2:o.vertexAttrib2fv(tt.location,wt);break;case 3:o.vertexAttrib3fv(tt.location,wt);break;case 4:o.vertexAttrib4fv(tt.location,wt);break;default:o.vertexAttrib1fv(tt.location,wt)}}}}L()}function P(){G();for(const C in r){const F=r[C];for(const ct in F){const dt=F[ct];for(const vt in dt)_(dt[vt].object),delete dt[vt];delete F[ct]}delete r[C]}}function k(C){if(r[C.id]===void 0)return;const F=r[C.id];for(const ct in F){const dt=F[ct];for(const vt in dt)_(dt[vt].object),delete dt[vt];delete F[ct]}delete r[C.id]}function B(C){for(const F in r){const ct=r[F];if(ct[C.id]===void 0)continue;const dt=ct[C.id];for(const vt in dt)_(dt[vt].object),delete dt[vt];delete ct[C.id]}}function G(){D(),h=!0,u!==l&&(u=l,m(u.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:G,resetDefaultState:D,dispose:P,releaseStatesOfGeometry:k,releaseStatesOfProgram:B,initAttributes:R,enableAttribute:M,disableUnusedAttributes:L}}function m2(o,e,i){let r;function l(m){r=m}function u(m,_){o.drawArrays(r,m,_),i.update(_,r,1)}function h(m,_,g){g!==0&&(o.drawArraysInstanced(r,m,_,g),i.update(_,r,g))}function d(m,_,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,_,0,g);let y=0;for(let E=0;E<g;E++)y+=_[E];i.update(y,r,1)}function p(m,_,g,x){if(g===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let E=0;E<m.length;E++)h(m[E],_[E],x[E]);else{y.multiDrawArraysInstancedWEBGL(r,m,0,_,0,x,0,g);let E=0;for(let R=0;R<g;R++)E+=_[R]*x[R];i.update(E,r,1)}}this.setMode=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function g2(o,e,i,r){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const B=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(B){return!(B!==ki&&r.convert(B)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(B){const G=B===Xl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(B!==oa&&r.convert(B)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==ra&&!G)}function p(B){if(B==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const _=p(m);_!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const g=i.logarithmicDepthBuffer===!0,x=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),y=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),L=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),N=o.getParameter(o.MAX_VARYING_VECTORS),A=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),P=E>0,k=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:g,reversedDepthBuffer:x,maxTextures:y,maxVertexTextures:E,maxTextureSize:R,maxCubemapSize:M,maxAttributes:S,maxVertexUniforms:L,maxVaryings:N,maxFragmentUniforms:A,vertexTextures:P,maxSamples:k}}function _2(o){const e=this;let i=null,r=0,l=!1,u=!1;const h=new Jr,d=new Se,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,x){const y=g.length!==0||x||r!==0||l;return l=x,r=g.length,y},this.beginShadows=function(){u=!0,_(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(g,x){i=_(g,x,0)},this.setState=function(g,x,y){const E=g.clippingPlanes,R=g.clipIntersection,M=g.clipShadows,S=o.get(g);if(!l||E===null||E.length===0||u&&!M)u?_(null):m();else{const L=u?0:r,N=L*4;let A=S.clippingState||null;p.value=A,A=_(E,x,N,y);for(let P=0;P!==N;++P)A[P]=i[P];S.clippingState=A,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=L}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function _(g,x,y,E){const R=g!==null?g.length:0;let M=null;if(R!==0){if(M=p.value,E!==!0||M===null){const S=y+R*4,L=x.matrixWorldInverse;d.getNormalMatrix(L),(M===null||M.length<S)&&(M=new Float32Array(S));for(let N=0,A=y;N!==R;++N,A+=4)h.copy(g[N]).applyMatrix4(L,d),h.normal.toArray(M,A),M[A+3]=h.constant}p.value=M,p.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,M}}function v2(o){let e=new WeakMap;function i(h,d){return d===Up?h.mapping=To:d===Np&&(h.mapping=bo),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===Up||d===Np)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const m=new hT(p.height);return m.fromEquirectangularTexture(o,h),e.set(h,m),h.addEventListener("dispose",l),i(m.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){e=new WeakMap}return{get:r,dispose:u}}const _o=4,Tx=[.125,.215,.35,.446,.526,.582],es=20,dp=new TS,bx=new Ue;let pp=null,mp=0,gp=0,_p=!1;const $r=(1+Math.sqrt(5))/2,go=1/$r,Ax=[new st(-$r,go,0),new st($r,go,0),new st(-go,0,$r),new st(go,0,$r),new st(0,$r,-go),new st(0,$r,go),new st(-1,1,-1),new st(1,1,-1),new st(-1,1,1),new st(1,1,1)],x2=new st;class Rx{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,r=.1,l=100,u={}){const{size:h=256,position:d=x2}=u;pp=this._renderer.getRenderTarget(),mp=this._renderer.getActiveCubeFace(),gp=this._renderer.getActiveMipmapLevel(),_p=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,r,l,p,d),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pp,mp,gp),this._renderer.xr.enabled=_p,e.scissorTest=!1,Gu(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===To||e.mapping===bo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pp=this._renderer.getRenderTarget(),mp=this._renderer.getActiveCubeFace(),gp=this._renderer.getActiveMipmapLevel(),_p=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:aa,minFilter:aa,generateMipmaps:!1,type:Xl,format:ki,colorSpace:Ao,depthBuffer:!1},l=Cx(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cx(e,i,r);const{_lodMax:u}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=S2(u)),this._blurMaterial=y2(u,e,i)}return l}_compileMaterial(e){const i=new Fn(this._lodPlanes[0],e);this._renderer.compile(i,dp)}_sceneToCubeUV(e,i,r,l,u){const p=new Ri(90,1,i,r),m=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],g=this._renderer,x=g.autoClear,y=g.toneMapping;g.getClearColor(bx),g.toneMapping=gr,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(l),g.clearDepth(),g.setRenderTarget(null));const R=new as({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1}),M=new Fn(new us,R);let S=!1;const L=e.background;L?L.isColor&&(R.color.copy(L),e.background=null,S=!0):(R.color.copy(bx),S=!0);for(let N=0;N<6;N++){const A=N%3;A===0?(p.up.set(0,m[N],0),p.position.set(u.x,u.y,u.z),p.lookAt(u.x+_[N],u.y,u.z)):A===1?(p.up.set(0,0,m[N]),p.position.set(u.x,u.y,u.z),p.lookAt(u.x,u.y+_[N],u.z)):(p.up.set(0,m[N],0),p.position.set(u.x,u.y,u.z),p.lookAt(u.x,u.y,u.z+_[N]));const P=this._cubeSize;Gu(l,A*P,N>2?P:0,P,P),g.setRenderTarget(l),S&&g.render(M,p),g.render(e,p)}M.geometry.dispose(),M.material.dispose(),g.toneMapping=y,g.autoClear=x,e.background=L}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===To||e.mapping===bo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wx());const u=l?this._cubemapMaterial:this._equirectMaterial,h=new Fn(this._lodPlanes[0],u),d=u.uniforms;d.envMap.value=e;const p=this._cubeSize;Gu(i,0,0,3*p,2*p),r.setRenderTarget(i),r.render(h,dp)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let u=1;u<l;u++){const h=Math.sqrt(this._sigmas[u]*this._sigmas[u]-this._sigmas[u-1]*this._sigmas[u-1]),d=Ax[(l-u-1)%Ax.length];this._blur(e,u-1,u,h,d)}i.autoClear=r}_blur(e,i,r,l,u){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,r,l,"latitudinal",u),this._halfBlur(h,e,r,r,l,"longitudinal",u)}_halfBlur(e,i,r,l,u,h,d){const p=this._renderer,m=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,g=new Fn(this._lodPlanes[l],m),x=m.uniforms,y=this._sizeLods[r]-1,E=isFinite(u)?Math.PI/(2*y):2*Math.PI/(2*es-1),R=u/E,M=isFinite(u)?1+Math.floor(_*R):es;M>es&&console.warn(`sigmaRadians, ${u}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${es}`);const S=[];let L=0;for(let B=0;B<es;++B){const G=B/R,D=Math.exp(-G*G/2);S.push(D),B===0?L+=D:B<M&&(L+=2*D)}for(let B=0;B<S.length;B++)S[B]=S[B]/L;x.envMap.value=e.texture,x.samples.value=M,x.weights.value=S,x.latitudinal.value=h==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:N}=this;x.dTheta.value=E,x.mipInt.value=N-r;const A=this._sizeLods[l],P=3*A*(l>N-_o?l-N+_o:0),k=4*(this._cubeSize-A);Gu(i,P,k,3*A,2*A),p.setRenderTarget(i),p.render(g,dp)}}function S2(o){const e=[],i=[],r=[];let l=o;const u=o-_o+1+Tx.length;for(let h=0;h<u;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>o-_o?p=Tx[h-o+_o-1]:h===0&&(p=0),r.push(p);const m=1/(d-2),_=-m,g=1+m,x=[_,_,g,_,g,g,_,_,g,g,_,g],y=6,E=6,R=3,M=2,S=1,L=new Float32Array(R*E*y),N=new Float32Array(M*E*y),A=new Float32Array(S*E*y);for(let k=0;k<y;k++){const B=k%3*2/3-1,G=k>2?0:-1,D=[B,G,0,B+2/3,G,0,B+2/3,G+1,0,B,G,0,B+2/3,G+1,0,B,G+1,0];L.set(D,R*E*k),N.set(x,M*E*k);const C=[k,k,k,k,k,k];A.set(C,S*E*k)}const P=new pi;P.setAttribute("position",new Di(L,R)),P.setAttribute("uv",new Di(N,M)),P.setAttribute("faceIndex",new Di(A,S)),e.push(P),l>_o&&l--}return{lodPlanes:e,sizeLods:i,sigmas:r}}function Cx(o,e,i){const r=new ls(o,e,i);return r.texture.mapping=sf,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Gu(o,e,i,r,l){o.viewport.set(e,i,r,l),o.scissor.set(e,i,r,l)}function y2(o,e,i){const r=new Float32Array(es),l=new st(0,1,0);return new xr({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Cm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:mr,depthTest:!1,depthWrite:!1})}function wx(){return new xr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:mr,depthTest:!1,depthWrite:!1})}function Dx(){return new xr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mr,depthTest:!1,depthWrite:!1})}function Cm(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function M2(o){let e=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const p=d.mapping,m=p===Up||p===Np,_=p===To||p===bo;if(m||_){let g=e.get(d);const x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new Rx(o)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const y=d.image;return m&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new Rx(o)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function l(d){let p=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&p++;return p===m}function u(d){const p=d.target;p.removeEventListener("dispose",u);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function E2(o){const e={};function i(r){if(e[r]!==void 0)return e[r];let l;switch(r){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(r)}return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&yo("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function T2(o,e,i,r){const l={},u=new WeakMap;function h(g){const x=g.target;x.index!==null&&e.remove(x.index);for(const E in x.attributes)e.remove(x.attributes[E]);x.removeEventListener("dispose",h),delete l[x.id];const y=u.get(x);y&&(e.remove(y),u.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function d(g,x){return l[x.id]===!0||(x.addEventListener("dispose",h),l[x.id]=!0,i.memory.geometries++),x}function p(g){const x=g.attributes;for(const y in x)e.update(x[y],o.ARRAY_BUFFER)}function m(g){const x=[],y=g.index,E=g.attributes.position;let R=0;if(y!==null){const L=y.array;R=y.version;for(let N=0,A=L.length;N<A;N+=3){const P=L[N+0],k=L[N+1],B=L[N+2];x.push(P,k,k,B,B,P)}}else if(E!==void 0){const L=E.array;R=E.version;for(let N=0,A=L.length/3-1;N<A;N+=3){const P=N+0,k=N+1,B=N+2;x.push(P,k,k,B,B,P)}}else return;const M=new(uS(x)?mS:pS)(x,1);M.version=R;const S=u.get(g);S&&e.remove(S),u.set(g,M)}function _(g){const x=u.get(g);if(x){const y=g.index;y!==null&&x.version<y.version&&m(g)}else m(g);return u.get(g)}return{get:d,update:p,getWireframeAttribute:_}}function b2(o,e,i){let r;function l(x){r=x}let u,h;function d(x){u=x.type,h=x.bytesPerElement}function p(x,y){o.drawElements(r,y,u,x*h),i.update(y,r,1)}function m(x,y,E){E!==0&&(o.drawElementsInstanced(r,y,u,x*h,E),i.update(y,r,E))}function _(x,y,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,y,0,u,x,0,E);let M=0;for(let S=0;S<E;S++)M+=y[S];i.update(M,r,1)}function g(x,y,E,R){if(E===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let S=0;S<x.length;S++)m(x[S]/h,y[S],R[S]);else{M.multiDrawElementsInstancedWEBGL(r,y,0,u,x,0,R,0,E);let S=0;for(let L=0;L<E;L++)S+=y[L]*R[L];i.update(S,r,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=_,this.renderMultiDrawInstances=g}function A2(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(u,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(u/3);break;case o.LINES:i.lines+=d*(u/2);break;case o.LINE_STRIP:i.lines+=d*(u-1);break;case o.LINE_LOOP:i.lines+=d*u;break;case o.POINTS:i.points+=d*u;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function R2(o,e,i){const r=new WeakMap,l=new cn;function u(h,d,p){const m=h.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=_!==void 0?_.length:0;let x=r.get(d);if(x===void 0||x.count!==g){let C=function(){G.dispose(),r.delete(d),d.removeEventListener("dispose",C)};var y=C;x!==void 0&&x.texture.dispose();const E=d.morphAttributes.position!==void 0,R=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],L=d.morphAttributes.normal||[],N=d.morphAttributes.color||[];let A=0;E===!0&&(A=1),R===!0&&(A=2),M===!0&&(A=3);let P=d.attributes.position.count*A,k=1;P>e.maxTextureSize&&(k=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const B=new Float32Array(P*k*4*g),G=new fS(B,P,k,g);G.type=ra,G.needsUpdate=!0;const D=A*4;for(let F=0;F<g;F++){const ct=S[F],dt=L[F],vt=N[F],St=P*k*4*F;for(let K=0;K<ct.count;K++){const ut=K*D;E===!0&&(l.fromBufferAttribute(ct,K),B[St+ut+0]=l.x,B[St+ut+1]=l.y,B[St+ut+2]=l.z,B[St+ut+3]=0),R===!0&&(l.fromBufferAttribute(dt,K),B[St+ut+4]=l.x,B[St+ut+5]=l.y,B[St+ut+6]=l.z,B[St+ut+7]=0),M===!0&&(l.fromBufferAttribute(vt,K),B[St+ut+8]=l.x,B[St+ut+9]=l.y,B[St+ut+10]=l.z,B[St+ut+11]=vt.itemSize===4?l.w:1)}}x={count:g,texture:G,size:new _e(P,k)},r.set(d,x),d.addEventListener("dispose",C)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let E=0;for(let M=0;M<m.length;M++)E+=m[M];const R=d.morphTargetsRelative?1:1-E;p.getUniforms().setValue(o,"morphTargetBaseInfluence",R),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:u}}function C2(o,e,i,r){let l=new WeakMap;function u(p){const m=r.render.frame,_=p.geometry,g=e.get(p,_);if(l.get(g)!==m&&(e.update(g),l.set(g,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==m&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,m))),p.isSkinnedMesh){const x=p.skeleton;l.get(x)!==m&&(x.update(),l.set(x,m))}return g}function h(){l=new WeakMap}function d(p){const m=p.target;m.removeEventListener("dispose",d),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:u,dispose:h}}const AS=new Hn,Ux=new MS(1,1),RS=new fS,CS=new jE,wS=new vS,Nx=[],Lx=[],Ox=new Float32Array(16),zx=new Float32Array(9),Px=new Float32Array(4);function Do(o,e,i){const r=o[0];if(r<=0||r>0)return o;const l=e*i;let u=Nx[l];if(u===void 0&&(u=new Float32Array(l),Nx[l]=u),e!==0){r.toArray(u,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(u,d)}return u}function Mn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function En(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function lf(o,e){let i=Lx[e];i===void 0&&(i=new Int32Array(e),Lx[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function w2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function D2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Mn(i,e))return;o.uniform2fv(this.addr,e),En(i,e)}}function U2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Mn(i,e))return;o.uniform3fv(this.addr,e),En(i,e)}}function N2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Mn(i,e))return;o.uniform4fv(this.addr,e),En(i,e)}}function L2(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(Mn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),En(i,e)}else{if(Mn(i,r))return;Px.set(r),o.uniformMatrix2fv(this.addr,!1,Px),En(i,r)}}function O2(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(Mn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),En(i,e)}else{if(Mn(i,r))return;zx.set(r),o.uniformMatrix3fv(this.addr,!1,zx),En(i,r)}}function z2(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(Mn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),En(i,e)}else{if(Mn(i,r))return;Ox.set(r),o.uniformMatrix4fv(this.addr,!1,Ox),En(i,r)}}function P2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function I2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Mn(i,e))return;o.uniform2iv(this.addr,e),En(i,e)}}function B2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Mn(i,e))return;o.uniform3iv(this.addr,e),En(i,e)}}function F2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Mn(i,e))return;o.uniform4iv(this.addr,e),En(i,e)}}function H2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function G2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Mn(i,e))return;o.uniform2uiv(this.addr,e),En(i,e)}}function V2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Mn(i,e))return;o.uniform3uiv(this.addr,e),En(i,e)}}function k2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Mn(i,e))return;o.uniform4uiv(this.addr,e),En(i,e)}}function X2(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);let u;this.type===o.SAMPLER_2D_SHADOW?(Ux.compareFunction=cS,u=Ux):u=AS,i.setTexture2D(e||u,l)}function Y2(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||CS,l)}function q2(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||wS,l)}function W2(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||RS,l)}function j2(o){switch(o){case 5126:return w2;case 35664:return D2;case 35665:return U2;case 35666:return N2;case 35674:return L2;case 35675:return O2;case 35676:return z2;case 5124:case 35670:return P2;case 35667:case 35671:return I2;case 35668:case 35672:return B2;case 35669:case 35673:return F2;case 5125:return H2;case 36294:return G2;case 36295:return V2;case 36296:return k2;case 35678:case 36198:case 36298:case 36306:case 35682:return X2;case 35679:case 36299:case 36307:return Y2;case 35680:case 36300:case 36308:case 36293:return q2;case 36289:case 36303:case 36311:case 36292:return W2}}function Z2(o,e){o.uniform1fv(this.addr,e)}function K2(o,e){const i=Do(e,this.size,2);o.uniform2fv(this.addr,i)}function Q2(o,e){const i=Do(e,this.size,3);o.uniform3fv(this.addr,i)}function J2(o,e){const i=Do(e,this.size,4);o.uniform4fv(this.addr,i)}function $2(o,e){const i=Do(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function tR(o,e){const i=Do(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function eR(o,e){const i=Do(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function nR(o,e){o.uniform1iv(this.addr,e)}function iR(o,e){o.uniform2iv(this.addr,e)}function aR(o,e){o.uniform3iv(this.addr,e)}function rR(o,e){o.uniform4iv(this.addr,e)}function sR(o,e){o.uniform1uiv(this.addr,e)}function oR(o,e){o.uniform2uiv(this.addr,e)}function lR(o,e){o.uniform3uiv(this.addr,e)}function cR(o,e){o.uniform4uiv(this.addr,e)}function uR(o,e,i){const r=this.cache,l=e.length,u=lf(i,l);Mn(r,u)||(o.uniform1iv(this.addr,u),En(r,u));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||AS,u[h])}function fR(o,e,i){const r=this.cache,l=e.length,u=lf(i,l);Mn(r,u)||(o.uniform1iv(this.addr,u),En(r,u));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||CS,u[h])}function hR(o,e,i){const r=this.cache,l=e.length,u=lf(i,l);Mn(r,u)||(o.uniform1iv(this.addr,u),En(r,u));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||wS,u[h])}function dR(o,e,i){const r=this.cache,l=e.length,u=lf(i,l);Mn(r,u)||(o.uniform1iv(this.addr,u),En(r,u));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||RS,u[h])}function pR(o){switch(o){case 5126:return Z2;case 35664:return K2;case 35665:return Q2;case 35666:return J2;case 35674:return $2;case 35675:return tR;case 35676:return eR;case 5124:case 35670:return nR;case 35667:case 35671:return iR;case 35668:case 35672:return aR;case 35669:case 35673:return rR;case 5125:return sR;case 36294:return oR;case 36295:return lR;case 36296:return cR;case 35678:case 36198:case 36298:case 36306:case 35682:return uR;case 35679:case 36299:case 36307:return fR;case 35680:case 36300:case 36308:case 36293:return hR;case 36289:case 36303:case 36311:case 36292:return dR}}class mR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=j2(i.type)}}class gR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=pR(i.type)}}class _R{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let u=0,h=l.length;u!==h;++u){const d=l[u];d.setValue(e,i[d.id],r)}}}const vp=/(\w+)(\])?(\[|\.)?/g;function Ix(o,e){o.seq.push(e),o.map[e.id]=e}function vR(o,e,i){const r=o.name,l=r.length;for(vp.lastIndex=0;;){const u=vp.exec(r),h=vp.lastIndex;let d=u[1];const p=u[2]==="]",m=u[3];if(p&&(d=d|0),m===void 0||m==="["&&h+2===l){Ix(i,m===void 0?new mR(d,o,e):new gR(d,o,e));break}else{let g=i.map[d];g===void 0&&(g=new _R(d),Ix(i,g)),i=g}}}class Qu{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const u=e.getActiveUniform(i,l),h=e.getUniformLocation(i,u.name);vR(u,h,this)}}setValue(e,i,r,l){const u=this.map[i];u!==void 0&&u.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let u=0,h=i.length;u!==h;++u){const d=i[u],p=r[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,u=e.length;l!==u;++l){const h=e[l];h.id in i&&r.push(h)}return r}}function Bx(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const xR=37297;let SR=0;function yR(o,e){const i=o.split(`
`),r=[],l=Math.max(e-6,0),u=Math.min(e+6,i.length);for(let h=l;h<u;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const Fx=new Se;function MR(o){Pe._getMatrix(Fx,Pe.workingColorSpace,o);const e=`mat3( ${Fx.elements.map(i=>i.toFixed(4))} )`;switch(Pe.getTransfer(o)){case ef:return[e,"LinearTransferOETF"];case Ze:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Hx(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),u=(o.getShaderInfoLog(e)||"").trim();if(r&&u==="")return"";const h=/ERROR: 0:(\d+)/.exec(u);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+u+`

`+yR(o.getShaderSource(e),d)}else return u}function ER(o,e){const i=MR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function TR(o,e){let i;switch(e){case oE:i="Linear";break;case lE:i="Reinhard";break;case cE:i="Cineon";break;case $x:i="ACESFilmic";break;case fE:i="AgX";break;case hE:i="Neutral";break;case uE:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Vu=new st;function bR(){Pe.getLuminanceCoefficients(Vu);const o=Vu.x.toFixed(4),e=Vu.y.toFixed(4),i=Vu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function AR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ll).join(`
`)}function RR(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function CR(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const u=o.getActiveAttrib(e,l),h=u.name;let d=1;u.type===o.FLOAT_MAT2&&(d=2),u.type===o.FLOAT_MAT3&&(d=3),u.type===o.FLOAT_MAT4&&(d=4),i[h]={type:u.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function Ll(o){return o!==""}function Gx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const wR=/^[ \t]*#include +<([\w\d./]+)>/gm;function lm(o){return o.replace(wR,UR)}const DR=new Map;function UR(o,e){let i=ye[e];if(i===void 0){const r=DR.get(e);if(r!==void 0)i=ye[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return lm(i)}const NR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kx(o){return o.replace(NR,LR)}function LR(o,e,i,r){let l="";for(let u=parseInt(e);u<parseInt(i);u++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function Xx(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function OR(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Qx?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===H1?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Da&&(e="SHADOWMAP_TYPE_VSM"),e}function zR(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case To:case bo:e="ENVMAP_TYPE_CUBE";break;case sf:e="ENVMAP_TYPE_CUBE_UV";break}return e}function PR(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case bo:e="ENVMAP_MODE_REFRACTION";break}return e}function IR(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Jx:e="ENVMAP_BLENDING_MULTIPLY";break;case rE:e="ENVMAP_BLENDING_MIX";break;case sE:e="ENVMAP_BLENDING_ADD";break}return e}function BR(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function FR(o,e,i,r){const l=o.getContext(),u=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=OR(i),m=zR(i),_=PR(i),g=IR(i),x=BR(i),y=AR(i),E=RR(u),R=l.createProgram();let M,S,L=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Ll).join(`
`),M.length>0&&(M+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Ll).join(`
`),S.length>0&&(S+=`
`)):(M=[Xx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ll).join(`
`),S=[Xx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+_:"",i.envMap?"#define "+g:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==gr?"#define TONE_MAPPING":"",i.toneMapping!==gr?ye.tonemapping_pars_fragment:"",i.toneMapping!==gr?TR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,ER("linearToOutputTexel",i.outputColorSpace),bR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ll).join(`
`)),h=lm(h),h=Gx(h,i),h=Vx(h,i),d=lm(d),d=Gx(d,i),d=Vx(d,i),h=kx(h),d=kx(d),i.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,M=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,S=["#define varying in",i.glslVersion===Qv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Qv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const N=L+M+h,A=L+S+d,P=Bx(l,l.VERTEX_SHADER,N),k=Bx(l,l.FRAGMENT_SHADER,A);l.attachShader(R,P),l.attachShader(R,k),i.index0AttributeName!==void 0?l.bindAttribLocation(R,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(R,0,"position"),l.linkProgram(R);function B(F){if(o.debug.checkShaderErrors){const ct=l.getProgramInfoLog(R)||"",dt=l.getShaderInfoLog(P)||"",vt=l.getShaderInfoLog(k)||"",St=ct.trim(),K=dt.trim(),ut=vt.trim();let tt=!0,rt=!0;if(l.getProgramParameter(R,l.LINK_STATUS)===!1)if(tt=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,R,P,k);else{const wt=Hx(l,P,"vertex"),At=Hx(l,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(R,l.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+St+`
`+wt+`
`+At)}else St!==""?console.warn("THREE.WebGLProgram: Program Info Log:",St):(K===""||ut==="")&&(rt=!1);rt&&(F.diagnostics={runnable:tt,programLog:St,vertexShader:{log:K,prefix:M},fragmentShader:{log:ut,prefix:S}})}l.deleteShader(P),l.deleteShader(k),G=new Qu(l,R),D=CR(l,R)}let G;this.getUniforms=function(){return G===void 0&&B(this),G};let D;this.getAttributes=function(){return D===void 0&&B(this),D};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=l.getProgramParameter(R,xR)),C},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=SR++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=P,this.fragmentShader=k,this}let HR=0;class GR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(i),u=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(u)===!1&&(h.add(u),u.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new VR(e),i.set(e,r)),r}}class VR{constructor(e){this.id=HR++,this.code=e,this.usedTimes=0}}function kR(o,e,i,r,l,u,h){const d=new hS,p=new GR,m=new Set,_=[],g=l.logarithmicDepthBuffer,x=l.vertexTextures;let y=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(D){return m.add(D),D===0?"uv":`uv${D}`}function M(D,C,F,ct,dt){const vt=ct.fog,St=dt.geometry,K=D.isMeshStandardMaterial?ct.environment:null,ut=(D.isMeshStandardMaterial?i:e).get(D.envMap||K),tt=ut&&ut.mapping===sf?ut.image.height:null,rt=E[D.type];D.precision!==null&&(y=l.getMaxPrecision(D.precision),y!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",y,"instead."));const wt=St.morphAttributes.position||St.morphAttributes.normal||St.morphAttributes.color,At=wt!==void 0?wt.length:0;let Ht=0;St.morphAttributes.position!==void 0&&(Ht=1),St.morphAttributes.normal!==void 0&&(Ht=2),St.morphAttributes.color!==void 0&&(Ht=3);let $t,X,Y,gt;if(rt){const Re=na[rt];$t=Re.vertexShader,X=Re.fragmentShader}else $t=D.vertexShader,X=D.fragmentShader,p.update(D),Y=p.getVertexShaderID(D),gt=p.getFragmentShaderID(D);const pt=o.getRenderTarget(),j=o.state.buffers.depth.getReversed(),I=dt.isInstancedMesh===!0,O=dt.isBatchedMesh===!0,V=!!D.map,Q=!!D.matcap,U=!!ut,xt=!!D.aoMap,q=!!D.lightMap,Ct=!!D.bumpMap,ft=!!D.normalMap,Et=!!D.displacementMap,Rt=!!D.emissiveMap,Wt=!!D.metalnessMap,le=!!D.roughnessMap,pe=D.anisotropy>0,z=D.clearcoat>0,b=D.dispersion>0,ot=D.iridescence>0,yt=D.sheen>0,Nt=D.transmission>0,Mt=pe&&!!D.anisotropyMap,Kt=z&&!!D.clearcoatMap,It=z&&!!D.clearcoatNormalMap,ee=z&&!!D.clearcoatRoughnessMap,ie=ot&&!!D.iridescenceMap,zt=ot&&!!D.iridescenceThicknessMap,Vt=yt&&!!D.sheenColorMap,ue=yt&&!!D.sheenRoughnessMap,ne=!!D.specularMap,kt=!!D.specularColorMap,ge=!!D.specularIntensityMap,Z=Nt&&!!D.transmissionMap,Pt=Nt&&!!D.thicknessMap,Ft=!!D.gradientMap,Zt=!!D.alphaMap,Lt=D.alphaTest>0,Dt=!!D.alphaHash,te=!!D.extensions;let me=gr;D.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(me=o.toneMapping);const We={shaderID:rt,shaderType:D.type,shaderName:D.name,vertexShader:$t,fragmentShader:X,defines:D.defines,customVertexShaderID:Y,customFragmentShaderID:gt,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:y,batching:O,batchingColor:O&&dt._colorsTexture!==null,instancing:I,instancingColor:I&&dt.instanceColor!==null,instancingMorph:I&&dt.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:pt===null?o.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Ao,alphaToCoverage:!!D.alphaToCoverage,map:V,matcap:Q,envMap:U,envMapMode:U&&ut.mapping,envMapCubeUVHeight:tt,aoMap:xt,lightMap:q,bumpMap:Ct,normalMap:ft,displacementMap:x&&Et,emissiveMap:Rt,normalMapObjectSpace:ft&&D.normalMapType===gE,normalMapTangentSpace:ft&&D.normalMapType===lS,metalnessMap:Wt,roughnessMap:le,anisotropy:pe,anisotropyMap:Mt,clearcoat:z,clearcoatMap:Kt,clearcoatNormalMap:It,clearcoatRoughnessMap:ee,dispersion:b,iridescence:ot,iridescenceMap:ie,iridescenceThicknessMap:zt,sheen:yt,sheenColorMap:Vt,sheenRoughnessMap:ue,specularMap:ne,specularColorMap:kt,specularIntensityMap:ge,transmission:Nt,transmissionMap:Z,thicknessMap:Pt,gradientMap:Ft,opaque:D.transparent===!1&&D.blending===So&&D.alphaToCoverage===!1,alphaMap:Zt,alphaTest:Lt,alphaHash:Dt,combine:D.combine,mapUv:V&&R(D.map.channel),aoMapUv:xt&&R(D.aoMap.channel),lightMapUv:q&&R(D.lightMap.channel),bumpMapUv:Ct&&R(D.bumpMap.channel),normalMapUv:ft&&R(D.normalMap.channel),displacementMapUv:Et&&R(D.displacementMap.channel),emissiveMapUv:Rt&&R(D.emissiveMap.channel),metalnessMapUv:Wt&&R(D.metalnessMap.channel),roughnessMapUv:le&&R(D.roughnessMap.channel),anisotropyMapUv:Mt&&R(D.anisotropyMap.channel),clearcoatMapUv:Kt&&R(D.clearcoatMap.channel),clearcoatNormalMapUv:It&&R(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&R(D.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&R(D.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&R(D.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&R(D.sheenColorMap.channel),sheenRoughnessMapUv:ue&&R(D.sheenRoughnessMap.channel),specularMapUv:ne&&R(D.specularMap.channel),specularColorMapUv:kt&&R(D.specularColorMap.channel),specularIntensityMapUv:ge&&R(D.specularIntensityMap.channel),transmissionMapUv:Z&&R(D.transmissionMap.channel),thicknessMapUv:Pt&&R(D.thicknessMap.channel),alphaMapUv:Zt&&R(D.alphaMap.channel),vertexTangents:!!St.attributes.tangent&&(ft||pe),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!St.attributes.color&&St.attributes.color.itemSize===4,pointsUvs:dt.isPoints===!0&&!!St.attributes.uv&&(V||Zt),fog:!!vt,useFog:D.fog===!0,fogExp2:!!vt&&vt.isFogExp2,flatShading:D.flatShading===!0&&D.wireframe===!1,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:j,skinning:dt.isSkinnedMesh===!0,morphTargets:St.morphAttributes.position!==void 0,morphNormals:St.morphAttributes.normal!==void 0,morphColors:St.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Ht,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:D.dithering,shadowMapEnabled:o.shadowMap.enabled&&F.length>0,shadowMapType:o.shadowMap.type,toneMapping:me,decodeVideoTexture:V&&D.map.isVideoTexture===!0&&Pe.getTransfer(D.map.colorSpace)===Ze,decodeVideoTextureEmissive:Rt&&D.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(D.emissiveMap.colorSpace)===Ze,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===Ua,flipSided:D.side===ei,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:te&&D.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&D.extensions.multiDraw===!0||O)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return We.vertexUv1s=m.has(1),We.vertexUv2s=m.has(2),We.vertexUv3s=m.has(3),m.clear(),We}function S(D){const C=[];if(D.shaderID?C.push(D.shaderID):(C.push(D.customVertexShaderID),C.push(D.customFragmentShaderID)),D.defines!==void 0)for(const F in D.defines)C.push(F),C.push(D.defines[F]);return D.isRawShaderMaterial===!1&&(L(C,D),N(C,D),C.push(o.outputColorSpace)),C.push(D.customProgramCacheKey),C.join()}function L(D,C){D.push(C.precision),D.push(C.outputColorSpace),D.push(C.envMapMode),D.push(C.envMapCubeUVHeight),D.push(C.mapUv),D.push(C.alphaMapUv),D.push(C.lightMapUv),D.push(C.aoMapUv),D.push(C.bumpMapUv),D.push(C.normalMapUv),D.push(C.displacementMapUv),D.push(C.emissiveMapUv),D.push(C.metalnessMapUv),D.push(C.roughnessMapUv),D.push(C.anisotropyMapUv),D.push(C.clearcoatMapUv),D.push(C.clearcoatNormalMapUv),D.push(C.clearcoatRoughnessMapUv),D.push(C.iridescenceMapUv),D.push(C.iridescenceThicknessMapUv),D.push(C.sheenColorMapUv),D.push(C.sheenRoughnessMapUv),D.push(C.specularMapUv),D.push(C.specularColorMapUv),D.push(C.specularIntensityMapUv),D.push(C.transmissionMapUv),D.push(C.thicknessMapUv),D.push(C.combine),D.push(C.fogExp2),D.push(C.sizeAttenuation),D.push(C.morphTargetsCount),D.push(C.morphAttributeCount),D.push(C.numDirLights),D.push(C.numPointLights),D.push(C.numSpotLights),D.push(C.numSpotLightMaps),D.push(C.numHemiLights),D.push(C.numRectAreaLights),D.push(C.numDirLightShadows),D.push(C.numPointLightShadows),D.push(C.numSpotLightShadows),D.push(C.numSpotLightShadowsWithMaps),D.push(C.numLightProbes),D.push(C.shadowMapType),D.push(C.toneMapping),D.push(C.numClippingPlanes),D.push(C.numClipIntersection),D.push(C.depthPacking)}function N(D,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),C.gradientMap&&d.enable(22),D.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reversedDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),D.push(d.mask)}function A(D){const C=E[D.type];let F;if(C){const ct=na[C];F=lT.clone(ct.uniforms)}else F=D.uniforms;return F}function P(D,C){let F;for(let ct=0,dt=_.length;ct<dt;ct++){const vt=_[ct];if(vt.cacheKey===C){F=vt,++F.usedTimes;break}}return F===void 0&&(F=new FR(o,C,D,u),_.push(F)),F}function k(D){if(--D.usedTimes===0){const C=_.indexOf(D);_[C]=_[_.length-1],_.pop(),D.destroy()}}function B(D){p.remove(D)}function G(){p.dispose()}return{getParameters:M,getProgramCacheKey:S,getUniforms:A,acquireProgram:P,releaseProgram:k,releaseShaderCache:B,programs:_,dispose:G}}function XR(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function u(){o=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:u}}function YR(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Yx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function qx(){const o=[];let e=0;const i=[],r=[],l=[];function u(){e=0,i.length=0,r.length=0,l.length=0}function h(g,x,y,E,R,M){let S=o[e];return S===void 0?(S={id:g.id,object:g,geometry:x,material:y,groupOrder:E,renderOrder:g.renderOrder,z:R,group:M},o[e]=S):(S.id=g.id,S.object=g,S.geometry=x,S.material=y,S.groupOrder=E,S.renderOrder=g.renderOrder,S.z=R,S.group=M),e++,S}function d(g,x,y,E,R,M){const S=h(g,x,y,E,R,M);y.transmission>0?r.push(S):y.transparent===!0?l.push(S):i.push(S)}function p(g,x,y,E,R,M){const S=h(g,x,y,E,R,M);y.transmission>0?r.unshift(S):y.transparent===!0?l.unshift(S):i.unshift(S)}function m(g,x){i.length>1&&i.sort(g||YR),r.length>1&&r.sort(x||Yx),l.length>1&&l.sort(x||Yx)}function _(){for(let g=e,x=o.length;g<x;g++){const y=o[g];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:i,transmissive:r,transparent:l,init:u,push:d,unshift:p,finish:_,sort:m}}function qR(){let o=new WeakMap;function e(r,l){const u=o.get(r);let h;return u===void 0?(h=new qx,o.set(r,[h])):l>=u.length?(h=new qx,u.push(h)):h=u[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function WR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new st,color:new Ue};break;case"SpotLight":i={position:new st,direction:new st,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new st,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":i={direction:new st,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":i={color:new Ue,position:new st,halfWidth:new st,halfHeight:new st};break}return o[e.id]=i,i}}}function jR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let ZR=0;function KR(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function QR(o){const e=new WR,i=jR(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new st);const l=new st,u=new en,h=new en;function d(m){let _=0,g=0,x=0;for(let D=0;D<9;D++)r.probe[D].set(0,0,0);let y=0,E=0,R=0,M=0,S=0,L=0,N=0,A=0,P=0,k=0,B=0;m.sort(KR);for(let D=0,C=m.length;D<C;D++){const F=m[D],ct=F.color,dt=F.intensity,vt=F.distance,St=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)_+=ct.r*dt,g+=ct.g*dt,x+=ct.b*dt;else if(F.isLightProbe){for(let K=0;K<9;K++)r.probe[K].addScaledVector(F.sh.coefficients[K],dt);B++}else if(F.isDirectionalLight){const K=e.get(F);if(K.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const ut=F.shadow,tt=i.get(F);tt.shadowIntensity=ut.intensity,tt.shadowBias=ut.bias,tt.shadowNormalBias=ut.normalBias,tt.shadowRadius=ut.radius,tt.shadowMapSize=ut.mapSize,r.directionalShadow[y]=tt,r.directionalShadowMap[y]=St,r.directionalShadowMatrix[y]=F.shadow.matrix,L++}r.directional[y]=K,y++}else if(F.isSpotLight){const K=e.get(F);K.position.setFromMatrixPosition(F.matrixWorld),K.color.copy(ct).multiplyScalar(dt),K.distance=vt,K.coneCos=Math.cos(F.angle),K.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),K.decay=F.decay,r.spot[R]=K;const ut=F.shadow;if(F.map&&(r.spotLightMap[P]=F.map,P++,ut.updateMatrices(F),F.castShadow&&k++),r.spotLightMatrix[R]=ut.matrix,F.castShadow){const tt=i.get(F);tt.shadowIntensity=ut.intensity,tt.shadowBias=ut.bias,tt.shadowNormalBias=ut.normalBias,tt.shadowRadius=ut.radius,tt.shadowMapSize=ut.mapSize,r.spotShadow[R]=tt,r.spotShadowMap[R]=St,A++}R++}else if(F.isRectAreaLight){const K=e.get(F);K.color.copy(ct).multiplyScalar(dt),K.halfWidth.set(F.width*.5,0,0),K.halfHeight.set(0,F.height*.5,0),r.rectArea[M]=K,M++}else if(F.isPointLight){const K=e.get(F);if(K.color.copy(F.color).multiplyScalar(F.intensity),K.distance=F.distance,K.decay=F.decay,F.castShadow){const ut=F.shadow,tt=i.get(F);tt.shadowIntensity=ut.intensity,tt.shadowBias=ut.bias,tt.shadowNormalBias=ut.normalBias,tt.shadowRadius=ut.radius,tt.shadowMapSize=ut.mapSize,tt.shadowCameraNear=ut.camera.near,tt.shadowCameraFar=ut.camera.far,r.pointShadow[E]=tt,r.pointShadowMap[E]=St,r.pointShadowMatrix[E]=F.shadow.matrix,N++}r.point[E]=K,E++}else if(F.isHemisphereLight){const K=e.get(F);K.skyColor.copy(F.color).multiplyScalar(dt),K.groundColor.copy(F.groundColor).multiplyScalar(dt),r.hemi[S]=K,S++}}M>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Yt.LTC_FLOAT_1,r.rectAreaLTC2=Yt.LTC_FLOAT_2):(r.rectAreaLTC1=Yt.LTC_HALF_1,r.rectAreaLTC2=Yt.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=g,r.ambient[2]=x;const G=r.hash;(G.directionalLength!==y||G.pointLength!==E||G.spotLength!==R||G.rectAreaLength!==M||G.hemiLength!==S||G.numDirectionalShadows!==L||G.numPointShadows!==N||G.numSpotShadows!==A||G.numSpotMaps!==P||G.numLightProbes!==B)&&(r.directional.length=y,r.spot.length=R,r.rectArea.length=M,r.point.length=E,r.hemi.length=S,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.pointShadow.length=N,r.pointShadowMap.length=N,r.spotShadow.length=A,r.spotShadowMap.length=A,r.directionalShadowMatrix.length=L,r.pointShadowMatrix.length=N,r.spotLightMatrix.length=A+P-k,r.spotLightMap.length=P,r.numSpotLightShadowsWithMaps=k,r.numLightProbes=B,G.directionalLength=y,G.pointLength=E,G.spotLength=R,G.rectAreaLength=M,G.hemiLength=S,G.numDirectionalShadows=L,G.numPointShadows=N,G.numSpotShadows=A,G.numSpotMaps=P,G.numLightProbes=B,r.version=ZR++)}function p(m,_){let g=0,x=0,y=0,E=0,R=0;const M=_.matrixWorldInverse;for(let S=0,L=m.length;S<L;S++){const N=m[S];if(N.isDirectionalLight){const A=r.directional[g];A.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),A.direction.sub(l),A.direction.transformDirection(M),g++}else if(N.isSpotLight){const A=r.spot[y];A.position.setFromMatrixPosition(N.matrixWorld),A.position.applyMatrix4(M),A.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),A.direction.sub(l),A.direction.transformDirection(M),y++}else if(N.isRectAreaLight){const A=r.rectArea[E];A.position.setFromMatrixPosition(N.matrixWorld),A.position.applyMatrix4(M),h.identity(),u.copy(N.matrixWorld),u.premultiply(M),h.extractRotation(u),A.halfWidth.set(N.width*.5,0,0),A.halfHeight.set(0,N.height*.5,0),A.halfWidth.applyMatrix4(h),A.halfHeight.applyMatrix4(h),E++}else if(N.isPointLight){const A=r.point[x];A.position.setFromMatrixPosition(N.matrixWorld),A.position.applyMatrix4(M),x++}else if(N.isHemisphereLight){const A=r.hemi[R];A.direction.setFromMatrixPosition(N.matrixWorld),A.direction.transformDirection(M),R++}}}return{setup:d,setupView:p,state:r}}function Wx(o){const e=new QR(o),i=[],r=[];function l(_){m.camera=_,i.length=0,r.length=0}function u(_){i.push(_)}function h(_){r.push(_)}function d(){e.setup(i)}function p(_){e.setupView(i,_)}const m={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:d,setupLightsView:p,pushLight:u,pushShadow:h}}function JR(o){let e=new WeakMap;function i(l,u=0){const h=e.get(l);let d;return h===void 0?(d=new Wx(o),e.set(l,[d])):u>=h.length?(d=new Wx(o),h.push(d)):d=h[u],d}function r(){e=new WeakMap}return{get:i,dispose:r}}const $R=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function e3(o,e,i){let r=new Mm;const l=new _e,u=new _e,h=new cn,d=new TT({depthPacking:mE}),p=new bT,m={},_=i.maxTextureSize,g={[vr]:ei,[ei]:vr,[Ua]:Ua},x=new xr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:$R,fragmentShader:t3}),y=x.clone();y.defines.HORIZONTAL_PASS=1;const E=new pi;E.setAttribute("position",new Di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new Fn(E,x),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qx;let S=this.type;this.render=function(k,B,G){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||k.length===0)return;const D=o.getRenderTarget(),C=o.getActiveCubeFace(),F=o.getActiveMipmapLevel(),ct=o.state;ct.setBlending(mr),ct.buffers.depth.getReversed()?ct.buffers.color.setClear(0,0,0,0):ct.buffers.color.setClear(1,1,1,1),ct.buffers.depth.setTest(!0),ct.setScissorTest(!1);const dt=S!==Da&&this.type===Da,vt=S===Da&&this.type!==Da;for(let St=0,K=k.length;St<K;St++){const ut=k[St],tt=ut.shadow;if(tt===void 0){console.warn("THREE.WebGLShadowMap:",ut,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;l.copy(tt.mapSize);const rt=tt.getFrameExtents();if(l.multiply(rt),u.copy(tt.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(u.x=Math.floor(_/rt.x),l.x=u.x*rt.x,tt.mapSize.x=u.x),l.y>_&&(u.y=Math.floor(_/rt.y),l.y=u.y*rt.y,tt.mapSize.y=u.y)),tt.map===null||dt===!0||vt===!0){const At=this.type!==Da?{minFilter:di,magFilter:di}:{};tt.map!==null&&tt.map.dispose(),tt.map=new ls(l.x,l.y,At),tt.map.texture.name=ut.name+".shadowMap",tt.camera.updateProjectionMatrix()}o.setRenderTarget(tt.map),o.clear();const wt=tt.getViewportCount();for(let At=0;At<wt;At++){const Ht=tt.getViewport(At);h.set(u.x*Ht.x,u.y*Ht.y,u.x*Ht.z,u.y*Ht.w),ct.viewport(h),tt.updateMatrices(ut,At),r=tt.getFrustum(),A(B,G,tt.camera,ut,this.type)}tt.isPointLightShadow!==!0&&this.type===Da&&L(tt,G),tt.needsUpdate=!1}S=this.type,M.needsUpdate=!1,o.setRenderTarget(D,C,F)};function L(k,B){const G=e.update(R);x.defines.VSM_SAMPLES!==k.blurSamples&&(x.defines.VSM_SAMPLES=k.blurSamples,y.defines.VSM_SAMPLES=k.blurSamples,x.needsUpdate=!0,y.needsUpdate=!0),k.mapPass===null&&(k.mapPass=new ls(l.x,l.y)),x.uniforms.shadow_pass.value=k.map.texture,x.uniforms.resolution.value=k.mapSize,x.uniforms.radius.value=k.radius,o.setRenderTarget(k.mapPass),o.clear(),o.renderBufferDirect(B,null,G,x,R,null),y.uniforms.shadow_pass.value=k.mapPass.texture,y.uniforms.resolution.value=k.mapSize,y.uniforms.radius.value=k.radius,o.setRenderTarget(k.map),o.clear(),o.renderBufferDirect(B,null,G,y,R,null)}function N(k,B,G,D){let C=null;const F=G.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(F!==void 0)C=F;else if(C=G.isPointLight===!0?p:d,o.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0||B.alphaToCoverage===!0){const ct=C.uuid,dt=B.uuid;let vt=m[ct];vt===void 0&&(vt={},m[ct]=vt);let St=vt[dt];St===void 0&&(St=C.clone(),vt[dt]=St,B.addEventListener("dispose",P)),C=St}if(C.visible=B.visible,C.wireframe=B.wireframe,D===Da?C.side=B.shadowSide!==null?B.shadowSide:B.side:C.side=B.shadowSide!==null?B.shadowSide:g[B.side],C.alphaMap=B.alphaMap,C.alphaTest=B.alphaToCoverage===!0?.5:B.alphaTest,C.map=B.map,C.clipShadows=B.clipShadows,C.clippingPlanes=B.clippingPlanes,C.clipIntersection=B.clipIntersection,C.displacementMap=B.displacementMap,C.displacementScale=B.displacementScale,C.displacementBias=B.displacementBias,C.wireframeLinewidth=B.wireframeLinewidth,C.linewidth=B.linewidth,G.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const ct=o.properties.get(C);ct.light=G}return C}function A(k,B,G,D,C){if(k.visible===!1)return;if(k.layers.test(B.layers)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&C===Da)&&(!k.frustumCulled||r.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,k.matrixWorld);const dt=e.update(k),vt=k.material;if(Array.isArray(vt)){const St=dt.groups;for(let K=0,ut=St.length;K<ut;K++){const tt=St[K],rt=vt[tt.materialIndex];if(rt&&rt.visible){const wt=N(k,rt,D,C);k.onBeforeShadow(o,k,B,G,dt,wt,tt),o.renderBufferDirect(G,null,dt,wt,k,tt),k.onAfterShadow(o,k,B,G,dt,wt,tt)}}}else if(vt.visible){const St=N(k,vt,D,C);k.onBeforeShadow(o,k,B,G,dt,St,null),o.renderBufferDirect(G,null,dt,St,k,null),k.onAfterShadow(o,k,B,G,dt,St,null)}}const ct=k.children;for(let dt=0,vt=ct.length;dt<vt;dt++)A(ct[dt],B,G,D,C)}function P(k){k.target.removeEventListener("dispose",P);for(const G in m){const D=m[G],C=k.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}const n3={[Tp]:bp,[Ap]:wp,[Rp]:Dp,[Eo]:Cp,[bp]:Tp,[wp]:Ap,[Dp]:Rp,[Cp]:Eo};function i3(o,e){function i(){let Z=!1;const Pt=new cn;let Ft=null;const Zt=new cn(0,0,0,0);return{setMask:function(Lt){Ft!==Lt&&!Z&&(o.colorMask(Lt,Lt,Lt,Lt),Ft=Lt)},setLocked:function(Lt){Z=Lt},setClear:function(Lt,Dt,te,me,We){We===!0&&(Lt*=me,Dt*=me,te*=me),Pt.set(Lt,Dt,te,me),Zt.equals(Pt)===!1&&(o.clearColor(Lt,Dt,te,me),Zt.copy(Pt))},reset:function(){Z=!1,Ft=null,Zt.set(-1,0,0,0)}}}function r(){let Z=!1,Pt=!1,Ft=null,Zt=null,Lt=null;return{setReversed:function(Dt){if(Pt!==Dt){const te=e.get("EXT_clip_control");Dt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),Pt=Dt;const me=Lt;Lt=null,this.setClear(me)}},getReversed:function(){return Pt},setTest:function(Dt){Dt?pt(o.DEPTH_TEST):j(o.DEPTH_TEST)},setMask:function(Dt){Ft!==Dt&&!Z&&(o.depthMask(Dt),Ft=Dt)},setFunc:function(Dt){if(Pt&&(Dt=n3[Dt]),Zt!==Dt){switch(Dt){case Tp:o.depthFunc(o.NEVER);break;case bp:o.depthFunc(o.ALWAYS);break;case Ap:o.depthFunc(o.LESS);break;case Eo:o.depthFunc(o.LEQUAL);break;case Rp:o.depthFunc(o.EQUAL);break;case Cp:o.depthFunc(o.GEQUAL);break;case wp:o.depthFunc(o.GREATER);break;case Dp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Zt=Dt}},setLocked:function(Dt){Z=Dt},setClear:function(Dt){Lt!==Dt&&(Pt&&(Dt=1-Dt),o.clearDepth(Dt),Lt=Dt)},reset:function(){Z=!1,Ft=null,Zt=null,Lt=null,Pt=!1}}}function l(){let Z=!1,Pt=null,Ft=null,Zt=null,Lt=null,Dt=null,te=null,me=null,We=null;return{setTest:function(Re){Z||(Re?pt(o.STENCIL_TEST):j(o.STENCIL_TEST))},setMask:function(Re){Pt!==Re&&!Z&&(o.stencilMask(Re),Pt=Re)},setFunc:function(Re,an,vn){(Ft!==Re||Zt!==an||Lt!==vn)&&(o.stencilFunc(Re,an,vn),Ft=Re,Zt=an,Lt=vn)},setOp:function(Re,an,vn){(Dt!==Re||te!==an||me!==vn)&&(o.stencilOp(Re,an,vn),Dt=Re,te=an,me=vn)},setLocked:function(Re){Z=Re},setClear:function(Re){We!==Re&&(o.clearStencil(Re),We=Re)},reset:function(){Z=!1,Pt=null,Ft=null,Zt=null,Lt=null,Dt=null,te=null,me=null,We=null}}}const u=new i,h=new r,d=new l,p=new WeakMap,m=new WeakMap;let _={},g={},x=new WeakMap,y=[],E=null,R=!1,M=null,S=null,L=null,N=null,A=null,P=null,k=null,B=new Ue(0,0,0),G=0,D=!1,C=null,F=null,ct=null,dt=null,vt=null;const St=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,ut=0;const tt=o.getParameter(o.VERSION);tt.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(tt)[1]),K=ut>=1):tt.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),K=ut>=2);let rt=null,wt={};const At=o.getParameter(o.SCISSOR_BOX),Ht=o.getParameter(o.VIEWPORT),$t=new cn().fromArray(At),X=new cn().fromArray(Ht);function Y(Z,Pt,Ft,Zt){const Lt=new Uint8Array(4),Dt=o.createTexture();o.bindTexture(Z,Dt),o.texParameteri(Z,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(Z,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let te=0;te<Ft;te++)Z===o.TEXTURE_3D||Z===o.TEXTURE_2D_ARRAY?o.texImage3D(Pt,0,o.RGBA,1,1,Zt,0,o.RGBA,o.UNSIGNED_BYTE,Lt):o.texImage2D(Pt+te,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Lt);return Dt}const gt={};gt[o.TEXTURE_2D]=Y(o.TEXTURE_2D,o.TEXTURE_2D,1),gt[o.TEXTURE_CUBE_MAP]=Y(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[o.TEXTURE_2D_ARRAY]=Y(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),gt[o.TEXTURE_3D]=Y(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),h.setClear(1),d.setClear(0),pt(o.DEPTH_TEST),h.setFunc(Eo),Ct(!1),ft(qv),pt(o.CULL_FACE),xt(mr);function pt(Z){_[Z]!==!0&&(o.enable(Z),_[Z]=!0)}function j(Z){_[Z]!==!1&&(o.disable(Z),_[Z]=!1)}function I(Z,Pt){return g[Z]!==Pt?(o.bindFramebuffer(Z,Pt),g[Z]=Pt,Z===o.DRAW_FRAMEBUFFER&&(g[o.FRAMEBUFFER]=Pt),Z===o.FRAMEBUFFER&&(g[o.DRAW_FRAMEBUFFER]=Pt),!0):!1}function O(Z,Pt){let Ft=y,Zt=!1;if(Z){Ft=x.get(Pt),Ft===void 0&&(Ft=[],x.set(Pt,Ft));const Lt=Z.textures;if(Ft.length!==Lt.length||Ft[0]!==o.COLOR_ATTACHMENT0){for(let Dt=0,te=Lt.length;Dt<te;Dt++)Ft[Dt]=o.COLOR_ATTACHMENT0+Dt;Ft.length=Lt.length,Zt=!0}}else Ft[0]!==o.BACK&&(Ft[0]=o.BACK,Zt=!0);Zt&&o.drawBuffers(Ft)}function V(Z){return E!==Z?(o.useProgram(Z),E=Z,!0):!1}const Q={[ts]:o.FUNC_ADD,[V1]:o.FUNC_SUBTRACT,[k1]:o.FUNC_REVERSE_SUBTRACT};Q[X1]=o.MIN,Q[Y1]=o.MAX;const U={[q1]:o.ZERO,[W1]:o.ONE,[j1]:o.SRC_COLOR,[Mp]:o.SRC_ALPHA,[tE]:o.SRC_ALPHA_SATURATE,[J1]:o.DST_COLOR,[K1]:o.DST_ALPHA,[Z1]:o.ONE_MINUS_SRC_COLOR,[Ep]:o.ONE_MINUS_SRC_ALPHA,[$1]:o.ONE_MINUS_DST_COLOR,[Q1]:o.ONE_MINUS_DST_ALPHA,[eE]:o.CONSTANT_COLOR,[nE]:o.ONE_MINUS_CONSTANT_COLOR,[iE]:o.CONSTANT_ALPHA,[aE]:o.ONE_MINUS_CONSTANT_ALPHA};function xt(Z,Pt,Ft,Zt,Lt,Dt,te,me,We,Re){if(Z===mr){R===!0&&(j(o.BLEND),R=!1);return}if(R===!1&&(pt(o.BLEND),R=!0),Z!==G1){if(Z!==M||Re!==D){if((S!==ts||A!==ts)&&(o.blendEquation(o.FUNC_ADD),S=ts,A=ts),Re)switch(Z){case So:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Wv:o.blendFunc(o.ONE,o.ONE);break;case jv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Zv:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case So:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Wv:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case jv:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zv:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}L=null,N=null,P=null,k=null,B.set(0,0,0),G=0,M=Z,D=Re}return}Lt=Lt||Pt,Dt=Dt||Ft,te=te||Zt,(Pt!==S||Lt!==A)&&(o.blendEquationSeparate(Q[Pt],Q[Lt]),S=Pt,A=Lt),(Ft!==L||Zt!==N||Dt!==P||te!==k)&&(o.blendFuncSeparate(U[Ft],U[Zt],U[Dt],U[te]),L=Ft,N=Zt,P=Dt,k=te),(me.equals(B)===!1||We!==G)&&(o.blendColor(me.r,me.g,me.b,We),B.copy(me),G=We),M=Z,D=!1}function q(Z,Pt){Z.side===Ua?j(o.CULL_FACE):pt(o.CULL_FACE);let Ft=Z.side===ei;Pt&&(Ft=!Ft),Ct(Ft),Z.blending===So&&Z.transparent===!1?xt(mr):xt(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),h.setFunc(Z.depthFunc),h.setTest(Z.depthTest),h.setMask(Z.depthWrite),u.setMask(Z.colorWrite);const Zt=Z.stencilWrite;d.setTest(Zt),Zt&&(d.setMask(Z.stencilWriteMask),d.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),d.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),Rt(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?pt(o.SAMPLE_ALPHA_TO_COVERAGE):j(o.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(Z){C!==Z&&(Z?o.frontFace(o.CW):o.frontFace(o.CCW),C=Z)}function ft(Z){Z!==B1?(pt(o.CULL_FACE),Z!==F&&(Z===qv?o.cullFace(o.BACK):Z===F1?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):j(o.CULL_FACE),F=Z}function Et(Z){Z!==ct&&(K&&o.lineWidth(Z),ct=Z)}function Rt(Z,Pt,Ft){Z?(pt(o.POLYGON_OFFSET_FILL),(dt!==Pt||vt!==Ft)&&(o.polygonOffset(Pt,Ft),dt=Pt,vt=Ft)):j(o.POLYGON_OFFSET_FILL)}function Wt(Z){Z?pt(o.SCISSOR_TEST):j(o.SCISSOR_TEST)}function le(Z){Z===void 0&&(Z=o.TEXTURE0+St-1),rt!==Z&&(o.activeTexture(Z),rt=Z)}function pe(Z,Pt,Ft){Ft===void 0&&(rt===null?Ft=o.TEXTURE0+St-1:Ft=rt);let Zt=wt[Ft];Zt===void 0&&(Zt={type:void 0,texture:void 0},wt[Ft]=Zt),(Zt.type!==Z||Zt.texture!==Pt)&&(rt!==Ft&&(o.activeTexture(Ft),rt=Ft),o.bindTexture(Z,Pt||gt[Z]),Zt.type=Z,Zt.texture=Pt)}function z(){const Z=wt[rt];Z!==void 0&&Z.type!==void 0&&(o.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function b(){try{o.compressedTexImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ot(){try{o.compressedTexImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function yt(){try{o.texSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Nt(){try{o.texSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Mt(){try{o.compressedTexSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Kt(){try{o.compressedTexSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function It(){try{o.texStorage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ee(){try{o.texStorage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ie(){try{o.texImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function zt(){try{o.texImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Vt(Z){$t.equals(Z)===!1&&(o.scissor(Z.x,Z.y,Z.z,Z.w),$t.copy(Z))}function ue(Z){X.equals(Z)===!1&&(o.viewport(Z.x,Z.y,Z.z,Z.w),X.copy(Z))}function ne(Z,Pt){let Ft=m.get(Pt);Ft===void 0&&(Ft=new WeakMap,m.set(Pt,Ft));let Zt=Ft.get(Z);Zt===void 0&&(Zt=o.getUniformBlockIndex(Pt,Z.name),Ft.set(Z,Zt))}function kt(Z,Pt){const Zt=m.get(Pt).get(Z);p.get(Pt)!==Zt&&(o.uniformBlockBinding(Pt,Zt,Z.__bindingPointIndex),p.set(Pt,Zt))}function ge(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},rt=null,wt={},g={},x=new WeakMap,y=[],E=null,R=!1,M=null,S=null,L=null,N=null,A=null,P=null,k=null,B=new Ue(0,0,0),G=0,D=!1,C=null,F=null,ct=null,dt=null,vt=null,$t.set(0,0,o.canvas.width,o.canvas.height),X.set(0,0,o.canvas.width,o.canvas.height),u.reset(),h.reset(),d.reset()}return{buffers:{color:u,depth:h,stencil:d},enable:pt,disable:j,bindFramebuffer:I,drawBuffers:O,useProgram:V,setBlending:xt,setMaterial:q,setFlipSided:Ct,setCullFace:ft,setLineWidth:Et,setPolygonOffset:Rt,setScissorTest:Wt,activeTexture:le,bindTexture:pe,unbindTexture:z,compressedTexImage2D:b,compressedTexImage3D:ot,texImage2D:ie,texImage3D:zt,updateUBOMapping:ne,uniformBlockBinding:kt,texStorage2D:It,texStorage3D:ee,texSubImage2D:yt,texSubImage3D:Nt,compressedTexSubImage2D:Mt,compressedTexSubImage3D:Kt,scissor:Vt,viewport:ue,reset:ge}}function a3(o,e,i,r,l,u,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new _e,_=new WeakMap;let g;const x=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(z,b){return y?new OffscreenCanvas(z,b):af("canvas")}function R(z,b,ot){let yt=1;const Nt=pe(z);if((Nt.width>ot||Nt.height>ot)&&(yt=ot/Math.max(Nt.width,Nt.height)),yt<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){const Mt=Math.floor(yt*Nt.width),Kt=Math.floor(yt*Nt.height);g===void 0&&(g=E(Mt,Kt));const It=b?E(Mt,Kt):g;return It.width=Mt,It.height=Kt,It.getContext("2d").drawImage(z,0,0,Mt,Kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Nt.width+"x"+Nt.height+") to ("+Mt+"x"+Kt+")."),It}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Nt.width+"x"+Nt.height+")."),z;return z}function M(z){return z.generateMipmaps}function S(z){o.generateMipmap(z)}function L(z){return z.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?o.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function N(z,b,ot,yt,Nt=!1){if(z!==null){if(o[z]!==void 0)return o[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Mt=b;if(b===o.RED&&(ot===o.FLOAT&&(Mt=o.R32F),ot===o.HALF_FLOAT&&(Mt=o.R16F),ot===o.UNSIGNED_BYTE&&(Mt=o.R8)),b===o.RED_INTEGER&&(ot===o.UNSIGNED_BYTE&&(Mt=o.R8UI),ot===o.UNSIGNED_SHORT&&(Mt=o.R16UI),ot===o.UNSIGNED_INT&&(Mt=o.R32UI),ot===o.BYTE&&(Mt=o.R8I),ot===o.SHORT&&(Mt=o.R16I),ot===o.INT&&(Mt=o.R32I)),b===o.RG&&(ot===o.FLOAT&&(Mt=o.RG32F),ot===o.HALF_FLOAT&&(Mt=o.RG16F),ot===o.UNSIGNED_BYTE&&(Mt=o.RG8)),b===o.RG_INTEGER&&(ot===o.UNSIGNED_BYTE&&(Mt=o.RG8UI),ot===o.UNSIGNED_SHORT&&(Mt=o.RG16UI),ot===o.UNSIGNED_INT&&(Mt=o.RG32UI),ot===o.BYTE&&(Mt=o.RG8I),ot===o.SHORT&&(Mt=o.RG16I),ot===o.INT&&(Mt=o.RG32I)),b===o.RGB_INTEGER&&(ot===o.UNSIGNED_BYTE&&(Mt=o.RGB8UI),ot===o.UNSIGNED_SHORT&&(Mt=o.RGB16UI),ot===o.UNSIGNED_INT&&(Mt=o.RGB32UI),ot===o.BYTE&&(Mt=o.RGB8I),ot===o.SHORT&&(Mt=o.RGB16I),ot===o.INT&&(Mt=o.RGB32I)),b===o.RGBA_INTEGER&&(ot===o.UNSIGNED_BYTE&&(Mt=o.RGBA8UI),ot===o.UNSIGNED_SHORT&&(Mt=o.RGBA16UI),ot===o.UNSIGNED_INT&&(Mt=o.RGBA32UI),ot===o.BYTE&&(Mt=o.RGBA8I),ot===o.SHORT&&(Mt=o.RGBA16I),ot===o.INT&&(Mt=o.RGBA32I)),b===o.RGB&&ot===o.UNSIGNED_INT_5_9_9_9_REV&&(Mt=o.RGB9_E5),b===o.RGBA){const Kt=Nt?ef:Pe.getTransfer(yt);ot===o.FLOAT&&(Mt=o.RGBA32F),ot===o.HALF_FLOAT&&(Mt=o.RGBA16F),ot===o.UNSIGNED_BYTE&&(Mt=Kt===Ze?o.SRGB8_ALPHA8:o.RGBA8),ot===o.UNSIGNED_SHORT_4_4_4_4&&(Mt=o.RGBA4),ot===o.UNSIGNED_SHORT_5_5_5_1&&(Mt=o.RGB5_A1)}return(Mt===o.R16F||Mt===o.R32F||Mt===o.RG16F||Mt===o.RG32F||Mt===o.RGBA16F||Mt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),Mt}function A(z,b){let ot;return z?b===null||b===os||b===Fl?ot=o.DEPTH24_STENCIL8:b===ra?ot=o.DEPTH32F_STENCIL8:b===Bl&&(ot=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===os||b===Fl?ot=o.DEPTH_COMPONENT24:b===ra?ot=o.DEPTH_COMPONENT32F:b===Bl&&(ot=o.DEPTH_COMPONENT16),ot}function P(z,b){return M(z)===!0||z.isFramebufferTexture&&z.minFilter!==di&&z.minFilter!==aa?Math.log2(Math.max(b.width,b.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?b.mipmaps.length:1}function k(z){const b=z.target;b.removeEventListener("dispose",k),G(b),b.isVideoTexture&&_.delete(b)}function B(z){const b=z.target;b.removeEventListener("dispose",B),C(b)}function G(z){const b=r.get(z);if(b.__webglInit===void 0)return;const ot=z.source,yt=x.get(ot);if(yt){const Nt=yt[b.__cacheKey];Nt.usedTimes--,Nt.usedTimes===0&&D(z),Object.keys(yt).length===0&&x.delete(ot)}r.remove(z)}function D(z){const b=r.get(z);o.deleteTexture(b.__webglTexture);const ot=z.source,yt=x.get(ot);delete yt[b.__cacheKey],h.memory.textures--}function C(z){const b=r.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),r.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let yt=0;yt<6;yt++){if(Array.isArray(b.__webglFramebuffer[yt]))for(let Nt=0;Nt<b.__webglFramebuffer[yt].length;Nt++)o.deleteFramebuffer(b.__webglFramebuffer[yt][Nt]);else o.deleteFramebuffer(b.__webglFramebuffer[yt]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[yt])}else{if(Array.isArray(b.__webglFramebuffer))for(let yt=0;yt<b.__webglFramebuffer.length;yt++)o.deleteFramebuffer(b.__webglFramebuffer[yt]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let yt=0;yt<b.__webglColorRenderbuffer.length;yt++)b.__webglColorRenderbuffer[yt]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[yt]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const ot=z.textures;for(let yt=0,Nt=ot.length;yt<Nt;yt++){const Mt=r.get(ot[yt]);Mt.__webglTexture&&(o.deleteTexture(Mt.__webglTexture),h.memory.textures--),r.remove(ot[yt])}r.remove(z)}let F=0;function ct(){F=0}function dt(){const z=F;return z>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+l.maxTextures),F+=1,z}function vt(z){const b=[];return b.push(z.wrapS),b.push(z.wrapT),b.push(z.wrapR||0),b.push(z.magFilter),b.push(z.minFilter),b.push(z.anisotropy),b.push(z.internalFormat),b.push(z.format),b.push(z.type),b.push(z.generateMipmaps),b.push(z.premultiplyAlpha),b.push(z.flipY),b.push(z.unpackAlignment),b.push(z.colorSpace),b.join()}function St(z,b){const ot=r.get(z);if(z.isVideoTexture&&Wt(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&ot.__version!==z.version){const yt=z.image;if(yt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{gt(ot,z,b);return}}else z.isExternalTexture&&(ot.__webglTexture=z.sourceTexture?z.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,ot.__webglTexture,o.TEXTURE0+b)}function K(z,b){const ot=r.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ot.__version!==z.version){gt(ot,z,b);return}i.bindTexture(o.TEXTURE_2D_ARRAY,ot.__webglTexture,o.TEXTURE0+b)}function ut(z,b){const ot=r.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ot.__version!==z.version){gt(ot,z,b);return}i.bindTexture(o.TEXTURE_3D,ot.__webglTexture,o.TEXTURE0+b)}function tt(z,b){const ot=r.get(z);if(z.version>0&&ot.__version!==z.version){pt(ot,z,b);return}i.bindTexture(o.TEXTURE_CUBE_MAP,ot.__webglTexture,o.TEXTURE0+b)}const rt={[Lp]:o.REPEAT,[ns]:o.CLAMP_TO_EDGE,[Op]:o.MIRRORED_REPEAT},wt={[di]:o.NEAREST,[dE]:o.NEAREST_MIPMAP_NEAREST,[vu]:o.NEAREST_MIPMAP_LINEAR,[aa]:o.LINEAR,[Vd]:o.LINEAR_MIPMAP_NEAREST,[is]:o.LINEAR_MIPMAP_LINEAR},At={[_E]:o.NEVER,[EE]:o.ALWAYS,[vE]:o.LESS,[cS]:o.LEQUAL,[xE]:o.EQUAL,[ME]:o.GEQUAL,[SE]:o.GREATER,[yE]:o.NOTEQUAL};function Ht(z,b){if(b.type===ra&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===aa||b.magFilter===Vd||b.magFilter===vu||b.magFilter===is||b.minFilter===aa||b.minFilter===Vd||b.minFilter===vu||b.minFilter===is)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(z,o.TEXTURE_WRAP_S,rt[b.wrapS]),o.texParameteri(z,o.TEXTURE_WRAP_T,rt[b.wrapT]),(z===o.TEXTURE_3D||z===o.TEXTURE_2D_ARRAY)&&o.texParameteri(z,o.TEXTURE_WRAP_R,rt[b.wrapR]),o.texParameteri(z,o.TEXTURE_MAG_FILTER,wt[b.magFilter]),o.texParameteri(z,o.TEXTURE_MIN_FILTER,wt[b.minFilter]),b.compareFunction&&(o.texParameteri(z,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(z,o.TEXTURE_COMPARE_FUNC,At[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===di||b.minFilter!==vu&&b.minFilter!==is||b.type===ra&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||r.get(b).__currentAnisotropy){const ot=e.get("EXT_texture_filter_anisotropic");o.texParameterf(z,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,l.getMaxAnisotropy())),r.get(b).__currentAnisotropy=b.anisotropy}}}function $t(z,b){let ot=!1;z.__webglInit===void 0&&(z.__webglInit=!0,b.addEventListener("dispose",k));const yt=b.source;let Nt=x.get(yt);Nt===void 0&&(Nt={},x.set(yt,Nt));const Mt=vt(b);if(Mt!==z.__cacheKey){Nt[Mt]===void 0&&(Nt[Mt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,ot=!0),Nt[Mt].usedTimes++;const Kt=Nt[z.__cacheKey];Kt!==void 0&&(Nt[z.__cacheKey].usedTimes--,Kt.usedTimes===0&&D(b)),z.__cacheKey=Mt,z.__webglTexture=Nt[Mt].texture}return ot}function X(z,b,ot){return Math.floor(Math.floor(z/ot)/b)}function Y(z,b,ot,yt){const Mt=z.updateRanges;if(Mt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,b.width,b.height,ot,yt,b.data);else{Mt.sort((zt,Vt)=>zt.start-Vt.start);let Kt=0;for(let zt=1;zt<Mt.length;zt++){const Vt=Mt[Kt],ue=Mt[zt],ne=Vt.start+Vt.count,kt=X(ue.start,b.width,4),ge=X(Vt.start,b.width,4);ue.start<=ne+1&&kt===ge&&X(ue.start+ue.count-1,b.width,4)===kt?Vt.count=Math.max(Vt.count,ue.start+ue.count-Vt.start):(++Kt,Mt[Kt]=ue)}Mt.length=Kt+1;const It=o.getParameter(o.UNPACK_ROW_LENGTH),ee=o.getParameter(o.UNPACK_SKIP_PIXELS),ie=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,b.width);for(let zt=0,Vt=Mt.length;zt<Vt;zt++){const ue=Mt[zt],ne=Math.floor(ue.start/4),kt=Math.ceil(ue.count/4),ge=ne%b.width,Z=Math.floor(ne/b.width),Pt=kt,Ft=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,ge),o.pixelStorei(o.UNPACK_SKIP_ROWS,Z),i.texSubImage2D(o.TEXTURE_2D,0,ge,Z,Pt,Ft,ot,yt,b.data)}z.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,It),o.pixelStorei(o.UNPACK_SKIP_PIXELS,ee),o.pixelStorei(o.UNPACK_SKIP_ROWS,ie)}}function gt(z,b,ot){let yt=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(yt=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(yt=o.TEXTURE_3D);const Nt=$t(z,b),Mt=b.source;i.bindTexture(yt,z.__webglTexture,o.TEXTURE0+ot);const Kt=r.get(Mt);if(Mt.version!==Kt.__version||Nt===!0){i.activeTexture(o.TEXTURE0+ot);const It=Pe.getPrimaries(Pe.workingColorSpace),ee=b.colorSpace===pr?null:Pe.getPrimaries(b.colorSpace),ie=b.colorSpace===pr||It===ee?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let zt=R(b.image,!1,l.maxTextureSize);zt=le(b,zt);const Vt=u.convert(b.format,b.colorSpace),ue=u.convert(b.type);let ne=N(b.internalFormat,Vt,ue,b.colorSpace,b.isVideoTexture);Ht(yt,b);let kt;const ge=b.mipmaps,Z=b.isVideoTexture!==!0,Pt=Kt.__version===void 0||Nt===!0,Ft=Mt.dataReady,Zt=P(b,zt);if(b.isDepthTexture)ne=A(b.format===Gl,b.type),Pt&&(Z?i.texStorage2D(o.TEXTURE_2D,1,ne,zt.width,zt.height):i.texImage2D(o.TEXTURE_2D,0,ne,zt.width,zt.height,0,Vt,ue,null));else if(b.isDataTexture)if(ge.length>0){Z&&Pt&&i.texStorage2D(o.TEXTURE_2D,Zt,ne,ge[0].width,ge[0].height);for(let Lt=0,Dt=ge.length;Lt<Dt;Lt++)kt=ge[Lt],Z?Ft&&i.texSubImage2D(o.TEXTURE_2D,Lt,0,0,kt.width,kt.height,Vt,ue,kt.data):i.texImage2D(o.TEXTURE_2D,Lt,ne,kt.width,kt.height,0,Vt,ue,kt.data);b.generateMipmaps=!1}else Z?(Pt&&i.texStorage2D(o.TEXTURE_2D,Zt,ne,zt.width,zt.height),Ft&&Y(b,zt,Vt,ue)):i.texImage2D(o.TEXTURE_2D,0,ne,zt.width,zt.height,0,Vt,ue,zt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Z&&Pt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Zt,ne,ge[0].width,ge[0].height,zt.depth);for(let Lt=0,Dt=ge.length;Lt<Dt;Lt++)if(kt=ge[Lt],b.format!==ki)if(Vt!==null)if(Z){if(Ft)if(b.layerUpdates.size>0){const te=Ex(kt.width,kt.height,b.format,b.type);for(const me of b.layerUpdates){const We=kt.data.subarray(me*te/kt.data.BYTES_PER_ELEMENT,(me+1)*te/kt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Lt,0,0,me,kt.width,kt.height,1,Vt,We)}b.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Lt,0,0,0,kt.width,kt.height,zt.depth,Vt,kt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Lt,ne,kt.width,kt.height,zt.depth,0,kt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Z?Ft&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Lt,0,0,0,kt.width,kt.height,zt.depth,Vt,ue,kt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Lt,ne,kt.width,kt.height,zt.depth,0,Vt,ue,kt.data)}else{Z&&Pt&&i.texStorage2D(o.TEXTURE_2D,Zt,ne,ge[0].width,ge[0].height);for(let Lt=0,Dt=ge.length;Lt<Dt;Lt++)kt=ge[Lt],b.format!==ki?Vt!==null?Z?Ft&&i.compressedTexSubImage2D(o.TEXTURE_2D,Lt,0,0,kt.width,kt.height,Vt,kt.data):i.compressedTexImage2D(o.TEXTURE_2D,Lt,ne,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Z?Ft&&i.texSubImage2D(o.TEXTURE_2D,Lt,0,0,kt.width,kt.height,Vt,ue,kt.data):i.texImage2D(o.TEXTURE_2D,Lt,ne,kt.width,kt.height,0,Vt,ue,kt.data)}else if(b.isDataArrayTexture)if(Z){if(Pt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Zt,ne,zt.width,zt.height,zt.depth),Ft)if(b.layerUpdates.size>0){const Lt=Ex(zt.width,zt.height,b.format,b.type);for(const Dt of b.layerUpdates){const te=zt.data.subarray(Dt*Lt/zt.data.BYTES_PER_ELEMENT,(Dt+1)*Lt/zt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Dt,zt.width,zt.height,1,Vt,ue,te)}b.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,zt.width,zt.height,zt.depth,Vt,ue,zt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ne,zt.width,zt.height,zt.depth,0,Vt,ue,zt.data);else if(b.isData3DTexture)Z?(Pt&&i.texStorage3D(o.TEXTURE_3D,Zt,ne,zt.width,zt.height,zt.depth),Ft&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,zt.width,zt.height,zt.depth,Vt,ue,zt.data)):i.texImage3D(o.TEXTURE_3D,0,ne,zt.width,zt.height,zt.depth,0,Vt,ue,zt.data);else if(b.isFramebufferTexture){if(Pt)if(Z)i.texStorage2D(o.TEXTURE_2D,Zt,ne,zt.width,zt.height);else{let Lt=zt.width,Dt=zt.height;for(let te=0;te<Zt;te++)i.texImage2D(o.TEXTURE_2D,te,ne,Lt,Dt,0,Vt,ue,null),Lt>>=1,Dt>>=1}}else if(ge.length>0){if(Z&&Pt){const Lt=pe(ge[0]);i.texStorage2D(o.TEXTURE_2D,Zt,ne,Lt.width,Lt.height)}for(let Lt=0,Dt=ge.length;Lt<Dt;Lt++)kt=ge[Lt],Z?Ft&&i.texSubImage2D(o.TEXTURE_2D,Lt,0,0,Vt,ue,kt):i.texImage2D(o.TEXTURE_2D,Lt,ne,Vt,ue,kt);b.generateMipmaps=!1}else if(Z){if(Pt){const Lt=pe(zt);i.texStorage2D(o.TEXTURE_2D,Zt,ne,Lt.width,Lt.height)}Ft&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Vt,ue,zt)}else i.texImage2D(o.TEXTURE_2D,0,ne,Vt,ue,zt);M(b)&&S(yt),Kt.__version=Mt.version,b.onUpdate&&b.onUpdate(b)}z.__version=b.version}function pt(z,b,ot){if(b.image.length!==6)return;const yt=$t(z,b),Nt=b.source;i.bindTexture(o.TEXTURE_CUBE_MAP,z.__webglTexture,o.TEXTURE0+ot);const Mt=r.get(Nt);if(Nt.version!==Mt.__version||yt===!0){i.activeTexture(o.TEXTURE0+ot);const Kt=Pe.getPrimaries(Pe.workingColorSpace),It=b.colorSpace===pr?null:Pe.getPrimaries(b.colorSpace),ee=b.colorSpace===pr||Kt===It?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const ie=b.isCompressedTexture||b.image[0].isCompressedTexture,zt=b.image[0]&&b.image[0].isDataTexture,Vt=[];for(let Dt=0;Dt<6;Dt++)!ie&&!zt?Vt[Dt]=R(b.image[Dt],!0,l.maxCubemapSize):Vt[Dt]=zt?b.image[Dt].image:b.image[Dt],Vt[Dt]=le(b,Vt[Dt]);const ue=Vt[0],ne=u.convert(b.format,b.colorSpace),kt=u.convert(b.type),ge=N(b.internalFormat,ne,kt,b.colorSpace),Z=b.isVideoTexture!==!0,Pt=Mt.__version===void 0||yt===!0,Ft=Nt.dataReady;let Zt=P(b,ue);Ht(o.TEXTURE_CUBE_MAP,b);let Lt;if(ie){Z&&Pt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Zt,ge,ue.width,ue.height);for(let Dt=0;Dt<6;Dt++){Lt=Vt[Dt].mipmaps;for(let te=0;te<Lt.length;te++){const me=Lt[te];b.format!==ki?ne!==null?Z?Ft&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,te,0,0,me.width,me.height,ne,me.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,te,ge,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?Ft&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,te,0,0,me.width,me.height,ne,kt,me.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,te,ge,me.width,me.height,0,ne,kt,me.data)}}}else{if(Lt=b.mipmaps,Z&&Pt){Lt.length>0&&Zt++;const Dt=pe(Vt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Zt,ge,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(zt){Z?Ft&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,Vt[Dt].width,Vt[Dt].height,ne,kt,Vt[Dt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,ge,Vt[Dt].width,Vt[Dt].height,0,ne,kt,Vt[Dt].data);for(let te=0;te<Lt.length;te++){const We=Lt[te].image[Dt].image;Z?Ft&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,te+1,0,0,We.width,We.height,ne,kt,We.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,te+1,ge,We.width,We.height,0,ne,kt,We.data)}}else{Z?Ft&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,ne,kt,Vt[Dt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,ge,ne,kt,Vt[Dt]);for(let te=0;te<Lt.length;te++){const me=Lt[te];Z?Ft&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,te+1,0,0,ne,kt,me.image[Dt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,te+1,ge,ne,kt,me.image[Dt])}}}M(b)&&S(o.TEXTURE_CUBE_MAP),Mt.__version=Nt.version,b.onUpdate&&b.onUpdate(b)}z.__version=b.version}function j(z,b,ot,yt,Nt,Mt){const Kt=u.convert(ot.format,ot.colorSpace),It=u.convert(ot.type),ee=N(ot.internalFormat,Kt,It,ot.colorSpace),ie=r.get(b),zt=r.get(ot);if(zt.__renderTarget=b,!ie.__hasExternalTextures){const Vt=Math.max(1,b.width>>Mt),ue=Math.max(1,b.height>>Mt);Nt===o.TEXTURE_3D||Nt===o.TEXTURE_2D_ARRAY?i.texImage3D(Nt,Mt,ee,Vt,ue,b.depth,0,Kt,It,null):i.texImage2D(Nt,Mt,ee,Vt,ue,0,Kt,It,null)}i.bindFramebuffer(o.FRAMEBUFFER,z),Rt(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,yt,Nt,zt.__webglTexture,0,Et(b)):(Nt===o.TEXTURE_2D||Nt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Nt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,yt,Nt,zt.__webglTexture,Mt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function I(z,b,ot){if(o.bindRenderbuffer(o.RENDERBUFFER,z),b.depthBuffer){const yt=b.depthTexture,Nt=yt&&yt.isDepthTexture?yt.type:null,Mt=A(b.stencilBuffer,Nt),Kt=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,It=Et(b);Rt(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,It,Mt,b.width,b.height):ot?o.renderbufferStorageMultisample(o.RENDERBUFFER,It,Mt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,Mt,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Kt,o.RENDERBUFFER,z)}else{const yt=b.textures;for(let Nt=0;Nt<yt.length;Nt++){const Mt=yt[Nt],Kt=u.convert(Mt.format,Mt.colorSpace),It=u.convert(Mt.type),ee=N(Mt.internalFormat,Kt,It,Mt.colorSpace),ie=Et(b);ot&&Rt(b)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ie,ee,b.width,b.height):Rt(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ie,ee,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,ee,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function O(z,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,z),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const yt=r.get(b.depthTexture);yt.__renderTarget=b,(!yt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),St(b.depthTexture,0);const Nt=yt.__webglTexture,Mt=Et(b);if(b.depthTexture.format===Hl)Rt(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Nt,0,Mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Nt,0);else if(b.depthTexture.format===Gl)Rt(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Nt,0,Mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Nt,0);else throw new Error("Unknown depthTexture format")}function V(z){const b=r.get(z),ot=z.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==z.depthTexture){const yt=z.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),yt){const Nt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,yt.removeEventListener("dispose",Nt)};yt.addEventListener("dispose",Nt),b.__depthDisposeCallback=Nt}b.__boundDepthTexture=yt}if(z.depthTexture&&!b.__autoAllocateDepthBuffer){if(ot)throw new Error("target.depthTexture not supported in Cube render targets");const yt=z.texture.mipmaps;yt&&yt.length>0?O(b.__webglFramebuffer[0],z):O(b.__webglFramebuffer,z)}else if(ot){b.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[yt]),b.__webglDepthbuffer[yt]===void 0)b.__webglDepthbuffer[yt]=o.createRenderbuffer(),I(b.__webglDepthbuffer[yt],z,!1);else{const Nt=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Mt=b.__webglDepthbuffer[yt];o.bindRenderbuffer(o.RENDERBUFFER,Mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Nt,o.RENDERBUFFER,Mt)}}else{const yt=z.texture.mipmaps;if(yt&&yt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),I(b.__webglDepthbuffer,z,!1);else{const Nt=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Mt=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Nt,o.RENDERBUFFER,Mt)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Q(z,b,ot){const yt=r.get(z);b!==void 0&&j(yt.__webglFramebuffer,z,z.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),ot!==void 0&&V(z)}function U(z){const b=z.texture,ot=r.get(z),yt=r.get(b);z.addEventListener("dispose",B);const Nt=z.textures,Mt=z.isWebGLCubeRenderTarget===!0,Kt=Nt.length>1;if(Kt||(yt.__webglTexture===void 0&&(yt.__webglTexture=o.createTexture()),yt.__version=b.version,h.memory.textures++),Mt){ot.__webglFramebuffer=[];for(let It=0;It<6;It++)if(b.mipmaps&&b.mipmaps.length>0){ot.__webglFramebuffer[It]=[];for(let ee=0;ee<b.mipmaps.length;ee++)ot.__webglFramebuffer[It][ee]=o.createFramebuffer()}else ot.__webglFramebuffer[It]=o.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){ot.__webglFramebuffer=[];for(let It=0;It<b.mipmaps.length;It++)ot.__webglFramebuffer[It]=o.createFramebuffer()}else ot.__webglFramebuffer=o.createFramebuffer();if(Kt)for(let It=0,ee=Nt.length;It<ee;It++){const ie=r.get(Nt[It]);ie.__webglTexture===void 0&&(ie.__webglTexture=o.createTexture(),h.memory.textures++)}if(z.samples>0&&Rt(z)===!1){ot.__webglMultisampledFramebuffer=o.createFramebuffer(),ot.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let It=0;It<Nt.length;It++){const ee=Nt[It];ot.__webglColorRenderbuffer[It]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,ot.__webglColorRenderbuffer[It]);const ie=u.convert(ee.format,ee.colorSpace),zt=u.convert(ee.type),Vt=N(ee.internalFormat,ie,zt,ee.colorSpace,z.isXRRenderTarget===!0),ue=Et(z);o.renderbufferStorageMultisample(o.RENDERBUFFER,ue,Vt,z.width,z.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.RENDERBUFFER,ot.__webglColorRenderbuffer[It])}o.bindRenderbuffer(o.RENDERBUFFER,null),z.depthBuffer&&(ot.__webglDepthRenderbuffer=o.createRenderbuffer(),I(ot.__webglDepthRenderbuffer,z,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Mt){i.bindTexture(o.TEXTURE_CUBE_MAP,yt.__webglTexture),Ht(o.TEXTURE_CUBE_MAP,b);for(let It=0;It<6;It++)if(b.mipmaps&&b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)j(ot.__webglFramebuffer[It][ee],z,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+It,ee);else j(ot.__webglFramebuffer[It],z,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+It,0);M(b)&&S(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Kt){for(let It=0,ee=Nt.length;It<ee;It++){const ie=Nt[It],zt=r.get(ie);let Vt=o.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Vt=z.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Vt,zt.__webglTexture),Ht(Vt,ie),j(ot.__webglFramebuffer,z,ie,o.COLOR_ATTACHMENT0+It,Vt,0),M(ie)&&S(Vt)}i.unbindTexture()}else{let It=o.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(It=z.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(It,yt.__webglTexture),Ht(It,b),b.mipmaps&&b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)j(ot.__webglFramebuffer[ee],z,b,o.COLOR_ATTACHMENT0,It,ee);else j(ot.__webglFramebuffer,z,b,o.COLOR_ATTACHMENT0,It,0);M(b)&&S(It),i.unbindTexture()}z.depthBuffer&&V(z)}function xt(z){const b=z.textures;for(let ot=0,yt=b.length;ot<yt;ot++){const Nt=b[ot];if(M(Nt)){const Mt=L(z),Kt=r.get(Nt).__webglTexture;i.bindTexture(Mt,Kt),S(Mt),i.unbindTexture()}}}const q=[],Ct=[];function ft(z){if(z.samples>0){if(Rt(z)===!1){const b=z.textures,ot=z.width,yt=z.height;let Nt=o.COLOR_BUFFER_BIT;const Mt=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Kt=r.get(z),It=b.length>1;if(It)for(let ie=0;ie<b.length;ie++)i.bindFramebuffer(o.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ie,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Kt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+ie,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer);const ee=z.texture.mipmaps;ee&&ee.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let ie=0;ie<b.length;ie++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(Nt|=o.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(Nt|=o.STENCIL_BUFFER_BIT)),It){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Kt.__webglColorRenderbuffer[ie]);const zt=r.get(b[ie]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,zt,0)}o.blitFramebuffer(0,0,ot,yt,0,0,ot,yt,Nt,o.NEAREST),p===!0&&(q.length=0,Ct.length=0,q.push(o.COLOR_ATTACHMENT0+ie),z.depthBuffer&&z.resolveDepthBuffer===!1&&(q.push(Mt),Ct.push(Mt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Ct)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,q))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),It)for(let ie=0;ie<b.length;ie++){i.bindFramebuffer(o.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ie,o.RENDERBUFFER,Kt.__webglColorRenderbuffer[ie]);const zt=r.get(b[ie]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Kt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+ie,o.TEXTURE_2D,zt,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&p){const b=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function Et(z){return Math.min(l.maxSamples,z.samples)}function Rt(z){const b=r.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Wt(z){const b=h.render.frame;_.get(z)!==b&&(_.set(z,b),z.update())}function le(z,b){const ot=z.colorSpace,yt=z.format,Nt=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||ot!==Ao&&ot!==pr&&(Pe.getTransfer(ot)===Ze?(yt!==ki||Nt!==oa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ot)),b}function pe(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(m.width=z.naturalWidth||z.width,m.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(m.width=z.displayWidth,m.height=z.displayHeight):(m.width=z.width,m.height=z.height),m}this.allocateTextureUnit=dt,this.resetTextureUnits=ct,this.setTexture2D=St,this.setTexture2DArray=K,this.setTexture3D=ut,this.setTextureCube=tt,this.rebindTextures=Q,this.setupRenderTarget=U,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=V,this.setupFrameBufferTexture=j,this.useMultisampledRTT=Rt}function r3(o,e){function i(r,l=pr){let u;const h=Pe.getTransfer(l);if(r===oa)return o.UNSIGNED_BYTE;if(r===dm)return o.UNSIGNED_SHORT_4_4_4_4;if(r===pm)return o.UNSIGNED_SHORT_5_5_5_1;if(r===iS)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===eS)return o.BYTE;if(r===nS)return o.SHORT;if(r===Bl)return o.UNSIGNED_SHORT;if(r===hm)return o.INT;if(r===os)return o.UNSIGNED_INT;if(r===ra)return o.FLOAT;if(r===Xl)return o.HALF_FLOAT;if(r===aS)return o.ALPHA;if(r===rS)return o.RGB;if(r===ki)return o.RGBA;if(r===Hl)return o.DEPTH_COMPONENT;if(r===Gl)return o.DEPTH_STENCIL;if(r===mm)return o.RED;if(r===gm)return o.RED_INTEGER;if(r===sS)return o.RG;if(r===_m)return o.RG_INTEGER;if(r===vm)return o.RGBA_INTEGER;if(r===qu||r===Wu||r===ju||r===Zu)if(h===Ze)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(r===qu)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Wu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ju)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Zu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(r===qu)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Wu)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ju)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Zu)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===zp||r===Pp||r===Ip||r===Bp)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(r===zp)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Pp)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ip)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Bp)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Fp||r===Hp||r===Gp)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(r===Fp||r===Hp)return h===Ze?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(r===Gp)return h===Ze?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Vp||r===kp||r===Xp||r===Yp||r===qp||r===Wp||r===jp||r===Zp||r===Kp||r===Qp||r===Jp||r===$p||r===tm||r===em)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(r===Vp)return h===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===kp)return h===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Xp)return h===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Yp)return h===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===qp)return h===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Wp)return h===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===jp)return h===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Zp)return h===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Kp)return h===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Qp)return h===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Jp)return h===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===$p)return h===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===tm)return h===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===em)return h===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ku||r===nm||r===im)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(r===Ku)return h===Ze?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===nm)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===im)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===oS||r===am||r===rm||r===sm)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(r===Ku)return u.COMPRESSED_RED_RGTC1_EXT;if(r===am)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===rm)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===sm)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Fl?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}class DS extends Hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}}const s3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o3=`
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

}`;class l3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new DS(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new xr({vertexShader:s3,fragmentShader:o3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Fn(new of(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class c3 extends Co{constructor(e,i){super();const r=this;let l=null,u=1,h=null,d="local-floor",p=1,m=null,_=null,g=null,x=null,y=null,E=null;const R=new l3,M={},S=i.getContextAttributes();let L=null,N=null;const A=[],P=[],k=new _e;let B=null;const G=new Ri;G.viewport=new cn;const D=new Ri;D.viewport=new cn;const C=[G,D],F=new DT;let ct=null,dt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let gt=A[Y];return gt===void 0&&(gt=new cp,A[Y]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(Y){let gt=A[Y];return gt===void 0&&(gt=new cp,A[Y]=gt),gt.getGripSpace()},this.getHand=function(Y){let gt=A[Y];return gt===void 0&&(gt=new cp,A[Y]=gt),gt.getHandSpace()};function vt(Y){const gt=P.indexOf(Y.inputSource);if(gt===-1)return;const pt=A[gt];pt!==void 0&&(pt.update(Y.inputSource,Y.frame,m||h),pt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function St(){l.removeEventListener("select",vt),l.removeEventListener("selectstart",vt),l.removeEventListener("selectend",vt),l.removeEventListener("squeeze",vt),l.removeEventListener("squeezestart",vt),l.removeEventListener("squeezeend",vt),l.removeEventListener("end",St),l.removeEventListener("inputsourceschange",K);for(let Y=0;Y<A.length;Y++){const gt=P[Y];gt!==null&&(P[Y]=null,A[Y].disconnect(gt))}ct=null,dt=null,R.reset();for(const Y in M)delete M[Y];e.setRenderTarget(L),y=null,x=null,g=null,l=null,N=null,X.stop(),r.isPresenting=!1,e.setPixelRatio(B),e.setSize(k.width,k.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){u=Y,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){d=Y,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(Y){m=Y},this.getBaseLayer=function(){return x!==null?x:y},this.getBinding=function(){return g},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(Y){if(l=Y,l!==null){if(L=e.getRenderTarget(),l.addEventListener("select",vt),l.addEventListener("selectstart",vt),l.addEventListener("selectend",vt),l.addEventListener("squeeze",vt),l.addEventListener("squeezestart",vt),l.addEventListener("squeezeend",vt),l.addEventListener("end",St),l.addEventListener("inputsourceschange",K),S.xrCompatible!==!0&&await i.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(k),typeof XRWebGLBinding<"u"&&(g=new XRWebGLBinding(l,i)),g!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,j=null,I=null;S.depth&&(I=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,pt=S.stencil?Gl:Hl,j=S.stencil?Fl:os);const O={colorFormat:i.RGBA8,depthFormat:I,scaleFactor:u};x=g.createProjectionLayer(O),l.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),N=new ls(x.textureWidth,x.textureHeight,{format:ki,type:oa,depthTexture:new MS(x.textureWidth,x.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const pt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:u};y=new XRWebGLLayer(l,i,pt),l.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),N=new ls(y.framebufferWidth,y.framebufferHeight,{format:ki,type:oa,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(p),m=null,h=await l.requestReferenceSpace(d),X.setContext(l),X.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function K(Y){for(let gt=0;gt<Y.removed.length;gt++){const pt=Y.removed[gt],j=P.indexOf(pt);j>=0&&(P[j]=null,A[j].disconnect(pt))}for(let gt=0;gt<Y.added.length;gt++){const pt=Y.added[gt];let j=P.indexOf(pt);if(j===-1){for(let O=0;O<A.length;O++)if(O>=P.length){P.push(pt),j=O;break}else if(P[O]===null){P[O]=pt,j=O;break}if(j===-1)break}const I=A[j];I&&I.connect(pt)}}const ut=new st,tt=new st;function rt(Y,gt,pt){ut.setFromMatrixPosition(gt.matrixWorld),tt.setFromMatrixPosition(pt.matrixWorld);const j=ut.distanceTo(tt),I=gt.projectionMatrix.elements,O=pt.projectionMatrix.elements,V=I[14]/(I[10]-1),Q=I[14]/(I[10]+1),U=(I[9]+1)/I[5],xt=(I[9]-1)/I[5],q=(I[8]-1)/I[0],Ct=(O[8]+1)/O[0],ft=V*q,Et=V*Ct,Rt=j/(-q+Ct),Wt=Rt*-q;if(gt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Wt),Y.translateZ(Rt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),I[10]===-1)Y.projectionMatrix.copy(gt.projectionMatrix),Y.projectionMatrixInverse.copy(gt.projectionMatrixInverse);else{const le=V+Rt,pe=Q+Rt,z=ft-Wt,b=Et+(j-Wt),ot=U*Q/pe*le,yt=xt*Q/pe*le;Y.projectionMatrix.makePerspective(z,b,ot,yt,le,pe),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function wt(Y,gt){gt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(gt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(l===null)return;let gt=Y.near,pt=Y.far;R.texture!==null&&(R.depthNear>0&&(gt=R.depthNear),R.depthFar>0&&(pt=R.depthFar)),F.near=D.near=G.near=gt,F.far=D.far=G.far=pt,(ct!==F.near||dt!==F.far)&&(l.updateRenderState({depthNear:F.near,depthFar:F.far}),ct=F.near,dt=F.far),F.layers.mask=Y.layers.mask|6,G.layers.mask=F.layers.mask&3,D.layers.mask=F.layers.mask&5;const j=Y.parent,I=F.cameras;wt(F,j);for(let O=0;O<I.length;O++)wt(I[O],j);I.length===2?rt(F,G,D):F.projectionMatrix.copy(G.projectionMatrix),At(Y,F,j)};function At(Y,gt,pt){pt===null?Y.matrix.copy(gt.matrixWorld):(Y.matrix.copy(pt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(gt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(gt.projectionMatrix),Y.projectionMatrixInverse.copy(gt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Vl*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(x===null&&y===null))return p},this.setFoveation=function(Y){p=Y,x!==null&&(x.fixedFoveation=Y),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=Y)},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(F)},this.getCameraTexture=function(Y){return M[Y]};let Ht=null;function $t(Y,gt){if(_=gt.getViewerPose(m||h),E=gt,_!==null){const pt=_.views;y!==null&&(e.setRenderTargetFramebuffer(N,y.framebuffer),e.setRenderTarget(N));let j=!1;pt.length!==F.cameras.length&&(F.cameras.length=0,j=!0);for(let Q=0;Q<pt.length;Q++){const U=pt[Q];let xt=null;if(y!==null)xt=y.getViewport(U);else{const Ct=g.getViewSubImage(x,U);xt=Ct.viewport,Q===0&&(e.setRenderTargetTextures(N,Ct.colorTexture,Ct.depthStencilTexture),e.setRenderTarget(N))}let q=C[Q];q===void 0&&(q=new Ri,q.layers.enable(Q),q.viewport=new cn,C[Q]=q),q.matrix.fromArray(U.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(U.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(xt.x,xt.y,xt.width,xt.height),Q===0&&(F.matrix.copy(q.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),j===!0&&F.cameras.push(q)}const I=l.enabledFeatures;if(I&&I.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&g){const Q=g.getDepthInformation(pt[0]);Q&&Q.isValid&&Q.texture&&R.init(Q,l.renderState)}if(I&&I.includes("camera-access")&&(e.state.unbindTexture(),g))for(let Q=0;Q<pt.length;Q++){const U=pt[Q].camera;if(U){let xt=M[U];xt||(xt=new DS,M[U]=xt);const q=g.getCameraImage(U);xt.sourceTexture=q}}}for(let pt=0;pt<A.length;pt++){const j=P[pt],I=A[pt];j!==null&&I!==void 0&&I.update(j,gt,m||h)}Ht&&Ht(Y,gt),gt.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:gt}),E=null}const X=new bS;X.setAnimationLoop($t),this.setAnimationLoop=function(Y){Ht=Y},this.dispose=function(){}}}const Qr=new la,u3=new en;function f3(o,e){function i(M,S){M.matrixAutoUpdate===!0&&M.updateMatrix(),S.value.copy(M.matrix)}function r(M,S){S.color.getRGB(M.fogColor.value,gS(o)),S.isFog?(M.fogNear.value=S.near,M.fogFar.value=S.far):S.isFogExp2&&(M.fogDensity.value=S.density)}function l(M,S,L,N,A){S.isMeshBasicMaterial||S.isMeshLambertMaterial?u(M,S):S.isMeshToonMaterial?(u(M,S),g(M,S)):S.isMeshPhongMaterial?(u(M,S),_(M,S)):S.isMeshStandardMaterial?(u(M,S),x(M,S),S.isMeshPhysicalMaterial&&y(M,S,A)):S.isMeshMatcapMaterial?(u(M,S),E(M,S)):S.isMeshDepthMaterial?u(M,S):S.isMeshDistanceMaterial?(u(M,S),R(M,S)):S.isMeshNormalMaterial?u(M,S):S.isLineBasicMaterial?(h(M,S),S.isLineDashedMaterial&&d(M,S)):S.isPointsMaterial?p(M,S,L,N):S.isSpriteMaterial?m(M,S):S.isShadowMaterial?(M.color.value.copy(S.color),M.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function u(M,S){M.opacity.value=S.opacity,S.color&&M.diffuse.value.copy(S.color),S.emissive&&M.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(M.map.value=S.map,i(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.bumpMap&&(M.bumpMap.value=S.bumpMap,i(S.bumpMap,M.bumpMapTransform),M.bumpScale.value=S.bumpScale,S.side===ei&&(M.bumpScale.value*=-1)),S.normalMap&&(M.normalMap.value=S.normalMap,i(S.normalMap,M.normalMapTransform),M.normalScale.value.copy(S.normalScale),S.side===ei&&M.normalScale.value.negate()),S.displacementMap&&(M.displacementMap.value=S.displacementMap,i(S.displacementMap,M.displacementMapTransform),M.displacementScale.value=S.displacementScale,M.displacementBias.value=S.displacementBias),S.emissiveMap&&(M.emissiveMap.value=S.emissiveMap,i(S.emissiveMap,M.emissiveMapTransform)),S.specularMap&&(M.specularMap.value=S.specularMap,i(S.specularMap,M.specularMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest);const L=e.get(S),N=L.envMap,A=L.envMapRotation;N&&(M.envMap.value=N,Qr.copy(A),Qr.x*=-1,Qr.y*=-1,Qr.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Qr.y*=-1,Qr.z*=-1),M.envMapRotation.value.setFromMatrix4(u3.makeRotationFromEuler(Qr)),M.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=S.reflectivity,M.ior.value=S.ior,M.refractionRatio.value=S.refractionRatio),S.lightMap&&(M.lightMap.value=S.lightMap,M.lightMapIntensity.value=S.lightMapIntensity,i(S.lightMap,M.lightMapTransform)),S.aoMap&&(M.aoMap.value=S.aoMap,M.aoMapIntensity.value=S.aoMapIntensity,i(S.aoMap,M.aoMapTransform))}function h(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,S.map&&(M.map.value=S.map,i(S.map,M.mapTransform))}function d(M,S){M.dashSize.value=S.dashSize,M.totalSize.value=S.dashSize+S.gapSize,M.scale.value=S.scale}function p(M,S,L,N){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.size.value=S.size*L,M.scale.value=N*.5,S.map&&(M.map.value=S.map,i(S.map,M.uvTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function m(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.rotation.value=S.rotation,S.map&&(M.map.value=S.map,i(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function _(M,S){M.specular.value.copy(S.specular),M.shininess.value=Math.max(S.shininess,1e-4)}function g(M,S){S.gradientMap&&(M.gradientMap.value=S.gradientMap)}function x(M,S){M.metalness.value=S.metalness,S.metalnessMap&&(M.metalnessMap.value=S.metalnessMap,i(S.metalnessMap,M.metalnessMapTransform)),M.roughness.value=S.roughness,S.roughnessMap&&(M.roughnessMap.value=S.roughnessMap,i(S.roughnessMap,M.roughnessMapTransform)),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)}function y(M,S,L){M.ior.value=S.ior,S.sheen>0&&(M.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),M.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(M.sheenColorMap.value=S.sheenColorMap,i(S.sheenColorMap,M.sheenColorMapTransform)),S.sheenRoughnessMap&&(M.sheenRoughnessMap.value=S.sheenRoughnessMap,i(S.sheenRoughnessMap,M.sheenRoughnessMapTransform))),S.clearcoat>0&&(M.clearcoat.value=S.clearcoat,M.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(M.clearcoatMap.value=S.clearcoatMap,i(S.clearcoatMap,M.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,i(S.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(M.clearcoatNormalMap.value=S.clearcoatNormalMap,i(S.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===ei&&M.clearcoatNormalScale.value.negate())),S.dispersion>0&&(M.dispersion.value=S.dispersion),S.iridescence>0&&(M.iridescence.value=S.iridescence,M.iridescenceIOR.value=S.iridescenceIOR,M.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(M.iridescenceMap.value=S.iridescenceMap,i(S.iridescenceMap,M.iridescenceMapTransform)),S.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=S.iridescenceThicknessMap,i(S.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),S.transmission>0&&(M.transmission.value=S.transmission,M.transmissionSamplerMap.value=L.texture,M.transmissionSamplerSize.value.set(L.width,L.height),S.transmissionMap&&(M.transmissionMap.value=S.transmissionMap,i(S.transmissionMap,M.transmissionMapTransform)),M.thickness.value=S.thickness,S.thicknessMap&&(M.thicknessMap.value=S.thicknessMap,i(S.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=S.attenuationDistance,M.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(M.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(M.anisotropyMap.value=S.anisotropyMap,i(S.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=S.specularIntensity,M.specularColor.value.copy(S.specularColor),S.specularColorMap&&(M.specularColorMap.value=S.specularColorMap,i(S.specularColorMap,M.specularColorMapTransform)),S.specularIntensityMap&&(M.specularIntensityMap.value=S.specularIntensityMap,i(S.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,S){S.matcap&&(M.matcap.value=S.matcap)}function R(M,S){const L=e.get(S).light;M.referencePosition.value.setFromMatrixPosition(L.matrixWorld),M.nearDistance.value=L.shadow.camera.near,M.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function h3(o,e,i,r){let l={},u={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(L,N){const A=N.program;r.uniformBlockBinding(L,A)}function m(L,N){let A=l[L.id];A===void 0&&(E(L),A=_(L),l[L.id]=A,L.addEventListener("dispose",M));const P=N.program;r.updateUBOMapping(L,P);const k=e.render.frame;u[L.id]!==k&&(x(L),u[L.id]=k)}function _(L){const N=g();L.__bindingPointIndex=N;const A=o.createBuffer(),P=L.__size,k=L.usage;return o.bindBuffer(o.UNIFORM_BUFFER,A),o.bufferData(o.UNIFORM_BUFFER,P,k),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,N,A),A}function g(){for(let L=0;L<d;L++)if(h.indexOf(L)===-1)return h.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(L){const N=l[L.id],A=L.uniforms,P=L.__cache;o.bindBuffer(o.UNIFORM_BUFFER,N);for(let k=0,B=A.length;k<B;k++){const G=Array.isArray(A[k])?A[k]:[A[k]];for(let D=0,C=G.length;D<C;D++){const F=G[D];if(y(F,k,D,P)===!0){const ct=F.__offset,dt=Array.isArray(F.value)?F.value:[F.value];let vt=0;for(let St=0;St<dt.length;St++){const K=dt[St],ut=R(K);typeof K=="number"||typeof K=="boolean"?(F.__data[0]=K,o.bufferSubData(o.UNIFORM_BUFFER,ct+vt,F.__data)):K.isMatrix3?(F.__data[0]=K.elements[0],F.__data[1]=K.elements[1],F.__data[2]=K.elements[2],F.__data[3]=0,F.__data[4]=K.elements[3],F.__data[5]=K.elements[4],F.__data[6]=K.elements[5],F.__data[7]=0,F.__data[8]=K.elements[6],F.__data[9]=K.elements[7],F.__data[10]=K.elements[8],F.__data[11]=0):(K.toArray(F.__data,vt),vt+=ut.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,ct,F.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function y(L,N,A,P){const k=L.value,B=N+"_"+A;if(P[B]===void 0)return typeof k=="number"||typeof k=="boolean"?P[B]=k:P[B]=k.clone(),!0;{const G=P[B];if(typeof k=="number"||typeof k=="boolean"){if(G!==k)return P[B]=k,!0}else if(G.equals(k)===!1)return G.copy(k),!0}return!1}function E(L){const N=L.uniforms;let A=0;const P=16;for(let B=0,G=N.length;B<G;B++){const D=Array.isArray(N[B])?N[B]:[N[B]];for(let C=0,F=D.length;C<F;C++){const ct=D[C],dt=Array.isArray(ct.value)?ct.value:[ct.value];for(let vt=0,St=dt.length;vt<St;vt++){const K=dt[vt],ut=R(K),tt=A%P,rt=tt%ut.boundary,wt=tt+rt;A+=rt,wt!==0&&P-wt<ut.storage&&(A+=P-wt),ct.__data=new Float32Array(ut.storage/Float32Array.BYTES_PER_ELEMENT),ct.__offset=A,A+=ut.storage}}}const k=A%P;return k>0&&(A+=P-k),L.__size=A,L.__cache={},this}function R(L){const N={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(N.boundary=4,N.storage=4):L.isVector2?(N.boundary=8,N.storage=8):L.isVector3||L.isColor?(N.boundary=16,N.storage=12):L.isVector4?(N.boundary=16,N.storage=16):L.isMatrix3?(N.boundary=48,N.storage=48):L.isMatrix4?(N.boundary=64,N.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),N}function M(L){const N=L.target;N.removeEventListener("dispose",M);const A=h.indexOf(N.__bindingPointIndex);h.splice(A,1),o.deleteBuffer(l[N.id]),delete l[N.id],delete u[N.id]}function S(){for(const L in l)o.deleteBuffer(l[L]);h=[],l={},u={}}return{bind:p,update:m,dispose:S}}class d3{constructor(e={}){const{canvas:i=GE(),context:r=null,depth:l=!0,stencil:u=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let y;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=r.getContextAttributes().alpha}else y=h;const E=new Uint32Array(4),R=new Int32Array(4);let M=null,S=null;const L=[],N=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let P=!1;this._outputColorSpace=ti;let k=0,B=0,G=null,D=-1,C=null;const F=new cn,ct=new cn;let dt=null;const vt=new Ue(0);let St=0,K=i.width,ut=i.height,tt=1,rt=null,wt=null;const At=new cn(0,0,K,ut),Ht=new cn(0,0,K,ut);let $t=!1;const X=new Mm;let Y=!1,gt=!1;const pt=new en,j=new st,I=new cn,O={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let V=!1;function Q(){return G===null?tt:1}let U=r;function xt(w,nt){return i.getContext(w,nt)}try{const w={alpha:!0,depth:l,stencil:u,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${fm}`),i.addEventListener("webglcontextlost",Ft,!1),i.addEventListener("webglcontextrestored",Zt,!1),i.addEventListener("webglcontextcreationerror",Lt,!1),U===null){const nt="webgl2";if(U=xt(nt,w),U===null)throw xt(nt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let q,Ct,ft,Et,Rt,Wt,le,pe,z,b,ot,yt,Nt,Mt,Kt,It,ee,ie,zt,Vt,ue,ne,kt,ge;function Z(){q=new E2(U),q.init(),ne=new r3(U,q),Ct=new g2(U,q,e,ne),ft=new i3(U,q),Ct.reversedDepthBuffer&&x&&ft.buffers.depth.setReversed(!0),Et=new A2(U),Rt=new XR,Wt=new a3(U,q,ft,Rt,Ct,ne,Et),le=new v2(A),pe=new M2(A),z=new NT(U),kt=new p2(U,z),b=new T2(U,z,Et,kt),ot=new C2(U,b,z,Et),zt=new R2(U,Ct,Wt),It=new _2(Rt),yt=new kR(A,le,pe,q,Ct,kt,It),Nt=new f3(A,Rt),Mt=new qR,Kt=new JR(q),ie=new d2(A,le,pe,ft,ot,y,p),ee=new e3(A,ot,Ct),ge=new h3(U,Et,Ct,ft),Vt=new m2(U,q,Et),ue=new b2(U,q,Et),Et.programs=yt.programs,A.capabilities=Ct,A.extensions=q,A.properties=Rt,A.renderLists=Mt,A.shadowMap=ee,A.state=ft,A.info=Et}Z();const Pt=new c3(A,U);this.xr=Pt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const w=q.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=q.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(w){w!==void 0&&(tt=w,this.setSize(K,ut,!1))},this.getSize=function(w){return w.set(K,ut)},this.setSize=function(w,nt,mt=!0){if(Pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=w,ut=nt,i.width=Math.floor(w*tt),i.height=Math.floor(nt*tt),mt===!0&&(i.style.width=w+"px",i.style.height=nt+"px"),this.setViewport(0,0,w,nt)},this.getDrawingBufferSize=function(w){return w.set(K*tt,ut*tt).floor()},this.setDrawingBufferSize=function(w,nt,mt){K=w,ut=nt,tt=mt,i.width=Math.floor(w*mt),i.height=Math.floor(nt*mt),this.setViewport(0,0,w,nt)},this.getCurrentViewport=function(w){return w.copy(F)},this.getViewport=function(w){return w.copy(At)},this.setViewport=function(w,nt,mt,_t){w.isVector4?At.set(w.x,w.y,w.z,w.w):At.set(w,nt,mt,_t),ft.viewport(F.copy(At).multiplyScalar(tt).round())},this.getScissor=function(w){return w.copy(Ht)},this.setScissor=function(w,nt,mt,_t){w.isVector4?Ht.set(w.x,w.y,w.z,w.w):Ht.set(w,nt,mt,_t),ft.scissor(ct.copy(Ht).multiplyScalar(tt).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(w){ft.setScissorTest($t=w)},this.setOpaqueSort=function(w){rt=w},this.setTransparentSort=function(w){wt=w},this.getClearColor=function(w){return w.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor(...arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha(...arguments)},this.clear=function(w=!0,nt=!0,mt=!0){let _t=0;if(w){let it=!1;if(G!==null){const Ot=G.texture.format;it=Ot===vm||Ot===_m||Ot===gm}if(it){const Ot=G.texture.type,Xt=Ot===oa||Ot===os||Ot===Bl||Ot===Fl||Ot===dm||Ot===pm,qt=ie.getClearColor(),Bt=ie.getClearAlpha(),Qt=qt.r,oe=qt.g,re=qt.b;Xt?(E[0]=Qt,E[1]=oe,E[2]=re,E[3]=Bt,U.clearBufferuiv(U.COLOR,0,E)):(R[0]=Qt,R[1]=oe,R[2]=re,R[3]=Bt,U.clearBufferiv(U.COLOR,0,R))}else _t|=U.COLOR_BUFFER_BIT}nt&&(_t|=U.DEPTH_BUFFER_BIT),mt&&(_t|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(_t)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Ft,!1),i.removeEventListener("webglcontextrestored",Zt,!1),i.removeEventListener("webglcontextcreationerror",Lt,!1),ie.dispose(),Mt.dispose(),Kt.dispose(),Rt.dispose(),le.dispose(),pe.dispose(),ot.dispose(),kt.dispose(),ge.dispose(),yt.dispose(),Pt.dispose(),Pt.removeEventListener("sessionstart",vn),Pt.removeEventListener("sessionend",On),ca.stop()};function Ft(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Zt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const w=Et.autoReset,nt=ee.enabled,mt=ee.autoUpdate,_t=ee.needsUpdate,it=ee.type;Z(),Et.autoReset=w,ee.enabled=nt,ee.autoUpdate=mt,ee.needsUpdate=_t,ee.type=it}function Lt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Dt(w){const nt=w.target;nt.removeEventListener("dispose",Dt),te(nt)}function te(w){me(w),Rt.remove(w)}function me(w){const nt=Rt.get(w).programs;nt!==void 0&&(nt.forEach(function(mt){yt.releaseProgram(mt)}),w.isShaderMaterial&&yt.releaseShaderCache(w))}this.renderBufferDirect=function(w,nt,mt,_t,it,Ot){nt===null&&(nt=O);const Xt=it.isMesh&&it.matrixWorld.determinant()<0,qt=jl(w,nt,mt,_t,it);ft.setMaterial(_t,Xt);let Bt=mt.index,Qt=1;if(_t.wireframe===!0){if(Bt=b.getWireframeAttribute(mt),Bt===void 0)return;Qt=2}const oe=mt.drawRange,re=mt.attributes.position;let Te=oe.start*Qt,He=(oe.start+oe.count)*Qt;Ot!==null&&(Te=Math.max(Te,Ot.start*Qt),He=Math.min(He,(Ot.start+Ot.count)*Qt)),Bt!==null?(Te=Math.max(Te,0),He=Math.min(He,Bt.count)):re!=null&&(Te=Math.max(Te,0),He=Math.min(He,re.count));const tn=He-Te;if(tn<0||tn===1/0)return;kt.setup(it,_t,qt,mt,Bt);let Ie,Le=Vt;if(Bt!==null&&(Ie=z.get(Bt),Le=ue,Le.setIndex(Ie)),it.isMesh)_t.wireframe===!0?(ft.setLineWidth(_t.wireframeLinewidth*Q()),Le.setMode(U.LINES)):Le.setMode(U.TRIANGLES);else if(it.isLine){let se=_t.linewidth;se===void 0&&(se=1),ft.setLineWidth(se*Q()),it.isLineSegments?Le.setMode(U.LINES):it.isLineLoop?Le.setMode(U.LINE_LOOP):Le.setMode(U.LINE_STRIP)}else it.isPoints?Le.setMode(U.POINTS):it.isSprite&&Le.setMode(U.TRIANGLES);if(it.isBatchedMesh)if(it._multiDrawInstances!==null)yo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Le.renderMultiDrawInstances(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount,it._multiDrawInstances);else if(q.get("WEBGL_multi_draw"))Le.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{const se=it._multiDrawStarts,Be=it._multiDrawCounts,Me=it._multiDrawCount,xn=Bt?z.get(Bt).bytesPerElement:1,ni=Rt.get(_t).currentProgram.getUniforms();for(let Oe=0;Oe<Me;Oe++)ni.setValue(U,"_gl_DrawID",Oe),Le.render(se[Oe]/xn,Be[Oe])}else if(it.isInstancedMesh)Le.renderInstances(Te,tn,it.count);else if(mt.isInstancedBufferGeometry){const se=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,Be=Math.min(mt.instanceCount,se);Le.renderInstances(Te,tn,Be)}else Le.render(Te,tn)};function We(w,nt,mt){w.transparent===!0&&w.side===Ua&&w.forceSinglePass===!1?(w.side=ei,w.needsUpdate=!0,mi(w,nt,mt),w.side=vr,w.needsUpdate=!0,mi(w,nt,mt),w.side=Ua):mi(w,nt,mt)}this.compile=function(w,nt,mt=null){mt===null&&(mt=w),S=Kt.get(mt),S.init(nt),N.push(S),mt.traverseVisible(function(it){it.isLight&&it.layers.test(nt.layers)&&(S.pushLight(it),it.castShadow&&S.pushShadow(it))}),w!==mt&&w.traverseVisible(function(it){it.isLight&&it.layers.test(nt.layers)&&(S.pushLight(it),it.castShadow&&S.pushShadow(it))}),S.setupLights();const _t=new Set;return w.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;const Ot=it.material;if(Ot)if(Array.isArray(Ot))for(let Xt=0;Xt<Ot.length;Xt++){const qt=Ot[Xt];We(qt,mt,it),_t.add(qt)}else We(Ot,mt,it),_t.add(Ot)}),S=N.pop(),_t},this.compileAsync=function(w,nt,mt=null){const _t=this.compile(w,nt,mt);return new Promise(it=>{function Ot(){if(_t.forEach(function(Xt){Rt.get(Xt).currentProgram.isReady()&&_t.delete(Xt)}),_t.size===0){it(w);return}setTimeout(Ot,10)}q.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let Re=null;function an(w){Re&&Re(w)}function vn(){ca.stop()}function On(){ca.start()}const ca=new bS;ca.setAnimationLoop(an),typeof self<"u"&&ca.setContext(self),this.setAnimationLoop=function(w){Re=w,Pt.setAnimationLoop(w),w===null?ca.stop():ca.start()},Pt.addEventListener("sessionstart",vn),Pt.addEventListener("sessionend",On),this.render=function(w,nt){if(nt!==void 0&&nt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),nt.parent===null&&nt.matrixWorldAutoUpdate===!0&&nt.updateMatrixWorld(),Pt.enabled===!0&&Pt.isPresenting===!0&&(Pt.cameraAutoUpdate===!0&&Pt.updateCamera(nt),nt=Pt.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,nt,G),S=Kt.get(w,N.length),S.init(nt),N.push(S),pt.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),X.setFromProjectionMatrix(pt,sa,nt.reversedDepth),gt=this.localClippingEnabled,Y=It.init(this.clippingPlanes,gt),M=Mt.get(w,L.length),M.init(),L.push(M),Pt.enabled===!0&&Pt.isPresenting===!0){const Ot=A.xr.getDepthSensingMesh();Ot!==null&&No(Ot,nt,-1/0,A.sortObjects)}No(w,nt,0,A.sortObjects),M.finish(),A.sortObjects===!0&&M.sort(rt,wt),V=Pt.enabled===!1||Pt.isPresenting===!1||Pt.hasDepthSensing()===!1,V&&ie.addToRenderList(M,w),this.info.render.frame++,Y===!0&&It.beginShadows();const mt=S.state.shadowsArray;ee.render(mt,w,nt),Y===!0&&It.endShadows(),this.info.autoReset===!0&&this.info.reset();const _t=M.opaque,it=M.transmissive;if(S.setupLights(),nt.isArrayCamera){const Ot=nt.cameras;if(it.length>0)for(let Xt=0,qt=Ot.length;Xt<qt;Xt++){const Bt=Ot[Xt];yr(_t,it,w,Bt)}V&&ie.render(w);for(let Xt=0,qt=Ot.length;Xt<qt;Xt++){const Bt=Ot[Xt];Wl(M,w,Bt,Bt.viewport)}}else it.length>0&&yr(_t,it,w,nt),V&&ie.render(w),Wl(M,w,nt);G!==null&&B===0&&(Wt.updateMultisampleRenderTarget(G),Wt.updateRenderTargetMipmap(G)),w.isScene===!0&&w.onAfterRender(A,w,nt),kt.resetDefaultState(),D=-1,C=null,N.pop(),N.length>0?(S=N[N.length-1],Y===!0&&It.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,L.pop(),L.length>0?M=L[L.length-1]:M=null};function No(w,nt,mt,_t){if(w.visible===!1)return;if(w.layers.test(nt.layers)){if(w.isGroup)mt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(nt);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||X.intersectsSprite(w)){_t&&I.setFromMatrixPosition(w.matrixWorld).applyMatrix4(pt);const Xt=ot.update(w),qt=w.material;qt.visible&&M.push(w,Xt,qt,mt,I.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||X.intersectsObject(w))){const Xt=ot.update(w),qt=w.material;if(_t&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),I.copy(w.boundingSphere.center)):(Xt.boundingSphere===null&&Xt.computeBoundingSphere(),I.copy(Xt.boundingSphere.center)),I.applyMatrix4(w.matrixWorld).applyMatrix4(pt)),Array.isArray(qt)){const Bt=Xt.groups;for(let Qt=0,oe=Bt.length;Qt<oe;Qt++){const re=Bt[Qt],Te=qt[re.materialIndex];Te&&Te.visible&&M.push(w,Xt,Te,mt,I.z,re)}}else qt.visible&&M.push(w,Xt,qt,mt,I.z,null)}}const Ot=w.children;for(let Xt=0,qt=Ot.length;Xt<qt;Xt++)No(Ot[Xt],nt,mt,_t)}function Wl(w,nt,mt,_t){const it=w.opaque,Ot=w.transmissive,Xt=w.transparent;S.setupLightsView(mt),Y===!0&&It.setGlobalState(A.clippingPlanes,mt),_t&&ft.viewport(F.copy(_t)),it.length>0&&ua(it,nt,mt),Ot.length>0&&ua(Ot,nt,mt),Xt.length>0&&ua(Xt,nt,mt),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function yr(w,nt,mt,_t){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[_t.id]===void 0&&(S.state.transmissionRenderTarget[_t.id]=new ls(1,1,{generateMipmaps:!0,type:q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float")?Xl:oa,minFilter:is,samples:4,stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pe.workingColorSpace}));const Ot=S.state.transmissionRenderTarget[_t.id],Xt=_t.viewport||F;Ot.setSize(Xt.z*A.transmissionResolutionScale,Xt.w*A.transmissionResolutionScale);const qt=A.getRenderTarget(),Bt=A.getActiveCubeFace(),Qt=A.getActiveMipmapLevel();A.setRenderTarget(Ot),A.getClearColor(vt),St=A.getClearAlpha(),St<1&&A.setClearColor(16777215,.5),A.clear(),V&&ie.render(mt);const oe=A.toneMapping;A.toneMapping=gr;const re=_t.viewport;if(_t.viewport!==void 0&&(_t.viewport=void 0),S.setupLightsView(_t),Y===!0&&It.setGlobalState(A.clippingPlanes,_t),ua(w,mt,_t),Wt.updateMultisampleRenderTarget(Ot),Wt.updateRenderTargetMipmap(Ot),q.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let He=0,tn=nt.length;He<tn;He++){const Ie=nt[He],Le=Ie.object,se=Ie.geometry,Be=Ie.material,Me=Ie.group;if(Be.side===Ua&&Le.layers.test(_t.layers)){const xn=Be.side;Be.side=ei,Be.needsUpdate=!0,Mr(Le,mt,_t,se,Be,Me),Be.side=xn,Be.needsUpdate=!0,Te=!0}}Te===!0&&(Wt.updateMultisampleRenderTarget(Ot),Wt.updateRenderTargetMipmap(Ot))}A.setRenderTarget(qt,Bt,Qt),A.setClearColor(vt,St),re!==void 0&&(_t.viewport=re),A.toneMapping=oe}function ua(w,nt,mt){const _t=nt.isScene===!0?nt.overrideMaterial:null;for(let it=0,Ot=w.length;it<Ot;it++){const Xt=w[it],qt=Xt.object,Bt=Xt.geometry,Qt=Xt.group;let oe=Xt.material;oe.allowOverride===!0&&_t!==null&&(oe=_t),qt.layers.test(mt.layers)&&Mr(qt,nt,mt,Bt,oe,Qt)}}function Mr(w,nt,mt,_t,it,Ot){w.onBeforeRender(A,nt,mt,_t,it,Ot),w.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),it.onBeforeRender(A,nt,mt,_t,w,Ot),it.transparent===!0&&it.side===Ua&&it.forceSinglePass===!1?(it.side=ei,it.needsUpdate=!0,A.renderBufferDirect(mt,nt,_t,it,w,Ot),it.side=vr,it.needsUpdate=!0,A.renderBufferDirect(mt,nt,_t,it,w,Ot),it.side=Ua):A.renderBufferDirect(mt,nt,_t,it,w,Ot),w.onAfterRender(A,nt,mt,_t,it,Ot)}function mi(w,nt,mt){nt.isScene!==!0&&(nt=O);const _t=Rt.get(w),it=S.state.lights,Ot=S.state.shadowsArray,Xt=it.state.version,qt=yt.getParameters(w,it.state,Ot,nt,mt),Bt=yt.getProgramCacheKey(qt);let Qt=_t.programs;_t.environment=w.isMeshStandardMaterial?nt.environment:null,_t.fog=nt.fog,_t.envMap=(w.isMeshStandardMaterial?pe:le).get(w.envMap||_t.environment),_t.envMapRotation=_t.environment!==null&&w.envMap===null?nt.environmentRotation:w.envMapRotation,Qt===void 0&&(w.addEventListener("dispose",Dt),Qt=new Map,_t.programs=Qt);let oe=Qt.get(Bt);if(oe!==void 0){if(_t.currentProgram===oe&&_t.lightsStateVersion===Xt)return Oa(w,qt),oe}else qt.uniforms=yt.getUniforms(w),w.onBeforeCompile(qt,A),oe=yt.acquireProgram(qt,Bt),Qt.set(Bt,oe),_t.uniforms=qt.uniforms;const re=_t.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(re.clippingPlanes=It.uniform),Oa(w,qt),_t.needsLights=Zl(w),_t.lightsStateVersion=Xt,_t.needsLights&&(re.ambientLightColor.value=it.state.ambient,re.lightProbe.value=it.state.probe,re.directionalLights.value=it.state.directional,re.directionalLightShadows.value=it.state.directionalShadow,re.spotLights.value=it.state.spot,re.spotLightShadows.value=it.state.spotShadow,re.rectAreaLights.value=it.state.rectArea,re.ltc_1.value=it.state.rectAreaLTC1,re.ltc_2.value=it.state.rectAreaLTC2,re.pointLights.value=it.state.point,re.pointLightShadows.value=it.state.pointShadow,re.hemisphereLights.value=it.state.hemi,re.directionalShadowMap.value=it.state.directionalShadowMap,re.directionalShadowMatrix.value=it.state.directionalShadowMatrix,re.spotShadowMap.value=it.state.spotShadowMap,re.spotLightMatrix.value=it.state.spotLightMatrix,re.spotLightMap.value=it.state.spotLightMap,re.pointShadowMap.value=it.state.pointShadowMap,re.pointShadowMatrix.value=it.state.pointShadowMatrix),_t.currentProgram=oe,_t.uniformsList=null,oe}function Er(w){if(w.uniformsList===null){const nt=w.currentProgram.getUniforms();w.uniformsList=Qu.seqWithValue(nt.seq,w.uniforms)}return w.uniformsList}function Oa(w,nt){const mt=Rt.get(w);mt.outputColorSpace=nt.outputColorSpace,mt.batching=nt.batching,mt.batchingColor=nt.batchingColor,mt.instancing=nt.instancing,mt.instancingColor=nt.instancingColor,mt.instancingMorph=nt.instancingMorph,mt.skinning=nt.skinning,mt.morphTargets=nt.morphTargets,mt.morphNormals=nt.morphNormals,mt.morphColors=nt.morphColors,mt.morphTargetsCount=nt.morphTargetsCount,mt.numClippingPlanes=nt.numClippingPlanes,mt.numIntersection=nt.numClipIntersection,mt.vertexAlphas=nt.vertexAlphas,mt.vertexTangents=nt.vertexTangents,mt.toneMapping=nt.toneMapping}function jl(w,nt,mt,_t,it){nt.isScene!==!0&&(nt=O),Wt.resetTextureUnits();const Ot=nt.fog,Xt=_t.isMeshStandardMaterial?nt.environment:null,qt=G===null?A.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Ao,Bt=(_t.isMeshStandardMaterial?pe:le).get(_t.envMap||Xt),Qt=_t.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,oe=!!mt.attributes.tangent&&(!!_t.normalMap||_t.anisotropy>0),re=!!mt.morphAttributes.position,Te=!!mt.morphAttributes.normal,He=!!mt.morphAttributes.color;let tn=gr;_t.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(tn=A.toneMapping);const Ie=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,Le=Ie!==void 0?Ie.length:0,se=Rt.get(_t),Be=S.state.lights;if(Y===!0&&(gt===!0||w!==C)){const sn=w===C&&_t.id===D;It.setState(_t,w,sn)}let Me=!1;_t.version===se.__version?(se.needsLights&&se.lightsStateVersion!==Be.state.version||se.outputColorSpace!==qt||it.isBatchedMesh&&se.batching===!1||!it.isBatchedMesh&&se.batching===!0||it.isBatchedMesh&&se.batchingColor===!0&&it.colorTexture===null||it.isBatchedMesh&&se.batchingColor===!1&&it.colorTexture!==null||it.isInstancedMesh&&se.instancing===!1||!it.isInstancedMesh&&se.instancing===!0||it.isSkinnedMesh&&se.skinning===!1||!it.isSkinnedMesh&&se.skinning===!0||it.isInstancedMesh&&se.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&se.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&se.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&se.instancingMorph===!1&&it.morphTexture!==null||se.envMap!==Bt||_t.fog===!0&&se.fog!==Ot||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==It.numPlanes||se.numIntersection!==It.numIntersection)||se.vertexAlphas!==Qt||se.vertexTangents!==oe||se.morphTargets!==re||se.morphNormals!==Te||se.morphColors!==He||se.toneMapping!==tn||se.morphTargetsCount!==Le)&&(Me=!0):(Me=!0,se.__version=_t.version);let xn=se.currentProgram;Me===!0&&(xn=mi(_t,nt,it));let ni=!1,Oe=!1,za=!1;const Qe=xn.getUniforms(),Gn=se.uniforms;if(ft.useProgram(xn.program)&&(ni=!0,Oe=!0,za=!0),_t.id!==D&&(D=_t.id,Oe=!0),ni||C!==w){ft.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Qe.setValue(U,"projectionMatrix",w.projectionMatrix),Qe.setValue(U,"viewMatrix",w.matrixWorldInverse);const zn=Qe.map.cameraPosition;zn!==void 0&&zn.setValue(U,j.setFromMatrixPosition(w.matrixWorld)),Ct.logarithmicDepthBuffer&&Qe.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(_t.isMeshPhongMaterial||_t.isMeshToonMaterial||_t.isMeshLambertMaterial||_t.isMeshBasicMaterial||_t.isMeshStandardMaterial||_t.isShaderMaterial)&&Qe.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),C!==w&&(C=w,Oe=!0,za=!0)}if(it.isSkinnedMesh){Qe.setOptional(U,it,"bindMatrix"),Qe.setOptional(U,it,"bindMatrixInverse");const sn=it.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Qe.setValue(U,"boneTexture",sn.boneTexture,Wt))}it.isBatchedMesh&&(Qe.setOptional(U,it,"batchingTexture"),Qe.setValue(U,"batchingTexture",it._matricesTexture,Wt),Qe.setOptional(U,it,"batchingIdTexture"),Qe.setValue(U,"batchingIdTexture",it._indirectTexture,Wt),Qe.setOptional(U,it,"batchingColorTexture"),it._colorsTexture!==null&&Qe.setValue(U,"batchingColorTexture",it._colorsTexture,Wt));const fn=mt.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&zt.update(it,mt,xn),(Oe||se.receiveShadow!==it.receiveShadow)&&(se.receiveShadow=it.receiveShadow,Qe.setValue(U,"receiveShadow",it.receiveShadow)),_t.isMeshGouraudMaterial&&_t.envMap!==null&&(Gn.envMap.value=Bt,Gn.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),_t.isMeshStandardMaterial&&_t.envMap===null&&nt.environment!==null&&(Gn.envMapIntensity.value=nt.environmentIntensity),Oe&&(Qe.setValue(U,"toneMappingExposure",A.toneMappingExposure),se.needsLights&&cf(Gn,za),Ot&&_t.fog===!0&&Nt.refreshFogUniforms(Gn,Ot),Nt.refreshMaterialUniforms(Gn,_t,tt,ut,S.state.transmissionRenderTarget[w.id]),Qu.upload(U,Er(se),Gn,Wt)),_t.isShaderMaterial&&_t.uniformsNeedUpdate===!0&&(Qu.upload(U,Er(se),Gn,Wt),_t.uniformsNeedUpdate=!1),_t.isSpriteMaterial&&Qe.setValue(U,"center",it.center),Qe.setValue(U,"modelViewMatrix",it.modelViewMatrix),Qe.setValue(U,"normalMatrix",it.normalMatrix),Qe.setValue(U,"modelMatrix",it.matrixWorld),_t.isShaderMaterial||_t.isRawShaderMaterial){const sn=_t.uniformsGroups;for(let zn=0,fs=sn.length;zn<fs;zn++){const Xi=sn[zn];ge.update(Xi,xn),ge.bind(Xi,xn)}}return xn}function cf(w,nt){w.ambientLightColor.needsUpdate=nt,w.lightProbe.needsUpdate=nt,w.directionalLights.needsUpdate=nt,w.directionalLightShadows.needsUpdate=nt,w.pointLights.needsUpdate=nt,w.pointLightShadows.needsUpdate=nt,w.spotLights.needsUpdate=nt,w.spotLightShadows.needsUpdate=nt,w.rectAreaLights.needsUpdate=nt,w.hemisphereLights.needsUpdate=nt}function Zl(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(w,nt,mt){const _t=Rt.get(w);_t.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,_t.__autoAllocateDepthBuffer===!1&&(_t.__useRenderToTexture=!1),Rt.get(w.texture).__webglTexture=nt,Rt.get(w.depthTexture).__webglTexture=_t.__autoAllocateDepthBuffer?void 0:mt,_t.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,nt){const mt=Rt.get(w);mt.__webglFramebuffer=nt,mt.__useDefaultFramebuffer=nt===void 0};const Lo=U.createFramebuffer();this.setRenderTarget=function(w,nt=0,mt=0){G=w,k=nt,B=mt;let _t=!0,it=null,Ot=!1,Xt=!1;if(w){const Bt=Rt.get(w);if(Bt.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(U.FRAMEBUFFER,null),_t=!1;else if(Bt.__webglFramebuffer===void 0)Wt.setupRenderTarget(w);else if(Bt.__hasExternalTextures)Wt.rebindTextures(w,Rt.get(w.texture).__webglTexture,Rt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const re=w.depthTexture;if(Bt.__boundDepthTexture!==re){if(re!==null&&Rt.has(re)&&(w.width!==re.image.width||w.height!==re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(w)}}const Qt=w.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Xt=!0);const oe=Rt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(oe[nt])?it=oe[nt][mt]:it=oe[nt],Ot=!0):w.samples>0&&Wt.useMultisampledRTT(w)===!1?it=Rt.get(w).__webglMultisampledFramebuffer:Array.isArray(oe)?it=oe[mt]:it=oe,F.copy(w.viewport),ct.copy(w.scissor),dt=w.scissorTest}else F.copy(At).multiplyScalar(tt).floor(),ct.copy(Ht).multiplyScalar(tt).floor(),dt=$t;if(mt!==0&&(it=Lo),ft.bindFramebuffer(U.FRAMEBUFFER,it)&&_t&&ft.drawBuffers(w,it),ft.viewport(F),ft.scissor(ct),ft.setScissorTest(dt),Ot){const Bt=Rt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Bt.__webglTexture,mt)}else if(Xt){const Bt=nt;for(let Qt=0;Qt<w.textures.length;Qt++){const oe=Rt.get(w.textures[Qt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Qt,oe.__webglTexture,mt,Bt)}}else if(w!==null&&mt!==0){const Bt=Rt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Bt.__webglTexture,mt)}D=-1},this.readRenderTargetPixels=function(w,nt,mt,_t,it,Ot,Xt,qt=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Rt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Xt!==void 0&&(Bt=Bt[Xt]),Bt){ft.bindFramebuffer(U.FRAMEBUFFER,Bt);try{const Qt=w.textures[qt],oe=Qt.format,re=Qt.type;if(!Ct.textureFormatReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ct.textureTypeReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}nt>=0&&nt<=w.width-_t&&mt>=0&&mt<=w.height-it&&(w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+qt),U.readPixels(nt,mt,_t,it,ne.convert(oe),ne.convert(re),Ot))}finally{const Qt=G!==null?Rt.get(G).__webglFramebuffer:null;ft.bindFramebuffer(U.FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(w,nt,mt,_t,it,Ot,Xt,qt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Rt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Xt!==void 0&&(Bt=Bt[Xt]),Bt)if(nt>=0&&nt<=w.width-_t&&mt>=0&&mt<=w.height-it){ft.bindFramebuffer(U.FRAMEBUFFER,Bt);const Qt=w.textures[qt],oe=Qt.format,re=Qt.type;if(!Ct.textureFormatReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ct.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Te=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Te),U.bufferData(U.PIXEL_PACK_BUFFER,Ot.byteLength,U.STREAM_READ),w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+qt),U.readPixels(nt,mt,_t,it,ne.convert(oe),ne.convert(re),0);const He=G!==null?Rt.get(G).__webglFramebuffer:null;ft.bindFramebuffer(U.FRAMEBUFFER,He);const tn=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await VE(U,tn,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Te),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ot),U.deleteBuffer(Te),U.deleteSync(tn),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,nt=null,mt=0){const _t=Math.pow(2,-mt),it=Math.floor(w.image.width*_t),Ot=Math.floor(w.image.height*_t),Xt=nt!==null?nt.x:0,qt=nt!==null?nt.y:0;Wt.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,mt,0,0,Xt,qt,it,Ot),ft.unbindTexture()};const Tr=U.createFramebuffer(),uf=U.createFramebuffer();this.copyTextureToTexture=function(w,nt,mt=null,_t=null,it=0,Ot=null){Ot===null&&(it!==0?(yo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ot=it,it=0):Ot=0);let Xt,qt,Bt,Qt,oe,re,Te,He,tn;const Ie=w.isCompressedTexture?w.mipmaps[Ot]:w.image;if(mt!==null)Xt=mt.max.x-mt.min.x,qt=mt.max.y-mt.min.y,Bt=mt.isBox3?mt.max.z-mt.min.z:1,Qt=mt.min.x,oe=mt.min.y,re=mt.isBox3?mt.min.z:0;else{const fn=Math.pow(2,-it);Xt=Math.floor(Ie.width*fn),qt=Math.floor(Ie.height*fn),w.isDataArrayTexture?Bt=Ie.depth:w.isData3DTexture?Bt=Math.floor(Ie.depth*fn):Bt=1,Qt=0,oe=0,re=0}_t!==null?(Te=_t.x,He=_t.y,tn=_t.z):(Te=0,He=0,tn=0);const Le=ne.convert(nt.format),se=ne.convert(nt.type);let Be;nt.isData3DTexture?(Wt.setTexture3D(nt,0),Be=U.TEXTURE_3D):nt.isDataArrayTexture||nt.isCompressedArrayTexture?(Wt.setTexture2DArray(nt,0),Be=U.TEXTURE_2D_ARRAY):(Wt.setTexture2D(nt,0),Be=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,nt.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,nt.unpackAlignment);const Me=U.getParameter(U.UNPACK_ROW_LENGTH),xn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),ni=U.getParameter(U.UNPACK_SKIP_PIXELS),Oe=U.getParameter(U.UNPACK_SKIP_ROWS),za=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ie.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ie.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Qt),U.pixelStorei(U.UNPACK_SKIP_ROWS,oe),U.pixelStorei(U.UNPACK_SKIP_IMAGES,re);const Qe=w.isDataArrayTexture||w.isData3DTexture,Gn=nt.isDataArrayTexture||nt.isData3DTexture;if(w.isDepthTexture){const fn=Rt.get(w),sn=Rt.get(nt),zn=Rt.get(fn.__renderTarget),fs=Rt.get(sn.__renderTarget);ft.bindFramebuffer(U.READ_FRAMEBUFFER,zn.__webglFramebuffer),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,fs.__webglFramebuffer);for(let Xi=0;Xi<Bt;Xi++)Qe&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Rt.get(w).__webglTexture,it,re+Xi),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Rt.get(nt).__webglTexture,Ot,tn+Xi)),U.blitFramebuffer(Qt,oe,Xt,qt,Te,He,Xt,qt,U.DEPTH_BUFFER_BIT,U.NEAREST);ft.bindFramebuffer(U.READ_FRAMEBUFFER,null),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(it!==0||w.isRenderTargetTexture||Rt.has(w)){const fn=Rt.get(w),sn=Rt.get(nt);ft.bindFramebuffer(U.READ_FRAMEBUFFER,Tr),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,uf);for(let zn=0;zn<Bt;zn++)Qe?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,fn.__webglTexture,it,re+zn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,fn.__webglTexture,it),Gn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,sn.__webglTexture,Ot,tn+zn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,sn.__webglTexture,Ot),it!==0?U.blitFramebuffer(Qt,oe,Xt,qt,Te,He,Xt,qt,U.COLOR_BUFFER_BIT,U.NEAREST):Gn?U.copyTexSubImage3D(Be,Ot,Te,He,tn+zn,Qt,oe,Xt,qt):U.copyTexSubImage2D(Be,Ot,Te,He,Qt,oe,Xt,qt);ft.bindFramebuffer(U.READ_FRAMEBUFFER,null),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Gn?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Be,Ot,Te,He,tn,Xt,qt,Bt,Le,se,Ie.data):nt.isCompressedArrayTexture?U.compressedTexSubImage3D(Be,Ot,Te,He,tn,Xt,qt,Bt,Le,Ie.data):U.texSubImage3D(Be,Ot,Te,He,tn,Xt,qt,Bt,Le,se,Ie):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ot,Te,He,Xt,qt,Le,se,Ie.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ot,Te,He,Ie.width,Ie.height,Le,Ie.data):U.texSubImage2D(U.TEXTURE_2D,Ot,Te,He,Xt,qt,Le,se,Ie);U.pixelStorei(U.UNPACK_ROW_LENGTH,Me),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ni),U.pixelStorei(U.UNPACK_SKIP_ROWS,Oe),U.pixelStorei(U.UNPACK_SKIP_IMAGES,za),Ot===0&&nt.generateMipmaps&&U.generateMipmap(Be),ft.unbindTexture()},this.copyTextureToTexture3D=function(w,nt,mt=null,_t=null,it=0){return yo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,nt,mt,_t,it)},this.initRenderTarget=function(w){Rt.get(w).__webglFramebuffer===void 0&&Wt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Wt.setTextureCube(w,0):w.isData3DTexture?Wt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Wt.setTexture2DArray(w,0):Wt.setTexture2D(w,0),ft.unbindTexture()},this.resetState=function(){k=0,B=0,G=null,ft.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Pe._getDrawingBufferColorSpace(e),i.unpackColorSpace=Pe._getUnpackColorSpace()}}const US=(o,e,i)=>Math.max(e,Math.min(i,o)),jx=o=>(o=US(o,0,1),o*o*(3-2*o));function p3(o,e,i="dynamic"){const r=Math.floor(o.d/ce),l=jn(o.seed,r),u=jn(o.seed,o.target),h=o.target*ce+u.fork-o.d,d=o.d-r*ce,p=US((1-e)*1.1,0,.67),m=Math.max(8,o.speed*1.35),g=l&&o.lastLock>=r&&o.target>r&&(l.hazard?o.locks[r]===l.safe:o.lastPass>=r),x=l!=null&&l.hazard?l.check-3:(l==null?void 0:l.check)??0,E=i!=="steady"&&i!==!1&&g&&h>m?jx((d-x)/2.8)*jx((h-m)/Math.max(3,o.speed*.45)):0,R=i==="cinematic"?27:17,M=l!=null&&l.hazard?-l.hazard:r%2===0?1:-1,S=ia(o),L=zl(o),N={x:S*.22,y:18+p*10+L*.45,z:17+p*7,lookX:S*.12,lookY:L*.28,lookZ:-11-p*3,fov:55+p*9},A=R*Math.PI/180*E*M,P=N.z-N.lookZ;return{x:N.x+Math.sin(A)*P,y:N.y-E*(i==="cinematic"?3.2:1.65),z:N.lookZ+Math.cos(A)*P,lookX:N.lookX,lookY:N.lookY,lookZ:N.lookZ,fov:N.fov-E*1.6,scenic:E,angle:Math.abs(A)*180/Math.PI,overview:E===0}}const Ju=[{sky:"#a9c9b0",fog:"#a9c9b0",earth:"#70956b",edge:"#506f54",grass:"#87ad6a",tree:["#426c49","#548557","#6f9d5c"],rock:"#8b9b87",water:"#608f8a"},{sky:"#d5c3a4",fog:"#d5c3a4",earth:"#a99c82",edge:"#827e70",grass:"#c5ac77",tree:["#756a54","#9b7950","#b29262"],rock:"#8e8274",water:"#909589"},{sky:"#b8d7e5",fog:"#b8d7e5",earth:"#e5eff0",edge:"#a3c0cc",grass:"#f5f7ed",tree:["#527e87","#668b91","#94b6b5"],rock:"#9db5c3",water:"#7cabbb"},{sky:"#27354f",fog:"#27354f",earth:"#434c60",edge:"#33384c",grass:"#52627a",tree:["#59738a","#4f6179","#766481"],rock:"#54617c",water:"#344d68"}],Ai=(o,e=0,i=0)=>{const r=Math.sin(o*127.13+e*311.77+i*74.21)*43758.5453;return r-Math.floor(r)},m3=o=>new Ue(o),Sr={box:new us(1,1,1),cone:new Tm(1,1,6),cylinder:new kl(1,1,1,10),rock:new Am(1,0),sphere:new Rm(1,10,8),wheel:new kl(1,1,1,12)},xp=new Map;function Vi(o,e=!1){const i=o+":"+e;return xp.has(i)||xp.set(i,e?new as({color:o}):new ET({color:o,roughness:.86,metalness:0})),xp.get(i)}function Uo(o,e,i,r,l,u,h=1,d=1,p=1,m=0){const _=new Fn(e,i);return _.position.set(r,l,u),_.scale.set(h,d,p),_.rotation.y=m,o.add(_),_}const he=(o,e,i,r,l,u,h,d,p=0,m=!1)=>Uo(o,Sr.box,Vi(e,m),i,r,l,u,h,d,p),Sp=(o,e,i,r,l,u,h,d=u)=>Uo(o,Sr.cone,Vi(e),i,r,l,u,h,d),rs=(o,e,i,r,l,u,h,d=u)=>Uo(o,Sr.cylinder,Vi(e),i,r,l,u,h,d),yp=(o,e,i,r,l,u,h,d=u)=>Uo(o,Sr.rock,Vi(e),i,r,l,u,h,d,Ai(i,l)*6);function wm({body:o="#edac41",roof:e="#334a43",small:i=!1}={}){const r=new wi;he(r,"#293638",0,.38,0,1.65,.34,2.88),he(r,o,0,.91,-.2,1.52,.88,2.18),he(r,e,0,1.78,.53,1.64,.24,1.22),he(r,o,0,1.32,.53,1.49,.84,1.05),he(r,"#719eaa",0,1.43,-.02,1.16,.5,.06,0,!0);for(const l of[-1,1]){he(r,"#719eaa",l*.753,1.44,.54,.04,.47,.6,0,!0),he(r,"#f4d58d",l*.78,.92,-.2,.035,.12,2.16);for(const u of[-.93,.92]){const h=rs(r,"#263037",l*.78,.36,u,.33,.24);h.rotation.z=Math.PI/2;const d=rs(r,"#a49777",l*.92,.36,u,.16,.07);d.rotation.z=Math.PI/2}he(r,"#fdf2bd",l*.49,.83,-1.32,.28,.27,.075,0,!0),he(r,"#542b28",l*.5,.66,1.28,.22,.21,.05)}he(r,"#a25b2a",0,.47,-1.39,1.68,.26,.27),he(r,"#33413d",0,.91,-1.31,.68,.32,.08);for(let l=0;l<4;l++)he(r,"#7c998e",0,.81+l*.06,-1.36,.59,.023,.03);return rs(r,e,0,1.55,-.79,.19,.48),rs(r,e,0,1.82,-.79,.27,.11),i&&r.scale.setScalar(.88),r}function NS(){const o=new wi;he(o,"#29433e",0,.47,0,1.48,.36,2.42),he(o,"#a77942",0,.91,0,1.46,.76,2.26),he(o,"#dcb16a",0,1.34,0,1.55,.14,2.36);for(const e of[-1,1]){for(let i=0;i<5;i++)he(o,"#795832",e*.74,1.01,-.88+i*.44,.075,.65,.09);for(const i of[-.8,.8]){let r=rs(o,"#283438",e*.77,.33,i,.28,.22);r.rotation.z=Math.PI/2}}return o}function ku(o,e,i,r,l,u){const h=[],d=[];for(let _=0;_<e.length;_++){const g=e[_],x=e[Math.max(0,_-1)],y=e[Math.min(e.length-1,_+1)],E=y.x-x.x,R=y.z-x.z,M=Math.hypot(E,R)||1,S=-R/M,L=E/M;if(h.push(g.x+S*i*.5,r+(g.y||0),g.z+L*i*.5,g.x-S*i*.5,r+(g.y||0),g.z-L*i*.5),_){const N=_*2;d.push(N-2,N,N-1,N-1,N,N+1)}}const p=new pi;p.setAttribute("position",new _n(h,3)),p.setIndex(d),p.computeVertexNormals(),u.push(p);const m=new Fn(p,l);return o.add(m),m}function Xu(o,e,i,r,l=0){const u=Math.max(2,Math.ceil((r-i)*4));return Array.from({length:u+1},(h,d)=>{const p=i+(r-i)*d/u,m=o?(Ve(p+.02,e,o)-Ve(p-.02,e,o))/.04:0,_=Math.hypot(1,m);return{x:(o?Ve(p,e,o):0)+l/_,y:_r(p,e,o),z:-p+l*m/_}})}function g3(o,e,i){const r=e?[[0,0,e.fork],[1,e.fork,24.6],[-1,e.fork,24.6],[0,24.6,ce]]:[[0,0,ce]],l=[];for(const[p,m,_]of r){const g=Xu(e,p,m,_);ku(o,g,2.48,.055,Vi("#676957"),i);for(const x of[-.68,.68])ku(o,Xu(e,p,m,_,x),.13,.255,Vi("#c9d1cd"),i),ku(o,Xu(e,p,m,_,x),.19,.17,Vi("#444e4c"),i);for(let x=m+.35;x<_;x+=.72){const y=e?Ve(x,p,e):0,E=e?(Ve(x+.05,p,e)-Ve(x-.05,p,e))/.1:0;l.push({x:y,y:_r(x,p,e),z:-x,angle:-Math.atan(E)})}}const u=new yS(Sr.box,Vi("#8c6846"),l.length),h=new yn;if(l.forEach((p,m)=>{h.position.set(p.x,.115+p.y,p.z),h.rotation.y=p.angle,h.scale.set(1.92,.14,.23),h.updateMatrix(),u.setMatrixAt(m,h.matrix)}),o.add(u),e!=null&&e.high)for(let p=e.fork+1.4;p<24;p+=1.45){const m=_r(p,e.high,e),_=Ve(p,e.high,e);if(m<.22)continue;const g=-Math.atan2(Ve(p+.1,e.high,e)-Ve(p-.1,e.high,e),.2);he(o,"#777c76",_,m-.19,-p,2.6,.35,1.7,g),m>.8&&he(o,"#919d94",_,(m-.35)/2,-p,1.25,m-.35,1.05,g)}const d={};if(e)for(const p of[-1,1]){let m=ku(o,Xu(e,p,e.fork+.12,24.3),.49,.286,Vi("#ffe17a",!0),i);m.visible=!1,d[p]=m}return d}function _3(o,e,i,r,l=0){const u=e==="blocked"?"#ff6654":e==="timed"?"#ffcd64":"#7cf2a0",h=new wi;h.position.set(i,l,r),o.add(h),he(h,"#2e3e39",0,.16,0,.74,.32,.74),rs(h,"#3e5050",0,1.05,0,.105,1.88),he(h,"#253637",0,2.04,0,.78,.96,.48);const d=Uo(h,Sr.sphere,Vi(u,!0),0,2.13,.25,.28,.28,.145);return he(h,u,0,1.75,.25,.48,.1,.065,0,!0),he(h,u,0,2.53,0,.69,.09,.44,0,!0),d}function v3(o,e,i){const r=(i==null?void 0:i.stage.theme)??0,l=Ju[r],u=r===2||r===0&&e>=4&&e%5===4;if(he(o,l.earth,0,-.54,-13,u?20:72,1,ce+.1),u){he(o,l.water,0,-5.1,-13,72,.3,ce+.1);for(const h of[-3,-13,-23])he(o,l.rock,-6,-2.6,h,2.2,4,2.8),he(o,l.rock,6,-2.6,h,2.2,4,2.8);for(const h of[-1,1]){he(o,"#9fafa6",h*9.55,.1,-13,.25,.75,ce);for(let d=0;d<8;d++)he(o,"#c2c9bb",h*9.55,.65,-1.5-d*3.3,.25,.45,.25)}}for(const h of[-1,1])for(let d=0;d<8;d++){const p=-1-d*3.25+Ai(e,h,d)*1.2,m=h*(12+Ai(e,d,h)*17),_=2.3+Ai(e,d,8)*4;if(r===1){const g=["#a36047","#497c76","#b69b61","#7e8583"][Math.floor(Ai(e,d,h+9)*4)];he(o,g,m,.68,p,3.9,1.4,2.3);for(let x=0;x<4;x++)he(o,"#43534e",m-1.55+x*.97,.68,p+1.17,.065,1.2,.07);d%3===0&&he(o,"#c9b189",m,1.55,p,3.5,.65,2.1),d===3&&(he(o,"#516064",h*28,3,p,6,6,9),he(o,"#b9a970",h*28,6.1,p,6.8,.3,9.6))}else if(r===3){const g=l.tree[Math.floor(Ai(e,d,h+2)*3)];he(o,g,m,_/2,p,3.8,_,3),he(o,"#293a50",m,_+.08,p,4.1,.18,3.3);const x=d%2?"#f1a0ce":"#79e1d9";for(let y=1;y<_;y+=1.1)he(o,x,m,y,p+1.52,2.5,.15,.045,0,!0);d%3===0&&he(o,x,m,_+.35,p,2.2,.52,.1,0,!0)}else if(u)yp(o,l.rock,m,-1.8,p,4.8,_*1.1,4.4),d%2===0&&(Sp(o,l.tree[1],m,_*.8-1.4,p,1.55,3.6),Sp(o,l.tree[0],m,_*.8+.1,p,1.1,2.4));else{rs(o,"#82694e",m,.45,p,.19,.9);for(let g=0;g<3;g++){const x=_*(.38-g*.08);Sp(o,l.tree[g],m,.85+_*(.26+g*.23),p,x,_*.68)}d%3===0&&yp(o,l.rock,h*(10+Ai(e,d,3)*2),.08,p,.85,.6,1.2)}}if(e>=0&&e%4===2&&(r===1||r===3)){for(const h of[-1,1])he(o,l.edge,h*9.1,2.25,-23.8,1.1,4.5,1.3),he(o,l.rock,h*9.1,4.52,-23.8,1.4,.3,1.5);he(o,l.edge,0,4.68,-23.8,19.3,.42,.65);for(let h=0;h<10;h++)he(o,r===3?"#96e6d7":"#ecd19b",-8.6+h*1.9,4.72,-23.42,.65,.14,.08,0,!0)}for(const h of[-1,1]){yp(o,l.edge,h*35,1,-14,12,7+Ai(e,h,17)*9,10);for(const d of[-3,-21])he(o,"#c9b99b",h*9.5,.49,d,.16,.98,.16),he(o,"#394e46",h*9.5,.97,d,.32,.14,.32)}}function x3(o,e){if(!e.tunnel)return;const i=e.merge+.2,r=Ve(i,e.hazard,e),l=-Math.atan2(Ve(i+.1,e.hazard,e)-Ve(i-.1,e.hazard,e),.2),u=new wi;u.position.set(r,0,-i),u.rotation.y=l,o.add(u);for(const h of[-1,1])he(u,"#83908a",h*1.48,1.3,0,.54,2.6,3.25),he(u,"#aab1a2",h*1.48,1.4,0,.72,2.9,.25);he(u,"#6a786f",0,2.77,0,3.7,.56,3.35),he(u,"#aab1a2",0,2.79,1.6,3.85,.42,.28)}function S3(o){const e={passenger:"#b64d3d",freight:"#9e5340",express:"#c7684d",maintenance:"#bf873e"},i=new wi,r=wm({body:e[o.kind]});i.add(r);const l=[r];for(let u=0;u<o.cars;u++){const h=NS();i.add(h),l.push(h)}return{group:i,parts:l}}function y3(){const o=document.createElement("canvas");o.width=128,o.height=128;const e=new MT(o);e.colorSpace=ti;const i=new xS({map:e,transparent:!0,depthTest:!1}),r=new gT(i);r.scale.set(2.65,2.65,1),r.renderOrder=10;let l=-1;function u(h){const d=Math.round(h*90);if(d===l)return;l=d;const p=o.getContext("2d");p.clearRect(0,0,128,128),p.fillStyle="#273a39",p.beginPath(),p.arc(64,64,58,0,Math.PI*2),p.fill(),p.lineWidth=12;for(let _=0;_<60;_++){let g=_*Math.PI*2/60-Math.PI/2;p.strokeStyle=Math.abs(3.75*Math.cos((_+.5)*Math.PI*2/60))<=1.9?"#f77261":"#8cf09c",p.beginPath(),p.arc(64,64,45,g,g+Math.PI*2/60+.015),p.stroke()}const m=h*Math.PI*2-Math.PI/2;p.strokeStyle="#fff4cf",p.lineWidth=5,p.beginPath(),p.moveTo(64,64),p.lineTo(64+Math.cos(m)*34,64+Math.sin(m)*34),p.stroke(),p.fillStyle="#ffd16a",p.font="bold 19px Arial",p.textAlign="center",p.fillText("+4",64,90),e.needsUpdate=!0}return{sprite:r,update:u,dispose(){i.dispose(),e.dispose()}}}function M3(o){const e=new Map;for(const i of o.children){if(!i.isMesh||i.isInstancedMesh||!Object.values(Sr).includes(i.geometry))continue;const r=i.geometry.uuid+i.material.uuid;e.has(r)||e.set(r,[]),e.get(r).push(i)}for(const i of e.values()){if(i.length<2)continue;const r=new yS(i[0].geometry,i[0].material,i.length);i.forEach((l,u)=>{l.updateMatrix(),r.setMatrixAt(u,l.matrix),o.remove(l)}),o.add(r)}}function E3(o,e){const i=jn(e,o),r=new wi,l=[],u=[];v3(r,o,i);const h=g3(r,i,l);let d=null,p=null,m=null;if(i){for(const _ of[-1,1]){const g=i.fork+(i.check-i.fork)*.55,x=Ve(g,_,i);_3(r,i.risk===_?"timed":i.hazard===_?"blocked":"clear",x+_*1.48,-g,_r(g,_,i))}if(x3(r,i),i.risk){const _=Ve(i.check,i.risk,i),g=-i.check;for(const x of[-.65,.65])he(r,"#a3b4af",_,.22,g+x,8.8,.14,.13);for(let x=0;x<10;x++)he(r,"#866b4e",_-4+x*.89,.12,g,.2,.11,1.9);d=wm({body:"#d99350",small:!0}),d.rotation.y=Math.PI/2,d.position.set(_,0,g),r.add(d),p=y3(),p.sprite.position.set(_+i.risk*1.9,3.7,g+.3),r.add(p.sprite),u.push(p)}if(i.cargo){m=new wi,m.position.set(Ve(i.check,i.cargo,i),1.35+_r(i.check,i.cargo,i),-i.check),r.add(m);const _=Uo(m,Sr.rock,Vi("#f9d06f",!0),0,0,0,.6,.65,.6);_.rotation.z=.5}}return M3(r),{group:r,p:i,highlights:h,crossingTrain:d,forecast:p,cargo:m,dispose(){r.traverse(_=>{_.isInstancedMesh&&_.dispose()});for(const _ of l)_.dispose();for(const _ of u)_.dispose()}}}function T3(o,{cinematic:e=()=>!0,onFallback:i}={}){const r=document.createElement("canvas");r.className="world-canvas",r.setAttribute("aria-hidden","true");let l;try{l=new d3({canvas:r,antialias:!0,powerPreference:"high-performance",alpha:!1})}catch(rt){throw r.remove(),rt}o.before(r),l.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6)),l.outputColorSpace=ti,l.toneMapping=$x,l.toneMappingExposure=1.17;const u=new pT,h=new Ri(58,1,.2,166);u.background=m3(Ju[0].sky),u.fog=new ym(Ju[0].fog,40,114);const d=new AT("#fff2dc","#4d6e75",2.1),p=new wT("#fff0cc",2.45);p.position.set(-15,28,16),u.add(d,p);const m=wm(),_=NS();u.add(m,_);const g=new as({color:"#20352b",transparent:!0,opacity:.2,depthWrite:!1}),x=new Em(1,24),y=[new Fn(x,g),new Fn(x,g)];for(const rt of y)rt.rotation.x=-Math.PI/2,rt.scale.set(1.25,1.9,1),u.add(rt);const E=new Map,R=new Map;let M=null,S=1,L=!0,N=!1;const A=new st,P=new Ue,k=new st,B=new wi;u.add(B);const G=[],D=new us(.15,.15,.15),C=[new as({color:"#ffd66e"}),new as({color:"#f8f4c1"}),new as({color:"#ff7257"})],F=window.matchMedia("(prefers-reduced-motion: reduce)");function ct(){const rt=o.clientWidth,wt=o.clientHeight;rt<1||wt<1||(S=rt/wt,h.aspect=S,h.updateProjectionMatrix(),l.setSize(rt,wt,!1))}const dt=new ResizeObserver(ct);dt.observe(o),ct();function vt(){for(const rt of E.values())u.remove(rt.group),rt.dispose();E.clear();for(const rt of R.values())u.remove(rt.group);R.clear()}function St(){vt(),M=null,L=!0;for(const rt of G)B.remove(rt.mesh);G.length=0}function K(rt,wt,At,Ht){if(N)return;M!==rt.seed&&(vt(),M=rt.seed,L=!0);const $t=Math.floor(rt.d/ce);for(let I=$t-1;I<=$t+4;I++)if(!E.has(I)){const O=E3(I,M);E.set(I,O),u.add(O.group)}for(const[I,O]of E){if(I<$t-1||I>$t+4){u.remove(O.group),O.dispose(),E.delete(I);continue}if(O.group.position.z=rt.d-I*ce,O.p){const V=I===rt.target?rt.selection:I===$t?rt.locks[I]:0;for(const Q of[-1,1])O.highlights[Q].visible=V===Q;if(O.crossingTrain){const{position:Q}=xo(O.p,rt.time);O.crossingTrain.position.x=Ve(O.p.check,O.p.risk,O.p)+Q;const U=Math.max(0,I*ce+O.p.check-rt.d)/rt.speed;O.forecast.update(xo(O.p,rt.time+U).phase),O.forecast.sprite.visible=I===rt.target||I===$t&&rt.lastPass<I}O.cargo&&(O.cargo.visible=rt.lastPass<I,O.cargo.rotation.y=At*1.5,O.cargo.position.y=1.4+_r(O.p.check,O.p.cargo,O.p)+Math.sin(At*3)*.13)}}const X=new Set;for(let I=Math.max(0,$t-2);I<=$t+5;I++){const O=jn(rt.seed,I),V=um(rt,O);if(!V||V.d-rt.d>126||V.d+3.2*V.cars-rt.d<-35)continue;if(X.add(I),!R.has(I)){const U=S3(O);R.set(I,U),u.add(U.group)}R.get(I).parts.forEach((U,xt)=>{const q=V.d+3.2*xt,Ct=ss(rt,O,q),ft=ss(rt,O,q-.12),Et=ss(rt,O,q+.12);U.visible=E.has(Math.floor(q/ce));const Rt=-Math.atan2(Et.x-ft.x,.24),Wt=Math.atan2(Et.y-ft.y,Math.hypot(.24,Et.x-ft.x));U.position.set(Ct.x,Ct.y+.22,rt.d-q),U.rotation.set(-Wt,Math.PI+Rt,0,"YXZ")})}for(const[I,O]of R)X.has(I)||(u.remove(O.group),R.delete(I));function Y(I,O,V){const Q=ia(rt,O),U=zl(rt,O),xt=ia(rt,O+.12)-ia(rt,O-.12),q=zl(rt,O+.12)-zl(rt,O-.12),Ct=Math.atan2(xt,.24),ft=Math.atan2(q,Math.hypot(xt,.24));I.position.set(Q,U+.22,rt.d-O),I.rotation.set(ft,-Ct,0,"YXZ"),V.position.set(Q,U+.08,rt.d-O),V.rotation.z=Ct}Y(m,rt.d,y[0]),Y(_,rt.d-3.3,y[1]);const gt=p3(rt,S,F.matches?"steady":e()),pt=L?1:1-Math.exp(-Math.max(0,Ht)*(gt.overview?8:4.5));k.set(gt.x,gt.y,gt.z),h.position.lerp(k,pt),k.set(gt.lookX,gt.lookY,gt.lookZ),A.lerp(k,pt),h.lookAt(A),h.fov=L?gt.fov:HE.lerp(h.fov,gt.fov,pt),h.updateProjectionMatrix();const j=Ju[rt.stage%4];if(P.set(j.sky),u.background.lerp(P,L?1:Math.min(1,Ht*.85)),u.fog.color.copy(u.background),Ht>0)for(let I=G.length-1;I>=0;I--){const O=G[I];O.age+=Ht,O.x+=O.vx*Ht,O.y+=O.vy*Ht,O.vy-=6*Ht,O.z+=O.vz*Ht,O.mesh.position.set(O.x,O.y,rt.d-O.z),O.mesh.rotation.x+=Ht*4,O.mesh.scale.setScalar(Math.max(.02,1-O.age/O.life)),O.age>=O.life&&(B.remove(O.mesh),G.splice(I,1))}L=!1,l.render(u,h)}function ut(rt,wt,At,Ht,$t){for(let X=0;X<At;X++){const Y=new Fn(D,C[Ht==="crash"?2:X%2]);B.add(Y),G.push({mesh:Y,x:rt,z:wt,y:1.2,vx:(Ai(X,$t)-.5)*6,vz:(Ai(X,$t,7)-.5)*5,vy:2+Ai(X,$t,8)*5,age:0,life:.5+Ai(X,$t,3)*.6})}}const tt=rt=>{rt.preventDefault(),i==null||i()};return r.addEventListener("webglcontextlost",tt),{draw:K,reset:St,burst:ut,dispose(){if(!N){N=!0,dt.disconnect(),r.removeEventListener("webglcontextlost",tt),St(),x.dispose(),g.dispose(),D.dispose();for(const rt of C)rt.dispose();l.dispose(),r.remove()}}}}function b3(o,{cinematic:e=()=>!0,onMode:i=()=>{}}={}){let r,l=!1;function u(){l||(r==null||r.dispose(),r=Kx(o),i("2D"))}try{r=T3(o,{cinematic:e,onFallback:u}),i("3D")}catch{u()}return{draw(...h){r.draw(...h)},reset(){r.reset()},burst(...h){r.burst(...h)},dispose(){l=!0,r==null||r.dispose()}}}function A3(){try{const o=localStorage.getItem("switchyard-rail-camera");return["steady","dynamic","cinematic"].includes(o)?o:"dynamic"}catch{return"dynamic"}}function R3(){const o=Yr.useRef(null),e=Yr.useRef(null),i=Yr.useRef(A3()),[r,l]=Yr.useState(P1),[u,h]=Yr.useState(i.current),[d,p]=Yr.useState("3D");Yr.useEffect(()=>{if(!o.current)return;const _=I1(o.current,l,{rendererFactory:g=>b3(g,{cinematic:()=>i.current,onMode:p})});return e.current=_,()=>{_.dispose(),e.current=null}},[]);function m(){const _=["dynamic","cinematic","steady"],g=_[(_.indexOf(i.current)+1)%_.length];i.current=g,h(g);try{localStorage.setItem("switchyard-rail-camera",g)}catch{}}return{canvasRef:o,state:r,cinematic:u,rendererMode:d,toggleCamera:m,start:()=>{var _;return(_=e.current)==null?void 0:_.start()},menu:()=>{var _;return(_=e.current)==null?void 0:_.menu()},switchTrack:()=>{var _;return(_=e.current)==null?void 0:_.action()},pause:()=>{var _;return(_=e.current)==null?void 0:_.pause()},toggleSound:()=>{var _;return(_=e.current)==null?void 0:_.toggleSound()}}}function C3(){return Ut.jsxs("svg",{viewBox:"0 0 28 28",width:"25",height:"25","aria-hidden":"true",children:[Ut.jsx("path",{d:"M14 24V12Q14 8 6 4M14 12Q14 8 22 4",fill:"none",stroke:"currentColor",strokeWidth:"3.8",strokeLinecap:"round"}),Ut.jsx("circle",{cx:"14",cy:"17",r:"2.5",fill:"#f4c965"})]})}function w3(){return Ut.jsxs("svg",{viewBox:"0 0 64 64",width:"57",height:"57","aria-hidden":"true",children:[Ut.jsx("path",{d:"M20 54 L44 54 M22 48 L42 48 M23 44H41M24 39H40",stroke:"#d2d5ac",strokeWidth:"3.7",strokeLinecap:"round"}),Ut.jsx("rect",{x:"19",y:"12",width:"26",height:"31",rx:"8",fill:"#e4a83e",stroke:"#ffdc7f",strokeWidth:"2"}),Ut.jsx("rect",{x:"24",y:"17",width:"16",height:"8",rx:"2",fill:"#b9e4dd"}),Ut.jsx("path",{d:"M24 31H40",stroke:"#a85c29",strokeWidth:"3"}),Ut.jsx("circle",{cx:"26",cy:"37",r:"3",fill:"#fff6bb"}),Ut.jsx("circle",{cx:"38",cy:"37",r:"3",fill:"#fff6bb"})]})}function D3({state:o,pause:e,toggleSound:i,toggleCamera:r,cinematic:l,rendererMode:u}){const h=o.mode==="running";return Ut.jsxs(Ut.Fragment,{children:[Ut.jsxs("div",{className:"hud",children:[Ut.jsxs("div",{className:"wordmark",children:[Ut.jsx("div",{className:"railmark",children:Ut.jsx(C3,{})}),Ut.jsxs("span",{children:["SWITCH",Ut.jsx("span",{className:"mark-accent",children:"YARD"})]})]}),Ut.jsxs("div",{className:"stats",children:[Ut.jsxs("div",{className:"stat",children:[Ut.jsx("span",{children:"SCORE"}),Ut.jsx("strong",{children:o.score})]}),Ut.jsxs("div",{className:"stat best",children:[Ut.jsx("span",{children:"BEST"}),Ut.jsx("strong",{children:o.best})]})]}),Ut.jsxs("div",{className:"tools",children:[u==="3D"&&Ut.jsxs("button",{className:"icon-button camera-button","aria-label":"Camera: "+l+". Change camera mode",title:"Camera: "+l+" (tap to change)",onClick:r,"aria-pressed":l!=="steady",children:[Ut.jsxs("svg",{width:"19",height:"19",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round","aria-hidden":"true",children:[Ut.jsx("rect",{x:"3",y:"6",width:"13",height:"12",rx:"2"}),Ut.jsx("path",{d:"m16 10 5-3v10l-5-3"})]}),Ut.jsx("small",{children:l==="dynamic"?"DYN":l==="cinematic"?"CINE":"FIX"})]}),Ut.jsx("button",{className:"icon-button",id:"sound","aria-label":o.sound?"Mute sound":"Enable sound",title:o.sound?"Mute sound":"Enable sound",onClick:i,children:o.sound?"♪":"×"}),Ut.jsx("button",{className:"icon-button",id:"pause","aria-label":o.mode==="paused"?"Resume game":"Pause game",title:"Pause or resume",disabled:!h&&o.mode!=="paused",onClick:e,children:o.mode==="paused"?"▶":"Ⅱ"})]})]}),Ut.jsxs("div",{id:"pace",className:"pace",title:"Progress to next whole speed multiplier",children:[Ut.jsxs("strong",{className:"stage-name",children:[o.stage," · ",o.stageName.toUpperCase()]}),Ut.jsx("span",{className:"pace-sep"}),Ut.jsx("span",{children:"PACE"}),Ut.jsx("div",{id:"paceTrack",children:Ut.jsx("i",{id:"paceFill",style:{width:o.progress+"%"}})}),Ut.jsx("b",{id:"paceValue",children:o.pace})]}),h&&Ut.jsxs("div",{className:"next-signal","data-kind":o.kind,children:[Ut.jsx("span",{className:"signal-dot"}),Ut.jsx("span",{children:"NEXT SWITCH"}),Ut.jsx("strong",{children:o.nextSide})]})]})}function U3({onPlay:o,rendererMode:e,cinematic:i,toggleCamera:r}){return Ut.jsx("section",{className:"overlay","aria-label":"Start game",children:Ut.jsxs("div",{className:"start-card",children:[Ut.jsx("div",{className:"mini-logo",children:Ut.jsx(w3,{})}),Ut.jsxs("h1",{children:["Switch",Ut.jsx("span",{children:"yard."})]}),Ut.jsxs("p",{children:["One train. Endless junctions. ",Ut.jsx("b",{className:"mode-label",children:e})]}),Ut.jsxs("div",{className:"instruction",children:[Ut.jsxs("div",{className:"signal-mini safe",children:[Ut.jsx("i",{})," Clear track"]}),Ut.jsxs("div",{className:"signal-mini danger",children:[Ut.jsx("i",{})," Incoming train"]}),Ut.jsxs("div",{className:"signal-mini timed",children:[Ut.jsx("i",{})," Timed +4"]})]}),Ut.jsx("button",{className:"primary",onClick:o,children:"Play"}),e==="3D"&&Ut.jsxs("button",{className:"camera-setting",onClick:r,children:["Camera: ",Ut.jsx("b",{children:i})," ↻"]}),Ut.jsx("p",{className:"sub",children:"Tap or press Space before the fork. Your train stays on its chosen rails. Time amber crossings for +4 points."})]})})}function N3({resume:o,menu:e}){return Ut.jsx("section",{className:"overlay","aria-label":"Paused",children:Ut.jsxs("div",{className:"dialog",children:[Ut.jsx("h2",{children:"Paused"}),Ut.jsx("button",{className:"primary",onClick:o,children:"Resume"}),Ut.jsx("button",{className:"secondary",onClick:e,children:"Main menu"})]})})}function L3({state:o,start:e,menu:i}){return Ut.jsx("section",{className:"overlay","aria-label":"Run complete",children:Ut.jsxs("div",{className:"dialog",children:[Ut.jsx("span",{className:"over-tag",children:o.record?"NEW BEST!":"RUN COMPLETE"}),Ut.jsx("h2",{children:o.reason}),Ut.jsxs("div",{className:"final-stats",children:[Ut.jsxs("div",{children:[Ut.jsx("span",{children:"SCORE"}),Ut.jsx("strong",{children:o.score})]}),Ut.jsxs("div",{children:[Ut.jsx("span",{children:"BEST"}),Ut.jsx("strong",{children:o.best})]})]}),Ut.jsxs("p",{className:"run-detail",children:["STAGE ",o.stage," · ",o.risky," TIMED ",o.risky===1?"PASS":"PASSES"]}),Ut.jsx("button",{className:"primary",onClick:e,children:"Play again"}),Ut.jsx("button",{className:"secondary",onClick:i,children:"Main menu"}),Ut.jsx("small",{className:"sub",children:"Space also restarts the run."})]})})}function O3({onSwitch:o}){return Ut.jsx("div",{className:"control",children:Ut.jsxs("button",{className:"switch-button",onPointerDown:e=>{e.preventDefault(),o()},onClick:e=>{e.detail===0&&o()},children:[Ut.jsxs("svg",{viewBox:"0 0 36 36",width:"34",height:"34","aria-hidden":"true",children:[Ut.jsx("path",{d:"M18 30V14Q18 9 6 5M18 14Q18 9 30 5",stroke:"currentColor",fill:"none",strokeWidth:"4.5",strokeLinecap:"round"}),Ut.jsx("circle",{cx:"18",cy:"21",r:"3",fill:"currentColor"})]}),Ut.jsxs("span",{children:["SWITCH TRACK",Ut.jsx("small",{children:"Tap anywhere or press Space"})]})]})})}function z3(){const{canvasRef:o,state:e,start:i,menu:r,switchTrack:l,pause:u,toggleSound:h,cinematic:d,rendererMode:p,toggleCamera:m}=R3();return Ut.jsxs("main",{id:"game",className:e.mode,"data-renderer":p,"aria-label":"Switchyard endless railway arcade game",children:[Ut.jsx("canvas",{ref:o,id:"track","aria-label":"Railway gameplay surface. Tap or press Space to switch the upcoming junction.",onPointerDown:_=>{_.preventDefault(),l()}}),Ut.jsx(D3,{state:e,pause:u,toggleSound:h,cinematic:d,toggleCamera:m,rendererMode:p}),e.mode==="ready"&&Ut.jsx(U3,{onPlay:i,rendererMode:p,cinematic:d,toggleCamera:m}),e.tutorial&&Ut.jsxs("div",{className:"tutorial",children:[Ut.jsx("span",{children:"TAP TO SWITCH"}),Ut.jsx("small",{children:"Choose before the fork; then the route is locked."})]}),e.riskHint&&Ut.jsxs("div",{className:"risk-hint",children:["AMBER CROSSING · +4 POINTS",Ut.jsx("br",{}),Ut.jsx("small",{children:"White needle = arrival; green arc = clear."})]}),Ut.jsx("div",{className:"moment"+(e.feedback?" show":""),"aria-live":"polite",children:e.feedback}),e.mode==="running"&&Ut.jsx(O3,{onSwitch:l}),e.mode==="paused"&&Ut.jsx(N3,{resume:u,menu:r}),e.mode==="over"&&Ut.jsx(L3,{state:e,start:i,menu:r})]})}E1.createRoot(document.getElementById("root")).render(Ut.jsx(z3,{}));
