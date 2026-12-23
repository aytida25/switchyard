(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var Ud={exports:{}},Sl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dv;function l1(){if(Dv)return Sl;Dv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:o,type:r,key:h,ref:l!==void 0?l:null,props:c}}return Sl.Fragment=e,Sl.jsx=i,Sl.jsxs=i,Sl}var Uv;function u1(){return Uv||(Uv=1,Ud.exports=l1()),Ud.exports}var Dt=u1(),Nd={exports:{}},he={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Nv;function c1(){if(Nv)return he;Nv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),y=Symbol.iterator;function T(X){return X===null||typeof X!="object"?null:(X=y&&X[y]||X["@@iterator"],typeof X=="function"?X:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,S={};function L(X,Y,xt){this.props=X,this.context=Y,this.refs=S,this.updater=xt||R}L.prototype.isReactComponent={},L.prototype.setState=function(X,Y){if(typeof X!="object"&&typeof X!="function"&&X!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,X,Y,"setState")},L.prototype.forceUpdate=function(X){this.updater.enqueueForceUpdate(this,X,"forceUpdate")};function N(){}N.prototype=L.prototype;function A(X,Y,xt){this.props=X,this.context=Y,this.refs=S,this.updater=xt||R}var O=A.prototype=new N;O.constructor=A,M(O,L.prototype),O.isPureReactComponent=!0;var G=Array.isArray;function P(){}var V={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function U(X,Y,xt){var rt=xt.ref;return{$$typeof:o,type:X,key:Y,ref:rt!==void 0?rt:null,props:xt}}function B(X,Y){return U(X.type,Y,X.props)}function ut(X){return typeof X=="object"&&X!==null&&X.$$typeof===o}function pt(X){var Y={"=":"=0",":":"=2"};return"$"+X.replace(/[=:]/g,function(xt){return Y[xt]})}var vt=/\/+/g;function St(X,Y){return typeof X=="object"&&X!==null&&X.key!=null?pt(""+X.key):Y.toString(36)}function Q(X){switch(X.status){case"fulfilled":return X.value;case"rejected":throw X.reason;default:switch(typeof X.status=="string"?X.then(P,P):(X.status="pending",X.then(function(Y){X.status==="pending"&&(X.status="fulfilled",X.value=Y)},function(Y){X.status==="pending"&&(X.status="rejected",X.reason=Y)})),X.status){case"fulfilled":return X.value;case"rejected":throw X.reason}}throw X}function ct(X,Y,xt,rt,I){var k=typeof X;(k==="undefined"||k==="boolean")&&(X=null);var W=!1;if(X===null)W=!0;else switch(k){case"bigint":case"string":case"number":W=!0;break;case"object":switch(X.$$typeof){case o:case e:W=!0;break;case _:return W=X._init,ct(W(X._payload),Y,xt,rt,I)}}if(W)return I=I(X),W=rt===""?"."+St(X,0):rt,G(I)?(xt="",W!=null&&(xt=W.replace(vt,"$&/")+"/"),ct(I,Y,xt,"",function(C){return C})):I!=null&&(ut(I)&&(I=B(I,xt+(I.key==null||X&&X.key===I.key?"":(""+I.key).replace(vt,"$&/")+"/")+W)),Y.push(I)),1;W=0;var H=rt===""?".":rt+":";if(G(X))for(var $=0;$<X.length;$++)rt=X[$],k=H+St(rt,$),W+=ct(rt,Y,xt,k,I);else if($=T(X),typeof $=="function")for(X=$.call(X),$=0;!(rt=X.next()).done;)rt=rt.value,k=H+St(rt,$++),W+=ct(rt,Y,xt,k,I);else if(k==="object"){if(typeof X.then=="function")return ct(Q(X),Y,xt,rt,I);throw Y=String(X),Error("Objects are not valid as a React child (found: "+(Y==="[object Object]"?"object with keys {"+Object.keys(X).join(", ")+"}":Y)+"). If you meant to render a collection of children, use an array instead.")}return W}function q(X,Y,xt){if(X==null)return X;var rt=[],I=0;return ct(X,rt,"","",function(k){return Y.call(xt,k,I++)}),rt}function dt(X){if(X._status===-1){var Y=X._result,xt=Y();xt.then(function(rt){(X._status===0||X._status===-1)&&(X._status=1,X._result=rt,xt.status===void 0&&(xt.status="fulfilled",xt.value=rt))},function(rt){(X._status===0||X._status===-1)&&(X._status=2,X._result=rt,xt.status===void 0&&(xt.status="rejected",xt.reason=rt))}),X._status===-1&&(X._status=0,X._result=xt)}if(X._status===1)return X._result.default;throw X._result}var At=typeof reportError=="function"?reportError:function(X){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Y=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof X=="object"&&X!==null&&typeof X.message=="string"?String(X.message):String(X),error:X});if(!window.dispatchEvent(Y))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",X);return}console.error(X)};function Pt(X){var Y=V.T,xt={};xt.types=Y!==null?Y.types:null,V.T=xt;try{var rt=X(),I=V.S;I!==null&&I(xt,rt),typeof rt=="object"&&rt!==null&&typeof rt.then=="function"&&rt.then(P,At)}catch(k){At(k)}finally{Y!==null&&xt.types!==null&&(Y.types=xt.types),V.T=Y}}function Yt(X){var Y=V.T;if(Y!==null){var xt=Y.types;xt===null?Y.types=[X]:xt.indexOf(X)===-1&&xt.push(X)}else Pt(Yt.bind(null,X))}var ue={map:q,forEach:function(X,Y,xt){q(X,function(){Y.apply(this,arguments)},xt)},count:function(X){var Y=0;return q(X,function(){Y++}),Y},toArray:function(X){return q(X,function(Y){return Y})||[]},only:function(X){if(!ut(X))throw Error("React.Children.only expected to receive a single React element child.");return X}};return he.Activity=m,he.Children=ue,he.Component=L,he.Fragment=i,he.Profiler=l,he.PureComponent=A,he.StrictMode=r,he.Suspense=p,he.ViewTransition=x,he.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=V,he.__COMPILER_RUNTIME={__proto__:null,c:function(X){return V.H.useMemoCache(X)}},he.addTransitionType=Yt,he.cache=function(X){return function(){return X.apply(null,arguments)}},he.cacheSignal=function(){return null},he.cloneElement=function(X,Y,xt){if(X==null)throw Error("The argument must be a React element, but you passed "+X+".");var rt=M({},X.props),I=X.key;if(Y!=null)for(k in Y.key!==void 0&&(I=""+Y.key),Y)!D.call(Y,k)||k==="key"||k==="__self"||k==="__source"||k==="ref"&&Y.ref===void 0||(rt[k]=Y[k]);var k=arguments.length-2;if(k===1)rt.children=xt;else if(1<k){for(var W=Array(k),H=0;H<k;H++)W[H]=arguments[H+2];rt.children=W}return U(X.type,I,rt)},he.createContext=function(X){return X={$$typeof:h,_currentValue:X,_currentValue2:X,_threadCount:0,Provider:null,Consumer:null},X.Provider=X,X.Consumer={$$typeof:c,_context:X},X},he.createElement=function(X,Y,xt){var rt,I={},k=null;if(Y!=null)for(rt in Y.key!==void 0&&(k=""+Y.key),Y)D.call(Y,rt)&&rt!=="key"&&rt!=="__self"&&rt!=="__source"&&(I[rt]=Y[rt]);var W=arguments.length-2;if(W===1)I.children=xt;else if(1<W){for(var H=Array(W),$=0;$<W;$++)H[$]=arguments[$+2];I.children=H}if(X&&X.defaultProps)for(rt in W=X.defaultProps,W)I[rt]===void 0&&(I[rt]=W[rt]);return U(X,k,I)},he.createRef=function(){return{current:null}},he.forwardRef=function(X){return{$$typeof:d,render:X}},he.isValidElement=ut,he.lazy=function(X){return{$$typeof:_,_payload:{_status:-1,_result:X},_init:dt}},he.memo=function(X,Y){return{$$typeof:g,type:X,compare:Y===void 0?null:Y}},he.startTransition=Pt,he.unstable_useCacheRefresh=function(){return V.H.useCacheRefresh()},he.use=function(X){return V.H.use(X)},he.useActionState=function(X,Y,xt){return V.H.useActionState(X,Y,xt)},he.useCallback=function(X,Y){return V.H.useCallback(X,Y)},he.useContext=function(X){return V.H.useContext(X)},he.useDebugValue=function(){},he.useDeferredValue=function(X,Y){return V.H.useDeferredValue(X,Y)},he.useEffect=function(X,Y){return V.H.useEffect(X,Y)},he.useEffectEvent=function(X){return V.H.useEffectEvent(X)},he.useId=function(){return V.H.useId()},he.useImperativeHandle=function(X,Y,xt){return V.H.useImperativeHandle(X,Y,xt)},he.useInsertionEffect=function(X,Y){return V.H.useInsertionEffect(X,Y)},he.useLayoutEffect=function(X,Y){return V.H.useLayoutEffect(X,Y)},he.useMemo=function(X,Y){return V.H.useMemo(X,Y)},he.useOptimistic=function(X,Y){return V.H.useOptimistic(X,Y)},he.useReducer=function(X,Y,xt){return V.H.useReducer(X,Y,xt)},he.useRef=function(X){return V.H.useRef(X)},he.useState=function(X){return V.H.useState(X)},he.useSyncExternalStore=function(X,Y,xt){return V.H.useSyncExternalStore(X,Y,xt)},he.useTransition=function(){return V.H.useTransition()},he.version="19.3.1",he}var Lv;function rm(){return Lv||(Lv=1,Nd.exports=c1()),Nd.exports}var Xr=rm(),Ld={exports:{}},yl={},Od={exports:{}},zd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ov;function f1(){return Ov||(Ov=1,(function(o){function e(Q,ct){var q=Q.length;Q.push(ct);t:for(;0<q;){var dt=q-1>>>1,At=Q[dt];if(0<l(At,ct))Q[dt]=ct,Q[q]=At,q=dt;else break t}}function i(Q){return Q.length===0?null:Q[0]}function r(Q){if(Q.length===0)return null;var ct=Q[0],q=Q.pop();if(q!==ct){Q[0]=q;t:for(var dt=0,At=Q.length,Pt=At>>>1;dt<Pt;){var Yt=2*(dt+1)-1,ue=Q[Yt],X=Yt+1,Y=Q[X];if(0>l(ue,q))X<At&&0>l(Y,ue)?(Q[dt]=Y,Q[X]=q,dt=X):(Q[dt]=ue,Q[Yt]=q,dt=Yt);else if(X<At&&0>l(Y,q))Q[dt]=Y,Q[X]=q,dt=X;else break t}}return ct}function l(Q,ct){var q=Q.sortIndex-ct.sortIndex;return q!==0?q:Q.id-ct.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],g=[],_=1,m=null,x=3,y=!1,T=!1,R=!1,M=!1,S=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function A(Q){for(var ct=i(g);ct!==null;){if(ct.callback===null)r(g);else if(ct.startTime<=Q)r(g),ct.sortIndex=ct.expirationTime,e(p,ct);else break;ct=i(g)}}function O(Q){if(R=!1,A(Q),!T)if(i(p)!==null)T=!0,G||(G=!0,ut());else{var ct=i(g);ct!==null&&St(O,ct.startTime-Q)}}var G=!1,P=-1,V=5,D=-1;function U(){return M?!0:!(o.unstable_now()-D<V)}function B(){if(M=!1,G){var Q=o.unstable_now();D=Q;var ct=!0;try{t:{T=!1,R&&(R=!1,L(P),P=-1),y=!0;var q=x;try{e:{for(A(Q),m=i(p);m!==null&&!(m.expirationTime>Q&&U());){var dt=m.callback;if(typeof dt=="function"){m.callback=null,x=m.priorityLevel;var At=dt(m.expirationTime<=Q);if(Q=o.unstable_now(),typeof At=="function"){m.callback=At,A(Q),ct=!0;break e}m===i(p)&&r(p),A(Q)}else r(p);m=i(p)}if(m!==null)ct=!0;else{var Pt=i(g);Pt!==null&&St(O,Pt.startTime-Q),ct=!1}}break t}finally{m=null,x=q,y=!1}ct=void 0}}finally{ct?ut():G=!1}}}var ut;if(typeof N=="function")ut=function(){N(B)};else if(typeof MessageChannel<"u"){var pt=new MessageChannel,vt=pt.port2;pt.port1.onmessage=B,ut=function(){vt.postMessage(null)}}else ut=function(){S(B,0)};function St(Q,ct){P=S(function(){Q(o.unstable_now())},ct)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(Q){Q.callback=null},o.unstable_forceFrameRate=function(Q){0>Q||125<Q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):V=0<Q?Math.floor(1e3/Q):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(Q){switch(x){case 1:case 2:case 3:var ct=3;break;default:ct=x}var q=x;x=ct;try{return Q()}finally{x=q}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(Q,ct){switch(Q){case 1:case 2:case 3:case 4:case 5:break;default:Q=3}var q=x;x=Q;try{return ct()}finally{x=q}},o.unstable_scheduleCallback=function(Q,ct,q){var dt=o.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?dt+q:dt):q=dt,Q){case 1:var At=-1;break;case 2:At=250;break;case 5:At=1073741823;break;case 4:At=1e4;break;default:At=5e3}return At=q+At,Q={id:_++,callback:ct,priorityLevel:Q,startTime:q,expirationTime:At,sortIndex:-1},q>dt?(Q.sortIndex=q,e(g,Q),i(p)===null&&Q===i(g)&&(R?(L(P),P=-1):R=!0,St(O,q-dt))):(Q.sortIndex=At,e(p,Q),T||y||(T=!0,G||(G=!0,ut()))),Q},o.unstable_shouldYield=U,o.unstable_wrapCallback=function(Q){var ct=x;return function(){var q=x;x=ct;try{return Q.apply(this,arguments)}finally{x=q}}}})(zd)),zd}var zv;function h1(){return zv||(zv=1,Od.exports=f1()),Od.exports}var Pd={exports:{}},Ln={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Pv;function d1(){if(Pv)return Ln;Pv=1;var o=rm();function e(_){var m="https://react.dev/errors/"+_;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)m+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+_+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(_,m,x){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:y==null?null:y===h?h:""+y,children:_,containerInfo:m,implementation:x}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(_,m){if(_==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Ln.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Ln.browser=function(_){return{$$typeof:c,_reason:_}},Ln.createPortal=function(_,m){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return d(_,m,null,x)},Ln.flushSync=function(_){var m=p.T,x=r.p;try{if(p.T=null,r.p=2,_)return _()}finally{p.T=m,r.p=x,r.d.f()}},Ln.preconnect=function(_,m){typeof _=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,r.d.C(_,m))},Ln.prefetchDNS=function(_){typeof _=="string"&&r.d.D(_)},Ln.preinit=function(_,m){if(typeof _=="string"&&m&&typeof m.as=="string"){var x=m.as,y=g(x,m.crossOrigin),T=typeof m.integrity=="string"?m.integrity:void 0,R=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;x==="style"?r.d.S(_,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:y,integrity:T,fetchPriority:R}):x==="script"&&r.d.X(_,{crossOrigin:y,integrity:T,fetchPriority:R,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Ln.preinitModule=function(_,m){if(typeof _=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var x=g(m.as,m.crossOrigin);r.d.M(_,{crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&r.d.M(_)},Ln.preload=function(_,m){if(typeof _=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var x=m.as,y=g(x,m.crossOrigin);r.d.L(_,x,{crossOrigin:y,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Ln.preloadModule=function(_,m){if(typeof _=="string")if(m){var x=g(m.as,m.crossOrigin);r.d.m(_,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else r.d.m(_)},Ln.requestFormReset=function(_){r.d.r(_)},Ln.unstable_batchedUpdates=function(_,m){return _(m)},Ln.useFormState=function(_,m,x){return p.H.useFormState(_,m,x)},Ln.useFormStatus=function(){return p.H.useHostTransitionStatus()},Ln.version="19.3.1",Ln}var Iv;function p1(){if(Iv)return Pd.exports;Iv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Pd.exports=d1(),Pd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bv;function m1(){if(Bv)return yl;Bv=1;var o=h1(),e=rm(),i=p1();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(c(t)!==t)throw Error(r(188))}function g(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(s=u.return,s!==null){a=s;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return p(u),t;if(f===s)return p(u),n;f=f.sibling}throw Error(r(188))}if(a.return!==s.return)a=u,s=f;else{for(var v=!1,E=u.child;E;){if(E===a){v=!0,a=u,s=f;break}if(E===s){v=!0,s=u,a=f;break}E=E.sibling}if(!v){for(E=f.child;E;){if(E===a){v=!0,a=f,s=u;break}if(E===s){v=!0,s=f,a=u;break}E=E.sibling}if(!v)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function _(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=_(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,s,u,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,u,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,s,u,f))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function y(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=x(t);return a===null||R(n,t,a.child,{foundSelf:!1}),n}function R(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&R(t,n,a.child,s))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var S=null,L=null;function N(t,n,a){return t===a?!0:t===n?(S=t,!0):!1}function A(t,n,a){return t===a?(L=t,!1):t===n?(L!==null&&(S=t),!0):!1}function O(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function G(t,n,a){for(var s=0,u=t;u;u=a(u))s++;u=0;for(var f=n;f;f=a(f))u++;for(;0<s-u;)t=a(t),s--;for(;0<u-s;)n=a(n),u--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var P=Object.assign,V=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),U=Symbol.for("react.portal"),B=Symbol.for("react.fragment"),ut=Symbol.for("react.strict_mode"),pt=Symbol.for("react.profiler"),vt=Symbol.for("react.consumer"),St=Symbol.for("react.context"),Q=Symbol.for("react.forward_ref"),ct=Symbol.for("react.suspense"),q=Symbol.for("react.suspense_list"),dt=Symbol.for("react.memo"),At=Symbol.for("react.lazy"),Pt=Symbol.for("react.activity"),Yt=Symbol.for("react.legacy_hidden"),ue=Symbol.for("react.memo_cache_sentinel"),X=Symbol.for("react.view_transition"),Y=Symbol.for("react.recoverable"),xt=Symbol.iterator;function rt(t){return t===null||typeof t!="object"?null:(t=xt&&t[xt]||t["@@iterator"],typeof t=="function"?t:null)}var I=Symbol.for("react.client.reference");function k(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===I?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case B:return"Fragment";case pt:return"Profiler";case ut:return"StrictMode";case ct:return"Suspense";case q:return"SuspenseList";case Pt:return"Activity";case X:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case U:return"Portal";case St:return t.displayName||"Context";case vt:return(t._context.displayName||"Context")+".Consumer";case Q:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case dt:return n=t.displayName||null,n!==null?n:k(t.type)||"Memo";case At:n=t._payload,t=t._init;try{return k(t(n))}catch{}}return null}var W=Array.isArray,H=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,$=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,C={pending:!1,data:null,method:null,action:null},_t=[],j=-1;function Rt(t){return{current:t}}function ft(t){0>j||(t.current=_t[j],_t[j]=null,j--)}function Mt(t,n){j++,_t[j]=t.current,t.current=n}var Ct=Rt(null),jt=Rt(null),oe=Rt(null),de=Rt(null);function z(t,n){switch(Mt(oe,n),Mt(jt,t),Mt(Ct,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?F_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=F_(n),t=H_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ft(Ct),Mt(Ct,t)}function b(){ft(Ct),ft(jt),ft(oe)}function ot(t){var n=t.memoizedState;n!==null&&(Ys._currentValue=n.memoizedState,Mt(de,t)),n=Ct.current;var a=H_(n,t.type);n!==a&&(Mt(jt,t),Mt(Ct,a))}function yt(t){jt.current===t&&(ft(Ct),ft(jt)),de.current===t&&(ft(de),Ys._currentValue=C)}var Ut,Et;function Kt(t){if(Ut===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Ut=n&&n[1]||"",Et=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ut+t+Et}var It=!1;function te(t,n){if(!t||It)return"";It=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var bt=function(){throw Error()};if(Object.defineProperty(bt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(bt,[])}catch(Ht){var J=Ht}Reflect.construct(t,[],bt)}else{try{bt.call()}catch(Ht){J=Ht}bt=!1;try{var lt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),bt=!0,new t}finally{bt&&(lt!==void 0?Object.defineProperty(t.prototype,"props",lt):delete t.prototype.props)}}}else{try{throw Error()}catch(Ht){J=Ht}(bt=t())&&typeof bt.catch=="function"&&bt.catch(function(){})}}catch(Ht){if(Ht&&J&&typeof Ht.stack=="string")return[Ht.stack,J.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=s.DetermineComponentFrameRoot(),v=f[0],E=f[1];if(v&&E){var F=v.split(`
`),et=E.split(`
`);for(u=s=0;s<F.length&&!F[s].includes("DetermineComponentFrameRoot");)s++;for(;u<et.length&&!et[u].includes("DetermineComponentFrameRoot");)u++;if(s===F.length||u===et.length)for(s=F.length-1,u=et.length-1;1<=s&&0<=u&&F[s]!==et[u];)u--;for(;1<=s&&0<=u;s--,u--)if(F[s]!==et[u]){if(s!==1||u!==1)do if(s--,u--,0>u||F[s]!==et[u]){var ht=`
`+F[s].replace(" at new "," at ");return t.displayName&&ht.includes("<anonymous>")&&(ht=ht.replace("<anonymous>",t.displayName)),ht}while(1<=s&&0<=u);break}}}finally{It=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Kt(a):""}function ne(t,n){switch(t.tag){case 26:case 27:case 5:return Kt(t.type);case 16:return Kt("Lazy");case 13:return t.child!==n&&n!==null?Kt("Suspense Fallback"):Kt("Suspense");case 19:return Kt("SuspenseList");case 0:case 15:return te(t.type,!1);case 11:return te(t.type.render,!1);case 1:return te(t.type,!0);case 31:return Kt("Activity");case 30:return Kt("ViewTransition");default:return""}}function Ot(t){try{var n="",a=null;do n+=ne(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var Gt=Object.prototype.hasOwnProperty,le=o.unstable_scheduleCallback,ee=o.unstable_cancelCallback,Vt=o.unstable_shouldYield,me=o.unstable_requestPaint,K=o.unstable_now,zt=o.unstable_getCurrentPriorityLevel,Ft=o.unstable_ImmediatePriority,Zt=o.unstable_UserBlockingPriority,Nt=o.unstable_NormalPriority,wt=o.unstable_LowPriority,$t=o.unstable_IdlePriority,pe=o.log,Ye=o.unstable_setDisableYieldValue,Re=null,nn=null;function vn(t){if(typeof pe=="function"&&Ye(t),nn&&typeof nn.setStrictMode=="function")try{nn.setStrictMode(Re,t)}catch{}}var On=Math.clz32?Math.clz32:Xl,sa=Math.log,Do=Math.LN2;function Xl(t){return t>>>=0,t===0?32:31-(sa(t)/Do|0)|0}var Sr=256,oa=262144,yr=4194304;function pi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Mr(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var u=0,f=t.suspendedLanes,v=t.pingedLanes;t=t.warmLanes;var E=s&134217727;return E!==0?(s=E&~f,s!==0?u=pi(s):(v&=E,v!==0?u=pi(v):a||(a=E&~t,a!==0&&(u=pi(a))))):(E=s&~f,E!==0?u=pi(E):v!==0?u=pi(v):a||(a=s&~t,a!==0&&(u=pi(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function Na(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function ql(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-On(a),u=1<<s;n|=t[s],a&=~u}return n}function rf(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Yl(){var t=yr;return yr<<=1,(yr&62914560)===0&&(yr=4194304),t}function Uo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Er(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function sf(t,n,a,s,u,f){var v=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var E=t.entanglements,F=t.expirationTimes,et=t.hiddenUpdates;for(a=v&~a;0<a;){var ht=31-On(a),bt=1<<ht;E[ht]=0,F[ht]=-1;var J=et[ht];if(J!==null)for(et[ht]=null,ht=0;ht<J.length;ht++){var lt=J[ht];lt!==null&&(lt.lane&=-536870913)}a&=~bt}s!==0&&w(t,s,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(v&~n))}function w(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-On(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function nt(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-On(a),u=1<<s;u&n|t[s]&n&&(t[s]|=n),a&=~u}}function mt(t,n){var a=n&-n;return a=(a&42)!==0?1:gt(a),(a&(t.suspendedLanes|n))!==0?0:a}function gt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function it(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Lt(){var t=$.p;return t!==0?t:(t=window.event,t===void 0?32:Ev(t.type))}function kt(t,n){var a=$.p;try{return $.p=t,n()}finally{$.p=a}}var qt=Math.random().toString(36).slice(2),Bt="__reactFiber$"+qt,Qt="__reactProps$"+qt,se="__reactContainer$"+qt,ae="__reactEvents$"+qt,Te="__reactListeners$"+qt,He="__reactHandles$"+qt,$e="__reactResources$"+qt,Ie="__reactMarker$"+qt,Le="__reactLoad$"+qt;function re(t){delete t[Bt],delete t[Qt],delete t[Te],delete t[He]}function Be(t){var n;if(n=t[Bt])return n;for(var a=t.parentNode;a;){if(n=a[se]||a[Bt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=iv(t);t!==null;){if(a=t[Bt])return a;t=iv(t)}return n}t=a,a=t.parentNode}return null}function Me(t){if(t=t[Bt]||t[se]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function xn(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function ei(t){var n=t[$e];return n||(n=t[$e]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Oe(t){t[Ie]=!0}function La(t){t[Le]=void 0}var Ke=new Set,Gn={};function fn(t,n){sn(t,n),sn(t+"Capture",n)}function sn(t,n){for(Gn[t]=n,t=0;t<n.length;t++)Ke.add(n[t])}var zn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),us={},Gi={};function RS(t){return Gt.call(Gi,t)?!0:Gt.call(us,t)?!1:zn.test(t)?Gi[t]=!0:(us[t]=!0,!1)}var ze=!1;function bm(){var t=ze;return ze=!1,t}function Wl(t,n,a){if(RS(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function jl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function la(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function ni(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Am(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function CS(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var u=s.get,f=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(v){a=""+v,f.call(this,v)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(v){a=""+v},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function of(t){if(!t._valueTracker){var n=Am(t)?"checked":"value";t._valueTracker=CS(t,n,""+t[n])}}function Rm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=Am(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var wS=/[\n"\\]/g;function mi(t){return t.replace(wS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function lf(t,n,a,s,u,f,v,E){t.name="",v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?t.type=v:t.removeAttribute("type"),n!=null?v==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ni(n)):t.value!==""+ni(n)&&(t.value=""+ni(n)):v!=="submit"&&v!=="reset"||t.removeAttribute("value"),n!=null?v==="number"&&t.value==n?uf(t,ni(t.value)):uf(t,ni(n)):a!=null?uf(t,ni(a)):s!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+ni(E):t.removeAttribute("name")}function Cm(t,n,a,s,u,f,v,E){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){of(t);return}a=a!=null?""+ni(a):"",n=n!=null?""+ni(n):a,E||n===t.value||(t.value=n),t.defaultValue=n}s=s??u,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=E?t.checked:!!s,t.defaultChecked=!!s,v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(t.name=v),of(t)}function uf(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function cs(t,n,a,s){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&s&&(t[a].defaultSelected=!0)}else{for(a=""+ni(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,s&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function wm(t,n,a){if(n!=null&&(n=""+ni(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ni(a):""}function Dm(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(W(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ni(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),of(t)}function fs(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var DS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Um(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||DS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Nm(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",ze=!0);for(var u in n)s=n[u],n.hasOwnProperty(u)&&a[u]!==s&&(Um(t,u,s),ze=!0)}else for(var f in n)n.hasOwnProperty(f)&&Um(t,f,n[f])}function cf(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var US=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),NS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Zl(t){return NS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Vi(){}var ff=null;function hf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var hs=null,ds=null;function Lm(t){var n=Me(t);if(n&&(t=n.stateNode)){var a=t[Qt]||null;t:switch(t=n.stateNode,n.type){case"input":if(lf(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+mi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var u=s[Qt]||null;if(!u)throw Error(r(90));lf(s,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&Rm(s)}break t;case"textarea":wm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&cs(t,!!a.multiple,n,!1)}}}var df=!1;function Om(t,n,a){if(df)return t(n,a);df=!0;try{var s=t(n);return s}finally{if(df=!1,(hs!==null||ds!==null)&&(Zu(),hs&&(n=hs,t=ds,ds=hs=null,Lm(n),t)))for(n=0;n<t.length;n++)Lm(t[n])}}function No(t,n){var a=t.stateNode;if(a===null)return null;var s=a[Qt]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var ua=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),pf=!1;if(ua)try{var Lo={};Object.defineProperty(Lo,"passive",{get:function(){pf=!0}}),window.addEventListener("test",Lo,Lo),window.removeEventListener("test",Lo,Lo)}catch{pf=!1}var Oa=null,mf=null,Kl=null;function zm(){if(Kl)return Kl;var t,n=mf,a=n.length,s,u="value"in Oa?Oa.value:Oa.textContent,f=u.length;for(t=0;t<a&&n[t]===u[t];t++);var v=a-t;for(s=1;s<=v&&n[a-s]===u[f-s];s++);return Kl=u.slice(t,1<s?1-s:void 0)}function Ql(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Jl(){return!0}function Pm(){return!1}function Vn(t){function n(a,s,u,f,v){this._reactName=a,this._targetInst=u,this.type=s,this.nativeEvent=f,this.target=v,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(a=t[E],this[E]=a?a(f):f[E]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Jl:Pm,this.isPropagationStopped=Pm,this}return P(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Jl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Jl)},persist:function(){},isPersistent:Jl}),n}var za={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},$l=Vn(za),Oo=P({},za,{view:0,detail:0}),LS=Vn(Oo),gf,_f,zo,tu=P({},Oo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:xf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==zo&&(zo&&t.type==="mousemove"?(gf=t.screenX-zo.screenX,_f=t.screenY-zo.screenY):_f=gf=0,zo=t),gf)},movementY:function(t){return"movementY"in t?t.movementY:_f}}),Im=Vn(tu),OS=P({},tu,{dataTransfer:0}),zS=Vn(OS),PS=P({},Oo,{relatedTarget:0}),vf=Vn(PS),IS=P({},za,{animationName:0,elapsedTime:0,pseudoElement:0}),BS=Vn(IS),FS=P({},za,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),HS=Vn(FS),GS=P({},za,{data:0}),Bm=Vn(GS),VS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},kS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},XS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function qS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=XS[t])?!!n[t]:!1}function xf(){return qS}var YS=P({},Oo,{key:function(t){if(t.key){var n=VS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Ql(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?kS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:xf,charCode:function(t){return t.type==="keypress"?Ql(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ql(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),WS=Vn(YS),jS=P({},tu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Fm=Vn(jS),ZS=P({},za,{submitter:0}),KS=Vn(ZS),QS=P({},Oo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:xf}),JS=Vn(QS),$S=P({},za,{propertyName:0,elapsedTime:0,pseudoElement:0}),ty=Vn($S),ey=P({},tu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),ny=Vn(ey),iy=P({},za,{newState:0,oldState:0,source:0}),ay=Vn(iy),ry=[9,13,27,32],Sf=ua&&"CompositionEvent"in window,Po=null;ua&&"documentMode"in document&&(Po=document.documentMode);var sy=ua&&"TextEvent"in window&&!Po,Hm=ua&&(!Sf||Po&&8<Po&&11>=Po),Gm=" ",Vm=!1;function km(t,n){switch(t){case"keyup":return ry.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Xm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ps=!1;function oy(t,n){switch(t){case"compositionend":return Xm(n);case"keypress":return n.which!==32?null:(Vm=!0,Gm);case"textInput":return t=n.data,t===Gm&&Vm?null:t;default:return null}}function ly(t,n){if(ps)return t==="compositionend"||!Sf&&km(t,n)?(t=zm(),Kl=mf=Oa=null,ps=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Hm&&n.locale!=="ko"?null:n.data;default:return null}}var uy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function qm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!uy[t.type]:n==="textarea"}function Ym(t,n,a,s){hs?ds?ds.push(s):ds=[s]:hs=s,n=ec(n,"onChange"),0<n.length&&(a=new $l("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var Io=null,Bo=null;function cy(t){L_(t,0)}function eu(t){var n=xn(t);if(Rm(n))return t}function Wm(t,n){if(t==="change")return n}var jm=!1;if(ua){var yf;if(ua){var Mf="oninput"in document;if(!Mf){var Zm=document.createElement("div");Zm.setAttribute("oninput","return;"),Mf=typeof Zm.oninput=="function"}yf=Mf}else yf=!1;jm=yf&&(!document.documentMode||9<document.documentMode)}function Km(){Io&&(Io.detachEvent("onpropertychange",Qm),Bo=Io=null)}function Qm(t){if(t.propertyName==="value"&&eu(Bo)){var n=[];Ym(n,Bo,t,hf(t)),Om(cy,n)}}function fy(t,n,a){t==="focusin"?(Km(),Io=n,Bo=a,Io.attachEvent("onpropertychange",Qm)):t==="focusout"&&Km()}function hy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return eu(Bo)}function dy(t,n){if(t==="click")return eu(n)}function py(t,n){if(t==="input"||t==="change")return eu(n)}function my(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ii=typeof Object.is=="function"?Object.is:my;function Fo(t,n){if(ii(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var u=a[s];if(!Gt.call(n,u)||!ii(t[u],n[u]))return!1}return!0}function Ef(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Jm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function $m(t,n){var a=Jm(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Jm(a)}}function tg(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?tg(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function eg(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Ef(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Ef(t.document)}return n}function Tf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var gy=ua&&"documentMode"in document&&11>=document.documentMode,ms=null,bf=null,Ho=null,Af=!1;function ng(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Af||ms==null||ms!==Ef(s)||(s=ms,"selectionStart"in s&&Tf(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Ho&&Fo(Ho,s)||(Ho=s,s=ec(bf,"onSelect"),0<s.length&&(n=new $l("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=ms)))}function Tr(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var gs={animationend:Tr("Animation","AnimationEnd"),animationiteration:Tr("Animation","AnimationIteration"),animationstart:Tr("Animation","AnimationStart"),transitionrun:Tr("Transition","TransitionRun"),transitionstart:Tr("Transition","TransitionStart"),transitioncancel:Tr("Transition","TransitionCancel"),transitionend:Tr("Transition","TransitionEnd")},Rf={},ig={};ua&&(ig=document.createElement("div").style,"AnimationEvent"in window||(delete gs.animationend.animation,delete gs.animationiteration.animation,delete gs.animationstart.animation),"TransitionEvent"in window||delete gs.transitionend.transition);function br(t){if(Rf[t])return Rf[t];if(!gs[t])return t;var n=gs[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in ig)return Rf[t]=n[a];return t}var ag=br("animationend"),rg=br("animationiteration"),sg=br("animationstart"),_y=br("transitionrun"),vy=br("transitionstart"),xy=br("transitioncancel"),og=br("transitionend"),lg=new Map,Cf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Cf.push("scrollEnd");function wi(t,n){lg.set(t,n),fn(n,[t])}var Sy=0;function ca(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Li.identifierPrefix;var a=Sy++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function ug(t){if(t==null||typeof t=="string")return t;var n=null,a=Ps;if(a!==null)for(var s=0;s<a.length;s++){var u=t[a[s]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function fa(t,n){return t=ug(t),n=ug(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var nu=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},gi=[],_s=0,wf=0;function iu(){for(var t=_s,n=wf=_s=0;n<t;){var a=gi[n];gi[n++]=null;var s=gi[n];gi[n++]=null;var u=gi[n];gi[n++]=null;var f=gi[n];if(gi[n++]=null,s!==null&&u!==null){var v=s.pending;v===null?u.next=u:(u.next=v.next,v.next=u),s.pending=u}f!==0&&cg(a,u,f)}}function au(t,n,a,s){gi[_s++]=t,gi[_s++]=n,gi[_s++]=a,gi[_s++]=s,wf|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function Df(t,n,a,s){return au(t,n,a,s),ru(t)}function Ar(t,n){return au(t,null,null,n),ru(t)}function cg(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var u=!1,f=t.return;f!==null;)f.childLanes|=a,s=f.alternate,s!==null&&(s.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-On(a),t=f.hiddenUpdates,s=t[u],s===null?t[u]=[n]:s.push(n),n.lane=a|536870912),f):null}function ru(t){if(50<ll)throw ll=0,ju=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var vs={};function yy(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jn(t,n,a,s){return new yy(t,n,a,s)}function Uf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ha(t,n){var a=t.alternate;return a===null?(a=jn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function fg(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function su(t,n,a,s,u,f){var v=0;if(s=t,typeof s=="function")Uf(s)&&(v=1);else if(typeof s=="string")v=ZM(t,a,Ct.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case Pt:return t=jn(31,a,n,u),t.elementType=Pt,t.lanes=f,t;case B:return Rr(a.children,u,f,n);case ut:v=8,u|=24;break;case pt:return t=jn(12,a,n,u|2),t.elementType=pt,t.lanes=f,t;case ct:return t=jn(13,a,n,u),t.elementType=ct,t.lanes=f,t;case q:return t=jn(19,a,n,u),t.elementType=q,t.lanes=f,t;case Yt:case X:return t=u|32,t=jn(30,a,n,t),t.elementType=X,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case St:v=10;break t;case vt:v=9;break t;case Q:v=11;break t;case dt:v=14;break t;case At:v=16,s=null;break t}v=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=jn(v,a,n,u),n.elementType=t,n.type=s,n.lanes=f,n}function Rr(t,n,a,s){return t=jn(7,t,s,n),t.lanes=a,t}function Nf(t,n,a){return t=jn(6,t,null,n),t.lanes=a,t}function hg(t){var n=jn(18,null,null,0);return n.stateNode=t,n}function Lf(t,n,a){return n=jn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var dg=new WeakMap;function _i(t,n){if(typeof t=="object"&&t!==null){var a=dg.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Ot(n)},dg.set(t,n),n)}return{value:t,source:n,stack:Ot(n)}}var xs=[],Ss=0,ou=null,Go=0,vi=[],xi=0,Pa=null,ki=1,Xi="";function da(t,n){xs[Ss++]=Go,xs[Ss++]=ou,ou=t,Go=n}function pg(t,n,a){vi[xi++]=ki,vi[xi++]=Xi,vi[xi++]=Pa,Pa=t;var s=ki;t=Xi;var u=32-On(s)-1;s&=~(1<<u),a+=1;var f=32-On(n)+u;if(30<f){var v=u-u%5;f=(s&(1<<v)-1).toString(32),s>>=v,u-=v,ki=1<<32-On(n)+u|a<<u|s,Xi=f+t}else ki=1<<f|a<<u|s,Xi=t}function lu(t){t.return!==null&&(da(t,1),pg(t,1,0))}function Of(t){for(;t===ou;)ou=xs[--Ss],xs[Ss]=null,Go=xs[--Ss],xs[Ss]=null;for(;t===Pa;)Pa=vi[--xi],vi[xi]=null,Xi=vi[--xi],vi[xi]=null,ki=vi[--xi],vi[xi]=null}function mg(t,n){vi[xi++]=ki,vi[xi++]=Xi,vi[xi++]=Pa,ki=n.id,Xi=n.overflow,Pa=t}var Tn=null,Qe=null,Ee=!1,Ia=null,Si=!1,zf=Error(r(519));function Ba(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Vo(_i(n,t)),zf}function gg(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[Bt]=t,n[Qt]=s,a){case"dialog":Ae("cancel",n),Ae("close",n);break;case"iframe":case"object":case"embed":Ae("load",n);break;case"video":case"audio":for(a=0;a<cl.length;a++)Ae(cl[a],n);break;case"source":Ae("error",n);break;case"img":case"image":case"link":Ae("error",n),Ae("load",n);break;case"details":Ae("toggle",n);break;case"input":Ae("invalid",n),Cm(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":Ae("invalid",n);break;case"textarea":Ae("invalid",n),Dm(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||I_(n.textContent,a)?(s.popover!=null&&(Ae("beforetoggle",n),Ae("toggle",n)),s.onScroll!=null&&Ae("scroll",n),s.onScrollEnd!=null&&Ae("scrollend",n),s.onClick!=null&&(n.onclick=Vi),n=!0):n=!1,n||Ba(t,!0)}function uu(t){for(Tn=t.return;Tn;)switch(Tn.tag){case 5:case 31:case 13:Si=!1;return;case 27:case 3:Si=!0;return;default:Tn=Tn.return}}function ys(t){if(t!==Tn)return!1;if(!Ee)return uu(t),Ee=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||fd(t.type,t.memoizedProps)),a=!a),a&&Qe&&Ba(t),uu(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Qe=nv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Qe=nv(t)}else n===27?(n=Qe,tr(t.type)?(t=Sd,Sd=null,Qe=t):Qe=n):Qe=Tn?Mi(t.stateNode.nextSibling):null;return!0}function Cr(){Qe=Tn=null,Ee=!1}function Pf(){var t=Ia;return t!==null&&(Qn===null?Qn=t:Qn.push.apply(Qn,t),Ia=null),t}function Vo(t){Ia===null?Ia=[t]:Ia.push(t)}var If=Rt(null),wr=null,pa=null;function Fa(t,n,a){Mt(If,n._currentValue),n._currentValue=a}function ma(t){t._currentValue=If.current,ft(If)}function cu(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function Bf(t,n,a,s){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var v=u.child;f=f.firstContext;t:for(;f!==null;){var E=f;f=u;for(var F=0;F<n.length;F++)if(E.context===n[F]){f.lanes|=a,E=f.alternate,E!==null&&(E.lanes|=a),cu(f.return,a,t),s||(v=null);break t}f=E.next}}else if(u.tag===18){if(v=u.return,v===null)throw Error(r(341));v.lanes|=a,f=v.alternate,f!==null&&(f.lanes|=a),cu(v,a,t),v=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,v=u.alternate,v!==null&&(v.lanes|=a),cu(u.return,a,t),v=u.child,v=v!==null?v.sibling:null):v=u.child;if(v!==null)v.return=u;else for(v=u;v!==null;){if(v===t){v=null;break}if(u=v.sibling,u!==null){u.return=v.return,v=u;break}v=v.return}u=v}}function Dr(t,n,a,s){t=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var v=u.alternate;if(v===null)throw Error(r(387));if(v=v.memoizedProps,v!==null){var E=u.type;ii(u.pendingProps.value,v.value)||(t!==null?t.push(E):t=[E])}}else if(u===de.current){if(v=u.alternate,v===null)throw Error(r(387));v.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Ys):t=[Ys])}u=u.return}return t!==null&&Bf(n,t,a,s),n.flags|=262144,t!==null}function fu(t){for(t=t.firstContext;t!==null;){if(!ii(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ur(t){wr=t,pa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Cn(t){return _g(wr,t)}function hu(t,n){return wr===null&&Ur(t),_g(t,n)}function _g(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},pa===null){if(t===null)throw Error(r(308));pa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else pa=pa.next=n;return a}var My=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},Ey=o.unstable_scheduleCallback,Ty=o.unstable_NormalPriority,hn={$$typeof:St,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ff(){return{controller:new My,data:new Map,refCount:0}}function ko(t){t.refCount--,t.refCount===0&&Ey(Ty,function(){t.controller.abort()})}function vg(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var Xo=null;function by(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var qo=null,Hf=0,Nr=0,Ms=null;function Ay(t,n){if(qo===null){var a=qo=[];Hf=0,Nr=nd(),Ms={status:"pending",value:void 0,then:function(s){a.push(s)}}}return Hf++,n.then(xg,xg),n}function xg(){if(--Hf===0&&(Xo=null,qo!==null)){Ms!==null&&(Ms.status="fulfilled");var t=qo;qo=null,Nr=0,Ms=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Ry(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(s.status="rejected",s.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),s}var Sg=H.S;H.S=function(t,n){if(h_=K(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Ay(t,n),Xo!==null)for(var a=Hs;a!==null;)vg(a,Xo),a=a.next;if(a=t.types,a!==null){for(var s=Hs;s!==null;)vg(s,a),s=s.next;if(Nr!==0){s=Xo,s===null&&(s=Xo=[]);for(var u=0;u<a.length;u++){var f=a[u];s.indexOf(f)===-1&&s.push(f)}}}Sg!==null&&Sg(t,n)};var Lr=Rt(null);function Gf(){var t=Lr.current;return t!==null?t:Ze.pooledCache}function du(t,n){n===null?Mt(Lr,Lr.current):Mt(Lr,n.pool)}function yg(){var t=Gf();return t===null?null:{parent:hn._currentValue,pool:t}}var Es=Error(r(460)),Vf=Error(r(474)),pu=Error(r(542)),mu={then:function(){}};function Mg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Eg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Vi,Vi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,bg(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Vi,Vi);else{if(t=Ze,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=s}},function(s){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,bg(t),t}throw zr=n,Es}}function Or(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(zr=a,Es):a}}var zr=null;function Tg(){if(zr===null)throw Error(r(459));var t=zr;return zr=null,t}function bg(t){if(t===Es||t===pu)throw Error(r(483))}var Ts=null,Yo=0;function gu(t){var n=Yo;return Yo+=1,Ts===null&&(Ts=[]),Eg(Ts,t,n)}function Ha(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function _u(t,n){throw n.$$typeof===V?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Ag(t){function n(tt,Z){if(t){var at=tt.deletions;at===null?(tt.deletions=[Z],tt.flags|=16):at.push(Z)}}function a(tt,Z){if(!t)return null;for(;Z!==null;)n(tt,Z),Z=Z.sibling;return null}function s(tt){for(var Z=new Map;tt!==null;)tt.key===null?Z.set(tt.index,tt):Z.set(tt.key,tt),tt=tt.sibling;return Z}function u(tt,Z){return tt=ha(tt,Z),tt.index=0,tt.sibling=null,tt}function f(tt,Z,at){return tt.index=at,t?(at=tt.alternate,at!==null?(at=at.index,at<Z?(tt.flags|=2,Z):at):(tt.flags|=134217730,Z)):(tt.flags|=1048576,Z)}function v(tt){return t&&tt.alternate===null&&(tt.flags|=134217730),tt}function E(tt,Z,at,Tt){return Z===null||Z.tag!==6?(Z=Nf(at,tt.mode,Tt),Z.return=tt,Z):(Z=u(Z,at),Z.return=tt,Z)}function F(tt,Z,at,Tt){var Wt=at.type;return Wt===B?(tt=ht(tt,Z,at.props.children,Tt,at.key),Ha(tt,at),tt):Z!==null&&(Z.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===At&&Or(Wt)===Z.type)?(Z=u(Z,at.props),Ha(Z,at),Z.return=tt,Z):(Z=su(at.type,at.key,at.props,null,tt.mode,Tt),Ha(Z,at),Z.return=tt,Z)}function et(tt,Z,at,Tt){return Z===null||Z.tag!==4||Z.stateNode.containerInfo!==at.containerInfo||Z.stateNode.implementation!==at.implementation?(Z=Lf(at,tt.mode,Tt),Z.return=tt,Z):(Z=u(Z,at.children||[]),Z.return=tt,Z)}function ht(tt,Z,at,Tt,Wt){return Z===null||Z.tag!==7?(Z=Rr(at,tt.mode,Tt,Wt),Z.return=tt,Z):(Z=u(Z,at),Z.return=tt,Z)}function bt(tt,Z,at){if(typeof Z=="string"&&Z!==""||typeof Z=="number"||typeof Z=="bigint")return Z=Nf(""+Z,tt.mode,at),Z.return=tt,Z;if(typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case D:return at=su(Z.type,Z.key,Z.props,null,tt.mode,at),Ha(at,Z),at.return=tt,at;case U:return Z=Lf(Z,tt.mode,at),Z.return=tt,Z;case At:return Z=Or(Z),bt(tt,Z,at)}if(W(Z)||rt(Z))return Z=Rr(Z,tt.mode,at,null),Z.return=tt,Z;if(typeof Z.then=="function")return bt(tt,gu(Z),at);if(Z.$$typeof===St)return bt(tt,hu(tt,Z),at);_u(tt,Z)}return null}function J(tt,Z,at,Tt){var Wt=Z!==null?Z.key:null;if(typeof at=="string"&&at!==""||typeof at=="number"||typeof at=="bigint")return Wt!==null?null:E(tt,Z,""+at,Tt);if(typeof at=="object"&&at!==null){switch(at.$$typeof){case D:return at.key===Wt?F(tt,Z,at,Tt):null;case U:return at.key===Wt?et(tt,Z,at,Tt):null;case At:return at=Or(at),J(tt,Z,at,Tt)}if(W(at)||rt(at))return Wt!==null?null:ht(tt,Z,at,Tt,null);if(typeof at.then=="function")return J(tt,Z,gu(at),Tt);if(at.$$typeof===St)return J(tt,Z,hu(tt,at),Tt);_u(tt,at)}return null}function lt(tt,Z,at,Tt,Wt){if(typeof Tt=="string"&&Tt!==""||typeof Tt=="number"||typeof Tt=="bigint")return tt=tt.get(at)||null,E(Z,tt,""+Tt,Wt);if(typeof Tt=="object"&&Tt!==null){switch(Tt.$$typeof){case D:return tt=tt.get(Tt.key===null?at:Tt.key)||null,F(Z,tt,Tt,Wt);case U:return tt=tt.get(Tt.key===null?at:Tt.key)||null,et(Z,tt,Tt,Wt);case At:return Tt=Or(Tt),lt(tt,Z,at,Tt,Wt)}if(W(Tt)||rt(Tt))return tt=tt.get(at)||null,ht(Z,tt,Tt,Wt,null);if(typeof Tt.then=="function")return lt(tt,Z,at,gu(Tt),Wt);if(Tt.$$typeof===St)return lt(tt,Z,at,hu(Z,Tt),Wt);_u(Z,Tt)}return null}function Ht(tt,Z,at,Tt){for(var Wt=null,we=null,ie=Z,ce=Z=0,mn=null;ie!==null&&ce<at.length;ce++){ie.index>ce?(mn=ie,ie=null):mn=ie.sibling;var Ne=J(tt,ie,at[ce],Tt);if(Ne===null){ie===null&&(ie=mn);break}t&&ie&&Ne.alternate===null&&n(tt,ie),Z=f(Ne,Z,ce),we===null?Wt=Ne:we.sibling=Ne,we=Ne,ie=mn}if(ce===at.length)return a(tt,ie),Ee&&da(tt,ce),Wt;if(ie===null){for(;ce<at.length;ce++)ie=bt(tt,at[ce],Tt),ie!==null&&(Z=f(ie,Z,ce),we===null?Wt=ie:we.sibling=ie,we=ie);return Ee&&da(tt,ce),Wt}for(ie=s(ie);ce<at.length;ce++)mn=lt(ie,tt,ce,at[ce],Tt),mn!==null&&(t&&(Ne=mn.alternate,Ne!==null&&ie.delete(Ne.key===null?ce:Ne.key)),Z=f(mn,Z,ce),we===null?Wt=mn:we.sibling=mn,we=mn);return t&&ie.forEach(function(rr){return n(tt,rr)}),Ee&&da(tt,ce),Wt}function Jt(tt,Z,at,Tt){if(at==null)throw Error(r(151));for(var Wt=null,we=null,ie=Z,ce=Z=0,mn=null,Ne=at.next();ie!==null&&!Ne.done;ce++,Ne=at.next()){ie.index>ce?(mn=ie,ie=null):mn=ie.sibling;var rr=J(tt,ie,Ne.value,Tt);if(rr===null){ie===null&&(ie=mn);break}t&&ie&&rr.alternate===null&&n(tt,ie),Z=f(rr,Z,ce),we===null?Wt=rr:we.sibling=rr,we=rr,ie=mn}if(Ne.done)return a(tt,ie),Ee&&da(tt,ce),Wt;if(ie===null){for(;!Ne.done;ce++,Ne=at.next())Ne=bt(tt,Ne.value,Tt),Ne!==null&&(Z=f(Ne,Z,ce),we===null?Wt=Ne:we.sibling=Ne,we=Ne);return Ee&&da(tt,ce),Wt}for(ie=s(ie);!Ne.done;ce++,Ne=at.next())Ne=lt(ie,tt,ce,Ne.value,Tt),Ne!==null&&(t&&(mn=Ne.alternate,mn!==null&&ie.delete(mn.key===null?ce:mn.key)),Z=f(Ne,Z,ce),we===null?Wt=Ne:we.sibling=Ne,we=Ne);return t&&ie.forEach(function(o1){return n(tt,o1)}),Ee&&da(tt,ce),Wt}function xe(tt,Z,at,Tt){if(typeof at=="object"&&at!==null&&at.type===B&&at.key===null&&at.props.ref===void 0&&(at=at.props.children),typeof at=="object"&&at!==null){switch(at.$$typeof){case D:t:{for(var Wt=at.key;Z!==null;){if(Z.key===Wt){if(Wt=at.type,Wt===B){if(Z.tag===7){a(tt,Z.sibling),Tt=u(Z,at.props.children),Ha(Tt,at),Tt.return=tt,tt=Tt;break t}}else if(Z.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===At&&Or(Wt)===Z.type){a(tt,Z.sibling),Tt=u(Z,at.props),Ha(Tt,at),Tt.return=tt,tt=Tt;break t}a(tt,Z);break}else n(tt,Z);Z=Z.sibling}at.type===B?(Tt=Rr(at.props.children,tt.mode,Tt,at.key),Ha(Tt,at),Tt.return=tt,tt=Tt):(Tt=su(at.type,at.key,at.props,null,tt.mode,Tt),Ha(Tt,at),Tt.return=tt,tt=Tt)}return v(tt);case U:t:{for(Wt=at.key;Z!==null;){if(Z.key===Wt)if(Z.tag===4&&Z.stateNode.containerInfo===at.containerInfo&&Z.stateNode.implementation===at.implementation){a(tt,Z.sibling),Tt=u(Z,at.children||[]),Tt.return=tt,tt=Tt;break t}else{a(tt,Z);break}else n(tt,Z);Z=Z.sibling}Tt=Lf(at,tt.mode,Tt),Tt.return=tt,tt=Tt}return v(tt);case At:return at=Or(at),xe(tt,Z,at,Tt)}if(W(at))return Ht(tt,Z,at,Tt);if(rt(at)){if(Wt=rt(at),typeof Wt!="function")throw Error(r(150));return at=Wt.call(at),Jt(tt,Z,at,Tt)}if(typeof at.then=="function")return xe(tt,Z,gu(at),Tt);if(at.$$typeof===St)return xe(tt,Z,hu(tt,at),Tt);_u(tt,at)}return typeof at=="string"&&at!==""||typeof at=="number"||typeof at=="bigint"?(at=""+at,Z!==null&&Z.tag===6?(a(tt,Z.sibling),Tt=u(Z,at),Tt.return=tt,tt=Tt):(a(tt,Z),Tt=Nf(at,tt.mode,Tt),Tt.return=tt,tt=Tt),v(tt)):a(tt,Z)}return function(tt,Z,at,Tt){try{Yo=0;var Wt=xe(tt,Z,at,Tt);return Ts=null,Wt}catch(ie){if(ie===Es||ie===pu)throw ie;var we=jn(29,ie,null,tt.mode);return we.lanes=Tt,we.return=tt,we}finally{}}}var Pr=Ag(!0),Rg=Ag(!1),Ga=!1;function kf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Xf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Va(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function ka(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Fe&2)!==0){var u=s.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),s.pending=n,n=ru(t),cg(t,null,a),n}return au(t,s,n,a),ru(t)}function Wo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,nt(t,a)}}function qf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var v={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=v:f=f.next=v,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:s.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Yf=!1;function jo(){if(Yf){var t=Ms;if(t!==null)throw t}}function Zo(t,n,a,s){Yf=!1;var u=t.updateQueue;Ga=!1;var f=u.firstBaseUpdate,v=u.lastBaseUpdate,E=u.shared.pending;if(E!==null){u.shared.pending=null;var F=E,et=F.next;F.next=null,v===null?f=et:v.next=et,v=F;var ht=t.alternate;ht!==null&&(ht=ht.updateQueue,E=ht.lastBaseUpdate,E!==v&&(E===null?ht.firstBaseUpdate=et:E.next=et,ht.lastBaseUpdate=F))}if(f!==null){var bt=u.baseState;v=0,ht=et=F=null,E=f;do{var J=E.lane&-536870913,lt=J!==E.lane;if(lt?(Ce&J)===J:(s&J)===J){J!==0&&J===Nr&&(Yf=!0),ht!==null&&(ht=ht.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Ht=t,Jt=E;J=n;var xe=a;switch(Jt.tag){case 1:if(Ht=Jt.payload,typeof Ht=="function"){bt=Ht.call(xe,bt,J);break t}bt=Ht;break t;case 3:Ht.flags=Ht.flags&-65537|128;case 0:if(Ht=Jt.payload,J=typeof Ht=="function"?Ht.call(xe,bt,J):Ht,J==null)break t;bt=P({},bt,J);break t;case 2:Ga=!0}}J=E.callback,J!==null&&(t.flags|=64,lt&&(t.flags|=8192),lt=u.callbacks,lt===null?u.callbacks=[J]:lt.push(J))}else lt={lane:J,tag:E.tag,payload:E.payload,callback:E.callback,next:null},ht===null?(et=ht=lt,F=bt):ht=ht.next=lt,v|=J;if(E=E.next,E===null){if(E=u.shared.pending,E===null)break;lt=E,E=lt.next,lt.next=null,u.lastBaseUpdate=lt,u.shared.pending=null}}while(!0);ht===null&&(F=bt),u.baseState=F,u.firstBaseUpdate=et,u.lastBaseUpdate=ht,f===null&&(u.shared.lanes=0),Ka|=v,t.lanes=v,t.memoizedState=bt}}function Cg(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function wg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Cg(a[t],n)}var Xa=Rt(null),vu=Rt(0);function Dg(t,n){t=Sa,Mt(vu,t),Mt(Xa,n),Sa=t|n.baseLanes}function Wf(){Mt(vu,Sa),Mt(Xa,Xa.current)}function jf(){Sa=vu.current,ft(Xa),ft(vu)}var wn=Rt(null),Pn=null;function qa(t){var n=t.alternate;Mt(Dn,Dn.current&1),Mt(wn,t),Pn===null&&(n===null||Xa.current!==null||n.memoizedState!==null)&&(Pn=t)}function Zf(t){Mt(Dn,Dn.current),Mt(wn,t),Pn===null&&(Pn=t)}function Ug(t){t.tag===22?(Mt(Dn,Dn.current),Mt(wn,t),Pn===null&&(Pn=t)):Ya()}function Ya(){Mt(Dn,Dn.current),Mt(wn,wn.current)}function ai(t){ft(wn),Pn===t&&(Pn=null),ft(Dn)}var Dn=Rt(0);function Ko(t,n){Mt(wn,wn.current),Mt(Dn,n)}function Kf(t){ft(Dn),ft(wn),Pn===t&&(Pn=null)}function xu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||vd(a)||xd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ga=0,ve=null,We=null,dn=null,Su=!1,bs=!1,Ir=!1,yu=0,Qo=0,As=null,Cy=0;function on(){throw Error(r(321))}function Qf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ii(t[a],n[a]))return!1;return!0}function Jf(t,n,a,s,u,f){return ga=f,ve=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,H.H=t===null||t.memoizedState===null?p0:m0,Ir=!1,f=a(s,u),Ir=!1,bs&&(f=Lg(n,a,s,u)),Ng(t),f}function Ng(t){H.H=Cu;var n=We!==null&&We.next!==null;if(ga=0,dn=We=ve=null,Su=!1,Qo=0,As=null,n)throw Error(r(300));t===null||pn||(t=t.dependencies,t!==null&&fu(t)&&(pn=!0))}function Lg(t,n,a,s){ve=t;var u=0;do{if(bs&&(As=null),Qo=0,bs=!1,25<=u)throw Error(r(301));if(u+=1,dn=We=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}H.H=Py,f=n(a,s)}while(bs);return f}function wy(){var t=H.H,n=t.useState()[0];return n=typeof n.then=="function"?Jo(n):n,t=t.useState()[0],(We!==null?We.memoizedState:null)!==t&&(ve.flags|=1024),n}function $f(){var t=yu!==0;return yu=0,t}function th(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function eh(t){if(Su){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Su=!1}ga=0,dn=We=ve=null,bs=!1,Qo=yu=0,As=null}function kn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return dn===null?ve.memoizedState=dn=t:dn=dn.next=t,dn}function cn(){if(We===null){var t=ve.alternate;t=t!==null?t.memoizedState:null}else t=We.next;var n=dn===null?ve.memoizedState:dn.next;if(n!==null)dn=n,We=t;else{if(t===null)throw ve.alternate===null?Error(r(467)):Error(r(310));We=t,t={memoizedState:We.memoizedState,baseState:We.baseState,baseQueue:We.baseQueue,queue:We.queue,next:null},dn===null?ve.memoizedState=dn=t:dn=dn.next=t}return dn}function Mu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Jo(t){var n=Qo;return Qo+=1,As===null&&(As=[]),t=Eg(As,t,n),n=ve,(dn===null?n.memoizedState:dn.next)===null&&(n=n.alternate,H.H=n===null||n.memoizedState===null?p0:m0),t}function Eu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Jo(t);if(t.$$typeof===Y)return;if(t.$$typeof===St)return Cn(t)}throw Error(r(438,String(t)))}function nh(t){var n=null,a=ve.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=ve.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Mu(),ve.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=ue;return n.index++,a}function _a(t,n){return typeof n=="function"?n(t):n}function Tu(t){var n=cn();return ih(n,We,t)}function ih(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var u=t.baseQueue,f=s.pending;if(f!==null){if(u!==null){var v=u.next;u.next=f.next,f.next=v}n.baseQueue=u=f,s.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var E=v=null,F=null,et=n,ht=!1;do{var bt=et.lane&-536870913;if(bt!==et.lane?(Ce&bt)===bt:(ga&bt)===bt){var J=et.revertLane;if(J===0)F!==null&&(F=F.next={lane:0,revertLane:0,gesture:null,action:et.action,hasEagerState:et.hasEagerState,eagerState:et.eagerState,next:null}),bt===Nr&&(ht=!0);else if((ga&J)===J){et=et.next,J===Nr&&(ht=!0);continue}else bt={lane:0,revertLane:et.revertLane,gesture:null,action:et.action,hasEagerState:et.hasEagerState,eagerState:et.eagerState,next:null},F===null?(E=F=bt,v=f):F=F.next=bt,ve.lanes|=J,Ka|=J;bt=et.action,Ir&&a(f,bt),f=et.hasEagerState?et.eagerState:a(f,bt)}else J={lane:bt,revertLane:et.revertLane,gesture:et.gesture,action:et.action,hasEagerState:et.hasEagerState,eagerState:et.eagerState,next:null},F===null?(E=F=J,v=f):F=F.next=J,ve.lanes|=bt,Ka|=bt;et=et.next}while(et!==null&&et!==n);if(F===null?v=f:F.next=E,!ii(f,t.memoizedState)&&(pn=!0,ht&&(a=Ms,a!==null)))throw a;t.memoizedState=f,t.baseState=v,t.baseQueue=F,s.lastRenderedState=f}return u===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function ah(t){var n=cn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var v=u=u.next;do f=t(f,v.action),v=v.next;while(v!==u);ii(f,n.memoizedState)||(pn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,s]}function Og(t,n,a){var s=ve,u=cn(),f=Ee;if(f){if(a===void 0)throw Error(r(407));a=a()}else a=n();var v=!ii((We||u).memoizedState,a);if(v&&(u.memoizedState=a,pn=!0),u=u.queue,oh(Ig.bind(null,s,u,t),[t]),t=u.getSnapshot!==n||v||dn!==null&&(dn.memoizedState.tag&1)!==0,Rs(t?9:8,{destroy:void 0},Pg.bind(null,s,u,a,n),null),t){if(s.flags|=2048,Ze===null)throw Error(r(349));f||(ga&127)!==0||zg(s,n,a)}return a}function zg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=ve.updateQueue,n===null?(n=Mu(),ve.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Pg(t,n,a,s){n.value=a,n.getSnapshot=s,Bg(n)&&Fg(t)}function Ig(t,n,a){return a(function(){Bg(n)&&Fg(t)})}function Bg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ii(t,a)}catch{return!0}}function Fg(t){var n=Ar(t,2);n!==null&&Jn(n,t,2)}function rh(t){var n=kn();if(typeof t=="function"){var a=t;if(t=a(),Ir){vn(!0);try{a()}finally{vn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_a,lastRenderedState:t},n}function Hg(t,n,a,s){return t.baseState=a,ih(t,We,typeof s=="function"?s:_a)}function Dy(t,n,a,s,u){if(Ru(t))throw Error(r(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(v){f.listeners.push(v)}};H.T!==null?a(!0):f.isTransition=!1,s(f),a=n.pending,a===null?(f.next=n.pending=f,Gg(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Gg(t,n){var a=n.action,s=n.payload,u=t.state;if(n.isTransition){var f=H.T,v={};v.types=f!==null?f.types:null,H.T=v;try{var E=a(u,s),F=H.S;F!==null&&F(v,E),Vg(t,n,E)}catch(et){sh(t,n,et)}finally{f!==null&&v.types!==null&&(f.types=v.types),H.T=f}}else try{f=a(u,s),Vg(t,n,f)}catch(et){sh(t,n,et)}}function Vg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){kg(t,n,s)},function(s){return sh(t,n,s)}):kg(t,n,a)}function kg(t,n,a){n.status="fulfilled",n.value=a,Xg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Gg(t,a)))}function sh(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,Xg(n),n=n.next;while(n!==s)}t.action=null}function Xg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function qg(t,n){return n}function Yg(t,n){if(Ee){var a=Ze.formState;if(a!==null){t:{var s=ve;if(Ee){if(Qe){e:{for(var u=Qe,f=Si;u.nodeType!==8;){if(!f){u=null;break e}if(u=Mi(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Qe=Mi(u.nextSibling),s=u.data==="F!";break t}}Ba(s)}s=!1}s&&(n=a[0])}}return a=kn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:qg,lastRenderedState:n},a.queue=s,a=f0.bind(null,ve,s),s.dispatch=a,s=rh(!1),f=hh.bind(null,ve,!1,s.queue),s=kn(),u={state:n,dispatch:null,action:t,pending:null},s.queue=u,a=Dy.bind(null,ve,u,f,a),u.dispatch=a,s.memoizedState=t,[n,a,!1]}function Wg(t){var n=cn();return jg(n,We,t)}function jg(t,n,a){if(n=ih(t,n,qg)[0],t=Tu(_a)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Jo(n)}catch(v){throw v===Es?pu:v}else s=n;n=cn();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(ve.flags|=2048,Rs(9,{destroy:void 0},Uy.bind(null,u,a),null)),[s,f,t]}function Uy(t,n){t.action=n}function Zg(t){var n=cn(),a=We;if(a!==null)return jg(n,a,t);cn(),n=n.memoizedState,a=cn();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function Rs(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=ve.updateQueue,n===null&&(n=Mu(),ve.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function Kg(){return cn().memoizedState}function bu(t,n,a,s){var u=kn();ve.flags|=t,u.memoizedState=Rs(1|n,{destroy:void 0},a,s===void 0?null:s)}function Au(t,n,a,s){var u=cn();s=s===void 0?null:s;var f=u.memoizedState.inst;We!==null&&s!==null&&Qf(s,We.memoizedState.deps)?u.memoizedState=Rs(n,f,a,s):(ve.flags|=t,u.memoizedState=Rs(1|n,f,a,s))}function Qg(t,n){bu(8390656,8,t,n)}function oh(t,n){Au(2048,8,t,n)}function Ny(t){ve.flags|=4;var n=ve.updateQueue;if(n===null)n=Mu(),ve.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Jg(t){var n=cn().memoizedState;return Ny({ref:n,nextImpl:t}),function(){if((Fe&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function $g(t,n){return Au(4,2,t,n)}function t0(t,n){return Au(4,4,t,n)}function e0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function n0(t,n,a){a=a!=null?a.concat([t]):null,Au(4,4,e0.bind(null,n,t),a)}function lh(){}function i0(t,n){var a=cn();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Qf(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function a0(t,n){var a=cn();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Qf(n,s[1]))return s[0];if(s=t(),Ir){vn(!0);try{t()}finally{vn(!1)}}return a.memoizedState=[s,n],s}function uh(t,n,a){return a===void 0||(ga&1073741824)!==0&&(Ce&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=p_(),ve.lanes|=t,Ka|=t,a)}function r0(t,n,a,s){return ii(a,n)?a:Xa.current!==null?(t=uh(t,a,s),ii(t,n)||(pn=!0),t):(ga&106)===0||(ga&1073741824)!==0&&(Ce&261930)===0?(pn=!0,t.memoizedState=a):(t=p_(),ve.lanes|=t,Ka|=t,n)}function s0(t,n,a,s,u){var f=$.p;$.p=f!==0&&8>f?f:8;var v=H.T,E={};E.types=v!==null?v.types:null,H.T=E,hh(t,!1,n,a);try{var F=u(),et=H.S;if(et!==null&&et(E,F),F!==null&&typeof F=="object"&&typeof F.then=="function"){var ht=Ry(F,s);$o(t,n,ht,li(t))}else $o(t,n,s,li(t))}catch(bt){$o(t,n,{then:function(){},status:"rejected",reason:bt},li())}finally{$.p=f,v!==null&&E.types!==null&&(v.types=E.types),H.T=v}}function Ly(){}function ch(t,n,a,s){if(t.tag!==5)throw Error(r(476));var u=o0(t).queue;s0(t,u,n,C,a===null?Ly:function(){return l0(t),a(s)})}function o0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:C,baseState:C,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_a,lastRenderedState:C},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_a,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function l0(t){var n=o0(t);n.next===null&&(n=t.alternate.memoizedState),$o(t,n.next.queue,{},li())}function fh(){return Cn(Ys)}function u0(){return cn().memoizedState}function c0(){return cn().memoizedState}function Oy(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=li();t=Va(a);var s=ka(n,t,a);s!==null&&(Jn(s,n,a),Wo(s,n,a)),n={cache:Ff()},t.payload=n;return}n=n.return}}function zy(t,n,a){var s=li();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Ru(t)?h0(n,a):(a=Df(t,n,a,s),a!==null&&(Jn(a,t,s),d0(a,n,s)))}function f0(t,n,a){var s=li();$o(t,n,a,s)}function $o(t,n,a,s){var u={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Ru(t))h0(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var v=n.lastRenderedState,E=f(v,a);if(u.hasEagerState=!0,u.eagerState=E,ii(E,v))return au(t,n,u,0),Ze===null&&iu(),!1}catch{}finally{}if(a=Df(t,n,u,s),a!==null)return Jn(a,t,s),d0(a,n,s),!0}return!1}function hh(t,n,a,s){if(s={lane:2,revertLane:nd(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},Ru(t)){if(n)throw Error(r(479))}else n=Df(t,a,s,2),n!==null&&Jn(n,t,2)}function Ru(t){var n=t.alternate;return t===ve||n!==null&&n===ve}function h0(t,n){bs=Su=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function d0(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,nt(t,a)}}var Cu={readContext:Cn,use:Eu,useCallback:on,useContext:on,useEffect:on,useImperativeHandle:on,useLayoutEffect:on,useInsertionEffect:on,useMemo:on,useReducer:on,useRef:on,useState:on,useDebugValue:on,useDeferredValue:on,useTransition:on,useSyncExternalStore:on,useId:on,useHostTransitionStatus:on,useFormState:on,useActionState:on,useOptimistic:on,useMemoCache:on,useCacheRefresh:on,useEffectEvent:on},p0={readContext:Cn,use:Eu,useCallback:function(t,n){return kn().memoizedState=[t,n===void 0?null:n],t},useContext:Cn,useEffect:Qg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,bu(4194308,4,e0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return bu(4194308,4,t,n)},useInsertionEffect:function(t,n){bu(4,2,t,n)},useMemo:function(t,n){var a=kn();n=n===void 0?null:n;var s=t();if(Ir){vn(!0);try{t()}finally{vn(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=kn();if(a!==void 0){var u=a(n);if(Ir){vn(!0);try{a(n)}finally{vn(!1)}}}else u=n;return s.memoizedState=s.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},s.queue=t,t=t.dispatch=zy.bind(null,ve,t),[s.memoizedState,t]},useRef:function(t){var n=kn();return t={current:t},n.memoizedState=t},useState:function(t){t=rh(t);var n=t.queue,a=f0.bind(null,ve,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:lh,useDeferredValue:function(t,n){var a=kn();return uh(a,t,n)},useTransition:function(){var t=rh(!1);return t=s0.bind(null,ve,t.queue,!0,!1),kn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=ve,u=kn();if(Ee){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Ze===null)throw Error(r(349));(Ce&127)!==0||zg(s,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,Qg(Ig.bind(null,s,f,t),[t]),s.flags|=2048,Rs(9,{destroy:void 0},Pg.bind(null,s,f,a,n),null),a},useId:function(){var t=kn(),n=Ze.identifierPrefix;if(Ee){var a=Xi,s=ki;a=(s&~(1<<32-On(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=yu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=Cy++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:fh,useFormState:Yg,useActionState:Yg,useOptimistic:function(t){var n=kn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=hh.bind(null,ve,!0,a),a.dispatch=n,[t,n]},useMemoCache:nh,useCacheRefresh:function(){return kn().memoizedState=Oy.bind(null,ve)},useEffectEvent:function(t){var n=kn(),a={impl:t};return n.memoizedState=a,function(){if((Fe&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},m0={readContext:Cn,use:Eu,useCallback:i0,useContext:Cn,useEffect:oh,useImperativeHandle:n0,useInsertionEffect:$g,useLayoutEffect:t0,useMemo:a0,useReducer:Tu,useRef:Kg,useState:function(){return Tu(_a)},useDebugValue:lh,useDeferredValue:function(t,n){var a=cn();return r0(a,We.memoizedState,t,n)},useTransition:function(){var t=Tu(_a)[0],n=cn().memoizedState;return[typeof t=="boolean"?t:Jo(t),n]},useSyncExternalStore:Og,useId:u0,useHostTransitionStatus:fh,useFormState:Wg,useActionState:Wg,useOptimistic:function(t,n){var a=cn();return Hg(a,We,t,n)},useMemoCache:nh,useCacheRefresh:c0,useEffectEvent:Jg},Py={readContext:Cn,use:Eu,useCallback:i0,useContext:Cn,useEffect:oh,useImperativeHandle:n0,useInsertionEffect:$g,useLayoutEffect:t0,useMemo:a0,useReducer:ah,useRef:Kg,useState:function(){return ah(_a)},useDebugValue:lh,useDeferredValue:function(t,n){var a=cn();return We===null?uh(a,t,n):r0(a,We.memoizedState,t,n)},useTransition:function(){var t=ah(_a)[0],n=cn().memoizedState;return[typeof t=="boolean"?t:Jo(t),n]},useSyncExternalStore:Og,useId:u0,useHostTransitionStatus:fh,useFormState:Zg,useActionState:Zg,useOptimistic:function(t,n){var a=cn();return We!==null?Hg(a,We,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:nh,useCacheRefresh:c0,useEffectEvent:Jg};function dh(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:P({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var ph={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=li(),u=Va(s);u.payload=n,a!=null&&(u.callback=a),n=ka(t,u,s),n!==null&&(Jn(n,t,s),Wo(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=li(),u=Va(s);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=ka(t,u,s),n!==null&&(Jn(n,t,s),Wo(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=li(),s=Va(a);s.tag=2,n!=null&&(s.callback=n),n=ka(t,s,a),n!==null&&(Jn(n,t,a),Wo(n,t,a))}};function g0(t,n,a,s,u,f,v){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,f,v):n.prototype&&n.prototype.isPureReactComponent?!Fo(a,s)||!Fo(u,f):!0}function _0(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&ph.enqueueReplaceState(n,n.state,null)}function Br(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=P({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function v0(t){nu(t)}function x0(t){console.error(t)}function S0(t){nu(t)}function wu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function y0(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function mh(t,n,a){return a=Va(a),a.tag=3,a.payload={element:null},a.callback=function(){wu(t,n)},a}function M0(t){return t=Va(t),t.tag=3,t}function E0(t,n,a,s){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=s.value;t.payload=function(){return u(f)},t.callback=function(){y0(n,a,s)}}var v=a.stateNode;v!==null&&typeof v.componentDidCatch=="function"&&(t.callback=function(){y0(n,a,s),typeof u!="function"&&(Qa===null?Qa=new Set([this]):Qa.add(this));var E=s.stack;this.componentDidCatch(s.value,{componentStack:E!==null?E:""})})}function Iy(t,n,a,s,u){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Dr(n,a,u,!0),a=wn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Pn===null?Ku():a.alternate===null&&ln===0&&(ln=3),a.flags&=-257,a.flags|=65536,a.lanes=u,s===mu?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),$h(t,s,u)),!1;case 22:return a.flags|=65536,s===mu?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),$h(t,s,u)),!1}throw Error(r(435,a.tag))}return $h(t,s,u),Ku(),!1}if(Ee)return n=wn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,s!==zf&&(t=Error(r(422),{cause:s}),Vo(_i(t,a)))):(s!==zf&&(n=Error(r(423),{cause:s}),Vo(_i(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,s=_i(s,a),u=mh(t.stateNode,s,u),qf(t,u),ln!==4&&(ln=2)),!1;var f=Error(r(520),{cause:s});if(f=_i(f,a),ol===null?ol=[f]:ol.push(f),ln!==4&&(ln=2),n===null)return!0;s=_i(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=mh(a.stateNode,s,t),qf(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Qa===null||!Qa.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=M0(u),E0(u,t,a,s),qf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var gh=Error(r(461)),pn=!1;function Sn(t,n,a,s){n.child=t===null?Rg(n,null,a,s):Pr(n,t.child,a,s)}function T0(t,n,a,s,u){a=a.render;var f=n.ref;if("ref"in s){var v={};for(var E in s)E!=="ref"&&(v[E]=s[E])}else v=s;return Ur(n),s=Jf(t,n,a,v,f,u),E=$f(),t!==null&&!pn?(th(t,n,u),va(t,n,u)):(Ee&&E&&lu(n),n.flags|=1,Sn(t,n,s,u),n.child)}function b0(t,n,a,s,u){if(t===null){var f=a.type;return typeof f=="function"&&!Uf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,A0(t,n,f,s,u)):(t=su(a.type,null,s,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!Th(t,u)){var v=f.memoizedProps;if(a=a.compare,a=a!==null?a:Fo,a(v,s)&&t.ref===n.ref)return va(t,n,u)}return n.flags|=1,t=ha(f,s),t.ref=n.ref,t.return=n,n.child=t}function A0(t,n,a,s,u){if(t!==null){var f=t.memoizedProps;if(Fo(f,s)&&t.ref===n.ref)if(pn=!1,n.pendingProps=s=f,Th(t,u))(t.flags&131072)!==0&&(pn=!0);else return n.lanes=t.lanes,va(t,n,u)}return _h(t,n,a,s,u)}function R0(t,n,a,s){var u=s.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(s=n.child=t.child,u=0;s!==null;)u=u|s.lanes|s.childLanes,s=s.sibling;s=u&~f}else s=0,n.child=null;return C0(t,n,f,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&du(n,f!==null?f.cachePool:null),f!==null?Dg(n,f):Wf(),Ug(n);else return s=n.lanes=536870912,C0(t,n,f!==null?f.baseLanes|a:a,a,s)}else f!==null?(du(n,f.cachePool),Dg(n,f),Ya(),n.memoizedState=null):(t!==null&&du(n,null),Wf(),Ya());return Sn(t,n,u,a),n.child}function tl(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function C0(t,n,a,s,u){var f=Gf();return f=f===null?null:{parent:hn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&du(n,null),Wf(),Ug(n),t!==null&&Dr(t,n,s,!0),n.childLanes=u,null}function Du(t,n){return n=Uu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function w0(t,n,a){return Pr(n,t.child,null,a),t=Du(n,n.pendingProps),t.flags|=2,ai(n),n.memoizedState=null,t}function By(t,n,a){var s=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Ee){if(s.mode==="hidden")return t=Du(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},tl(null,t);if(Zf(n),(t=Qe)?(t=ev(t,Si),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Pa!==null?{id:ki,overflow:Xi}:null,retryLane:536870912,hydrationErrors:null},a=hg(t),a.return=n,n.child=a,Tn=n,Qe=null)):t=null,t===null)throw Ba(n);return n.lanes=536870912,null}return Du(n,s)}var f=t.memoizedState;if(f!==null){var v=f.dehydrated;if(Zf(n),u)if(n.flags&256)n.flags&=-257,n=w0(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(pn||Dr(t,n,a,!1),u=(a&t.childLanes)!==0,pn||u){if(Xa.current===null){if(s=Ze,s!==null&&(v=mt(s,a),v!==0&&v!==f.retryLane))throw f.retryLane=v,Ar(t,v),Jn(s,t,v),gh;Ku()}n=w0(t,n,a)}else t=f.treeContext,Qe=Mi(v.nextSibling),Tn=n,Ee=!0,Ia=null,Si=!1,t!==null&&mg(n,t),n=Du(n,s),n.flags|=134221824;return n}return t=ha(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Cs(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function _h(t,n,a,s,u){return Ur(n),a=Jf(t,n,a,s,void 0,u),s=$f(),t!==null&&!pn?(th(t,n,u),va(t,n,u)):(Ee&&s&&lu(n),n.flags|=1,Sn(t,n,a,u),n.child)}function D0(t,n,a,s,u,f){return Ur(n),n.updateQueue=null,a=Lg(n,s,a,u),Ng(t),s=$f(),t!==null&&!pn?(th(t,n,f),va(t,n,f)):(Ee&&s&&lu(n),n.flags|=1,Sn(t,n,a,f),n.child)}function U0(t,n,a,s,u){if(Ur(n),n.stateNode===null){var f=vs,v=a.contextType;typeof v=="object"&&v!==null&&(f=Cn(v)),f=new a(s,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=ph,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=s,f.state=n.memoizedState,f.refs={},kf(n),v=a.contextType,f.context=typeof v=="object"&&v!==null?Cn(v):vs,f.state=n.memoizedState,v=a.getDerivedStateFromProps,typeof v=="function"&&(dh(n,a,v,s),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(v=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),v!==f.state&&ph.enqueueReplaceState(f,f.state,null),Zo(n,s,f,u),jo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){f=n.stateNode;var E=n.memoizedProps,F=Br(a,E);f.props=F;var et=f.context,ht=a.contextType;v=vs,typeof ht=="object"&&ht!==null&&(v=Cn(ht));var bt=a.getDerivedStateFromProps;ht=typeof bt=="function"||typeof f.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,ht||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(E||et!==v)&&_0(n,f,s,v),Ga=!1;var J=n.memoizedState;f.state=J,Zo(n,s,f,u),jo(),et=n.memoizedState,E||J!==et||Ga?(typeof bt=="function"&&(dh(n,a,bt,s),et=n.memoizedState),(F=Ga||g0(n,a,F,s,J,et,v))?(ht||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=et),f.props=s,f.state=et,f.context=v,s=F):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{f=n.stateNode,Xf(t,n),v=n.memoizedProps,ht=Br(a,v),f.props=ht,bt=n.pendingProps,J=f.context,et=a.contextType,F=vs,typeof et=="object"&&et!==null&&(F=Cn(et)),E=a.getDerivedStateFromProps,(et=typeof E=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(v!==bt||J!==F)&&_0(n,f,s,F),Ga=!1,J=n.memoizedState,f.state=J,Zo(n,s,f,u),jo();var lt=n.memoizedState;v!==bt||J!==lt||Ga||t!==null&&t.dependencies!==null&&fu(t.dependencies)?(typeof E=="function"&&(dh(n,a,E,s),lt=n.memoizedState),(ht=Ga||g0(n,a,ht,s,J,lt,F)||t!==null&&t.dependencies!==null&&fu(t.dependencies))?(et||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(s,lt,F),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(s,lt,F)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&J===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&J===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=lt),f.props=s,f.state=lt,f.context=F,s=ht):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&J===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&J===t.memoizedState||(n.flags|=1024),s=!1)}return f=s,Cs(t,n),s=(n.flags&128)!==0,f||s?(f=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&s?(n.child=Pr(n,t.child,null,u),n.child=Pr(n,null,a,u)):Sn(t,n,a,u),n.memoizedState=f.state,t=n.child):t=va(t,n,u),t}function N0(t,n,a,s){return Cr(),n.flags|=256,Sn(t,n,a,s),n.child}var vh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function xh(t){return{baseLanes:t,cachePool:yg()}}function Sh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=oi),t}function L0(t,n,a){var s=n.pendingProps,u=!1,f=(n.flags&128)!==0,v;if((v=f)||(v=t!==null&&t.memoizedState===null?!1:(Dn.current&2)!==0),v&&(u=!0,n.flags&=-129),v=(n.flags&32)!==0,n.flags&=-33,t===null){if(Ee){if(u?qa(n):Ya(),(t=Qe)?(t=ev(t,Si),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Pa!==null?{id:ki,overflow:Xi}:null,retryLane:536870912,hydrationErrors:null},a=hg(t),a.return=n,n.child=a,Tn=n,Qe=null)):t=null,t===null)throw Ba(n);return xd(t)?n.lanes=32:n.lanes=536870912,null}return f=s.children,s=s.fallback,u?(Ya(),u=n.mode,f=Uu({mode:"hidden",children:f},u),s=Rr(s,u,a,null),f.return=n,s.return=n,f.sibling=s,n.child=f,s=n.child,s.memoizedState=xh(a),s.childLanes=Sh(t,v,a),n.memoizedState=vh,tl(null,s)):(qa(n),yh(n,f))}var E=t.memoizedState;if(E!==null){var F=E.dehydrated;if(F!==null)return Fy(t,n,f,v,s,F,E,a)}return u?(Ya(),u=s.fallback,f=n.mode,E=t.child,F=E.sibling,s=ha(E,{mode:"hidden",children:s.children}),s.subtreeFlags=E.subtreeFlags&1206910976,F!==null?u=ha(F,u):(u=Rr(u,f,a,null),u.flags|=2),u.return=n,s.return=n,s.sibling=u,n.child=s,tl(null,s),s=n.child,u=t.child.memoizedState,u===null?u=xh(a):(f=u.cachePool,f!==null?(E=hn._currentValue,f=f.parent!==E?{parent:E,pool:E}:f):f=yg(),u={baseLanes:u.baseLanes|a,cachePool:f}),s.memoizedState=u,s.childLanes=Sh(t,v,a),n.memoizedState=vh,tl(t.child,s)):(qa(n),a=t.child,t=a.sibling,a=ha(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(v=n.deletions,v===null?(n.deletions=[t],n.flags|=16):v.push(t)),n.child=a,n.memoizedState=null,a)}function yh(t,n){return n=Uu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Uu(t,n){return t=jn(22,t,null,n),t.lanes=0,t}function Nu(t,n,a){return Pr(n,t.child,null,a),t=yh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Fy(t,n,a,s,u,f,v,E){if(a)return n.flags&256?(qa(n),n.flags&=-257,Nu(t,n,E)):n.memoizedState!==null?(Ya(),n.child=t.child,n.flags|=128,null):(Ya(),f=u.fallback,v=n.mode,u=Uu({mode:"visible",children:u.children},v),f=Rr(f,v,E,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,Pr(n,t.child,null,E),u=n.child,u.memoizedState=xh(E),u.childLanes=Sh(t,s,E),n.memoizedState=vh,tl(null,u));if(qa(n),xd(f)){if(s=f.nextSibling&&f.nextSibling.dataset,s)var F=s.dgst;return s=F,s!==""&&(u=Error(r(419)),u.stack="",u.digest=s,Vo({value:u,source:null,stack:null})),Nu(t,n,E)}if(pn||Dr(t,n,E,!1),s=(E&t.childLanes)!==0,pn||s){if(Xa.current!==null)return Nu(t,n,E);if(s=Ze,s!==null&&(u=mt(s,E),u!==0&&u!==v.retryLane))throw v.retryLane=u,Ar(t,u),Jn(s,t,u),gh;return vd(f)||Ku(),Nu(t,n,E)}return vd(f)?(n.flags|=192,n.child=t.child,null):(t=v.treeContext,Qe=Mi(f.nextSibling),Tn=n,Ee=!0,Ia=null,Si=!1,t!==null&&mg(n,t),n=yh(n,u.children),n.flags|=134221824,n)}function O0(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),cu(t.return,n,a)}function z0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&xu(a)===null&&(n=t),t=t.sibling}return n}function Lu(t,n,a,s,u,f){var v=t.memoizedState;v===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:u,treeForkCount:f}:(v.isBackwards=n,v.rendering=null,v.renderingStartTime=0,v.last=s,v.tail=a,v.tailMode=u,v.treeForkCount=f)}function Mh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Eh(t,n,a){var s=n.pendingProps,u=s.revealOrder,f=s.tail;s=s.children;var v=Dn.current;if(n.flags&128)return Ko(n,v),null;var E=(v&2)!==0;if(E?(v=v&1|2,n.flags|=128):v&=1,Ko(n,v),u==="backwards"&&t!==null?(Mh(t),Sn(t,n,s,a),Mh(t)):Sn(t,n,s,a),s=Ee?Go:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&O0(t,a,n);else if(t.tag===19)O0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=z0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,Mh(n)),Lu(n,!0,u,null,f,s);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&xu(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}Lu(n,!0,a,null,f,s);break;case"together":Lu(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=z0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Lu(n,!1,u,a,f,s)}return n.child}function P0(t,n,a){var s=n.pendingProps;return Fa(n,n.type,s.value),Sn(t,n,s.children,a),n.child}function va(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Ka|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Dr(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=ha(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ha(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Th(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&fu(t)))}function Hy(t,n,a){switch(n.tag){case 3:z(n,n.stateNode.containerInfo),Fa(n,hn,t.memoizedState.cache),Cr();break;case 27:case 5:ot(n);break;case 4:z(n,n.stateNode.containerInfo);break;case 10:Fa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Zf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return qa(n),n.flags|=128,null;s=Dr(t,n,a,!1);var u=n.child.childLanes;return s||(a&u)!==0?L0(t,n,a):(qa(n),t=va(t,n,a),t!==null?t.sibling:null)}qa(n);break;case 19:if(n.flags&128)return Eh(t,n,a);if(u=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Dr(t,n,a,!1),s=(a&n.childLanes)!==0),u){if(s)return Eh(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Ko(n,Dn.current),s)break;return null;case 22:return n.lanes=0,R0(t,n,a,n.pendingProps);case 24:Fa(n,hn,t.memoizedState.cache)}return va(t,n,a)}function I0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)pn=!0;else{if(!Th(t,a)&&(n.flags&128)===0)return pn=!1,Hy(t,n,a);pn=(t.flags&131072)!==0}else pn=!1,Ee&&(n.flags&1048576)!==0&&pg(n,Go,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Or(n.elementType),n.type=t,typeof t=="function")Uf(t)?(s=Br(t,s),n.tag=1,n=U0(null,n,t,s,a)):(n.tag=0,n=_h(null,n,t,s,a));else{if(t!=null){var u=t.$$typeof;if(u===Q){n.tag=11,n=T0(null,n,t,s,a);break t}else if(u===dt){n.tag=14,n=b0(null,n,t,s,a);break t}else if(u===St){n.tag=10,n.type=t,n=P0(null,n,a);break t}}throw n=k(t)||t,Error(r(306,n,""))}}return n;case 0:return _h(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,u=Br(s,n.pendingProps),U0(t,n,s,u,a);case 3:t:{if(z(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var f=n.memoizedState;u=f.element,Xf(t,n),Zo(n,s,null,a);var v=n.memoizedState;if(s=v.cache,Fa(n,hn,s),s!==f.cache&&Bf(n,[hn],a,!0),jo(),s=v.element,f.isDehydrated)if(f={element:s,isDehydrated:!1,cache:v.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=N0(t,n,s,a);break t}else if(s!==u){u=_i(Error(r(424)),n),Vo(u),n=N0(t,n,s,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Qe=Mi(t.firstChild),Tn=n,Ee=!0,Ia=null,Si=!0,a=Rg(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Cr(),s===u){n=va(t,n,a);break t}Sn(t,n,s,a)}n=n.child}return n;case 26:return Cs(t,n),t===null?(a=lv(n.type,null,n.pendingProps,null))?n.memoizedState=a:Ee||(n.stateNode=G_(n.type,n.pendingProps,oe.current,n)):n.memoizedState=lv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return ot(n),t===null&&Ee&&(s=n.stateNode=av(n.type,n.pendingProps,oe.current),Tn=n,Si=!0,u=Qe,tr(n.type)?(Sd=u,Qe=Mi(s.firstChild)):Qe=u),Sn(t,n,n.pendingProps.children,a),Cs(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Ee&&((u=s=Qe)&&(s=OM(s,n.type,n.pendingProps,Si),s!==null?(n.stateNode=s,Tn=n,Qe=Mi(s.firstChild),Si=!1,u=!0):u=!1),u||Ba(n)),ot(n),u=n.type,f=n.pendingProps,v=t!==null?t.memoizedProps:null,s=f.children,fd(u,f)?s=null:v!==null&&fd(u,v)&&(n.flags|=32),n.memoizedState!==null&&(u=Jf(t,n,wy,null,null,a),Ys._currentValue=u),Cs(t,n),Sn(t,n,s,a),n.child;case 6:return t===null&&Ee&&((t=a=Qe)&&(a=zM(a,n.pendingProps,Si),a!==null?(n.stateNode=a,Tn=n,Qe=null,t=!0):t=!1),t||Ba(n)),null;case 13:return L0(t,n,a);case 4:return z(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Pr(n,null,s,a):Sn(t,n,s,a),n.child;case 11:return T0(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,Cs(t,n),Sn(t,n,s,a),n.child;case 8:return Sn(t,n,n.pendingProps.children,a),n.child;case 12:return Sn(t,n,n.pendingProps.children,a),n.child;case 10:return P0(t,n,a);case 9:return u=n.type._context,s=n.pendingProps.children,Ur(n),u=Cn(u),s=s(u),n.flags|=1,Sn(t,n,s,a),n.child;case 14:return b0(t,n,n.type,n.pendingProps,a);case 15:return A0(t,n,n.type,n.pendingProps,a);case 19:return Eh(t,n,a);case 31:return By(t,n,a);case 22:return R0(t,n,a,n.pendingProps);case 24:return Ur(n),s=Cn(hn),t===null?(u=Gf(),u===null&&(u=Ze,f=Ff(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:s,cache:u},kf(n),Fa(n,hn,u)):((t.lanes&a)!==0&&(Xf(t,n),Zo(n,null,null,a),jo()),u=t.memoizedState,f=n.memoizedState,u.parent!==s?(u={parent:s,cache:s},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Fa(n,hn,s)):(s=f.cache,Fa(n,hn,s),s!==u.cache&&Bf(n,[hn],a,!0))),Sn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:Ee&&lu(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:Cs(t,n),Sn(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function xa(t){t.flags|=4}function bh(t,n,a,s,u){var f;if((f=(t.mode&32)!==0)&&(f=a===null?hv(n,s):hv(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(v_())t.flags|=8192;else throw zr=mu,Vf}else t.flags&=-16777217}function B0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!dv(n))if(v_())t.flags|=8192;else throw zr=mu,Vf}function Ou(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Yl():536870912,t.lanes|=n,Ls|=n)}function el(t,n){if(!Ee)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Je(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags&1206910976,s|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags,s|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function Gy(t,n,a){var s=n.pendingProps;switch(Of(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(n),null;case 1:return Je(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),ma(hn),b(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(ys(n)?xa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Pf())),Je(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(xa(n),f!==null?(Je(n),B0(n,f)):(Je(n),bh(n,u,null,s,a))):f?f!==t.memoizedState?(xa(n),Je(n),B0(n,f)):(Je(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&xa(n),Je(n),bh(n,u,t,s,a)),null;case 27:if(yt(n),a=oe.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&xa(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Je(n),n.subtreeFlags&=-33554433,null}t=Ct.current,ys(n)?gg(n):(t=av(u,s,a),n.stateNode=t,xa(n))}return Je(n),n.subtreeFlags&=-33554433,null;case 5:if(yt(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&xa(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Je(n),n.subtreeFlags&=-33554433,null}if(f=Ct.current,ys(n))gg(n);else{var v=hl(oe.current);switch(f){case 1:f=v.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=v.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=v.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof s.is=="string"?v.createElement("select",{is:s.is}):v.createElement("select"),s.multiple?f.multiple=!0:s.size&&(f.size=s.size);break;default:f=typeof s.is=="string"?v.createElement(u,{is:s.is}):v.createElement(u)}}f[Bt]=n,f[Qt]=s;t:for(v=n.child;v!==null;){if(v.tag===5||v.tag===6)f.appendChild(v.stateNode);else if(v.tag!==4&&v.tag!==27&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===n)break t;for(;v.sibling===null;){if(v.return===null||v.return===n)break t;v=v.return}v.sibling.return=v.return,v=v.sibling}n.stateNode=f;t:switch(Nn(f,u,s),u){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&xa(n)}}return Je(n),n.subtreeFlags&=-33554433,bh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&xa(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=oe.current,ys(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,u=Tn,u!==null)switch(u.tag){case 27:case 5:s=u.memoizedProps}t[Bt]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||I_(t.nodeValue,a)),t||Ba(n,!0)}else t=hl(t).createTextNode(s),t[Bt]=n,n.stateNode=t}return Je(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=ys(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Bt]=n}else Cr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),t=!1}else a=Pf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ai(n),n):(ai(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Je(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=ys(n),s!==null&&s.dehydrated!==null){if(t===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[Bt]=n}else Cr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),u=!1}else u=Pf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ai(n),n):(ai(n),null)}return ai(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,u=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(u=s.alternate.memoizedState.cachePool.pool),f=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(f=s.memoizedState.cachePool.pool),f!==u&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Ou(n,n.updateQueue),Je(n),null);case 4:return b(),t===null&&sd(n.stateNode.containerInfo),n.flags|=67108864,Je(n),null;case 10:return ma(n.type),Je(n),null;case 19:if(Kf(n),s=n.memoizedState,s===null)return Je(n),null;if(u=(n.flags&128)!==0,f=s.rendering,f===null)if(u)el(s,!1);else{if(ln!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=xu(t),f!==null){for(n.flags|=128,el(s,!1),t=f.updateQueue,n.updateQueue=t,Ou(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)fg(a,t),a=a.sibling;return Ko(n,Dn.current&1|2),Ee&&da(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&K()>Yu&&(n.flags|=128,u=!0,el(s,!1),n.lanes=4194304)}else{if(!u)if(t=xu(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Ou(n,t),el(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!f.alternate&&!Ee)return Je(n),null}else 2*K()-s.renderingStartTime>Yu&&a!==536870912&&(n.flags|=128,u=!0,el(s,!1),n.lanes=4194304);s.isBackwards?(f.sibling=n.child,n.child=f):(t=s.last,t!==null?t.sibling=f:n.child=f,s.last=f)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=K(),t.sibling=null,f=Dn.current,f=u?f&1|2:f&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||Ee?Ko(n,f):(a=f,Mt(wn,n),Mt(Dn,a),Pn===null&&(Pn=n)),Ee&&da(n,s.treeForkCount),t}return Je(n),null;case 22:case 23:return ai(n),jf(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(Je(n),n.subtreeFlags&6&&(n.flags|=8192)):Je(n),a=n.updateQueue,a!==null&&Ou(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&ft(Lr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ma(hn),Je(n),null;case 25:return null;case 30:return n.flags|=33554432,Je(n),null}throw Error(r(156,n.tag))}function Vy(t,n){switch(Of(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ma(hn),b(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return yt(n),null;case 31:if(n.memoizedState!==null){if(ai(n),n.alternate===null)throw Error(r(340));Cr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ai(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Cr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Kf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return b(),null;case 10:return ma(n.type),null;case 22:case 23:return ai(n),jf(),t!==null&&ft(Lr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ma(hn),null;case 25:return null;default:return null}}function F0(t,n){switch(Of(n),n.tag){case 3:ma(hn),b();break;case 26:case 27:case 5:yt(n);break;case 4:b();break;case 31:n.memoizedState!==null&&ai(n);break;case 13:ai(n);break;case 19:Kf(n);break;case 10:ma(n.type);break;case 22:case 23:ai(n),jf(),t!==null&&ft(Lr);break;case 24:ma(hn)}}function nl(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var u=s.next;a=u;do{if((a.tag&t)===t){s=void 0;var f=a.create,v=a.inst;s=f(),v.destroy=s}a=a.next}while(a!==u)}}catch(E){ke(n,n.return,E)}}function Wa(t,n,a){try{var s=n.updateQueue,u=s!==null?s.lastEffect:null;if(u!==null){var f=u.next;s=f;do{if((s.tag&t)===t){var v=s.inst,E=v.destroy;if(E!==void 0){v.destroy=void 0,u=n;var F=a,et=E;try{et()}catch(ht){ke(u,F,ht)}}}s=s.next}while(s!==f)}}catch(ht){ke(n,n.return,ht)}}function H0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{wg(n,a)}catch(s){ke(t,t.return,s)}}}function G0(t,n,a){a.props=Br(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){ke(t,n,s)}}function qi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var u=t.stateNode,f=ca(t.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=j_(f)),s=u.ref;break;case 7:if(t.stateNode===null){var v=new ui(t);m(t.child,!1,NM,v,void 0,void 0),t.stateNode=v}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(E){ke(t,n,E)}}function Un(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(u){ke(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){ke(t,n,u)}else a.current=null}function zu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)tv(t.stateNode,n[a])}function V0(t){for(var n=t.return;n!==null&&(Rh(n)&&tv(t.stateNode,n.stateNode),!Ah(n));)n=n.return}function il(t){for(var n=t.return;n!==null&&(Rh(n)&&LM(t.stateNode,n.stateNode),!Ah(n));)n=n.return}function Ah(t){return t.tag===5||t.tag===3||t.tag===27}function Rh(t){return t&&t.tag===7&&t.stateNode!==null}function Ch(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(u){ke(t,t.return,u)}}function wh(t,n,a){try{var s=t.stateNode;pM(s,t.type,a,n),s[Qt]=n}catch(u){ke(t,t.return,u)}}function k0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&tr(t.type)||t.tag===4}function Dh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||k0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&tr(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Uh(t,n,a,s){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Vi)),zu(t,s),ze=!0;else if(u!==4&&(u===27&&(zu(t,s),s=null,tr(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Uh(t,n,a,s),t=t.sibling;t!==null;)Uh(t,n,a,s),t=t.sibling}function Pu(t,n,a,s){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),zu(t,s),ze=!0;else if(u!==4&&(u===27&&(zu(t,s),s=null,tr(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Pu(t,n,a,s),t=t.sibling;t!==null;)Pu(t,n,a,s),t=t.sibling}function X0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Nn(n,s,a),n[Bt]=t,n[Qt]=a}catch(f){ke(t,t.return,f)}}var Iu=!1,ri=null;function q0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Iu=!0)}var Yi=null;function Y0(){var t=Yi;return Yi=null,t}var Zn=0;function ws(t,n,a,s,u){return Zn=0,W0(t.child,n,a,s,u)}function W0(t,n,a,s,u){for(var f=!1;t!==null;){if(t.tag===5){var v=t.stateNode;if(s!==null){var E=pd(v);s.push(E),E.view&&(f=!0)}else f||pd(v).view&&(f=!0);Iu=!0,Y_(v,Zn===0?n:n+"_"+Zn,a),Zn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||W0(t.child,n,a,s,u)&&(f=!0));t=t.sibling}return f}function Wi(t,n){for(;t!==null;)t.tag===5?W_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Wi(t.child,n)),t=t.sibling}function Bu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Bu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=fa(n.default,n.share),n!=="none"&&(ws(t,a,n,null,!1)||Wi(t.child,!1))}t=t.sibling}}function Nh(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,u=ca(s,a),f=fa(s.default,a.paired?s.share:s.enter);f!=="none"?ws(t,u,f,null,!1)?(Bu(t),a.paired||n||Is(t,s.onEnter)):Wi(t.child,!1):Bu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Nh(t,n),t=t.sibling;else Bu(t)}function Lh(t){if(ri!==null&&ri.size!==0){var n=ri;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var u=n.get(s);if(u!==void 0){var f=fa(a.default,a.share);if(f!=="none"&&(ws(t,s,f,null,!1)?(f=t.stateNode,u.paired=f,f.paired=u,Is(t,a.onShare)):Wi(t.child,!1)),n.delete(s),n.size===0)break}}}Lh(t)}t=t.sibling}}}function Oh(t){if(t.tag===30){var n=t.memoizedProps,a=ca(n,t.stateNode),s=ri!==null?ri.get(a):void 0,u=fa(n.default,s!==void 0?n.share:n.exit);u!=="none"&&(ws(t,a,u,null,!1)?s!==void 0?(u=t.stateNode,s.paired=u,u.paired=s,ri.delete(a),Is(t,n.onShare)):Is(t,n.onExit):Wi(t.child,!1)),ri!==null&&Lh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Oh(t),t=t.sibling;else ri!==null&&Lh(t)}function j0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=ca(n,t.stateNode);n=fa(n.default,n.update),t.flags&=-5,n!=="none"&&ws(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&j0(t);t=t.sibling}}function zh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Wi(t.child,!1))}zh(t)}t=t.sibling}}function Fu(t){if(t.tag===30)t.stateNode.paired=null,Wi(t.child,!1),zh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Fu(t),t=t.sibling;else zh(t)}function Z0(t){for(t=t.child;t!==null;)t.tag===30?Wi(t.child,!1):(t.subtreeFlags&33554432)!==0&&Z0(t),t=t.sibling}function Ph(t,n,a,s,u,f,v){for(var E=!1;n!==null;){if(n.tag===5){var F=n.stateNode;if(f!==null&&Zn<f.length){var et=f[Zn],ht=pd(F);(et.view||ht.view)&&(E=!0);var bt;if(bt=(t.flags&4)===0)if(ht.clip)bt=!0;else{bt=et.rect;var J=ht.rect;bt=bt.y!==J.y||bt.x!==J.x||bt.height!==J.height||bt.width!==J.width}bt&&(t.flags|=4),ht.abs?ht=!et.abs:(et=et.rect,ht=ht.rect,ht=et.height!==ht.height||et.width!==ht.width),ht&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Y_(F,Zn===0?a:a+"_"+Zn,u),E&&(t.flags&4)!==0||(Yi===null&&(Yi=[]),Yi.push(F,Zn===0?s:s+"_"+Zn,n.memoizedProps)),Zn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&v?t.flags|=n.flags&32:Ph(t,n.child,a,s,u,f,v)&&(E=!0));n=n.sibling}return E}function K0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,u=ca(a,s),f=fa(a.default,a.update),v;v=t.memoizedState,t.memoizedState=null,s=t;var E=t.child;Zn=0,u=Ph(s,E,u,u,f,v,!1),(t.flags&4)!==0&&u&&Is(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&K0(t);t=t.sibling}}var bn=!1,Ge=!1,ji=!1,Ih=!1,Q0=typeof WeakSet=="function"?WeakSet:Set,An=null,Zi=!1,al=!1,Hu=!1,Bh=!1;function ky(t,n,a){if(t=t.containerInfo,ud=Ws,t=eg(t),Tf(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var u=s.getSelection&&s.getSelection();if(u&&u.rangeCount!==0){s=u.anchorNode;var f=u.anchorOffset,v=u.focusNode;u=u.focusOffset;try{s.nodeType,v.nodeType}catch{s=null;break t}var E=0,F=-1,et=-1,ht=0,bt=0,J=t,lt=null;e:for(;;){for(var Ht;J!==s||f!==0&&J.nodeType!==3||(F=E+f),J!==v||u!==0&&J.nodeType!==3||(et=E+u),J.nodeType===3&&(E+=J.nodeValue.length),(Ht=J.firstChild)!==null;)lt=J,J=Ht;for(;;){if(J===t)break e;if(lt===s&&++ht===f&&(F=E),lt===v&&++bt===u&&(et=E),(Ht=J.nextSibling)!==null)break;J=lt,lt=J.parentNode}J=Ht}s=F===-1||et===-1?null:{start:F,end:et}}else s=null}s=s||{start:0,end:0}}else s=null;for(cd={focusedElem:t,selectionRange:s},Ws=!1,a=(a&335544064)===a,An=n,n=a?9270:1024;An!==null;){if(t=An,a&&(s=t.deletions,s!==null))for(f=0;f<s.length;f++)a&&Oh(s[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&q0(t),Gu(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&Oh(s),Gu(a);continue}else if(s!==null&&s.memoizedState!==null){a&&q0(t),Gu(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,An=s):(a&&j0(t),Gu(a))}}ri=null}function Gu(t){for(;An!==null;){var n=An,a=t,s=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&s!==null){a=void 0,u=s.memoizedProps,s=s.memoizedState;var f=n.stateNode;try{var v=Br(n.type,u);a=f.getSnapshotBeforeUpdate(v,s),f.__reactInternalSnapshotBeforeUpdate=a}catch(E){ke(n,n.return,E)}}break;case 3:if((u&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)_d(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":_d(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=ca(s.memoizedProps,s.stateNode),u=n.memoizedProps,u=fa(u.default,u.update),u!=="none"&&ws(s,a,u,s.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,An=s;break}An=n.return}}function J0(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Ki(t,a),s&4&&nl(5,a);break;case 1:if(Ki(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(v){ke(a,a.return,v)}else{var u=Br(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(v){ke(a,a.return,v)}}s&64&&H0(a),s&512&&qi(a,a.return);break;case 3:if(Ki(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{wg(t,n)}catch(v){ke(a,a.return,v)}}break;case 27:n===null&&s&4&&X0(a);case 26:case 5:Ki(t,a),n===null&&s&4&&Ch(a),s&512&&qi(a,a.return);break;case 12:Ki(t,a);break;case 31:Ki(t,a),s&4&&n_(t,a);break;case 13:Ki(t,a),s&4&&i_(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=eM.bind(null,a),PM(t,a))));break;case 22:if(s=a.memoizedState!==null||bn,!s){var f=n!==null&&n.memoizedState!==null||Ge;n=bn,u=Ge,bn=s,(Ge=f)&&!u?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Ni(t,a,s)):Ki(t,a),bn=n,Ge=u}break;case 30:Ki(t,a),s&512&&qi(a,a.return);break;case 7:s&512&&qi(a,a.return);default:Ki(t,a)}}function Fh(t,n){for(t=t.child;t!==null;)$0(t,n),t=t.sibling}function $0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var u=t.stateNode,f=t.memoizedProps.style,v=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=v==null||typeof v=="boolean"?"":(""+v).trim()}}catch(F){ke(t,t.return,F)}Hh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,ze=!0}catch(F){ke(t,t.return,F)}break;case 18:try{var E=t.stateNode;n?q_(E,!0):q_(t.stateNode,!1)}catch(F){ke(t,t.return,F)}break;case 22:case 23:t.memoizedState===null&&Fh(t,n);break;default:Fh(t,n)}}function Hh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:$0(a,s);break t;case 22:a.memoizedState===null&&Hh(a,s);break t;default:Hh(a,s)}}t=t.sibling}}function t_(t){var n=t.alternate;n!==null&&(t.alternate=null,t_(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&re(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var en=null,Kn=!1;function Di(t,n,a){for(a=a.child;a!==null;)e_(t,n,a),a=a.sibling}function e_(t,n,a){if(nn&&typeof nn.onCommitFiberUnmount=="function")try{nn.onCommitFiberUnmount(Re,a)}catch{}switch(a.tag){case 26:Ge||Un(a,n),Di(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ge&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ge||Un(a,n),il(a);var s=en,u=Kn;tr(a.type)&&(en=a.stateNode,Kn=!1),Di(t,n,a),rv(a.stateNode,a.type,a.memoizedProps),en=s,Kn=u;break;case 5:Ge||Un(a,n),il(a);case 6:if(a.tag===6&&il(a),s=en,u=Kn,en=null,Di(t,n,a),en=s,Kn=u,en!==null)if(Kn)try{(en.nodeType===9?en.body:en.nodeName==="HTML"?en.ownerDocument.body:en).removeChild(a.stateNode),ze=!0}catch(f){ke(a,n,f)}else try{en.removeChild(a.stateNode),ze=!0}catch(f){ke(a,n,f)}break;case 18:en!==null&&(Kn?(t=en,X_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),js(t)):X_(en,a.stateNode));break;case 4:s=en,u=Kn,en=a.stateNode.containerInfo,Kn=!0,Di(t,n,a),en=s,Kn=u;break;case 0:case 11:case 14:case 15:Wa(2,a,n),Ge||Wa(4,a,n),Di(t,n,a);break;case 1:Ge||(Un(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&G0(a,n,s)),Di(t,n,a);break;case 21:Di(t,n,a);break;case 22:Ge=(s=Ge)||a.memoizedState!==null,Di(t,n,a),Ge=s;break;case 30:Un(a,n),Di(t,n,a);break;case 7:Ge||Un(a,n),Di(t,n,a);break;default:Di(t,n,a)}}function n_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{js(t)}catch(a){ke(n,n.return,a)}}}function i_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{js(t)}catch(a){ke(n,n.return,a)}}function Xy(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Q0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Q0),n;default:throw Error(r(435,t.tag))}}function Vu(t,n){var a=Xy(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var u=nM.bind(null,t,s);s.then(u,u)}})}function Xn(t,n,a){var s=n.deletions;if(s!==null)for(var u=0;u<s.length;u++){var f=s[u],v=t,E=n,F=E;t:for(;F!==null;){switch(F.tag){case 27:if(tr(F.type)){en=F.stateNode,Kn=!1;break t}break;case 5:en=F.stateNode,Kn=!1;break t;case 3:case 4:en=F.stateNode.containerInfo,Kn=!0;break t}F=F.return}if(en===null)throw Error(r(160));e_(v,E,f),en=null,Kn=!1,v=f.alternate,v!==null&&(v.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)a_(n,t,a),n=n.sibling}var Ui=null;function a_(t,n,a){var s=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var f=0;f<s.length;f++){var v=s[f];v.ref.impl=v.nextImpl}Xn(n,t,a),qn(t),u&4&&(Wa(3,t,t.return),nl(3,t),Wa(5,t,t.return));break;case 1:Xn(n,t,a),qn(t),u&512&&(Ge||s===null||Un(s,s.return)),u&64&&bn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Ui,Xn(n,t,a),qn(t),u&512&&(Ge||s===null||Un(s,s.return)),u&4)if(u=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(bn)t.stateNode=G_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":s=u.getElementsByTagName("title")[0],(!s||s[Ie]||s[Bt]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=u.createElement(n),u.head.insertBefore(s,u.querySelector("head > title"))),Nn(s,n,a),s[Bt]=t,Oe(s),n=s;break t;case"link":if(f=fv("link","href",u).get(n+(a.href||""))){for(v=0;v<f.length;v++)if(s=f[v],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(v,1);break e}}s=u.createElement(n),Nn(s,n,a),u.head.appendChild(s);break;case"meta":if(f=fv("meta","content",u).get(n+(a.content||""))){for(v=0;v<f.length;v++)if(s=f[v],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(v,1);break e}}s=u.createElement(n),Nn(s,n,a),u.head.appendChild(s);break;default:throw Error(r(468,n))}s[Bt]=t,Oe(s),n=s}t.stateNode=n}else bn||Td(f,t.type,t.stateNode);else t.stateNode=cv(f,a,t.memoizedProps);else u!==a?(u===null?(n=s.stateNode,n===null||Ge||n.parentNode.removeChild(n)):u.count--,a===null?bn||Td(f,t.type,t.stateNode):cv(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&wh(t,t.memoizedProps,s.memoizedProps);break;case 27:Xn(n,t,a),qn(t),u&512&&(Ge||s===null||Un(s,s.return)),s!==null&&u&4&&wh(t,t.memoizedProps,s.memoizedProps);break;case 5:if(f=ji,ji=!1,Xn(n,t,a),ji=f,qn(t),u&512&&(Ge||s===null||Un(s,s.return)),t.flags&32){n=t.stateNode;try{fs(n,""),ze=!0}catch(ht){ke(t,t.return,ht)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,wh(t,n,s!==null?s.memoizedProps:n)),u&1024&&(Ih=!0);break;case 6:if(Xn(n,t,a),qn(t),u&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,ze=!0}catch(ht){ke(t,t.return,ht)}}break;case 3:if(ze=!1,ic=null,f=Ui,Ui=dl(n.containerInfo),Xn(n,t,a),Ui=f,qn(t),u&4&&s!==null&&s.memoizedState.isDehydrated)try{js(n.containerInfo)}catch(ht){ke(t,t.return,ht)}Ih&&(Ih=!1,r_(t)),ze=!1;break;case 4:u=ji,ji=bn,s=bm(),f=Ui,Ui=dl(t.stateNode.containerInfo),Xn(n,t,a),qn(t),Ui=f,ze&&al&&(Hu=!0),ze=s,ji=u;break;case 12:Xn(n,t,a),qn(t);break;case 31:Xn(n,t,a),qn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Vu(t,n)));break;case 13:Xn(n,t,a),qn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(qu=K()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Vu(t,n)));break;case 22:f=t.memoizedState!==null,v=s!==null&&s.memoizedState!==null;var E=bn,F=Ge,et=ji;bn=E||f,ji=et||f,Ge=F||v,Xn(n,t,a),Ge=F,ji=et,bn=E,qn(t),u&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||s===null||v||bn||Ge||(n=v||Ge,a=bn,s=Ge,bn=f||bn,Ge=n,ja(t,2),bn=a,Ge=s),!f&&ji||Fh(t,f)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Vu(t,a))));break;case 19:Xn(n,t,a),qn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Vu(t,n)));break;case 30:u&512&&(Ge||s===null||Un(s,s.return)),u=bm(),f=al,v=(a&335544064)===a,E=t.memoizedProps,al=v&&fa(E.default,E.update)!=="none",Xn(n,t,a),qn(t),v&&s!==null&&ze&&(t.flags|=4),al=f,ze=u;break;case 21:break;case 7:u&512&&(Ge||s===null||Un(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:Xn(n,t,a),qn(t)}}function qn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(k0(s)){a=s;break}s=s.return}s=null;for(var u=t.return;u!==null;){if(Rh(u)){var f=u.stateNode;s===null?s=[f]:s.push(f)}if(Ah(u))break;u=u.return}var v=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var E=a.stateNode,F=Dh(t);Pu(t,F,E,v);break;case 5:var et=a.stateNode;a.flags&32&&(fs(et,""),a.flags&=-33);var ht=Dh(t);Pu(t,ht,et,v);break;case 3:case 4:var bt=a.stateNode.containerInfo,J=Dh(t);Uh(t,J,bt,v);break;default:throw Error(r(161))}}catch(lt){ke(t,t.return,lt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function r_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;r_(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Ws=!0,n.reset(),Ws=!1),t=t.sibling}}function Ds(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)s_(n,t),n=n.sibling;else K0(n)}function s_(t,n){var a=t.alternate;if(a===null)Nh(t,!1);else switch(t.tag){case 3:if(Bh=Zi=!1,Y0(),Ds(n,t),!Zi&&!Hu){if(t=Yi,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var u=t[s+1];W_(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Bh=!0}Yi=null;break;case 5:Ds(n,t);break;case 4:s=Zi,Zi=!1,Ds(n,t),Zi&&(Hu=!0),Zi=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Nh(t,!1):Ds(n,t));break;case 30:s=Zi,u=Y0(),Zi=!1,Ds(n,t),Zi&&(t.flags|=4);var f=t.memoizedProps,v=t.stateNode;n=ca(f,v),v=ca(a.memoizedProps,v);var E=fa(f.default,f.update);E==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,Zn=0,n=Ph(t,a,n,v,E,f,!0),Zn!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Is(t,t.memoizedProps.onUpdate),Yi=u):u!==null&&(u.push.apply(u,Yi),Yi=u),Zi=(t.flags&32)!==0?!0:s;break;default:Ds(n,t)}}function Ki(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)J0(t,n.alternate,n),n=n.sibling}function ja(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:Wa(4,a,a.return),ja(a,s);break;case 1:Un(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&G0(a,a.return,u),ja(a,s);break;case 27:(s&2)!==0&&rv(a.stateNode,a.type,a.memoizedProps);case 5:Un(a,a.return),a.tag!==5&&a.tag!==27||il(a),ja(a,s);break;case 6:il(a);break;case 26:Un(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Ge||u.parentNode.removeChild(u),ja(a,s);break;case 22:a.memoizedState===null&&ja(a,s);break;case 30:Un(a,a.return),ja(a,s);break;case 7:Un(a,a.return);default:ja(a,s)}t=t.sibling}}function Ni(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,u=t,f=n,v=f.flags,E=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Ni(u,f,a),nl(4,f);break;case 1:if(Ni(u,f,a),s=f,u=s.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(ht){ke(s,s.return,ht)}if(s=f,u=s.updateQueue,u!==null){var F=s.stateNode;try{var et=u.shared.hiddenCallbacks;if(et!==null)for(u.shared.hiddenCallbacks=null,u=0;u<et.length;u++)Cg(et[u],F)}catch(ht){ke(s,s.return,ht)}}E&&v&64&&H0(f),qi(f,f.return);break;case 27:(a&2)!==0&&X0(f);case 5:f.tag!==5&&f.tag!==27||V0(f),Ni(u,f,a),E&&s===null&&v&4&&Ch(f),qi(f,f.return);break;case 6:V0(f);break;case 26:F=f.stateNode,f.memoizedState!==null||F===null||bn||Td(dl(F.ownerDocument),f.type,F),Ni(u,f,a),E&&s===null&&v&4&&Ch(f),qi(f,f.return);break;case 12:Ni(u,f,a);break;case 31:Ni(u,f,a),E&&v&4&&n_(u,f);break;case 13:Ni(u,f,a),E&&v&4&&i_(u,f);break;case 22:f.memoizedState===null&&Ni(u,f,a),qi(f,f.return);break;case 30:Ni(u,f,a),qi(f,f.return);break;case 7:qi(f,f.return);default:Ni(u,f,a)}n=n.sibling}}function Gh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&ko(a))}function Vh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&ko(t))}function yi(t,n,a,s){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)o_(t,n,a,s),n=n.sibling;else u&&Z0(n)}function o_(t,n,a,s){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Fu(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:yi(t,n,a,s),f&2048&&nl(9,n);break;case 1:yi(t,n,a,s);break;case 3:yi(t,n,a,s),u&&Bh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&ko(f)));break;case 12:if(f&2048){yi(t,n,a,s),f=n.stateNode;try{var v=n.memoizedProps,E=v.id,F=v.onPostCommit;typeof F=="function"&&F(E,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(et){ke(n,n.return,et)}}else yi(t,n,a,s);break;case 31:yi(t,n,a,s);break;case 13:yi(t,n,a,s);break;case 23:break;case 22:v=n.stateNode,E=n.alternate,n.memoizedState!==null?(u&&E!==null&&E.memoizedState===null&&Fu(E),v._visibility&2?yi(t,n,a,s):rl(t,n)):(u&&E!==null&&E.memoizedState!==null&&Fu(n),v._visibility&2?yi(t,n,a,s):(v._visibility|=2,Us(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Gh(E,n);break;case 24:yi(t,n,a,s),f&2048&&Vh(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&(Wi(f.child,!0),Wi(n.child,!0))),yi(t,n,a,s);break;default:yi(t,n,a,s)}}function Us(t,n,a,s,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,v=n,E=a,F=s,et=v.flags;switch(v.tag){case 0:case 11:case 15:Us(f,v,E,F,u),nl(8,v);break;case 23:break;case 22:var ht=v.stateNode;v.memoizedState!==null?ht._visibility&2?Us(f,v,E,F,u):rl(f,v):(ht._visibility|=2,Us(f,v,E,F,u)),u&&et&2048&&Gh(v.alternate,v);break;case 24:Us(f,v,E,F,u),u&&et&2048&&Vh(v.alternate,v);break;default:Us(f,v,E,F,u)}n=n.sibling}}function rl(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,u=s.flags;switch(s.tag){case 22:rl(a,s),u&2048&&Gh(s.alternate,s);break;case 24:rl(a,s),u&2048&&Vh(s.alternate,s);break;default:rl(a,s)}n=n.sibling}}var Fr=8192;function Hr(t,n,a){if(t.subtreeFlags&Fr)for(t=t.child;t!==null;)l_(t,n,a),t=t.sibling}function l_(t,n,a){switch(t.tag){case 26:Hr(t,n,a),t.flags&Fr&&(t.memoizedState!==null?KM(a,Ui,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&mv(a,t)));break;case 5:Hr(t,n,a),t.flags&Fr&&(t=t.stateNode,(n&335544128)===n&&mv(a,t));break;case 3:case 4:var s=Ui;Ui=dl(t.stateNode.containerInfo),Hr(t,n,a),Ui=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Fr,Fr=16777216,Hr(t,n,a),Fr=s):Hr(t,n,a));break;case 30:if((t.flags&Fr)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var u=t.stateNode;u.paired=null,ri===null&&(ri=new Map),ri.set(s,u)}Hr(t,n,a);break;default:Hr(t,n,a)}}function u_(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function sl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];An=s,f_(s,t)}u_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)c_(t),t=t.sibling}function c_(t){switch(t.tag){case 0:case 11:case 15:sl(t),t.flags&2048&&Wa(9,t,t.return);break;case 3:sl(t);break;case 12:sl(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,ku(t)):sl(t);break;default:sl(t)}}function ku(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];An=s,f_(s,t)}u_(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Wa(8,n,n.return),ku(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,ku(n));break;default:ku(n)}t=t.sibling}}function f_(t,n){for(;An!==null;){var a=An;switch(a.tag){case 0:case 11:case 15:Wa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:ko(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,An=s;else t:for(a=t;An!==null;){s=An;var u=s.sibling,f=s.return;if(t_(s),s===a){An=null;break t}if(u!==null){u.return=f,An=u;break t}An=f}}}var qy={getCacheForType:function(t){var n=Cn(hn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Cn(hn).controller.signal}},Yy=typeof WeakMap=="function"?WeakMap:Map,Fe=0,Ze=null,be=null,Ce=0,Ve=0,si=null,Za=!1,Ns=!1,kh=!1,Sa=0,ln=0,Ka=0,Gr=0,Xu=0,oi=0,Ls=0,ol=null,Qn=null,Xh=!1,qu=0,h_=0,Yu=1/0,Wu=null,Qa=null,an=0,Li=null,Vr=null,Qi=0,qh=0,Yh=null,d_=null,Os=null,zs=null,Ps=null,ll=0,ju=null;function li(){return(Fe&2)!==0&&Ce!==0?Ce&-Ce:H.T!==null?nd():Lt()}function p_(){if(oi===0)if((Ce&536870912)===0||Ee){var t=oa;oa<<=1,(oa&3932160)===0&&(oa=262144),oi=t}else oi=536870912;return t=wn.current,t!==null&&(t.flags|=32),oi}function Is(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=j_(ca(t.memoizedProps,a))),zs===null&&(zs=[]),zs.push(n.bind(null,s))}}function Jn(t,n,a){(t===Ze&&(Ve===2||Ve===9)||t.cancelPendingCommit!==null)&&(Bs(t,0),Ja(t,Ce,oi,!1)),Er(t,a),((Fe&2)===0||t!==Ze)&&(t===Ze&&((Fe&2)===0&&(Gr|=a),ln===4&&Ja(t,Ce,oi,!1)),Ji(t))}function m_(t,n,a){if((Fe&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Na(t,n),u=s?Zy(t,n):jh(t,n,!0),f=s;do{if(u===0){Ns&&!s&&Ja(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!Wy(a)){u=jh(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var v=0;else v=t.pendingLanes&-536870913,v=v!==0?v:v&536870912?536870912:0;if(v!==0){n=v;t:{var E=t;u=ol;var F=E.current.memoizedState.isDehydrated;if(F&&(Bs(E,v).flags|=256),v=jh(E,v,!1),v!==2&&v!==6){if(kh&&!F){E.errorRecoveryDisabledLanes|=f,Gr|=f,u=4;break t}f=Qn,Qn=u,f!==null&&(Qn===null?Qn=f:Qn.push.apply(Qn,f))}u=v}if(f=!1,u!==2)continue}}if(u===1){Bs(t,0),Ja(t,n,0,!0);break}t:{switch(s=t,f=u,f){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Ja(s,n,oi,!Za);break t;case 2:Qn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=qu+300-K(),10<u)){if(Ja(s,n,oi,!Za),Mr(s,0,!0)!==0)break t;Qi=n,s.timeoutHandle=dd(g_.bind(null,s,a,Qn,Wu,Xh,n,oi,Gr,Ls,Za,f,"Throttled",-0,0),u);break t}g_(s,a,Qn,Wu,Xh,n,oi,Gr,Ls,Za,f,null,-0,0)}}break}while(!0);Ji(t)}function g_(t,n,a,s,u,f,v,E,F,et,ht,bt,J,lt){t.timeoutHandle=-1;var Ht=n.subtreeFlags,Jt=(f&335544064)===f;if(bt=null,(Jt||Ht&8192||(Ht&16785408)===16785408)&&(bt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Vi},ri=null,l_(n,f,bt),Jt&&(Ht=bt,Jt=t.containerInfo,Jt=(Jt.nodeType===9?Jt:Jt.ownerDocument).__reactViewTransition,Jt!=null&&(Ht.count++,Ht.waitingForViewTransition=!0,Ht=gl.bind(Ht),Jt.finished.then(Ht,Ht))),Ht=(f&62914560)===f?qu-K():(f&4194048)===f?h_-K():0,Ht=QM(bt,Ht),Ht!==null)){Qi=f,t.cancelPendingCommit=Ht(T_.bind(null,t,n,f,a,s,u,v,E,F,et,ht,bt,null,J,lt)),Ja(t,f,v,!et);return}T_(t,n,f,a,s,u,v,E,F,et,ht,bt)}function Wy(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var u=a[s],f=u.getSnapshot;u=u.value;try{if(!ii(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ja(t,n,a,s){n=ql(t,n),n&=~Xu,n&=~Gr,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var u=n;0<u;){var f=31-On(u),v=1<<f;s[f]=-1,u&=~v}a!==0&&w(t,a,n)}function Zu(){return(Fe&6)===0?(ul(0),!1):!0}function Wh(){if(be!==null){if(Ve===0)var t=be.return;else t=be,pa=wr=null,eh(t),Ts=null,Yo=0,t=be;for(;t!==null;)F0(t.alternate,t),t=t.return;be=null}}function Bs(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,_M(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Qi=0,Wh(),Ze=t,be=a=ha(t.current,null),Ce=n,Ve=0,si=null,Za=!1,Ns=Na(t,n),kh=!1,Ls=oi=Xu=Gr=Ka=ln=0,Qn=ol=null,Xh=!1,Sa=ql(t,n),iu(),a}function __(t,n){ve=null,H.H=Cu,n===Es||n===pu?(n=Tg(),Ve=3):n===Vf?(n=Tg(),Ve=4):Ve=n===gh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,si=n,be===null&&(ln=1,wu(t,_i(n,t.current)))}function v_(){var t=wn.current;return t===null?!0:(Ce&4194048)===Ce?Pn===null:(Ce&62914560)===Ce||(Ce&536870912)!==0?t===Pn:!1}function x_(){var t=H.H;return H.H=Cu,t===null?Cu:t}function S_(){var t=H.A;return H.A=qy,t}function Ku(){ln=4,Za||(Ce&4194048)!==Ce&&wn.current!==null||(Ns=!0),(Ka&134217727)===0&&(Gr&134217727)===0||Ze===null||Ja(Ze,Ce,oi,!1)}function jh(t,n,a){var s=Fe;Fe|=2;var u=x_(),f=S_();(Ze!==t||Ce!==n)&&(Wu=null,Bs(t,n)),n=!1;var v=ln;t:do try{if(Ve!==0&&be!==null){var E=be,F=si;switch(Ve){case 8:Wh(),v=6;break t;case 3:case 2:case 9:case 6:wn.current===null&&(n=!0);var et=Ve;if(Ve=0,si=null,Fs(t,E,F,et),a&&Ns){v=0;break t}break;default:et=Ve,Ve=0,si=null,Fs(t,E,F,et)}}jy(),v=ln;break}catch(ht){__(t,ht)}while(!0);return n&&t.shellSuspendCounter++,pa=wr=null,Fe=s,H.H=u,H.A=f,be===null&&(Ze=null,Ce=0,iu()),v}function jy(){for(;be!==null;)y_(be)}function Zy(t,n){var a=Fe;Fe|=2;var s=x_(),u=S_();Ze!==t||Ce!==n?(Wu=null,Yu=K()+500,Bs(t,n)):Ns=Na(t,n);t:do try{if(Ve!==0&&be!==null){n=be;var f=si;e:switch(Ve){case 1:Ve=0,si=null,Fs(t,n,f,1);break;case 2:case 9:if(Mg(f)){Ve=0,si=null,M_(n);break}n=function(){Ve!==2&&Ve!==9||Ze!==t||(Ve=7),Ji(t)},f.then(n,n);break t;case 3:Ve=7;break t;case 4:Ve=5;break t;case 7:Mg(f)?(Ve=0,si=null,M_(n)):(Ve=0,si=null,Fs(t,n,f,7));break;case 5:var v=null;switch(be.tag){case 26:v=be.memoizedState;case 5:case 27:var E=be;if(v?dv(v):E.stateNode.complete){Ve=0,si=null;var F=E.sibling;if(F!==null)be=F;else{var et=E.return;et!==null?(be=et,Qu(et)):be=null}break e}}Ve=0,si=null,Fs(t,n,f,5);break;case 6:Ve=0,si=null,Fs(t,n,f,6);break;case 8:Wh(),ln=6;break t;default:throw Error(r(462))}}Ky();break}catch(ht){__(t,ht)}while(!0);return pa=wr=null,H.H=s,H.A=u,Fe=a,be!==null?0:(Ze=null,Ce=0,iu(),ln)}function Ky(){for(;be!==null&&!Vt();)y_(be)}function y_(t){var n=I0(t.alternate,t,Sa);t.memoizedProps=t.pendingProps,n===null?Qu(t):be=n}function M_(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=D0(a,n,n.pendingProps,n.type,void 0,Ce);break;case 11:n=D0(a,n,n.pendingProps,n.type.render,n.ref,Ce);break;case 5:eh(n);var s=n;s===Tn&&(Ee?(uu(s),s.tag===5&&s.stateNode!=null&&(Qe=s.stateNode)):(uu(s),Ee=!0));default:F0(a,n),n=be=fg(n,Sa),n=I0(a,n,Sa)}t.memoizedProps=t.pendingProps,n===null?Qu(t):be=n}function Fs(t,n,a,s){pa=wr=null,eh(n),Ts=null,Yo=0;var u=n.return;try{if(Iy(t,u,n,a,Ce)){ln=1,wu(t,_i(a,t.current)),be=null;return}}catch(f){if(u!==null)throw be=u,f;ln=1,wu(t,_i(a,t.current)),be=null;return}n.flags&32768?(Ee||s===1?t=!0:Ns||(Ce&536870912)!==0?t=!1:(Za=t=!0,(s===2||s===9||s===3||s===6)&&(s=wn.current,s!==null&&s.tag===13&&(s.flags|=16384))),E_(n,t)):Qu(n)}function Qu(t){var n=t;do{if((n.flags&32768)!==0){E_(n,Za);return}t=n.return;var a=Gy(n.alternate,n,Sa);if(a!==null){be=a;return}if(n=n.sibling,n!==null){be=n;return}be=n=t}while(n!==null);ln===0&&(ln=5)}function E_(t,n){do{var a=Vy(t.alternate,t);if(a!==null){a.flags&=32767,be=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){be=t;return}be=t=a}while(t!==null);ln=6,be=null}function T_(t,n,a,s,u,f,v,E,F,et,ht,bt){t.cancelPendingCommit=null;do Ju();while(an!==0);if((Fe&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===Ze&&(be=Ze=null,Ce=0),Vr=n,Li=t,Qi=a,Yh=u,d_=s,Qy(t,n,a,v,E,F,bt)}}function Qy(t,n,a,s,u,f,v){var E=n.lanes|n.childLanes;if(qh=E,E|=wf,sf(t,a,E,s,u,f),zs=null,(a&335544064)===a?(Ps=by(t),s=10262):(Ps=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,iM(Nt,function(){return Jh(),null})):(t.callbackNode=null,t.callbackPriority=0),Iu=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=H.T,H.T=null,u=$.p,$.p=2,f=Fe,Fe|=4;try{ky(t,n,a)}finally{Fe=f,$.p=u,H.T=s}}an=1,Iu?Os=EM(v,t.containerInfo,Ps,Zh,Kh,$y,Qh,Jh,Jy):(Zh(),Kh(),Qh())}function Jy(t){if(an!==0){var n=Li.onRecoverableError;n(t,{componentStack:null})}}function $y(){an===3&&(an=0,s_(Vr,Li),an=4)}function Zh(){if(an===1){an=0;var t=Li,n=Vr,a=Qi,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=H.T,H.T=null;var u=$.p;$.p=2;var f=Fe;Fe|=4;try{al=Hu=!1,a_(n,t,a),a=cd;var v=eg(t.containerInfo),E=a.focusedElem,F=a.selectionRange;if(v!==E&&E&&E.ownerDocument&&tg(E.ownerDocument.documentElement,E)){if(F!==null&&Tf(E)){var et=F.start,ht=F.end;if(ht===void 0&&(ht=et),"selectionStart"in E)E.selectionStart=et,E.selectionEnd=Math.min(ht,E.value.length);else{var bt=E.ownerDocument||document,J=bt&&bt.defaultView||window;if(J.getSelection){var lt=J.getSelection(),Ht=E.textContent.length,Jt=Math.min(F.start,Ht),xe=F.end===void 0?Jt:Math.min(F.end,Ht);!lt.extend&&Jt>xe&&(v=xe,xe=Jt,Jt=v);var tt=$m(E,Jt),Z=$m(E,xe);if(tt&&Z&&(lt.rangeCount!==1||lt.anchorNode!==tt.node||lt.anchorOffset!==tt.offset||lt.focusNode!==Z.node||lt.focusOffset!==Z.offset)){var at=bt.createRange();at.setStart(tt.node,tt.offset),lt.removeAllRanges(),Jt>xe?(lt.addRange(at),lt.extend(Z.node,Z.offset)):(at.setEnd(Z.node,Z.offset),lt.addRange(at))}}}}for(bt=[],lt=E;lt=lt.parentNode;)lt.nodeType===1&&bt.push({element:lt,left:lt.scrollLeft,top:lt.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<bt.length;E++){var Tt=bt[E];Tt.element.scrollLeft=Tt.left,Tt.element.scrollTop=Tt.top}}Ws=!!ud,cd=ud=null}finally{Fe=f,$.p=u,H.T=s}}t.current=n,an=2}}function Kh(){if(an===2){an=0;var t=Li,n=Vr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=H.T,H.T=null;var s=$.p;$.p=2;var u=Fe;Fe|=4;try{J0(t,n.alternate,n)}finally{Fe=u,$.p=s,H.T=a}}an=3}}function Qh(){if(an===4||an===3){an=0;var t=Os;Os=null,me();var n=Li,a=Vr,s=Qi,u=d_,f=(s&335544064)===s?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?an=5:(an=0,Vr=Li=null,b_(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(Qa=null),it(s),a=a.stateNode,nn&&typeof nn.onCommitFiberRoot=="function")try{nn.onCommitFiberRoot(Re,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=H.T,f=$.p,$.p=2,H.T=null;try{for(var v=n.onRecoverableError,E=0;E<u.length;E++){var F=u[E];v(F.value,{componentStack:F.stack})}}finally{H.T=a,$.p=f}}if(u=zs,v=Ps,Ps=null,u!==null&&(zs=null,v===null&&(v=[]),t!==null))for(F=0;F<u.length;F++)a=(0,u[F])(v),a!==void 0&&t.finished.finally(a);(Qi&3)!==0&&Ju(),Ji(n),f=n.pendingLanes,(s&261930)!==0&&(f&42)!==0?n===ju?ll++:(ll=0,ju=n):(ll=0,ju=null),ul(0)}}function b_(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,ko(n)))}function Ju(){return Os!==null&&(Os.skipTransition(),Os=null),Zh(),Kh(),Qh(),Jh()}function Jh(){if(an!==5)return!1;var t=Li,n=qh;qh=0;var a=it(Qi),s=H.T,u=$.p;try{$.p=32>a?32:a,H.T=null,a=Yh,Yh=null;var f=Li,v=Qi;if(an=0,Vr=Li=null,Qi=0,(Fe&6)!==0)throw Error(r(331));var E=Fe;if(Fe|=4,c_(f.current),o_(f,f.current,v,a),Fe=E,ul(0,!1),nn&&typeof nn.onPostCommitFiberRoot=="function")try{nn.onPostCommitFiberRoot(Re,f)}catch{}return!0}finally{$.p=u,H.T=s,b_(t,n)}}function A_(t,n,a){n=_i(a,n),n=mh(t.stateNode,n,2),t=ka(t,n,2),t!==null&&(Er(t,2),Ji(t))}function ke(t,n,a){if(t.tag===3)A_(t,t,a);else for(;n!==null;){if(n.tag===3){A_(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Qa===null||!Qa.has(s))){t=_i(a,t),a=M0(2),s=ka(n,a,2),s!==null&&(E0(a,s,n,t),Er(s,2),Ji(s));break}}n=n.return}}function $h(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new Yy;var u=new Set;s.set(n,u)}else u=s.get(n),u===void 0&&(u=new Set,s.set(n,u));u.has(a)||(kh=!0,u.add(a),t=tM.bind(null,t,n,a),n.then(t,t))}function tM(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ze===t&&(Ce&a)===a&&((ln===4||ln===3&&(Ce&62914560)===Ce&&300>K()-qu)&&(Fe&2)===0?Bs(t,0):Xu|=a,Ls===Ce&&(Ls=0)),Ji(t)}function R_(t,n){n===0&&(n=Yl()),t=Ar(t,n),t!==null&&(Er(t,n),Ji(t))}function eM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),R_(t,a)}function nM(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),R_(t,a)}function iM(t,n){return le(t,n)}var Hs=null,Gs=null,td=!1,$u=!1,ed=!1,$a=0;function Ji(t){t!==Gs&&t.next===null&&(Gs===null?Hs=Gs=t:Gs=Gs.next=t),$u=!0,td||(td=!0,rM())}function ul(t,n){if(!ed&&$u){ed=!0;do for(var a=!1,s=Hs;s!==null;){if(t!==0){var u=s.pendingLanes;if(u===0)var f=0;else{var v=s.suspendedLanes,E=s.pingedLanes;f=(1<<31-On(42|t)+1)-1,f&=u&~(v&~E),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,U_(s,f))}else f=Ce,f=Mr(s,s===Ze?f:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(f&3)===0||Na(s,f)||(a=!0,U_(s,f));s=s.next}while(a);ed=!1}}function aM(){C_()}function C_(){$u=td=!1;var t=0;$a!==0&&gM()&&(t=$a);for(var n=K(),a=null,s=Hs;s!==null;){var u=s.next,f=w_(s,n);f===0?(s.next=null,a===null?Hs=u:a.next=u,u===null&&(Gs=a)):(a=s,(t!==0||(f&3)!==0)&&($u=!0)),s=u}an!==0&&an!==5||ul(t),$a!==0&&($a=0)}function w_(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var v=31-On(f),E=1<<v,F=u[v];F===-1?((E&a)===0||(E&s)!==0)&&(u[v]=rf(E,n)):F<=n&&(t.expiredLanes|=E),f&=~E}if(n=Ze,a=Ce,a=Mr(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(Ve===2||Ve===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&ee(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Na(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&ee(s),it(a)){case 2:case 8:a=Zt;break;case 32:a=Nt;break;case 268435456:a=$t;break;default:a=Nt}return s=D_.bind(null,t),a=le(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&ee(s),t.callbackPriority=2,t.callbackNode=null,2}function D_(t,n){if(an!==0&&an!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Ju()&&t.callbackNode!==a)return null;var s=Ce;return s=Mr(t,t===Ze?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(m_(t,s,n),w_(t,K()),t.callbackNode!=null&&t.callbackNode===a?D_.bind(null,t):null)}function U_(t,n){if(Ju())return null;m_(t,n,!0)}function rM(){vM(function(){(Fe&6)!==0?le(Ft,aM):C_()})}function nd(){if($a===0){var t=Nr;t===0&&(t=Sr,Sr<<=1,(Sr&261888)===0&&(Sr=256)),$a=t}return $a}function N_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Zl(t)}function sM(t,n,a,s,u){if(n==="submit"&&a&&a.stateNode===u){var f=N_((u[Qt]||null).action),v=s.submitter;v&&(n=(n=v[Qt]||null)?N_(n.formAction):v.getAttribute("formAction"),n!==null&&(f=n,v=null));var E=new $l("action","action",null,s,u);t.push({event:E,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if($a!==0){var F=new FormData(u,v);ch(a,{pending:!0,data:F,method:u.method,action:f},null,F)}}else typeof f=="function"&&(E.preventDefault(),F=new FormData(u,v),ch(a,{pending:!0,data:F,method:u.method,action:f},f,F))},currentTarget:u}]})}}for(var id=0;id<Cf.length;id++){var ad=Cf[id],oM=ad.toLowerCase(),lM=ad[0].toUpperCase()+ad.slice(1);wi(oM,"on"+lM)}wi(ag,"onAnimationEnd"),wi(rg,"onAnimationIteration"),wi(sg,"onAnimationStart"),wi("dblclick","onDoubleClick"),wi("focusin","onFocus"),wi("focusout","onBlur"),wi(_y,"onTransitionRun"),wi(vy,"onTransitionStart"),wi(xy,"onTransitionCancel"),wi(og,"onTransitionEnd"),sn("onMouseEnter",["mouseout","mouseover"]),sn("onMouseLeave",["mouseout","mouseover"]),sn("onPointerEnter",["pointerout","pointerover"]),sn("onPointerLeave",["pointerout","pointerover"]),fn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),fn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),fn("onBeforeInput",["compositionend","keypress","textInput","paste"]),fn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),fn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),fn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var cl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),uM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(cl));function L_(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],u=s.event;s=s.listeners;t:{var f=void 0;if(n)for(var v=s.length-1;0<=v;v--){var E=s[v],F=E.instance,et=E.currentTarget;if(E=E.listener,F!==f&&u.isPropagationStopped())break t;f=E,u.currentTarget=et;try{f(u)}catch(ht){nu(ht)}u.currentTarget=null,f=F}else for(v=0;v<s.length;v++){if(E=s[v],F=E.instance,et=E.currentTarget,E=E.listener,F!==f&&u.isPropagationStopped())break t;f=E,u.currentTarget=et;try{f(u)}catch(ht){nu(ht)}u.currentTarget=null,f=F}}}}function Ae(t,n){var a=n[ae];a===void 0&&(a=n[ae]=new Set);var s=t+"__bubble";a.has(s)||(O_(n,t,2,!1),a.add(s))}function rd(t,n,a){var s=0;n&&(s|=4),O_(a,t,s,n)}var tc="_reactListening"+Math.random().toString(36).slice(2);function sd(t){if(!t[tc]){t[tc]=!0,Ke.forEach(function(a){a!=="selectionchange"&&(uM.has(a)||rd(a,!1,t),rd(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[tc]||(n[tc]=!0,rd("selectionchange",!1,n))}}function O_(t,n,a,s){switch(Ev(n)){case 2:var u=e1;break;case 8:u=n1;break;default:u=Ad}a=u.bind(null,n,a,t),u=void 0,!pf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),s?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function od(t,n,a,s,u){var f=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var v=s.tag;if(v===3||v===4){var E=s.stateNode.containerInfo;if(E===u)break;if(v===4)for(v=s.return;v!==null;){var F=v.tag;if((F===3||F===4)&&v.stateNode.containerInfo===u)return;v=v.return}for(;E!==null;){if(v=Be(E),v===null)return;if(F=v.tag,F===5||F===6||F===26||F===27){s=f=v;continue t}E=E.parentNode}}s=s.return}Om(function(){var et=f,ht=hf(a),bt=[];t:{var J=lg.get(t);if(J!==void 0){var lt=$l,Ht=t;switch(t){case"keypress":if(Ql(a)===0)break t;case"keydown":case"keyup":lt=WS;break;case"focusin":Ht="focus",lt=vf;break;case"focusout":Ht="blur",lt=vf;break;case"beforeblur":case"afterblur":lt=vf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":lt=Im;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":lt=zS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":lt=JS;break;case ag:case rg:case sg:lt=BS;break;case og:lt=ty;break;case"scroll":case"scrollend":lt=LS;break;case"wheel":lt=ny;break;case"copy":case"cut":case"paste":lt=HS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":lt=Fm;break;case"submit":lt=KS;break;case"toggle":case"beforetoggle":lt=ay}var Jt=(n&4)!==0,xe=!Jt&&(t==="scroll"||t==="scrollend"),tt=Jt?J!==null?J+"Capture":null:J;Jt=[];for(var Z=et,at;Z!==null;){var Tt=Z;if(at=Tt.stateNode,Tt=Tt.tag,Tt!==5&&Tt!==26&&Tt!==27||at===null||tt===null||(Tt=No(Z,tt),Tt!=null&&Jt.push(fl(Z,Tt,at))),xe)break;Z=Z.return}0<Jt.length&&(J=new lt(J,Ht,null,a,ht),bt.push({event:J,listeners:Jt}))}}if((n&7)===0){t:{if(lt=t==="mouseover"||t==="pointerover",J=t==="mouseout"||t==="pointerout",lt&&a!==ff&&(Ht=a.relatedTarget||a.fromElement)&&(Be(Ht)||Ht[se]))break t;(J||lt)&&(Ht=ht.window===ht?ht:(lt=ht.ownerDocument)?lt.defaultView||lt.parentWindow:window,J?(lt=a.relatedTarget||a.toElement,J=et,lt=lt?Be(lt):null,lt!==null&&(xe=c(lt),Jt=lt.tag,lt!==xe||Jt!==5&&Jt!==27&&Jt!==6)&&(lt=null)):(J=null,lt=et),J!==lt&&(Jt=Im,Tt="onMouseLeave",tt="onMouseEnter",Z="mouse",(t==="pointerout"||t==="pointerover")&&(Jt=Fm,Tt="onPointerLeave",tt="onPointerEnter",Z="pointer"),xe=J==null?Ht:xn(J),at=lt==null?Ht:xn(lt),Ht=new Jt(Tt,Z+"leave",J,a,ht),Ht.target=xe,Ht.relatedTarget=at,Tt=null,Be(ht)===et&&(Jt=new Jt(tt,Z+"enter",lt,a,ht),Jt.target=at,Jt.relatedTarget=xe,Tt=Jt),xe=Tt,Jt=J&&lt?G(J,lt,cM):null,J!==null&&z_(bt,Ht,J,Jt,!1),lt!==null&&xe!==null&&z_(bt,xe,lt,Jt,!0)))}t:{if(J=et?xn(et):window,lt=J.nodeName&&J.nodeName.toLowerCase(),lt==="select"||lt==="input"&&J.type==="file")var Wt=Wm;else if(qm(J))if(jm)Wt=py;else{Wt=hy;var we=fy}else lt=J.nodeName,!lt||lt.toLowerCase()!=="input"||J.type!=="checkbox"&&J.type!=="radio"?et&&cf(et.elementType)&&(Wt=Wm):Wt=dy;if(Wt&&(Wt=Wt(t,et))){Ym(bt,Wt,a,ht);break t}we&&we(t,J,et)}switch(we=et?xn(et):window,t){case"focusin":(qm(we)||we.contentEditable==="true")&&(ms=we,bf=et,Ho=null);break;case"focusout":Ho=bf=ms=null;break;case"mousedown":Af=!0;break;case"contextmenu":case"mouseup":case"dragend":Af=!1,ng(bt,a,ht);break;case"selectionchange":if(gy)break;case"keydown":case"keyup":ng(bt,a,ht)}var ie;if(Sf)t:{switch(t){case"compositionstart":var ce="onCompositionStart";break t;case"compositionend":ce="onCompositionEnd";break t;case"compositionupdate":ce="onCompositionUpdate";break t}ce=void 0}else ps?km(t,a)&&(ce="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ce="onCompositionStart");ce&&(Hm&&a.locale!=="ko"&&(ps||ce!=="onCompositionStart"?ce==="onCompositionEnd"&&ps&&(ie=zm()):(Oa=ht,mf="value"in Oa?Oa.value:Oa.textContent,ps=!0)),we=ec(et,ce),0<we.length&&(ce=new Bm(ce,t,null,a,ht),bt.push({event:ce,listeners:we}),ie?ce.data=ie:(ie=Xm(a),ie!==null&&(ce.data=ie)))),(ie=sy?oy(t,a):ly(t,a))&&(ce=ec(et,"onBeforeInput"),0<ce.length&&(we=new Bm("onBeforeInput","beforeinput",null,a,ht),bt.push({event:we,listeners:ce}),we.data=ie)),sM(bt,t,et,a,ht)}L_(bt,n)})}function fl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function ec(t,n){for(var a=n+"Capture",s=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=No(t,a),u!=null&&s.unshift(fl(t,u,f)),u=No(t,n),u!=null&&s.push(fl(t,u,f))),t.tag===3)return s;t=t.return}return[]}function cM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function z_(t,n,a,s,u){for(var f=n._reactName,v=[];a!==null&&a!==s;){var E=a,F=E.alternate,et=E.stateNode;if(E=E.tag,F!==null&&F===s)break;E!==5&&E!==26&&E!==27||et===null||(F=et,u?(et=No(a,f),et!=null&&v.unshift(fl(a,et,F))):u||(et=No(a,f),et!=null&&v.push(fl(a,et,F)))),a=a.return}v.length!==0&&t.push({event:n,listeners:v})}var fM=/\r\n?/g,hM=/\u0000|\uFFFD/g;function P_(t){return(typeof t=="string"?t:""+t).replace(fM,`
`).replace(hM,"")}function I_(t,n){return n=P_(n),P_(t)===n}function Xe(t,n,a,s,u,f){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||fs(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&fs(t,""+s);else return;break;case"className":jl(t,"class",s);break;case"tabIndex":jl(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":jl(t,a,s);break;case"style":Nm(t,s,f);return;case"data":if(n!=="object"){jl(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Zl(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Xe(t,n,"name",u.name,u,null),Xe(t,n,"formEncType",u.formEncType,u,null),Xe(t,n,"formMethod",u.formMethod,u,null),Xe(t,n,"formTarget",u.formTarget,u,null)):(Xe(t,n,"encType",u.encType,u,null),Xe(t,n,"method",u.method,u,null),Xe(t,n,"target",u.target,u,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Zl(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Vi);return;case"onScroll":s!=null&&Ae("scroll",t);return;case"onScrollEnd":s!=null&&Ae("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=Zl(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":Ae("beforetoggle",t),Ae("toggle",t),Wl(t,"popover",s);break;case"xlinkActuate":la(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":la(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":la(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":la(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":la(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":la(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":la(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":la(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":la(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Wl(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=US.get(a)||a,Wl(t,a,s);else return}ze=!0}function ld(t,n,a,s,u,f){switch(a){case"style":Nm(t,s,f);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")fs(t,s);else if(typeof s=="number"||typeof s=="bigint")fs(t,""+s);else return;break;case"onScroll":s!=null&&Ae("scroll",t);return;case"onScrollEnd":s!=null&&Ae("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Vi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Gn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=t[Qt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,u),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,s,u);break t}ze=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):Wl(t,a,s)}return}ze=!0}function Nn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ae("error",t),Ae("load",t);var s=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var v=a[f];if(v!=null)switch(f){case"src":s=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Xe(t,n,f,v,a,null)}}u&&Xe(t,n,"srcSet",a.srcSet,a,null),s&&Xe(t,n,"src",a.src,a,null);return;case"input":Ae("invalid",t);var E=f=v=u=null,F=null,et=null;for(s in a)if(a.hasOwnProperty(s)){var ht=a[s];if(ht!=null)switch(s){case"name":u=ht;break;case"type":v=ht;break;case"checked":F=ht;break;case"defaultChecked":et=ht;break;case"value":f=ht;break;case"defaultValue":E=ht;break;case"children":case"dangerouslySetInnerHTML":if(ht!=null)throw Error(r(137,n));break;default:Xe(t,n,s,ht,a,null)}}Cm(t,f,E,F,et,v,u,!1);return;case"select":Ae("invalid",t),s=v=f=null;for(u in a)if(a.hasOwnProperty(u)&&(E=a[u],E!=null))switch(u){case"value":f=E;break;case"defaultValue":v=E;break;case"multiple":s=E;default:Xe(t,n,u,E,a,null)}n=f,a=v,t.multiple=!!s,n!=null?cs(t,!!s,n,!1):a!=null&&cs(t,!!s,a,!0);return;case"textarea":Ae("invalid",t),f=u=s=null;for(v in a)if(a.hasOwnProperty(v)&&(E=a[v],E!=null))switch(v){case"value":s=E;break;case"defaultValue":u=E;break;case"children":f=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(r(91));break;default:Xe(t,n,v,E,a,null)}Dm(t,s,u,f);return;case"option":for(F in a)if(a.hasOwnProperty(F)&&(s=a[F],s!=null))switch(F){case"selected":t.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:Xe(t,n,F,s,a,null)}return;case"dialog":Ae("beforetoggle",t),Ae("toggle",t),Ae("cancel",t),Ae("close",t);break;case"iframe":case"object":Ae("load",t);break;case"video":case"audio":for(s=0;s<cl.length;s++)Ae(cl[s],t);break;case"image":Ae("error",t),Ae("load",t);break;case"details":Ae("toggle",t);break;case"embed":case"source":case"link":Ae("error",t),Ae("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(et in a)if(a.hasOwnProperty(et)&&(s=a[et],s!=null))switch(et){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Xe(t,n,et,s,a,null)}return;default:if(cf(n)){for(ht in a)a.hasOwnProperty(ht)&&(s=a[ht],s!==void 0&&ld(t,n,ht,s,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(s=a[E],s!=null&&Xe(t,n,E,s,a,null))}var dM={};function pM(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,v=null,E=null,F=null,et=null,ht=null;for(lt in a){var bt=a[lt];if(a.hasOwnProperty(lt)&&bt!=null)switch(lt){case"checked":break;case"value":break;case"defaultValue":F=bt;default:s.hasOwnProperty(lt)||Xe(t,n,lt,null,s,bt)}}for(var J in s){var lt=s[J];if(bt=a[J],s.hasOwnProperty(J)&&(lt!=null||bt!=null))switch(J){case"type":lt!==bt&&(ze=!0),f=lt;break;case"name":lt!==bt&&(ze=!0),u=lt;break;case"checked":lt!==bt&&(ze=!0),et=lt;break;case"defaultChecked":lt!==bt&&(ze=!0),ht=lt;break;case"value":lt!==bt&&(ze=!0),v=lt;break;case"defaultValue":lt!==bt&&(ze=!0),E=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(r(137,n));break;default:lt!==bt&&Xe(t,n,J,lt,s,bt)}}lf(t,v,E,F,et,ht,f,u);return;case"select":lt=v=E=J=null;for(f in a)if(F=a[f],a.hasOwnProperty(f)&&F!=null)switch(f){case"value":break;case"multiple":lt=F;default:s.hasOwnProperty(f)||Xe(t,n,f,null,s,F)}for(u in s)if(f=s[u],F=a[u],s.hasOwnProperty(u)&&(f!=null||F!=null))switch(u){case"value":f!==F&&(ze=!0),J=f;break;case"defaultValue":f!==F&&(ze=!0),E=f;break;case"multiple":f!==F&&(ze=!0),v=f;default:f!==F&&Xe(t,n,u,f,s,F)}n=E,a=v,s=lt,J!=null?cs(t,!!a,J,!1):!!s!=!!a&&(n!=null?cs(t,!!a,n,!0):cs(t,!!a,a?[]:"",!1));return;case"textarea":lt=J=null;for(E in a)if(u=a[E],a.hasOwnProperty(E)&&u!=null&&!s.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Xe(t,n,E,null,s,u)}for(v in s)if(u=s[v],f=a[v],s.hasOwnProperty(v)&&(u!=null||f!=null))switch(v){case"value":u!==f&&(ze=!0),J=u;break;case"defaultValue":u!==f&&(ze=!0),lt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==f&&Xe(t,n,v,u,s,f)}wm(t,J,lt);return;case"option":for(var Ht in a)if(J=a[Ht],a.hasOwnProperty(Ht)&&J!=null&&!s.hasOwnProperty(Ht))switch(Ht){case"selected":t.selected=!1;break;default:Xe(t,n,Ht,null,s,J)}for(F in s)if(J=s[F],lt=a[F],s.hasOwnProperty(F)&&J!==lt&&(J!=null||lt!=null))switch(F){case"selected":J!==lt&&(ze=!0),t.selected=J&&typeof J!="function"&&typeof J!="symbol";break;default:Xe(t,n,F,J,s,lt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Jt in a)J=a[Jt],a.hasOwnProperty(Jt)&&J!=null&&!s.hasOwnProperty(Jt)&&Xe(t,n,Jt,null,s,J);for(et in s)if(J=s[et],lt=a[et],s.hasOwnProperty(et)&&J!==lt&&(J!=null||lt!=null))switch(et){case"children":case"dangerouslySetInnerHTML":if(J!=null)throw Error(r(137,n));break;default:Xe(t,n,et,J,s,lt)}return;default:if(cf(n)){for(var xe in a)J=a[xe],a.hasOwnProperty(xe)&&J!==void 0&&!s.hasOwnProperty(xe)&&ld(t,n,xe,void 0,s,J);for(ht in s)J=s[ht],lt=a[ht],!s.hasOwnProperty(ht)||J===lt||J===void 0&&lt===void 0||ld(t,n,ht,J,s,lt);return}}for(var tt in a)J=a[tt],a.hasOwnProperty(tt)&&J!=null&&!s.hasOwnProperty(tt)&&Xe(t,n,tt,null,s,J);for(bt in s)J=s[bt],lt=a[bt],!s.hasOwnProperty(bt)||J===lt||J==null&&lt==null||Xe(t,n,bt,J,s,lt)}function B_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function mM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var u=a[s],f=u.transferSize,v=u.initiatorType,E=u.duration;if(f&&E&&B_(v)){for(v=0,E=u.responseEnd,s+=1;s<a.length;s++){var F=a[s],et=F.startTime;if(et>E)break;var ht=F.transferSize,bt=F.initiatorType;ht&&B_(bt)&&(F=F.responseEnd,v+=ht*(F<E?1:(E-et)/(F-et)))}if(--s,n+=8*(f+v)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var ud=null,cd=null;function hl(t){return t.nodeType===9?t:t.ownerDocument}function F_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function H_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function G_(t,n,a,s){return a=hl(a).createElement(t),a[Bt]=s,a[Qt]=n,Nn(a,t,n),Oe(a),a}function fd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var hd=null;function gM(){var t=window.event;return t&&t.type==="popstate"?t===hd?!1:(hd=t,!0):(hd=null,!1)}var dd=typeof setTimeout=="function"?setTimeout:void 0,_M=typeof clearTimeout=="function"?clearTimeout:void 0,V_=typeof Promise=="function"?Promise:void 0,k_=typeof requestAnimationFrame=="function"?requestAnimationFrame:dd,vM=typeof queueMicrotask=="function"?queueMicrotask:typeof V_<"u"?function(t){return V_.resolve(null).then(t).catch(xM)}:dd;function xM(t){setTimeout(function(){throw t})}function tr(t){return t==="head"}function X_(t,n){var a=n,s=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(u),js(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")yd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,yd(a);for(var f=a.firstChild;f;){var v=f.nextSibling,E=f.nodeName;f[Ie]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=v}}else a==="body"&&yd(t.ownerDocument.body);a=u}while(a);js(n)}function q_(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function Y_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var u=s=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function W_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function SM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function pd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return SM(n,a,t)}function yM(t){return t.documentElement.clientHeight}function MM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function EM(t,n,a,s,u,f,v,E,F){var et=n.nodeType===9?n:n.ownerDocument;try{var ht=et.startViewTransition({update:function(){var J=et.defaultView,lt=J.navigation&&J.navigation.transition,Ht=et.fonts.status;s();var Jt=[];if(Ht==="loaded"&&(yM(et),et.fonts.status==="loading"&&Jt.push(et.fonts.ready)),Ht=Jt.length,t!==null)for(var xe=t.suspenseyImages,tt=0,Z=0;Z<xe.length;Z++){var at=xe[Z];if(!at.complete){var Tt=at.getBoundingClientRect();if(0<Tt.bottom&&0<Tt.right&&Tt.top<J.innerHeight&&Tt.left<J.innerWidth){if(tt+=pv(at),tt>ac){Jt.length=Ht;break}at=new Promise(MM.bind(at)),Jt.push(at)}}}if(0<Jt.length)return J=Promise.race([Promise.all(Jt),new Promise(function(Wt){return setTimeout(Wt,500)})]).then(u,u),(lt?Promise.allSettled([lt.finished,J]):J).then(f,f);if(u(),lt)return lt.finished.then(f,f);f()},types:a});et.__reactViewTransition=ht;var bt=[];return ht.ready.then(function(){for(var J=et.documentElement.getAnimations({subtree:!0}),lt=0;lt<J.length;lt++){var Ht=J[lt],Jt=Ht.effect,xe=Jt.pseudoElement;if(xe!=null&&xe.startsWith("::view-transition")){bt.push(Ht),Ht=Jt.getKeyframes();for(var tt=xe=void 0,Z=!0,at=0;at<Ht.length;at++){var Tt=Ht[at],Wt=Tt.width;if(xe===void 0)xe=Wt;else if(xe!==Wt){Z=!1;break}if(Wt=Tt.height,tt===void 0)tt=Wt;else if(tt!==Wt){Z=!1;break}delete Tt.width,delete Tt.height,Tt.transform==="none"&&delete Tt.transform}Z&&xe!==void 0&&tt!==void 0&&(Jt.setKeyframes(Ht),Z=getComputedStyle(Jt.target,Jt.pseudoElement),Z.width!==xe||Z.height!==tt)&&(Z=Ht[0],Z.width=xe,Z.height=tt,Z=Ht[Ht.length-1],Z.width=xe,Z.height=tt,Jt.setKeyframes(Ht))}}v()},function(J){et.__reactViewTransition===ht&&(et.__reactViewTransition=null);try{if(typeof J=="object"&&J!==null)switch(J.name){case"InvalidStateError":(J.message==="View transition was skipped because document visibility state is hidden."||J.message==="Skipping view transition because document visibility state has become hidden."||J.message==="Skipping view transition because viewport size changed."||J.message==="Transition was aborted because of invalid state")&&(J=null)}J!==null&&F(J)}finally{s(),u(),v()}}),ht.finished.finally(function(){for(var J=0;J<bt.length;J++)bt[J].cancel();et.__reactViewTransition===ht&&(et.__reactViewTransition=null),E()}),ht}catch{return s(),u(),v(),null}}function kr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}kr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:P({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},kr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===t&&f.pseudoElement===n&&s.push(a[u])}return s},kr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function j_(t){return{name:t,group:new kr("group",t),imagePair:new kr("image-pair",t),old:new kr("old",t),new:new kr("new",t)}}function ui(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ui.prototype.addEventListener=function(t,n,a){var s=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(K_(f,t,n,a)===-1){var v=this,E=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(E=function(F){v.removeEventListener(t,n,a),typeof n=="function"?n.call(this,F):n.handleEvent(F)}),s!==null&&(u=v.removeEventListener.bind(v,t,n,a),s.addEventListener("abort",u,{once:!0}),u=s.removeEventListener.bind(s,"abort",u)),s=Vs(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:E,cleanup:u}),m(this._fragmentFiber.child,!1,TM,t,E,s)}this._eventListeners=f}};function TM(t,n,a,s){return M(t).addEventListener(n,a,s),!1}ui.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=K_(s,t,n,a),n!==-1)){var u=s[n];a=u.attachedListener;var f=u.cleanup;u=Vs(u.optionsOrUseCapture),m(this._fragmentFiber.child,!1,bM,t,a,u),s.splice(n,1),f!==null&&f()}};function bM(t,n,a,s){return M(t).removeEventListener(n,a,s),!1}function Vs(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Z_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function K_(t,n,a,s){if(t.length===0)return-1;s=Z_(s);for(var u=0;u<t.length;u++){var f=t[u];if(f.type===n&&f.listener===a&&Z_(f.optionsOrUseCapture)===s)return u}return-1}ui.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];s.addEventListener(f.type,f.attachedListener,Vs(f.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(u=0;u<a.length;u++)f=a[u],s.removeEventListener(f.type,f.attachedListener,Vs(f.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},ui.prototype.focus=function(t){m(this._fragmentFiber.child,!0,Q_,t,void 0,void 0)};function Q_(t,n){return t.tag===6?!1:(t=M(t),IM(t,n))}ui.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,md,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Q_(n[a],t);a--);};function md(t,n){return n.push(t),!1}ui.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=M(t),t=hl(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,AM,t,void 0,void 0))};function AM(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ui.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,RM,t,void 0,void 0)};function RM(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}ui.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,CM,t,void 0,void 0);for(var a=n=0;a<Oi.length;a++){var s=Oi[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Oi[n++]=s}Oi.length=n}};function CM(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var Oi=[],gd=!1;function wM(t,n,a){Oi.push({fragmentInstance:t,observer:n,instance:a}),gd||(gd=!0,BM(function(){gd=!1;var s=Oi;Oi=[];for(var u=0;u<s.length;u++){var f=s[u];f.observer.unobserve(f.instance)}}))}ui.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,DM,t,void 0,void 0),t};function DM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}ui.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},ui.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,md,a,void 0,void 0);var s=M(n);if(a.length===0){if(a=s,y(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=s=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),u=M(a[a.length-1]);var f=y(this._fragmentFiber)?n.parentElement:s;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var v=n.compareDocumentPosition(t),E=u.compareDocumentPosition(t),F=v&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=s&&f&&v&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||f&&u===t||F||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!f&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:v,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||UM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function UM(t,n,a,s,u){var f=Be(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=x(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=G(a,f,O),n===null?n=!1:(m(n,!0,N,f,a),f=S,S=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===s)&&(n=G(s,f,O),n===null?n=!1:(m(n,!0,A,f,s),f=S,L=S=null,n=f!==null)),n):!1}function J_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ui.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];m(this._fragmentFiber.child,!1,md,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=T(this._fragmentFiber);if(s=a?s[1]||s[0]||x(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=M(s),J_(t,a);return}if(s=M(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var u=n[s];u.tag===6?(u=M(u),J_(u,a)):M(u).scrollIntoView(t),s+=a?-1:1}};function NM(t,n){return t=M(t),$_(t,n),!1}function $_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function tv(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s];t.addEventListener(u.type,u.attachedListener,Vs(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var v=0,E=0;E<Oi.length;E++){var F=Oi[E];(F.fragmentInstance!==n||F.observer!==f||F.instance!==t)&&(Oi[v++]=F)}Oi.length=v,f.observe(t)}),$_(t,n))}function LM(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s];t.removeEventListener(u.type,u.attachedListener,Vs(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?wM(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function _d(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":_d(a),re(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function OM(t,n,a,s){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Ie])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Mi(t.nextSibling),t===null)break}return null}function zM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Mi(t.nextSibling),t===null))return null;return t}function ev(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Mi(t.nextSibling),t===null))return null;return t}function vd(t){return t.data==="$?"||t.data==="$~"}function xd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function PM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function Mi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Sd=null;function nv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Mi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function iv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function IM(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function BM(t){k_(function(){k_(function(n){return t(n)})})}function av(t,n,a){switch(n=hl(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function rv(t,n,a){for(var s in a){var u=a[s];a.hasOwnProperty(s)&&u!=null&&Xe(t,n,s,null,dM,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Vi&&(t.onclick=null),re(t)}function yd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);re(t)}var Ei=new Map,sv=new Set;function dl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ya=$.d;$.d={f:FM,r:HM,D:GM,C:VM,L:kM,m:XM,X:YM,S:qM,M:WM};function FM(){var t=ya.f(),n=Zu();return t||n}function HM(t){var n=Me(t);n!==null&&n.tag===5&&n.type==="form"?l0(n):ya.r(t)}var ks=typeof document>"u"?null:document;function ov(t,n,a){var s=ks;if(s&&typeof n=="string"&&n){var u=mi(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),sv.has(u)||(sv.add(u),t={rel:t,crossOrigin:a,href:n},s.querySelector(u)===null&&(n=s.createElement("link"),Nn(n,"link",t),Oe(n),s.head.appendChild(n)))}}function GM(t){ya.D(t),ov("dns-prefetch",t,null)}function VM(t,n){ya.C(t,n),ov("preconnect",t,n)}function kM(t,n,a){ya.L(t,n,a);var s=ks;if(s&&t&&n){var u='link[rel="preload"][as="'+mi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+mi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+mi(a.imageSizes)+'"]')):u+='[href="'+mi(t)+'"]';var f=u;switch(n){case"style":f=Xs(t);break;case"script":f=qs(t)}if(!(Ei.has(f)||(t=P({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Ei.set(f,t),s.querySelector(u)!==null||n==="style"&&s.querySelector(pl(f))||n==="script"&&s.querySelector(ml(f))))){var v=s.createElement("link");Nn(v,"link",t),n==="style"&&(v[Le]=!0,v.onload=v.onerror=function(){La(v)}),Oe(v),s.head.appendChild(v)}}}function XM(t,n){ya.m(t,n);var a=ks;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+mi(s)+'"][href="'+mi(t)+'"]',f=u;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=qs(t)}if(!Ei.has(f)&&(t=P({rel:"modulepreload",href:t},n),Ei.set(f,t),a.querySelector(u)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(ml(f)))return}s=a.createElement("link"),Nn(s,"link",t),Oe(s),a.head.appendChild(s)}}}function qM(t,n,a){ya.S(t,n,a);var s=ks;if(s&&t){var u=ei(s).hoistableStyles,f=Xs(t);n=n||"default";var v=u.get(f);if(!v){var E={loading:0,preload:null};if(v=s.querySelector(pl(f)))E.loading=5;else{t=P({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Ei.get(f))&&Md(t,a);var F=v=s.createElement("link");Oe(F),Nn(F,"link",t),F._p=new Promise(function(et,ht){F.onload=et,F.onerror=ht}),F.addEventListener("load",function(){E.loading|=1}),F.addEventListener("error",function(){E.loading|=2}),E.loading|=4,nc(v,n,s)}v={type:"stylesheet",instance:v,count:1,state:E},u.set(f,v)}}}function YM(t,n){ya.X(t,n);var a=ks;if(a&&t){var s=ei(a).hoistableScripts,u=qs(t),f=s.get(u);f||(f=a.querySelector(ml(u)),f||(t=P({src:t,async:!0},n),(n=Ei.get(u))&&Ed(t,n),f=a.createElement("script"),Oe(f),Nn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function WM(t,n){ya.M(t,n);var a=ks;if(a&&t){var s=ei(a).hoistableScripts,u=qs(t),f=s.get(u);f||(f=a.querySelector(ml(u)),f||(t=P({src:t,async:!0,type:"module"},n),(n=Ei.get(u))&&Ed(t,n),f=a.createElement("script"),Oe(f),Nn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function lv(t,n,a,s){var u=(u=oe.current)?dl(u):null;if(!u)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Xs(a.href),n=ei(u).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Xs(a.href);var f=ei(u).hoistableStyles,v=f.get(t);if(v||(u=u.ownerDocument||u,v={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,v),(f=u.querySelector(pl(t)))?f._p||(v.instance=f,v.state.loading=5):(f=Ei.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ei.set(t,f)),jM(u,t,f,v.state))),n&&s===null)throw Error(r(528,""));return v}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=qs(a),n=ei(u).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Xs(t){return'href="'+mi(t)+'"'}function pl(t){return'link[rel="stylesheet"]['+t+"]"}function uv(t){return P({},t,{"data-precedence":t.precedence,precedence:null})}function jM(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Le]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Le]=!0,n.onload=n.onerror=La.bind(null,n),Nn(n,"link",a),Oe(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function qs(t){return'[src="'+mi(t)+'"]'}function ml(t){return"script[async]"+t}function cv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+mi(a.href)+'"]');if(s)return n.instance=s,Oe(s),s;var u=P({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),Oe(s),Nn(s,"style",u),nc(s,a.precedence,t),n.instance=s;case"stylesheet":u=Xs(a.href);var f=t.querySelector(pl(u));if(f)return n.state.loading|=4,n.instance=f,Oe(f),f;s=uv(a),(u=Ei.get(u))&&Md(s,u),f=(t.ownerDocument||t).createElement("link"),Oe(f);var v=f;return v._p=new Promise(function(E,F){v.onload=E,v.onerror=F}),Nn(f,"link",s),n.state.loading|=4,nc(f,a.precedence,t),n.instance=f;case"script":return f=qs(a.src),(u=t.querySelector(ml(f)))?(n.instance=u,Oe(u),u):(s=a,(u=Ei.get(f))&&(s=P({},a),Ed(s,u)),t=t.ownerDocument||t,u=t.createElement("script"),Oe(u),Nn(u,"link",s),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,nc(s,a.precedence,t));return n.instance}function nc(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=s.length?s[s.length-1]:null,f=u,v=0;v<s.length;v++){var E=s[v];if(E.dataset.precedence===n)f=E;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Md(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Ed(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var ic=null;function fv(t,n,a){if(ic===null){var s=new Map,u=ic=new Map;u.set(a,s)}else u=ic,s=u.get(a),s||(s=new Map,u.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var f=a[u];if(!(f[Ie]||f[Bt]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var v=f.getAttribute(n)||"";v=t+v;var E=s.get(v);E?E.push(f):s.set(v,[f])}}return s}function Td(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function ZM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function hv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function dv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function pv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function mv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=pv(n),t.suspenseyImages.push(n)),t=JM.bind(t),n.decode().then(t,t))}function KM(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Xs(s.href),f=n.querySelector(pl(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=gl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Oe(f);return}f=n.ownerDocument||n,s=uv(s),(u=Ei.get(u))&&Md(s,u),f=f.createElement("link"),Oe(f);var v=f;v._p=new Promise(function(E,F){v.onload=E,v.onerror=F}),Nn(f,"link",s),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=gl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var ac=0;function QM(t,n){return t.stylesheets&&t.count===0&&sc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&sc(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&ac===0&&(ac=62500*mM());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&sc(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>ac?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(u)}}:null}function gv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)sc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function gl(){this.count--,gv(this)}function JM(){this.imgCount--,gv(this)}var rc=null;function sc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,rc=new Map,n.forEach($M,t),rc=null,gl.call(t))}function $M(t,n){if(!(n.state.loading&4)){var a=rc.get(t);if(a)var s=a.get(null);else{a=new Map,rc.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var v=u[f];(v.nodeName==="LINK"||v.getAttribute("media")!=="not all")&&(a.set(v.dataset.precedence,v),s=v)}s&&a.set(null,s)}u=n.instance,v=u.getAttribute("data-precedence"),f=a.get(v)||s,f===s&&a.set(null,u),a.set(v,u),this.count++,s=gl.bind(this),u.addEventListener("load",s),u.addEventListener("error",s),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Ys={$$typeof:St,Provider:null,Consumer:null,_currentValue:C,_currentValue2:C,_threadCount:0};function t1(t,n,a,s,u,f,v,E,F){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Uo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Uo(0),this.hiddenUpdates=Uo(null),this.identifierPrefix=s,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=v,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=F,this.transitionTypes=null,this.incompleteTransitions=new Map}function _v(t,n,a,s,u,f,v,E,F,et,ht,bt){return t=new t1(t,n,a,v,F,et,ht,bt,E),n=1,f===!0&&(n|=24),f=jn(3,null,null,n),t.current=f,f.stateNode=t,n=Ff(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:s,isDehydrated:a,cache:n},kf(f),t}function vv(t){return t?(t=vs,t):vs}function xv(t,n,a,s,u,f){u=vv(u),s.context===null?s.context=u:s.pendingContext=u,s=Va(n),s.payload={element:a},f=f===void 0?null:f,f!==null&&(s.callback=f),a=ka(t,s,n),a!==null&&(Jn(a,t,n),Wo(a,t,n))}function Sv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function bd(t,n){Sv(t,n),(t=t.alternate)&&Sv(t,n)}function yv(t){if(t.tag===13||t.tag===31){var n=Ar(t,67108864);n!==null&&Jn(n,t,67108864),bd(t,67108864)}}function Mv(t){if(t.tag===13||t.tag===31){var n=li();n=gt(n);var a=Ar(t,n);a!==null&&Jn(a,t,n),bd(t,n)}}var Ws=!0;function e1(t,n,a,s){var u=H.T;H.T=null;var f=$.p;try{$.p=2,Ad(t,n,a,s)}finally{$.p=f,H.T=u}}function n1(t,n,a,s){var u=H.T;H.T=null;var f=$.p;try{$.p=8,Ad(t,n,a,s)}finally{$.p=f,H.T=u}}function Ad(t,n,a,s){if(Ws){var u=Rd(s);if(u===null)od(t,n,s,oc,a),Tv(t,s);else if(a1(u,t,n,a,s))s.stopPropagation();else if(Tv(t,s),n&4&&-1<i1.indexOf(t)){for(;u!==null;){var f=Me(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var v=pi(f.pendingLanes);if(v!==0){var E=f;for(E.pendingLanes|=2,E.entangledLanes|=2;v;){var F=1<<31-On(v);E.entanglements[1]|=F,v&=~F}Ji(f),(Fe&6)===0&&(Yu=K()+500,ul(0))}}break;case 31:case 13:E=Ar(f,2),E!==null&&Jn(E,f,2),Zu(),bd(f,2)}if(f=Rd(s),f===null&&od(t,n,s,oc,a),f===u)break;u=f}u!==null&&s.stopPropagation()}else od(t,n,s,null,a)}}function Rd(t){return t=hf(t),Cd(t)}var oc=null;function Cd(t){if(oc=null,t=Be(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return oc=t,null}function Ev(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(zt()){case Ft:return 2;case Zt:return 8;case Nt:case wt:return 32;case $t:return 268435456;default:return 32}default:return 32}}var wd=!1,er=null,nr=null,ir=null,_l=new Map,vl=new Map,ar=[],i1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Tv(t,n){switch(t){case"focusin":case"focusout":er=null;break;case"dragenter":case"dragleave":nr=null;break;case"mouseover":case"mouseout":ir=null;break;case"pointerover":case"pointerout":_l.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":vl.delete(n.pointerId)}}function xl(t,n,a,s,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:f,targetContainers:[u]},n!==null&&(n=Me(n),n!==null&&yv(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function a1(t,n,a,s,u){switch(n){case"focusin":return er=xl(er,t,n,a,s,u),!0;case"dragenter":return nr=xl(nr,t,n,a,s,u),!0;case"mouseover":return ir=xl(ir,t,n,a,s,u),!0;case"pointerover":var f=u.pointerId;return _l.set(f,xl(_l.get(f)||null,t,n,a,s,u)),!0;case"gotpointercapture":return f=u.pointerId,vl.set(f,xl(vl.get(f)||null,t,n,a,s,u)),!0}return!1}function bv(t){var n=Be(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,kt(t.priority,function(){Mv(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,kt(t.priority,function(){Mv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function lc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Rd(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);ff=s,a.target.dispatchEvent(s),ff=null}else return n=Me(a),n!==null&&yv(n),t.blockedOn=a,!1;n.shift()}return!0}function Av(t,n,a){lc(t)&&a.delete(n)}function r1(){wd=!1,er!==null&&lc(er)&&(er=null),nr!==null&&lc(nr)&&(nr=null),ir!==null&&lc(ir)&&(ir=null),_l.forEach(Av),vl.forEach(Av)}function uc(t,n){t.blockedOn===n&&(t.blockedOn=null,wd||(wd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,r1)))}var cc=null;function Rv(t){cc!==t&&(cc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){cc===t&&(cc=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],u=t[n+2];if(typeof s!="function"){if(Cd(s||a)===null)continue;break}var f=Me(a);f!==null&&(t.splice(n,3),n-=3,ch(f,{pending:!0,data:u,method:a.method,action:s},s,u))}}))}function js(t){function n(F){return uc(F,t)}er!==null&&uc(er,t),nr!==null&&uc(nr,t),ir!==null&&uc(ir,t),_l.forEach(n),vl.forEach(n);for(var a=0;a<ar.length;a++){var s=ar[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<ar.length&&(a=ar[0],a.blockedOn===null);)bv(a),a.blockedOn===null&&ar.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var u=a[s],f=a[s+1],v=u[Qt]||null;if(typeof f=="function")v||Rv(a);else if(v){var E=null;if(f&&f.hasAttribute("formAction")){if(u=f,v=f[Qt]||null)E=v.formAction;else if(Cd(u)!==null)continue}else E=v.action;typeof E=="function"?a[s+1]=E:(a.splice(s,3),s-=3),Rv(a)}}}function Cv(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(v){return u=v})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Dd(t){this._internalRoot=t}fc.prototype.render=Dd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=li();xv(a,s,t,n,null,null)},fc.prototype.unmount=Dd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;xv(t.current,2,null,t,null,null),Zu(),n[se]=null}};function fc(t){this._internalRoot=t}fc.prototype.unstable_scheduleHydration=function(t){if(t){var n=Lt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<ar.length&&n!==0&&n<ar[a].priority;a++);ar.splice(a,0,t),a===0&&bv(t)}};var wv=e.version;if(wv!=="19.3.1")throw Error(r(527,wv,"19.3.1"));$.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=g(n),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var s1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:H,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var hc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!hc.isDisabled&&hc.supportsFiber)try{Re=hc.inject(s1),nn=hc}catch{}}return yl.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,s="",u=v0,f=x0,v=S0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(v=n.onRecoverableError)),n=_v(t,1,!1,null,null,a,s,null,u,f,v,Cv),t[se]=n.current,sd(t),new Dd(n)},yl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var s=!1,u="",f=v0,v=x0,E=S0,F=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(v=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(F=a.formState)),n=_v(t,1,!0,n,a??null,s,u,F,f,v,E,Cv),n.context=vv(null),a=n.current,s=li(),s=gt(s),u=Va(s),u.callback=null,ka(a,u,s),a=s,n.current.lanes=a,Er(n,a),Ji(n),t[se]=n.current,sd(t),new fc(n)},yl.version="19.3.1",yl}var Fv;function g1(){if(Fv)return Ld.exports;Fv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Ld.exports=m1(),Ld.exports}var _1=g1();const ge=26,v1=4,x1=14,S1=5.5,Xx=-13,go=5.8,Id=go*3,y1=10,Nl=["Forest","Freight yard","Snow pass","Neon city"];function Kc(o){const e=Math.floor(Math.max(0,o)/y1);return{level:e,theme:e%Nl.length,name:Nl[e%Nl.length]}}function M1(o,e){const i=go+Math.max(0,o-Xx)*.017+e*.045;return i<=Id?i:Id+go*Math.log1p((i-Id)/go)}function E1(o){const e=o/go;return{label:(Math.floor(e*10+1e-9)/10).toFixed(1)+"×",progress:100*(e-Math.floor(e))}}const T1=(o,e,i)=>Math.max(e,Math.min(i,o)),Hv=o=>(o=T1(o,0,1),o*o*(3-2*o));function rn(o,e,i=null){const r=(i==null?void 0:i.fork)??v1;i==null||i.check;const l=24.6;if(o<=r||o>=l)return 0;const c=(i==null?void 0:i.peak)??10,h=(i==null?void 0:i.merge)??17,d=o<c?Hv((o-r)/(c-r)):o<h?1:1-Hv((o-h)/(l-h)),p=(i==null?void 0:i.shape)??0,g=(i==null?void 0:i.mirror)??1,_=p===1?e===g?3.9:6.7:p===2?4.65:p===3?6.1:S1,m=p===2?g*2.15*Math.sin(Math.PI*(o-r)/(l-r))*d:0;return e*_*d+m}function sr(o,e,i=0){let r=(o^Math.imul(e+101,2654435761)^Math.imul(i+1,2246822507))>>>0;return r=Math.imul(r^r>>>16,2146121005),r=Math.imul(r^r>>>15,2221713035),((r^r>>>16)>>>0)/4294967296}function gr(o,e){if(e<0)return null;const i=Kc(e),r=sr(o,e,4),l=e===3||e>=4&&r<.27+i.theme*.035,c=e===2||e>=4&&!l&&r<.45+i.theme*.035,h=e===0?1:sr(o,e,1)<.5?-1:1,d=e===0?"broken":["broken","crate","stalled"][Math.floor(sr(o,e,2)*3)],p=e===0?0:e===1?1:Math.floor(sr(o,e,5)*4),g=[4,3.1,5.6,4.7][p],_=[14,13.2,15.6,14.9][p],m=[10,8.8,11.5,10.4][p],x=[17,18.4,19.1,18][p];return{index:e,stage:i,shape:p,mirror:sr(o,e,6)<.5?-1:1,fork:g,check:_,peak:m,merge:x,safe:c?0:h,hazard:l||c?0:-h,risk:l?-h:0,kind:d,cargo:c?sr(o,e,3)<.5?1:-1:0,cycle:4.2-i.theme*.35+sr(o,e,7)*.7,offset:sr(o,e,8)}}function _o(o,e){const i=((e/o.cycle+o.offset)%1+1)%1,r=3.75*Math.cos(i*Math.PI*2);return{phase:i,position:r,blocked:Math.abs(r)<=1.9}}function Vc(o=1){return{seed:o>>>0,d:Xx,time:0,speed:go,score:0,cleared:0,risky:0,cargo:0,stage:0,dead:!1,reason:"",switches:0,selection:-1,target:0,locks:{},lastPass:-1,lastLock:-1,events:[]}}function b1(o){return o.dead?!1:(o.selection*=-1,o.switches++,o.events.push({type:"switch",index:o.target,side:o.selection}),!0)}function wa(o,e=o.d){const i=Math.floor(e/ge);return i<0?0:rn(e-i*ge,o.locks[i]??o.selection,gr(o.seed,i))}function A1(o,e){if(o.dead||!Number.isFinite(e)||e<=0)return o;const i=o.d,r=o.time,l=Math.min(e,.1);o.speed=M1(o.d,o.cleared);const c=i+o.speed*l;for(let d=Math.max(0,Math.floor(i/ge));d<=Math.floor(c/ge);d++){const p=gr(o.seed,d),g=d*ge+p.fork,_=d*ge+p.check;if(i<g&&c>=g&&o.lastLock<d&&(o.locks[d]=o.selection,o.lastLock=d,o.target=d+1,o.selection=o.locks[d],o.events.push({type:"lock",index:d,side:o.locks[d]}),delete o.locks[d-3]),i<_&&c>=_&&o.lastPass<d){const m=o.locks[d]??o.selection,x=r+(_-i)/o.speed;o.lastPass=d;const y=p.risk===m;if(p.hazard===m||y&&_o(p,x).blocked)return o.d=_-.02,o.time=x,o.dead=!0,o.reason=y?"Crossing train":{broken:"Broken rail",crate:"Track blocked",stalled:"Stopped train"}[p.kind],o.events.push({type:"crash",reason:o.reason,index:d}),o;const T=y?3:p.cargo===m?2:0;o.score+=1+T,o.cleared++,y?o.risky++:T&&o.cargo++,o.events.push({type:"clear",score:o.score,bonus:T,timed:y,index:d})}}o.d=c,o.time=r+l;const h=Kc(Math.floor(c/ge));return h.level!==o.stage&&(o.stage=h.level,o.events.push({type:"stage",...h})),o}function qx(o){const e=o.getContext("2d");let i=Vc(1),r="ready",l=1,c=1,h=1,d=1,p=1,g=1,_=0,m=[],x=new Map;const y=I=>(x.has(I)||x.set(I,gr(i.seed,I)),x.get(I)),T=(I,k,W=0)=>{let H=Math.sin(I*127.13+k*311.77+W*74.21)*43758.5453;return H-Math.floor(H)},R=(I,k,W)=>Math.max(k,Math.min(I,W));function M(){const I=o.getBoundingClientRect();l=I.width,c=I.height,g=Math.min(devicePixelRatio||1,2),o.width=Math.round(l*g),o.height=Math.round(c*g),h=Math.min(l/23,c/31,35),d=c/57,p=c*.735,e.setTransform(g,0,0,g,0,0)}const S=new ResizeObserver(M);S.observe(o),window.addEventListener("resize",M),M();function L(I,k){return[l/2+I*h,p-(k-i.d)*d]}function N(I,k,W,H,$,C=1){e.beginPath(),e.arc(I,k,Math.max(.01,W),0,Math.PI*2),e.fillStyle=H,e.fill(),$&&(e.strokeStyle=$,e.lineWidth=C,e.stroke())}function A(I,k,W,H,$,C,_t,j=1){e.beginPath(),e.roundRect(I,k,W,H,Math.max(0,Math.min($,W/2,H/2))),e.fillStyle=C,e.fill(),_t&&(e.lineWidth=j,e.strokeStyle=_t,e.stroke())}function O(I,k,W,H,$,C=1){e.beginPath(),e.moveTo(I,k),e.lineTo(W,H),e.strokeStyle=$,e.lineWidth=C,e.lineCap="round",e.stroke()}function G(I,k,W,H,$,C=900){e.font=C+" "+H+"px system-ui,sans-serif",e.fillStyle=$,e.textAlign="center",e.textBaseline="middle",e.fillText(I,k,W)}function P(I,k,W=0,H=0,$=ge){const C=y(I);let _t=!0;e.beginPath();for(let ft=H;ft<$+.001;ft+=.4){const[Mt,Ct]=L(rn(Math.min(ft,$),k,C)+W,I*ge+Math.min(ft,$));_t?(e.moveTo(Mt,Ct),_t=!1):e.lineTo(Mt,Ct)}const[j,Rt]=L(rn($,k,C)+W,I*ge+$);e.lineTo(j,Rt)}function V(I,k,W,H,$,C,_t,j=[]){P(I,k,W,H,$),e.strokeStyle=C,e.lineWidth=_t,e.lineCap="round",e.lineJoin="round",e.setLineDash(j),e.stroke(),e.setLineDash([])}const D=[{base:"#365641",stripe:"#9bbf7d0c",deep:"#203c30",bed:"#6d644d",edge:"#303c32",rail:"#c3c6b0"},{base:"#50504b",stripe:"#c7b28c14",deep:"#313d3b",bed:"#827665",edge:"#363a37",rail:"#d5c7ac"},{base:"#8aa9b2",stripe:"#d9f1f723",deep:"#648390",bed:"#66727a",edge:"#364b58",rail:"#e6f3ef"},{base:"#202a42",stripe:"#6b74a21b",deep:"#141f34",bed:"#42485c",edge:"#111c31",rail:"#9ab9ce"}];function U(I){return D[Kc(Math.floor(I/ge)).theme]}function B(I,k,W,H,$,C,_t){const j=(10+T(C,_t,4)*13)*H;if($===1){const Rt=["#b96344","#5c8e88","#c6a255","#6f8091"];if(W>.49){const ft=j*1.7,Mt=j*.95,Ct=Rt[Math.floor(T(C,_t,9)*Rt.length)];A(I-ft/2+2,k-Mt/2+3,ft,Mt,2,"#252c2a90"),A(I-ft/2,k-Mt/2,ft,Mt,2,Ct,"#333c39",Math.max(1,H));for(let jt=-3;jt<=3;jt++)O(I+jt*ft/8,k-Mt*.4,I+jt*ft/8,k+Mt*.4,"#333e3760",Math.max(1,H));O(I-ft*.43,k-Mt*.34,I+ft*.43,k-Mt*.34,"#fff0b655",Math.max(1,H))}else O(I-j*.7,k,I+j*.7,k,"#e1ce8660",Math.max(1,H*1.7)),O(I-j*.7,k+3*H,I-j*.7,k-3*H,"#e1ce8660",Math.max(1,H*1.7))}else if($===2)if(W>.57){N(I+j*.15,k+j*.2,j*.9,"#41657555");for(let Rt=0;Rt<3;Rt++){const ft=j*(.95-Rt*.21),Mt=k-j*.45*Rt;e.beginPath(),e.moveTo(I,Mt-ft*1),e.lineTo(I-ft,Mt+ft*.52),e.lineTo(I+ft,Mt+ft*.52),e.closePath(),e.fillStyle=Rt===0?"#315b66":"#426f7b",e.fill(),e.beginPath(),e.moveTo(I,Mt-ft),e.lineTo(I-ft*.52,Mt-.18*ft),e.lineTo(I+ft*.43,Mt-.08*ft),e.closePath(),e.fillStyle="#e2f2ef",e.fill()}}else A(I-j*.65,k-j*.35,j*1.24,j*.72,j*.22,"#577d8e"),A(I-j*.73,k-j*.48,j*1.2,j*.6,j*.2,"#e1f0ed");else if($===3){const Rt=["#304a69","#454568","#2e5663"],ft=T(C,_t,8)>.5?"#79e8de":"#f7a9c8",Mt=j*1.62,Ct=j*1.4,jt=Rt[Math.floor(T(C,_t,9)*3)];A(I-Mt/2+4,k-Ct/2+5,Mt,Ct,3,"#0c142761"),A(I-Mt/2,k-Ct/2,Mt,Ct,3,jt,"#536b91",1),A(I-Mt*.33,k-Ct*.29,Mt*.66,Ct*.58,2,"#17283e");for(let oe=-1;oe<=1;oe++)O(I-Mt*.26,k+oe*Ct*.19,I+Mt*.26,k+oe*Ct*.19,ft,Math.max(1,H));N(I-Mt*.36,k-Ct*.36,Math.max(1,H*1.2),ft)}else T(C,_t,8)>.37?(N(I+j*.2,k+j*.4,j*1.04,"#183b2c72"),N(I,k,j,"#254839"),N(I-j*.18,k-j*.18,j*.83,W>.72?"#5b7e43":"#477049"),N(I-j*.45,k-j*.34,j*.43,W>.72?"#77954e":"#5f8a50"),N(I+j*.35,k+j*.17,j*.38,"#385a3c")):(A(I-j*.64,k-j*.33,j*1.2,j*.7,j*.25,"#223b3066"),A(I-j*.7,k-j*.49,j*1.15,j*.65,j*.25,"#82907b"),O(I-j*.47,k-j*.34,I,k-j*.41,"#a7b49b",1.3*H))}function ut(){const I=Math.floor(-l/(2*h))-2,k=-I,W=Math.floor(i.d-26),H=Math.ceil(i.d+59);e.fillStyle=U(i.d).base,e.fillRect(0,0,l,c);for(let j=Math.floor(W/2)*2;j<=H;j+=2){const[,Rt]=L(0,j),ft=U(j);e.fillStyle=ft.base,e.fillRect(0,Rt-d*2,l,d*2+1),T(j,1)>.5&&(e.fillStyle=ft.stripe,e.fillRect(0,Rt-d*2,l,d*2))}const[$]=L(-9.4,0),[C]=L(9.4,0),_t=e.createLinearGradient($,0,C,0);_t.addColorStop(0,"#968b5c00"),_t.addColorStop(.18,"#7c795233"),_t.addColorStop(.5,"#a797642d"),_t.addColorStop(.82,"#7c795233"),_t.addColorStop(1,"#968b5c00"),e.fillStyle=_t,e.fillRect($,0,C-$,c);for(let j=Math.floor(W/3)*3;j<=H;j+=3)for(let Rt=Math.floor(I/3);Rt<=Math.ceil(k/3);Rt++){const ft=Rt*3+(T(Rt,j,1)-.5)*2.4,Mt=j+(T(Rt,j,2)-.5)*2.4,[Ct,jt]=L(ft,Mt);if(Ct<-40||Ct>l+40||jt<-45||jt>c+45)continue;const oe=T(Rt,j,3),de=R(h/18,.55,1.6),z=Kc(Math.floor(Mt/ge)).theme,b=y(Math.floor(Mt/ge)),ot=(b==null?void 0:b.risk)&&Math.abs(Mt-b.index*ge-b.check)<3;if(Math.abs(ft)>(ot?10.25:8.9)&&oe>.41)B(Ct,jt,oe,de,z,Rt,j);else if(oe>.55||Math.abs(ft)>9){const yt=z===2?"#e3f7f4a0":z===3?"#7997c159":oe>.82?"#a6af6470":"#20382e6e";O(Ct-2*de,jt+2*de,Ct-3*de,jt-1*de,yt,1.25*de),O(Ct,jt+2*de,Ct+1*de,jt-3*de,yt,1.25*de),O(Ct+2*de,jt+2*de,Ct+4*de,jt-1*de,yt,1.25*de)}}}function pt(I,k){if(k.risk)return;const W=k.check+1,H=(rn(W,-1,k)+rn(W,1,k))/2,[$,C]=L(H,I*ge+W),_t=R(h/19,.48,1.6),j=k.stage.theme;if(!(C<-45||C>c+45))if(j===0){const Rt=h*.98;e.beginPath(),e.ellipse($,C,Rt*1.5,Rt*.72,-.18,0,Math.PI*2),e.fillStyle="#263f34",e.fill(),e.beginPath(),e.ellipse($,C-Rt*.07,Rt*1.36,Rt*.62,-.18,0,Math.PI*2),e.fillStyle="#71978b",e.fill(),O($-Rt*.78,C-Rt*.12,$-Rt*.18,C-Rt*.24,"#b0c7a27a",Math.max(1,h*.07)),N($+Rt*.66,C-Rt*.1,Rt*.28,"#b7bd88")}else if(j===1){const Rt=h*2.55,ft=d*2.35;A($-Rt/2,C-ft/2,Rt,ft,3,"#343e3c","#9b8f74",1.2),A($-Rt*.4,C-ft*.36,Rt*.8,ft*.72,2,"#bd9860");for(let Mt=-2;Mt<=2;Mt++)O($+Mt*Rt*.15,C-ft*.32,$+Mt*Rt*.15,C+ft*.32,"#6f6650",Math.max(1,_t));O($-Rt*.37,C-ft*.33,$+Rt*.37,C-ft*.33,"#f2dca366",1.2)}else j===2?(B($-h*.6,C,.82,_t*.76,j,I,4),B($+h*.85,C+d*.51,.45,_t*.74,j,I+1,5)):(B($,C,.76,_t*.9,j,I,6),N($+h*1.15,C-d*.6,h*.13,"#c8f4db"))}function vt(I,k,W,H){e.save(),e.translate(I,k),e.rotate(W),A(-H*.95,-Math.max(1.3,d*.21),H*1.9,Math.max(2.5,d*.42),1.15,"#342f29"),A(-H*.91,-Math.max(1.3,d*.21),H*1.82,Math.max(1.2,d*.18),1,"#8a7960"),e.restore()}function St(){const I=Math.max(0,Math.floor((i.d-23)/ge)),k=Math.ceil((i.d+58)/ge),W=R(h,.01,35);for(let H=I;H<=k;H++)pt(H,y(H));if(i.d<23){const[H,$]=L(0,-60),[,C]=L(0,0);O(H,$,H,C,"#364137",W*2.65)}for(let H=I;H<=k;H++)for(const $ of[-1,1])V(H,$,0,0,ge,D[y(H).stage.theme].edge,W*2.7);if(i.d<23){const[H,$]=L(0,-60),[,C]=L(0,0);O(H,$,H,C,"#695f4b",W*2.28)}for(let H=I;H<=k;H++)for(const $ of[-1,1])V(H,$,0,0,ge,D[y(H).stage.theme].bed,W*2.25);if(i.d<23){const[,H]=L(0,-60),[,$]=L(0,0);for(let C=-59;C<0;C+=1.2){const[_t,j]=L(0,C);j>c+15||vt(_t,j,0,W)}for(let C of[-.59,.59]){const[_t]=L(C,0);O(_t,H,_t,$,"#283a32",Math.max(2.4,W*.21)),O(_t-.55,H,_t-.55,$,"#c1c6ae",Math.max(1,W*.105))}}for(let H=I;H<=k;H++){const $=y(H);for(let _t=.35;_t<ge;_t+=1.16)for(let j of[-1,1]){if(j===1&&(_t<=$.fork||_t>=24.6))continue;const[Rt,ft]=L(rn(_t,j,$),H*ge+_t),Mt=(rn(_t+.16,j,$)-rn(_t-.16,j,$))*h;ft<-20||ft>c+20||vt(Rt,ft,Math.atan2(Mt,.32*d),W)}for(const _t of[-1,1])for(let j of[-.59,.59])V(H,_t,j,0,ge,"#2d3a31",Math.max(2.4,W*.22)),V(H,_t,j-.035,0,ge,D[$.stage.theme].rail,Math.max(1.1,W*.105));const C=H===i.target?i.selection:i.locks[H];if(C&&H>=i.lastPass){const _t=H===i.target;V(H,C,0,$.fork+.3,$.check+2.6,_t?"#f9cc64":"#e1b65d68",Math.max(1.5,W*.15),[Math.max(3,d*.65),Math.max(3,d*.72)])}}for(let H=I;H<=k;H++)Yt(H)}function Q(I,k,W,H,$){const[C,_t]=L(H,$),j=R(h*.62,5,18),Rt=.6+.4*Math.sin(_*5+I);let ft=C+k*h*1.18;O(ft,_t,ft,_t+j*1.5,"#203d30",Math.max(2,j*.22)),O(C+k*h*.72,_t+j*1.12,ft,_t+j*1.12,"#9d976e",Math.max(2,j*.15)),A(ft-j*.73,_t-j*1.15,j*1.46,j*1.75,j*.3,"#1a3029","#a9b294",Math.max(1,j*.09)),N(ft,_t-j*.25,j*.55,W?"#b0f4a2":"#ff7964",W?"#76b57c":"#a74638",Math.max(1,j*.07)),e.save(),e.globalAlpha=Rt*.27,N(ft,_t-j*.25,j*.78,W?"#b0f4a2":"#fa6d58"),e.restore();const Mt=j*.24,Ct=_t-j*.25;W?(O(ft-Mt,Ct,ft-Mt*.25,Ct+Mt*.8,"#224632",Math.max(1.3,j*.13)),O(ft-Mt*.25,Ct+Mt*.8,ft+Mt,Ct-Mt,"#224632",Math.max(1.3,j*.13))):(O(ft-Mt,Ct-Mt,ft+Mt,Ct+Mt,"#772b25",Math.max(1.3,j*.13)),O(ft+Mt,Ct-Mt,ft-Mt,Ct+Mt,"#772b25",Math.max(1.3,j*.13)))}function ct(I,k,W,H,$,C=!1,_t=!1){e.save(),e.translate(I,k),e.rotate($),A(-W*.53+2,-H*.46+3,W*1.13,H,Math.min(W,H)*.18,"#10281e91");for(let j of[-1,1])for(let Rt of[-.31,.24])A(j*W*.5-W*.12,H*Rt,W*.24,H*.21,W*.08,"#172b24","#a0a58d",.7);if(_t){A(-W*.45,-H*.47,W*.9,H*.94,W*.12,"#98703d","#f3c779",1.2),A(-W*.33,-H*.37,W*.66,H*.74,W*.08,"#634c32");for(let j of[-.21,0,.21])O(-W*.3,H*j,W*.3,H*j,"#b99157",Math.max(1,W*.06))}else{A(-W*.47,-H*.49,W*.94,H*.98,W*.16,C?"#a04f40":"#b87920","#2a3d2a",1.5),A(-W*.42,-H*.48,W*.84,H*.87,W*.15,C?"#ed7a56":"#f4c24f",C?"#f9b082":"#fff09d",Math.max(1,W*.065)),A(-W*.31,H*.05,W*.62,H*.31,W*.07,C?"#874638":"#b46e32"),A(-W*.31,-H*.27,W*.62,H*.2,W*.075,"#345b54","#ebefbd",Math.max(.9,W*.048)),A(-W*.23,-H*.25,W*.34,H*.11,W*.05,"#a9d9bd"),N(0,H*.14,W*.19,C?"#6d372c":"#5b6340","#e3d4a4",Math.max(.8,W*.04)),O(-W*.28,-H*.4,W*.28,-H*.4,C?"#eedba7":"#fff0b2",Math.max(1.4,W*.1));for(const j of[-1,1])N(j*W*.26,-H*.39,W*.085,"#fffac5");O(-W*.33,H*.37,W*.33,H*.37,"#374a32",Math.max(1.2,W*.065))}e.restore()}function q(I,k){if(!k.hazard)return;const W=k.hazard,[H,$]=L(rn(k.check,W,k),I*ge+k.check),C=h*1.88,_t=d*2.5;if(k.kind==="stalled"){ct(H,$,C*.78,Math.max(_t,22),0,!0);return}if(k.kind==="broken"){A(H-C*.66,$-_t*.56,C*1.32,_t*1.16,3,"#253b31","#273e31",1);for(const Rt of[-1,1])O(H+Rt*C*.31,$-_t*.6,H+Rt*C*.38,$-_t*.2,"#bfc5a4",Math.max(1.5,h*.105)),O(H+Rt*C*.31,$+_t*.6,H+Rt*C*.23,$+_t*.2,"#a0a791",Math.max(1.5,h*.105))}else for(const Rt of[-.32,.32]){const ft=C*.51,Mt=Math.max(8,_t*.75);A(H+Rt*C-ft/2,$-Mt/2,ft,Mt,2,"#97703f","#e0b76d",1.1),O(H+Rt*C-ft*.4,$-Mt*.4,H+Rt*C+ft*.4,$+Mt*.4,"#5c4834",Math.max(1,C*.07))}const j=$-_t*.78;A(H-C*.66,j-3,C*1.32,Math.max(5,d*.42),2,"#d45d49","#f3b172",1);for(let Rt=-2;Rt<=2;Rt++){const ft=H+Rt*C*.24;O(ft-2,j+1,ft+2,j-2,"#ffe2a1",Math.max(1,h*.08))}}function dt(I,k,W,H){N(I,k,H*1.4,"#f5cf6933"),e.save(),e.translate(I,k),e.rotate(Math.PI/4),A(-H*.65,-H*.65,H*1.3,H*1.3,H*.22,"#f7ce66","#fff0b7",1.4),e.restore(),G(W,I,k,Math.max(9,H*.88),"#523d25")}function At(I,k){const W=k.risk;if(!W)return;const H=rn(k.check,W,k),$=I*ge+k.check,[C,_t]=L(H,$),j=R(h,5,35),[Rt]=L(H-4.9,$),[ft]=L(H+4.9,$),Mt=j*.83;O(Rt,_t,ft,_t,"#27353a",Mt*1.3);for(let oe=Rt+j*.3;oe<ft;oe+=j*.63)O(oe,_t-Mt*.46,oe,_t+Mt*.46,"#897b6c",Math.max(1.3,j*.1));for(let oe of[-.29,.29])O(Rt,_t+oe*Mt,ft,_t+oe*Mt,"#bec7b4",Math.max(1,j*.08));A(C-j*.98,_t-Mt*.72,j*1.96,Mt*1.44,1.5,"#5a5d50","#dcbd77",1);for(let oe=-2;oe<=2;oe++)O(C+oe*j*.38-2,_t-Mt*.48,C+oe*j*.38+2,_t-Mt*.22,"#efcd83",Math.max(1,j*.055));const Ct=_o(k,i.time),jt=Math.sin(Ct.phase*Math.PI*2)>0?-Math.PI/2:Math.PI/2;ct(C+Ct.position*h,_t,Math.max(11,h*.93),Math.max(15,h*2.4),jt,!0)}function Pt(I,k){const W=k.risk,H=k.fork+(k.check-k.fork)*.61,[$,C]=L(rn(H,W,k),I*ge+H),_t=R(h*.9,10,24),j=R($+W*h*1.42,_t+3,l-_t-3),Rt=Math.max(0,(I*ge+k.check-i.d)/i.speed),ft=_o(k,i.time+Rt),Mt=_o(k,i.time);O(j,C,j,C+_t*1.6,"#283c32",Math.max(2,_t*.18)),O($+W*h*.67,C+_t*.9,j,C+_t*.9,"#c6a76b",Math.max(1.2,_t*.13)),N(j,C,_t*1.07,"#202c2b","#f5cb71",Math.max(1.2,_t*.12));for(let z=0;z<48;z++){const b=z/48*2*Math.PI-Math.PI/2,ot=(z+1)/48*2*Math.PI-Math.PI/2;e.beginPath(),e.arc(j,C,_t*.83,b,ot+.015),e.strokeStyle=Math.abs(3.75*Math.cos((z+.5)/48*2*Math.PI))<=1.9?"#f27867":"#a5e6a1",e.lineWidth=Math.max(2,_t*.23),e.stroke()}const Ct=ft.phase*Math.PI*2-Math.PI/2;O(j,C,j+Math.cos(Ct)*_t*.68,C+Math.sin(Ct)*_t*.68,"#fff4d4",Math.max(1.5,_t*.15)),N(j,C,_t*.14,"#fff1c4");const jt=C-_t*1.6,oe=Math.max(27,_t*2.1),de=Math.max(14,_t*.82);A(j-oe/2,jt-de/2,oe,de,4,"#eec262","#fff0bd",.8),G("+4",j,jt,Math.max(10,_t*.65),"#333421"),N(j,C+_t*1.37,Math.max(2.5,_t*.2),Mt.blocked?"#ff7964":"#b0f4a2","#1e342c",.7)}function Yt(I){const k=y(I);if(k){k.risk&&At(I,k);for(const W of[-1,1]){if(k.risk===W){Pt(I,k);continue}const H=k.fork+(k.check-k.fork)*.61;Q(I,W,k.hazard!==W,rn(H,W,k),I*ge+H)}if(q(I,k),k.cargo&&i.lastPass<I){const[W,H]=L(rn(k.check,k.cargo,k),I*ge+k.check);dt(W,H,"+2",R(h*.55,6,18))}if(I===i.target){const[W,H]=L(0,I*ge+k.fork),$=R(h*.64,6,18);N(W,H,$*1.35,"#eac05a33","#f5d678",Math.max(1.1,$*.12)),N(W,H,$*.75,"#f7cb65","#fff2c5",1.2),O(W-$*.26*i.selection,H+$*.3,W+$*.36*i.selection,H-$*.32,"#344331",Math.max(2,$*.22)),N(W-$*.26*i.selection,H+$*.3,$*.14,"#344331");let C=i.selection,_t=k.fork+(k.peak-k.fork)*.55;const[j,Rt]=L(rn(_t,C,k),I*ge+_t),ft=R(h*.48,4,10);e.beginPath(),e.moveTo(j+C*ft,Rt-ft),e.lineTo(j-C*ft,Rt-ft*.2),e.lineTo(j+C*ft*.12,Rt+ft),e.closePath(),e.fillStyle="#ffd36c",e.fill()}}}function ue(I,k,W,H){for(let $=0;$<W;$++){const C=T($,_*100,H==="crash"?2:1)*Math.PI*2,_t=15+T($,_,5)*55;m.push({x:I,z:k,vx:Math.cos(C)*_t,vy:Math.sin(C)*_t,dx:0,dy:0,age:0,lifetime:.35+T($,_,8)*.55,r:1.5+T($,_,9)*3.5,c:H==="crash"?["#ff7863","#f4c968","#394b36"][$%3]:["#fff8c6","#f6d36c","#b3f1a2"][$%3]})}}function X(I){for(const k of m){k.age+=I,k.dx+=k.vx*I,k.dy+=k.vy*I,k.vy+=24*I;const[W,H]=L(k.x,k.z);e.globalAlpha=Math.max(0,1-k.age/k.lifetime),N(W+k.dx,H+k.dy,k.r,k.c)}e.globalAlpha=1,m=m.filter(k=>k.age<k.lifetime)}function Y(){function I(j){return Math.atan2((wa(i,j+.1)-wa(i,j-.1))*h,.2*d)}const k=Math.max(12,h*1.5),W=Math.max(20,d*3.3),[H,$]=L(wa(i,i.d-3.65),i.d-3.65),[C,_t]=L(wa(i),i.d);if(O(C,_t,H,$,"#283d2c",Math.max(2,h*.15)),ct(H,$,k*.92,W*.79,I(i.d-3.65),!1,!0),!i.dead&&r!=="paused"){const j=_*2.3%1;N(C+Math.sin(_*3)*2,_t+W*.27+j*14,k*.12*(1+j),"rgba(225,232,194,"+(1-j)*.28+")")}ct(C,_t,k,W,I(i.d),!1)}function xt(I){if(l<2||c<2)return;if(x.size>32){const W=Math.floor(i.d/ge);for(const H of x.keys())H<W-4&&x.delete(H)}e.setTransform(g,0,0,g,0,0),ut(),St(),Y(),X(I);const k=e.createRadialGradient(l/2,c*.5,c*.12,l/2,c*.5,Math.max(l,c)*.69);k.addColorStop(.3,"#0c261d00"),k.addColorStop(1,"#0b241e63"),e.fillStyle=k,e.fillRect(0,0,l,c)}function rt(I,k,W,H){i.seed!==I.seed&&(x.clear(),m=[]),i=I,r=k,_=W,xt(H)}return{draw:rt,burst(I,k,W,H,$){_=$,ue(I,k,W,H)},reset(){x.clear(),m=[]},dispose(){S.disconnect(),window.removeEventListener("resize",M)}}}function R1(o=!0){let e=o,i=null;function r(){if(e)try{i??(i=new(window.AudioContext||window.webkitAudioContext)),i.state==="suspended"&&i.resume().catch(()=>{})}catch{}}function l(h,d="sine",p=.065){if(!(!e||!i||i.state!=="running"))for(const[g,_,m]of h){const x=i.createOscillator(),y=i.createGain(),T=i.currentTime+_;x.type=d,x.frequency.setValueAtTime(g,T),y.gain.setValueAtTime(1e-4,T),y.gain.exponentialRampToValueAtTime(p,T+.012),y.gain.exponentialRampToValueAtTime(1e-4,T+m),x.connect(y),y.connect(i.destination),x.start(T),x.stop(T+m+.02)}}function c(h){h==="switch"&&l([[420,0,.055],[570,.035,.055]],"triangle",.042),h==="clear"&&l([[630,0,.1],[820,.075,.11]],"sine",.052),h==="stage"&&l([[392,0,.15],[523,.1,.13],[659,.2,.14],[784,.3,.25]],"triangle",.055),h==="risk"&&l([[440,0,.07],[660,.055,.09],[880,.13,.17]],"triangle",.06),h==="record"&&l([[523,0,.1],[659,.1,.12],[784,.2,.22]],"triangle"),h==="crash"&&l([[150,0,.22],[87,.07,.24]],"triangle",.1)}return{unlock:r,play:c,setEnabled(h){e=h},dispose(){i&&i.state!=="closed"&&i.close().catch(()=>{})}}}const dc=(o,e)=>{try{return localStorage.getItem(o)??e}catch{return e}},pc=(o,e)=>{try{localStorage.setItem(o,String(e))}catch{}},C1=(o,e,i)=>Math.max(e,Math.min(o,i)),w1={mode:"ready",score:0,best:0,stage:1,stageName:"Forest",pace:"1.0×",progress:0,nextSide:"LEFT",kind:"clear",sound:!0,tutorial:!1,riskHint:!1,feedback:"",record:!1,reason:"",risky:0};function D1(o,e,{rendererFactory:i=qx}={}){let r=Math.max(0,Number(dc("switchyard-best",0))||0),l=dc("switchyard-sound","on")!=="off",c=dc("switchyard-learned","no")==="yes",h=dc("switchyard-timing-learned","no")==="yes",d=Vc(1),p="ready",g=0,_=0,m=!1,x=0,y=0,T=1,R="",M=0,S=0,L=!1;const N=i(o),A=R1(l),O=dt=>A.play(dt);function G(){if(L)return;const dt=gr(d.seed,d.target),At=d.selection,Pt=dt.risk===At?"timed":dt.hazard===At?"blocked":"clear",Yt=(At<0?"LEFT":"RIGHT")+(Pt==="timed"?" · TIMED +4":Pt==="blocked"?" · BLOCKED":dt.cargo===At?" · CARGO +2":" · CLEAR"),ue=E1(d.speed);e({mode:p,score:d.score,best:r,stage:d.stage+1,stageName:Nl[d.stage%Nl.length],pace:ue.label,progress:ue.progress,nextSide:Yt,kind:Pt,sound:l,tutorial:p==="running"&&!c,riskHint:p==="running"&&!!dt.risk&&c&&!h,feedback:R,record:m,reason:d.reason,risky:d.risky})}function P(dt){p=dt,G()}function V(dt){R=dt,x=_+1.35}function D(){A.unlock(),d=Vc(T++),N.reset(),m=!1,x=0,R="",g=performance.now(),P("running"),O("switch")}function U(){d=Vc(T),N.reset(),R="",x=0,P("ready")}function B(){A.unlock(),p==="ready"?D():p==="running"?(b1(d),c||(c=!0,pc("switchyard-learned","yes")),G()):p==="over"&&_-y>.28&&D()}function ut(){p==="running"?(R="",P("paused")):p==="paused"&&(A.unlock(),g=performance.now(),P("running"))}function pt(){l=!l,pc("switchyard-sound",l?"on":"off"),A.setEnabled(l),l&&(A.unlock(),O("switch")),G()}function vt(dt,At){N.burst(wa(d),d.d,dt,At,_)}function St(){for(const dt of d.events){if(dt.type==="switch"&&O("switch"),dt.type==="lock"&&gr(d.seed,dt.index).risk&&!h&&(h=!0,pc("switchyard-timing-learned","yes")),dt.type==="clear"){vt(dt.timed?20:10,dt.bonus?"cargo":"clear");const At=d.score>r;At&&(r=d.score,pc("switchyard-best",r)),dt.timed?(V("+4 · TIMED CROSSING"),O("risk")):dt.bonus?(V("+3 · BONUS CARGO"),O("clear")):At&&!m?(V("NEW BEST!"),O("record")):O("clear"),At&&(m=!0)}dt.type==="stage"&&(V("STAGE "+(dt.level+1)+" · "+dt.name.toUpperCase()),vt(22,"cargo"),O("stage")),dt.type==="crash"&&(O("crash"),vt(26,"crash"),p="crashing",y=_+.48)}d.events.length=0,G()}function Q(dt){if(L)return;_=dt/1e3;const At=g?C1((dt-g)/1e3,0,.07):0;g=dt,p==="running"&&(A1(d,At),d.events.length&&St(),_>=M&&(G(),M=_+.16)),p==="crashing"&&_>=y&&(y=_,P("over")),x&&_>x&&(R="",x=0,G()),N.draw(d,p,_,p==="paused"?0:At),S=requestAnimationFrame(Q)}function ct(dt){var At,Pt,Yt;if(!(dt.repeat||((At=dt.target)==null?void 0:At.id)==="sound"||(Yt=(Pt=dt.target)==null?void 0:Pt.classList)!=null&&Yt.contains("camera-button")))if(["Space","ArrowLeft","ArrowRight"].includes(dt.code)){if(dt.preventDefault(),p==="paused"){ut();return}if(p==="running"&&dt.code!=="Space"){const ue=dt.code==="ArrowLeft"?-1:1;d.selection!==ue&&B()}else B()}else(dt.code==="Escape"||dt.code==="KeyP")&&(dt.preventDefault(),ut())}function q(){document.hidden&&p==="running"&&ut()}return document.addEventListener("keydown",ct),document.addEventListener("visibilitychange",q),G(),S=requestAnimationFrame(Q),{start:D,menu:U,action:B,pause:ut,toggleSound:pt,dispose(){L=!0,cancelAnimationFrame(S),document.removeEventListener("keydown",ct),document.removeEventListener("visibilitychange",q),N.dispose(),A.dispose()}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const sm="179",U1=0,Gv=1,N1=2,Yx=1,L1=2,Ra=3,_r=0,ti=1,Ca=2,pr=0,vo=1,Vv=2,kv=3,Xv=4,O1=5,$r=100,z1=101,P1=102,I1=103,B1=104,F1=200,H1=201,G1=202,V1=203,vp=204,xp=205,k1=206,X1=207,q1=208,Y1=209,W1=210,j1=211,Z1=212,K1=213,Q1=214,Sp=0,yp=1,Mp=2,yo=3,Ep=4,Tp=5,bp=6,Ap=7,Wx=0,J1=1,$1=2,mr=0,tE=1,eE=2,nE=3,jx=4,iE=5,aE=6,rE=7,Zx=300,Mo=301,Eo=302,Rp=303,Cp=304,ef=306,wp=1e3,es=1001,Dp=1002,hi=1003,sE=1004,mc=1005,ta=1006,Bd=1007,ns=1008,aa=1009,Kx=1010,Qx=1011,zl=1012,om=1013,rs=1014,ea=1015,Gl=1016,lm=1017,um=1018,Pl=1020,Jx=35902,$x=1021,tS=1022,Hi=1023,Il=1026,Bl=1027,cm=1028,fm=1029,eS=1030,hm=1031,dm=1033,kc=33776,Xc=33777,qc=33778,Yc=33779,Up=35840,Np=35841,Lp=35842,Op=35843,zp=36196,Pp=37492,Ip=37496,Bp=37808,Fp=37809,Hp=37810,Gp=37811,Vp=37812,kp=37813,Xp=37814,qp=37815,Yp=37816,Wp=37817,jp=37818,Zp=37819,Kp=37820,Qp=37821,Wc=36492,Jp=36494,$p=36495,nS=36283,tm=36284,em=36285,nm=36286,oE=3200,lE=3201,iS=0,uE=1,dr="",$n="srgb",To="srgb-linear",Qc="linear",je="srgb",Zs=7680,qv=519,cE=512,fE=513,hE=514,aS=515,dE=516,pE=517,mE=518,gE=519,im=35044,Yv="300 es",na=2e3,Jc=2001;class Ao{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const l=r[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,e);e.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Wv=1234567;const Ll=Math.PI/180,Fl=180/Math.PI;function Da(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(In[o&255]+In[o>>8&255]+In[o>>16&255]+In[o>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[i&63|128]+In[i>>8&255]+"-"+In[i>>16&255]+In[i>>24&255]+In[r&255]+In[r>>8&255]+In[r>>16&255]+In[r>>24&255]).toLowerCase()}function De(o,e,i){return Math.max(e,Math.min(i,o))}function pm(o,e){return(o%e+e)%e}function _E(o,e,i,r,l){return r+(o-e)*(l-r)/(i-e)}function vE(o,e,i){return o!==e?(i-o)/(e-o):0}function Ol(o,e,i){return(1-i)*o+i*e}function xE(o,e,i,r){return Ol(o,e,1-Math.exp(-i*r))}function SE(o,e=1){return e-Math.abs(pm(o,e*2)-e)}function yE(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function ME(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function EE(o,e){return o+Math.floor(Math.random()*(e-o+1))}function TE(o,e){return o+Math.random()*(e-o)}function bE(o){return o*(.5-Math.random())}function AE(o){o!==void 0&&(Wv=o);let e=Wv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function RE(o){return o*Ll}function CE(o){return o*Fl}function wE(o){return(o&o-1)===0&&o!==0}function DE(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function UE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function NE(o,e,i,r,l){const c=Math.cos,h=Math.sin,d=c(i/2),p=h(i/2),g=c((e+r)/2),_=h((e+r)/2),m=c((e-r)/2),x=h((e-r)/2),y=c((r-e)/2),T=h((r-e)/2);switch(l){case"XYX":o.set(d*_,p*m,p*x,d*g);break;case"YZY":o.set(p*x,d*_,p*m,d*g);break;case"ZXZ":o.set(p*m,p*x,d*_,d*g);break;case"XZX":o.set(d*_,p*T,p*y,d*g);break;case"YXY":o.set(p*y,d*_,p*T,d*g);break;case"ZYZ":o.set(p*T,p*y,d*_,d*g);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function Bi(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function qe(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const LE={DEG2RAD:Ll,RAD2DEG:Fl,generateUUID:Da,clamp:De,euclideanModulo:pm,mapLinear:_E,inverseLerp:vE,lerp:Ol,damp:xE,pingpong:SE,smoothstep:yE,smootherstep:ME,randInt:EE,randFloat:TE,randFloatSpread:bE,seededRandom:AE,degToRad:RE,radToDeg:CE,isPowerOfTwo:wE,ceilPowerOfTwo:DE,floorPowerOfTwo:UE,setQuaternionFromProperEuler:NE,normalize:qe,denormalize:Bi};class _e{constructor(e=0,i=0){_e.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=De(this.x,e.x,i.x),this.y=De(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=De(this.x,e,i),this.y=De(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(De(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(De(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),c=this.x-e.x,h=this.y-e.y;return this.x=c*r-h*l+e.x,this.y=c*l+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vl{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,c,h,d){let p=r[l+0],g=r[l+1],_=r[l+2],m=r[l+3];const x=c[h+0],y=c[h+1],T=c[h+2],R=c[h+3];if(d===0){e[i+0]=p,e[i+1]=g,e[i+2]=_,e[i+3]=m;return}if(d===1){e[i+0]=x,e[i+1]=y,e[i+2]=T,e[i+3]=R;return}if(m!==R||p!==x||g!==y||_!==T){let M=1-d;const S=p*x+g*y+_*T+m*R,L=S>=0?1:-1,N=1-S*S;if(N>Number.EPSILON){const O=Math.sqrt(N),G=Math.atan2(O,S*L);M=Math.sin(M*G)/O,d=Math.sin(d*G)/O}const A=d*L;if(p=p*M+x*A,g=g*M+y*A,_=_*M+T*A,m=m*M+R*A,M===1-d){const O=1/Math.sqrt(p*p+g*g+_*_+m*m);p*=O,g*=O,_*=O,m*=O}}e[i]=p,e[i+1]=g,e[i+2]=_,e[i+3]=m}static multiplyQuaternionsFlat(e,i,r,l,c,h){const d=r[l],p=r[l+1],g=r[l+2],_=r[l+3],m=c[h],x=c[h+1],y=c[h+2],T=c[h+3];return e[i]=d*T+_*m+p*y-g*x,e[i+1]=p*T+_*x+g*m-d*y,e[i+2]=g*T+_*y+d*x-p*m,e[i+3]=_*T-d*m-p*x-g*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,c=e._z,h=e._order,d=Math.cos,p=Math.sin,g=d(r/2),_=d(l/2),m=d(c/2),x=p(r/2),y=p(l/2),T=p(c/2);switch(h){case"XYZ":this._x=x*_*m+g*y*T,this._y=g*y*m-x*_*T,this._z=g*_*T+x*y*m,this._w=g*_*m-x*y*T;break;case"YXZ":this._x=x*_*m+g*y*T,this._y=g*y*m-x*_*T,this._z=g*_*T-x*y*m,this._w=g*_*m+x*y*T;break;case"ZXY":this._x=x*_*m-g*y*T,this._y=g*y*m+x*_*T,this._z=g*_*T+x*y*m,this._w=g*_*m-x*y*T;break;case"ZYX":this._x=x*_*m-g*y*T,this._y=g*y*m+x*_*T,this._z=g*_*T-x*y*m,this._w=g*_*m+x*y*T;break;case"YZX":this._x=x*_*m+g*y*T,this._y=g*y*m+x*_*T,this._z=g*_*T-x*y*m,this._w=g*_*m-x*y*T;break;case"XZY":this._x=x*_*m-g*y*T,this._y=g*y*m-x*_*T,this._z=g*_*T+x*y*m,this._w=g*_*m+x*y*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],c=i[8],h=i[1],d=i[5],p=i[9],g=i[2],_=i[6],m=i[10],x=r+d+m;if(x>0){const y=.5/Math.sqrt(x+1);this._w=.25/y,this._x=(_-p)*y,this._y=(c-g)*y,this._z=(h-l)*y}else if(r>d&&r>m){const y=2*Math.sqrt(1+r-d-m);this._w=(_-p)/y,this._x=.25*y,this._y=(l+h)/y,this._z=(c+g)/y}else if(d>m){const y=2*Math.sqrt(1+d-r-m);this._w=(c-g)/y,this._x=(l+h)/y,this._y=.25*y,this._z=(p+_)/y}else{const y=2*Math.sqrt(1+m-r-d);this._w=(h-l)/y,this._x=(c+g)/y,this._y=(p+_)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(De(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,c=e._z,h=e._w,d=i._x,p=i._y,g=i._z,_=i._w;return this._x=r*_+h*d+l*g-c*p,this._y=l*_+h*p+c*d-r*g,this._z=c*_+h*g+r*p-l*d,this._w=h*_-r*d-l*p-c*g,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const r=this._x,l=this._y,c=this._z,h=this._w;let d=h*e._w+r*e._x+l*e._y+c*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=r,this._y=l,this._z=c,this;const p=1-d*d;if(p<=Number.EPSILON){const y=1-i;return this._w=y*h+i*this._w,this._x=y*r+i*this._x,this._y=y*l+i*this._y,this._z=y*c+i*this._z,this.normalize(),this}const g=Math.sqrt(p),_=Math.atan2(g,d),m=Math.sin((1-i)*_)/g,x=Math.sin(i*_)/g;return this._w=h*m+this._w*x,this._x=r*m+this._x*x,this._y=l*m+this._y*x,this._z=c*m+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class st{constructor(e=0,i=0,r=0){st.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(jv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(jv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*r+c[6]*l,this.y=c[1]*i+c[4]*r+c[7]*l,this.z=c[2]*i+c[5]*r+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=e.elements,h=1/(c[3]*i+c[7]*r+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*r+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*r+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*r+c[10]*l+c[14])*h,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,c=e.x,h=e.y,d=e.z,p=e.w,g=2*(h*l-d*r),_=2*(d*i-c*l),m=2*(c*r-h*i);return this.x=i+p*g+h*m-d*_,this.y=r+p*_+d*g-c*m,this.z=l+p*m+c*_-h*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*r+c[8]*l,this.y=c[1]*i+c[5]*r+c[9]*l,this.z=c[2]*i+c[6]*r+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=De(this.x,e.x,i.x),this.y=De(this.y,e.y,i.y),this.z=De(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=De(this.x,e,i),this.y=De(this.y,e,i),this.z=De(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(De(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,c=e.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-c*d,this.y=c*h-r*p,this.z=r*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Fd.copy(this).projectOnVector(e),this.sub(Fd)}reflect(e){return this.sub(Fd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(De(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fd=new st,jv=new Vl;class Se{constructor(e,i,r,l,c,h,d,p,g){Se.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,h,d,p,g)}set(e,i,r,l,c,h,d,p,g){const _=this.elements;return _[0]=e,_[1]=l,_[2]=d,_[3]=i,_[4]=c,_[5]=p,_[6]=r,_[7]=h,_[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,h=r[0],d=r[3],p=r[6],g=r[1],_=r[4],m=r[7],x=r[2],y=r[5],T=r[8],R=l[0],M=l[3],S=l[6],L=l[1],N=l[4],A=l[7],O=l[2],G=l[5],P=l[8];return c[0]=h*R+d*L+p*O,c[3]=h*M+d*N+p*G,c[6]=h*S+d*A+p*P,c[1]=g*R+_*L+m*O,c[4]=g*M+_*N+m*G,c[7]=g*S+_*A+m*P,c[2]=x*R+y*L+T*O,c[5]=x*M+y*N+T*G,c[8]=x*S+y*A+T*P,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],h=e[4],d=e[5],p=e[6],g=e[7],_=e[8];return i*h*_-i*d*g-r*c*_+r*d*p+l*c*g-l*h*p}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],h=e[4],d=e[5],p=e[6],g=e[7],_=e[8],m=_*h-d*g,x=d*p-_*c,y=g*c-h*p,T=i*m+r*x+l*y;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/T;return e[0]=m*R,e[1]=(l*g-_*r)*R,e[2]=(d*r-l*h)*R,e[3]=x*R,e[4]=(_*i-l*p)*R,e[5]=(l*c-d*i)*R,e[6]=y*R,e[7]=(r*p-g*i)*R,e[8]=(h*i-r*c)*R,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,c,h,d){const p=Math.cos(c),g=Math.sin(c);return this.set(r*p,r*g,-r*(p*h+g*d)+h+e,-l*g,l*p,-l*(-g*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Hd.makeScale(e,i)),this}rotate(e){return this.premultiply(Hd.makeRotation(-e)),this}translate(e,i){return this.premultiply(Hd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Hd=new Se;function rS(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function $c(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function OE(){const o=$c("canvas");return o.style.display="block",o}const Zv={};function xo(o){o in Zv||(Zv[o]=!0,console.warn(o))}function zE(o,e,i){return new Promise(function(r,l){function c(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:r()}}setTimeout(c,i)})}const Kv=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qv=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function PE(){const o={enabled:!0,workingColorSpace:To,spaces:{},convert:function(l,c,h){return this.enabled===!1||c===h||!c||!h||(this.spaces[c].transfer===je&&(l.r=Ua(l.r),l.g=Ua(l.g),l.b=Ua(l.b)),this.spaces[c].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===je&&(l.r=So(l.r),l.g=So(l.g),l.b=So(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===dr?Qc:this.spaces[l].transfer},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,h){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return xo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return xo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,c)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[To]:{primaries:e,whitePoint:r,transfer:Qc,toXYZ:Kv,fromXYZ:Qv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:$n},outputColorSpaceConfig:{drawingBufferColorSpace:$n}},[$n]:{primaries:e,whitePoint:r,transfer:je,toXYZ:Kv,fromXYZ:Qv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:$n}}}),o}const Pe=PE();function Ua(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function So(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Ks;class IE{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Ks===void 0&&(Ks=$c("canvas")),Ks.width=e.width,Ks.height=e.height;const l=Ks.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),r=Ks}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=$c("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=Ua(c[h]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Ua(i[r]/255)*255):i[r]=Ua(i[r]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let BE=0;class mm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:BE++}),this.uuid=Da(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(Gd(l[h].image)):c.push(Gd(l[h]))}else c=Gd(l);r.url=c}return i||(e.images[this.uuid]=r),r}}function Gd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?IE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let FE=0;const Vd=new st;class Hn extends Ao{constructor(e=Hn.DEFAULT_IMAGE,i=Hn.DEFAULT_MAPPING,r=es,l=es,c=ta,h=ns,d=Hi,p=aa,g=Hn.DEFAULT_ANISOTROPY,_=dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:FE++}),this.uuid=Da(),this.name="",this.source=new mm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=g,this.format=d,this.internalFormat=null,this.type=p,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vd).x}get height(){return this.source.getSize(Vd).y}get depth(){return this.source.getSize(Vd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}l&&r&&l.isVector2&&r.isVector2||l&&r&&l.isVector3&&r.isVector3||l&&r&&l.isMatrix3&&r.isMatrix3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wp:e.x=e.x-Math.floor(e.x);break;case es:e.x=e.x<0?0:1;break;case Dp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wp:e.y=e.y-Math.floor(e.y);break;case es:e.y=e.y<0?0:1;break;case Dp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=Zx;Hn.DEFAULT_ANISOTROPY=1;class un{constructor(e=0,i=0,r=0,l=1){un.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=this.w,h=e.elements;return this.x=h[0]*i+h[4]*r+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*r+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*r+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*r+h[11]*l+h[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,c;const p=e.elements,g=p[0],_=p[4],m=p[8],x=p[1],y=p[5],T=p[9],R=p[2],M=p[6],S=p[10];if(Math.abs(_-x)<.01&&Math.abs(m-R)<.01&&Math.abs(T-M)<.01){if(Math.abs(_+x)<.1&&Math.abs(m+R)<.1&&Math.abs(T+M)<.1&&Math.abs(g+y+S-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const N=(g+1)/2,A=(y+1)/2,O=(S+1)/2,G=(_+x)/4,P=(m+R)/4,V=(T+M)/4;return N>A&&N>O?N<.01?(r=0,l=.707106781,c=.707106781):(r=Math.sqrt(N),l=G/r,c=P/r):A>O?A<.01?(r=.707106781,l=0,c=.707106781):(l=Math.sqrt(A),r=G/l,c=V/l):O<.01?(r=.707106781,l=.707106781,c=0):(c=Math.sqrt(O),r=P/c,l=V/c),this.set(r,l,c,i),this}let L=Math.sqrt((M-T)*(M-T)+(m-R)*(m-R)+(x-_)*(x-_));return Math.abs(L)<.001&&(L=1),this.x=(M-T)/L,this.y=(m-R)/L,this.z=(x-_)/L,this.w=Math.acos((g+y+S-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=De(this.x,e.x,i.x),this.y=De(this.y,e.y,i.y),this.z=De(this.z,e.z,i.z),this.w=De(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=De(this.x,e,i),this.y=De(this.y,e,i),this.z=De(this.z,e,i),this.w=De(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(De(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class HE extends Ao{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ta,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new un(0,0,e,i),this.scissorTest=!1,this.viewport=new un(0,0,e,i);const l={width:e,height:i,depth:r.depth},c=new Hn(l);this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const i={minFilter:ta,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r,this.textures[l].isArrayTexture=this.textures[l].image.depth>1;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new mm(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ss extends HE{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class sS extends Hn{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=hi,this.minFilter=hi,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class GE extends Hn{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=hi,this.minFilter=hi,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class os{constructor(e=new st(1/0,1/0,1/0),i=new st(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(zi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(zi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=zi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const c=r.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,zi):zi.fromBufferAttribute(c,h),zi.applyMatrix4(e.matrixWorld),this.expandByPoint(zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),gc.copy(r.boundingBox)),gc.applyMatrix4(e.matrixWorld),this.union(gc)}const l=e.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zi),zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ml),_c.subVectors(this.max,Ml),Qs.subVectors(e.a,Ml),Js.subVectors(e.b,Ml),$s.subVectors(e.c,Ml),or.subVectors(Js,Qs),lr.subVectors($s,Js),qr.subVectors(Qs,$s);let i=[0,-or.z,or.y,0,-lr.z,lr.y,0,-qr.z,qr.y,or.z,0,-or.x,lr.z,0,-lr.x,qr.z,0,-qr.x,-or.y,or.x,0,-lr.y,lr.x,0,-qr.y,qr.x,0];return!kd(i,Qs,Js,$s,_c)||(i=[1,0,0,0,1,0,0,0,1],!kd(i,Qs,Js,$s,_c))?!1:(vc.crossVectors(or,lr),i=[vc.x,vc.y,vc.z],kd(i,Qs,Js,$s,_c))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ma[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ma[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ma[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ma[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ma[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ma[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ma[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ma[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ma),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ma=[new st,new st,new st,new st,new st,new st,new st,new st],zi=new st,gc=new os,Qs=new st,Js=new st,$s=new st,or=new st,lr=new st,qr=new st,Ml=new st,_c=new st,vc=new st,Yr=new st;function kd(o,e,i,r,l){for(let c=0,h=o.length-3;c<=h;c+=3){Yr.fromArray(o,c);const d=l.x*Math.abs(Yr.x)+l.y*Math.abs(Yr.y)+l.z*Math.abs(Yr.z),p=e.dot(Yr),g=i.dot(Yr),_=r.dot(Yr);if(Math.max(-Math.max(p,g,_),Math.min(p,g,_))>d)return!1}return!0}const VE=new os,El=new st,Xd=new st;class kl{constructor(e=new st,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):VE.setFromPoints(e).getCenter(r);let l=0;for(let c=0,h=e.length;c<h;c++)l=Math.max(l,r.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;El.subVectors(e,this.center);const i=El.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(El,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(El.copy(e.center).add(Xd)),this.expandByPoint(El.copy(e.center).sub(Xd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Ea=new st,qd=new st,xc=new st,ur=new st,Yd=new st,Sc=new st,Wd=new st;class kE{constructor(e=new st,i=new st(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ea)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Ea.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Ea.copy(this.origin).addScaledVector(this.direction,i),Ea.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){qd.copy(e).add(i).multiplyScalar(.5),xc.copy(i).sub(e).normalize(),ur.copy(this.origin).sub(qd);const c=e.distanceTo(i)*.5,h=-this.direction.dot(xc),d=ur.dot(this.direction),p=-ur.dot(xc),g=ur.lengthSq(),_=Math.abs(1-h*h);let m,x,y,T;if(_>0)if(m=h*p-d,x=h*d-p,T=c*_,m>=0)if(x>=-T)if(x<=T){const R=1/_;m*=R,x*=R,y=m*(m+h*x+2*d)+x*(h*m+x+2*p)+g}else x=c,m=Math.max(0,-(h*x+d)),y=-m*m+x*(x+2*p)+g;else x=-c,m=Math.max(0,-(h*x+d)),y=-m*m+x*(x+2*p)+g;else x<=-T?(m=Math.max(0,-(-h*c+d)),x=m>0?-c:Math.min(Math.max(-c,-p),c),y=-m*m+x*(x+2*p)+g):x<=T?(m=0,x=Math.min(Math.max(-c,-p),c),y=x*(x+2*p)+g):(m=Math.max(0,-(h*c+d)),x=m>0?c:Math.min(Math.max(-c,-p),c),y=-m*m+x*(x+2*p)+g);else x=h>0?-c:c,m=Math.max(0,-(h*x+d)),y=-m*m+x*(x+2*p)+g;return r&&r.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(qd).addScaledVector(xc,x),y}intersectSphere(e,i){Ea.subVectors(e.center,this.origin);const r=Ea.dot(this.direction),l=Ea.dot(Ea)-r*r,c=e.radius*e.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=r-h,p=r+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,c,h,d,p;const g=1/this.direction.x,_=1/this.direction.y,m=1/this.direction.z,x=this.origin;return g>=0?(r=(e.min.x-x.x)*g,l=(e.max.x-x.x)*g):(r=(e.max.x-x.x)*g,l=(e.min.x-x.x)*g),_>=0?(c=(e.min.y-x.y)*_,h=(e.max.y-x.y)*_):(c=(e.max.y-x.y)*_,h=(e.min.y-x.y)*_),r>h||c>l||((c>r||isNaN(r))&&(r=c),(h<l||isNaN(l))&&(l=h),m>=0?(d=(e.min.z-x.z)*m,p=(e.max.z-x.z)*m):(d=(e.max.z-x.z)*m,p=(e.min.z-x.z)*m),r>p||d>l)||((d>r||r!==r)&&(r=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,Ea)!==null}intersectTriangle(e,i,r,l,c){Yd.subVectors(i,e),Sc.subVectors(r,e),Wd.crossVectors(Yd,Sc);let h=this.direction.dot(Wd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;ur.subVectors(this.origin,e);const p=d*this.direction.dot(Sc.crossVectors(ur,Sc));if(p<0)return null;const g=d*this.direction.dot(Yd.cross(ur));if(g<0||p+g>h)return null;const _=-d*ur.dot(Wd);return _<0?null:this.at(_/h,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tn{constructor(e,i,r,l,c,h,d,p,g,_,m,x,y,T,R,M){tn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,h,d,p,g,_,m,x,y,T,R,M)}set(e,i,r,l,c,h,d,p,g,_,m,x,y,T,R,M){const S=this.elements;return S[0]=e,S[4]=i,S[8]=r,S[12]=l,S[1]=c,S[5]=h,S[9]=d,S[13]=p,S[2]=g,S[6]=_,S[10]=m,S[14]=x,S[3]=y,S[7]=T,S[11]=R,S[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tn().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,l=1/to.setFromMatrixColumn(e,0).length(),c=1/to.setFromMatrixColumn(e,1).length(),h=1/to.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*c,i[5]=r[5]*c,i[6]=r[6]*c,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,c=e.z,h=Math.cos(r),d=Math.sin(r),p=Math.cos(l),g=Math.sin(l),_=Math.cos(c),m=Math.sin(c);if(e.order==="XYZ"){const x=h*_,y=h*m,T=d*_,R=d*m;i[0]=p*_,i[4]=-p*m,i[8]=g,i[1]=y+T*g,i[5]=x-R*g,i[9]=-d*p,i[2]=R-x*g,i[6]=T+y*g,i[10]=h*p}else if(e.order==="YXZ"){const x=p*_,y=p*m,T=g*_,R=g*m;i[0]=x+R*d,i[4]=T*d-y,i[8]=h*g,i[1]=h*m,i[5]=h*_,i[9]=-d,i[2]=y*d-T,i[6]=R+x*d,i[10]=h*p}else if(e.order==="ZXY"){const x=p*_,y=p*m,T=g*_,R=g*m;i[0]=x-R*d,i[4]=-h*m,i[8]=T+y*d,i[1]=y+T*d,i[5]=h*_,i[9]=R-x*d,i[2]=-h*g,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const x=h*_,y=h*m,T=d*_,R=d*m;i[0]=p*_,i[4]=T*g-y,i[8]=x*g+R,i[1]=p*m,i[5]=R*g+x,i[9]=y*g-T,i[2]=-g,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const x=h*p,y=h*g,T=d*p,R=d*g;i[0]=p*_,i[4]=R-x*m,i[8]=T*m+y,i[1]=m,i[5]=h*_,i[9]=-d*_,i[2]=-g*_,i[6]=y*m+T,i[10]=x-R*m}else if(e.order==="XZY"){const x=h*p,y=h*g,T=d*p,R=d*g;i[0]=p*_,i[4]=-m,i[8]=g*_,i[1]=x*m+R,i[5]=h*_,i[9]=y*m-T,i[2]=T*m-y,i[6]=d*_,i[10]=R*m+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(XE,e,qE)}lookAt(e,i,r){const l=this.elements;return ci.subVectors(e,i),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),cr.crossVectors(r,ci),cr.lengthSq()===0&&(Math.abs(r.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),cr.crossVectors(r,ci)),cr.normalize(),yc.crossVectors(ci,cr),l[0]=cr.x,l[4]=yc.x,l[8]=ci.x,l[1]=cr.y,l[5]=yc.y,l[9]=ci.y,l[2]=cr.z,l[6]=yc.z,l[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,h=r[0],d=r[4],p=r[8],g=r[12],_=r[1],m=r[5],x=r[9],y=r[13],T=r[2],R=r[6],M=r[10],S=r[14],L=r[3],N=r[7],A=r[11],O=r[15],G=l[0],P=l[4],V=l[8],D=l[12],U=l[1],B=l[5],ut=l[9],pt=l[13],vt=l[2],St=l[6],Q=l[10],ct=l[14],q=l[3],dt=l[7],At=l[11],Pt=l[15];return c[0]=h*G+d*U+p*vt+g*q,c[4]=h*P+d*B+p*St+g*dt,c[8]=h*V+d*ut+p*Q+g*At,c[12]=h*D+d*pt+p*ct+g*Pt,c[1]=_*G+m*U+x*vt+y*q,c[5]=_*P+m*B+x*St+y*dt,c[9]=_*V+m*ut+x*Q+y*At,c[13]=_*D+m*pt+x*ct+y*Pt,c[2]=T*G+R*U+M*vt+S*q,c[6]=T*P+R*B+M*St+S*dt,c[10]=T*V+R*ut+M*Q+S*At,c[14]=T*D+R*pt+M*ct+S*Pt,c[3]=L*G+N*U+A*vt+O*q,c[7]=L*P+N*B+A*St+O*dt,c[11]=L*V+N*ut+A*Q+O*At,c[15]=L*D+N*pt+A*ct+O*Pt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],c=e[12],h=e[1],d=e[5],p=e[9],g=e[13],_=e[2],m=e[6],x=e[10],y=e[14],T=e[3],R=e[7],M=e[11],S=e[15];return T*(+c*p*m-l*g*m-c*d*x+r*g*x+l*d*y-r*p*y)+R*(+i*p*y-i*g*x+c*h*x-l*h*y+l*g*_-c*p*_)+M*(+i*g*m-i*d*y-c*h*m+r*h*y+c*d*_-r*g*_)+S*(-l*d*_-i*p*m+i*d*x+l*h*m-r*h*x+r*p*_)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],h=e[4],d=e[5],p=e[6],g=e[7],_=e[8],m=e[9],x=e[10],y=e[11],T=e[12],R=e[13],M=e[14],S=e[15],L=m*M*g-R*x*g+R*p*y-d*M*y-m*p*S+d*x*S,N=T*x*g-_*M*g-T*p*y+h*M*y+_*p*S-h*x*S,A=_*R*g-T*m*g+T*d*y-h*R*y-_*d*S+h*m*S,O=T*m*p-_*R*p-T*d*x+h*R*x+_*d*M-h*m*M,G=i*L+r*N+l*A+c*O;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/G;return e[0]=L*P,e[1]=(R*x*c-m*M*c-R*l*y+r*M*y+m*l*S-r*x*S)*P,e[2]=(d*M*c-R*p*c+R*l*g-r*M*g-d*l*S+r*p*S)*P,e[3]=(m*p*c-d*x*c-m*l*g+r*x*g+d*l*y-r*p*y)*P,e[4]=N*P,e[5]=(_*M*c-T*x*c+T*l*y-i*M*y-_*l*S+i*x*S)*P,e[6]=(T*p*c-h*M*c-T*l*g+i*M*g+h*l*S-i*p*S)*P,e[7]=(h*x*c-_*p*c+_*l*g-i*x*g-h*l*y+i*p*y)*P,e[8]=A*P,e[9]=(T*m*c-_*R*c-T*r*y+i*R*y+_*r*S-i*m*S)*P,e[10]=(h*R*c-T*d*c+T*r*g-i*R*g-h*r*S+i*d*S)*P,e[11]=(_*d*c-h*m*c-_*r*g+i*m*g+h*r*y-i*d*y)*P,e[12]=O*P,e[13]=(_*R*l-T*m*l+T*r*x-i*R*x-_*r*M+i*m*M)*P,e[14]=(T*d*l-h*R*l-T*r*p+i*R*p+h*r*M-i*d*M)*P,e[15]=(h*m*l-_*d*l+_*r*p-i*m*p-h*r*x+i*d*x)*P,this}scale(e){const i=this.elements,r=e.x,l=e.y,c=e.z;return i[0]*=r,i[4]*=l,i[8]*=c,i[1]*=r,i[5]*=l,i[9]*=c,i[2]*=r,i[6]*=l,i[10]*=c,i[3]*=r,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),c=1-r,h=e.x,d=e.y,p=e.z,g=c*h,_=c*d;return this.set(g*h+r,g*d-l*p,g*p+l*d,0,g*d+l*p,_*d+r,_*p-l*h,0,g*p-l*d,_*p+l*h,c*p*p+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,c,h){return this.set(1,r,c,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,c=i._x,h=i._y,d=i._z,p=i._w,g=c+c,_=h+h,m=d+d,x=c*g,y=c*_,T=c*m,R=h*_,M=h*m,S=d*m,L=p*g,N=p*_,A=p*m,O=r.x,G=r.y,P=r.z;return l[0]=(1-(R+S))*O,l[1]=(y+A)*O,l[2]=(T-N)*O,l[3]=0,l[4]=(y-A)*G,l[5]=(1-(x+S))*G,l[6]=(M+L)*G,l[7]=0,l[8]=(T+N)*P,l[9]=(M-L)*P,l[10]=(1-(x+R))*P,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;let c=to.set(l[0],l[1],l[2]).length();const h=to.set(l[4],l[5],l[6]).length(),d=to.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],Pi.copy(this);const g=1/c,_=1/h,m=1/d;return Pi.elements[0]*=g,Pi.elements[1]*=g,Pi.elements[2]*=g,Pi.elements[4]*=_,Pi.elements[5]*=_,Pi.elements[6]*=_,Pi.elements[8]*=m,Pi.elements[9]*=m,Pi.elements[10]*=m,i.setFromRotationMatrix(Pi),r.x=c,r.y=h,r.z=d,this}makePerspective(e,i,r,l,c,h,d=na,p=!1){const g=this.elements,_=2*c/(i-e),m=2*c/(r-l),x=(i+e)/(i-e),y=(r+l)/(r-l);let T,R;if(p)T=c/(h-c),R=h*c/(h-c);else if(d===na)T=-(h+c)/(h-c),R=-2*h*c/(h-c);else if(d===Jc)T=-h/(h-c),R=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return g[0]=_,g[4]=0,g[8]=x,g[12]=0,g[1]=0,g[5]=m,g[9]=y,g[13]=0,g[2]=0,g[6]=0,g[10]=T,g[14]=R,g[3]=0,g[7]=0,g[11]=-1,g[15]=0,this}makeOrthographic(e,i,r,l,c,h,d=na,p=!1){const g=this.elements,_=2/(i-e),m=2/(r-l),x=-(i+e)/(i-e),y=-(r+l)/(r-l);let T,R;if(p)T=1/(h-c),R=h/(h-c);else if(d===na)T=-2/(h-c),R=-(h+c)/(h-c);else if(d===Jc)T=-1/(h-c),R=-c/(h-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return g[0]=_,g[4]=0,g[8]=0,g[12]=x,g[1]=0,g[5]=m,g[9]=0,g[13]=y,g[2]=0,g[6]=0,g[10]=T,g[14]=R,g[3]=0,g[7]=0,g[11]=0,g[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const to=new st,Pi=new tn,XE=new st(0,0,0),qE=new st(1,1,1),cr=new st,yc=new st,ci=new st,Jv=new tn,$v=new Vl;class ra{constructor(e=0,i=0,r=0,l=ra.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,c=l[0],h=l[4],d=l[8],p=l[1],g=l[5],_=l[9],m=l[2],x=l[6],y=l[10];switch(i){case"XYZ":this._y=Math.asin(De(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,y),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(x,g),this._z=0);break;case"YXZ":this._x=Math.asin(-De(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,y),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-m,c),this._z=0);break;case"ZXY":this._x=Math.asin(De(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-m,y),this._z=Math.atan2(-h,g)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-De(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(x,y),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-h,g));break;case"YZX":this._z=Math.asin(De(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,g),this._y=Math.atan2(-m,c)):(this._x=0,this._y=Math.atan2(d,y));break;case"XZY":this._z=Math.asin(-De(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,g),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-_,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return Jv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jv,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return $v.setFromEuler(this),this.setFromQuaternion($v,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ra.DEFAULT_ORDER="XYZ";class oS{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let YE=0;const tx=new st,eo=new Vl,Ta=new tn,Mc=new st,Tl=new st,WE=new st,jE=new Vl,ex=new st(1,0,0),nx=new st(0,1,0),ix=new st(0,0,1),ax={type:"added"},ZE={type:"removed"},no={type:"childadded",child:null},jd={type:"childremoved",child:null};class yn extends Ao{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:YE++}),this.uuid=Da(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yn.DEFAULT_UP.clone();const e=new st,i=new ra,r=new Vl,l=new st(1,1,1);function c(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(c),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new tn},normalMatrix:{value:new Se}}),this.matrix=new tn,this.matrixWorld=new tn,this.matrixAutoUpdate=yn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return eo.setFromAxisAngle(e,i),this.quaternion.multiply(eo),this}rotateOnWorldAxis(e,i){return eo.setFromAxisAngle(e,i),this.quaternion.premultiply(eo),this}rotateX(e){return this.rotateOnAxis(ex,e)}rotateY(e){return this.rotateOnAxis(nx,e)}rotateZ(e){return this.rotateOnAxis(ix,e)}translateOnAxis(e,i){return tx.copy(e).applyQuaternion(this.quaternion),this.position.add(tx.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(ex,e)}translateY(e){return this.translateOnAxis(nx,e)}translateZ(e){return this.translateOnAxis(ix,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ta.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?Mc.copy(e):Mc.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),Tl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ta.lookAt(Tl,Mc,this.up):Ta.lookAt(Mc,Tl,this.up),this.quaternion.setFromRotationMatrix(Ta),l&&(Ta.extractRotation(l.matrixWorld),eo.setFromRotationMatrix(Ta),this.quaternion.premultiply(eo.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ax),no.child=e,this.dispatchEvent(no),no.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(ZE),jd.child=e,this.dispatchEvent(jd),jd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ta.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ta.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ta),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ax),no.child=e,this.dispatchEvent(no),no.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const h=this.children[r].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tl,e,WE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tl,jE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let g=0,_=p.length;g<_;g++){const m=p[g];c(e.shapes,m)}else c(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,g=this.material.length;p<g;p++)d.push(c(e.materials,this.material[p]));l.material=d}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(c(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),g=h(e.textures),_=h(e.images),m=h(e.shapes),x=h(e.skeletons),y=h(e.animations),T=h(e.nodes);d.length>0&&(r.geometries=d),p.length>0&&(r.materials=p),g.length>0&&(r.textures=g),_.length>0&&(r.images=_),m.length>0&&(r.shapes=m),x.length>0&&(r.skeletons=x),y.length>0&&(r.animations=y),T.length>0&&(r.nodes=T)}return r.object=l,r;function h(d){const p=[];for(const g in d){const _=d[g];delete _.metadata,p.push(_)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}yn.DEFAULT_UP=new st(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ii=new st,ba=new st,Zd=new st,Aa=new st,io=new st,ao=new st,rx=new st,Kd=new st,Qd=new st,Jd=new st,$d=new un,tp=new un,ep=new un;class Ri{constructor(e=new st,i=new st,r=new st){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),Ii.subVectors(e,i),l.cross(Ii);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,r,l,c){Ii.subVectors(l,i),ba.subVectors(r,i),Zd.subVectors(e,i);const h=Ii.dot(Ii),d=Ii.dot(ba),p=Ii.dot(Zd),g=ba.dot(ba),_=ba.dot(Zd),m=h*g-d*d;if(m===0)return c.set(0,0,0),null;const x=1/m,y=(g*p-d*_)*x,T=(h*_-d*p)*x;return c.set(1-y-T,T,y)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,Aa)===null?!1:Aa.x>=0&&Aa.y>=0&&Aa.x+Aa.y<=1}static getInterpolation(e,i,r,l,c,h,d,p){return this.getBarycoord(e,i,r,l,Aa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,Aa.x),p.addScaledVector(h,Aa.y),p.addScaledVector(d,Aa.z),p)}static getInterpolatedAttribute(e,i,r,l,c,h){return $d.setScalar(0),tp.setScalar(0),ep.setScalar(0),$d.fromBufferAttribute(e,i),tp.fromBufferAttribute(e,r),ep.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector($d,c.x),h.addScaledVector(tp,c.y),h.addScaledVector(ep,c.z),h}static isFrontFacing(e,i,r,l){return Ii.subVectors(r,i),ba.subVectors(e,i),Ii.cross(ba).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ii.subVectors(this.c,this.b),ba.subVectors(this.a,this.b),Ii.cross(ba).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ri.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,c){return Ri.getInterpolation(e,this.a,this.b,this.c,i,r,l,c)}containsPoint(e){return Ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,c=this.c;let h,d;io.subVectors(l,r),ao.subVectors(c,r),Kd.subVectors(e,r);const p=io.dot(Kd),g=ao.dot(Kd);if(p<=0&&g<=0)return i.copy(r);Qd.subVectors(e,l);const _=io.dot(Qd),m=ao.dot(Qd);if(_>=0&&m<=_)return i.copy(l);const x=p*m-_*g;if(x<=0&&p>=0&&_<=0)return h=p/(p-_),i.copy(r).addScaledVector(io,h);Jd.subVectors(e,c);const y=io.dot(Jd),T=ao.dot(Jd);if(T>=0&&y<=T)return i.copy(c);const R=y*g-p*T;if(R<=0&&g>=0&&T<=0)return d=g/(g-T),i.copy(r).addScaledVector(ao,d);const M=_*T-y*m;if(M<=0&&m-_>=0&&y-T>=0)return rx.subVectors(c,l),d=(m-_)/(m-_+(y-T)),i.copy(l).addScaledVector(rx,d);const S=1/(M+R+x);return h=R*S,d=x*S,i.copy(r).addScaledVector(io,h).addScaledVector(ao,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const lS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fr={h:0,s:0,l:0},Ec={h:0,s:0,l:0};function np(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Ue{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=$n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pe.colorSpaceToWorking(this,i),this}setRGB(e,i,r,l=Pe.workingColorSpace){return this.r=e,this.g=i,this.b=r,Pe.colorSpaceToWorking(this,l),this}setHSL(e,i,r,l=Pe.workingColorSpace){if(e=pm(e,1),i=De(i,0,1),r=De(r,0,1),i===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+i):r+i-r*i,h=2*r-c;this.r=np(h,c,e+1/3),this.g=np(h,c,e),this.b=np(h,c,e-1/3)}return Pe.colorSpaceToWorking(this,l),this}setStyle(e,i=$n){function r(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=$n){const r=lS[e.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ua(e.r),this.g=Ua(e.g),this.b=Ua(e.b),this}copyLinearToSRGB(e){return this.r=So(e.r),this.g=So(e.g),this.b=So(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$n){return Pe.workingToColorSpace(Bn.copy(this),e),Math.round(De(Bn.r*255,0,255))*65536+Math.round(De(Bn.g*255,0,255))*256+Math.round(De(Bn.b*255,0,255))}getHexString(e=$n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Pe.workingColorSpace){Pe.workingToColorSpace(Bn.copy(this),i);const r=Bn.r,l=Bn.g,c=Bn.b,h=Math.max(r,l,c),d=Math.min(r,l,c);let p,g;const _=(d+h)/2;if(d===h)p=0,g=0;else{const m=h-d;switch(g=_<=.5?m/(h+d):m/(2-h-d),h){case r:p=(l-c)/m+(l<c?6:0);break;case l:p=(c-r)/m+2;break;case c:p=(r-l)/m+4;break}p/=6}return e.h=p,e.s=g,e.l=_,e}getRGB(e,i=Pe.workingColorSpace){return Pe.workingToColorSpace(Bn.copy(this),i),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=$n){Pe.workingToColorSpace(Bn.copy(this),e);const i=Bn.r,r=Bn.g,l=Bn.b;return e!==$n?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(fr),this.setHSL(fr.h+e,fr.s+i,fr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(fr),e.getHSL(Ec);const r=Ol(fr.h,Ec.h,i),l=Ol(fr.s,Ec.s,i),c=Ol(fr.l,Ec.l,i);return this.setHSL(r,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*r+c[6]*l,this.g=c[1]*i+c[4]*r+c[7]*l,this.b=c[2]*i+c[5]*r+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new Ue;Ue.NAMES=lS;let KE=0;class Ro extends Ao{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:KE++}),this.uuid=Da(),this.name="",this.type="Material",this.blending=vo,this.side=_r,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vp,this.blendDst=xp,this.blendEquation=$r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=yo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zs,this.stencilZFail=Zs,this.stencilZPass=Zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==vo&&(r.blending=this.blending),this.side!==_r&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==vp&&(r.blendSrc=this.blendSrc),this.blendDst!==xp&&(r.blendDst=this.blendDst),this.blendEquation!==$r&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==yo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qv&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zs&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Zs&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Zs&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(c){const h=[];for(const d in c){const p=c[d];delete p.metadata,h.push(p)}return h}if(i){const c=l(e.textures),h=l(e.images);c.length>0&&(r.textures=c),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let c=0;c!==l;++c)r[c]=i[c].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class is extends Ro{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ra,this.combine=Wx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const gn=new st,Tc=new _e;let QE=0;class Ci{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:QE++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=im,this.updateRanges=[],this.gpuType=ea,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)Tc.fromBufferAttribute(this,i),Tc.applyMatrix3(e),this.setXY(i,Tc.x,Tc.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)gn.fromBufferAttribute(this,i),gn.applyMatrix3(e),this.setXYZ(i,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)gn.fromBufferAttribute(this,i),gn.applyMatrix4(e),this.setXYZ(i,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)gn.fromBufferAttribute(this,i),gn.applyNormalMatrix(e),this.setXYZ(i,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)gn.fromBufferAttribute(this,i),gn.transformDirection(e),this.setXYZ(i,gn.x,gn.y,gn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=Bi(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=qe(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Bi(i,this.array)),i}setX(e,i){return this.normalized&&(i=qe(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Bi(i,this.array)),i}setY(e,i){return this.normalized&&(i=qe(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Bi(i,this.array)),i}setZ(e,i){return this.normalized&&(i=qe(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Bi(i,this.array)),i}setW(e,i){return this.normalized&&(i=qe(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=qe(i,this.array),r=qe(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=qe(i,this.array),r=qe(r,this.array),l=qe(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,c){return e*=this.itemSize,this.normalized&&(i=qe(i,this.array),r=qe(r,this.array),l=qe(l,this.array),c=qe(c,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==im&&(e.usage=this.usage),e}}class uS extends Ci{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class cS extends Ci{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class _n extends Ci{constructor(e,i,r){super(new Float32Array(e),i,r)}}let JE=0;const Ti=new tn,ip=new yn,ro=new st,fi=new os,bl=new os,Rn=new st;class di extends Ao{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:JE++}),this.uuid=Da(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rS(e)?cS:uS)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new Se().getNormalMatrix(e);r.applyNormalMatrix(c),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ti.makeRotationFromQuaternion(e),this.applyMatrix4(Ti),this}rotateX(e){return Ti.makeRotationX(e),this.applyMatrix4(Ti),this}rotateY(e){return Ti.makeRotationY(e),this.applyMatrix4(Ti),this}rotateZ(e){return Ti.makeRotationZ(e),this.applyMatrix4(Ti),this}translate(e,i,r){return Ti.makeTranslation(e,i,r),this.applyMatrix4(Ti),this}scale(e,i,r){return Ti.makeScale(e,i,r),this.applyMatrix4(Ti),this}lookAt(e){return ip.lookAt(e),ip.updateMatrix(),this.applyMatrix4(ip.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ro).negate(),this.translate(ro.x,ro.y,ro.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,c=e.length;l<c;l++){const h=e[l];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new _n(r,3))}else{const r=Math.min(e.length,i.count);for(let l=0;l<r;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new os);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new st(-1/0,-1/0,-1/0),new st(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const c=i[r];fi.setFromBufferAttribute(c),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new st,1/0);return}if(e){const r=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];bl.setFromBufferAttribute(d),this.morphTargetsRelative?(Rn.addVectors(fi.min,bl.min),fi.expandByPoint(Rn),Rn.addVectors(fi.max,bl.max),fi.expandByPoint(Rn)):(fi.expandByPoint(bl.min),fi.expandByPoint(bl.max))}fi.getCenter(r);let l=0;for(let c=0,h=e.count;c<h;c++)Rn.fromBufferAttribute(e,c),l=Math.max(l,r.distanceToSquared(Rn));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],p=this.morphTargetsRelative;for(let g=0,_=d.count;g<_;g++)Rn.fromBufferAttribute(d,g),p&&(ro.fromBufferAttribute(e,g),Rn.add(ro)),l=Math.max(l,r.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ci(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let V=0;V<r.count;V++)d[V]=new st,p[V]=new st;const g=new st,_=new st,m=new st,x=new _e,y=new _e,T=new _e,R=new st,M=new st;function S(V,D,U){g.fromBufferAttribute(r,V),_.fromBufferAttribute(r,D),m.fromBufferAttribute(r,U),x.fromBufferAttribute(c,V),y.fromBufferAttribute(c,D),T.fromBufferAttribute(c,U),_.sub(g),m.sub(g),y.sub(x),T.sub(x);const B=1/(y.x*T.y-T.x*y.y);isFinite(B)&&(R.copy(_).multiplyScalar(T.y).addScaledVector(m,-y.y).multiplyScalar(B),M.copy(m).multiplyScalar(y.x).addScaledVector(_,-T.x).multiplyScalar(B),d[V].add(R),d[D].add(R),d[U].add(R),p[V].add(M),p[D].add(M),p[U].add(M))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let V=0,D=L.length;V<D;++V){const U=L[V],B=U.start,ut=U.count;for(let pt=B,vt=B+ut;pt<vt;pt+=3)S(e.getX(pt+0),e.getX(pt+1),e.getX(pt+2))}const N=new st,A=new st,O=new st,G=new st;function P(V){O.fromBufferAttribute(l,V),G.copy(O);const D=d[V];N.copy(D),N.sub(O.multiplyScalar(O.dot(D))).normalize(),A.crossVectors(G,D);const B=A.dot(p[V])<0?-1:1;h.setXYZW(V,N.x,N.y,N.z,B)}for(let V=0,D=L.length;V<D;++V){const U=L[V],B=U.start,ut=U.count;for(let pt=B,vt=B+ut;pt<vt;pt+=3)P(e.getX(pt+0)),P(e.getX(pt+1)),P(e.getX(pt+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ci(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let x=0,y=r.count;x<y;x++)r.setXYZ(x,0,0,0);const l=new st,c=new st,h=new st,d=new st,p=new st,g=new st,_=new st,m=new st;if(e)for(let x=0,y=e.count;x<y;x+=3){const T=e.getX(x+0),R=e.getX(x+1),M=e.getX(x+2);l.fromBufferAttribute(i,T),c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,M),_.subVectors(h,c),m.subVectors(l,c),_.cross(m),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,R),g.fromBufferAttribute(r,M),d.add(_),p.add(_),g.add(_),r.setXYZ(T,d.x,d.y,d.z),r.setXYZ(R,p.x,p.y,p.z),r.setXYZ(M,g.x,g.y,g.z)}else for(let x=0,y=i.count;x<y;x+=3)l.fromBufferAttribute(i,x+0),c.fromBufferAttribute(i,x+1),h.fromBufferAttribute(i,x+2),_.subVectors(h,c),m.subVectors(l,c),_.cross(m),r.setXYZ(x+0,_.x,_.y,_.z),r.setXYZ(x+1,_.x,_.y,_.z),r.setXYZ(x+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)Rn.fromBufferAttribute(e,i),Rn.normalize(),e.setXYZ(i,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function e(d,p){const g=d.array,_=d.itemSize,m=d.normalized,x=new g.constructor(p.length*_);let y=0,T=0;for(let R=0,M=p.length;R<M;R++){d.isInterleavedBufferAttribute?y=p[R]*d.data.stride+d.offset:y=p[R]*_;for(let S=0;S<_;S++)x[T++]=g[y++]}return new Ci(x,_,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new di,r=this.index.array,l=this.attributes;for(const d in l){const p=l[d],g=e(p,r);i.setAttribute(d,g)}const c=this.morphAttributes;for(const d in c){const p=[],g=c[d];for(let _=0,m=g.length;_<m;_++){const x=g[_],y=e(x,r);p.push(y)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const g=h[d];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(e[g]=p[g]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const p in r){const g=r[p];e.data.attributes[p]=g.toJSON(e.data)}const l={};let c=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],_=[];for(let m=0,x=g.length;m<x;m++){const y=g[m];_.push(y.toJSON(e.data))}_.length>0&&(l[p]=_,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const l=e.attributes;for(const g in l){const _=l[g];this.setAttribute(g,_.clone(i))}const c=e.morphAttributes;for(const g in c){const _=[],m=c[g];for(let x=0,y=m.length;x<y;x++)_.push(m[x].clone(i));this.morphAttributes[g]=_}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let g=0,_=h.length;g<_;g++){const m=h[g];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const sx=new tn,Wr=new kE,bc=new kl,ox=new st,Ac=new st,Rc=new st,Cc=new st,ap=new st,wc=new st,lx=new st,Dc=new st;class Fn extends yn{constructor(e=new di,i=new is){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,c=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(c&&d){wc.set(0,0,0);for(let p=0,g=c.length;p<g;p++){const _=d[p],m=c[p];_!==0&&(ap.fromBufferAttribute(m,e),h?wc.addScaledVector(ap,_):wc.addScaledVector(ap.sub(i),_))}i.add(wc)}return i}raycast(e,i){const r=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),bc.copy(r.boundingSphere),bc.applyMatrix4(c),Wr.copy(e.ray).recast(e.near),!(bc.containsPoint(Wr.origin)===!1&&(Wr.intersectSphere(bc,ox)===null||Wr.origin.distanceToSquared(ox)>(e.far-e.near)**2))&&(sx.copy(c).invert(),Wr.copy(e.ray).applyMatrix4(sx),!(r.boundingBox!==null&&Wr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Wr)))}_computeIntersections(e,i,r){let l;const c=this.geometry,h=this.material,d=c.index,p=c.attributes.position,g=c.attributes.uv,_=c.attributes.uv1,m=c.attributes.normal,x=c.groups,y=c.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,R=x.length;T<R;T++){const M=x[T],S=h[M.materialIndex],L=Math.max(M.start,y.start),N=Math.min(d.count,Math.min(M.start+M.count,y.start+y.count));for(let A=L,O=N;A<O;A+=3){const G=d.getX(A),P=d.getX(A+1),V=d.getX(A+2);l=Uc(this,S,e,r,g,_,m,G,P,V),l&&(l.faceIndex=Math.floor(A/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const T=Math.max(0,y.start),R=Math.min(d.count,y.start+y.count);for(let M=T,S=R;M<S;M+=3){const L=d.getX(M),N=d.getX(M+1),A=d.getX(M+2);l=Uc(this,h,e,r,g,_,m,L,N,A),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let T=0,R=x.length;T<R;T++){const M=x[T],S=h[M.materialIndex],L=Math.max(M.start,y.start),N=Math.min(p.count,Math.min(M.start+M.count,y.start+y.count));for(let A=L,O=N;A<O;A+=3){const G=A,P=A+1,V=A+2;l=Uc(this,S,e,r,g,_,m,G,P,V),l&&(l.faceIndex=Math.floor(A/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const T=Math.max(0,y.start),R=Math.min(p.count,y.start+y.count);for(let M=T,S=R;M<S;M+=3){const L=M,N=M+1,A=M+2;l=Uc(this,h,e,r,g,_,m,L,N,A),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function $E(o,e,i,r,l,c,h,d){let p;if(e.side===ti?p=r.intersectTriangle(h,c,l,!0,d):p=r.intersectTriangle(l,c,h,e.side===_r,d),p===null)return null;Dc.copy(d),Dc.applyMatrix4(o.matrixWorld);const g=i.ray.origin.distanceTo(Dc);return g<i.near||g>i.far?null:{distance:g,point:Dc.clone(),object:o}}function Uc(o,e,i,r,l,c,h,d,p,g){o.getVertexPosition(d,Ac),o.getVertexPosition(p,Rc),o.getVertexPosition(g,Cc);const _=$E(o,e,i,r,Ac,Rc,Cc,lx);if(_){const m=new st;Ri.getBarycoord(lx,Ac,Rc,Cc,m),l&&(_.uv=Ri.getInterpolatedAttribute(l,d,p,g,m,new _e)),c&&(_.uv1=Ri.getInterpolatedAttribute(c,d,p,g,m,new _e)),h&&(_.normal=Ri.getInterpolatedAttribute(h,d,p,g,m,new st),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const x={a:d,b:p,c:g,normal:new st,materialIndex:0};Ri.getNormal(Ac,Rc,Cc,x.normal),_.face=x,_.barycoord=m}return _}class ls extends di{constructor(e=1,i=1,r=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const p=[],g=[],_=[],m=[];let x=0,y=0;T("z","y","x",-1,-1,r,i,e,h,c,0),T("z","y","x",1,-1,r,i,-e,h,c,1),T("x","z","y",1,1,e,r,i,l,h,2),T("x","z","y",1,-1,e,r,-i,l,h,3),T("x","y","z",1,-1,e,i,r,l,c,4),T("x","y","z",-1,-1,e,i,-r,l,c,5),this.setIndex(p),this.setAttribute("position",new _n(g,3)),this.setAttribute("normal",new _n(_,3)),this.setAttribute("uv",new _n(m,2));function T(R,M,S,L,N,A,O,G,P,V,D){const U=A/P,B=O/V,ut=A/2,pt=O/2,vt=G/2,St=P+1,Q=V+1;let ct=0,q=0;const dt=new st;for(let At=0;At<Q;At++){const Pt=At*B-pt;for(let Yt=0;Yt<St;Yt++){const ue=Yt*U-ut;dt[R]=ue*L,dt[M]=Pt*N,dt[S]=vt,g.push(dt.x,dt.y,dt.z),dt[R]=0,dt[M]=0,dt[S]=G>0?1:-1,_.push(dt.x,dt.y,dt.z),m.push(Yt/P),m.push(1-At/V),ct+=1}}for(let At=0;At<V;At++)for(let Pt=0;Pt<P;Pt++){const Yt=x+Pt+St*At,ue=x+Pt+St*(At+1),X=x+(Pt+1)+St*(At+1),Y=x+(Pt+1)+St*At;p.push(Yt,ue,Y),p.push(ue,X,Y),q+=6}d.addGroup(y,q,D),y+=q,x+=ct}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ls(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function bo(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const l=o[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone():Array.isArray(l)?e[i][r]=l.slice():e[i][r]=l}}return e}function Wn(o){const e={};for(let i=0;i<o.length;i++){const r=bo(o[i]);for(const l in r)e[l]=r[l]}return e}function tT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function fS(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pe.workingColorSpace}const eT={clone:bo,merge:Wn};var nT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,iT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vr extends Ro{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nT,this.fragmentShader=iT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bo(e.uniforms),this.uniformsGroups=tT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class hS extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tn,this.projectionMatrix=new tn,this.projectionMatrixInverse=new tn,this.coordinateSystem=na,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const hr=new st,ux=new _e,cx=new _e;class Ai extends hS{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Fl*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ll*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fl*2*Math.atan(Math.tan(Ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){hr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hr.x,hr.y).multiplyScalar(-e/hr.z),hr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(hr.x,hr.y).multiplyScalar(-e/hr.z)}getViewSize(e,i){return this.getViewBounds(e,ux,cx),i.subVectors(cx,ux)}setViewOffset(e,i,r,l,c,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Ll*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,g=h.fullHeight;c+=h.offsetX*l/p,i-=h.offsetY*r/g,l*=h.width/p,r*=h.height/g}const d=this.filmOffset;d!==0&&(c+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const so=-90,oo=1;class aT extends yn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ai(so,oo,e,i);l.layers=this.layers,this.add(l);const c=new Ai(so,oo,e,i);c.layers=this.layers,this.add(c);const h=new Ai(so,oo,e,i);h.layers=this.layers,this.add(h);const d=new Ai(so,oo,e,i);d.layers=this.layers,this.add(d);const p=new Ai(so,oo,e,i);p.layers=this.layers,this.add(p);const g=new Ai(so,oo,e,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,c,h,d,p]=i;for(const g of i)this.remove(g);if(e===na)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Jc)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of i)this.add(g),g.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,p,g,_]=this.children,m=e.getRenderTarget(),x=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const R=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,l),e.render(i,c),e.setRenderTarget(r,1,l),e.render(i,h),e.setRenderTarget(r,2,l),e.render(i,d),e.setRenderTarget(r,3,l),e.render(i,p),e.setRenderTarget(r,4,l),e.render(i,g),r.texture.generateMipmaps=R,e.setRenderTarget(r,5,l),e.render(i,_),e.setRenderTarget(m,x,y),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class dS extends Hn{constructor(e=[],i=Mo,r,l,c,h,d,p,g,_){super(e,i,r,l,c,h,d,p,g,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class rT extends ss{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new dS(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new ls(5,5,5),c=new vr({name:"CubemapFromEquirect",uniforms:bo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ti,blending:pr});c.uniforms.tEquirect.value=i;const h=new Fn(l,c),d=i.minFilter;return i.minFilter===ns&&(i.minFilter=ta),new aT(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,r=!0,l=!0){const c=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,r,l);e.setRenderTarget(c)}}class ia extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sT={type:"move"};class rp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ia,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ia,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new st,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new st),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ia,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new st,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new st),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,c=null,h=null;const d=this._targetRay,p=this._grip,g=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(g&&e.hand){h=!0;for(const R of e.hand.values()){const M=i.getJointPose(R,r),S=this._getHandJoint(g,R);M!==null&&(S.matrix.fromArray(M.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=M.radius),S.visible=M!==null}const _=g.joints["index-finger-tip"],m=g.joints["thumb-tip"],x=_.position.distanceTo(m.position),y=.02,T=.005;g.inputState.pinching&&x>y+T?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&x<=y-T&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,r),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(sT)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=c!==null),g!==null&&(g.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new ia;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class gm{constructor(e,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=i,this.far=r}clone(){return new gm(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class oT extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ra,this.environmentIntensity=1,this.environmentRotation=new ra,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class lT{constructor(e,i){this.isInterleavedBuffer=!0,this.array=e,this.stride=i,this.count=e!==void 0?e.length/i:0,this.usage=im,this.updateRanges=[],this.version=0,this.uuid=Da()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,i,r){e*=this.stride,r*=i.stride;for(let l=0,c=this.stride;l<c;l++)this.array[e+l]=i.array[r+l];return this}set(e,i=0){return this.array.set(e,i),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Da()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Da()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Yn=new st;class tf{constructor(e,i,r,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=i,this.offset=r,this.normalized=l}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let i=0,r=this.data.count;i<r;i++)Yn.fromBufferAttribute(this,i),Yn.applyMatrix4(e),this.setXYZ(i,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)Yn.fromBufferAttribute(this,i),Yn.applyNormalMatrix(e),this.setXYZ(i,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)Yn.fromBufferAttribute(this,i),Yn.transformDirection(e),this.setXYZ(i,Yn.x,Yn.y,Yn.z);return this}getComponent(e,i){let r=this.array[e*this.data.stride+this.offset+i];return this.normalized&&(r=Bi(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=qe(r,this.array)),this.data.array[e*this.data.stride+this.offset+i]=r,this}setX(e,i){return this.normalized&&(i=qe(i,this.array)),this.data.array[e*this.data.stride+this.offset]=i,this}setY(e,i){return this.normalized&&(i=qe(i,this.array)),this.data.array[e*this.data.stride+this.offset+1]=i,this}setZ(e,i){return this.normalized&&(i=qe(i,this.array)),this.data.array[e*this.data.stride+this.offset+2]=i,this}setW(e,i){return this.normalized&&(i=qe(i,this.array)),this.data.array[e*this.data.stride+this.offset+3]=i,this}getX(e){let i=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(i=Bi(i,this.array)),i}getY(e){let i=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(i=Bi(i,this.array)),i}getZ(e){let i=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(i=Bi(i,this.array)),i}getW(e){let i=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(i=Bi(i,this.array)),i}setXY(e,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(i=qe(i,this.array),r=qe(r,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=r,this}setXYZ(e,i,r,l){return e=e*this.data.stride+this.offset,this.normalized&&(i=qe(i,this.array),r=qe(r,this.array),l=qe(l,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=r,this.data.array[e+2]=l,this}setXYZW(e,i,r,l,c){return e=e*this.data.stride+this.offset,this.normalized&&(i=qe(i,this.array),r=qe(r,this.array),l=qe(l,this.array),c=qe(c,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=r,this.data.array[e+2]=l,this.data.array[e+3]=c,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let r=0;r<this.count;r++){const l=r*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return new Ci(new this.array.constructor(i),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new tf(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let r=0;r<this.count;r++){const l=r*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class pS extends Ro{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let lo;const Al=new st,uo=new st,co=new st,fo=new _e,Rl=new _e,mS=new tn,Nc=new st,Cl=new st,Lc=new st,fx=new _e,sp=new _e,hx=new _e;class uT extends yn{constructor(e=new pS){if(super(),this.isSprite=!0,this.type="Sprite",lo===void 0){lo=new di;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new lT(i,5);lo.setIndex([0,1,2,0,2,3]),lo.setAttribute("position",new tf(r,3,0,!1)),lo.setAttribute("uv",new tf(r,2,3,!1))}this.geometry=lo,this.material=e,this.center=new _e(.5,.5),this.count=1}raycast(e,i){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),uo.setFromMatrixScale(this.matrixWorld),mS.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),co.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&uo.multiplyScalar(-co.z);const r=this.material.rotation;let l,c;r!==0&&(c=Math.cos(r),l=Math.sin(r));const h=this.center;Oc(Nc.set(-.5,-.5,0),co,h,uo,l,c),Oc(Cl.set(.5,-.5,0),co,h,uo,l,c),Oc(Lc.set(.5,.5,0),co,h,uo,l,c),fx.set(0,0),sp.set(1,0),hx.set(1,1);let d=e.ray.intersectTriangle(Nc,Cl,Lc,!1,Al);if(d===null&&(Oc(Cl.set(-.5,.5,0),co,h,uo,l,c),sp.set(0,1),d=e.ray.intersectTriangle(Nc,Lc,Cl,!1,Al),d===null))return;const p=e.ray.origin.distanceTo(Al);p<e.near||p>e.far||i.push({distance:p,point:Al.clone(),uv:Ri.getInterpolation(Al,Nc,Cl,Lc,fx,sp,hx,new _e),face:null,object:this})}copy(e,i){return super.copy(e,i),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Oc(o,e,i,r,l,c){fo.subVectors(o,i).addScalar(.5).multiply(r),l!==void 0?(Rl.x=c*fo.x-l*fo.y,Rl.y=l*fo.x+c*fo.y):Rl.copy(fo),o.copy(e),o.x+=Rl.x,o.y+=Rl.y,o.applyMatrix4(mS)}class cT extends Hn{constructor(e=null,i=1,r=1,l,c,h,d,p,g=hi,_=hi,m,x){super(null,h,d,p,g,_,l,c,m,x),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class dx extends Ci{constructor(e,i,r,l=1){super(e,i,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ho=new tn,px=new tn,zc=[],mx=new os,fT=new tn,wl=new Fn,Dl=new kl;class gS extends Fn{constructor(e,i,r){super(e,i),this.isInstancedMesh=!0,this.instanceMatrix=new dx(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<r;l++)this.setMatrixAt(l,fT)}computeBoundingBox(){const e=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new os),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<i;r++)this.getMatrixAt(r,ho),mx.copy(e.boundingBox).applyMatrix4(ho),this.boundingBox.union(mx)}computeBoundingSphere(){const e=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new kl),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<i;r++)this.getMatrixAt(r,ho),Dl.copy(e.boundingSphere).applyMatrix4(ho),this.boundingSphere.union(Dl)}copy(e,i){return super.copy(e,i),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,i){i.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,i){i.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,i){const r=i.morphTargetInfluences,l=this.morphTexture.source.data.data,c=r.length+1,h=e*c+1;for(let d=0;d<r.length;d++)r[d]=l[h+d]}raycast(e,i){const r=this.matrixWorld,l=this.count;if(wl.geometry=this.geometry,wl.material=this.material,wl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dl.copy(this.boundingSphere),Dl.applyMatrix4(r),e.ray.intersectsSphere(Dl)!==!1))for(let c=0;c<l;c++){this.getMatrixAt(c,ho),px.multiplyMatrices(r,ho),wl.matrixWorld=px,wl.raycast(e,zc);for(let h=0,d=zc.length;h<d;h++){const p=zc[h];p.instanceId=c,p.object=this,i.push(p)}zc.length=0}}setColorAt(e,i){this.instanceColor===null&&(this.instanceColor=new dx(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,i){i.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,i){const r=i.morphTargetInfluences,l=r.length+1;this.morphTexture===null&&(this.morphTexture=new cT(new Float32Array(l*this.count),l,this.count,cm,ea));const c=this.morphTexture.source.data.data;let h=0;for(let g=0;g<r.length;g++)h+=r[g];const d=this.geometry.morphTargetsRelative?1:1-h,p=l*e;c[p]=d,c.set(r,p+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const op=new st,hT=new st,dT=new Se;class Qr{constructor(e=new st(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=op.subVectors(r,i).cross(hT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(op),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(r,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||dT.getNormalMatrix(e),l=this.coplanarPoint(op).applyMatrix4(e),c=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const jr=new kl,pT=new _e(.5,.5),Pc=new st;class _m{constructor(e=new Qr,i=new Qr,r=new Qr,l=new Qr,c=new Qr,h=new Qr){this.planes=[e,i,r,l,c,h]}set(e,i,r,l,c,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=na,r=!1){const l=this.planes,c=e.elements,h=c[0],d=c[1],p=c[2],g=c[3],_=c[4],m=c[5],x=c[6],y=c[7],T=c[8],R=c[9],M=c[10],S=c[11],L=c[12],N=c[13],A=c[14],O=c[15];if(l[0].setComponents(g-h,y-_,S-T,O-L).normalize(),l[1].setComponents(g+h,y+_,S+T,O+L).normalize(),l[2].setComponents(g+d,y+m,S+R,O+N).normalize(),l[3].setComponents(g-d,y-m,S-R,O-N).normalize(),r)l[4].setComponents(p,x,M,A).normalize(),l[5].setComponents(g-p,y-x,S-M,O-A).normalize();else if(l[4].setComponents(g-p,y-x,S-M,O-A).normalize(),i===na)l[5].setComponents(g+p,y+x,S+M,O+A).normalize();else if(i===Jc)l[5].setComponents(p,x,M,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),jr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(jr)}intersectsSprite(e){jr.center.set(0,0,0);const i=pT.distanceTo(e.center);return jr.radius=.7071067811865476+i,jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(jr)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(Pc.x=l.normal.x>0?e.max.x:e.min.x,Pc.y=l.normal.y>0?e.max.y:e.min.y,Pc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Pc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class mT extends Hn{constructor(e,i,r,l,c,h,d,p,g){super(e,i,r,l,c,h,d,p,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _S extends Hn{constructor(e,i,r=rs,l,c,h,d=hi,p=hi,g,_=Il,m=1){if(_!==Il&&_!==Bl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:e,height:i,depth:m};super(x,l,c,h,d,p,_,r,g),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class vm extends di{constructor(e=1,i=32,r=0,l=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:i,thetaStart:r,thetaLength:l},i=Math.max(3,i);const c=[],h=[],d=[],p=[],g=new st,_=new _e;h.push(0,0,0),d.push(0,0,1),p.push(.5,.5);for(let m=0,x=3;m<=i;m++,x+=3){const y=r+m/i*l;g.x=e*Math.cos(y),g.y=e*Math.sin(y),h.push(g.x,g.y,g.z),d.push(0,0,1),_.x=(h[x]/e+1)/2,_.y=(h[x+1]/e+1)/2,p.push(_.x,_.y)}for(let m=1;m<=i;m++)c.push(m,m+1,0);this.setIndex(c),this.setAttribute("position",new _n(h,3)),this.setAttribute("normal",new _n(d,3)),this.setAttribute("uv",new _n(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vm(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Hl extends di{constructor(e=1,i=1,r=1,l=32,c=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:r,radialSegments:l,heightSegments:c,openEnded:h,thetaStart:d,thetaLength:p};const g=this;l=Math.floor(l),c=Math.floor(c);const _=[],m=[],x=[],y=[];let T=0;const R=[],M=r/2;let S=0;L(),h===!1&&(e>0&&N(!0),i>0&&N(!1)),this.setIndex(_),this.setAttribute("position",new _n(m,3)),this.setAttribute("normal",new _n(x,3)),this.setAttribute("uv",new _n(y,2));function L(){const A=new st,O=new st;let G=0;const P=(i-e)/r;for(let V=0;V<=c;V++){const D=[],U=V/c,B=U*(i-e)+e;for(let ut=0;ut<=l;ut++){const pt=ut/l,vt=pt*p+d,St=Math.sin(vt),Q=Math.cos(vt);O.x=B*St,O.y=-U*r+M,O.z=B*Q,m.push(O.x,O.y,O.z),A.set(St,P,Q).normalize(),x.push(A.x,A.y,A.z),y.push(pt,1-U),D.push(T++)}R.push(D)}for(let V=0;V<l;V++)for(let D=0;D<c;D++){const U=R[D][V],B=R[D+1][V],ut=R[D+1][V+1],pt=R[D][V+1];(e>0||D!==0)&&(_.push(U,B,pt),G+=3),(i>0||D!==c-1)&&(_.push(B,ut,pt),G+=3)}g.addGroup(S,G,0),S+=G}function N(A){const O=T,G=new _e,P=new st;let V=0;const D=A===!0?e:i,U=A===!0?1:-1;for(let ut=1;ut<=l;ut++)m.push(0,M*U,0),x.push(0,U,0),y.push(.5,.5),T++;const B=T;for(let ut=0;ut<=l;ut++){const vt=ut/l*p+d,St=Math.cos(vt),Q=Math.sin(vt);P.x=D*Q,P.y=M*U,P.z=D*St,m.push(P.x,P.y,P.z),x.push(0,U,0),G.x=St*.5+.5,G.y=Q*.5*U+.5,y.push(G.x,G.y),T++}for(let ut=0;ut<l;ut++){const pt=O+ut,vt=B+ut;A===!0?_.push(vt,vt+1,pt):_.push(vt+1,vt,pt),V+=3}g.addGroup(S,V,A===!0?1:2),S+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hl(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xm extends Hl{constructor(e=1,i=1,r=32,l=1,c=!1,h=0,d=Math.PI*2){super(0,e,i,r,l,c,h,d),this.type="ConeGeometry",this.parameters={radius:e,height:i,radialSegments:r,heightSegments:l,openEnded:c,thetaStart:h,thetaLength:d}}static fromJSON(e){return new xm(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Sm extends di{constructor(e=[],i=[],r=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:i,radius:r,detail:l};const c=[],h=[];d(l),g(r),_(),this.setAttribute("position",new _n(c,3)),this.setAttribute("normal",new _n(c.slice(),3)),this.setAttribute("uv",new _n(h,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function d(L){const N=new st,A=new st,O=new st;for(let G=0;G<i.length;G+=3)y(i[G+0],N),y(i[G+1],A),y(i[G+2],O),p(N,A,O,L)}function p(L,N,A,O){const G=O+1,P=[];for(let V=0;V<=G;V++){P[V]=[];const D=L.clone().lerp(A,V/G),U=N.clone().lerp(A,V/G),B=G-V;for(let ut=0;ut<=B;ut++)ut===0&&V===G?P[V][ut]=D:P[V][ut]=D.clone().lerp(U,ut/B)}for(let V=0;V<G;V++)for(let D=0;D<2*(G-V)-1;D++){const U=Math.floor(D/2);D%2===0?(x(P[V][U+1]),x(P[V+1][U]),x(P[V][U])):(x(P[V][U+1]),x(P[V+1][U+1]),x(P[V+1][U]))}}function g(L){const N=new st;for(let A=0;A<c.length;A+=3)N.x=c[A+0],N.y=c[A+1],N.z=c[A+2],N.normalize().multiplyScalar(L),c[A+0]=N.x,c[A+1]=N.y,c[A+2]=N.z}function _(){const L=new st;for(let N=0;N<c.length;N+=3){L.x=c[N+0],L.y=c[N+1],L.z=c[N+2];const A=M(L)/2/Math.PI+.5,O=S(L)/Math.PI+.5;h.push(A,1-O)}T(),m()}function m(){for(let L=0;L<h.length;L+=6){const N=h[L+0],A=h[L+2],O=h[L+4],G=Math.max(N,A,O),P=Math.min(N,A,O);G>.9&&P<.1&&(N<.2&&(h[L+0]+=1),A<.2&&(h[L+2]+=1),O<.2&&(h[L+4]+=1))}}function x(L){c.push(L.x,L.y,L.z)}function y(L,N){const A=L*3;N.x=e[A+0],N.y=e[A+1],N.z=e[A+2]}function T(){const L=new st,N=new st,A=new st,O=new st,G=new _e,P=new _e,V=new _e;for(let D=0,U=0;D<c.length;D+=9,U+=6){L.set(c[D+0],c[D+1],c[D+2]),N.set(c[D+3],c[D+4],c[D+5]),A.set(c[D+6],c[D+7],c[D+8]),G.set(h[U+0],h[U+1]),P.set(h[U+2],h[U+3]),V.set(h[U+4],h[U+5]),O.copy(L).add(N).add(A).divideScalar(3);const B=M(O);R(G,U+0,L,B),R(P,U+2,N,B),R(V,U+4,A,B)}}function R(L,N,A,O){O<0&&L.x===1&&(h[N]=L.x-1),A.x===0&&A.z===0&&(h[N]=O/2/Math.PI+.5)}function M(L){return Math.atan2(L.z,-L.x)}function S(L){return Math.atan2(-L.y,Math.sqrt(L.x*L.x+L.z*L.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sm(e.vertices,e.indices,e.radius,e.details)}}class ym extends Sm{constructor(e=1,i=0){const r=(1+Math.sqrt(5))/2,l=1/r,c=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-l,-r,0,-l,r,0,l,-r,0,l,r,-l,-r,0,-l,r,0,l,-r,0,l,r,0,-r,0,-l,r,0,-l,-r,0,l,r,0,l],h=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(c,h,e,i),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new ym(e.radius,e.detail)}}class nf extends di{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const c=e/2,h=i/2,d=Math.floor(r),p=Math.floor(l),g=d+1,_=p+1,m=e/d,x=i/p,y=[],T=[],R=[],M=[];for(let S=0;S<_;S++){const L=S*x-h;for(let N=0;N<g;N++){const A=N*m-c;T.push(A,-L,0),R.push(0,0,1),M.push(N/d),M.push(1-S/p)}}for(let S=0;S<p;S++)for(let L=0;L<d;L++){const N=L+g*S,A=L+g*(S+1),O=L+1+g*(S+1),G=L+1+g*S;y.push(N,A,G),y.push(A,O,G)}this.setIndex(y),this.setAttribute("position",new _n(T,3)),this.setAttribute("normal",new _n(R,3)),this.setAttribute("uv",new _n(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nf(e.width,e.height,e.widthSegments,e.heightSegments)}}class Mm extends di{constructor(e=1,i=32,r=16,l=0,c=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:r,phiStart:l,phiLength:c,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));const p=Math.min(h+d,Math.PI);let g=0;const _=[],m=new st,x=new st,y=[],T=[],R=[],M=[];for(let S=0;S<=r;S++){const L=[],N=S/r;let A=0;S===0&&h===0?A=.5/i:S===r&&p===Math.PI&&(A=-.5/i);for(let O=0;O<=i;O++){const G=O/i;m.x=-e*Math.cos(l+G*c)*Math.sin(h+N*d),m.y=e*Math.cos(h+N*d),m.z=e*Math.sin(l+G*c)*Math.sin(h+N*d),T.push(m.x,m.y,m.z),x.copy(m).normalize(),R.push(x.x,x.y,x.z),M.push(G+A,1-N),L.push(g++)}_.push(L)}for(let S=0;S<r;S++)for(let L=0;L<i;L++){const N=_[S][L+1],A=_[S][L],O=_[S+1][L],G=_[S+1][L+1];(S!==0||h>0)&&y.push(N,A,G),(S!==r-1||p<Math.PI)&&y.push(A,O,G)}this.setIndex(y),this.setAttribute("position",new _n(T,3)),this.setAttribute("normal",new _n(R,3)),this.setAttribute("uv",new _n(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mm(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class gT extends Ro{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=iS,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ra,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _T extends Ro{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=oE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class vT extends Ro{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class vS extends yn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class xT extends vS{constructor(e,i,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const lp=new tn,gx=new st,_x=new st;class ST{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=aa,this.map=null,this.mapPass=null,this.matrix=new tn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _m,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new un(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;gx.setFromMatrixPosition(e.matrixWorld),i.position.copy(gx),_x.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(_x),i.updateMatrixWorld(),lp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lp,i.coordinateSystem,i.reversedDepth),i.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(lp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class xS extends hS{constructor(e=-1,i=1,r=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=r-e,h=r+e,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=g*this.view.offsetX,h=c+g*this.view.width,d-=_*this.view.offsetY,p=d-_*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class yT extends ST{constructor(){super(new xS(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class MT extends vS{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new yT}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ET extends Ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function vx(o,e,i,r){const l=TT(r);switch(i){case $x:return o*e;case cm:return o*e/l.components*l.byteLength;case fm:return o*e/l.components*l.byteLength;case eS:return o*e*2/l.components*l.byteLength;case hm:return o*e*2/l.components*l.byteLength;case tS:return o*e*3/l.components*l.byteLength;case Hi:return o*e*4/l.components*l.byteLength;case dm:return o*e*4/l.components*l.byteLength;case kc:case Xc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case qc:case Yc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Np:case Op:return Math.max(o,16)*Math.max(e,8)/4;case Up:case Lp:return Math.max(o,8)*Math.max(e,8)/2;case zp:case Pp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Ip:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Bp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Fp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Hp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Gp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Vp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case kp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Xp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case qp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Yp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Wp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case jp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Zp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Kp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Qp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Wc:case Jp:case $p:return Math.ceil(o/4)*Math.ceil(e/4)*16;case nS:case tm:return Math.ceil(o/4)*Math.ceil(e/4)*8;case em:case nm:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function TT(o){switch(o){case aa:case Kx:return{byteLength:1,components:1};case zl:case Qx:case Gl:return{byteLength:2,components:1};case lm:case um:return{byteLength:2,components:4};case rs:case om:case ea:return{byteLength:4,components:1};case Jx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sm}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sm);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function SS(){let o=null,e=!1,i=null,r=null;function l(c,h){i(c,h),r=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function bT(o){const e=new WeakMap;function i(d,p){const g=d.array,_=d.usage,m=g.byteLength,x=o.createBuffer();o.bindBuffer(p,x),o.bufferData(p,g,_),d.onUploadCallback();let y;if(g instanceof Float32Array)y=o.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)y=o.HALF_FLOAT;else if(g instanceof Uint16Array)d.isFloat16BufferAttribute?y=o.HALF_FLOAT:y=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)y=o.SHORT;else if(g instanceof Uint32Array)y=o.UNSIGNED_INT;else if(g instanceof Int32Array)y=o.INT;else if(g instanceof Int8Array)y=o.BYTE;else if(g instanceof Uint8Array)y=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)y=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:x,type:y,bytesPerElement:g.BYTES_PER_ELEMENT,version:d.version,size:m}}function r(d,p,g){const _=p.array,m=p.updateRanges;if(o.bindBuffer(g,d),m.length===0)o.bufferSubData(g,0,_);else{m.sort((y,T)=>y.start-T.start);let x=0;for(let y=1;y<m.length;y++){const T=m[x],R=m[y];R.start<=T.start+T.count+1?T.count=Math.max(T.count,R.start+R.count-T.start):(++x,m[x]=R)}m.length=x+1;for(let y=0,T=m.length;y<T;y++){const R=m[y];o.bufferSubData(g,R.start*_.BYTES_PER_ELEMENT,_,R.start,R.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const g=e.get(d);if(g===void 0)e.set(d,i(d,p));else if(g.version<d.version){if(g.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,d,p),g.version=d.version}}return{get:l,remove:c,update:h}}var AT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,RT=`#ifdef USE_ALPHAHASH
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
#endif`,CT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,DT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,UT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,NT=`#ifdef USE_AOMAP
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
#endif`,LT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,OT=`#ifdef USE_BATCHING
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
#endif`,zT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,PT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,IT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,BT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,FT=`#ifdef USE_IRIDESCENCE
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
#endif`,HT=`#ifdef USE_BUMPMAP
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
#endif`,GT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,VT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,XT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,YT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,WT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jT=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ZT=`#define PI 3.141592653589793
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
} // validated`,KT=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,QT=`vec3 transformedNormal = objectNormal;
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
#endif`,JT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$T=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nb="gl_FragColor = linearToOutputTexel( gl_FragColor );",ib=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ab=`#ifdef USE_ENVMAP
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
#endif`,rb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sb=`#ifdef USE_ENVMAP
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
#endif`,ob=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lb=`#ifdef USE_ENVMAP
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
#endif`,ub=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,db=`#ifdef USE_GRADIENTMAP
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
}`,pb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_b=`uniform bool receiveShadow;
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
#endif`,vb=`#ifdef USE_ENVMAP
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
#endif`,xb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Eb=`PhysicalMaterial material;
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
#endif`,Tb=`struct PhysicalMaterial {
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
}`,bb=`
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
#endif`,Ab=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Db=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ub=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ob=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zb=`#if defined( USE_POINTS_UV )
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
#endif`,Pb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ib=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gb=`#ifdef USE_MORPHTARGETS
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
#endif`,Vb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jb=`#ifdef USE_NORMALMAP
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
#endif`,Zb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$b=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,aA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,oA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cA=`float getShadowMask() {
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
}`,fA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hA=`#ifdef USE_SKINNING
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
#endif`,dA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pA=`#ifdef USE_SKINNING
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
#endif`,mA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_A=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xA=`#ifdef USE_TRANSMISSION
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
#endif`,SA=`#ifdef USE_TRANSMISSION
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
#endif`,yA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,EA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const bA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,AA=`uniform sampler2D t2D;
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
}`,RA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UA=`#include <common>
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
}`,NA=`#if DEPTH_PACKING == 3200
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
}`,LA=`#define DISTANCE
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
}`,OA=`#define DISTANCE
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
}`,zA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,PA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IA=`uniform float scale;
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
}`,BA=`uniform vec3 diffuse;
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
}`,FA=`#include <common>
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
}`,HA=`uniform vec3 diffuse;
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
}`,GA=`#define LAMBERT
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
}`,VA=`#define LAMBERT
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
}`,kA=`#define MATCAP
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
}`,XA=`#define MATCAP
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
}`,qA=`#define NORMAL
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
}`,YA=`#define NORMAL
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
}`,WA=`#define PHONG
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
}`,jA=`#define PHONG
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
}`,ZA=`#define STANDARD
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
}`,KA=`#define STANDARD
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
}`,QA=`#define TOON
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
}`,JA=`#define TOON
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
}`,$A=`uniform float size;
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
}`,t2=`uniform vec3 diffuse;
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
}`,e2=`#include <common>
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
}`,n2=`uniform vec3 color;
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
}`,i2=`uniform float rotation;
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
}`,a2=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:AT,alphahash_pars_fragment:RT,alphamap_fragment:CT,alphamap_pars_fragment:wT,alphatest_fragment:DT,alphatest_pars_fragment:UT,aomap_fragment:NT,aomap_pars_fragment:LT,batching_pars_vertex:OT,batching_vertex:zT,begin_vertex:PT,beginnormal_vertex:IT,bsdfs:BT,iridescence_fragment:FT,bumpmap_pars_fragment:HT,clipping_planes_fragment:GT,clipping_planes_pars_fragment:VT,clipping_planes_pars_vertex:kT,clipping_planes_vertex:XT,color_fragment:qT,color_pars_fragment:YT,color_pars_vertex:WT,color_vertex:jT,common:ZT,cube_uv_reflection_fragment:KT,defaultnormal_vertex:QT,displacementmap_pars_vertex:JT,displacementmap_vertex:$T,emissivemap_fragment:tb,emissivemap_pars_fragment:eb,colorspace_fragment:nb,colorspace_pars_fragment:ib,envmap_fragment:ab,envmap_common_pars_fragment:rb,envmap_pars_fragment:sb,envmap_pars_vertex:ob,envmap_physical_pars_fragment:vb,envmap_vertex:lb,fog_vertex:ub,fog_pars_vertex:cb,fog_fragment:fb,fog_pars_fragment:hb,gradientmap_pars_fragment:db,lightmap_pars_fragment:pb,lights_lambert_fragment:mb,lights_lambert_pars_fragment:gb,lights_pars_begin:_b,lights_toon_fragment:xb,lights_toon_pars_fragment:Sb,lights_phong_fragment:yb,lights_phong_pars_fragment:Mb,lights_physical_fragment:Eb,lights_physical_pars_fragment:Tb,lights_fragment_begin:bb,lights_fragment_maps:Ab,lights_fragment_end:Rb,logdepthbuf_fragment:Cb,logdepthbuf_pars_fragment:wb,logdepthbuf_pars_vertex:Db,logdepthbuf_vertex:Ub,map_fragment:Nb,map_pars_fragment:Lb,map_particle_fragment:Ob,map_particle_pars_fragment:zb,metalnessmap_fragment:Pb,metalnessmap_pars_fragment:Ib,morphinstance_vertex:Bb,morphcolor_vertex:Fb,morphnormal_vertex:Hb,morphtarget_pars_vertex:Gb,morphtarget_vertex:Vb,normal_fragment_begin:kb,normal_fragment_maps:Xb,normal_pars_fragment:qb,normal_pars_vertex:Yb,normal_vertex:Wb,normalmap_pars_fragment:jb,clearcoat_normal_fragment_begin:Zb,clearcoat_normal_fragment_maps:Kb,clearcoat_pars_fragment:Qb,iridescence_pars_fragment:Jb,opaque_fragment:$b,packing:tA,premultiplied_alpha_fragment:eA,project_vertex:nA,dithering_fragment:iA,dithering_pars_fragment:aA,roughnessmap_fragment:rA,roughnessmap_pars_fragment:sA,shadowmap_pars_fragment:oA,shadowmap_pars_vertex:lA,shadowmap_vertex:uA,shadowmask_pars_fragment:cA,skinbase_vertex:fA,skinning_pars_vertex:hA,skinning_vertex:dA,skinnormal_vertex:pA,specularmap_fragment:mA,specularmap_pars_fragment:gA,tonemapping_fragment:_A,tonemapping_pars_fragment:vA,transmission_fragment:xA,transmission_pars_fragment:SA,uv_pars_fragment:yA,uv_pars_vertex:MA,uv_vertex:EA,worldpos_vertex:TA,background_vert:bA,background_frag:AA,backgroundCube_vert:RA,backgroundCube_frag:CA,cube_vert:wA,cube_frag:DA,depth_vert:UA,depth_frag:NA,distanceRGBA_vert:LA,distanceRGBA_frag:OA,equirect_vert:zA,equirect_frag:PA,linedashed_vert:IA,linedashed_frag:BA,meshbasic_vert:FA,meshbasic_frag:HA,meshlambert_vert:GA,meshlambert_frag:VA,meshmatcap_vert:kA,meshmatcap_frag:XA,meshnormal_vert:qA,meshnormal_frag:YA,meshphong_vert:WA,meshphong_frag:jA,meshphysical_vert:ZA,meshphysical_frag:KA,meshtoon_vert:QA,meshtoon_frag:JA,points_vert:$A,points_frag:t2,shadow_vert:e2,shadow_frag:n2,sprite_vert:i2,sprite_frag:a2},Xt={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},$i={basic:{uniforms:Wn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Wn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Wn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Wn([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Wn([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Wn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Wn([Xt.points,Xt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Wn([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Wn([Xt.common,Xt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Wn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Wn([Xt.sprite,Xt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distanceRGBA:{uniforms:Wn([Xt.common,Xt.displacementmap,{referencePosition:{value:new st},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distanceRGBA_vert,fragmentShader:ye.distanceRGBA_frag},shadow:{uniforms:Wn([Xt.lights,Xt.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};$i.physical={uniforms:Wn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};const Ic={r:0,b:0,g:0},Zr=new ra,r2=new tn;function s2(o,e,i,r,l,c,h){const d=new Ue(0);let p=c===!0?0:1,g,_,m=null,x=0,y=null;function T(N){let A=N.isScene===!0?N.background:null;return A&&A.isTexture&&(A=(N.backgroundBlurriness>0?i:e).get(A)),A}function R(N){let A=!1;const O=T(N);O===null?S(d,p):O&&O.isColor&&(S(O,1),A=!0);const G=o.xr.getEnvironmentBlendMode();G==="additive"?r.buffers.color.setClear(0,0,0,1,h):G==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||A)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(N,A){const O=T(A);O&&(O.isCubeTexture||O.mapping===ef)?(_===void 0&&(_=new Fn(new ls(1,1,1),new vr({name:"BackgroundCubeMaterial",uniforms:bo($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(G,P,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(_)),Zr.copy(A.backgroundRotation),Zr.x*=-1,Zr.y*=-1,Zr.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Zr.y*=-1,Zr.z*=-1),_.material.uniforms.envMap.value=O,_.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(r2.makeRotationFromEuler(Zr)),_.material.toneMapped=Pe.getTransfer(O.colorSpace)!==je,(m!==O||x!==O.version||y!==o.toneMapping)&&(_.material.needsUpdate=!0,m=O,x=O.version,y=o.toneMapping),_.layers.enableAll(),N.unshift(_,_.geometry,_.material,0,0,null)):O&&O.isTexture&&(g===void 0&&(g=new Fn(new nf(2,2),new vr({name:"BackgroundMaterial",uniforms:bo($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:_r,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(g)),g.material.uniforms.t2D.value=O,g.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,g.material.toneMapped=Pe.getTransfer(O.colorSpace)!==je,O.matrixAutoUpdate===!0&&O.updateMatrix(),g.material.uniforms.uvTransform.value.copy(O.matrix),(m!==O||x!==O.version||y!==o.toneMapping)&&(g.material.needsUpdate=!0,m=O,x=O.version,y=o.toneMapping),g.layers.enableAll(),N.unshift(g,g.geometry,g.material,0,0,null))}function S(N,A){N.getRGB(Ic,fS(o)),r.buffers.color.setClear(Ic.r,Ic.g,Ic.b,A,h)}function L(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return d},setClearColor:function(N,A=1){d.set(N),p=A,S(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(N){p=N,S(d,p)},render:R,addToRenderList:M,dispose:L}}function o2(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},l=x(null);let c=l,h=!1;function d(U,B,ut,pt,vt){let St=!1;const Q=m(pt,ut,B);c!==Q&&(c=Q,g(c.object)),St=y(U,pt,ut,vt),St&&T(U,pt,ut,vt),vt!==null&&e.update(vt,o.ELEMENT_ARRAY_BUFFER),(St||h)&&(h=!1,A(U,B,ut,pt),vt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(vt).buffer))}function p(){return o.createVertexArray()}function g(U){return o.bindVertexArray(U)}function _(U){return o.deleteVertexArray(U)}function m(U,B,ut){const pt=ut.wireframe===!0;let vt=r[U.id];vt===void 0&&(vt={},r[U.id]=vt);let St=vt[B.id];St===void 0&&(St={},vt[B.id]=St);let Q=St[pt];return Q===void 0&&(Q=x(p()),St[pt]=Q),Q}function x(U){const B=[],ut=[],pt=[];for(let vt=0;vt<i;vt++)B[vt]=0,ut[vt]=0,pt[vt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:ut,attributeDivisors:pt,object:U,attributes:{},index:null}}function y(U,B,ut,pt){const vt=c.attributes,St=B.attributes;let Q=0;const ct=ut.getAttributes();for(const q in ct)if(ct[q].location>=0){const At=vt[q];let Pt=St[q];if(Pt===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(Pt=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(Pt=U.instanceColor)),At===void 0||At.attribute!==Pt||Pt&&At.data!==Pt.data)return!0;Q++}return c.attributesNum!==Q||c.index!==pt}function T(U,B,ut,pt){const vt={},St=B.attributes;let Q=0;const ct=ut.getAttributes();for(const q in ct)if(ct[q].location>=0){let At=St[q];At===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(At=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(At=U.instanceColor));const Pt={};Pt.attribute=At,At&&At.data&&(Pt.data=At.data),vt[q]=Pt,Q++}c.attributes=vt,c.attributesNum=Q,c.index=pt}function R(){const U=c.newAttributes;for(let B=0,ut=U.length;B<ut;B++)U[B]=0}function M(U){S(U,0)}function S(U,B){const ut=c.newAttributes,pt=c.enabledAttributes,vt=c.attributeDivisors;ut[U]=1,pt[U]===0&&(o.enableVertexAttribArray(U),pt[U]=1),vt[U]!==B&&(o.vertexAttribDivisor(U,B),vt[U]=B)}function L(){const U=c.newAttributes,B=c.enabledAttributes;for(let ut=0,pt=B.length;ut<pt;ut++)B[ut]!==U[ut]&&(o.disableVertexAttribArray(ut),B[ut]=0)}function N(U,B,ut,pt,vt,St,Q){Q===!0?o.vertexAttribIPointer(U,B,ut,vt,St):o.vertexAttribPointer(U,B,ut,pt,vt,St)}function A(U,B,ut,pt){R();const vt=pt.attributes,St=ut.getAttributes(),Q=B.defaultAttributeValues;for(const ct in St){const q=St[ct];if(q.location>=0){let dt=vt[ct];if(dt===void 0&&(ct==="instanceMatrix"&&U.instanceMatrix&&(dt=U.instanceMatrix),ct==="instanceColor"&&U.instanceColor&&(dt=U.instanceColor)),dt!==void 0){const At=dt.normalized,Pt=dt.itemSize,Yt=e.get(dt);if(Yt===void 0)continue;const ue=Yt.buffer,X=Yt.type,Y=Yt.bytesPerElement,xt=X===o.INT||X===o.UNSIGNED_INT||dt.gpuType===om;if(dt.isInterleavedBufferAttribute){const rt=dt.data,I=rt.stride,k=dt.offset;if(rt.isInstancedInterleavedBuffer){for(let W=0;W<q.locationSize;W++)S(q.location+W,rt.meshPerAttribute);U.isInstancedMesh!==!0&&pt._maxInstanceCount===void 0&&(pt._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let W=0;W<q.locationSize;W++)M(q.location+W);o.bindBuffer(o.ARRAY_BUFFER,ue);for(let W=0;W<q.locationSize;W++)N(q.location+W,Pt/q.locationSize,X,At,I*Y,(k+Pt/q.locationSize*W)*Y,xt)}else{if(dt.isInstancedBufferAttribute){for(let rt=0;rt<q.locationSize;rt++)S(q.location+rt,dt.meshPerAttribute);U.isInstancedMesh!==!0&&pt._maxInstanceCount===void 0&&(pt._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let rt=0;rt<q.locationSize;rt++)M(q.location+rt);o.bindBuffer(o.ARRAY_BUFFER,ue);for(let rt=0;rt<q.locationSize;rt++)N(q.location+rt,Pt/q.locationSize,X,At,Pt*Y,Pt/q.locationSize*rt*Y,xt)}}else if(Q!==void 0){const At=Q[ct];if(At!==void 0)switch(At.length){case 2:o.vertexAttrib2fv(q.location,At);break;case 3:o.vertexAttrib3fv(q.location,At);break;case 4:o.vertexAttrib4fv(q.location,At);break;default:o.vertexAttrib1fv(q.location,At)}}}}L()}function O(){V();for(const U in r){const B=r[U];for(const ut in B){const pt=B[ut];for(const vt in pt)_(pt[vt].object),delete pt[vt];delete B[ut]}delete r[U]}}function G(U){if(r[U.id]===void 0)return;const B=r[U.id];for(const ut in B){const pt=B[ut];for(const vt in pt)_(pt[vt].object),delete pt[vt];delete B[ut]}delete r[U.id]}function P(U){for(const B in r){const ut=r[B];if(ut[U.id]===void 0)continue;const pt=ut[U.id];for(const vt in pt)_(pt[vt].object),delete pt[vt];delete ut[U.id]}}function V(){D(),h=!0,c!==l&&(c=l,g(c.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:V,resetDefaultState:D,dispose:O,releaseStatesOfGeometry:G,releaseStatesOfProgram:P,initAttributes:R,enableAttribute:M,disableUnusedAttributes:L}}function l2(o,e,i){let r;function l(g){r=g}function c(g,_){o.drawArrays(r,g,_),i.update(_,r,1)}function h(g,_,m){m!==0&&(o.drawArraysInstanced(r,g,_,m),i.update(_,r,m))}function d(g,_,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,g,0,_,0,m);let y=0;for(let T=0;T<m;T++)y+=_[T];i.update(y,r,1)}function p(g,_,m,x){if(m===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let T=0;T<g.length;T++)h(g[T],_[T],x[T]);else{y.multiDrawArraysInstancedWEBGL(r,g,0,_,0,x,0,m);let T=0;for(let R=0;R<m;R++)T+=_[R]*x[R];i.update(T,r,1)}}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function u2(o,e,i,r){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(P){return!(P!==Hi&&r.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(P){const V=P===Gl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==aa&&r.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==ea&&!V)}function p(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const _=p(g);_!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",_,"instead."),g=_);const m=i.logarithmicDepthBuffer===!0,x=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),y=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),L=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),N=o.getParameter(o.MAX_VARYING_VECTORS),A=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),O=T>0,G=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:g,logarithmicDepthBuffer:m,reversedDepthBuffer:x,maxTextures:y,maxVertexTextures:T,maxTextureSize:R,maxCubemapSize:M,maxAttributes:S,maxVertexUniforms:L,maxVaryings:N,maxFragmentUniforms:A,vertexTextures:O,maxSamples:G}}function c2(o){const e=this;let i=null,r=0,l=!1,c=!1;const h=new Qr,d=new Se,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,x){const y=m.length!==0||x||r!==0||l;return l=x,r=m.length,y},this.beginShadows=function(){c=!0,_(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(m,x){i=_(m,x,0)},this.setState=function(m,x,y){const T=m.clippingPlanes,R=m.clipIntersection,M=m.clipShadows,S=o.get(m);if(!l||T===null||T.length===0||c&&!M)c?_(null):g();else{const L=c?0:r,N=L*4;let A=S.clippingState||null;p.value=A,A=_(T,x,N,y);for(let O=0;O!==N;++O)A[O]=i[O];S.clippingState=A,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=L}};function g(){p.value!==i&&(p.value=i,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function _(m,x,y,T){const R=m!==null?m.length:0;let M=null;if(R!==0){if(M=p.value,T!==!0||M===null){const S=y+R*4,L=x.matrixWorldInverse;d.getNormalMatrix(L),(M===null||M.length<S)&&(M=new Float32Array(S));for(let N=0,A=y;N!==R;++N,A+=4)h.copy(m[N]).applyMatrix4(L,d),h.normal.toArray(M,A),M[A+3]=h.constant}p.value=M,p.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,M}}function f2(o){let e=new WeakMap;function i(h,d){return d===Rp?h.mapping=Mo:d===Cp&&(h.mapping=Eo),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===Rp||d===Cp)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const g=new rT(p.height);return g.fromEquirectangularTexture(o,h),e.set(h,g),h.addEventListener("dispose",l),i(g.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function c(){e=new WeakMap}return{get:r,dispose:c}}const mo=4,xx=[.125,.215,.35,.446,.526,.582],ts=20,up=new xS,Sx=new Ue;let cp=null,fp=0,hp=0,dp=!1;const Jr=(1+Math.sqrt(5))/2,po=1/Jr,yx=[new st(-Jr,po,0),new st(Jr,po,0),new st(-po,0,Jr),new st(po,0,Jr),new st(0,Jr,-po),new st(0,Jr,po),new st(-1,1,-1),new st(1,1,-1),new st(-1,1,1),new st(1,1,1)],h2=new st;class Mx{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,r=.1,l=100,c={}){const{size:h=256,position:d=h2}=c;cp=this._renderer.getRenderTarget(),fp=this._renderer.getActiveCubeFace(),hp=this._renderer.getActiveMipmapLevel(),dp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,r,l,p,d),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(cp,fp,hp),this._renderer.xr.enabled=dp,e.scissorTest=!1,Bc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===Mo||e.mapping===Eo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),cp=this._renderer.getRenderTarget(),fp=this._renderer.getActiveCubeFace(),hp=this._renderer.getActiveMipmapLevel(),dp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:ta,minFilter:ta,generateMipmaps:!1,type:Gl,format:Hi,colorSpace:To,depthBuffer:!1},l=Ex(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ex(e,i,r);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=d2(c)),this._blurMaterial=p2(c,e,i)}return l}_compileMaterial(e){const i=new Fn(this._lodPlanes[0],e);this._renderer.compile(i,up)}_sceneToCubeUV(e,i,r,l,c){const p=new Ai(90,1,i,r),g=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],m=this._renderer,x=m.autoClear,y=m.toneMapping;m.getClearColor(Sx),m.toneMapping=mr,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(l),m.clearDepth(),m.setRenderTarget(null));const R=new is({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1}),M=new Fn(new ls,R);let S=!1;const L=e.background;L?L.isColor&&(R.color.copy(L),e.background=null,S=!0):(R.color.copy(Sx),S=!0);for(let N=0;N<6;N++){const A=N%3;A===0?(p.up.set(0,g[N],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x+_[N],c.y,c.z)):A===1?(p.up.set(0,0,g[N]),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y+_[N],c.z)):(p.up.set(0,g[N],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y,c.z+_[N]));const O=this._cubeSize;Bc(l,A*O,N>2?O:0,O,O),m.setRenderTarget(l),S&&m.render(M,p),m.render(e,p)}M.geometry.dispose(),M.material.dispose(),m.toneMapping=y,m.autoClear=x,e.background=L}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===Mo||e.mapping===Eo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=bx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tx());const c=l?this._cubemapMaterial:this._equirectMaterial,h=new Fn(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=e;const p=this._cubeSize;Bc(i,0,0,3*p,2*p),r.setRenderTarget(i),r.render(h,up)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const h=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=yx[(l-c-1)%yx.length];this._blur(e,c-1,c,h,d)}i.autoClear=r}_blur(e,i,r,l,c){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,r,l,"latitudinal",c),this._halfBlur(h,e,r,r,l,"longitudinal",c)}_halfBlur(e,i,r,l,c,h,d){const p=this._renderer,g=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,m=new Fn(this._lodPlanes[l],g),x=g.uniforms,y=this._sizeLods[r]-1,T=isFinite(c)?Math.PI/(2*y):2*Math.PI/(2*ts-1),R=c/T,M=isFinite(c)?1+Math.floor(_*R):ts;M>ts&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${ts}`);const S=[];let L=0;for(let P=0;P<ts;++P){const V=P/R,D=Math.exp(-V*V/2);S.push(D),P===0?L+=D:P<M&&(L+=2*D)}for(let P=0;P<S.length;P++)S[P]=S[P]/L;x.envMap.value=e.texture,x.samples.value=M,x.weights.value=S,x.latitudinal.value=h==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:N}=this;x.dTheta.value=T,x.mipInt.value=N-r;const A=this._sizeLods[l],O=3*A*(l>N-mo?l-N+mo:0),G=4*(this._cubeSize-A);Bc(i,O,G,3*A,2*A),p.setRenderTarget(i),p.render(m,up)}}function d2(o){const e=[],i=[],r=[];let l=o;const c=o-mo+1+xx.length;for(let h=0;h<c;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>o-mo?p=xx[h-o+mo-1]:h===0&&(p=0),r.push(p);const g=1/(d-2),_=-g,m=1+g,x=[_,_,m,_,m,m,_,_,m,m,_,m],y=6,T=6,R=3,M=2,S=1,L=new Float32Array(R*T*y),N=new Float32Array(M*T*y),A=new Float32Array(S*T*y);for(let G=0;G<y;G++){const P=G%3*2/3-1,V=G>2?0:-1,D=[P,V,0,P+2/3,V,0,P+2/3,V+1,0,P,V,0,P+2/3,V+1,0,P,V+1,0];L.set(D,R*T*G),N.set(x,M*T*G);const U=[G,G,G,G,G,G];A.set(U,S*T*G)}const O=new di;O.setAttribute("position",new Ci(L,R)),O.setAttribute("uv",new Ci(N,M)),O.setAttribute("faceIndex",new Ci(A,S)),e.push(O),l>mo&&l--}return{lodPlanes:e,sizeLods:i,sigmas:r}}function Ex(o,e,i){const r=new ss(o,e,i);return r.texture.mapping=ef,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Bc(o,e,i,r,l){o.viewport.set(e,i,r,l),o.scissor.set(e,i,r,l)}function p2(o,e,i){const r=new Float32Array(ts),l=new st(0,1,0);return new vr({name:"SphericalGaussianBlur",defines:{n:ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Em(),fragmentShader:`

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
		`,blending:pr,depthTest:!1,depthWrite:!1})}function Tx(){return new vr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Em(),fragmentShader:`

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
		`,blending:pr,depthTest:!1,depthWrite:!1})}function bx(){return new vr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Em(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pr,depthTest:!1,depthWrite:!1})}function Em(){return`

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
	`}function m2(o){let e=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const p=d.mapping,g=p===Rp||p===Cp,_=p===Mo||p===Eo;if(g||_){let m=e.get(d);const x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new Mx(o)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const y=d.image;return g&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new Mx(o)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",c),m.texture):null}}}return d}function l(d){let p=0;const g=6;for(let _=0;_<g;_++)d[_]!==void 0&&p++;return p===g}function c(d){const p=d.target;p.removeEventListener("dispose",c);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function g2(o){const e={};function i(r){if(e[r]!==void 0)return e[r];let l;switch(r){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(r)}return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&xo("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function _2(o,e,i,r){const l={},c=new WeakMap;function h(m){const x=m.target;x.index!==null&&e.remove(x.index);for(const T in x.attributes)e.remove(x.attributes[T]);x.removeEventListener("dispose",h),delete l[x.id];const y=c.get(x);y&&(e.remove(y),c.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function d(m,x){return l[x.id]===!0||(x.addEventListener("dispose",h),l[x.id]=!0,i.memory.geometries++),x}function p(m){const x=m.attributes;for(const y in x)e.update(x[y],o.ARRAY_BUFFER)}function g(m){const x=[],y=m.index,T=m.attributes.position;let R=0;if(y!==null){const L=y.array;R=y.version;for(let N=0,A=L.length;N<A;N+=3){const O=L[N+0],G=L[N+1],P=L[N+2];x.push(O,G,G,P,P,O)}}else if(T!==void 0){const L=T.array;R=T.version;for(let N=0,A=L.length/3-1;N<A;N+=3){const O=N+0,G=N+1,P=N+2;x.push(O,G,G,P,P,O)}}else return;const M=new(rS(x)?cS:uS)(x,1);M.version=R;const S=c.get(m);S&&e.remove(S),c.set(m,M)}function _(m){const x=c.get(m);if(x){const y=m.index;y!==null&&x.version<y.version&&g(m)}else g(m);return c.get(m)}return{get:d,update:p,getWireframeAttribute:_}}function v2(o,e,i){let r;function l(x){r=x}let c,h;function d(x){c=x.type,h=x.bytesPerElement}function p(x,y){o.drawElements(r,y,c,x*h),i.update(y,r,1)}function g(x,y,T){T!==0&&(o.drawElementsInstanced(r,y,c,x*h,T),i.update(y,r,T))}function _(x,y,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,y,0,c,x,0,T);let M=0;for(let S=0;S<T;S++)M+=y[S];i.update(M,r,1)}function m(x,y,T,R){if(T===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let S=0;S<x.length;S++)g(x[S]/h,y[S],R[S]);else{M.multiDrawElementsInstancedWEBGL(r,y,0,c,x,0,R,0,T);let S=0;for(let L=0;L<T;L++)S+=y[L]*R[L];i.update(S,r,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=g,this.renderMultiDraw=_,this.renderMultiDrawInstances=m}function x2(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(c/3);break;case o.LINES:i.lines+=d*(c/2);break;case o.LINE_STRIP:i.lines+=d*(c-1);break;case o.LINE_LOOP:i.lines+=d*c;break;case o.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function S2(o,e,i){const r=new WeakMap,l=new un;function c(h,d,p){const g=h.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=_!==void 0?_.length:0;let x=r.get(d);if(x===void 0||x.count!==m){let U=function(){V.dispose(),r.delete(d),d.removeEventListener("dispose",U)};var y=U;x!==void 0&&x.texture.dispose();const T=d.morphAttributes.position!==void 0,R=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],L=d.morphAttributes.normal||[],N=d.morphAttributes.color||[];let A=0;T===!0&&(A=1),R===!0&&(A=2),M===!0&&(A=3);let O=d.attributes.position.count*A,G=1;O>e.maxTextureSize&&(G=Math.ceil(O/e.maxTextureSize),O=e.maxTextureSize);const P=new Float32Array(O*G*4*m),V=new sS(P,O,G,m);V.type=ea,V.needsUpdate=!0;const D=A*4;for(let B=0;B<m;B++){const ut=S[B],pt=L[B],vt=N[B],St=O*G*4*B;for(let Q=0;Q<ut.count;Q++){const ct=Q*D;T===!0&&(l.fromBufferAttribute(ut,Q),P[St+ct+0]=l.x,P[St+ct+1]=l.y,P[St+ct+2]=l.z,P[St+ct+3]=0),R===!0&&(l.fromBufferAttribute(pt,Q),P[St+ct+4]=l.x,P[St+ct+5]=l.y,P[St+ct+6]=l.z,P[St+ct+7]=0),M===!0&&(l.fromBufferAttribute(vt,Q),P[St+ct+8]=l.x,P[St+ct+9]=l.y,P[St+ct+10]=l.z,P[St+ct+11]=vt.itemSize===4?l.w:1)}}x={count:m,texture:V,size:new _e(O,G)},r.set(d,x),d.addEventListener("dispose",U)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let T=0;for(let M=0;M<g.length;M++)T+=g[M];const R=d.morphTargetsRelative?1:1-T;p.getUniforms().setValue(o,"morphTargetBaseInfluence",R),p.getUniforms().setValue(o,"morphTargetInfluences",g)}p.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:c}}function y2(o,e,i,r){let l=new WeakMap;function c(p){const g=r.render.frame,_=p.geometry,m=e.get(p,_);if(l.get(m)!==g&&(e.update(m),l.set(m,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==g&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,g))),p.isSkinnedMesh){const x=p.skeleton;l.get(x)!==g&&(x.update(),l.set(x,g))}return m}function h(){l=new WeakMap}function d(p){const g=p.target;g.removeEventListener("dispose",d),i.remove(g.instanceMatrix),g.instanceColor!==null&&i.remove(g.instanceColor)}return{update:c,dispose:h}}const yS=new Hn,Ax=new _S(1,1),MS=new sS,ES=new GE,TS=new dS,Rx=[],Cx=[],wx=new Float32Array(16),Dx=new Float32Array(9),Ux=new Float32Array(4);function Co(o,e,i){const r=o[0];if(r<=0||r>0)return o;const l=e*i;let c=Rx[l];if(c===void 0&&(c=new Float32Array(l),Rx[l]=c),e!==0){r.toArray(c,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(c,d)}return c}function Mn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function En(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function af(o,e){let i=Cx[e];i===void 0&&(i=new Int32Array(e),Cx[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function M2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function E2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Mn(i,e))return;o.uniform2fv(this.addr,e),En(i,e)}}function T2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Mn(i,e))return;o.uniform3fv(this.addr,e),En(i,e)}}function b2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Mn(i,e))return;o.uniform4fv(this.addr,e),En(i,e)}}function A2(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(Mn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),En(i,e)}else{if(Mn(i,r))return;Ux.set(r),o.uniformMatrix2fv(this.addr,!1,Ux),En(i,r)}}function R2(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(Mn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),En(i,e)}else{if(Mn(i,r))return;Dx.set(r),o.uniformMatrix3fv(this.addr,!1,Dx),En(i,r)}}function C2(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(Mn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),En(i,e)}else{if(Mn(i,r))return;wx.set(r),o.uniformMatrix4fv(this.addr,!1,wx),En(i,r)}}function w2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function D2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Mn(i,e))return;o.uniform2iv(this.addr,e),En(i,e)}}function U2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Mn(i,e))return;o.uniform3iv(this.addr,e),En(i,e)}}function N2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Mn(i,e))return;o.uniform4iv(this.addr,e),En(i,e)}}function L2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function O2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Mn(i,e))return;o.uniform2uiv(this.addr,e),En(i,e)}}function z2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Mn(i,e))return;o.uniform3uiv(this.addr,e),En(i,e)}}function P2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Mn(i,e))return;o.uniform4uiv(this.addr,e),En(i,e)}}function I2(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(Ax.compareFunction=aS,c=Ax):c=yS,i.setTexture2D(e||c,l)}function B2(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||ES,l)}function F2(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||TS,l)}function H2(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||MS,l)}function G2(o){switch(o){case 5126:return M2;case 35664:return E2;case 35665:return T2;case 35666:return b2;case 35674:return A2;case 35675:return R2;case 35676:return C2;case 5124:case 35670:return w2;case 35667:case 35671:return D2;case 35668:case 35672:return U2;case 35669:case 35673:return N2;case 5125:return L2;case 36294:return O2;case 36295:return z2;case 36296:return P2;case 35678:case 36198:case 36298:case 36306:case 35682:return I2;case 35679:case 36299:case 36307:return B2;case 35680:case 36300:case 36308:case 36293:return F2;case 36289:case 36303:case 36311:case 36292:return H2}}function V2(o,e){o.uniform1fv(this.addr,e)}function k2(o,e){const i=Co(e,this.size,2);o.uniform2fv(this.addr,i)}function X2(o,e){const i=Co(e,this.size,3);o.uniform3fv(this.addr,i)}function q2(o,e){const i=Co(e,this.size,4);o.uniform4fv(this.addr,i)}function Y2(o,e){const i=Co(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function W2(o,e){const i=Co(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function j2(o,e){const i=Co(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function Z2(o,e){o.uniform1iv(this.addr,e)}function K2(o,e){o.uniform2iv(this.addr,e)}function Q2(o,e){o.uniform3iv(this.addr,e)}function J2(o,e){o.uniform4iv(this.addr,e)}function $2(o,e){o.uniform1uiv(this.addr,e)}function tR(o,e){o.uniform2uiv(this.addr,e)}function eR(o,e){o.uniform3uiv(this.addr,e)}function nR(o,e){o.uniform4uiv(this.addr,e)}function iR(o,e,i){const r=this.cache,l=e.length,c=af(i,l);Mn(r,c)||(o.uniform1iv(this.addr,c),En(r,c));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||yS,c[h])}function aR(o,e,i){const r=this.cache,l=e.length,c=af(i,l);Mn(r,c)||(o.uniform1iv(this.addr,c),En(r,c));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||ES,c[h])}function rR(o,e,i){const r=this.cache,l=e.length,c=af(i,l);Mn(r,c)||(o.uniform1iv(this.addr,c),En(r,c));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||TS,c[h])}function sR(o,e,i){const r=this.cache,l=e.length,c=af(i,l);Mn(r,c)||(o.uniform1iv(this.addr,c),En(r,c));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||MS,c[h])}function oR(o){switch(o){case 5126:return V2;case 35664:return k2;case 35665:return X2;case 35666:return q2;case 35674:return Y2;case 35675:return W2;case 35676:return j2;case 5124:case 35670:return Z2;case 35667:case 35671:return K2;case 35668:case 35672:return Q2;case 35669:case 35673:return J2;case 5125:return $2;case 36294:return tR;case 36295:return eR;case 36296:return nR;case 35678:case 36198:case 36298:case 36306:case 35682:return iR;case 35679:case 36299:case 36307:return aR;case 35680:case 36300:case 36308:case 36293:return rR;case 36289:case 36303:case 36311:case 36292:return sR}}class lR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=G2(i.type)}}class uR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=oR(i.type)}}class cR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(e,i[d.id],r)}}}const pp=/(\w+)(\])?(\[|\.)?/g;function Nx(o,e){o.seq.push(e),o.map[e.id]=e}function fR(o,e,i){const r=o.name,l=r.length;for(pp.lastIndex=0;;){const c=pp.exec(r),h=pp.lastIndex;let d=c[1];const p=c[2]==="]",g=c[3];if(p&&(d=d|0),g===void 0||g==="["&&h+2===l){Nx(i,g===void 0?new lR(d,o,e):new uR(d,o,e));break}else{let m=i.map[d];m===void 0&&(m=new cR(d),Nx(i,m)),i=m}}}class jc{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const c=e.getActiveUniform(i,l),h=e.getUniformLocation(i,c.name);fR(c,h,this)}}setValue(e,i,r,l){const c=this.map[i];c!==void 0&&c.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],p=r[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,c=e.length;l!==c;++l){const h=e[l];h.id in i&&r.push(h)}return r}}function Lx(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const hR=37297;let dR=0;function pR(o,e){const i=o.split(`
`),r=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let h=l;h<c;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const Ox=new Se;function mR(o){Pe._getMatrix(Ox,Pe.workingColorSpace,o);const e=`mat3( ${Ox.elements.map(i=>i.toFixed(4))} )`;switch(Pe.getTransfer(o)){case Qc:return[e,"LinearTransferOETF"];case je:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function zx(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),c=(o.getShaderInfoLog(e)||"").trim();if(r&&c==="")return"";const h=/ERROR: 0:(\d+)/.exec(c);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+c+`

`+pR(o.getShaderSource(e),d)}else return c}function gR(o,e){const i=mR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function _R(o,e){let i;switch(e){case tE:i="Linear";break;case eE:i="Reinhard";break;case nE:i="Cineon";break;case jx:i="ACESFilmic";break;case aE:i="AgX";break;case rE:i="Neutral";break;case iE:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Fc=new st;function vR(){Pe.getLuminanceCoefficients(Fc);const o=Fc.x.toFixed(4),e=Fc.y.toFixed(4),i=Fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ul).join(`
`)}function SR(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function yR(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const c=o.getActiveAttrib(e,l),h=c.name;let d=1;c.type===o.FLOAT_MAT2&&(d=2),c.type===o.FLOAT_MAT3&&(d=3),c.type===o.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function Ul(o){return o!==""}function Px(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ix(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const MR=/^[ \t]*#include +<([\w\d./]+)>/gm;function am(o){return o.replace(MR,TR)}const ER=new Map;function TR(o,e){let i=ye[e];if(i===void 0){const r=ER.get(e);if(r!==void 0)i=ye[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return am(i)}const bR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bx(o){return o.replace(bR,AR)}function AR(o,e,i,r){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function Fx(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function RR(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Yx?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===L1?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ra&&(e="SHADOWMAP_TYPE_VSM"),e}function CR(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Mo:case Eo:e="ENVMAP_TYPE_CUBE";break;case ef:e="ENVMAP_TYPE_CUBE_UV";break}return e}function wR(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Eo:e="ENVMAP_MODE_REFRACTION";break}return e}function DR(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Wx:e="ENVMAP_BLENDING_MULTIPLY";break;case J1:e="ENVMAP_BLENDING_MIX";break;case $1:e="ENVMAP_BLENDING_ADD";break}return e}function UR(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function NR(o,e,i,r){const l=o.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=RR(i),g=CR(i),_=wR(i),m=DR(i),x=UR(i),y=xR(i),T=SR(c),R=l.createProgram();let M,S,L=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Ul).join(`
`),M.length>0&&(M+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Ul).join(`
`),S.length>0&&(S+=`
`)):(M=[Fx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ul).join(`
`),S=[Fx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+_:"",i.envMap?"#define "+m:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==mr?"#define TONE_MAPPING":"",i.toneMapping!==mr?ye.tonemapping_pars_fragment:"",i.toneMapping!==mr?_R("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,gR("linearToOutputTexel",i.outputColorSpace),vR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ul).join(`
`)),h=am(h),h=Px(h,i),h=Ix(h,i),d=am(d),d=Px(d,i),d=Ix(d,i),h=Bx(h),d=Bx(d),i.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,M=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,S=["#define varying in",i.glslVersion===Yv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Yv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const N=L+M+h,A=L+S+d,O=Lx(l,l.VERTEX_SHADER,N),G=Lx(l,l.FRAGMENT_SHADER,A);l.attachShader(R,O),l.attachShader(R,G),i.index0AttributeName!==void 0?l.bindAttribLocation(R,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(R,0,"position"),l.linkProgram(R);function P(B){if(o.debug.checkShaderErrors){const ut=l.getProgramInfoLog(R)||"",pt=l.getShaderInfoLog(O)||"",vt=l.getShaderInfoLog(G)||"",St=ut.trim(),Q=pt.trim(),ct=vt.trim();let q=!0,dt=!0;if(l.getProgramParameter(R,l.LINK_STATUS)===!1)if(q=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,R,O,G);else{const At=zx(l,O,"vertex"),Pt=zx(l,G,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(R,l.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+St+`
`+At+`
`+Pt)}else St!==""?console.warn("THREE.WebGLProgram: Program Info Log:",St):(Q===""||ct==="")&&(dt=!1);dt&&(B.diagnostics={runnable:q,programLog:St,vertexShader:{log:Q,prefix:M},fragmentShader:{log:ct,prefix:S}})}l.deleteShader(O),l.deleteShader(G),V=new jc(l,R),D=yR(l,R)}let V;this.getUniforms=function(){return V===void 0&&P(this),V};let D;this.getAttributes=function(){return D===void 0&&P(this),D};let U=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=l.getProgramParameter(R,hR)),U},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=dR++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=O,this.fragmentShader=G,this}let LR=0;class OR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new zR(e),i.set(e,r)),r}}class zR{constructor(e){this.id=LR++,this.code=e,this.usedTimes=0}}function PR(o,e,i,r,l,c,h){const d=new oS,p=new OR,g=new Set,_=[],m=l.logarithmicDepthBuffer,x=l.vertexTextures;let y=l.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(D){return g.add(D),D===0?"uv":`uv${D}`}function M(D,U,B,ut,pt){const vt=ut.fog,St=pt.geometry,Q=D.isMeshStandardMaterial?ut.environment:null,ct=(D.isMeshStandardMaterial?i:e).get(D.envMap||Q),q=ct&&ct.mapping===ef?ct.image.height:null,dt=T[D.type];D.precision!==null&&(y=l.getMaxPrecision(D.precision),y!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",y,"instead."));const At=St.morphAttributes.position||St.morphAttributes.normal||St.morphAttributes.color,Pt=At!==void 0?At.length:0;let Yt=0;St.morphAttributes.position!==void 0&&(Yt=1),St.morphAttributes.normal!==void 0&&(Yt=2),St.morphAttributes.color!==void 0&&(Yt=3);let ue,X,Y,xt;if(dt){const Re=$i[dt];ue=Re.vertexShader,X=Re.fragmentShader}else ue=D.vertexShader,X=D.fragmentShader,p.update(D),Y=p.getVertexShaderID(D),xt=p.getFragmentShaderID(D);const rt=o.getRenderTarget(),I=o.state.buffers.depth.getReversed(),k=pt.isInstancedMesh===!0,W=pt.isBatchedMesh===!0,H=!!D.map,$=!!D.matcap,C=!!ct,_t=!!D.aoMap,j=!!D.lightMap,Rt=!!D.bumpMap,ft=!!D.normalMap,Mt=!!D.displacementMap,Ct=!!D.emissiveMap,jt=!!D.metalnessMap,oe=!!D.roughnessMap,de=D.anisotropy>0,z=D.clearcoat>0,b=D.dispersion>0,ot=D.iridescence>0,yt=D.sheen>0,Ut=D.transmission>0,Et=de&&!!D.anisotropyMap,Kt=z&&!!D.clearcoatMap,It=z&&!!D.clearcoatNormalMap,te=z&&!!D.clearcoatRoughnessMap,ne=ot&&!!D.iridescenceMap,Ot=ot&&!!D.iridescenceThicknessMap,Gt=yt&&!!D.sheenColorMap,le=yt&&!!D.sheenRoughnessMap,ee=!!D.specularMap,Vt=!!D.specularColorMap,me=!!D.specularIntensityMap,K=Ut&&!!D.transmissionMap,zt=Ut&&!!D.thicknessMap,Ft=!!D.gradientMap,Zt=!!D.alphaMap,Nt=D.alphaTest>0,wt=!!D.alphaHash,$t=!!D.extensions;let pe=mr;D.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(pe=o.toneMapping);const Ye={shaderID:dt,shaderType:D.type,shaderName:D.name,vertexShader:ue,fragmentShader:X,defines:D.defines,customVertexShaderID:Y,customFragmentShaderID:xt,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:y,batching:W,batchingColor:W&&pt._colorsTexture!==null,instancing:k,instancingColor:k&&pt.instanceColor!==null,instancingMorph:k&&pt.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:rt===null?o.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:To,alphaToCoverage:!!D.alphaToCoverage,map:H,matcap:$,envMap:C,envMapMode:C&&ct.mapping,envMapCubeUVHeight:q,aoMap:_t,lightMap:j,bumpMap:Rt,normalMap:ft,displacementMap:x&&Mt,emissiveMap:Ct,normalMapObjectSpace:ft&&D.normalMapType===uE,normalMapTangentSpace:ft&&D.normalMapType===iS,metalnessMap:jt,roughnessMap:oe,anisotropy:de,anisotropyMap:Et,clearcoat:z,clearcoatMap:Kt,clearcoatNormalMap:It,clearcoatRoughnessMap:te,dispersion:b,iridescence:ot,iridescenceMap:ne,iridescenceThicknessMap:Ot,sheen:yt,sheenColorMap:Gt,sheenRoughnessMap:le,specularMap:ee,specularColorMap:Vt,specularIntensityMap:me,transmission:Ut,transmissionMap:K,thicknessMap:zt,gradientMap:Ft,opaque:D.transparent===!1&&D.blending===vo&&D.alphaToCoverage===!1,alphaMap:Zt,alphaTest:Nt,alphaHash:wt,combine:D.combine,mapUv:H&&R(D.map.channel),aoMapUv:_t&&R(D.aoMap.channel),lightMapUv:j&&R(D.lightMap.channel),bumpMapUv:Rt&&R(D.bumpMap.channel),normalMapUv:ft&&R(D.normalMap.channel),displacementMapUv:Mt&&R(D.displacementMap.channel),emissiveMapUv:Ct&&R(D.emissiveMap.channel),metalnessMapUv:jt&&R(D.metalnessMap.channel),roughnessMapUv:oe&&R(D.roughnessMap.channel),anisotropyMapUv:Et&&R(D.anisotropyMap.channel),clearcoatMapUv:Kt&&R(D.clearcoatMap.channel),clearcoatNormalMapUv:It&&R(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&R(D.clearcoatRoughnessMap.channel),iridescenceMapUv:ne&&R(D.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&R(D.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&R(D.sheenColorMap.channel),sheenRoughnessMapUv:le&&R(D.sheenRoughnessMap.channel),specularMapUv:ee&&R(D.specularMap.channel),specularColorMapUv:Vt&&R(D.specularColorMap.channel),specularIntensityMapUv:me&&R(D.specularIntensityMap.channel),transmissionMapUv:K&&R(D.transmissionMap.channel),thicknessMapUv:zt&&R(D.thicknessMap.channel),alphaMapUv:Zt&&R(D.alphaMap.channel),vertexTangents:!!St.attributes.tangent&&(ft||de),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!St.attributes.color&&St.attributes.color.itemSize===4,pointsUvs:pt.isPoints===!0&&!!St.attributes.uv&&(H||Zt),fog:!!vt,useFog:D.fog===!0,fogExp2:!!vt&&vt.isFogExp2,flatShading:D.flatShading===!0&&D.wireframe===!1,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:I,skinning:pt.isSkinnedMesh===!0,morphTargets:St.morphAttributes.position!==void 0,morphNormals:St.morphAttributes.normal!==void 0,morphColors:St.morphAttributes.color!==void 0,morphTargetsCount:Pt,morphTextureStride:Yt,numDirLights:U.directional.length,numPointLights:U.point.length,numSpotLights:U.spot.length,numSpotLightMaps:U.spotLightMap.length,numRectAreaLights:U.rectArea.length,numHemiLights:U.hemi.length,numDirLightShadows:U.directionalShadowMap.length,numPointLightShadows:U.pointShadowMap.length,numSpotLightShadows:U.spotShadowMap.length,numSpotLightShadowsWithMaps:U.numSpotLightShadowsWithMaps,numLightProbes:U.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:D.dithering,shadowMapEnabled:o.shadowMap.enabled&&B.length>0,shadowMapType:o.shadowMap.type,toneMapping:pe,decodeVideoTexture:H&&D.map.isVideoTexture===!0&&Pe.getTransfer(D.map.colorSpace)===je,decodeVideoTextureEmissive:Ct&&D.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(D.emissiveMap.colorSpace)===je,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===Ca,flipSided:D.side===ti,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:$t&&D.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&D.extensions.multiDraw===!0||W)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return Ye.vertexUv1s=g.has(1),Ye.vertexUv2s=g.has(2),Ye.vertexUv3s=g.has(3),g.clear(),Ye}function S(D){const U=[];if(D.shaderID?U.push(D.shaderID):(U.push(D.customVertexShaderID),U.push(D.customFragmentShaderID)),D.defines!==void 0)for(const B in D.defines)U.push(B),U.push(D.defines[B]);return D.isRawShaderMaterial===!1&&(L(U,D),N(U,D),U.push(o.outputColorSpace)),U.push(D.customProgramCacheKey),U.join()}function L(D,U){D.push(U.precision),D.push(U.outputColorSpace),D.push(U.envMapMode),D.push(U.envMapCubeUVHeight),D.push(U.mapUv),D.push(U.alphaMapUv),D.push(U.lightMapUv),D.push(U.aoMapUv),D.push(U.bumpMapUv),D.push(U.normalMapUv),D.push(U.displacementMapUv),D.push(U.emissiveMapUv),D.push(U.metalnessMapUv),D.push(U.roughnessMapUv),D.push(U.anisotropyMapUv),D.push(U.clearcoatMapUv),D.push(U.clearcoatNormalMapUv),D.push(U.clearcoatRoughnessMapUv),D.push(U.iridescenceMapUv),D.push(U.iridescenceThicknessMapUv),D.push(U.sheenColorMapUv),D.push(U.sheenRoughnessMapUv),D.push(U.specularMapUv),D.push(U.specularColorMapUv),D.push(U.specularIntensityMapUv),D.push(U.transmissionMapUv),D.push(U.thicknessMapUv),D.push(U.combine),D.push(U.fogExp2),D.push(U.sizeAttenuation),D.push(U.morphTargetsCount),D.push(U.morphAttributeCount),D.push(U.numDirLights),D.push(U.numPointLights),D.push(U.numSpotLights),D.push(U.numSpotLightMaps),D.push(U.numHemiLights),D.push(U.numRectAreaLights),D.push(U.numDirLightShadows),D.push(U.numPointLightShadows),D.push(U.numSpotLightShadows),D.push(U.numSpotLightShadowsWithMaps),D.push(U.numLightProbes),D.push(U.shadowMapType),D.push(U.toneMapping),D.push(U.numClippingPlanes),D.push(U.numClipIntersection),D.push(U.depthPacking)}function N(D,U){d.disableAll(),U.supportsVertexTextures&&d.enable(0),U.instancing&&d.enable(1),U.instancingColor&&d.enable(2),U.instancingMorph&&d.enable(3),U.matcap&&d.enable(4),U.envMap&&d.enable(5),U.normalMapObjectSpace&&d.enable(6),U.normalMapTangentSpace&&d.enable(7),U.clearcoat&&d.enable(8),U.iridescence&&d.enable(9),U.alphaTest&&d.enable(10),U.vertexColors&&d.enable(11),U.vertexAlphas&&d.enable(12),U.vertexUv1s&&d.enable(13),U.vertexUv2s&&d.enable(14),U.vertexUv3s&&d.enable(15),U.vertexTangents&&d.enable(16),U.anisotropy&&d.enable(17),U.alphaHash&&d.enable(18),U.batching&&d.enable(19),U.dispersion&&d.enable(20),U.batchingColor&&d.enable(21),U.gradientMap&&d.enable(22),D.push(d.mask),d.disableAll(),U.fog&&d.enable(0),U.useFog&&d.enable(1),U.flatShading&&d.enable(2),U.logarithmicDepthBuffer&&d.enable(3),U.reversedDepthBuffer&&d.enable(4),U.skinning&&d.enable(5),U.morphTargets&&d.enable(6),U.morphNormals&&d.enable(7),U.morphColors&&d.enable(8),U.premultipliedAlpha&&d.enable(9),U.shadowMapEnabled&&d.enable(10),U.doubleSided&&d.enable(11),U.flipSided&&d.enable(12),U.useDepthPacking&&d.enable(13),U.dithering&&d.enable(14),U.transmission&&d.enable(15),U.sheen&&d.enable(16),U.opaque&&d.enable(17),U.pointsUvs&&d.enable(18),U.decodeVideoTexture&&d.enable(19),U.decodeVideoTextureEmissive&&d.enable(20),U.alphaToCoverage&&d.enable(21),D.push(d.mask)}function A(D){const U=T[D.type];let B;if(U){const ut=$i[U];B=eT.clone(ut.uniforms)}else B=D.uniforms;return B}function O(D,U){let B;for(let ut=0,pt=_.length;ut<pt;ut++){const vt=_[ut];if(vt.cacheKey===U){B=vt,++B.usedTimes;break}}return B===void 0&&(B=new NR(o,U,D,c),_.push(B)),B}function G(D){if(--D.usedTimes===0){const U=_.indexOf(D);_[U]=_[_.length-1],_.pop(),D.destroy()}}function P(D){p.remove(D)}function V(){p.dispose()}return{getParameters:M,getProgramCacheKey:S,getUniforms:A,acquireProgram:O,releaseProgram:G,releaseShaderCache:P,programs:_,dispose:V}}function IR(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function c(){o=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:c}}function BR(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Hx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Gx(){const o=[];let e=0;const i=[],r=[],l=[];function c(){e=0,i.length=0,r.length=0,l.length=0}function h(m,x,y,T,R,M){let S=o[e];return S===void 0?(S={id:m.id,object:m,geometry:x,material:y,groupOrder:T,renderOrder:m.renderOrder,z:R,group:M},o[e]=S):(S.id=m.id,S.object=m,S.geometry=x,S.material=y,S.groupOrder=T,S.renderOrder=m.renderOrder,S.z=R,S.group=M),e++,S}function d(m,x,y,T,R,M){const S=h(m,x,y,T,R,M);y.transmission>0?r.push(S):y.transparent===!0?l.push(S):i.push(S)}function p(m,x,y,T,R,M){const S=h(m,x,y,T,R,M);y.transmission>0?r.unshift(S):y.transparent===!0?l.unshift(S):i.unshift(S)}function g(m,x){i.length>1&&i.sort(m||BR),r.length>1&&r.sort(x||Hx),l.length>1&&l.sort(x||Hx)}function _(){for(let m=e,x=o.length;m<x;m++){const y=o[m];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:i,transmissive:r,transparent:l,init:c,push:d,unshift:p,finish:_,sort:g}}function FR(){let o=new WeakMap;function e(r,l){const c=o.get(r);let h;return c===void 0?(h=new Gx,o.set(r,[h])):l>=c.length?(h=new Gx,c.push(h)):h=c[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function HR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new st,color:new Ue};break;case"SpotLight":i={position:new st,direction:new st,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new st,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":i={direction:new st,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":i={color:new Ue,position:new st,halfWidth:new st,halfHeight:new st};break}return o[e.id]=i,i}}}function GR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let VR=0;function kR(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function XR(o){const e=new HR,i=GR(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)r.probe.push(new st);const l=new st,c=new tn,h=new tn;function d(g){let _=0,m=0,x=0;for(let D=0;D<9;D++)r.probe[D].set(0,0,0);let y=0,T=0,R=0,M=0,S=0,L=0,N=0,A=0,O=0,G=0,P=0;g.sort(kR);for(let D=0,U=g.length;D<U;D++){const B=g[D],ut=B.color,pt=B.intensity,vt=B.distance,St=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)_+=ut.r*pt,m+=ut.g*pt,x+=ut.b*pt;else if(B.isLightProbe){for(let Q=0;Q<9;Q++)r.probe[Q].addScaledVector(B.sh.coefficients[Q],pt);P++}else if(B.isDirectionalLight){const Q=e.get(B);if(Q.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const ct=B.shadow,q=i.get(B);q.shadowIntensity=ct.intensity,q.shadowBias=ct.bias,q.shadowNormalBias=ct.normalBias,q.shadowRadius=ct.radius,q.shadowMapSize=ct.mapSize,r.directionalShadow[y]=q,r.directionalShadowMap[y]=St,r.directionalShadowMatrix[y]=B.shadow.matrix,L++}r.directional[y]=Q,y++}else if(B.isSpotLight){const Q=e.get(B);Q.position.setFromMatrixPosition(B.matrixWorld),Q.color.copy(ut).multiplyScalar(pt),Q.distance=vt,Q.coneCos=Math.cos(B.angle),Q.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),Q.decay=B.decay,r.spot[R]=Q;const ct=B.shadow;if(B.map&&(r.spotLightMap[O]=B.map,O++,ct.updateMatrices(B),B.castShadow&&G++),r.spotLightMatrix[R]=ct.matrix,B.castShadow){const q=i.get(B);q.shadowIntensity=ct.intensity,q.shadowBias=ct.bias,q.shadowNormalBias=ct.normalBias,q.shadowRadius=ct.radius,q.shadowMapSize=ct.mapSize,r.spotShadow[R]=q,r.spotShadowMap[R]=St,A++}R++}else if(B.isRectAreaLight){const Q=e.get(B);Q.color.copy(ut).multiplyScalar(pt),Q.halfWidth.set(B.width*.5,0,0),Q.halfHeight.set(0,B.height*.5,0),r.rectArea[M]=Q,M++}else if(B.isPointLight){const Q=e.get(B);if(Q.color.copy(B.color).multiplyScalar(B.intensity),Q.distance=B.distance,Q.decay=B.decay,B.castShadow){const ct=B.shadow,q=i.get(B);q.shadowIntensity=ct.intensity,q.shadowBias=ct.bias,q.shadowNormalBias=ct.normalBias,q.shadowRadius=ct.radius,q.shadowMapSize=ct.mapSize,q.shadowCameraNear=ct.camera.near,q.shadowCameraFar=ct.camera.far,r.pointShadow[T]=q,r.pointShadowMap[T]=St,r.pointShadowMatrix[T]=B.shadow.matrix,N++}r.point[T]=Q,T++}else if(B.isHemisphereLight){const Q=e.get(B);Q.skyColor.copy(B.color).multiplyScalar(pt),Q.groundColor.copy(B.groundColor).multiplyScalar(pt),r.hemi[S]=Q,S++}}M>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Xt.LTC_FLOAT_1,r.rectAreaLTC2=Xt.LTC_FLOAT_2):(r.rectAreaLTC1=Xt.LTC_HALF_1,r.rectAreaLTC2=Xt.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=m,r.ambient[2]=x;const V=r.hash;(V.directionalLength!==y||V.pointLength!==T||V.spotLength!==R||V.rectAreaLength!==M||V.hemiLength!==S||V.numDirectionalShadows!==L||V.numPointShadows!==N||V.numSpotShadows!==A||V.numSpotMaps!==O||V.numLightProbes!==P)&&(r.directional.length=y,r.spot.length=R,r.rectArea.length=M,r.point.length=T,r.hemi.length=S,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.pointShadow.length=N,r.pointShadowMap.length=N,r.spotShadow.length=A,r.spotShadowMap.length=A,r.directionalShadowMatrix.length=L,r.pointShadowMatrix.length=N,r.spotLightMatrix.length=A+O-G,r.spotLightMap.length=O,r.numSpotLightShadowsWithMaps=G,r.numLightProbes=P,V.directionalLength=y,V.pointLength=T,V.spotLength=R,V.rectAreaLength=M,V.hemiLength=S,V.numDirectionalShadows=L,V.numPointShadows=N,V.numSpotShadows=A,V.numSpotMaps=O,V.numLightProbes=P,r.version=VR++)}function p(g,_){let m=0,x=0,y=0,T=0,R=0;const M=_.matrixWorldInverse;for(let S=0,L=g.length;S<L;S++){const N=g[S];if(N.isDirectionalLight){const A=r.directional[m];A.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),A.direction.sub(l),A.direction.transformDirection(M),m++}else if(N.isSpotLight){const A=r.spot[y];A.position.setFromMatrixPosition(N.matrixWorld),A.position.applyMatrix4(M),A.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),A.direction.sub(l),A.direction.transformDirection(M),y++}else if(N.isRectAreaLight){const A=r.rectArea[T];A.position.setFromMatrixPosition(N.matrixWorld),A.position.applyMatrix4(M),h.identity(),c.copy(N.matrixWorld),c.premultiply(M),h.extractRotation(c),A.halfWidth.set(N.width*.5,0,0),A.halfHeight.set(0,N.height*.5,0),A.halfWidth.applyMatrix4(h),A.halfHeight.applyMatrix4(h),T++}else if(N.isPointLight){const A=r.point[x];A.position.setFromMatrixPosition(N.matrixWorld),A.position.applyMatrix4(M),x++}else if(N.isHemisphereLight){const A=r.hemi[R];A.direction.setFromMatrixPosition(N.matrixWorld),A.direction.transformDirection(M),R++}}}return{setup:d,setupView:p,state:r}}function Vx(o){const e=new XR(o),i=[],r=[];function l(_){g.camera=_,i.length=0,r.length=0}function c(_){i.push(_)}function h(_){r.push(_)}function d(){e.setup(i)}function p(_){e.setupView(i,_)}const g={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:g,setupLights:d,setupLightsView:p,pushLight:c,pushShadow:h}}function qR(o){let e=new WeakMap;function i(l,c=0){const h=e.get(l);let d;return h===void 0?(d=new Vx(o),e.set(l,[d])):c>=h.length?(d=new Vx(o),h.push(d)):d=h[c],d}function r(){e=new WeakMap}return{get:i,dispose:r}}const YR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WR=`uniform sampler2D shadow_pass;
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
}`;function jR(o,e,i){let r=new _m;const l=new _e,c=new _e,h=new un,d=new _T({depthPacking:lE}),p=new vT,g={},_=i.maxTextureSize,m={[_r]:ti,[ti]:_r,[Ca]:Ca},x=new vr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:YR,fragmentShader:WR}),y=x.clone();y.defines.HORIZONTAL_PASS=1;const T=new di;T.setAttribute("position",new Ci(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new Fn(T,x),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yx;let S=this.type;this.render=function(G,P,V){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||G.length===0)return;const D=o.getRenderTarget(),U=o.getActiveCubeFace(),B=o.getActiveMipmapLevel(),ut=o.state;ut.setBlending(pr),ut.buffers.depth.getReversed()?ut.buffers.color.setClear(0,0,0,0):ut.buffers.color.setClear(1,1,1,1),ut.buffers.depth.setTest(!0),ut.setScissorTest(!1);const pt=S!==Ra&&this.type===Ra,vt=S===Ra&&this.type!==Ra;for(let St=0,Q=G.length;St<Q;St++){const ct=G[St],q=ct.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",ct,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;l.copy(q.mapSize);const dt=q.getFrameExtents();if(l.multiply(dt),c.copy(q.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(c.x=Math.floor(_/dt.x),l.x=c.x*dt.x,q.mapSize.x=c.x),l.y>_&&(c.y=Math.floor(_/dt.y),l.y=c.y*dt.y,q.mapSize.y=c.y)),q.map===null||pt===!0||vt===!0){const Pt=this.type!==Ra?{minFilter:hi,magFilter:hi}:{};q.map!==null&&q.map.dispose(),q.map=new ss(l.x,l.y,Pt),q.map.texture.name=ct.name+".shadowMap",q.camera.updateProjectionMatrix()}o.setRenderTarget(q.map),o.clear();const At=q.getViewportCount();for(let Pt=0;Pt<At;Pt++){const Yt=q.getViewport(Pt);h.set(c.x*Yt.x,c.y*Yt.y,c.x*Yt.z,c.y*Yt.w),ut.viewport(h),q.updateMatrices(ct,Pt),r=q.getFrustum(),A(P,V,q.camera,ct,this.type)}q.isPointLightShadow!==!0&&this.type===Ra&&L(q,V),q.needsUpdate=!1}S=this.type,M.needsUpdate=!1,o.setRenderTarget(D,U,B)};function L(G,P){const V=e.update(R);x.defines.VSM_SAMPLES!==G.blurSamples&&(x.defines.VSM_SAMPLES=G.blurSamples,y.defines.VSM_SAMPLES=G.blurSamples,x.needsUpdate=!0,y.needsUpdate=!0),G.mapPass===null&&(G.mapPass=new ss(l.x,l.y)),x.uniforms.shadow_pass.value=G.map.texture,x.uniforms.resolution.value=G.mapSize,x.uniforms.radius.value=G.radius,o.setRenderTarget(G.mapPass),o.clear(),o.renderBufferDirect(P,null,V,x,R,null),y.uniforms.shadow_pass.value=G.mapPass.texture,y.uniforms.resolution.value=G.mapSize,y.uniforms.radius.value=G.radius,o.setRenderTarget(G.map),o.clear(),o.renderBufferDirect(P,null,V,y,R,null)}function N(G,P,V,D){let U=null;const B=V.isPointLight===!0?G.customDistanceMaterial:G.customDepthMaterial;if(B!==void 0)U=B;else if(U=V.isPointLight===!0?p:d,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const ut=U.uuid,pt=P.uuid;let vt=g[ut];vt===void 0&&(vt={},g[ut]=vt);let St=vt[pt];St===void 0&&(St=U.clone(),vt[pt]=St,P.addEventListener("dispose",O)),U=St}if(U.visible=P.visible,U.wireframe=P.wireframe,D===Ra?U.side=P.shadowSide!==null?P.shadowSide:P.side:U.side=P.shadowSide!==null?P.shadowSide:m[P.side],U.alphaMap=P.alphaMap,U.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,U.map=P.map,U.clipShadows=P.clipShadows,U.clippingPlanes=P.clippingPlanes,U.clipIntersection=P.clipIntersection,U.displacementMap=P.displacementMap,U.displacementScale=P.displacementScale,U.displacementBias=P.displacementBias,U.wireframeLinewidth=P.wireframeLinewidth,U.linewidth=P.linewidth,V.isPointLight===!0&&U.isMeshDistanceMaterial===!0){const ut=o.properties.get(U);ut.light=V}return U}function A(G,P,V,D,U){if(G.visible===!1)return;if(G.layers.test(P.layers)&&(G.isMesh||G.isLine||G.isPoints)&&(G.castShadow||G.receiveShadow&&U===Ra)&&(!G.frustumCulled||r.intersectsObject(G))){G.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,G.matrixWorld);const pt=e.update(G),vt=G.material;if(Array.isArray(vt)){const St=pt.groups;for(let Q=0,ct=St.length;Q<ct;Q++){const q=St[Q],dt=vt[q.materialIndex];if(dt&&dt.visible){const At=N(G,dt,D,U);G.onBeforeShadow(o,G,P,V,pt,At,q),o.renderBufferDirect(V,null,pt,At,G,q),G.onAfterShadow(o,G,P,V,pt,At,q)}}}else if(vt.visible){const St=N(G,vt,D,U);G.onBeforeShadow(o,G,P,V,pt,St,null),o.renderBufferDirect(V,null,pt,St,G,null),G.onAfterShadow(o,G,P,V,pt,St,null)}}const ut=G.children;for(let pt=0,vt=ut.length;pt<vt;pt++)A(ut[pt],P,V,D,U)}function O(G){G.target.removeEventListener("dispose",O);for(const V in g){const D=g[V],U=G.target.uuid;U in D&&(D[U].dispose(),delete D[U])}}}const ZR={[Sp]:yp,[Mp]:bp,[Ep]:Ap,[yo]:Tp,[yp]:Sp,[bp]:Mp,[Ap]:Ep,[Tp]:yo};function KR(o,e){function i(){let K=!1;const zt=new un;let Ft=null;const Zt=new un(0,0,0,0);return{setMask:function(Nt){Ft!==Nt&&!K&&(o.colorMask(Nt,Nt,Nt,Nt),Ft=Nt)},setLocked:function(Nt){K=Nt},setClear:function(Nt,wt,$t,pe,Ye){Ye===!0&&(Nt*=pe,wt*=pe,$t*=pe),zt.set(Nt,wt,$t,pe),Zt.equals(zt)===!1&&(o.clearColor(Nt,wt,$t,pe),Zt.copy(zt))},reset:function(){K=!1,Ft=null,Zt.set(-1,0,0,0)}}}function r(){let K=!1,zt=!1,Ft=null,Zt=null,Nt=null;return{setReversed:function(wt){if(zt!==wt){const $t=e.get("EXT_clip_control");wt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),zt=wt;const pe=Nt;Nt=null,this.setClear(pe)}},getReversed:function(){return zt},setTest:function(wt){wt?rt(o.DEPTH_TEST):I(o.DEPTH_TEST)},setMask:function(wt){Ft!==wt&&!K&&(o.depthMask(wt),Ft=wt)},setFunc:function(wt){if(zt&&(wt=ZR[wt]),Zt!==wt){switch(wt){case Sp:o.depthFunc(o.NEVER);break;case yp:o.depthFunc(o.ALWAYS);break;case Mp:o.depthFunc(o.LESS);break;case yo:o.depthFunc(o.LEQUAL);break;case Ep:o.depthFunc(o.EQUAL);break;case Tp:o.depthFunc(o.GEQUAL);break;case bp:o.depthFunc(o.GREATER);break;case Ap:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Zt=wt}},setLocked:function(wt){K=wt},setClear:function(wt){Nt!==wt&&(zt&&(wt=1-wt),o.clearDepth(wt),Nt=wt)},reset:function(){K=!1,Ft=null,Zt=null,Nt=null,zt=!1}}}function l(){let K=!1,zt=null,Ft=null,Zt=null,Nt=null,wt=null,$t=null,pe=null,Ye=null;return{setTest:function(Re){K||(Re?rt(o.STENCIL_TEST):I(o.STENCIL_TEST))},setMask:function(Re){zt!==Re&&!K&&(o.stencilMask(Re),zt=Re)},setFunc:function(Re,nn,vn){(Ft!==Re||Zt!==nn||Nt!==vn)&&(o.stencilFunc(Re,nn,vn),Ft=Re,Zt=nn,Nt=vn)},setOp:function(Re,nn,vn){(wt!==Re||$t!==nn||pe!==vn)&&(o.stencilOp(Re,nn,vn),wt=Re,$t=nn,pe=vn)},setLocked:function(Re){K=Re},setClear:function(Re){Ye!==Re&&(o.clearStencil(Re),Ye=Re)},reset:function(){K=!1,zt=null,Ft=null,Zt=null,Nt=null,wt=null,$t=null,pe=null,Ye=null}}}const c=new i,h=new r,d=new l,p=new WeakMap,g=new WeakMap;let _={},m={},x=new WeakMap,y=[],T=null,R=!1,M=null,S=null,L=null,N=null,A=null,O=null,G=null,P=new Ue(0,0,0),V=0,D=!1,U=null,B=null,ut=null,pt=null,vt=null;const St=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,ct=0;const q=o.getParameter(o.VERSION);q.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(q)[1]),Q=ct>=1):q.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Q=ct>=2);let dt=null,At={};const Pt=o.getParameter(o.SCISSOR_BOX),Yt=o.getParameter(o.VIEWPORT),ue=new un().fromArray(Pt),X=new un().fromArray(Yt);function Y(K,zt,Ft,Zt){const Nt=new Uint8Array(4),wt=o.createTexture();o.bindTexture(K,wt),o.texParameteri(K,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(K,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let $t=0;$t<Ft;$t++)K===o.TEXTURE_3D||K===o.TEXTURE_2D_ARRAY?o.texImage3D(zt,0,o.RGBA,1,1,Zt,0,o.RGBA,o.UNSIGNED_BYTE,Nt):o.texImage2D(zt+$t,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Nt);return wt}const xt={};xt[o.TEXTURE_2D]=Y(o.TEXTURE_2D,o.TEXTURE_2D,1),xt[o.TEXTURE_CUBE_MAP]=Y(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[o.TEXTURE_2D_ARRAY]=Y(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),xt[o.TEXTURE_3D]=Y(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),rt(o.DEPTH_TEST),h.setFunc(yo),Rt(!1),ft(Gv),rt(o.CULL_FACE),_t(pr);function rt(K){_[K]!==!0&&(o.enable(K),_[K]=!0)}function I(K){_[K]!==!1&&(o.disable(K),_[K]=!1)}function k(K,zt){return m[K]!==zt?(o.bindFramebuffer(K,zt),m[K]=zt,K===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=zt),K===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=zt),!0):!1}function W(K,zt){let Ft=y,Zt=!1;if(K){Ft=x.get(zt),Ft===void 0&&(Ft=[],x.set(zt,Ft));const Nt=K.textures;if(Ft.length!==Nt.length||Ft[0]!==o.COLOR_ATTACHMENT0){for(let wt=0,$t=Nt.length;wt<$t;wt++)Ft[wt]=o.COLOR_ATTACHMENT0+wt;Ft.length=Nt.length,Zt=!0}}else Ft[0]!==o.BACK&&(Ft[0]=o.BACK,Zt=!0);Zt&&o.drawBuffers(Ft)}function H(K){return T!==K?(o.useProgram(K),T=K,!0):!1}const $={[$r]:o.FUNC_ADD,[z1]:o.FUNC_SUBTRACT,[P1]:o.FUNC_REVERSE_SUBTRACT};$[I1]=o.MIN,$[B1]=o.MAX;const C={[F1]:o.ZERO,[H1]:o.ONE,[G1]:o.SRC_COLOR,[vp]:o.SRC_ALPHA,[W1]:o.SRC_ALPHA_SATURATE,[q1]:o.DST_COLOR,[k1]:o.DST_ALPHA,[V1]:o.ONE_MINUS_SRC_COLOR,[xp]:o.ONE_MINUS_SRC_ALPHA,[Y1]:o.ONE_MINUS_DST_COLOR,[X1]:o.ONE_MINUS_DST_ALPHA,[j1]:o.CONSTANT_COLOR,[Z1]:o.ONE_MINUS_CONSTANT_COLOR,[K1]:o.CONSTANT_ALPHA,[Q1]:o.ONE_MINUS_CONSTANT_ALPHA};function _t(K,zt,Ft,Zt,Nt,wt,$t,pe,Ye,Re){if(K===pr){R===!0&&(I(o.BLEND),R=!1);return}if(R===!1&&(rt(o.BLEND),R=!0),K!==O1){if(K!==M||Re!==D){if((S!==$r||A!==$r)&&(o.blendEquation(o.FUNC_ADD),S=$r,A=$r),Re)switch(K){case vo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Vv:o.blendFunc(o.ONE,o.ONE);break;case kv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Xv:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}else switch(K){case vo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Vv:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case kv:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xv:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}L=null,N=null,O=null,G=null,P.set(0,0,0),V=0,M=K,D=Re}return}Nt=Nt||zt,wt=wt||Ft,$t=$t||Zt,(zt!==S||Nt!==A)&&(o.blendEquationSeparate($[zt],$[Nt]),S=zt,A=Nt),(Ft!==L||Zt!==N||wt!==O||$t!==G)&&(o.blendFuncSeparate(C[Ft],C[Zt],C[wt],C[$t]),L=Ft,N=Zt,O=wt,G=$t),(pe.equals(P)===!1||Ye!==V)&&(o.blendColor(pe.r,pe.g,pe.b,Ye),P.copy(pe),V=Ye),M=K,D=!1}function j(K,zt){K.side===Ca?I(o.CULL_FACE):rt(o.CULL_FACE);let Ft=K.side===ti;zt&&(Ft=!Ft),Rt(Ft),K.blending===vo&&K.transparent===!1?_t(pr):_t(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),h.setFunc(K.depthFunc),h.setTest(K.depthTest),h.setMask(K.depthWrite),c.setMask(K.colorWrite);const Zt=K.stencilWrite;d.setTest(Zt),Zt&&(d.setMask(K.stencilWriteMask),d.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),d.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),Ct(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?rt(o.SAMPLE_ALPHA_TO_COVERAGE):I(o.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(K){U!==K&&(K?o.frontFace(o.CW):o.frontFace(o.CCW),U=K)}function ft(K){K!==U1?(rt(o.CULL_FACE),K!==B&&(K===Gv?o.cullFace(o.BACK):K===N1?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):I(o.CULL_FACE),B=K}function Mt(K){K!==ut&&(Q&&o.lineWidth(K),ut=K)}function Ct(K,zt,Ft){K?(rt(o.POLYGON_OFFSET_FILL),(pt!==zt||vt!==Ft)&&(o.polygonOffset(zt,Ft),pt=zt,vt=Ft)):I(o.POLYGON_OFFSET_FILL)}function jt(K){K?rt(o.SCISSOR_TEST):I(o.SCISSOR_TEST)}function oe(K){K===void 0&&(K=o.TEXTURE0+St-1),dt!==K&&(o.activeTexture(K),dt=K)}function de(K,zt,Ft){Ft===void 0&&(dt===null?Ft=o.TEXTURE0+St-1:Ft=dt);let Zt=At[Ft];Zt===void 0&&(Zt={type:void 0,texture:void 0},At[Ft]=Zt),(Zt.type!==K||Zt.texture!==zt)&&(dt!==Ft&&(o.activeTexture(Ft),dt=Ft),o.bindTexture(K,zt||xt[K]),Zt.type=K,Zt.texture=zt)}function z(){const K=At[dt];K!==void 0&&K.type!==void 0&&(o.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function b(){try{o.compressedTexImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ot(){try{o.compressedTexImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function yt(){try{o.texSubImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Ut(){try{o.texSubImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Et(){try{o.compressedTexSubImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Kt(){try{o.compressedTexSubImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function It(){try{o.texStorage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function te(){try{o.texStorage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ne(){try{o.texImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Ot(){try{o.texImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Gt(K){ue.equals(K)===!1&&(o.scissor(K.x,K.y,K.z,K.w),ue.copy(K))}function le(K){X.equals(K)===!1&&(o.viewport(K.x,K.y,K.z,K.w),X.copy(K))}function ee(K,zt){let Ft=g.get(zt);Ft===void 0&&(Ft=new WeakMap,g.set(zt,Ft));let Zt=Ft.get(K);Zt===void 0&&(Zt=o.getUniformBlockIndex(zt,K.name),Ft.set(K,Zt))}function Vt(K,zt){const Zt=g.get(zt).get(K);p.get(zt)!==Zt&&(o.uniformBlockBinding(zt,Zt,K.__bindingPointIndex),p.set(zt,Zt))}function me(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},dt=null,At={},m={},x=new WeakMap,y=[],T=null,R=!1,M=null,S=null,L=null,N=null,A=null,O=null,G=null,P=new Ue(0,0,0),V=0,D=!1,U=null,B=null,ut=null,pt=null,vt=null,ue.set(0,0,o.canvas.width,o.canvas.height),X.set(0,0,o.canvas.width,o.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:rt,disable:I,bindFramebuffer:k,drawBuffers:W,useProgram:H,setBlending:_t,setMaterial:j,setFlipSided:Rt,setCullFace:ft,setLineWidth:Mt,setPolygonOffset:Ct,setScissorTest:jt,activeTexture:oe,bindTexture:de,unbindTexture:z,compressedTexImage2D:b,compressedTexImage3D:ot,texImage2D:ne,texImage3D:Ot,updateUBOMapping:ee,uniformBlockBinding:Vt,texStorage2D:It,texStorage3D:te,texSubImage2D:yt,texSubImage3D:Ut,compressedTexSubImage2D:Et,compressedTexSubImage3D:Kt,scissor:Gt,viewport:le,reset:me}}function QR(o,e,i,r,l,c,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new _e,_=new WeakMap;let m;const x=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(z,b){return y?new OffscreenCanvas(z,b):$c("canvas")}function R(z,b,ot){let yt=1;const Ut=de(z);if((Ut.width>ot||Ut.height>ot)&&(yt=ot/Math.max(Ut.width,Ut.height)),yt<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){const Et=Math.floor(yt*Ut.width),Kt=Math.floor(yt*Ut.height);m===void 0&&(m=T(Et,Kt));const It=b?T(Et,Kt):m;return It.width=Et,It.height=Kt,It.getContext("2d").drawImage(z,0,0,Et,Kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ut.width+"x"+Ut.height+") to ("+Et+"x"+Kt+")."),It}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ut.width+"x"+Ut.height+")."),z;return z}function M(z){return z.generateMipmaps}function S(z){o.generateMipmap(z)}function L(z){return z.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?o.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function N(z,b,ot,yt,Ut=!1){if(z!==null){if(o[z]!==void 0)return o[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Et=b;if(b===o.RED&&(ot===o.FLOAT&&(Et=o.R32F),ot===o.HALF_FLOAT&&(Et=o.R16F),ot===o.UNSIGNED_BYTE&&(Et=o.R8)),b===o.RED_INTEGER&&(ot===o.UNSIGNED_BYTE&&(Et=o.R8UI),ot===o.UNSIGNED_SHORT&&(Et=o.R16UI),ot===o.UNSIGNED_INT&&(Et=o.R32UI),ot===o.BYTE&&(Et=o.R8I),ot===o.SHORT&&(Et=o.R16I),ot===o.INT&&(Et=o.R32I)),b===o.RG&&(ot===o.FLOAT&&(Et=o.RG32F),ot===o.HALF_FLOAT&&(Et=o.RG16F),ot===o.UNSIGNED_BYTE&&(Et=o.RG8)),b===o.RG_INTEGER&&(ot===o.UNSIGNED_BYTE&&(Et=o.RG8UI),ot===o.UNSIGNED_SHORT&&(Et=o.RG16UI),ot===o.UNSIGNED_INT&&(Et=o.RG32UI),ot===o.BYTE&&(Et=o.RG8I),ot===o.SHORT&&(Et=o.RG16I),ot===o.INT&&(Et=o.RG32I)),b===o.RGB_INTEGER&&(ot===o.UNSIGNED_BYTE&&(Et=o.RGB8UI),ot===o.UNSIGNED_SHORT&&(Et=o.RGB16UI),ot===o.UNSIGNED_INT&&(Et=o.RGB32UI),ot===o.BYTE&&(Et=o.RGB8I),ot===o.SHORT&&(Et=o.RGB16I),ot===o.INT&&(Et=o.RGB32I)),b===o.RGBA_INTEGER&&(ot===o.UNSIGNED_BYTE&&(Et=o.RGBA8UI),ot===o.UNSIGNED_SHORT&&(Et=o.RGBA16UI),ot===o.UNSIGNED_INT&&(Et=o.RGBA32UI),ot===o.BYTE&&(Et=o.RGBA8I),ot===o.SHORT&&(Et=o.RGBA16I),ot===o.INT&&(Et=o.RGBA32I)),b===o.RGB&&ot===o.UNSIGNED_INT_5_9_9_9_REV&&(Et=o.RGB9_E5),b===o.RGBA){const Kt=Ut?Qc:Pe.getTransfer(yt);ot===o.FLOAT&&(Et=o.RGBA32F),ot===o.HALF_FLOAT&&(Et=o.RGBA16F),ot===o.UNSIGNED_BYTE&&(Et=Kt===je?o.SRGB8_ALPHA8:o.RGBA8),ot===o.UNSIGNED_SHORT_4_4_4_4&&(Et=o.RGBA4),ot===o.UNSIGNED_SHORT_5_5_5_1&&(Et=o.RGB5_A1)}return(Et===o.R16F||Et===o.R32F||Et===o.RG16F||Et===o.RG32F||Et===o.RGBA16F||Et===o.RGBA32F)&&e.get("EXT_color_buffer_float"),Et}function A(z,b){let ot;return z?b===null||b===rs||b===Pl?ot=o.DEPTH24_STENCIL8:b===ea?ot=o.DEPTH32F_STENCIL8:b===zl&&(ot=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===rs||b===Pl?ot=o.DEPTH_COMPONENT24:b===ea?ot=o.DEPTH_COMPONENT32F:b===zl&&(ot=o.DEPTH_COMPONENT16),ot}function O(z,b){return M(z)===!0||z.isFramebufferTexture&&z.minFilter!==hi&&z.minFilter!==ta?Math.log2(Math.max(b.width,b.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?b.mipmaps.length:1}function G(z){const b=z.target;b.removeEventListener("dispose",G),V(b),b.isVideoTexture&&_.delete(b)}function P(z){const b=z.target;b.removeEventListener("dispose",P),U(b)}function V(z){const b=r.get(z);if(b.__webglInit===void 0)return;const ot=z.source,yt=x.get(ot);if(yt){const Ut=yt[b.__cacheKey];Ut.usedTimes--,Ut.usedTimes===0&&D(z),Object.keys(yt).length===0&&x.delete(ot)}r.remove(z)}function D(z){const b=r.get(z);o.deleteTexture(b.__webglTexture);const ot=z.source,yt=x.get(ot);delete yt[b.__cacheKey],h.memory.textures--}function U(z){const b=r.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),r.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let yt=0;yt<6;yt++){if(Array.isArray(b.__webglFramebuffer[yt]))for(let Ut=0;Ut<b.__webglFramebuffer[yt].length;Ut++)o.deleteFramebuffer(b.__webglFramebuffer[yt][Ut]);else o.deleteFramebuffer(b.__webglFramebuffer[yt]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[yt])}else{if(Array.isArray(b.__webglFramebuffer))for(let yt=0;yt<b.__webglFramebuffer.length;yt++)o.deleteFramebuffer(b.__webglFramebuffer[yt]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let yt=0;yt<b.__webglColorRenderbuffer.length;yt++)b.__webglColorRenderbuffer[yt]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[yt]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const ot=z.textures;for(let yt=0,Ut=ot.length;yt<Ut;yt++){const Et=r.get(ot[yt]);Et.__webglTexture&&(o.deleteTexture(Et.__webglTexture),h.memory.textures--),r.remove(ot[yt])}r.remove(z)}let B=0;function ut(){B=0}function pt(){const z=B;return z>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+l.maxTextures),B+=1,z}function vt(z){const b=[];return b.push(z.wrapS),b.push(z.wrapT),b.push(z.wrapR||0),b.push(z.magFilter),b.push(z.minFilter),b.push(z.anisotropy),b.push(z.internalFormat),b.push(z.format),b.push(z.type),b.push(z.generateMipmaps),b.push(z.premultiplyAlpha),b.push(z.flipY),b.push(z.unpackAlignment),b.push(z.colorSpace),b.join()}function St(z,b){const ot=r.get(z);if(z.isVideoTexture&&jt(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&ot.__version!==z.version){const yt=z.image;if(yt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{xt(ot,z,b);return}}else z.isExternalTexture&&(ot.__webglTexture=z.sourceTexture?z.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,ot.__webglTexture,o.TEXTURE0+b)}function Q(z,b){const ot=r.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ot.__version!==z.version){xt(ot,z,b);return}i.bindTexture(o.TEXTURE_2D_ARRAY,ot.__webglTexture,o.TEXTURE0+b)}function ct(z,b){const ot=r.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ot.__version!==z.version){xt(ot,z,b);return}i.bindTexture(o.TEXTURE_3D,ot.__webglTexture,o.TEXTURE0+b)}function q(z,b){const ot=r.get(z);if(z.version>0&&ot.__version!==z.version){rt(ot,z,b);return}i.bindTexture(o.TEXTURE_CUBE_MAP,ot.__webglTexture,o.TEXTURE0+b)}const dt={[wp]:o.REPEAT,[es]:o.CLAMP_TO_EDGE,[Dp]:o.MIRRORED_REPEAT},At={[hi]:o.NEAREST,[sE]:o.NEAREST_MIPMAP_NEAREST,[mc]:o.NEAREST_MIPMAP_LINEAR,[ta]:o.LINEAR,[Bd]:o.LINEAR_MIPMAP_NEAREST,[ns]:o.LINEAR_MIPMAP_LINEAR},Pt={[cE]:o.NEVER,[gE]:o.ALWAYS,[fE]:o.LESS,[aS]:o.LEQUAL,[hE]:o.EQUAL,[mE]:o.GEQUAL,[dE]:o.GREATER,[pE]:o.NOTEQUAL};function Yt(z,b){if(b.type===ea&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ta||b.magFilter===Bd||b.magFilter===mc||b.magFilter===ns||b.minFilter===ta||b.minFilter===Bd||b.minFilter===mc||b.minFilter===ns)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(z,o.TEXTURE_WRAP_S,dt[b.wrapS]),o.texParameteri(z,o.TEXTURE_WRAP_T,dt[b.wrapT]),(z===o.TEXTURE_3D||z===o.TEXTURE_2D_ARRAY)&&o.texParameteri(z,o.TEXTURE_WRAP_R,dt[b.wrapR]),o.texParameteri(z,o.TEXTURE_MAG_FILTER,At[b.magFilter]),o.texParameteri(z,o.TEXTURE_MIN_FILTER,At[b.minFilter]),b.compareFunction&&(o.texParameteri(z,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(z,o.TEXTURE_COMPARE_FUNC,Pt[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===hi||b.minFilter!==mc&&b.minFilter!==ns||b.type===ea&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||r.get(b).__currentAnisotropy){const ot=e.get("EXT_texture_filter_anisotropic");o.texParameterf(z,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,l.getMaxAnisotropy())),r.get(b).__currentAnisotropy=b.anisotropy}}}function ue(z,b){let ot=!1;z.__webglInit===void 0&&(z.__webglInit=!0,b.addEventListener("dispose",G));const yt=b.source;let Ut=x.get(yt);Ut===void 0&&(Ut={},x.set(yt,Ut));const Et=vt(b);if(Et!==z.__cacheKey){Ut[Et]===void 0&&(Ut[Et]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,ot=!0),Ut[Et].usedTimes++;const Kt=Ut[z.__cacheKey];Kt!==void 0&&(Ut[z.__cacheKey].usedTimes--,Kt.usedTimes===0&&D(b)),z.__cacheKey=Et,z.__webglTexture=Ut[Et].texture}return ot}function X(z,b,ot){return Math.floor(Math.floor(z/ot)/b)}function Y(z,b,ot,yt){const Et=z.updateRanges;if(Et.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,b.width,b.height,ot,yt,b.data);else{Et.sort((Ot,Gt)=>Ot.start-Gt.start);let Kt=0;for(let Ot=1;Ot<Et.length;Ot++){const Gt=Et[Kt],le=Et[Ot],ee=Gt.start+Gt.count,Vt=X(le.start,b.width,4),me=X(Gt.start,b.width,4);le.start<=ee+1&&Vt===me&&X(le.start+le.count-1,b.width,4)===Vt?Gt.count=Math.max(Gt.count,le.start+le.count-Gt.start):(++Kt,Et[Kt]=le)}Et.length=Kt+1;const It=o.getParameter(o.UNPACK_ROW_LENGTH),te=o.getParameter(o.UNPACK_SKIP_PIXELS),ne=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,b.width);for(let Ot=0,Gt=Et.length;Ot<Gt;Ot++){const le=Et[Ot],ee=Math.floor(le.start/4),Vt=Math.ceil(le.count/4),me=ee%b.width,K=Math.floor(ee/b.width),zt=Vt,Ft=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,me),o.pixelStorei(o.UNPACK_SKIP_ROWS,K),i.texSubImage2D(o.TEXTURE_2D,0,me,K,zt,Ft,ot,yt,b.data)}z.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,It),o.pixelStorei(o.UNPACK_SKIP_PIXELS,te),o.pixelStorei(o.UNPACK_SKIP_ROWS,ne)}}function xt(z,b,ot){let yt=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(yt=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(yt=o.TEXTURE_3D);const Ut=ue(z,b),Et=b.source;i.bindTexture(yt,z.__webglTexture,o.TEXTURE0+ot);const Kt=r.get(Et);if(Et.version!==Kt.__version||Ut===!0){i.activeTexture(o.TEXTURE0+ot);const It=Pe.getPrimaries(Pe.workingColorSpace),te=b.colorSpace===dr?null:Pe.getPrimaries(b.colorSpace),ne=b.colorSpace===dr||It===te?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let Ot=R(b.image,!1,l.maxTextureSize);Ot=oe(b,Ot);const Gt=c.convert(b.format,b.colorSpace),le=c.convert(b.type);let ee=N(b.internalFormat,Gt,le,b.colorSpace,b.isVideoTexture);Yt(yt,b);let Vt;const me=b.mipmaps,K=b.isVideoTexture!==!0,zt=Kt.__version===void 0||Ut===!0,Ft=Et.dataReady,Zt=O(b,Ot);if(b.isDepthTexture)ee=A(b.format===Bl,b.type),zt&&(K?i.texStorage2D(o.TEXTURE_2D,1,ee,Ot.width,Ot.height):i.texImage2D(o.TEXTURE_2D,0,ee,Ot.width,Ot.height,0,Gt,le,null));else if(b.isDataTexture)if(me.length>0){K&&zt&&i.texStorage2D(o.TEXTURE_2D,Zt,ee,me[0].width,me[0].height);for(let Nt=0,wt=me.length;Nt<wt;Nt++)Vt=me[Nt],K?Ft&&i.texSubImage2D(o.TEXTURE_2D,Nt,0,0,Vt.width,Vt.height,Gt,le,Vt.data):i.texImage2D(o.TEXTURE_2D,Nt,ee,Vt.width,Vt.height,0,Gt,le,Vt.data);b.generateMipmaps=!1}else K?(zt&&i.texStorage2D(o.TEXTURE_2D,Zt,ee,Ot.width,Ot.height),Ft&&Y(b,Ot,Gt,le)):i.texImage2D(o.TEXTURE_2D,0,ee,Ot.width,Ot.height,0,Gt,le,Ot.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){K&&zt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Zt,ee,me[0].width,me[0].height,Ot.depth);for(let Nt=0,wt=me.length;Nt<wt;Nt++)if(Vt=me[Nt],b.format!==Hi)if(Gt!==null)if(K){if(Ft)if(b.layerUpdates.size>0){const $t=vx(Vt.width,Vt.height,b.format,b.type);for(const pe of b.layerUpdates){const Ye=Vt.data.subarray(pe*$t/Vt.data.BYTES_PER_ELEMENT,(pe+1)*$t/Vt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Nt,0,0,pe,Vt.width,Vt.height,1,Gt,Ye)}b.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Nt,0,0,0,Vt.width,Vt.height,Ot.depth,Gt,Vt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Nt,ee,Vt.width,Vt.height,Ot.depth,0,Vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else K?Ft&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Nt,0,0,0,Vt.width,Vt.height,Ot.depth,Gt,le,Vt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Nt,ee,Vt.width,Vt.height,Ot.depth,0,Gt,le,Vt.data)}else{K&&zt&&i.texStorage2D(o.TEXTURE_2D,Zt,ee,me[0].width,me[0].height);for(let Nt=0,wt=me.length;Nt<wt;Nt++)Vt=me[Nt],b.format!==Hi?Gt!==null?K?Ft&&i.compressedTexSubImage2D(o.TEXTURE_2D,Nt,0,0,Vt.width,Vt.height,Gt,Vt.data):i.compressedTexImage2D(o.TEXTURE_2D,Nt,ee,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):K?Ft&&i.texSubImage2D(o.TEXTURE_2D,Nt,0,0,Vt.width,Vt.height,Gt,le,Vt.data):i.texImage2D(o.TEXTURE_2D,Nt,ee,Vt.width,Vt.height,0,Gt,le,Vt.data)}else if(b.isDataArrayTexture)if(K){if(zt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Zt,ee,Ot.width,Ot.height,Ot.depth),Ft)if(b.layerUpdates.size>0){const Nt=vx(Ot.width,Ot.height,b.format,b.type);for(const wt of b.layerUpdates){const $t=Ot.data.subarray(wt*Nt/Ot.data.BYTES_PER_ELEMENT,(wt+1)*Nt/Ot.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,wt,Ot.width,Ot.height,1,Gt,le,$t)}b.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Ot.width,Ot.height,Ot.depth,Gt,le,Ot.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ee,Ot.width,Ot.height,Ot.depth,0,Gt,le,Ot.data);else if(b.isData3DTexture)K?(zt&&i.texStorage3D(o.TEXTURE_3D,Zt,ee,Ot.width,Ot.height,Ot.depth),Ft&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Ot.width,Ot.height,Ot.depth,Gt,le,Ot.data)):i.texImage3D(o.TEXTURE_3D,0,ee,Ot.width,Ot.height,Ot.depth,0,Gt,le,Ot.data);else if(b.isFramebufferTexture){if(zt)if(K)i.texStorage2D(o.TEXTURE_2D,Zt,ee,Ot.width,Ot.height);else{let Nt=Ot.width,wt=Ot.height;for(let $t=0;$t<Zt;$t++)i.texImage2D(o.TEXTURE_2D,$t,ee,Nt,wt,0,Gt,le,null),Nt>>=1,wt>>=1}}else if(me.length>0){if(K&&zt){const Nt=de(me[0]);i.texStorage2D(o.TEXTURE_2D,Zt,ee,Nt.width,Nt.height)}for(let Nt=0,wt=me.length;Nt<wt;Nt++)Vt=me[Nt],K?Ft&&i.texSubImage2D(o.TEXTURE_2D,Nt,0,0,Gt,le,Vt):i.texImage2D(o.TEXTURE_2D,Nt,ee,Gt,le,Vt);b.generateMipmaps=!1}else if(K){if(zt){const Nt=de(Ot);i.texStorage2D(o.TEXTURE_2D,Zt,ee,Nt.width,Nt.height)}Ft&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Gt,le,Ot)}else i.texImage2D(o.TEXTURE_2D,0,ee,Gt,le,Ot);M(b)&&S(yt),Kt.__version=Et.version,b.onUpdate&&b.onUpdate(b)}z.__version=b.version}function rt(z,b,ot){if(b.image.length!==6)return;const yt=ue(z,b),Ut=b.source;i.bindTexture(o.TEXTURE_CUBE_MAP,z.__webglTexture,o.TEXTURE0+ot);const Et=r.get(Ut);if(Ut.version!==Et.__version||yt===!0){i.activeTexture(o.TEXTURE0+ot);const Kt=Pe.getPrimaries(Pe.workingColorSpace),It=b.colorSpace===dr?null:Pe.getPrimaries(b.colorSpace),te=b.colorSpace===dr||Kt===It?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);const ne=b.isCompressedTexture||b.image[0].isCompressedTexture,Ot=b.image[0]&&b.image[0].isDataTexture,Gt=[];for(let wt=0;wt<6;wt++)!ne&&!Ot?Gt[wt]=R(b.image[wt],!0,l.maxCubemapSize):Gt[wt]=Ot?b.image[wt].image:b.image[wt],Gt[wt]=oe(b,Gt[wt]);const le=Gt[0],ee=c.convert(b.format,b.colorSpace),Vt=c.convert(b.type),me=N(b.internalFormat,ee,Vt,b.colorSpace),K=b.isVideoTexture!==!0,zt=Et.__version===void 0||yt===!0,Ft=Ut.dataReady;let Zt=O(b,le);Yt(o.TEXTURE_CUBE_MAP,b);let Nt;if(ne){K&&zt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Zt,me,le.width,le.height);for(let wt=0;wt<6;wt++){Nt=Gt[wt].mipmaps;for(let $t=0;$t<Nt.length;$t++){const pe=Nt[$t];b.format!==Hi?ee!==null?K?Ft&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,$t,0,0,pe.width,pe.height,ee,pe.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,$t,me,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):K?Ft&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,$t,0,0,pe.width,pe.height,ee,Vt,pe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,$t,me,pe.width,pe.height,0,ee,Vt,pe.data)}}}else{if(Nt=b.mipmaps,K&&zt){Nt.length>0&&Zt++;const wt=de(Gt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Zt,me,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Ot){K?Ft&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Gt[wt].width,Gt[wt].height,ee,Vt,Gt[wt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,me,Gt[wt].width,Gt[wt].height,0,ee,Vt,Gt[wt].data);for(let $t=0;$t<Nt.length;$t++){const Ye=Nt[$t].image[wt].image;K?Ft&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,$t+1,0,0,Ye.width,Ye.height,ee,Vt,Ye.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,$t+1,me,Ye.width,Ye.height,0,ee,Vt,Ye.data)}}else{K?Ft&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,ee,Vt,Gt[wt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,me,ee,Vt,Gt[wt]);for(let $t=0;$t<Nt.length;$t++){const pe=Nt[$t];K?Ft&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,$t+1,0,0,ee,Vt,pe.image[wt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,$t+1,me,ee,Vt,pe.image[wt])}}}M(b)&&S(o.TEXTURE_CUBE_MAP),Et.__version=Ut.version,b.onUpdate&&b.onUpdate(b)}z.__version=b.version}function I(z,b,ot,yt,Ut,Et){const Kt=c.convert(ot.format,ot.colorSpace),It=c.convert(ot.type),te=N(ot.internalFormat,Kt,It,ot.colorSpace),ne=r.get(b),Ot=r.get(ot);if(Ot.__renderTarget=b,!ne.__hasExternalTextures){const Gt=Math.max(1,b.width>>Et),le=Math.max(1,b.height>>Et);Ut===o.TEXTURE_3D||Ut===o.TEXTURE_2D_ARRAY?i.texImage3D(Ut,Et,te,Gt,le,b.depth,0,Kt,It,null):i.texImage2D(Ut,Et,te,Gt,le,0,Kt,It,null)}i.bindFramebuffer(o.FRAMEBUFFER,z),Ct(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,yt,Ut,Ot.__webglTexture,0,Mt(b)):(Ut===o.TEXTURE_2D||Ut>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Ut<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,yt,Ut,Ot.__webglTexture,Et),i.bindFramebuffer(o.FRAMEBUFFER,null)}function k(z,b,ot){if(o.bindRenderbuffer(o.RENDERBUFFER,z),b.depthBuffer){const yt=b.depthTexture,Ut=yt&&yt.isDepthTexture?yt.type:null,Et=A(b.stencilBuffer,Ut),Kt=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,It=Mt(b);Ct(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,It,Et,b.width,b.height):ot?o.renderbufferStorageMultisample(o.RENDERBUFFER,It,Et,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,Et,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Kt,o.RENDERBUFFER,z)}else{const yt=b.textures;for(let Ut=0;Ut<yt.length;Ut++){const Et=yt[Ut],Kt=c.convert(Et.format,Et.colorSpace),It=c.convert(Et.type),te=N(Et.internalFormat,Kt,It,Et.colorSpace),ne=Mt(b);ot&&Ct(b)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ne,te,b.width,b.height):Ct(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ne,te,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,te,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function W(z,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,z),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const yt=r.get(b.depthTexture);yt.__renderTarget=b,(!yt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),St(b.depthTexture,0);const Ut=yt.__webglTexture,Et=Mt(b);if(b.depthTexture.format===Il)Ct(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Ut,0,Et):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Ut,0);else if(b.depthTexture.format===Bl)Ct(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Ut,0,Et):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Ut,0);else throw new Error("Unknown depthTexture format")}function H(z){const b=r.get(z),ot=z.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==z.depthTexture){const yt=z.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),yt){const Ut=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,yt.removeEventListener("dispose",Ut)};yt.addEventListener("dispose",Ut),b.__depthDisposeCallback=Ut}b.__boundDepthTexture=yt}if(z.depthTexture&&!b.__autoAllocateDepthBuffer){if(ot)throw new Error("target.depthTexture not supported in Cube render targets");const yt=z.texture.mipmaps;yt&&yt.length>0?W(b.__webglFramebuffer[0],z):W(b.__webglFramebuffer,z)}else if(ot){b.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[yt]),b.__webglDepthbuffer[yt]===void 0)b.__webglDepthbuffer[yt]=o.createRenderbuffer(),k(b.__webglDepthbuffer[yt],z,!1);else{const Ut=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Et=b.__webglDepthbuffer[yt];o.bindRenderbuffer(o.RENDERBUFFER,Et),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ut,o.RENDERBUFFER,Et)}}else{const yt=z.texture.mipmaps;if(yt&&yt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),k(b.__webglDepthbuffer,z,!1);else{const Ut=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Et=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Et),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ut,o.RENDERBUFFER,Et)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function $(z,b,ot){const yt=r.get(z);b!==void 0&&I(yt.__webglFramebuffer,z,z.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),ot!==void 0&&H(z)}function C(z){const b=z.texture,ot=r.get(z),yt=r.get(b);z.addEventListener("dispose",P);const Ut=z.textures,Et=z.isWebGLCubeRenderTarget===!0,Kt=Ut.length>1;if(Kt||(yt.__webglTexture===void 0&&(yt.__webglTexture=o.createTexture()),yt.__version=b.version,h.memory.textures++),Et){ot.__webglFramebuffer=[];for(let It=0;It<6;It++)if(b.mipmaps&&b.mipmaps.length>0){ot.__webglFramebuffer[It]=[];for(let te=0;te<b.mipmaps.length;te++)ot.__webglFramebuffer[It][te]=o.createFramebuffer()}else ot.__webglFramebuffer[It]=o.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){ot.__webglFramebuffer=[];for(let It=0;It<b.mipmaps.length;It++)ot.__webglFramebuffer[It]=o.createFramebuffer()}else ot.__webglFramebuffer=o.createFramebuffer();if(Kt)for(let It=0,te=Ut.length;It<te;It++){const ne=r.get(Ut[It]);ne.__webglTexture===void 0&&(ne.__webglTexture=o.createTexture(),h.memory.textures++)}if(z.samples>0&&Ct(z)===!1){ot.__webglMultisampledFramebuffer=o.createFramebuffer(),ot.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let It=0;It<Ut.length;It++){const te=Ut[It];ot.__webglColorRenderbuffer[It]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,ot.__webglColorRenderbuffer[It]);const ne=c.convert(te.format,te.colorSpace),Ot=c.convert(te.type),Gt=N(te.internalFormat,ne,Ot,te.colorSpace,z.isXRRenderTarget===!0),le=Mt(z);o.renderbufferStorageMultisample(o.RENDERBUFFER,le,Gt,z.width,z.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.RENDERBUFFER,ot.__webglColorRenderbuffer[It])}o.bindRenderbuffer(o.RENDERBUFFER,null),z.depthBuffer&&(ot.__webglDepthRenderbuffer=o.createRenderbuffer(),k(ot.__webglDepthRenderbuffer,z,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Et){i.bindTexture(o.TEXTURE_CUBE_MAP,yt.__webglTexture),Yt(o.TEXTURE_CUBE_MAP,b);for(let It=0;It<6;It++)if(b.mipmaps&&b.mipmaps.length>0)for(let te=0;te<b.mipmaps.length;te++)I(ot.__webglFramebuffer[It][te],z,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+It,te);else I(ot.__webglFramebuffer[It],z,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+It,0);M(b)&&S(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Kt){for(let It=0,te=Ut.length;It<te;It++){const ne=Ut[It],Ot=r.get(ne);let Gt=o.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Gt=z.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Gt,Ot.__webglTexture),Yt(Gt,ne),I(ot.__webglFramebuffer,z,ne,o.COLOR_ATTACHMENT0+It,Gt,0),M(ne)&&S(Gt)}i.unbindTexture()}else{let It=o.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(It=z.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(It,yt.__webglTexture),Yt(It,b),b.mipmaps&&b.mipmaps.length>0)for(let te=0;te<b.mipmaps.length;te++)I(ot.__webglFramebuffer[te],z,b,o.COLOR_ATTACHMENT0,It,te);else I(ot.__webglFramebuffer,z,b,o.COLOR_ATTACHMENT0,It,0);M(b)&&S(It),i.unbindTexture()}z.depthBuffer&&H(z)}function _t(z){const b=z.textures;for(let ot=0,yt=b.length;ot<yt;ot++){const Ut=b[ot];if(M(Ut)){const Et=L(z),Kt=r.get(Ut).__webglTexture;i.bindTexture(Et,Kt),S(Et),i.unbindTexture()}}}const j=[],Rt=[];function ft(z){if(z.samples>0){if(Ct(z)===!1){const b=z.textures,ot=z.width,yt=z.height;let Ut=o.COLOR_BUFFER_BIT;const Et=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Kt=r.get(z),It=b.length>1;if(It)for(let ne=0;ne<b.length;ne++)i.bindFramebuffer(o.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ne,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Kt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+ne,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer);const te=z.texture.mipmaps;te&&te.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let ne=0;ne<b.length;ne++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(Ut|=o.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(Ut|=o.STENCIL_BUFFER_BIT)),It){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Kt.__webglColorRenderbuffer[ne]);const Ot=r.get(b[ne]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Ot,0)}o.blitFramebuffer(0,0,ot,yt,0,0,ot,yt,Ut,o.NEAREST),p===!0&&(j.length=0,Rt.length=0,j.push(o.COLOR_ATTACHMENT0+ne),z.depthBuffer&&z.resolveDepthBuffer===!1&&(j.push(Et),Rt.push(Et),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Rt)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,j))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),It)for(let ne=0;ne<b.length;ne++){i.bindFramebuffer(o.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ne,o.RENDERBUFFER,Kt.__webglColorRenderbuffer[ne]);const Ot=r.get(b[ne]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Kt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+ne,o.TEXTURE_2D,Ot,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&p){const b=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function Mt(z){return Math.min(l.maxSamples,z.samples)}function Ct(z){const b=r.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function jt(z){const b=h.render.frame;_.get(z)!==b&&(_.set(z,b),z.update())}function oe(z,b){const ot=z.colorSpace,yt=z.format,Ut=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||ot!==To&&ot!==dr&&(Pe.getTransfer(ot)===je?(yt!==Hi||Ut!==aa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ot)),b}function de(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(g.width=z.naturalWidth||z.width,g.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(g.width=z.displayWidth,g.height=z.displayHeight):(g.width=z.width,g.height=z.height),g}this.allocateTextureUnit=pt,this.resetTextureUnits=ut,this.setTexture2D=St,this.setTexture2DArray=Q,this.setTexture3D=ct,this.setTextureCube=q,this.rebindTextures=$,this.setupRenderTarget=C,this.updateRenderTargetMipmap=_t,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=H,this.setupFrameBufferTexture=I,this.useMultisampledRTT=Ct}function JR(o,e){function i(r,l=dr){let c;const h=Pe.getTransfer(l);if(r===aa)return o.UNSIGNED_BYTE;if(r===lm)return o.UNSIGNED_SHORT_4_4_4_4;if(r===um)return o.UNSIGNED_SHORT_5_5_5_1;if(r===Jx)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===Kx)return o.BYTE;if(r===Qx)return o.SHORT;if(r===zl)return o.UNSIGNED_SHORT;if(r===om)return o.INT;if(r===rs)return o.UNSIGNED_INT;if(r===ea)return o.FLOAT;if(r===Gl)return o.HALF_FLOAT;if(r===$x)return o.ALPHA;if(r===tS)return o.RGB;if(r===Hi)return o.RGBA;if(r===Il)return o.DEPTH_COMPONENT;if(r===Bl)return o.DEPTH_STENCIL;if(r===cm)return o.RED;if(r===fm)return o.RED_INTEGER;if(r===eS)return o.RG;if(r===hm)return o.RG_INTEGER;if(r===dm)return o.RGBA_INTEGER;if(r===kc||r===Xc||r===qc||r===Yc)if(h===je)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===kc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Xc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===qc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Yc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===kc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Xc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===qc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Yc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Up||r===Np||r===Lp||r===Op)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===Up)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Np)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Lp)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Op)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===zp||r===Pp||r===Ip)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(r===zp||r===Pp)return h===je?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===Ip)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Bp||r===Fp||r===Hp||r===Gp||r===Vp||r===kp||r===Xp||r===qp||r===Yp||r===Wp||r===jp||r===Zp||r===Kp||r===Qp)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(r===Bp)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Fp)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Hp)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Gp)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Vp)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===kp)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Xp)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===qp)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Yp)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Wp)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===jp)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Zp)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Kp)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Qp)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Wc||r===Jp||r===$p)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(r===Wc)return h===je?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Jp)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===$p)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===nS||r===tm||r===em||r===nm)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(r===Wc)return c.COMPRESSED_RED_RGTC1_EXT;if(r===tm)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===em)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===nm)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Pl?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}class bS extends Hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}}const $R=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t3=`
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

}`;class e3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new bS(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new vr({vertexShader:$R,fragmentShader:t3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Fn(new nf(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class n3 extends Ao{constructor(e,i){super();const r=this;let l=null,c=1,h=null,d="local-floor",p=1,g=null,_=null,m=null,x=null,y=null,T=null;const R=new e3,M={},S=i.getContextAttributes();let L=null,N=null;const A=[],O=[],G=new _e;let P=null;const V=new Ai;V.viewport=new un;const D=new Ai;D.viewport=new un;const U=[V,D],B=new ET;let ut=null,pt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let xt=A[Y];return xt===void 0&&(xt=new rp,A[Y]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(Y){let xt=A[Y];return xt===void 0&&(xt=new rp,A[Y]=xt),xt.getGripSpace()},this.getHand=function(Y){let xt=A[Y];return xt===void 0&&(xt=new rp,A[Y]=xt),xt.getHandSpace()};function vt(Y){const xt=O.indexOf(Y.inputSource);if(xt===-1)return;const rt=A[xt];rt!==void 0&&(rt.update(Y.inputSource,Y.frame,g||h),rt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function St(){l.removeEventListener("select",vt),l.removeEventListener("selectstart",vt),l.removeEventListener("selectend",vt),l.removeEventListener("squeeze",vt),l.removeEventListener("squeezestart",vt),l.removeEventListener("squeezeend",vt),l.removeEventListener("end",St),l.removeEventListener("inputsourceschange",Q);for(let Y=0;Y<A.length;Y++){const xt=O[Y];xt!==null&&(O[Y]=null,A[Y].disconnect(xt))}ut=null,pt=null,R.reset();for(const Y in M)delete M[Y];e.setRenderTarget(L),y=null,x=null,m=null,l=null,N=null,X.stop(),r.isPresenting=!1,e.setPixelRatio(P),e.setSize(G.width,G.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){c=Y,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){d=Y,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||h},this.setReferenceSpace=function(Y){g=Y},this.getBaseLayer=function(){return x!==null?x:y},this.getBinding=function(){return m},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(Y){if(l=Y,l!==null){if(L=e.getRenderTarget(),l.addEventListener("select",vt),l.addEventListener("selectstart",vt),l.addEventListener("selectend",vt),l.addEventListener("squeeze",vt),l.addEventListener("squeezestart",vt),l.addEventListener("squeezeend",vt),l.addEventListener("end",St),l.addEventListener("inputsourceschange",Q),S.xrCompatible!==!0&&await i.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(G),typeof XRWebGLBinding<"u"&&(m=new XRWebGLBinding(l,i)),m!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,I=null,k=null;S.depth&&(k=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,rt=S.stencil?Bl:Il,I=S.stencil?Pl:rs);const W={colorFormat:i.RGBA8,depthFormat:k,scaleFactor:c};x=m.createProjectionLayer(W),l.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),N=new ss(x.textureWidth,x.textureHeight,{format:Hi,type:aa,depthTexture:new _S(x.textureWidth,x.textureHeight,I,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const rt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:c};y=new XRWebGLLayer(l,i,rt),l.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),N=new ss(y.framebufferWidth,y.framebufferHeight,{format:Hi,type:aa,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(p),g=null,h=await l.requestReferenceSpace(d),X.setContext(l),X.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function Q(Y){for(let xt=0;xt<Y.removed.length;xt++){const rt=Y.removed[xt],I=O.indexOf(rt);I>=0&&(O[I]=null,A[I].disconnect(rt))}for(let xt=0;xt<Y.added.length;xt++){const rt=Y.added[xt];let I=O.indexOf(rt);if(I===-1){for(let W=0;W<A.length;W++)if(W>=O.length){O.push(rt),I=W;break}else if(O[W]===null){O[W]=rt,I=W;break}if(I===-1)break}const k=A[I];k&&k.connect(rt)}}const ct=new st,q=new st;function dt(Y,xt,rt){ct.setFromMatrixPosition(xt.matrixWorld),q.setFromMatrixPosition(rt.matrixWorld);const I=ct.distanceTo(q),k=xt.projectionMatrix.elements,W=rt.projectionMatrix.elements,H=k[14]/(k[10]-1),$=k[14]/(k[10]+1),C=(k[9]+1)/k[5],_t=(k[9]-1)/k[5],j=(k[8]-1)/k[0],Rt=(W[8]+1)/W[0],ft=H*j,Mt=H*Rt,Ct=I/(-j+Rt),jt=Ct*-j;if(xt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(jt),Y.translateZ(Ct),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),k[10]===-1)Y.projectionMatrix.copy(xt.projectionMatrix),Y.projectionMatrixInverse.copy(xt.projectionMatrixInverse);else{const oe=H+Ct,de=$+Ct,z=ft-jt,b=Mt+(I-jt),ot=C*$/de*oe,yt=_t*$/de*oe;Y.projectionMatrix.makePerspective(z,b,ot,yt,oe,de),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function At(Y,xt){xt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(xt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(l===null)return;let xt=Y.near,rt=Y.far;R.texture!==null&&(R.depthNear>0&&(xt=R.depthNear),R.depthFar>0&&(rt=R.depthFar)),B.near=D.near=V.near=xt,B.far=D.far=V.far=rt,(ut!==B.near||pt!==B.far)&&(l.updateRenderState({depthNear:B.near,depthFar:B.far}),ut=B.near,pt=B.far),B.layers.mask=Y.layers.mask|6,V.layers.mask=B.layers.mask&3,D.layers.mask=B.layers.mask&5;const I=Y.parent,k=B.cameras;At(B,I);for(let W=0;W<k.length;W++)At(k[W],I);k.length===2?dt(B,V,D):B.projectionMatrix.copy(V.projectionMatrix),Pt(Y,B,I)};function Pt(Y,xt,rt){rt===null?Y.matrix.copy(xt.matrixWorld):(Y.matrix.copy(rt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(xt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(xt.projectionMatrix),Y.projectionMatrixInverse.copy(xt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Fl*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(x===null&&y===null))return p},this.setFoveation=function(Y){p=Y,x!==null&&(x.fixedFoveation=Y),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=Y)},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(B)},this.getCameraTexture=function(Y){return M[Y]};let Yt=null;function ue(Y,xt){if(_=xt.getViewerPose(g||h),T=xt,_!==null){const rt=_.views;y!==null&&(e.setRenderTargetFramebuffer(N,y.framebuffer),e.setRenderTarget(N));let I=!1;rt.length!==B.cameras.length&&(B.cameras.length=0,I=!0);for(let $=0;$<rt.length;$++){const C=rt[$];let _t=null;if(y!==null)_t=y.getViewport(C);else{const Rt=m.getViewSubImage(x,C);_t=Rt.viewport,$===0&&(e.setRenderTargetTextures(N,Rt.colorTexture,Rt.depthStencilTexture),e.setRenderTarget(N))}let j=U[$];j===void 0&&(j=new Ai,j.layers.enable($),j.viewport=new un,U[$]=j),j.matrix.fromArray(C.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(C.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(_t.x,_t.y,_t.width,_t.height),$===0&&(B.matrix.copy(j.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),I===!0&&B.cameras.push(j)}const k=l.enabledFeatures;if(k&&k.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&m){const $=m.getDepthInformation(rt[0]);$&&$.isValid&&$.texture&&R.init($,l.renderState)}if(k&&k.includes("camera-access")&&(e.state.unbindTexture(),m))for(let $=0;$<rt.length;$++){const C=rt[$].camera;if(C){let _t=M[C];_t||(_t=new bS,M[C]=_t);const j=m.getCameraImage(C);_t.sourceTexture=j}}}for(let rt=0;rt<A.length;rt++){const I=O[rt],k=A[rt];I!==null&&k!==void 0&&k.update(I,xt,g||h)}Yt&&Yt(Y,xt),xt.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:xt}),T=null}const X=new SS;X.setAnimationLoop(ue),this.setAnimationLoop=function(Y){Yt=Y},this.dispose=function(){}}}const Kr=new ra,i3=new tn;function a3(o,e){function i(M,S){M.matrixAutoUpdate===!0&&M.updateMatrix(),S.value.copy(M.matrix)}function r(M,S){S.color.getRGB(M.fogColor.value,fS(o)),S.isFog?(M.fogNear.value=S.near,M.fogFar.value=S.far):S.isFogExp2&&(M.fogDensity.value=S.density)}function l(M,S,L,N,A){S.isMeshBasicMaterial||S.isMeshLambertMaterial?c(M,S):S.isMeshToonMaterial?(c(M,S),m(M,S)):S.isMeshPhongMaterial?(c(M,S),_(M,S)):S.isMeshStandardMaterial?(c(M,S),x(M,S),S.isMeshPhysicalMaterial&&y(M,S,A)):S.isMeshMatcapMaterial?(c(M,S),T(M,S)):S.isMeshDepthMaterial?c(M,S):S.isMeshDistanceMaterial?(c(M,S),R(M,S)):S.isMeshNormalMaterial?c(M,S):S.isLineBasicMaterial?(h(M,S),S.isLineDashedMaterial&&d(M,S)):S.isPointsMaterial?p(M,S,L,N):S.isSpriteMaterial?g(M,S):S.isShadowMaterial?(M.color.value.copy(S.color),M.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function c(M,S){M.opacity.value=S.opacity,S.color&&M.diffuse.value.copy(S.color),S.emissive&&M.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(M.map.value=S.map,i(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.bumpMap&&(M.bumpMap.value=S.bumpMap,i(S.bumpMap,M.bumpMapTransform),M.bumpScale.value=S.bumpScale,S.side===ti&&(M.bumpScale.value*=-1)),S.normalMap&&(M.normalMap.value=S.normalMap,i(S.normalMap,M.normalMapTransform),M.normalScale.value.copy(S.normalScale),S.side===ti&&M.normalScale.value.negate()),S.displacementMap&&(M.displacementMap.value=S.displacementMap,i(S.displacementMap,M.displacementMapTransform),M.displacementScale.value=S.displacementScale,M.displacementBias.value=S.displacementBias),S.emissiveMap&&(M.emissiveMap.value=S.emissiveMap,i(S.emissiveMap,M.emissiveMapTransform)),S.specularMap&&(M.specularMap.value=S.specularMap,i(S.specularMap,M.specularMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest);const L=e.get(S),N=L.envMap,A=L.envMapRotation;N&&(M.envMap.value=N,Kr.copy(A),Kr.x*=-1,Kr.y*=-1,Kr.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Kr.y*=-1,Kr.z*=-1),M.envMapRotation.value.setFromMatrix4(i3.makeRotationFromEuler(Kr)),M.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=S.reflectivity,M.ior.value=S.ior,M.refractionRatio.value=S.refractionRatio),S.lightMap&&(M.lightMap.value=S.lightMap,M.lightMapIntensity.value=S.lightMapIntensity,i(S.lightMap,M.lightMapTransform)),S.aoMap&&(M.aoMap.value=S.aoMap,M.aoMapIntensity.value=S.aoMapIntensity,i(S.aoMap,M.aoMapTransform))}function h(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,S.map&&(M.map.value=S.map,i(S.map,M.mapTransform))}function d(M,S){M.dashSize.value=S.dashSize,M.totalSize.value=S.dashSize+S.gapSize,M.scale.value=S.scale}function p(M,S,L,N){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.size.value=S.size*L,M.scale.value=N*.5,S.map&&(M.map.value=S.map,i(S.map,M.uvTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function g(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.rotation.value=S.rotation,S.map&&(M.map.value=S.map,i(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function _(M,S){M.specular.value.copy(S.specular),M.shininess.value=Math.max(S.shininess,1e-4)}function m(M,S){S.gradientMap&&(M.gradientMap.value=S.gradientMap)}function x(M,S){M.metalness.value=S.metalness,S.metalnessMap&&(M.metalnessMap.value=S.metalnessMap,i(S.metalnessMap,M.metalnessMapTransform)),M.roughness.value=S.roughness,S.roughnessMap&&(M.roughnessMap.value=S.roughnessMap,i(S.roughnessMap,M.roughnessMapTransform)),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)}function y(M,S,L){M.ior.value=S.ior,S.sheen>0&&(M.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),M.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(M.sheenColorMap.value=S.sheenColorMap,i(S.sheenColorMap,M.sheenColorMapTransform)),S.sheenRoughnessMap&&(M.sheenRoughnessMap.value=S.sheenRoughnessMap,i(S.sheenRoughnessMap,M.sheenRoughnessMapTransform))),S.clearcoat>0&&(M.clearcoat.value=S.clearcoat,M.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(M.clearcoatMap.value=S.clearcoatMap,i(S.clearcoatMap,M.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,i(S.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(M.clearcoatNormalMap.value=S.clearcoatNormalMap,i(S.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===ti&&M.clearcoatNormalScale.value.negate())),S.dispersion>0&&(M.dispersion.value=S.dispersion),S.iridescence>0&&(M.iridescence.value=S.iridescence,M.iridescenceIOR.value=S.iridescenceIOR,M.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(M.iridescenceMap.value=S.iridescenceMap,i(S.iridescenceMap,M.iridescenceMapTransform)),S.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=S.iridescenceThicknessMap,i(S.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),S.transmission>0&&(M.transmission.value=S.transmission,M.transmissionSamplerMap.value=L.texture,M.transmissionSamplerSize.value.set(L.width,L.height),S.transmissionMap&&(M.transmissionMap.value=S.transmissionMap,i(S.transmissionMap,M.transmissionMapTransform)),M.thickness.value=S.thickness,S.thicknessMap&&(M.thicknessMap.value=S.thicknessMap,i(S.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=S.attenuationDistance,M.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(M.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(M.anisotropyMap.value=S.anisotropyMap,i(S.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=S.specularIntensity,M.specularColor.value.copy(S.specularColor),S.specularColorMap&&(M.specularColorMap.value=S.specularColorMap,i(S.specularColorMap,M.specularColorMapTransform)),S.specularIntensityMap&&(M.specularIntensityMap.value=S.specularIntensityMap,i(S.specularIntensityMap,M.specularIntensityMapTransform))}function T(M,S){S.matcap&&(M.matcap.value=S.matcap)}function R(M,S){const L=e.get(S).light;M.referencePosition.value.setFromMatrixPosition(L.matrixWorld),M.nearDistance.value=L.shadow.camera.near,M.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function r3(o,e,i,r){let l={},c={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(L,N){const A=N.program;r.uniformBlockBinding(L,A)}function g(L,N){let A=l[L.id];A===void 0&&(T(L),A=_(L),l[L.id]=A,L.addEventListener("dispose",M));const O=N.program;r.updateUBOMapping(L,O);const G=e.render.frame;c[L.id]!==G&&(x(L),c[L.id]=G)}function _(L){const N=m();L.__bindingPointIndex=N;const A=o.createBuffer(),O=L.__size,G=L.usage;return o.bindBuffer(o.UNIFORM_BUFFER,A),o.bufferData(o.UNIFORM_BUFFER,O,G),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,N,A),A}function m(){for(let L=0;L<d;L++)if(h.indexOf(L)===-1)return h.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(L){const N=l[L.id],A=L.uniforms,O=L.__cache;o.bindBuffer(o.UNIFORM_BUFFER,N);for(let G=0,P=A.length;G<P;G++){const V=Array.isArray(A[G])?A[G]:[A[G]];for(let D=0,U=V.length;D<U;D++){const B=V[D];if(y(B,G,D,O)===!0){const ut=B.__offset,pt=Array.isArray(B.value)?B.value:[B.value];let vt=0;for(let St=0;St<pt.length;St++){const Q=pt[St],ct=R(Q);typeof Q=="number"||typeof Q=="boolean"?(B.__data[0]=Q,o.bufferSubData(o.UNIFORM_BUFFER,ut+vt,B.__data)):Q.isMatrix3?(B.__data[0]=Q.elements[0],B.__data[1]=Q.elements[1],B.__data[2]=Q.elements[2],B.__data[3]=0,B.__data[4]=Q.elements[3],B.__data[5]=Q.elements[4],B.__data[6]=Q.elements[5],B.__data[7]=0,B.__data[8]=Q.elements[6],B.__data[9]=Q.elements[7],B.__data[10]=Q.elements[8],B.__data[11]=0):(Q.toArray(B.__data,vt),vt+=ct.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,ut,B.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function y(L,N,A,O){const G=L.value,P=N+"_"+A;if(O[P]===void 0)return typeof G=="number"||typeof G=="boolean"?O[P]=G:O[P]=G.clone(),!0;{const V=O[P];if(typeof G=="number"||typeof G=="boolean"){if(V!==G)return O[P]=G,!0}else if(V.equals(G)===!1)return V.copy(G),!0}return!1}function T(L){const N=L.uniforms;let A=0;const O=16;for(let P=0,V=N.length;P<V;P++){const D=Array.isArray(N[P])?N[P]:[N[P]];for(let U=0,B=D.length;U<B;U++){const ut=D[U],pt=Array.isArray(ut.value)?ut.value:[ut.value];for(let vt=0,St=pt.length;vt<St;vt++){const Q=pt[vt],ct=R(Q),q=A%O,dt=q%ct.boundary,At=q+dt;A+=dt,At!==0&&O-At<ct.storage&&(A+=O-At),ut.__data=new Float32Array(ct.storage/Float32Array.BYTES_PER_ELEMENT),ut.__offset=A,A+=ct.storage}}}const G=A%O;return G>0&&(A+=O-G),L.__size=A,L.__cache={},this}function R(L){const N={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(N.boundary=4,N.storage=4):L.isVector2?(N.boundary=8,N.storage=8):L.isVector3||L.isColor?(N.boundary=16,N.storage=12):L.isVector4?(N.boundary=16,N.storage=16):L.isMatrix3?(N.boundary=48,N.storage=48):L.isMatrix4?(N.boundary=64,N.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),N}function M(L){const N=L.target;N.removeEventListener("dispose",M);const A=h.indexOf(N.__bindingPointIndex);h.splice(A,1),o.deleteBuffer(l[N.id]),delete l[N.id],delete c[N.id]}function S(){for(const L in l)o.deleteBuffer(l[L]);h=[],l={},c={}}return{bind:p,update:g,dispose:S}}class s3{constructor(e={}){const{canvas:i=OE(),context:r=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let y;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=r.getContextAttributes().alpha}else y=h;const T=new Uint32Array(4),R=new Int32Array(4);let M=null,S=null;const L=[],N=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let O=!1;this._outputColorSpace=$n;let G=0,P=0,V=null,D=-1,U=null;const B=new un,ut=new un;let pt=null;const vt=new Ue(0);let St=0,Q=i.width,ct=i.height,q=1,dt=null,At=null;const Pt=new un(0,0,Q,ct),Yt=new un(0,0,Q,ct);let ue=!1;const X=new _m;let Y=!1,xt=!1;const rt=new tn,I=new st,k=new un,W={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let H=!1;function $(){return V===null?q:1}let C=r;function _t(w,nt){return i.getContext(w,nt)}try{const w={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:_,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${sm}`),i.addEventListener("webglcontextlost",Ft,!1),i.addEventListener("webglcontextrestored",Zt,!1),i.addEventListener("webglcontextcreationerror",Nt,!1),C===null){const nt="webgl2";if(C=_t(nt,w),C===null)throw _t(nt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let j,Rt,ft,Mt,Ct,jt,oe,de,z,b,ot,yt,Ut,Et,Kt,It,te,ne,Ot,Gt,le,ee,Vt,me;function K(){j=new g2(C),j.init(),ee=new JR(C,j),Rt=new u2(C,j,e,ee),ft=new KR(C,j),Rt.reversedDepthBuffer&&x&&ft.buffers.depth.setReversed(!0),Mt=new x2(C),Ct=new IR,jt=new QR(C,j,ft,Ct,Rt,ee,Mt),oe=new f2(A),de=new m2(A),z=new bT(C),Vt=new o2(C,z),b=new _2(C,z,Mt,Vt),ot=new y2(C,b,z,Mt),Ot=new S2(C,Rt,jt),It=new c2(Ct),yt=new PR(A,oe,de,j,Rt,Vt,It),Ut=new a3(A,Ct),Et=new FR,Kt=new qR(j),ne=new s2(A,oe,de,ft,ot,y,p),te=new jR(A,ot,Rt),me=new r3(C,Mt,Rt,ft),Gt=new l2(C,j,Mt),le=new v2(C,j,Mt),Mt.programs=yt.programs,A.capabilities=Rt,A.extensions=j,A.properties=Ct,A.renderLists=Et,A.shadowMap=te,A.state=ft,A.info=Mt}K();const zt=new n3(A,C);this.xr=zt,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const w=j.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=j.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(w){w!==void 0&&(q=w,this.setSize(Q,ct,!1))},this.getSize=function(w){return w.set(Q,ct)},this.setSize=function(w,nt,mt=!0){if(zt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=w,ct=nt,i.width=Math.floor(w*q),i.height=Math.floor(nt*q),mt===!0&&(i.style.width=w+"px",i.style.height=nt+"px"),this.setViewport(0,0,w,nt)},this.getDrawingBufferSize=function(w){return w.set(Q*q,ct*q).floor()},this.setDrawingBufferSize=function(w,nt,mt){Q=w,ct=nt,q=mt,i.width=Math.floor(w*mt),i.height=Math.floor(nt*mt),this.setViewport(0,0,w,nt)},this.getCurrentViewport=function(w){return w.copy(B)},this.getViewport=function(w){return w.copy(Pt)},this.setViewport=function(w,nt,mt,gt){w.isVector4?Pt.set(w.x,w.y,w.z,w.w):Pt.set(w,nt,mt,gt),ft.viewport(B.copy(Pt).multiplyScalar(q).round())},this.getScissor=function(w){return w.copy(Yt)},this.setScissor=function(w,nt,mt,gt){w.isVector4?Yt.set(w.x,w.y,w.z,w.w):Yt.set(w,nt,mt,gt),ft.scissor(ut.copy(Yt).multiplyScalar(q).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(w){ft.setScissorTest(ue=w)},this.setOpaqueSort=function(w){dt=w},this.setTransparentSort=function(w){At=w},this.getClearColor=function(w){return w.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor(...arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha(...arguments)},this.clear=function(w=!0,nt=!0,mt=!0){let gt=0;if(w){let it=!1;if(V!==null){const Lt=V.texture.format;it=Lt===dm||Lt===hm||Lt===fm}if(it){const Lt=V.texture.type,kt=Lt===aa||Lt===rs||Lt===zl||Lt===Pl||Lt===lm||Lt===um,qt=ne.getClearColor(),Bt=ne.getClearAlpha(),Qt=qt.r,se=qt.g,ae=qt.b;kt?(T[0]=Qt,T[1]=se,T[2]=ae,T[3]=Bt,C.clearBufferuiv(C.COLOR,0,T)):(R[0]=Qt,R[1]=se,R[2]=ae,R[3]=Bt,C.clearBufferiv(C.COLOR,0,R))}else gt|=C.COLOR_BUFFER_BIT}nt&&(gt|=C.DEPTH_BUFFER_BIT),mt&&(gt|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(gt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Ft,!1),i.removeEventListener("webglcontextrestored",Zt,!1),i.removeEventListener("webglcontextcreationerror",Nt,!1),ne.dispose(),Et.dispose(),Kt.dispose(),Ct.dispose(),oe.dispose(),de.dispose(),ot.dispose(),Vt.dispose(),me.dispose(),yt.dispose(),zt.dispose(),zt.removeEventListener("sessionstart",vn),zt.removeEventListener("sessionend",On),sa.stop()};function Ft(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function Zt(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;const w=Mt.autoReset,nt=te.enabled,mt=te.autoUpdate,gt=te.needsUpdate,it=te.type;K(),Mt.autoReset=w,te.enabled=nt,te.autoUpdate=mt,te.needsUpdate=gt,te.type=it}function Nt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function wt(w){const nt=w.target;nt.removeEventListener("dispose",wt),$t(nt)}function $t(w){pe(w),Ct.remove(w)}function pe(w){const nt=Ct.get(w).programs;nt!==void 0&&(nt.forEach(function(mt){yt.releaseProgram(mt)}),w.isShaderMaterial&&yt.releaseShaderCache(w))}this.renderBufferDirect=function(w,nt,mt,gt,it,Lt){nt===null&&(nt=W);const kt=it.isMesh&&it.matrixWorld.determinant()<0,qt=ql(w,nt,mt,gt,it);ft.setMaterial(gt,kt);let Bt=mt.index,Qt=1;if(gt.wireframe===!0){if(Bt=b.getWireframeAttribute(mt),Bt===void 0)return;Qt=2}const se=mt.drawRange,ae=mt.attributes.position;let Te=se.start*Qt,He=(se.start+se.count)*Qt;Lt!==null&&(Te=Math.max(Te,Lt.start*Qt),He=Math.min(He,(Lt.start+Lt.count)*Qt)),Bt!==null?(Te=Math.max(Te,0),He=Math.min(He,Bt.count)):ae!=null&&(Te=Math.max(Te,0),He=Math.min(He,ae.count));const $e=He-Te;if($e<0||$e===1/0)return;Vt.setup(it,gt,qt,mt,Bt);let Ie,Le=Gt;if(Bt!==null&&(Ie=z.get(Bt),Le=le,Le.setIndex(Ie)),it.isMesh)gt.wireframe===!0?(ft.setLineWidth(gt.wireframeLinewidth*$()),Le.setMode(C.LINES)):Le.setMode(C.TRIANGLES);else if(it.isLine){let re=gt.linewidth;re===void 0&&(re=1),ft.setLineWidth(re*$()),it.isLineSegments?Le.setMode(C.LINES):it.isLineLoop?Le.setMode(C.LINE_LOOP):Le.setMode(C.LINE_STRIP)}else it.isPoints?Le.setMode(C.POINTS):it.isSprite&&Le.setMode(C.TRIANGLES);if(it.isBatchedMesh)if(it._multiDrawInstances!==null)xo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Le.renderMultiDrawInstances(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount,it._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))Le.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{const re=it._multiDrawStarts,Be=it._multiDrawCounts,Me=it._multiDrawCount,xn=Bt?z.get(Bt).bytesPerElement:1,ei=Ct.get(gt).currentProgram.getUniforms();for(let Oe=0;Oe<Me;Oe++)ei.setValue(C,"_gl_DrawID",Oe),Le.render(re[Oe]/xn,Be[Oe])}else if(it.isInstancedMesh)Le.renderInstances(Te,$e,it.count);else if(mt.isInstancedBufferGeometry){const re=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,Be=Math.min(mt.instanceCount,re);Le.renderInstances(Te,$e,Be)}else Le.render(Te,$e)};function Ye(w,nt,mt){w.transparent===!0&&w.side===Ca&&w.forceSinglePass===!1?(w.side=ti,w.needsUpdate=!0,pi(w,nt,mt),w.side=_r,w.needsUpdate=!0,pi(w,nt,mt),w.side=Ca):pi(w,nt,mt)}this.compile=function(w,nt,mt=null){mt===null&&(mt=w),S=Kt.get(mt),S.init(nt),N.push(S),mt.traverseVisible(function(it){it.isLight&&it.layers.test(nt.layers)&&(S.pushLight(it),it.castShadow&&S.pushShadow(it))}),w!==mt&&w.traverseVisible(function(it){it.isLight&&it.layers.test(nt.layers)&&(S.pushLight(it),it.castShadow&&S.pushShadow(it))}),S.setupLights();const gt=new Set;return w.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;const Lt=it.material;if(Lt)if(Array.isArray(Lt))for(let kt=0;kt<Lt.length;kt++){const qt=Lt[kt];Ye(qt,mt,it),gt.add(qt)}else Ye(Lt,mt,it),gt.add(Lt)}),S=N.pop(),gt},this.compileAsync=function(w,nt,mt=null){const gt=this.compile(w,nt,mt);return new Promise(it=>{function Lt(){if(gt.forEach(function(kt){Ct.get(kt).currentProgram.isReady()&&gt.delete(kt)}),gt.size===0){it(w);return}setTimeout(Lt,10)}j.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let Re=null;function nn(w){Re&&Re(w)}function vn(){sa.stop()}function On(){sa.start()}const sa=new SS;sa.setAnimationLoop(nn),typeof self<"u"&&sa.setContext(self),this.setAnimationLoop=function(w){Re=w,zt.setAnimationLoop(w),w===null?sa.stop():sa.start()},zt.addEventListener("sessionstart",vn),zt.addEventListener("sessionend",On),this.render=function(w,nt){if(nt!==void 0&&nt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),nt.parent===null&&nt.matrixWorldAutoUpdate===!0&&nt.updateMatrixWorld(),zt.enabled===!0&&zt.isPresenting===!0&&(zt.cameraAutoUpdate===!0&&zt.updateCamera(nt),nt=zt.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,nt,V),S=Kt.get(w,N.length),S.init(nt),N.push(S),rt.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),X.setFromProjectionMatrix(rt,na,nt.reversedDepth),xt=this.localClippingEnabled,Y=It.init(this.clippingPlanes,xt),M=Et.get(w,L.length),M.init(),L.push(M),zt.enabled===!0&&zt.isPresenting===!0){const Lt=A.xr.getDepthSensingMesh();Lt!==null&&Do(Lt,nt,-1/0,A.sortObjects)}Do(w,nt,0,A.sortObjects),M.finish(),A.sortObjects===!0&&M.sort(dt,At),H=zt.enabled===!1||zt.isPresenting===!1||zt.hasDepthSensing()===!1,H&&ne.addToRenderList(M,w),this.info.render.frame++,Y===!0&&It.beginShadows();const mt=S.state.shadowsArray;te.render(mt,w,nt),Y===!0&&It.endShadows(),this.info.autoReset===!0&&this.info.reset();const gt=M.opaque,it=M.transmissive;if(S.setupLights(),nt.isArrayCamera){const Lt=nt.cameras;if(it.length>0)for(let kt=0,qt=Lt.length;kt<qt;kt++){const Bt=Lt[kt];Sr(gt,it,w,Bt)}H&&ne.render(w);for(let kt=0,qt=Lt.length;kt<qt;kt++){const Bt=Lt[kt];Xl(M,w,Bt,Bt.viewport)}}else it.length>0&&Sr(gt,it,w,nt),H&&ne.render(w),Xl(M,w,nt);V!==null&&P===0&&(jt.updateMultisampleRenderTarget(V),jt.updateRenderTargetMipmap(V)),w.isScene===!0&&w.onAfterRender(A,w,nt),Vt.resetDefaultState(),D=-1,U=null,N.pop(),N.length>0?(S=N[N.length-1],Y===!0&&It.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,L.pop(),L.length>0?M=L[L.length-1]:M=null};function Do(w,nt,mt,gt){if(w.visible===!1)return;if(w.layers.test(nt.layers)){if(w.isGroup)mt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(nt);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||X.intersectsSprite(w)){gt&&k.setFromMatrixPosition(w.matrixWorld).applyMatrix4(rt);const kt=ot.update(w),qt=w.material;qt.visible&&M.push(w,kt,qt,mt,k.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||X.intersectsObject(w))){const kt=ot.update(w),qt=w.material;if(gt&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),k.copy(w.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),k.copy(kt.boundingSphere.center)),k.applyMatrix4(w.matrixWorld).applyMatrix4(rt)),Array.isArray(qt)){const Bt=kt.groups;for(let Qt=0,se=Bt.length;Qt<se;Qt++){const ae=Bt[Qt],Te=qt[ae.materialIndex];Te&&Te.visible&&M.push(w,kt,Te,mt,k.z,ae)}}else qt.visible&&M.push(w,kt,qt,mt,k.z,null)}}const Lt=w.children;for(let kt=0,qt=Lt.length;kt<qt;kt++)Do(Lt[kt],nt,mt,gt)}function Xl(w,nt,mt,gt){const it=w.opaque,Lt=w.transmissive,kt=w.transparent;S.setupLightsView(mt),Y===!0&&It.setGlobalState(A.clippingPlanes,mt),gt&&ft.viewport(B.copy(gt)),it.length>0&&oa(it,nt,mt),Lt.length>0&&oa(Lt,nt,mt),kt.length>0&&oa(kt,nt,mt),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Sr(w,nt,mt,gt){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[gt.id]===void 0&&(S.state.transmissionRenderTarget[gt.id]=new ss(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?Gl:aa,minFilter:ns,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pe.workingColorSpace}));const Lt=S.state.transmissionRenderTarget[gt.id],kt=gt.viewport||B;Lt.setSize(kt.z*A.transmissionResolutionScale,kt.w*A.transmissionResolutionScale);const qt=A.getRenderTarget(),Bt=A.getActiveCubeFace(),Qt=A.getActiveMipmapLevel();A.setRenderTarget(Lt),A.getClearColor(vt),St=A.getClearAlpha(),St<1&&A.setClearColor(16777215,.5),A.clear(),H&&ne.render(mt);const se=A.toneMapping;A.toneMapping=mr;const ae=gt.viewport;if(gt.viewport!==void 0&&(gt.viewport=void 0),S.setupLightsView(gt),Y===!0&&It.setGlobalState(A.clippingPlanes,gt),oa(w,mt,gt),jt.updateMultisampleRenderTarget(Lt),jt.updateRenderTargetMipmap(Lt),j.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let He=0,$e=nt.length;He<$e;He++){const Ie=nt[He],Le=Ie.object,re=Ie.geometry,Be=Ie.material,Me=Ie.group;if(Be.side===Ca&&Le.layers.test(gt.layers)){const xn=Be.side;Be.side=ti,Be.needsUpdate=!0,yr(Le,mt,gt,re,Be,Me),Be.side=xn,Be.needsUpdate=!0,Te=!0}}Te===!0&&(jt.updateMultisampleRenderTarget(Lt),jt.updateRenderTargetMipmap(Lt))}A.setRenderTarget(qt,Bt,Qt),A.setClearColor(vt,St),ae!==void 0&&(gt.viewport=ae),A.toneMapping=se}function oa(w,nt,mt){const gt=nt.isScene===!0?nt.overrideMaterial:null;for(let it=0,Lt=w.length;it<Lt;it++){const kt=w[it],qt=kt.object,Bt=kt.geometry,Qt=kt.group;let se=kt.material;se.allowOverride===!0&&gt!==null&&(se=gt),qt.layers.test(mt.layers)&&yr(qt,nt,mt,Bt,se,Qt)}}function yr(w,nt,mt,gt,it,Lt){w.onBeforeRender(A,nt,mt,gt,it,Lt),w.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),it.onBeforeRender(A,nt,mt,gt,w,Lt),it.transparent===!0&&it.side===Ca&&it.forceSinglePass===!1?(it.side=ti,it.needsUpdate=!0,A.renderBufferDirect(mt,nt,gt,it,w,Lt),it.side=_r,it.needsUpdate=!0,A.renderBufferDirect(mt,nt,gt,it,w,Lt),it.side=Ca):A.renderBufferDirect(mt,nt,gt,it,w,Lt),w.onAfterRender(A,nt,mt,gt,it,Lt)}function pi(w,nt,mt){nt.isScene!==!0&&(nt=W);const gt=Ct.get(w),it=S.state.lights,Lt=S.state.shadowsArray,kt=it.state.version,qt=yt.getParameters(w,it.state,Lt,nt,mt),Bt=yt.getProgramCacheKey(qt);let Qt=gt.programs;gt.environment=w.isMeshStandardMaterial?nt.environment:null,gt.fog=nt.fog,gt.envMap=(w.isMeshStandardMaterial?de:oe).get(w.envMap||gt.environment),gt.envMapRotation=gt.environment!==null&&w.envMap===null?nt.environmentRotation:w.envMapRotation,Qt===void 0&&(w.addEventListener("dispose",wt),Qt=new Map,gt.programs=Qt);let se=Qt.get(Bt);if(se!==void 0){if(gt.currentProgram===se&&gt.lightsStateVersion===kt)return Na(w,qt),se}else qt.uniforms=yt.getUniforms(w),w.onBeforeCompile(qt,A),se=yt.acquireProgram(qt,Bt),Qt.set(Bt,se),gt.uniforms=qt.uniforms;const ae=gt.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ae.clippingPlanes=It.uniform),Na(w,qt),gt.needsLights=Yl(w),gt.lightsStateVersion=kt,gt.needsLights&&(ae.ambientLightColor.value=it.state.ambient,ae.lightProbe.value=it.state.probe,ae.directionalLights.value=it.state.directional,ae.directionalLightShadows.value=it.state.directionalShadow,ae.spotLights.value=it.state.spot,ae.spotLightShadows.value=it.state.spotShadow,ae.rectAreaLights.value=it.state.rectArea,ae.ltc_1.value=it.state.rectAreaLTC1,ae.ltc_2.value=it.state.rectAreaLTC2,ae.pointLights.value=it.state.point,ae.pointLightShadows.value=it.state.pointShadow,ae.hemisphereLights.value=it.state.hemi,ae.directionalShadowMap.value=it.state.directionalShadowMap,ae.directionalShadowMatrix.value=it.state.directionalShadowMatrix,ae.spotShadowMap.value=it.state.spotShadowMap,ae.spotLightMatrix.value=it.state.spotLightMatrix,ae.spotLightMap.value=it.state.spotLightMap,ae.pointShadowMap.value=it.state.pointShadowMap,ae.pointShadowMatrix.value=it.state.pointShadowMatrix),gt.currentProgram=se,gt.uniformsList=null,se}function Mr(w){if(w.uniformsList===null){const nt=w.currentProgram.getUniforms();w.uniformsList=jc.seqWithValue(nt.seq,w.uniforms)}return w.uniformsList}function Na(w,nt){const mt=Ct.get(w);mt.outputColorSpace=nt.outputColorSpace,mt.batching=nt.batching,mt.batchingColor=nt.batchingColor,mt.instancing=nt.instancing,mt.instancingColor=nt.instancingColor,mt.instancingMorph=nt.instancingMorph,mt.skinning=nt.skinning,mt.morphTargets=nt.morphTargets,mt.morphNormals=nt.morphNormals,mt.morphColors=nt.morphColors,mt.morphTargetsCount=nt.morphTargetsCount,mt.numClippingPlanes=nt.numClippingPlanes,mt.numIntersection=nt.numClipIntersection,mt.vertexAlphas=nt.vertexAlphas,mt.vertexTangents=nt.vertexTangents,mt.toneMapping=nt.toneMapping}function ql(w,nt,mt,gt,it){nt.isScene!==!0&&(nt=W),jt.resetTextureUnits();const Lt=nt.fog,kt=gt.isMeshStandardMaterial?nt.environment:null,qt=V===null?A.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:To,Bt=(gt.isMeshStandardMaterial?de:oe).get(gt.envMap||kt),Qt=gt.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,se=!!mt.attributes.tangent&&(!!gt.normalMap||gt.anisotropy>0),ae=!!mt.morphAttributes.position,Te=!!mt.morphAttributes.normal,He=!!mt.morphAttributes.color;let $e=mr;gt.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&($e=A.toneMapping);const Ie=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,Le=Ie!==void 0?Ie.length:0,re=Ct.get(gt),Be=S.state.lights;if(Y===!0&&(xt===!0||w!==U)){const sn=w===U&&gt.id===D;It.setState(gt,w,sn)}let Me=!1;gt.version===re.__version?(re.needsLights&&re.lightsStateVersion!==Be.state.version||re.outputColorSpace!==qt||it.isBatchedMesh&&re.batching===!1||!it.isBatchedMesh&&re.batching===!0||it.isBatchedMesh&&re.batchingColor===!0&&it.colorTexture===null||it.isBatchedMesh&&re.batchingColor===!1&&it.colorTexture!==null||it.isInstancedMesh&&re.instancing===!1||!it.isInstancedMesh&&re.instancing===!0||it.isSkinnedMesh&&re.skinning===!1||!it.isSkinnedMesh&&re.skinning===!0||it.isInstancedMesh&&re.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&re.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&re.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&re.instancingMorph===!1&&it.morphTexture!==null||re.envMap!==Bt||gt.fog===!0&&re.fog!==Lt||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==It.numPlanes||re.numIntersection!==It.numIntersection)||re.vertexAlphas!==Qt||re.vertexTangents!==se||re.morphTargets!==ae||re.morphNormals!==Te||re.morphColors!==He||re.toneMapping!==$e||re.morphTargetsCount!==Le)&&(Me=!0):(Me=!0,re.__version=gt.version);let xn=re.currentProgram;Me===!0&&(xn=pi(gt,nt,it));let ei=!1,Oe=!1,La=!1;const Ke=xn.getUniforms(),Gn=re.uniforms;if(ft.useProgram(xn.program)&&(ei=!0,Oe=!0,La=!0),gt.id!==D&&(D=gt.id,Oe=!0),ei||U!==w){ft.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ke.setValue(C,"projectionMatrix",w.projectionMatrix),Ke.setValue(C,"viewMatrix",w.matrixWorldInverse);const zn=Ke.map.cameraPosition;zn!==void 0&&zn.setValue(C,I.setFromMatrixPosition(w.matrixWorld)),Rt.logarithmicDepthBuffer&&Ke.setValue(C,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(gt.isMeshPhongMaterial||gt.isMeshToonMaterial||gt.isMeshLambertMaterial||gt.isMeshBasicMaterial||gt.isMeshStandardMaterial||gt.isShaderMaterial)&&Ke.setValue(C,"isOrthographic",w.isOrthographicCamera===!0),U!==w&&(U=w,Oe=!0,La=!0)}if(it.isSkinnedMesh){Ke.setOptional(C,it,"bindMatrix"),Ke.setOptional(C,it,"bindMatrixInverse");const sn=it.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Ke.setValue(C,"boneTexture",sn.boneTexture,jt))}it.isBatchedMesh&&(Ke.setOptional(C,it,"batchingTexture"),Ke.setValue(C,"batchingTexture",it._matricesTexture,jt),Ke.setOptional(C,it,"batchingIdTexture"),Ke.setValue(C,"batchingIdTexture",it._indirectTexture,jt),Ke.setOptional(C,it,"batchingColorTexture"),it._colorsTexture!==null&&Ke.setValue(C,"batchingColorTexture",it._colorsTexture,jt));const fn=mt.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&Ot.update(it,mt,xn),(Oe||re.receiveShadow!==it.receiveShadow)&&(re.receiveShadow=it.receiveShadow,Ke.setValue(C,"receiveShadow",it.receiveShadow)),gt.isMeshGouraudMaterial&&gt.envMap!==null&&(Gn.envMap.value=Bt,Gn.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),gt.isMeshStandardMaterial&&gt.envMap===null&&nt.environment!==null&&(Gn.envMapIntensity.value=nt.environmentIntensity),Oe&&(Ke.setValue(C,"toneMappingExposure",A.toneMappingExposure),re.needsLights&&rf(Gn,La),Lt&&gt.fog===!0&&Ut.refreshFogUniforms(Gn,Lt),Ut.refreshMaterialUniforms(Gn,gt,q,ct,S.state.transmissionRenderTarget[w.id]),jc.upload(C,Mr(re),Gn,jt)),gt.isShaderMaterial&&gt.uniformsNeedUpdate===!0&&(jc.upload(C,Mr(re),Gn,jt),gt.uniformsNeedUpdate=!1),gt.isSpriteMaterial&&Ke.setValue(C,"center",it.center),Ke.setValue(C,"modelViewMatrix",it.modelViewMatrix),Ke.setValue(C,"normalMatrix",it.normalMatrix),Ke.setValue(C,"modelMatrix",it.matrixWorld),gt.isShaderMaterial||gt.isRawShaderMaterial){const sn=gt.uniformsGroups;for(let zn=0,us=sn.length;zn<us;zn++){const Gi=sn[zn];me.update(Gi,xn),me.bind(Gi,xn)}}return xn}function rf(w,nt){w.ambientLightColor.needsUpdate=nt,w.lightProbe.needsUpdate=nt,w.directionalLights.needsUpdate=nt,w.directionalLightShadows.needsUpdate=nt,w.pointLights.needsUpdate=nt,w.pointLightShadows.needsUpdate=nt,w.spotLights.needsUpdate=nt,w.spotLightShadows.needsUpdate=nt,w.rectAreaLights.needsUpdate=nt,w.hemisphereLights.needsUpdate=nt}function Yl(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(w,nt,mt){const gt=Ct.get(w);gt.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,gt.__autoAllocateDepthBuffer===!1&&(gt.__useRenderToTexture=!1),Ct.get(w.texture).__webglTexture=nt,Ct.get(w.depthTexture).__webglTexture=gt.__autoAllocateDepthBuffer?void 0:mt,gt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,nt){const mt=Ct.get(w);mt.__webglFramebuffer=nt,mt.__useDefaultFramebuffer=nt===void 0};const Uo=C.createFramebuffer();this.setRenderTarget=function(w,nt=0,mt=0){V=w,G=nt,P=mt;let gt=!0,it=null,Lt=!1,kt=!1;if(w){const Bt=Ct.get(w);if(Bt.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(C.FRAMEBUFFER,null),gt=!1;else if(Bt.__webglFramebuffer===void 0)jt.setupRenderTarget(w);else if(Bt.__hasExternalTextures)jt.rebindTextures(w,Ct.get(w.texture).__webglTexture,Ct.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const ae=w.depthTexture;if(Bt.__boundDepthTexture!==ae){if(ae!==null&&Ct.has(ae)&&(w.width!==ae.image.width||w.height!==ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(w)}}const Qt=w.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(kt=!0);const se=Ct.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(se[nt])?it=se[nt][mt]:it=se[nt],Lt=!0):w.samples>0&&jt.useMultisampledRTT(w)===!1?it=Ct.get(w).__webglMultisampledFramebuffer:Array.isArray(se)?it=se[mt]:it=se,B.copy(w.viewport),ut.copy(w.scissor),pt=w.scissorTest}else B.copy(Pt).multiplyScalar(q).floor(),ut.copy(Yt).multiplyScalar(q).floor(),pt=ue;if(mt!==0&&(it=Uo),ft.bindFramebuffer(C.FRAMEBUFFER,it)&&gt&&ft.drawBuffers(w,it),ft.viewport(B),ft.scissor(ut),ft.setScissorTest(pt),Lt){const Bt=Ct.get(w.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Bt.__webglTexture,mt)}else if(kt){const Bt=nt;for(let Qt=0;Qt<w.textures.length;Qt++){const se=Ct.get(w.textures[Qt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Qt,se.__webglTexture,mt,Bt)}}else if(w!==null&&mt!==0){const Bt=Ct.get(w.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Bt.__webglTexture,mt)}D=-1},this.readRenderTargetPixels=function(w,nt,mt,gt,it,Lt,kt,qt=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Ct.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&kt!==void 0&&(Bt=Bt[kt]),Bt){ft.bindFramebuffer(C.FRAMEBUFFER,Bt);try{const Qt=w.textures[qt],se=Qt.format,ae=Qt.type;if(!Rt.textureFormatReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}nt>=0&&nt<=w.width-gt&&mt>=0&&mt<=w.height-it&&(w.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+qt),C.readPixels(nt,mt,gt,it,ee.convert(se),ee.convert(ae),Lt))}finally{const Qt=V!==null?Ct.get(V).__webglFramebuffer:null;ft.bindFramebuffer(C.FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(w,nt,mt,gt,it,Lt,kt,qt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Ct.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&kt!==void 0&&(Bt=Bt[kt]),Bt)if(nt>=0&&nt<=w.width-gt&&mt>=0&&mt<=w.height-it){ft.bindFramebuffer(C.FRAMEBUFFER,Bt);const Qt=w.textures[qt],se=Qt.format,ae=Qt.type;if(!Rt.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Te=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Te),C.bufferData(C.PIXEL_PACK_BUFFER,Lt.byteLength,C.STREAM_READ),w.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+qt),C.readPixels(nt,mt,gt,it,ee.convert(se),ee.convert(ae),0);const He=V!==null?Ct.get(V).__webglFramebuffer:null;ft.bindFramebuffer(C.FRAMEBUFFER,He);const $e=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await zE(C,$e,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Te),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Lt),C.deleteBuffer(Te),C.deleteSync($e),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,nt=null,mt=0){const gt=Math.pow(2,-mt),it=Math.floor(w.image.width*gt),Lt=Math.floor(w.image.height*gt),kt=nt!==null?nt.x:0,qt=nt!==null?nt.y:0;jt.setTexture2D(w,0),C.copyTexSubImage2D(C.TEXTURE_2D,mt,0,0,kt,qt,it,Lt),ft.unbindTexture()};const Er=C.createFramebuffer(),sf=C.createFramebuffer();this.copyTextureToTexture=function(w,nt,mt=null,gt=null,it=0,Lt=null){Lt===null&&(it!==0?(xo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Lt=it,it=0):Lt=0);let kt,qt,Bt,Qt,se,ae,Te,He,$e;const Ie=w.isCompressedTexture?w.mipmaps[Lt]:w.image;if(mt!==null)kt=mt.max.x-mt.min.x,qt=mt.max.y-mt.min.y,Bt=mt.isBox3?mt.max.z-mt.min.z:1,Qt=mt.min.x,se=mt.min.y,ae=mt.isBox3?mt.min.z:0;else{const fn=Math.pow(2,-it);kt=Math.floor(Ie.width*fn),qt=Math.floor(Ie.height*fn),w.isDataArrayTexture?Bt=Ie.depth:w.isData3DTexture?Bt=Math.floor(Ie.depth*fn):Bt=1,Qt=0,se=0,ae=0}gt!==null?(Te=gt.x,He=gt.y,$e=gt.z):(Te=0,He=0,$e=0);const Le=ee.convert(nt.format),re=ee.convert(nt.type);let Be;nt.isData3DTexture?(jt.setTexture3D(nt,0),Be=C.TEXTURE_3D):nt.isDataArrayTexture||nt.isCompressedArrayTexture?(jt.setTexture2DArray(nt,0),Be=C.TEXTURE_2D_ARRAY):(jt.setTexture2D(nt,0),Be=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,nt.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,nt.unpackAlignment);const Me=C.getParameter(C.UNPACK_ROW_LENGTH),xn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),ei=C.getParameter(C.UNPACK_SKIP_PIXELS),Oe=C.getParameter(C.UNPACK_SKIP_ROWS),La=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Ie.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ie.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Qt),C.pixelStorei(C.UNPACK_SKIP_ROWS,se),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ae);const Ke=w.isDataArrayTexture||w.isData3DTexture,Gn=nt.isDataArrayTexture||nt.isData3DTexture;if(w.isDepthTexture){const fn=Ct.get(w),sn=Ct.get(nt),zn=Ct.get(fn.__renderTarget),us=Ct.get(sn.__renderTarget);ft.bindFramebuffer(C.READ_FRAMEBUFFER,zn.__webglFramebuffer),ft.bindFramebuffer(C.DRAW_FRAMEBUFFER,us.__webglFramebuffer);for(let Gi=0;Gi<Bt;Gi++)Ke&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ct.get(w).__webglTexture,it,ae+Gi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ct.get(nt).__webglTexture,Lt,$e+Gi)),C.blitFramebuffer(Qt,se,kt,qt,Te,He,kt,qt,C.DEPTH_BUFFER_BIT,C.NEAREST);ft.bindFramebuffer(C.READ_FRAMEBUFFER,null),ft.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(it!==0||w.isRenderTargetTexture||Ct.has(w)){const fn=Ct.get(w),sn=Ct.get(nt);ft.bindFramebuffer(C.READ_FRAMEBUFFER,Er),ft.bindFramebuffer(C.DRAW_FRAMEBUFFER,sf);for(let zn=0;zn<Bt;zn++)Ke?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,fn.__webglTexture,it,ae+zn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,fn.__webglTexture,it),Gn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,sn.__webglTexture,Lt,$e+zn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,sn.__webglTexture,Lt),it!==0?C.blitFramebuffer(Qt,se,kt,qt,Te,He,kt,qt,C.COLOR_BUFFER_BIT,C.NEAREST):Gn?C.copyTexSubImage3D(Be,Lt,Te,He,$e+zn,Qt,se,kt,qt):C.copyTexSubImage2D(Be,Lt,Te,He,Qt,se,kt,qt);ft.bindFramebuffer(C.READ_FRAMEBUFFER,null),ft.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Gn?w.isDataTexture||w.isData3DTexture?C.texSubImage3D(Be,Lt,Te,He,$e,kt,qt,Bt,Le,re,Ie.data):nt.isCompressedArrayTexture?C.compressedTexSubImage3D(Be,Lt,Te,He,$e,kt,qt,Bt,Le,Ie.data):C.texSubImage3D(Be,Lt,Te,He,$e,kt,qt,Bt,Le,re,Ie):w.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Lt,Te,He,kt,qt,Le,re,Ie.data):w.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Lt,Te,He,Ie.width,Ie.height,Le,Ie.data):C.texSubImage2D(C.TEXTURE_2D,Lt,Te,He,kt,qt,Le,re,Ie);C.pixelStorei(C.UNPACK_ROW_LENGTH,Me),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,xn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ei),C.pixelStorei(C.UNPACK_SKIP_ROWS,Oe),C.pixelStorei(C.UNPACK_SKIP_IMAGES,La),Lt===0&&nt.generateMipmaps&&C.generateMipmap(Be),ft.unbindTexture()},this.copyTextureToTexture3D=function(w,nt,mt=null,gt=null,it=0){return xo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,nt,mt,gt,it)},this.initRenderTarget=function(w){Ct.get(w).__webglFramebuffer===void 0&&jt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?jt.setTextureCube(w,0):w.isData3DTexture?jt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?jt.setTexture2DArray(w,0):jt.setTexture2D(w,0),ft.unbindTexture()},this.resetState=function(){G=0,P=0,V=null,ft.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return na}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Pe._getDrawingBufferColorSpace(e),i.unpackColorSpace=Pe._getUnpackColorSpace()}}const AS=(o,e,i)=>Math.max(e,Math.min(i,o)),kx=o=>(o=AS(o,0,1),o*o*(3-2*o));function o3(o,e,i=!0){const r=Math.floor(o.d/ge),l=gr(o.seed,r),c=gr(o.seed,o.target),h=o.target*ge+c.fork-o.d,d=o.d-r*ge,p=AS((1-e)*1.1,0,.67),g=l&&o.lastPass>=r&&h>Math.max(10,o.speed*.95)?kx((d-l.check)/3)*kx((h-Math.max(10,o.speed*.95))/5):0,_=i?g:0,m=(l==null?void 0:l.stage.theme)??0,x=r%2===0?1:-1,y=wa(o),T={x:y*.22,y:18+p*10,z:17+p*7,lookX:y*.12,lookZ:-11-p*3,fov:55+p*9},R=m===0||m===2;return{x:T.x+_*x*(R?9:5),y:T.y-_*(R?4:6),z:T.z+_*1.5,lookX:T.lookX,lookY:_*.8,lookZ:T.lookZ+_*3,fov:T.fov-_*3,scenic:_,overview:h<Math.max(10,o.speed*.95)}}const Zc=[{sky:"#a9c9b0",fog:"#a9c9b0",earth:"#70956b",edge:"#506f54",grass:"#87ad6a",tree:["#426c49","#548557","#6f9d5c"],rock:"#8b9b87",water:"#608f8a"},{sky:"#d5c3a4",fog:"#d5c3a4",earth:"#a99c82",edge:"#827e70",grass:"#c5ac77",tree:["#756a54","#9b7950","#b29262"],rock:"#8e8274",water:"#909589"},{sky:"#b8d7e5",fog:"#b8d7e5",earth:"#e5eff0",edge:"#a3c0cc",grass:"#f5f7ed",tree:["#527e87","#668b91","#94b6b5"],rock:"#9db5c3",water:"#7cabbb"},{sky:"#27354f",fog:"#27354f",earth:"#434c60",edge:"#33384c",grass:"#52627a",tree:["#59738a","#4f6179","#766481"],rock:"#54617c",water:"#344d68"}],bi=(o,e=0,i=0)=>{const r=Math.sin(o*127.13+e*311.77+i*74.21)*43758.5453;return r-Math.floor(r)},l3=o=>new Ue(o),xr={box:new ls(1,1,1),cone:new xm(1,1,6),cylinder:new Hl(1,1,1,10),rock:new ym(1,0),sphere:new Mm(1,10,8),wheel:new Hl(1,1,1,12)},mp=new Map;function Fi(o,e=!1){const i=o+":"+e;return mp.has(i)||mp.set(i,e?new is({color:o}):new gT({color:o,roughness:.86,metalness:0})),mp.get(i)}function wo(o,e,i,r,l,c,h=1,d=1,p=1,g=0){const _=new Fn(e,i);return _.position.set(r,l,c),_.scale.set(h,d,p),_.rotation.y=g,o.add(_),_}const fe=(o,e,i,r,l,c,h,d,p=0,g=!1)=>wo(o,xr.box,Fi(e,g),i,r,l,c,h,d,p),gp=(o,e,i,r,l,c,h,d=c)=>wo(o,xr.cone,Fi(e),i,r,l,c,h,d),as=(o,e,i,r,l,c,h,d=c)=>wo(o,xr.cylinder,Fi(e),i,r,l,c,h,d),_p=(o,e,i,r,l,c,h,d=c)=>wo(o,xr.rock,Fi(e),i,r,l,c,h,d,bi(i,l)*6);function Tm({body:o="#edac41",roof:e="#334a43",small:i=!1}={}){const r=new ia;fe(r,"#293638",0,.38,0,1.65,.34,2.88),fe(r,o,0,.91,-.2,1.52,.88,2.18),fe(r,e,0,1.78,.53,1.64,.24,1.22),fe(r,o,0,1.32,.53,1.49,.84,1.05),fe(r,"#719eaa",0,1.43,-.02,1.16,.5,.06,0,!0);for(const l of[-1,1]){fe(r,"#719eaa",l*.753,1.44,.54,.04,.47,.6,0,!0),fe(r,"#f4d58d",l*.78,.92,-.2,.035,.12,2.16);for(const c of[-.93,.92]){const h=as(r,"#263037",l*.78,.36,c,.33,.24);h.rotation.z=Math.PI/2;const d=as(r,"#a49777",l*.92,.36,c,.16,.07);d.rotation.z=Math.PI/2}fe(r,"#fdf2bd",l*.49,.83,-1.32,.28,.27,.075,0,!0),fe(r,"#542b28",l*.5,.66,1.28,.22,.21,.05)}fe(r,"#a25b2a",0,.47,-1.39,1.68,.26,.27),fe(r,"#33413d",0,.91,-1.31,.68,.32,.08);for(let l=0;l<4;l++)fe(r,"#7c998e",0,.81+l*.06,-1.36,.59,.023,.03);return as(r,e,0,1.55,-.79,.19,.48),as(r,e,0,1.82,-.79,.27,.11),i&&r.scale.setScalar(.88),r}function u3(){const o=new ia;fe(o,"#29433e",0,.47,0,1.48,.36,2.42),fe(o,"#a77942",0,.91,0,1.46,.76,2.26),fe(o,"#dcb16a",0,1.34,0,1.55,.14,2.36);for(const e of[-1,1]){for(let i=0;i<5;i++)fe(o,"#795832",e*.74,1.01,-.88+i*.44,.075,.65,.09);for(const i of[-.8,.8]){let r=as(o,"#283438",e*.77,.33,i,.28,.22);r.rotation.z=Math.PI/2}}return o}function Hc(o,e,i,r,l,c){const h=[],d=[];for(let _=0;_<e.length;_++){const m=e[_],x=e[Math.max(0,_-1)],y=e[Math.min(e.length-1,_+1)],T=y.x-x.x,R=y.z-x.z,M=Math.hypot(T,R)||1,S=-R/M,L=T/M;if(h.push(m.x+S*i*.5,r,m.z+L*i*.5,m.x-S*i*.5,r,m.z-L*i*.5),_){const N=_*2;d.push(N-2,N,N-1,N-1,N,N+1)}}const p=new di;p.setAttribute("position",new _n(h,3)),p.setIndex(d),p.computeVertexNormals(),c.push(p);const g=new Fn(p,l);return o.add(g),g}function Gc(o,e,i,r,l=0){const c=Math.max(2,Math.ceil((r-i)*3));return Array.from({length:c+1},(h,d)=>{const p=i+(r-i)*d/c;return{x:o?rn(p,e,o)+l:l,z:-p}})}function c3(o,e,i){const r=e?[[0,0,e.fork],[1,e.fork,24.6],[-1,e.fork,24.6],[0,24.6,ge]]:[[0,0,ge]],l=[];for(const[p,g,_]of r){const m=Gc(e,p,g,_);Hc(o,m,2.48,.055,Fi("#676957"),i);for(const x of[-.68,.68])Hc(o,Gc(e,p,g,_,x),.13,.255,Fi("#c9d1cd"),i),Hc(o,Gc(e,p,g,_,x),.19,.17,Fi("#444e4c"),i);for(let x=g+.35;x<_;x+=.72){const y=e?rn(x,p,e):0,T=e?(rn(x+.05,p,e)-rn(x-.05,p,e))/.1:0;l.push({x:y,z:-x,angle:-Math.atan(T)})}}const c=new gS(xr.box,Fi("#8c6846"),l.length),h=new yn;l.forEach((p,g)=>{h.position.set(p.x,.115,p.z),h.rotation.y=p.angle,h.scale.set(1.92,.14,.23),h.updateMatrix(),c.setMatrixAt(g,h.matrix)}),o.add(c);const d={};if(e)for(const p of[-1,1]){let g=Hc(o,Gc(e,p,e.fork+.12,24.3),.49,.286,Fi("#ffe17a",!0),i);g.visible=!1,d[p]=g}return d}function f3(o,e,i,r){const l=e==="blocked"?"#ff6654":e==="timed"?"#ffcd64":"#7cf2a0",c=new ia;c.position.set(i,0,r),o.add(c),fe(c,"#2e3e39",0,.16,0,.74,.32,.74),as(c,"#3e5050",0,1.05,0,.105,1.88),fe(c,"#253637",0,2.04,0,.78,.96,.48);const h=wo(c,xr.sphere,Fi(l,!0),0,2.13,.25,.28,.28,.145);return fe(c,l,0,1.75,.25,.48,.1,.065,0,!0),fe(c,l,0,2.53,0,.69,.09,.44,0,!0),h}function h3(o,e,i){const r=(i==null?void 0:i.stage.theme)??0,l=Zc[r],c=r===2||r===0&&e>=4&&e%5===4;if(fe(o,l.earth,0,-.54,-13,c?20:72,1,ge+.1),c){fe(o,l.water,0,-5.1,-13,72,.3,ge+.1);for(const h of[-3,-13,-23])fe(o,l.rock,-6,-2.6,h,2.2,4,2.8),fe(o,l.rock,6,-2.6,h,2.2,4,2.8);for(const h of[-1,1]){fe(o,"#9fafa6",h*9.55,.1,-13,.25,.75,ge);for(let d=0;d<8;d++)fe(o,"#c2c9bb",h*9.55,.65,-1.5-d*3.3,.25,.45,.25)}}for(const h of[-1,1])for(let d=0;d<8;d++){const p=-1-d*3.25+bi(e,h,d)*1.2,g=h*(12+bi(e,d,h)*17),_=2.3+bi(e,d,8)*4;if(r===1){const m=["#a36047","#497c76","#b69b61","#7e8583"][Math.floor(bi(e,d,h+9)*4)];fe(o,m,g,.68,p,3.9,1.4,2.3);for(let x=0;x<4;x++)fe(o,"#43534e",g-1.55+x*.97,.68,p+1.17,.065,1.2,.07);d%3===0&&fe(o,"#c9b189",g,1.55,p,3.5,.65,2.1),d===3&&(fe(o,"#516064",h*28,3,p,6,6,9),fe(o,"#b9a970",h*28,6.1,p,6.8,.3,9.6))}else if(r===3){const m=l.tree[Math.floor(bi(e,d,h+2)*3)];fe(o,m,g,_/2,p,3.8,_,3),fe(o,"#293a50",g,_+.08,p,4.1,.18,3.3);const x=d%2?"#f1a0ce":"#79e1d9";for(let y=1;y<_;y+=1.1)fe(o,x,g,y,p+1.52,2.5,.15,.045,0,!0);d%3===0&&fe(o,x,g,_+.35,p,2.2,.52,.1,0,!0)}else if(c)_p(o,l.rock,g,-1.8,p,4.8,_*1.1,4.4),d%2===0&&(gp(o,l.tree[1],g,_*.8-1.4,p,1.55,3.6),gp(o,l.tree[0],g,_*.8+.1,p,1.1,2.4));else{as(o,"#82694e",g,.45,p,.19,.9);for(let m=0;m<3;m++){const x=_*(.38-m*.08);gp(o,l.tree[m],g,.85+_*(.26+m*.23),p,x,_*.68)}d%3===0&&_p(o,l.rock,h*(10+bi(e,d,3)*2),.08,p,.85,.6,1.2)}}if(e>=0&&e%4===2&&(r===1||r===3)){for(const h of[-1,1])fe(o,l.edge,h*9.1,2.25,-23.8,1.1,4.5,1.3),fe(o,l.rock,h*9.1,4.52,-23.8,1.4,.3,1.5);fe(o,l.edge,0,4.68,-23.8,19.3,.42,.65);for(let h=0;h<10;h++)fe(o,r===3?"#96e6d7":"#ecd19b",-8.6+h*1.9,4.72,-23.42,.65,.14,.08,0,!0)}for(const h of[-1,1]){_p(o,l.edge,h*35,1,-14,12,7+bi(e,h,17)*9,10);for(const d of[-3,-21])fe(o,"#c9b99b",h*9.5,.49,d,.16,.98,.16),fe(o,"#394e46",h*9.5,.97,d,.32,.14,.32)}}function d3(o,e){if(!e.hazard)return;const i=rn(e.check,e.hazard,e),r=-e.check;if(e.kind==="stalled"){const l=Tm({body:"#ac574a"});l.position.set(i,0,r),l.rotation.y=Math.PI,o.add(l)}else if(e.kind==="crate")for(const l of[-1,1])fe(o,"#9f6b3e",i+l*.42,.51,r,.77,1,1.15),fe(o,"#d49f60",i+l*.42,1.02,r,.82,.1,1.2);else{fe(o,"#423839",i,.3,r,2.1,.59,1);for(let l=0;l<5;l++)fe(o,l%2?"#d7b65c":"#b65345",i-.8+l*.4,.64,r,.36,.16,.8)}fe(o,"#ee6250",i,.88,r+1.11,2.25,.16,.22,0,!0)}function p3(){const o=document.createElement("canvas");o.width=128,o.height=128;const e=new mT(o);e.colorSpace=$n;const i=new pS({map:e,transparent:!0,depthTest:!1}),r=new uT(i);r.scale.set(2.65,2.65,1),r.renderOrder=10;let l=-1;function c(h){const d=Math.round(h*90);if(d===l)return;l=d;const p=o.getContext("2d");p.clearRect(0,0,128,128),p.fillStyle="#273a39",p.beginPath(),p.arc(64,64,58,0,Math.PI*2),p.fill(),p.lineWidth=12;for(let _=0;_<60;_++){let m=_*Math.PI*2/60-Math.PI/2;p.strokeStyle=Math.abs(3.75*Math.cos((_+.5)*Math.PI*2/60))<=1.9?"#f77261":"#8cf09c",p.beginPath(),p.arc(64,64,45,m,m+Math.PI*2/60+.015),p.stroke()}const g=h*Math.PI*2-Math.PI/2;p.strokeStyle="#fff4cf",p.lineWidth=5,p.beginPath(),p.moveTo(64,64),p.lineTo(64+Math.cos(g)*34,64+Math.sin(g)*34),p.stroke(),p.fillStyle="#ffd16a",p.font="bold 19px Arial",p.textAlign="center",p.fillText("+4",64,90),e.needsUpdate=!0}return{sprite:r,update:c,dispose(){i.dispose(),e.dispose()}}}function m3(o){const e=new Map;for(const i of o.children){if(!i.isMesh||i.isInstancedMesh||!Object.values(xr).includes(i.geometry))continue;const r=i.geometry.uuid+i.material.uuid;e.has(r)||e.set(r,[]),e.get(r).push(i)}for(const i of e.values()){if(i.length<2)continue;const r=new gS(i[0].geometry,i[0].material,i.length);i.forEach((l,c)=>{l.updateMatrix(),r.setMatrixAt(c,l.matrix),o.remove(l)}),o.add(r)}}function g3(o,e){const i=gr(e,o),r=new ia,l=[],c=[];h3(r,o,i);const h=c3(r,i,l);let d=null,p=null,g=null;if(i){for(const _ of[-1,1]){const m=i.fork+(i.check-i.fork)*.55,x=rn(m,_,i);f3(r,i.risk===_?"timed":i.hazard===_?"blocked":"clear",x+_*1.48,-m)}if(d3(r,i),i.risk){const _=rn(i.check,i.risk,i),m=-i.check;for(const x of[-.65,.65])fe(r,"#a3b4af",_,.22,m+x,8.8,.14,.13);for(let x=0;x<10;x++)fe(r,"#866b4e",_-4+x*.89,.12,m,.2,.11,1.9);d=Tm({body:"#d99350",small:!0}),d.rotation.y=Math.PI/2,d.position.set(_,0,m),r.add(d),p=p3(),p.sprite.position.set(_+i.risk*1.9,3.7,m+.3),r.add(p.sprite),c.push(p)}if(i.cargo){g=new ia,g.position.set(rn(i.check,i.cargo,i),1.35,-i.check),r.add(g);const _=wo(g,xr.rock,Fi("#f9d06f",!0),0,0,0,.6,.65,.6);_.rotation.z=.5}}return m3(r),{group:r,p:i,highlights:h,crossingTrain:d,forecast:p,cargo:g,dispose(){r.traverse(_=>{_.isInstancedMesh&&_.dispose()});for(const _ of l)_.dispose();for(const _ of c)_.dispose()}}}function _3(o,{cinematic:e=()=>!0,onFallback:i}={}){const r=document.createElement("canvas");r.className="world-canvas",r.setAttribute("aria-hidden","true");let l;try{l=new s3({canvas:r,antialias:!0,powerPreference:"high-performance",alpha:!1})}catch(q){throw r.remove(),q}o.before(r),l.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6)),l.outputColorSpace=$n,l.toneMapping=jx,l.toneMappingExposure=1.17;const c=new oT,h=new Ai(58,1,.2,166);c.background=l3(Zc[0].sky),c.fog=new gm(Zc[0].fog,40,114);const d=new xT("#fff2dc","#4d6e75",2.1),p=new MT("#fff0cc",2.45);p.position.set(-15,28,16),c.add(d,p);const g=Tm(),_=u3();c.add(g,_);const m=new is({color:"#20352b",transparent:!0,opacity:.2,depthWrite:!1}),x=new vm(1,24),y=[new Fn(x,m),new Fn(x,m)];for(const q of y)q.rotation.x=-Math.PI/2,q.scale.set(1.25,1.9,1),c.add(q);const T=new Map;let R=null,M=1,S=!0,L=!1;const N=new st,A=new Ue,O=new st,G=new ia;c.add(G);const P=[],V=new ls(.15,.15,.15),D=[new is({color:"#ffd66e"}),new is({color:"#f8f4c1"}),new is({color:"#ff7257"})],U=window.matchMedia("(prefers-reduced-motion: reduce)");function B(){const q=o.clientWidth,dt=o.clientHeight;q<1||dt<1||(M=q/dt,h.aspect=M,h.updateProjectionMatrix(),l.setSize(q,dt,!1))}const ut=new ResizeObserver(B);ut.observe(o),B();function pt(){for(const q of T.values())c.remove(q.group),q.dispose();T.clear()}function vt(){pt(),R=null,S=!0;for(const q of P)G.remove(q.mesh);P.length=0}function St(q,dt,At,Pt){if(L)return;R!==q.seed&&(pt(),R=q.seed,S=!0);const Yt=Math.floor(q.d/ge);for(let rt=Yt-1;rt<=Yt+4;rt++)if(!T.has(rt)){const I=g3(rt,R);T.set(rt,I),c.add(I.group)}for(const[rt,I]of T){if(rt<Yt-1||rt>Yt+4){c.remove(I.group),I.dispose(),T.delete(rt);continue}if(I.group.position.z=q.d-rt*ge,I.p){const k=rt===q.target?q.selection:rt===Yt?q.locks[rt]:0;for(const W of[-1,1])I.highlights[W].visible=k===W;if(I.crossingTrain){const{position:W}=_o(I.p,q.time);I.crossingTrain.position.x=rn(I.p.check,I.p.risk,I.p)+W;const H=Math.max(0,rt*ge+I.p.check-q.d)/q.speed;I.forecast.update(_o(I.p,q.time+H).phase),I.forecast.sprite.visible=rt===q.target||rt===Yt&&q.lastPass<rt}I.cargo&&(I.cargo.visible=q.lastPass<rt,I.cargo.rotation.y=At*1.5,I.cargo.position.y=1.4+Math.sin(At*3)*.13)}}function ue(rt,I,k){const W=wa(q,I),H=Math.atan2(wa(q,I+.12)-wa(q,I-.12),.24);rt.position.set(W,.22,q.d-I),rt.rotation.y=-H,k.position.set(W,.08,q.d-I),k.rotation.z=H}ue(g,q.d,y[0]),ue(_,q.d-3.3,y[1]);const X=o3(q,M,e()&&!U.matches),Y=S?1:1-Math.exp(-Math.max(0,Pt)*5);O.set(X.x,X.y,X.z),h.position.lerp(O,Y),O.set(X.lookX,X.lookY,X.lookZ),N.lerp(O,Y),h.lookAt(N),h.fov=S?X.fov:LE.lerp(h.fov,X.fov,Y),h.updateProjectionMatrix();const xt=Zc[q.stage%4];if(A.set(xt.sky),c.background.lerp(A,S?1:Math.min(1,Pt*.85)),c.fog.color.copy(c.background),Pt>0)for(let rt=P.length-1;rt>=0;rt--){const I=P[rt];I.age+=Pt,I.x+=I.vx*Pt,I.y+=I.vy*Pt,I.vy-=6*Pt,I.z+=I.vz*Pt,I.mesh.position.set(I.x,I.y,q.d-I.z),I.mesh.rotation.x+=Pt*4,I.mesh.scale.setScalar(Math.max(.02,1-I.age/I.life)),I.age>=I.life&&(G.remove(I.mesh),P.splice(rt,1))}S=!1,l.render(c,h)}function Q(q,dt,At,Pt,Yt){for(let ue=0;ue<At;ue++){const X=new Fn(V,D[Pt==="crash"?2:ue%2]);G.add(X),P.push({mesh:X,x:q,z:dt,y:1.2,vx:(bi(ue,Yt)-.5)*6,vz:(bi(ue,Yt,7)-.5)*5,vy:2+bi(ue,Yt,8)*5,age:0,life:.5+bi(ue,Yt,3)*.6})}}const ct=q=>{q.preventDefault(),i==null||i()};return r.addEventListener("webglcontextlost",ct),{draw:St,reset:vt,burst:Q,dispose(){if(!L){L=!0,ut.disconnect(),r.removeEventListener("webglcontextlost",ct),vt(),x.dispose(),m.dispose(),V.dispose();for(const q of D)q.dispose();l.dispose(),r.remove()}}}}function v3(o,{cinematic:e=()=>!0,onMode:i=()=>{}}={}){let r,l=!1;function c(){l||(r==null||r.dispose(),r=qx(o),i("2D"))}try{r=_3(o,{cinematic:e,onFallback:c}),i("3D")}catch{c()}return{draw(...h){r.draw(...h)},reset(){r.reset()},burst(...h){r.burst(...h)},dispose(){l=!0,r==null||r.dispose()}}}function x3(){try{return localStorage.getItem("switchyard-camera")!=="steady"}catch{return!0}}function S3(){const o=Xr.useRef(null),e=Xr.useRef(null),i=Xr.useRef(x3()),[r,l]=Xr.useState(w1),[c,h]=Xr.useState(i.current),[d,p]=Xr.useState("3D");Xr.useEffect(()=>{if(!o.current)return;const _=D1(o.current,l,{rendererFactory:m=>v3(m,{cinematic:()=>i.current,onMode:p})});return e.current=_,()=>{_.dispose(),e.current=null}},[]);function g(){const _=!i.current;i.current=_,h(_);try{localStorage.setItem("switchyard-camera",_?"cinematic":"steady")}catch{}}return{canvasRef:o,state:r,cinematic:c,rendererMode:d,toggleCamera:g,start:()=>{var _;return(_=e.current)==null?void 0:_.start()},menu:()=>{var _;return(_=e.current)==null?void 0:_.menu()},switchTrack:()=>{var _;return(_=e.current)==null?void 0:_.action()},pause:()=>{var _;return(_=e.current)==null?void 0:_.pause()},toggleSound:()=>{var _;return(_=e.current)==null?void 0:_.toggleSound()}}}function y3(){return Dt.jsxs("svg",{viewBox:"0 0 28 28",width:"25",height:"25","aria-hidden":"true",children:[Dt.jsx("path",{d:"M14 24V12Q14 8 6 4M14 12Q14 8 22 4",fill:"none",stroke:"currentColor",strokeWidth:"3.8",strokeLinecap:"round"}),Dt.jsx("circle",{cx:"14",cy:"17",r:"2.5",fill:"#f4c965"})]})}function M3(){return Dt.jsxs("svg",{viewBox:"0 0 64 64",width:"57",height:"57","aria-hidden":"true",children:[Dt.jsx("path",{d:"M20 54 L44 54 M22 48 L42 48 M23 44H41M24 39H40",stroke:"#d2d5ac",strokeWidth:"3.7",strokeLinecap:"round"}),Dt.jsx("rect",{x:"19",y:"12",width:"26",height:"31",rx:"8",fill:"#e4a83e",stroke:"#ffdc7f",strokeWidth:"2"}),Dt.jsx("rect",{x:"24",y:"17",width:"16",height:"8",rx:"2",fill:"#b9e4dd"}),Dt.jsx("path",{d:"M24 31H40",stroke:"#a85c29",strokeWidth:"3"}),Dt.jsx("circle",{cx:"26",cy:"37",r:"3",fill:"#fff6bb"}),Dt.jsx("circle",{cx:"38",cy:"37",r:"3",fill:"#fff6bb"})]})}function E3({state:o,pause:e,toggleSound:i,toggleCamera:r,cinematic:l,rendererMode:c}){const h=o.mode==="running";return Dt.jsxs(Dt.Fragment,{children:[Dt.jsxs("div",{className:"hud",children:[Dt.jsxs("div",{className:"wordmark",children:[Dt.jsx("div",{className:"railmark",children:Dt.jsx(y3,{})}),Dt.jsxs("span",{children:["SWITCH",Dt.jsx("span",{className:"mark-accent",children:"YARD"})]})]}),Dt.jsxs("div",{className:"stats",children:[Dt.jsxs("div",{className:"stat",children:[Dt.jsx("span",{children:"SCORE"}),Dt.jsx("strong",{children:o.score})]}),Dt.jsxs("div",{className:"stat best",children:[Dt.jsx("span",{children:"BEST"}),Dt.jsx("strong",{children:o.best})]})]}),Dt.jsxs("div",{className:"tools",children:[c==="3D"&&Dt.jsx("button",{className:"icon-button camera-button","aria-label":l?"Use steady camera":"Use cinematic camera",title:l?"Cinematic camera on":"Steady camera",onClick:r,"aria-pressed":l,children:Dt.jsxs("svg",{width:"19",height:"19",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round","aria-hidden":"true",children:[Dt.jsx("rect",{x:"3",y:"6",width:"13",height:"12",rx:"2"}),Dt.jsx("path",{d:"m16 10 5-3v10l-5-3"})]})}),Dt.jsx("button",{className:"icon-button",id:"sound","aria-label":o.sound?"Mute sound":"Enable sound",title:o.sound?"Mute sound":"Enable sound",onClick:i,children:o.sound?"♪":"×"}),Dt.jsx("button",{className:"icon-button",id:"pause","aria-label":o.mode==="paused"?"Resume game":"Pause game",title:"Pause or resume",disabled:!h&&o.mode!=="paused",onClick:e,children:o.mode==="paused"?"▶":"Ⅱ"})]})]}),Dt.jsxs("div",{id:"pace",className:"pace",title:"Progress to next whole speed multiplier",children:[Dt.jsxs("strong",{className:"stage-name",children:[o.stage," · ",o.stageName.toUpperCase()]}),Dt.jsx("span",{className:"pace-sep"}),Dt.jsx("span",{children:"PACE"}),Dt.jsx("div",{id:"paceTrack",children:Dt.jsx("i",{id:"paceFill",style:{width:o.progress+"%"}})}),Dt.jsx("b",{id:"paceValue",children:o.pace})]}),h&&Dt.jsxs("div",{className:"next-signal","data-kind":o.kind,children:[Dt.jsx("span",{className:"signal-dot"}),Dt.jsx("span",{children:"NEXT SWITCH"}),Dt.jsx("strong",{children:o.nextSide})]})]})}function T3({onPlay:o,rendererMode:e}){return Dt.jsx("section",{className:"overlay","aria-label":"Start game",children:Dt.jsxs("div",{className:"start-card",children:[Dt.jsx("div",{className:"mini-logo",children:Dt.jsx(M3,{})}),Dt.jsxs("h1",{children:["Switch",Dt.jsx("span",{children:"yard."})]}),Dt.jsxs("p",{children:["One train. Endless junctions. ",Dt.jsx("b",{className:"mode-label",children:e})]}),Dt.jsxs("div",{className:"instruction",children:[Dt.jsxs("div",{className:"signal-mini safe",children:[Dt.jsx("i",{})," Clear track"]}),Dt.jsxs("div",{className:"signal-mini danger",children:[Dt.jsx("i",{})," Blocked"]}),Dt.jsxs("div",{className:"signal-mini timed",children:[Dt.jsx("i",{})," Timed +4"]})]}),Dt.jsx("button",{className:"primary",onClick:o,children:"Play"}),Dt.jsx("p",{className:"sub",children:"Tap or press Space before the fork. Time amber crossings for +4 points: white needle in green."})]})})}function b3({resume:o,menu:e}){return Dt.jsx("section",{className:"overlay","aria-label":"Paused",children:Dt.jsxs("div",{className:"dialog",children:[Dt.jsx("h2",{children:"Paused"}),Dt.jsx("button",{className:"primary",onClick:o,children:"Resume"}),Dt.jsx("button",{className:"secondary",onClick:e,children:"Main menu"})]})})}function A3({state:o,start:e,menu:i}){return Dt.jsx("section",{className:"overlay","aria-label":"Run complete",children:Dt.jsxs("div",{className:"dialog",children:[Dt.jsx("span",{className:"over-tag",children:o.record?"NEW BEST!":"RUN COMPLETE"}),Dt.jsx("h2",{children:o.reason}),Dt.jsxs("div",{className:"final-stats",children:[Dt.jsxs("div",{children:[Dt.jsx("span",{children:"SCORE"}),Dt.jsx("strong",{children:o.score})]}),Dt.jsxs("div",{children:[Dt.jsx("span",{children:"BEST"}),Dt.jsx("strong",{children:o.best})]})]}),Dt.jsxs("p",{className:"run-detail",children:["STAGE ",o.stage," · ",o.risky," TIMED ",o.risky===1?"PASS":"PASSES"]}),Dt.jsx("button",{className:"primary",onClick:e,children:"Play again"}),Dt.jsx("button",{className:"secondary",onClick:i,children:"Main menu"}),Dt.jsx("small",{className:"sub",children:"Space also restarts the run."})]})})}function R3({onSwitch:o}){return Dt.jsx("div",{className:"control",children:Dt.jsxs("button",{className:"switch-button",onPointerDown:e=>{e.preventDefault(),o()},onClick:e=>{e.detail===0&&o()},children:[Dt.jsxs("svg",{viewBox:"0 0 36 36",width:"34",height:"34","aria-hidden":"true",children:[Dt.jsx("path",{d:"M18 30V14Q18 9 6 5M18 14Q18 9 30 5",stroke:"currentColor",fill:"none",strokeWidth:"4.5",strokeLinecap:"round"}),Dt.jsx("circle",{cx:"18",cy:"21",r:"3",fill:"currentColor"})]}),Dt.jsxs("span",{children:["SWITCH TRACK",Dt.jsx("small",{children:"Tap anywhere or press Space"})]})]})})}function C3(){const{canvasRef:o,state:e,start:i,menu:r,switchTrack:l,pause:c,toggleSound:h,cinematic:d,rendererMode:p,toggleCamera:g}=S3();return Dt.jsxs("main",{id:"game",className:e.mode,"data-renderer":p,"aria-label":"Switchyard endless railway arcade game",children:[Dt.jsx("canvas",{ref:o,id:"track","aria-label":"Railway gameplay surface. Tap or press Space to switch the upcoming junction.",onPointerDown:_=>{_.preventDefault(),l()}}),Dt.jsx(E3,{state:e,pause:c,toggleSound:h,cinematic:d,toggleCamera:g,rendererMode:p}),e.mode==="ready"&&Dt.jsx(T3,{onPlay:i,rendererMode:p}),e.tutorial&&Dt.jsxs("div",{className:"tutorial",children:[Dt.jsx("span",{children:"TAP TO SWITCH"}),Dt.jsx("small",{children:"Pick the clear route before the fork."})]}),e.riskHint&&Dt.jsxs("div",{className:"risk-hint",children:["AMBER CROSSING · +4 POINTS",Dt.jsx("br",{}),Dt.jsx("small",{children:"White needle = arrival; green arc = clear."})]}),Dt.jsx("div",{className:"moment"+(e.feedback?" show":""),"aria-live":"polite",children:e.feedback}),e.mode==="running"&&Dt.jsx(R3,{onSwitch:l}),e.mode==="paused"&&Dt.jsx(b3,{resume:c,menu:r}),e.mode==="over"&&Dt.jsx(A3,{state:e,start:i,menu:r})]})}_1.createRoot(document.getElementById("root")).render(Dt.jsx(C3,{}));
